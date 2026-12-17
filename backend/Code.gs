/* ============================================================================
 *  COLETÂNEA DO JOGO DA FAMÍLIA — servidor (Google Apps Script)
 *
 *  Guarda os dados numa Planilha Google e os arquivos numa pasta do seu Drive.
 *  Não tem login. Para ninguém de fora mexer, você pode definir um CÓDIGO DA
 *  FAMÍLIA abaixo: cada aparelho pergunta esse código uma única vez.
 *
 *  Como instalar: veja o README.md, parte "Instalação".
 * ==========================================================================*/

// Código que a família digita uma vez por aparelho. Deixe '' para não pedir nada.
// Recomendado: defina um (ex.: 'pave-do-tio-2026'). Defina AQUI, no editor do
// Google, e não no arquivo do computador, para ele não ir parar no GitHub.
const CODIGO_FAMILIA = '';

// Modelos do Gemini usados em rodízio na transcrição dos áudios. Cada pedido começa
// pelo próximo da lista; se um estiver sem cota ou fora do ar, tenta o seguinte.
// Se o Google aposentar algum, troque aqui (rode testarGemini para conferir).
// A CHAVE do Gemini NÃO fica aqui: vai em Configurações do projeto → Propriedades
// do script → GEMINI_API_KEY (veja o README).
const MODELOS_GEMINI = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];

const NOME_PASTA = 'Jogo da Família - Coletânea';
const NOME_PLANILHA = 'Coletânea - Jogo da Família';
const COLECOES = ['historias', 'pessoas', 'arquivos', 'respostas'];
const TAMANHO_MAXIMO_MB = 25;      // igual ou maior que MAX_UPLOAD_MB do config.js
const PARTE_BYTES = 4 * 1024 * 1024; // igual ao PARTE_BYTES do app.js
const FIXAS = ['id', 'atualizado', 'autor', 'apagado', '_json'];

/* ------------------------------------------------------------------ setup -- */

/** Execute esta função uma vez pelo editor (menu de funções → configurar → Executar). */
function configurar() {
  const pasta = pasta_();
  const ss = planilha_();
  COLECOES.forEach(aba_);
  const padrao = ss.getSheets().filter(function (s) { return /^(Sheet1|Página1|Planilha1)$/.test(s.getName()); });
  padrao.forEach(function (s) { if (ss.getSheets().length > 1) ss.deleteSheet(s); });
  pastaArquivos_();
  Logger.log('Pronto!');
  Logger.log('Planilha: ' + ss.getUrl());
  Logger.log('Pasta no Drive: ' + pasta.getUrl());
}

function props_() { return PropertiesService.getScriptProperties(); }

function pasta_() {
  const id = props_().getProperty('PASTA_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recria abaixo */ } }
  const p = DriveApp.createFolder(NOME_PASTA);
  props_().setProperty('PASTA_ID', p.getId());
  return p;
}

function pastaArquivos_() { return subpasta_('ARQ_ID', 'Arquivos enviados'); }
function pastaTemp_() { return subpasta_('TEMP_ID', '_partes temporárias'); }

function subpasta_(chave, nome) {
  const id = props_().getProperty(chave);
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recria */ } }
  const p = pasta_().createFolder(nome);
  props_().setProperty(chave, p.getId());
  return p;
}

function planilha_() {
  const id = props_().getProperty('PLANILHA_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) { /* recria */ } }
  const ss = SpreadsheetApp.create(NOME_PLANILHA);
  DriveApp.getFileById(ss.getId()).moveTo(pasta_());
  props_().setProperty('PLANILHA_ID', ss.getId());
  return ss;
}

function aba_(nome) {
  const ss = planilha_();
  let sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    sh.getRange(1, 1, 1, FIXAS.length).setValues([FIXAS]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.hideColumns(FIXAS.indexOf('_json') + 1);
  }
  return sh;
}

/* ------------------------------------------------------------- HTTP -------- */

function doGet() {
  return json_({ ok: true, servico: 'coletanea-jogo-da-familia', protegido: !!CODIGO_FAMILIA, versao: 5 });
}

function doPost(e) {
  let p;
  try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'pedido', message: 'Pedido inválido.' }); }
  try {
    if (CODIGO_FAMILIA && norm_(p.codigo) !== norm_(CODIGO_FAMILIA)) {
      return json_({ ok: false, error: 'codigo', message: 'Código da família incorreto.' });
    }
    switch (p.acao) {
      case 'ping': return json_({ ok: true, versao: 5 });
      case 'diagnostico': return json_(diagnostico_());
      case 'sync': return json_(sync_(p));
      case 'salvar': return json_(comTrava_(function () { return salvar_(p); }));
      case 'apagar': return json_(comTrava_(function () { return apagar_(p); }));
      case 'parte': return json_(parte_(p));
      case 'baixar': return json_(baixar_(p));
      case 'transcrever': return json_(transcrever_(p));
      default: return json_({ ok: false, error: 'acao', message: 'Ação desconhecida.' });
    }
  } catch (err) {
    return json_({ ok: false, error: 'servidor', message: String((err && err.message) || err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function norm_(s) { return String(s || '').trim().toLowerCase(); }

function comTrava_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/* --------------------------------------------------------- leitura -------- */

function ler_(col) {
  const sh = aba_(col);
  const nl = sh.getLastRow(), nc = sh.getLastColumn();
  let vals = nl > 0 ? sh.getRange(1, 1, nl, Math.max(nc, 1)).getValues() : [FIXAS.slice()];
  if (!cabecalhoOk_(vals[0])) vals = consertar_(sh, vals);
  const t = { sh: sh, col: col, cab: vals[0].map(String), linhas: vals.slice(1) };
  if (col !== 'arquivos' && precisaNormalizar_(t)) normalizar_(t);
  return t;
}

function linhaVazia_(l) { return !l.some(function (v) { return v !== '' && v !== null; }); }

function temRegistro_(t, l) {
  const ij = t.cab.indexOf('_json');
  if (ij < 0 || !l[ij]) return false;
  try { return !!JSON.parse(l[ij]).id; } catch (e) { return false; }
}

function precisaNormalizar_(t) {
  // só quando há linha que dá para aproveitar (senão copiaria a aba a cada leitura)
  return t.linhas.some(function (l) { return !linhaVazia_(l) && !temRegistro_(t, l) && !!remontar_(t, l); });
}

/**
 * Transforma, de uma vez, as linhas sem registro completo em registros completos:
 * devolve às colunas os títulos que ficaram perdidos numa linha, preenche id,
 * data e _json, e tira linhas repetidas. Guarda antes uma cópia da aba.
 */
function normalizar_(t) {
  const sh = t.sh;
  try { sh.copyTo(sh.getParent()).setName(sh.getName() + ' (cópia antes de normalizar ' + Utilities.formatDate(new Date(), 'GMT-3', 'dd-MM HH:mm') + ')'); }
  catch (e) { /* segue mesmo sem cópia */ }
  const generica = function (c) { return /^coluna \d+$/.test(c); };
  // 1) uma linha só de títulos, nas colunas sem nome, vira o título dessas colunas
  const k = t.linhas.findIndex(function (l) { return !linhaVazia_(l); });
  if (k >= 0 && t.cab.some(generica)) {
    const l = t.linhas[k];
    const soTitulos = l.every(function (v, i) {
      if (v === '' || v === null) return true;
      return generica(t.cab[i]) && !(v instanceof Date) && String(v).length <= 60 && String(v).indexOf('\n') < 0;
    });
    const vals = l.map(String);
    if (soTitulos && (vals.indexOf('Nome') >= 0 || vals.indexOf('Criado por') >= 0 || vals.indexOf('A história') >= 0)) {
      l.forEach(function (v, i) { if (v !== '' && v !== null) t.cab[i] = String(v); });
      t.linhas.splice(k, 1);
    }
  }
  // 2) cada linha vira um registro completo; repetidas saem
  const agora = new Date().toISOString();
  const vistos = {};
  const ci = t.cab.indexOf('id'), ca = t.cab.indexOf('atualizado'), cu = t.cab.indexOf('autor'), cp = t.cab.indexOf('apagado'), cj = t.cab.indexOf('_json');
  const novas = [];
  t.linhas.forEach(function (l) {
    if (linhaVazia_(l)) return;
    let r = temRegistro_(t, l) ? JSON.parse(l[cj]) : remontar_(t, l);
    if (!r) { novas.push(l); return; } // não reconhecida: fica como está
    if (vistos[r.id]) return;
    vistos[r.id] = true;
    if (!r.atualizado || r.atualizado < '2000') { r.atualizado = agora; r.criado = r.criado && r.criado >= '2000' ? r.criado : agora; }
    delete r.recuperado;
    const n = l.slice();
    n[ci] = r.id; n[ca] = r.atualizado; n[cu] = r.autor || ''; n[cp] = r.apagado ? 'sim' : ''; n[cj] = JSON.stringify(r);
    novas.push(n);
  });
  t.linhas = novas;
  const tudo = [t.cab].concat(novas);
  sh.clearContents();
  sh.getRange(1, 1, tudo.length, t.cab.length).setValues(tudo);
  sh.getRange(1, 1, 1, t.cab.length).setFontWeight('bold');
  try { sh.hideColumns(cj + 1); } catch (e) { /* ok */ }
}

function cabecalhoOk_(linha) {
  const c = (linha || []).map(String);
  return FIXAS.every(function (k) { return c.indexOf(k) >= 0; });
}

/**
 * Conserta a aba quando alguém mexeu nela pela planilha: a linha de títulos saiu
 * do topo (aba ordenada), ou uma coluna fixa foi apagada (como a _json, escondida).
 * Antes de mexer, guarda uma cópia da aba como estava.
 */
function consertar_(sh, vals) {
  const ss = sh.getParent();
  try { sh.copyTo(ss).setName(sh.getName() + ' (cópia antes do conserto ' + Utilities.formatDate(new Date(), 'GMT-3', 'dd-MM HH:mm') + ')'); }
  catch (e) { /* segue mesmo sem cópia */ }
  const ehCab = function (l) { const c = (l || []).map(String); return c.indexOf('id') >= 0 && c.indexOf('atualizado') >= 0; };
  let h = -1;
  for (let i = 0; i < vals.length; i++) if (ehCab(vals[i])) { h = i; break; }
  let cab, dados;
  if (h >= 0) {
    cab = vals[h].map(String);
    dados = vals.filter(function (l, i) { return i !== h; });
  } else {
    // sem linha de títulos: supõe as colunas fixas na ordem de sempre
    const largura = Math.max(FIXAS.length, (vals[0] || []).length);
    cab = []; for (let i = 0; i < largura; i++) cab.push(i < FIXAS.length ? FIXAS[i] : 'coluna ' + (i + 1));
    dados = vals;
  }
  FIXAS.forEach(function (k) { if (cab.indexOf(k) < 0) cab.push(k); });
  dados = dados.filter(function (l) { return l.some(function (v) { return v !== '' && v !== null; }); });
  const tudo = [cab].concat(dados).map(function (l) {
    const n = l.slice(0, cab.length);
    while (n.length < cab.length) n.push('');
    return n;
  });
  sh.clearContents();
  sh.getRange(1, 1, tudo.length, cab.length).setValues(tudo);
  sh.getRange(1, 1, 1, cab.length).setFontWeight('bold');
  sh.setFrozenRows(1);
  try { sh.hideColumns(cab.indexOf('_json') + 1); } catch (e) { /* ok */ }
  return tudo;
}

function registro_(t, linha) {
  const ij = t.cab.indexOf('_json');
  if (ij >= 0 && linha[ij]) {
    try { const r = JSON.parse(linha[ij]); if (r && r.id) return r; } catch (e) { /* remonta abaixo */ }
  }
  return remontar_(t, linha);
}

/** Sem o registro completo (_json) no lugar, remonta o item olhando o conteúdo de cada célula. */
function remontar_(t, linha) {
  // 1) o registro completo pode estar em outra coluna (alguém inseriu ou moveu colunas)
  for (let i = 0; i < linha.length; i++) {
    const v = linha[i];
    if (typeof v === 'string' && v.charAt(0) === '{') {
      try { const r = JSON.parse(v); if (r && r.id) return r; } catch (e) { /* segue */ }
    }
  }
  if (t.col === 'arquivos') return null; // sem o registro não dá para achar o arquivo no Drive
  const ehData = function (v) { return v instanceof Date || /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(String(v)); };
  const ehId = function (v) { return /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|exemplo-[a-z0-9-]+)$/.test(String(v).trim()); };
  const val = function (k) { const i = t.cab.indexOf(k); return i >= 0 ? linha[i] : ''; };
  let id = '', quando = '';
  const naColunaId = String(val('id') || '').trim();
  if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(naColunaId) && naColunaId.length >= 6 && naColunaId.length <= 40) id = naColunaId;
  linha.forEach(function (v) { if (!id && ehId(v)) id = String(v).trim(); });
  const doSistema = !!id; // linha gravada pelo site (tem id); senão, foi digitada à mão
  const textos = []; // [rótulo, valor]
  t.cab.forEach(function (c, i) {
    const v = linha[i];
    if (v === '' || v === null || v === undefined) return;
    if (String(v).trim() === id) return;
    if (ehData(v)) { if (!quando) quando = v; return; }
    if (doSistema && FIXAS.indexOf(c) >= 0) return;
    textos.push([FIXAS.indexOf(c) >= 0 || /^coluna \d+$/.test(c) ? 'coluna' : c, String(v)]);
  });
  if (!textos.length) return null;
  if (!id) id = 'planilha-' + hash_(textos.map(function (x) { return x[1]; }).join('|')); // linha digitada à mão
  const iso = quando instanceof Date ? quando.toISOString() : (String(quando || '') || new Date(0).toISOString());
  const autor = doSistema ? String(val('autor') || '') : '';
  const r = { id: id, criado: iso, atualizado: iso, autor: autor, apagado: doSistema && String(val('apagado') || '').trim() === 'sim', recuperado: true };
  const mapa = { 'Nome': 'nome', 'Sobre a pessoa': 'texto', 'A história': 'texto' };
  const ignorar = ['Foto', 'Foto principal', 'Tamanho', 'Arquivo'];
  const resto = [];
  textos.forEach(function (x) {
    const c = x[0], v = x[1];
    if (ignorar.indexOf(c) >= 0) return;
    if (c === 'Criado por') r.criadoPor = v;
    else if (mapa[c] && !r[mapa[c]]) r[mapa[c]] = v;
    else if (/^coluna( \d+)?$/.test(c)) resto.push(v);
    else resto.push(c + ': ' + v);
  });
  if (t.col === 'pessoas' && !r.nome) {
    const k = resto.findIndex(function (v) { return v.length <= 80 && v.indexOf('\n') < 0; });
    r.nome = k >= 0 ? resto.splice(k, 1)[0] : '(sem nome)';
  }
  if (resto.length) r.texto = (r.texto ? r.texto + '\n\n' : '') + resto.join('\n');
  if (t.col === 'historias' && !r.texto) return null;
  r.criadoPor = r.criadoPor || autor;
  return r;
}

function hash_(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}

/** Só leitura: o formato de cada coluna (sem mostrar o conteúdo). */
function formato_(sh) {
  const nl = sh.getLastRow(), nc = sh.getLastColumn();
  if (!nl || !nc) return { linhas: 0 };
  const vals = sh.getRange(1, 1, nl, nc).getValues();
  const tipo = function (v) {
    if (v === '' || v === null) return '';
    if (v instanceof Date) return 'data';
    const s = String(v);
    if (s.charAt(0) === '{') return 'registro';
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-/.test(s) || /^exemplo-/.test(s)) return 'id';
    if (/^\d{4}-\d\d-\d\dT/.test(s)) return 'data';
    return 'texto(' + s.length + ')';
  };
  return { linhas: nl, colunas: nc, porLinha: vals.slice(0, 12).map(function (l) { return l.map(tipo).join(' | '); }) };
}

/** Só leitura: como estão as abas (sem conteúdo). Ajuda a achar problemas. */
function diagnostico_() {
  const abas = {};
  COLECOES.forEach(function (col) {
    const t = ler_(col);
    let comJson = 0, remontados = 0, vazias = 0, ilegiveis = 0;
    const ij = t.cab.indexOf('_json');
    t.linhas.forEach(function (l) {
      if (!l.some(function (v) { return v !== '' && v !== null; })) { vazias++; return; }
      let ok = false;
      if (ij >= 0 && l[ij]) { try { ok = !!JSON.parse(l[ij]).id; } catch (e) { ok = false; } }
      if (ok) comJson++; else if (remontar_(t, l)) remontados++; else ilegiveis++;
    });
    abas[col] = { colunas: t.cab, linhas: t.linhas.length, comJson: comJson, remontados: remontados, vazias: vazias, ilegiveis: ilegiveis };
  });
  const formatos = {};
  planilha_().getSheets().forEach(function (s) { if (/pessoas/i.test(s.getName())) formatos[s.getName()] = formato_(s); });
  return { ok: true, versao: 5, abas: abas, formatos: formatos, todasAsAbas: planilha_().getSheets().map(function (s) { return s.getName(); }) };
}

function sync_(p) {
  const agora = new Date().toISOString();
  // margem de 10 s para não perder nada gravado bem no meio da leitura
  const desde = p.desde ? new Date(new Date(p.desde).getTime() - 10000).toISOString() : '';
  const itens = [];
  COLECOES.forEach(function (col) {
    const t = ler_(col);
    t.linhas.forEach(function (l) {
      const r = registro_(t, l);
      if (!r) return;
      if (desde && String(r.atualizado) < desde) return;
      r._col = col;
      itens.push(r);
    });
  });
  return { ok: true, agora: agora, itens: itens };
}

/* --------------------------------------------------------- escrita -------- */

function validar_(col, id) {
  if (COLECOES.indexOf(col) < 0) throw new Error('Coleção inválida.');
  if (!/^[a-z0-9-]{6,40}$/.test(String(id || ''))) throw new Error('Identificador inválido.');
}

function linhaDe_(t, id) {
  const c = t.cab.indexOf('id');
  for (let i = 0; i < t.linhas.length; i++) {
    if (String(t.linhas[i][c]).trim() === id) return i;
  }
  for (let i = 0; i < t.linhas.length; i++) {
    const r = registro_(t, t.linhas[i]);
    if (r && r.id === id) return i;
  }
  return -1;
}

function salvar_(p) {
  const col = p.colecao, item = p.item || {};
  validar_(col, item.id);
  const t = ler_(col);
  const i = linhaDe_(t, item.id);
  const atual = i >= 0 ? registro_(t, t.linhas[i]) : null;
  if (atual && p.base && atual.atualizado !== p.base) {
    return { ok: false, error: 'conflito', message: 'Outra pessoa alterou este item enquanto você editava.', atual: atual };
  }
  if (col === 'arquivos' && !atual) throw new Error('Arquivos novos entram pelo envio de arquivo.');
  const novo = montar_(item, atual, p.autor);
  if (col === 'arquivos') ['driveId', 'nome', 'mime', 'tamanho'].forEach(function (k) { novo[k] = atual[k]; });
  escrever_(t, i, novo, p.legivel);
  novo._col = col;
  return { ok: true, item: novo };
}

function montar_(item, atual, autor) {
  const agora = new Date().toISOString();
  const novo = {};
  Object.keys(item).forEach(function (k) { if (k.charAt(0) !== '_') novo[k] = item[k]; });
  novo.criado = atual ? atual.criado : agora;
  novo.criadoPor = atual ? atual.criadoPor : String(autor || '');
  novo.atualizado = agora;
  novo.autor = String(autor || '').slice(0, 60);
  novo.apagado = !!item.apagado;
  return novo;
}

function apagar_(p) {
  validar_(p.colecao, p.id);
  const t = ler_(p.colecao);
  const i = linhaDe_(t, p.id);
  if (i < 0) return { ok: true };
  const r = registro_(t, t.linhas[i]) || { id: p.id };
  r.apagado = true;
  r.atualizado = new Date().toISOString();
  r.autor = String(p.autor || '').slice(0, 60);
  escrever_(t, i, r, null);
  r._col = p.colecao;
  return { ok: true, item: r };
}

/** Grava a linha: colunas fixas + colunas legíveis (para quem abrir a planilha). */
function escrever_(t, i, r, legivel) {
  const sh = t.sh;
  const cab = t.cab.slice();
  const leg = legivel && typeof legivel === 'object' ? legivel : {};
  Object.keys(leg).forEach(function (k) {
    if (cab.indexOf(k) < 0) {
      cab.push(k);
      sh.getRange(1, cab.length).setValue(k).setFontWeight('bold');
    }
  });
  const linha = cab.map(function (k) {
    switch (k) {
      case 'id': return r.id;
      case 'atualizado': return r.atualizado;
      case 'autor': return r.autor || '';
      case 'apagado': return r.apagado ? 'sim' : '';
      case '_json': return JSON.stringify(r);
      default: return textoSeguro_(leg[k]);
    }
  });
  const n = i >= 0 ? i + 2 : sh.getLastRow() + 1;
  sh.getRange(n, 1, 1, linha.length).setValues([linha]);
}

function textoSeguro_(v) {
  if (v === undefined || v === null) return '';
  let s = String(v).slice(0, 45000);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // impede que vire fórmula
  return s;
}

/* -------------------------------------------------------- arquivos -------- */

/** Recebe o arquivo em partes de 4 MB. Na última parte, junta tudo e cria no Drive. */
function parte_(p) {
  const up = String(p.envio || '');
  if (!/^[a-z0-9-]{6,40}$/.test(up)) throw new Error('Envio inválido.');
  const n = Number(p.n), total = Number(p.total);
  if (!(total >= 1 && total <= Math.ceil(TAMANHO_MAXIMO_MB * 1024 * 1024 / PARTE_BYTES) && n >= 0 && n < total)) {
    throw new Error('Arquivo grande demais (máximo ' + TAMANHO_MAXIMO_MB + ' MB).');
  }
  const temp = pastaTemp_();
  temp.createFile(Utilities.newBlob(Utilities.base64Decode(p.dados), 'application/octet-stream', up + '.' + n));
  if (n < total - 1) return { ok: true, recebida: n };

  // última parte: junta
  const partes = [];
  for (let k = 0; k < total; k++) {
    const it = temp.getFilesByName(up + '.' + k);
    if (!it.hasNext()) throw new Error('Faltou a parte ' + (k + 1) + ' do arquivo. Tente enviar de novo.');
    partes.push(it.next());
  }
  const bytes = [];
  partes.forEach(function (f) {
    const b = f.getBlob().getBytes();
    for (let x = 0; x < b.length; x++) bytes.push(b[x]);
  });
  const meta = p.item || {};
  validar_('arquivos', meta.id);
  const nome = String(meta.nome || 'arquivo').replace(/[\\/:*?"<>|]/g, '_').slice(0, 120);
  const arq = pastaArquivos_().createFile(Utilities.newBlob(bytes, String(meta.mime || 'application/octet-stream'), nome));
  partes.forEach(function (f) { f.setTrashed(true); });

  return comTrava_(function () {
    const t = ler_('arquivos');
    const novo = montar_(meta, null, p.autor);
    novo.driveId = arq.getId();
    novo.nome = nome;
    novo.mime = String(meta.mime || '');
    novo.tamanho = bytes.length;
    escrever_(t, linhaDe_(t, novo.id), novo, p.legivel);
    novo._col = 'arquivos';
    return { ok: true, item: novo };
  });
}

/** Devolve o arquivo em partes (base64). Só entrega arquivos cadastrados na coletânea. */
function baixar_(p) {
  validar_('arquivos', p.id);
  const t = ler_('arquivos');
  const i = linhaDe_(t, p.id);
  const r = i >= 0 ? registro_(t, t.linhas[i]) : null;
  if (!r || !r.driveId) throw new Error('Arquivo não encontrado.');
  const bytes = DriveApp.getFileById(r.driveId).getBlob().getBytes();
  const total = Math.max(1, Math.ceil(bytes.length / PARTE_BYTES));
  const n = Math.min(Math.max(0, Number(p.parte) || 0), total - 1);
  const pedaco = bytes.slice(n * PARTE_BYTES, (n + 1) * PARTE_BYTES);
  return { ok: true, parte: n, total: total, mime: r.mime, nome: r.nome, dados: Utilities.base64Encode(pedaco) };
}

/* --------------------------------------------------------- Gemini --------- */

function chaveGemini_() {
  const k = props_().getProperty('GEMINI_API_KEY');
  if (!k) throw new Error('A chave do Gemini ainda não foi configurada no servidor (README, parte "Áudio com Gemini").');
  return k;
}

/** Chama o Gemini em rodízio. Devolve { modelo, texto }. */
function gemini_(partes, comoJson) {
  const chave = chaveGemini_();
  const cache = CacheService.getScriptCache();
  const n = MODELOS_GEMINI.length;
  const ini = Number(cache.get('rodizio') || 0) % n;
  cache.put('rodizio', String((ini + 1) % n), 21600);
  const corpo = { contents: [{ role: 'user', parts: partes }] };
  if (comoJson) corpo.generationConfig = { responseMimeType: 'application/json', temperature: 0.3 };
  const erros = [];
  for (let i = 0; i < n; i++) {
    const modelo = MODELOS_GEMINI[(ini + i) % n];
    const res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelo + ':generateContent', {
      method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': chave },
      payload: JSON.stringify(corpo), muteHttpExceptions: true,
    });
    const cod = res.getResponseCode();
    if (cod === 200) {
      const j = JSON.parse(res.getContentText());
      const c = j.candidates && j.candidates[0];
      const texto = c && c.content && c.content.parts ? c.content.parts.map(function (x) { return x.text || ''; }).join('') : '';
      if (texto) return { modelo: modelo, texto: texto };
      erros.push(modelo + ': resposta vazia');
      continue;
    }
    if (cod === 401 || cod === 403) throw new Error('O Gemini recusou a chave (erro ' + cod + '). Confira a GEMINI_API_KEY.');
    erros.push(modelo + ': erro ' + cod);
  }
  throw new Error('Nenhum modelo do Gemini respondeu agora (' + erros.join('; ') + '). Tente de novo em alguns minutos.');
}

function transcrever_(p) {
  const tipos = { pessoas: 'uma pessoa da família (quem é, como é, manias, bordões)', historias: 'uma história engraçada da família' };
  if (!tipos[p.colecao]) throw new Error('Transcrição só para Histórias e Pessoas.');
  const dados = String(p.dados || '');
  if (!dados || dados.length > 26 * 1024 * 1024) throw new Error('Áudio vazio ou grande demais.');
  const curto = function (x, n) { return String(x || '').replace(/\s+/g, ' ').slice(0, n || 200); };
  const campos = (Array.isArray(p.campos) ? p.campos : []).slice(0, 30).map(function (f) {
    return '- "' + curto(f.k, 40) + '": ' + curto(f.l) + (f.dica ? ' (' + curto(f.dica) + ')' : '') +
      (Array.isArray(f.op) ? ' — use exatamente uma destas opções ou "": ' + f.op.map(function (o) { return '"' + curto(o, 60) + '"'; }).join(', ') : '');
  }).join('\n');
  const ctx = p.contexto || {};
  const pessoas = (ctx.pessoas || []).slice(0, 300).map(function (x) { return curto(x, 120); }).join('; ');
  const prompt =
    'Você ajuda uma família a montar a coletânea de um jogo de cartas satírico sobre ela mesma (estilo Yu-Gi-Oh!).\n' +
    'O áudio, em português do Brasil, é alguém da família falando sobre ' + tipos[p.colecao] + '.\n\n' +
    'Tarefas:\n' +
    '1. "transcricao": transcreva o áudio fielmente, tirando só vícios de fala ("é…", "tipo assim") e repetições. Mantenha gírias, apelidos e o jeito de falar.\n' +
    '2. "campos": preencha cada campo abaixo só com o que foi dito ou está claramente implícito. NÃO invente. Se não foi dito, use "". ' +
    'Escreva de forma organizada e curta, mas mantendo a graça e as expressões da família.\n' + campos + '\n' +
    '3. "pessoas_citadas": lista com os nomes das pessoas mencionadas. Se bater com alguém desta lista, use a grafia da lista: ' + (pessoas || '(ninguém cadastrado ainda)') + '\n' +
    '\n' +
    'Responda APENAS com JSON no formato: {"transcricao": "", "campos": {"campo": "valor"}, "pessoas_citadas": []}';
  const r = gemini_([{ inline_data: { mime_type: String(p.mime || 'audio/wav'), data: dados } }, { text: prompt }], true);
  let obj;
  try { obj = JSON.parse(r.texto.replace(/^```(?:json)?\s*|\s*```$/g, '')); }
  catch (e) { obj = { transcricao: r.texto, campos: {} }; }
  return { ok: true, modelo: r.modelo, resultado: obj };
}

/** Rode pelo editor para conferir a chave e quais modelos do rodízio estão respondendo. */
function testarGemini() {
  const chave = chaveGemini_();
  MODELOS_GEMINI.forEach(function (m) {
    const res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
      method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': chave }, muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ parts: [{ text: 'Responda só: ok' }] }] }),
    });
    Logger.log(m + ' → ' + (res.getResponseCode() === 200 ? 'OK' : 'erro ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 200)));
  });
}
