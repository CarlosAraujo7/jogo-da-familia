/* ============================================================================
 *  Coletânea do Jogo da Família — aplicativo (celular primeiro)
 *  Sem login. Sem framework. Fala com o servidor do Google (backend/Code.gs).
 *  Sem API_URL no config.js, roda em "modo de teste": tudo fica só neste aparelho.
 * ==========================================================================*/
(function () {
  'use strict';

  const CFG = window.APP_CONFIG || {};
  const S = window.SCHEMA;
  const COLS = S.ordem;
  const DEMO = !String(CFG.API_URL || '').trim();
  const PARTE_BYTES = 4 * 1024 * 1024; // igual ao PARTE_BYTES do Code.gs
  const MAX_MB = CFG.MAX_UPLOAD_MB || 25;
  const K = { autor: 'cf.autor', codigo: 'cf.codigo', demo: 'cf.demo.v3' };

  const app = document.getElementById('app');
  const st = {
    db: {}, desde: '', carregou: false, erroSync: '', sincronizando: false,
    rota: null, anterior: null, navegou: false, busca: '', filtro: '', colLista: '', rolagem: {},
    envios: [], editando: null,
  };
  COLS.forEach(function (c) { st.db[c] = new Map(); });

  /* ================================================================ util == */
  const $ = function (s, el) { return (el || document).querySelector(s); };
  const $$ = function (s, el) { return Array.from((el || document).querySelectorAll(s)); };
  const esc = function (s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  const semAcento = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID().toLowerCase();
    return 'x' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  }
  function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem espaço */ } }
  const autor = function () { return lsGet(K.autor); };
  function fmtData(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  }
  function fmtTam(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return Math.round(n / 1024) + ' KB';
    return (n / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
  }
  function toast(msg, tipo) {
    const t = document.createElement('div');
    t.className = 'toast ' + (tipo || '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('sai'); }, tipo === 'erro' ? 5000 : 2600);
    setTimeout(function () { t.remove(); }, tipo === 'erro' ? 5600 : 3200);
  }

  /* ========================================================= dados ======= */
  const col_ = function (c) { return S.colecoes[c]; };
  const vivos = function (c) { return Array.from(st.db[c].values()).filter(function (r) { return !r.apagado; }); };
  const pegar = function (c, id) { const r = id ? st.db[c].get(id) : null; return r && !r.apagado ? r : null; };
  function titulo(c, it) {
    if (!it) return '';
    const t = col_(c).titulo;
    const v = typeof t === 'function' ? t(it) : it[t];
    if (v) return String(v);
    return c === 'arquivos' ? (it.nome || 'Arquivo') : '(sem título)';
  }

  function nomes(ids) {
    return (Array.isArray(ids) ? ids : []).map(function (id) { return titulo('pessoas', pegar('pessoas', id)); }).filter(Boolean).join(', ');
  }
  const miniatura = function (arqId) { const a = pegar('arquivos', arqId); return a && a.miniatura ? a.miniatura : ''; };
  const contem = function (lista, id) { return Array.isArray(lista) && lista.indexOf(id) >= 0; };
  function aplicar(it) {
    if (!it || !st.db[it._col]) return;
    st.db[it._col].set(it.id, it);
  }
  function ordenar(c, lista) {
    const porNome = function (a, b) { return semAcento(titulo(c, a)).localeCompare(semAcento(titulo(c, b))); };
    const porData = function (a, b) { return String(b.atualizado).localeCompare(String(a.atualizado)); };
    return lista.sort(c === 'pessoas' ? porNome : porData);
  }
  /** Versão em texto de cada campo, para as colunas que a família lê na planilha. */
  function legivel(c, it) {
    const out = {};
    col_(c).campos.forEach(function (f) {
      const v = it[f.k];
      if (f.t === 'ref') {
        const ids = f.multi ? (v || []) : (v ? [v] : []);
        out[f.l] = ids.map(function (id) { return titulo(f.col, pegar(f.col, id)); }).filter(Boolean).join(', ');
      } else if (f.t === 'arquivo') {
        const a = pegar('arquivos', v);
        out[f.l] = a ? (a.nome || '') : '';
      } else {
        out[f.l] = v === undefined || v === null ? '' : String(v);
      }
    });
    out['Criado por'] = it.criadoPor || autor();
    if (c === 'arquivos') { out['Arquivo'] = it.nome || ''; out['Tamanho'] = fmtTam(it.tamanho); }
    return out;
  }

  /* ========================================================= servidor ==== */
  function ErroApi(code, message, extra) {
    const e = new Error(message);
    e.code = code; e.extra = extra || null;
    return e;
  }

  async function chamar(p) {
    if (DEMO) return demo(p);
    const body = Object.assign({}, p, { codigo: lsGet(K.codigo), autor: autor() });
    const ctrl = new AbortController();
    const timer = setTimeout(function () { ctrl.abort(); }, 120000);
    let texto;
    try {
      const res = await fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify(body), redirect: 'follow', credentials: 'omit', signal: ctrl.signal });
      texto = await res.text();
    } catch (e) {
      throw ErroApi('rede', e && e.name === 'AbortError' ? 'O servidor demorou demais para responder.' : 'Sem conexão com o servidor.');
    } finally { clearTimeout(timer); }
    let j = null;
    try { j = JSON.parse(texto); } catch (e) { j = null; }
    if (!j) throw ErroApi('resposta', 'O servidor respondeu algo inesperado. Confira a implantação do Apps Script (veja o README).');
    if (!j.ok) throw ErroApi(j.error || 'servidor', j.message || 'Erro no servidor.', j);
    return j;
  }

  /* --- modo de teste: um "servidor" de mentira guardado neste aparelho --- */
  function demo(p) {
    let db;
    try { db = JSON.parse(lsGet(K.demo) || 'null'); } catch (e) { db = null; }
    const agora = new Date().toISOString();
    if (!db) {
      db = { itens: {} };
      Object.keys(S.exemplos).forEach(function (c) {
        S.exemplos[c].forEach(function (it) {
          db.itens[it.id] = Object.assign({}, it, { _col: c, criado: agora, atualizado: agora, autor: 'Exemplo', criadoPor: 'Exemplo' });
        });
      });
    }
    const gravar = function () {
      try { localStorage.setItem(K.demo, JSON.stringify(db)); }
      catch (e) { throw ErroApi('cheio', 'O espaço do modo de teste neste aparelho acabou.'); }
    };
    const montar = function (c, item, atual) {
      const novo = {};
      Object.keys(item).forEach(function (k) { if (k.charAt(0) !== '_') novo[k] = item[k]; });
      return Object.assign(novo, {
        _col: c, criado: atual ? atual.criado : agora, criadoPor: atual ? atual.criadoPor : autor(),
        atualizado: agora, autor: autor(), apagado: !!item.apagado,
      });
    };
    switch (p.acao) {
      case 'sync':
        gravar();
        return Promise.resolve({ ok: true, agora: agora, itens: Object.values(db.itens).filter(function (r) { return !p.desde || r.atualizado >= p.desde; }) });
      case 'salvar': {
        const a = db.itens[p.item.id];
        if (a && p.base && a.atualizado !== p.base) return Promise.reject(ErroApi('conflito', 'Alterado por outra pessoa.', { atual: a }));
        const novo = montar(p.colecao, p.item, a);
        if (p.colecao === 'arquivos' && a) ['nome', 'mime', 'tamanho', 'dadosDemo'].forEach(function (k) { novo[k] = a[k]; });
        db.itens[novo.id] = novo; gravar();
        return Promise.resolve({ ok: true, item: novo });
      }
      case 'apagar': {
        const a = db.itens[p.id];
        if (a) { a.apagado = true; a.atualizado = agora; a.autor = autor(); gravar(); }
        return Promise.resolve({ ok: true, item: a });
      }
      case 'demoArquivo': {
        const novo = montar('arquivos', p.item, null);
        novo.dadosDemo = p.dados || '';
        db.itens[novo.id] = novo; gravar();
        return Promise.resolve({ ok: true, item: novo });
      }
      case 'baixar': {
        const a = db.itens[p.id];
        if (!a || !a.dadosDemo) return Promise.reject(ErroApi('demo', 'No modo de teste, arquivos grandes guardam só a miniatura.'));
        return Promise.resolve({ ok: true, parte: 0, total: 1, mime: a.mime, nome: a.nome, dados: a.dadosDemo });
      }
    }
    return Promise.reject(ErroApi('acao', 'Ação desconhecida.'));
  }

  /* ========================================================= sincronia === */
  async function sincronizar(tudo) {
    if (st.sincronizando) return;
    st.sincronizando = true; status();
    try {
      const r = await chamar({ acao: 'sync', desde: tudo ? '' : st.desde });
      if (tudo) COLS.forEach(function (c) { st.db[c].clear(); });
      let mudou = tudo || !st.carregou;
      r.itens.forEach(function (it) {
        const a = st.db[it._col] && st.db[it._col].get(it.id);
        if (!a || a.atualizado !== it.atualizado) { aplicar(it); mudou = true; }
      });
      const primeira = !st.carregou;
      st.erroCodigo = false;
      st.desde = r.agora; st.carregou = true; st.erroSync = '';
      if (primeira || (tudo && st.rota && st.rota.v !== 'editar')) render();
      else if (mudou) atualizarTela();
    } catch (e) {
      st.erroSync = e.message;
      st.erroCodigo = e.code === 'codigo';
      if (st.erroCodigo) pedirCodigo();
      if (!st.carregou) atualizarTela();
    } finally {
      st.sincronizando = false; status();
    }
  }

  function status() {
    const el = $('#status');
    if (!el) return;
    let cls = 'ok', txt = 'Em dia';
    if (DEMO) { cls = 'demo'; txt = 'Modo de teste'; }
    else if (st.sincronizando) { cls = 'sync'; txt = 'Sincronizando…'; }
    else if (st.erroCodigo) { cls = 'erro'; txt = 'Falta o código'; }
    else if (st.erroSync) { cls = 'erro'; txt = 'Sem conexão'; }
    el.className = 'status ' + cls;
    el.title = st.erroSync || txt;
    el.innerHTML = '<i></i>' + esc(txt);
  }

  /* ========================================================= rotas ======= */
  function lerRota() {
    const h = location.hash.replace(/^#\/?/, '');
    const i = h.indexOf('?');
    const partes = (i >= 0 ? h.slice(0, i) : h).split('/').filter(Boolean);
    const params = new URLSearchParams(i >= 0 ? h.slice(i + 1) : '');
    let c = partes[0];
    if (!S.colecoes[c]) c = 'historias';
    if (partes[1] === 'novo') return { v: 'editar', col: c, id: null, params: params };
    if (partes[1] && partes[2] === 'editar') return { v: 'editar', col: c, id: partes[1], params: params };
    if (partes[1]) return { v: 'ver', col: c, id: partes[1], params: params };
    return { v: 'lista', col: c, params: params };
  }

  function navegar() {
    if (st.rota && st.rota.v === 'lista') st.rolagem[st.rota.col] = window.scrollY;
    st.anterior = st.rota;
    st.rota = lerRota();
    if (st.rota.v === 'lista' && st.colLista !== st.rota.col) { st.busca = ''; st.filtro = ''; st.colLista = st.rota.col; }
    st.editando = null;
    pararDitado();
    if (perg.timer) salvarRespostas();
    render();
    window.scrollTo(0, st.rota.v === 'lista' ? (st.rolagem[st.rota.col] || 0) : 0);
  }

  function voltar() {
    if (st.navegou && history.length > 1) history.back();
    else location.hash = '#/' + st.rota.col;
  }

  /* ========================================================= telas ======= */
  function render() {
    app.innerHTML =
      '<header class="topo"><a class="marca" href="#/historias"><span class="logo">📚</span><span>Coletânea<small>Histórias da Família</small></span></a>' +
      '<span id="status" class="status"></span>' +
      '<button class="icone-btn" data-acao="config" aria-label="Configurações">⚙️</button></header>' +
      '<main id="tela" class="tela">' + tela() + '</main>' +
      '<nav class="abas">' + COLS.map(function (c) {
        const ativo = st.rota.col === c ? ' ativo' : '';
        return '<a class="aba' + ativo + '" href="#/' + c + '"><span>' + col_(c).icone + '</span>' + esc(col_(c).nome) + '</a>';
      }).join('') + '</nav>' +
      '<div id="envios" class="envios"></div>';
    status();
    desenharEnvios();
    if (st.rota.v === 'editar') prepararForm();
  }

  /** Dados mudaram: redesenha só o que não atrapalha quem está digitando. */
  function atualizarTela() {
    if (!st.rota) return;
    if (st.rota.col === 'respostas') { if (st.carregou) atualizarPerguntas(); return; }
    if (st.rota.v === 'lista') { const l = $('#lista'); if (l) { l.innerHTML = listaCorpo(); const n = $('#contagem'); if (n) n.textContent = vivos(st.rota.col).length; } else render(); }
    else if (st.rota.v === 'ver') $('#tela').innerHTML = tela();
    else if (st.rota.v === 'editar') avisoEdicao();
  }

  function tela() {
    if (!st.carregou && !DEMO) {
      if (st.erroSync) return '<div class="vazio"><p>Não deu para falar com o servidor.</p><p class="fraco">' + esc(st.erroSync) + '</p><button class="btn" data-acao="sync">Tentar de novo</button></div>';
      return '<div class="vazio"><span class="girando"></span><p>Carregando a coletânea…</p></div>';
    }
    const r = st.rota;
    if (r.col === 'respostas') return telaPerguntas();
    if (r.v === 'lista') return telaLista(r.col);
    if (r.v === 'ver') return telaVer(r.col, r.id);
    return telaEditar(r.col, r.id, r.params);
  }

  /* ---------------------------------------------------------- lista ----- */
  function telaLista(c) {
    const d = col_(c);
    let h = '<div class="lista-topo"><h1>' + d.icone + ' ' + esc(d.nome) + ' <span id="contagem" class="contagem">' + vivos(c).length + '</span></h1>' +
      '<input id="busca" type="search" placeholder="Buscar em ' + esc(d.nome.toLowerCase()) + '…" value="' + esc(st.busca) + '" autocomplete="off">';
    if (d.filtro) {
      h += '<div class="chips rolar">' + ['', ...d.filtro.op].map(function (o) {
        return '<button class="chip' + (st.filtro === o ? ' ativo' : '') + '" data-acao="filtro" data-v="' + esc(o) + '">' + esc(o || 'Todos') + '</button>';
      }).join('') + '</div>';
    }
    h += '</div><div id="lista">' + listaCorpo() + '</div>';
    if (c === 'arquivos') {
      h += '<label class="fab">＋ Enviar fotos e arquivos<input type="file" multiple hidden data-enviar-lista></label>';
    } else {
      h += '<a class="fab" href="#/' + c + '/novo">＋ ' + esc(d.novo) + '</a>';
    }
    return h;
  }

  function listaCorpo() {
    const c = st.rota.col, d = col_(c);
    const todos = vivos(c);
    const q = semAcento(st.busca.trim());
    const lista = ordenar(c, todos.filter(function (it) {
      if (st.filtro && d.filtro && it[d.filtro.k] !== st.filtro) return false;
      if (!q) return true;
      const texto = Object.keys(it).filter(function (k) { return k !== 'miniatura' && k !== 'dadosDemo'; }).map(function (k) { return it[k]; }).join(' ');
      return semAcento(texto + ' ' + nomes(it.pessoas)).indexOf(q) >= 0;
    }));
    if (!todos.length) {
      let h = '<div class="vazio"><p>' + esc(d.vazio) + '</p>';
      if (c === 'historias' && !DEMO) h += '<button class="btn sec" data-acao="exemplos">Ver um exemplo (o dia do Epifany)</button>';
      return h + '</div>';
    }
    if (!lista.length) return '<div class="vazio"><p>Nada encontrado.</p></div>';
    if (c === 'arquivos') return gradeArquivos(lista);
    return '<div class="linhas">' + lista.map(function (it) { return linhaHTML(c, it); }).join('') + '</div>';
  }

  function linhaHTML(c, it) {
    const d = col_(c);
    const foto = miniatura(it.foto);
    const av = foto ? '<img src="' + esc(foto) + '" alt="">' : '<span>' + esc(iniciais(titulo(c, it)) || d.icone) + '</span>';
    return '<a class="linha" href="#/' + c + '/' + esc(it.id) + '"><span class="avatar">' + av + '</span>' +
      '<span class="linha-txt"><b>' + esc(titulo(c, it)) + '</b><small>' + esc(d.sub(it, nomes) || '') + '</small></span>' +
      '<span class="linha-autor">' + esc(it.autor || '') + '</span></a>';
  }
  function iniciais(s) { return String(s || '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join(''); }

  function iconeArquivo(a) {
    const m = a.mime || '';
    return /^audio/.test(m) ? '🎵' : /^video/.test(m) ? '🎬' : /^image/.test(m) ? '🖼️' : '📄';
  }
  function gradeArquivos(lista) {
    return '<div class="grade-arq">' + lista.map(function (a) {
      const img = a.miniatura ? '<img src="' + esc(a.miniatura) + '" alt="" loading="lazy">' : '<span class="arq-icone">' + iconeArquivo(a) + '</span>';
      return '<a class="arq" href="#/arquivos/' + esc(a.id) + '">' + img + (a.descricao ? '<small>' + esc(a.descricao) + '</small>' : '<small class="sem-desc">＋ descrição</small>') + '</a>';
    }).join('') + '</div>';
  }

  /* ---------------------------------------------------------- ver ------- */
  function telaVer(c, id) {
    const it = pegar(c, id);
    const d = col_(c);
    if (!it) return '<div class="vazio"><p>Este item não existe mais (ou foi para a lixeira).</p><a class="btn" href="#/' + c + '">Voltar</a></div>';
    let h = '<div class="barra"><button class="icone-btn" data-acao="voltar" aria-label="Voltar">‹</button><h1>' + esc(titulo(c, it)) + '</h1>' +
      '<a class="btn peq" href="#/' + c + '/' + esc(id) + '/editar">Editar</a></div>';

    if (c === 'arquivos') {
      h += '<div class="arq-grande">' + (it.miniatura ? '<img src="' + esc(it.miniatura) + '" alt="">' : '<span class="arq-icone">' + iconeArquivo(it) + '</span>') + '</div>' +
        '<p class="fraco centro">' + esc(it.nome || '') + ' · ' + fmtTam(it.tamanho) + '</p>' +
        '<div class="botoes">' + (/^(image|audio|video)\//.test(it.mime || '') ? '<button class="btn" data-acao="abrir-arq" data-id="' + esc(id) + '">Ver em tamanho real</button>' : '') +
        '<button class="btn sec" data-acao="baixar-arq" data-id="' + esc(id) + '">Baixar</button></div>' +
        (it.descricao ? '' : '<a class="btn grande" href="#/arquivos/' + esc(id) + '/editar">✏️ Escrever uma descrição</a>');
    }
    const foto = miniatura(it.foto);
    if (foto) h += '<div class="foto-grande"><img src="' + esc(foto) + '" alt=""></div>';

    h += '<dl class="ficha">';
    d.campos.forEach(function (f) {
      if (f.t === 'arquivo') return;
      if (f.se && !f.se(it)) return;
      const v = it[f.k];
      if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) return;
      let val;
      if (f.t === 'ref') {
        const ids = f.multi ? v : [v];
        val = ids.map(function (rid) {
          const r = pegar(f.col, rid);
          return r ? '<a class="chip" href="#/' + f.col + '/' + esc(rid) + '">' + esc(titulo(f.col, r)) + '</a>' : '';
        }).join(' ');
      } else if (f.t === 'arquivo') {
        const a = pegar('arquivos', v);
        val = a ? '<a href="#/arquivos/' + esc(v) + '">' + esc(a.descricao || a.nome) + '</a>' : '';
      } else val = '<span class="pre">' + esc(v) + '</span>';
      if (val) h += (f.semRotulo ? '' : '<dt>' + esc(f.l) + '</dt>') + '<dd class="texto-livre">' + val + '</dd>';
    });
    h += '</dl>';

    h += relacionados(c, it);
    h += '<p class="meta">Criado por ' + esc(it.criadoPor || '?') + ' em ' + fmtData(it.criado) +
      (it.atualizado !== it.criado ? '<br>Última alteração: ' + esc(it.autor || '?') + ' em ' + fmtData(it.atualizado) : '') + '</p>';
    return h;
  }

  function secao(tituloSecao, conteudo, botoes) {
    return '<section class="secao"><h2>' + esc(tituloSecao) + '</h2>' + (conteudo || '<p class="fraco">Nada ainda.</p>') +
      (botoes ? '<div class="botoes">' + botoes + '</div>' : '') + '</section>';
  }
  const linhas = function (c, lista) { return lista.length ? '<div class="linhas">' + ordenar(c, lista).map(function (x) { return linhaHTML(c, x); }).join('') + '</div>' : ''; };
  const enviarBtn = function (preset) {
    return '<label class="btn sec">＋ Foto ou arquivo<input type="file" multiple hidden data-enviar-preset="' + esc(JSON.stringify(preset)) + '"></label>';
  };

  function relacionados(c, it) {
    const id = it.id;
    if (c === 'pessoas') {
      const fs = vivos('arquivos').filter(function (x) { return contem(x.pessoas, id); });
      return secao('Fotos e arquivos', fs.length ? gradeArquivos(fs) : '', enviarBtn({ pessoas: [id] }));
    }
    if (c === 'historias') {
      const fs = vivos('arquivos').filter(function (x) { return x.historia === id; });
      return secao('Fotos e arquivos', fs.length ? gradeArquivos(fs) : '', enviarBtn({ historia: id, pessoas: it.pessoas || [] }));
    }
    return '';
  }

  /* ---------------------------------------------------------- editar ---- */
  function telaEditar(c, id, params) {
    const d = col_(c);
    const existente = id ? pegar(c, id) : null;
    if (id && !existente) return '<div class="vazio"><p>Este item não existe mais.</p><a class="btn" href="#/' + c + '">Voltar</a></div>';
    if (!id && c === 'arquivos') return '<div class="vazio"><p>Arquivos entram pelo botão de envio.</p><a class="btn" href="#/arquivos">Ir para Arquivos</a></div>';
    const v = existente ? Object.assign({}, existente) : {};
    if (!existente) {
      params.forEach(function (val, k) {
        const f = d.campos.find(function (x) { return x.k === k; });
        if (f) v[k] = f.t === 'ref' && f.multi ? val.split(',').filter(Boolean) : val;
      });
    }
    st.editando = { col: c, id: id, novoId: existente ? '' : uid(), base: existente ? existente.atualizado : '', valores: v };
    let h = '<div class="barra"><button class="icone-btn" data-acao="voltar" aria-label="Cancelar">✕</button><h1>' +
      (existente ? (c === 'arquivos' ? 'Descrever a foto' : 'Editar ' + esc(d.um)) : esc(d.novo)) + '</h1>' +
      '<button class="btn peq" data-acao="salvar">Salvar</button></div><div id="aviso-edicao"></div>';
    if (c === 'arquivos' && existente) h += '<div class="arq-grande">' + (existente.miniatura ? '<img src="' + esc(existente.miniatura) + '" alt="">' : '<span class="arq-icone">' + iconeArquivo(existente) + '</span>') + '</div>';
    if (S.comAudio.indexOf(c) >= 0) h += '<section class="painel-audio" id="painel-audio">' + conteudoAudio() + '</section>';
    h += '<form id="form" class="form" autocomplete="off" novalidate>' + d.campos.map(function (f) { return campoHTML(f, v[f.k]); }).join('') +
      '<button class="btn grande" type="submit">Salvar</button>' +
      (existente ? '<button class="btn perigo" type="button" data-acao="apagar">Mandar para a lixeira</button>' : '') + '</form>';
    return h;
  }

  function campoHTML(f, v) {
    const nome = esc(f.k);
    const req = f.req ? ' <b class="obrig">*</b>' : '';
    let inp = '';
    if (f.t === 'text') inp = '<input name="' + nome + '" maxlength="300" value="' + esc(v) + '" placeholder="' + esc(f.ph || '') + '">';
    else if (f.t === 'textarea') inp = '<textarea name="' + nome + '" rows="' + (f.enorme ? 14 : f.grande ? 7 : 3) + '" maxlength="20000" placeholder="' + esc(f.ph || '') + '">' + esc(v) + '</textarea>';
    else if (f.t === 'number') inp = '<input name="' + nome + '" type="number" inputmode="numeric" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + esc(v) + '">';
    else if (f.t === 'select') {
      const ops = f.op.slice();
      if (v && ops.indexOf(v) < 0) ops.push(v);
      inp = '<select name="' + nome + '"><option value="">—</option>' + ops.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
    } else if (f.t === 'ref' && f.multi) {
      const ops = ordenar(f.col, vivos(f.col));
      const sel = Array.isArray(v) ? v : [];
      inp = ops.length
        ? (ops.length > 10 ? '<input type="search" class="filtro-ref" placeholder="Filtrar…" data-filtra="' + nome + '">' : '') +
          '<div class="chips" data-ref="' + nome + '">' + ops.map(function (o) {
            return '<label class="chip"><input type="checkbox" name="' + nome + '" value="' + esc(o.id) + '"' + (sel.indexOf(o.id) >= 0 ? ' checked' : '') + '><span>' + esc(titulo(f.col, o)) + '</span></label>';
          }).join('') + '</div>'
        : '<p class="fraco">Nenhum cadastro em ' + esc(col_(f.col).nome) + ' ainda.</p>';
    } else if (f.t === 'ref') {
      const ops = ordenar(f.col, vivos(f.col));
      inp = '<select name="' + nome + '"><option value="">—</option>' + ops.map(function (o) {
        return '<option value="' + esc(o.id) + '"' + (o.id === v ? ' selected' : '') + '>' + esc(titulo(f.col, o)) + '</option>';
      }).join('') + '</select>';
    } else if (f.t === 'arquivo') {
      const imgs = ordenar('arquivos', vivos('arquivos').filter(function (a) { return a.miniatura; }));
      inp = '<div class="campo-arq"><input type="hidden" name="' + nome + '" value="' + esc(v || '') + '">' +
        '<span class="arq-prev" data-prev="' + nome + '">' + (miniatura(v) ? '<img src="' + esc(miniatura(v)) + '" alt="">' : '—') + '</span>' +
        '<div class="arq-acoes"><select data-escolhe="' + nome + '"><option value="">Escolher das fotos já enviadas…</option>' +
        imgs.map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === v ? ' selected' : '') + '>' + esc(a.descricao || a.nome) + '</option>'; }).join('') +
        '</select><label class="btn sec peq">Enviar foto<input type="file" accept="image/*" hidden data-envia-campo="' + nome + '"></label>' +
        (v ? '<button type="button" class="btn sec peq" data-acao="tirar-foto" data-k="' + nome + '">Tirar</button>' : '') + '</div></div>';
    }
    return '<div class="campo' + (f.meio ? ' meio' : '') + '" data-campo="' + nome + '">' + (f.semRotulo ? '' : '<label class="rotulo">' + esc(f.l) + req + '</label>') + inp +
      (f.dica ? '<small class="dica">' + esc(f.dica) + '</small>' : '') + '</div>';
  }

  function lerForm() {
    const form = $('#form');
    const c = st.editando.col;
    const v = {};
    col_(c).campos.forEach(function (f) {
      if (f.t === 'ref' && f.multi) {
        v[f.k] = $$('input[name="' + f.k + '"]:checked', form).map(function (i) { return i.value; });
      } else {
        const el = form.elements[f.k];
        if (!el) return;
        let x = el.value;
        if (f.t === 'number') x = x === '' ? '' : Number(x);
        else if (typeof x === 'string') x = x.trim();
        v[f.k] = x;
      }
    });
    col_(c).campos.forEach(function (f) { if (f.se && !f.se(v)) v[f.k] = f.t === 'ref' && f.multi ? [] : ''; });
    return v;
  }

  function prepararForm() {
    if (!$('#form')) return;
    visibilidade();
  }
  function visibilidade() {
    const c = st.editando.col;
    const v = lerForm();
    col_(c).campos.forEach(function (f) {
      const el = $('[data-campo="' + f.k + '"]');
      if (el && f.se) el.hidden = !f.se(v);
    });
  }

  function avisoEdicao() {
    const e = st.editando, el = $('#aviso-edicao');
    if (!e || !e.id || !el) return;
    const agora = st.db[e.col].get(e.id);
    if (agora && agora.atualizado !== e.base) {
      el.innerHTML = '<div class="aviso">' + esc(agora.autor || 'Alguém') + (agora.apagado ? ' mandou este item para a lixeira' : ' acabou de alterar este item') +
        '. Ao salvar, você vai poder escolher qual versão fica.</div>';
    }
  }

  async function salvar(baseForcada) {
    pararDitado();
    const e = st.editando;
    if (!e) return;
    const c = e.col;
    const v = lerForm();
    const falta = col_(c).campos.find(function (f) { return f.req && (!v[f.k] || (Array.isArray(v[f.k]) && !v[f.k].length)) && !(f.se && !f.se(v)); });
    if (falta) {
      toast('Preencha: ' + falta.l, 'erro');
      const el = $('#form').elements[falta.k];
      if (el && el.focus) el.focus();
      return;
    }
    const existente = e.id ? st.db[c].get(e.id) : null;
    const item = Object.assign({}, existente || { id: e.novoId || uid() }, v, { apagado: false });
    delete item._col;
    const botoes = $$('[data-acao="salvar"], #form [type="submit"]');
    botoes.forEach(function (b) { b.disabled = true; });
    try {
      const r = await chamar({ acao: 'salvar', colecao: c, item: item, base: baseForcada || e.base, legivel: legivel(c, item) });
      aplicar(r.item);
      toast('Salvo!');
      const ant = st.anterior;
      if (e.id && ant && ant.v === 'ver' && ant.id === e.id) history.back();
      else location.replace('#/' + c + '/' + r.item.id);
    } catch (err) {
      if (err.code === 'conflito') conflito(c, item, err.extra && err.extra.atual);
      else if (err.code === 'codigo') pedirCodigo();
      else toast(err.message, 'erro');
    } finally {
      botoes.forEach(function (b) { b.disabled = false; });
    }
  }

  function conflito(c, meu, deles) {
    if (!deles) return toast('Conflito ao salvar. Tente de novo.', 'erro');
    const quem = deles.autor || 'Outra pessoa';
    const difs = col_(c).campos.filter(function (f) { return JSON.stringify(meu[f.k] || '') !== JSON.stringify(deles[f.k] || ''); });
    const mostra = function (f, x) {
      if (f.t === 'ref') return esc((f.multi ? (x || []) : (x ? [x] : [])).map(function (id) { return titulo(f.col, pegar(f.col, id)); }).join(', ')) || '<i>vazio</i>';
      return x === undefined || x === '' ? '<i>vazio</i>' : esc(x);
    };
    modal({
      titulo: quem + ' alterou isto enquanto você editava',
      corpo: (deles.apagado ? '<p>' + esc(quem) + ' mandou este item para a lixeira.</p>' : '') +
        (difs.length ? difs.map(function (f) {
          return '<div class="dif"><b>' + esc(f.l) + '</b><div><small>Versão de ' + esc(quem) + '</small><p class="pre">' + mostra(f, deles[f.k]) + '</p></div>' +
            '<div><small>A sua</small><p class="pre">' + mostra(f, meu[f.k]) + '</p></div></div>';
        }).join('') : '<p>As duas versões estão iguais.</p>'),
      botoes: [
        { t: 'Gravar a minha', fn: function () { salvar(deles.atualizado); } },
        { t: 'Ficar com a de ' + quem, sec: true, fn: function () { aplicar(deles); voltar(); } },
        { t: 'Continuar editando', sec: true },
      ],
    });
  }

  async function apagar() {
    const e = st.editando;
    if (!e || !e.id) return;
    if (!confirm('Mandar "' + titulo(e.col, st.db[e.col].get(e.id)) + '" para a lixeira? Dá para recuperar depois em ⚙️ → Lixeira.')) return;
    try {
      const r = await chamar({ acao: 'apagar', colecao: e.col, id: e.id });
      if (r.item) aplicar(Object.assign({ _col: e.col }, r.item));
      toast('Foi para a lixeira.');
      location.replace('#/' + e.col);
    } catch (err) { toast(err.message, 'erro'); }
  }

  /* ========================================================= arquivos ==== */
  function lerComoBase64(blob) {
    return new Promise(function (ok, falha) {
      const r = new FileReader();
      r.onload = function () { ok(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { falha(r.error); };
      r.readAsDataURL(blob);
    });
  }
  function carregarImagem(file) {
    return new Promise(function (ok, falha) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () { ok(img); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); };
      img.onerror = function () { URL.revokeObjectURL(url); falha(new Error('imagem')); };
      img.src = url;
    });
  }
  function desenhar(img, max) {
    const esc_ = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(img.naturalWidth * esc_));
    cv.height = Math.max(1, Math.round(img.naturalHeight * esc_));
    const g = cv.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.drawImage(img, 0, 0, cv.width, cv.height);
    return cv;
  }

  async function enviarArquivos(files, preset) {
    const enviados = [];
    for (let i = 0; i < files.length; i++) {
      const r = await enviarUm(files[i], preset || {});
      if (r) enviados.push(r);
    }
    if (enviados.length) atualizarTela();
    return enviados;
  }

  async function enviarUm(file, preset) {
    const env = { uid: uid(), nome: file.name, prog: 0, erro: '' };
    st.envios.push(env); desenharEnvios();
    try {
      let blob = file, mime = file.type || 'application/octet-stream', nome = file.name || 'arquivo', mini = '';
      if (/^image\//.test(mime) && !/gif|svg/.test(mime)) {
        try {
          const img = await carregarImagem(file);
          mini = desenhar(img, 360).toDataURL('image/jpeg', 0.72);
          if (file.size > 1.5 * 1024 * 1024 || Math.max(img.naturalWidth, img.naturalHeight) > 2400) {
            blob = await new Promise(function (ok) { desenhar(img, 2400).toBlob(ok, 'image/jpeg', 0.86); });
            mime = 'image/jpeg';
            nome = nome.replace(/\.[^.]+$/, '') + '.jpg';
          }
        } catch (e) { /* formato que o navegador não abre: envia como veio */ }
      }
      if (blob.size > MAX_MB * 1024 * 1024) throw new Error('"' + file.name + '" passa de ' + MAX_MB + ' MB.');
      const item = {
        id: uid(), descricao: preset.descricao || '', pessoas: preset.pessoas || [], historia: preset.historia || '',
        miniatura: mini, nome: nome, mime: mime, tamanho: blob.size,
      };
      let r;
      if (DEMO) {
        r = await chamar({ acao: 'demoArquivo', item: item, dados: blob.size < 600 * 1024 ? await lerComoBase64(blob) : '' });
      } else {
        const total = Math.max(1, Math.ceil(blob.size / PARTE_BYTES));
        const envio = uid();
        for (let n = 0; n < total; n++) {
          const dados = await lerComoBase64(blob.slice(n * PARTE_BYTES, (n + 1) * PARTE_BYTES));
          const ultima = n === total - 1;
          r = await chamar({ acao: 'parte', envio: envio, n: n, total: total, dados: dados, item: ultima ? item : undefined, legivel: ultima ? legivel('arquivos', item) : undefined });
          env.prog = (n + 1) / total; desenharEnvios();
        }
      }
      aplicar(r.item);
      st.envios = st.envios.filter(function (x) { return x !== env; }); desenharEnvios();
      return r.item;
    } catch (e) {
      env.erro = e.message || 'Falhou.'; desenharEnvios();
      setTimeout(function () { st.envios = st.envios.filter(function (x) { return x !== env; }); desenharEnvios(); }, 8000);
      if (e.code === 'codigo') pedirCodigo();
      return null;
    }
  }

  function desenharEnvios() {
    const el = $('#envios');
    if (!el) return;
    el.innerHTML = st.envios.map(function (e) {
      return '<div class="envio' + (e.erro ? ' erro' : '') + '"><span>' + esc(e.erro ? '⚠️ ' + e.erro : 'Enviando ' + e.nome) + '</span>' +
        (e.erro ? '' : '<i style="width:' + Math.max(6, Math.round(e.prog * 100)) + '%"></i>') + '</div>';
    }).join('');
  }

  async function baixarArquivo(id) {
    const a = pegar('arquivos', id);
    toast('Buscando o arquivo…');
    const partes = [];
    let r = await chamar({ acao: 'baixar', id: id, parte: 0 });
    partes.push(r.dados);
    for (let n = 1; n < r.total; n++) { r = await chamar({ acao: 'baixar', id: id, parte: n }); partes.push(r.dados); }
    const bytes = partes.map(function (b64) {
      const bin = atob(b64), u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return u;
    });
    return { blob: new Blob(bytes, { type: r.mime || (a && a.mime) || 'application/octet-stream' }), nome: r.nome || (a && a.nome) || 'arquivo' };
  }

  async function abrirArquivo(id, salvarNoAparelho) {
    try {
      const f = await baixarArquivo(id);
      const url = URL.createObjectURL(f.blob);
      const m = f.blob.type;
      if (salvarNoAparelho || !/^(image|audio|video)\//.test(m)) {
        const a = document.createElement('a');
        a.href = url; a.download = f.nome; document.body.appendChild(a); a.click(); a.remove();
      } else {
        const midia = /^image/.test(m) ? '<img src="' + url + '" alt="">' : /^audio/.test(m) ? '<audio src="' + url + '" controls autoplay></audio>' : '<video src="' + url + '" controls autoplay playsinline></video>';
        modal({ titulo: f.nome, corpo: '<div class="midia">' + midia + '</div>', botoes: [{ t: 'Fechar' }], aoFechar: function () { URL.revokeObjectURL(url); } });
      }
    } catch (e) { toast(e.message, 'erro'); }
  }


  /* ========================================================= ditado ====== */
  /* O texto vai sendo escrito enquanto a pessoa fala (reconhecimento de voz do próprio
     navegador; funciona no Chrome do Android e no Safari do iPhone). */
  const Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
  const ditado = { rec: null, ligado: false, base: '', final: '' };

  function conteudoAudio() {
    if (!Reconhecedor) {
      return '<p class="fraco">🎙️ Para falar em vez de digitar, toque no <b>microfone do teclado</b> do celular: o texto vai sendo escrito enquanto você fala.</p>';
    }
    if (ditado.ligado) {
      return '<div class="gravando"><span class="ponto"></span>Ouvindo… pode falar. O texto vai aparecendo aqui embaixo.</div>' +
        '<button type="button" class="btn perigo" data-acao="parar-ditado">■ Parar</button>';
    }
    return '<button type="button" class="btn" data-acao="ditar">🎙️ Falar em vez de digitar</button>' +
      '<small class="dica">Toque, fale, e o texto vai sendo escrito. Depois é só conferir e salvar.</small>';
  }
  function redesenharAudio() { const p = $('#painel-audio'); if (p) p.innerHTML = conteudoAudio(); }

  function campoTexto() { const f = $('#form'); return f ? f.elements.texto : null; }
  function juntar(a, b) {
    a = a || ''; b = (b || '').trim();
    if (!b) return a;
    if (!a.trim()) return b.charAt(0).toUpperCase() + b.slice(1);
    const sep = /\s$/.test(a) ? '' : ' ';
    return a + sep + (/[.!?…]\s*$/.test(a) ? b.charAt(0).toUpperCase() + b.slice(1) : b);
  }

  function ditar() {
    const t = campoTexto();
    if (!t) return;
    const rec = new Reconhecedor();
    rec.lang = 'pt-BR';
    rec.continuous = true;
    rec.interimResults = true;
    ditado.rec = rec; ditado.ligado = true; ditado.final = '';
    ditado.base = t.value.trim() ? t.value.replace(/\s+$/, '') + '\n\n' : '';
    rec.onresult = function (ev) {
      let parcial = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (r.isFinal) ditado.final = juntar(ditado.final, r[0].transcript);
        else parcial += r[0].transcript;
      }
      const tt = campoTexto();
      if (!tt) return;
      tt.value = juntar(ditado.base + ditado.final, parcial);
      tt.scrollTop = tt.scrollHeight;
    };
    rec.onerror = function (ev) {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        ditado.ligado = false;
        toast('O navegador não deixou usar o microfone. Libere a permissão do microfone para este site.', 'erro');
      } else if (ev.error === 'network') {
        ditado.ligado = false;
        toast('O ditado precisa de internet.', 'erro');
      }
    };
    rec.onend = function () {
      // o navegador encerra sozinho depois de um silêncio: se a pessoa não tocou em Parar, continua ouvindo
      ditado.base = juntar(ditado.base, ditado.final);
      if (ditado.base.trim() && !/[.!?…:,]\s*$/.test(ditado.base) && !/\n\s*$/.test(ditado.base)) ditado.base = ditado.base.replace(/\s+$/, '') + '.';
      if (ditado.base && !/\s$/.test(ditado.base)) ditado.base += ' ';
      ditado.final = '';
      const tt = campoTexto();
      if (tt) tt.value = ditado.base.replace(/\s+$/, '');
      if (ditado.ligado && tt) { try { rec.start(); return; } catch (e) { /* encerra */ } }
      ditado.ligado = false; ditado.rec = null;
      redesenharAudio();
    };
    try { rec.start(); } catch (e) { ditado.ligado = false; toast('Não deu para começar o ditado.', 'erro'); }
    redesenharAudio();
  }

  function pararDitado() {
    if (!ditado.rec) return;
    ditado.ligado = false;
    try { ditado.rec.stop(); } catch (e) { /* já parou */ }
    redesenharAudio();
  }

  /* ========================================================= janelas ===== */
  function modal(o) {
    const fundo = document.createElement('div');
    fundo.className = 'modal-fundo';
    fundo.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><h2>' + esc(o.titulo || '') + '</h2><div class="modal-corpo">' + (o.corpo || '') + '</div>' +
      '<div class="botoes">' + (o.botoes || []).map(function (b, i) { return '<button class="btn' + (b.sec ? ' sec' : '') + (b.perigo ? ' perigo' : '') + '" data-i="' + i + '">' + esc(b.t) + '</button>'; }).join('') + '</div></div>';
    document.body.appendChild(fundo);
    const fechar = function () { fundo.remove(); if (o.aoFechar) o.aoFechar(); };
    fundo.addEventListener('click', function (ev) {
      if (ev.target === fundo && o.fechavel !== false) return fechar();
      const b = ev.target.closest('[data-i]');
      if (!b) return;
      const def = o.botoes[Number(b.dataset.i)];
      if (def.fn && def.fn(fundo) === false) return;
      fechar();
    });
    if (o.depois) o.depois(fundo);
    return fundo;
  }

  function pedirNome(obrigatorio) {
    const nomes_ = CFG.JOGADORES || [];
    modal({
      titulo: 'Quem está preenchendo?',
      corpo: '<p>Não precisa de login. O seu nome só aparece ao lado do que você escrever.</p>' +
        '<div class="chips">' + nomes_.map(function (n) { return '<button class="chip grande" data-nome="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
        '<label class="rotulo">Ou digite seu nome</label><input id="nome-livre" maxlength="40" value="' + esc(nomes_.indexOf(autor()) < 0 ? autor() : '') + '">',
      fechavel: !obrigatorio,
      botoes: [{ t: 'Pronto', fn: function (m) {
        const v = $('#nome-livre', m).value.trim();
        if (!v) { toast('Escolha ou digite um nome.', 'erro'); return false; }
        lsSet(K.autor, v); render();
      } }],
      depois: function (m) {
        m.addEventListener('click', function (ev) {
          const b = ev.target.closest('[data-nome]');
          if (!b) return;
          lsSet(K.autor, b.dataset.nome); m.remove(); render();
          toast('Oi, ' + b.dataset.nome + '!');
        });
      },
    });
  }

  let pedindoCodigo = false;
  function pedirCodigo() {
    if (pedindoCodigo) return;
    pedindoCodigo = true;
    modal({
      titulo: 'Código da família',
      corpo: '<p>Digite o código que o Carlos passou. Só precisa fazer isso uma vez neste aparelho.</p><input id="codigo" autocomplete="off" autocapitalize="off">',
      fechavel: false,
      botoes: [{ t: 'Entrar', fn: function (m) {
        lsSet(K.codigo, $('#codigo', m).value.trim());
        pedindoCodigo = false;
        sincronizar(true);
      } }],
    });
  }

  function config() {
    const apagados = [];
    COLS.forEach(function (c) { st.db[c].forEach(function (r) { if (r.apagado) apagados.push(r); }); });
    const docs = CFG.REPO_URL ? '<h3>Documentos do jogo</h3><div class="links">' +
      [['REGRAS.md', 'Ideia das regras do jogo'], ['LORE.md', 'O tom da zoeira']].map(function (d) {
        return '<a href="' + esc(CFG.REPO_URL.replace(/\/$/, '') + '/blob/main/docs/' + d[0]) + '" target="_blank" rel="noopener">📄 ' + d[1] + '</a>';
      }).join('') + '</div>' : '';
    modal({
      titulo: 'Configurações',
      corpo: '<p>Você está preenchendo como <b>' + esc(autor() || '—') + '</b>. <button class="link" data-x="nome">Trocar</button></p>' +
        (DEMO ? '<div class="aviso">Modo de teste: tudo fica só neste aparelho. Para a família inteira ver e editar junto, configure o servidor (README, parte "Instalação").</div>' : '') +
        docs +
        '<h3>Dados</h3><div class="botoes col">' +
        '<button class="btn sec" data-x="sync">Sincronizar agora</button>' +
        '<button class="btn sec" data-x="lixeira">Lixeira (' + apagados.length + ')</button>' +
        '<button class="btn sec" data-x="backup">Baixar uma cópia de tudo (.json)</button>' +
        (DEMO ? '<button class="btn perigo" data-x="zerar">Apagar os dados de teste</button>' : '<button class="btn sec" data-x="codigo">Trocar o código da família</button>') +
        '</div>',
      botoes: [{ t: 'Fechar', sec: true }],
      depois: function (m) {
        m.addEventListener('click', function (ev) {
          const b = ev.target.closest('[data-x]');
          if (!b) return;
          const x = b.dataset.x;
          m.remove();
          if (x === 'nome') pedirNome(false);
          else if (x === 'sync') sincronizar(true);
          else if (x === 'lixeira') lixeira();
          else if (x === 'backup') backup();
          else if (x === 'codigo') pedirCodigo();
          else if (x === 'zerar' && confirm('Apagar todos os dados de teste deste aparelho?')) { localStorage.removeItem(K.demo); location.reload(); }
        });
      },
    });
  }

  function lixeira() {
    const itens = [];
    COLS.forEach(function (c) { st.db[c].forEach(function (r) { if (r.apagado) itens.push({ c: c, r: r }); }); });
    modal({
      titulo: 'Lixeira',
      corpo: itens.length ? '<div class="linhas">' + itens.map(function (x) {
        return '<div class="linha"><span class="avatar"><span>' + col_(x.c).icone + '</span></span><span class="linha-txt"><b>' + esc(titulo(x.c, x.r)) + '</b><small>' +
          esc(col_(x.c).nome) + ' · apagado por ' + esc(x.r.autor || '?') + '</small></span><button class="btn peq sec" data-rest="' + esc(x.c + '|' + x.r.id) + '">Recuperar</button></div>';
      }).join('') + '</div>' : '<p class="fraco">A lixeira está vazia.</p>',
      botoes: [{ t: 'Fechar', sec: true }],
      depois: function (m) {
        m.addEventListener('click', async function (ev) {
          const b = ev.target.closest('[data-rest]');
          if (!b) return;
          const p = b.dataset.rest.split('|');
          const it = Object.assign({}, st.db[p[0]].get(p[1]), { apagado: false });
          delete it._col;
          b.disabled = true;
          try {
            const r = await chamar({ acao: 'salvar', colecao: p[0], item: it, base: '', legivel: legivel(p[0], it) });
            aplicar(r.item); b.closest('.linha').remove(); atualizarTela(); toast('Recuperado!');
          } catch (e) { b.disabled = false; toast(e.message, 'erro'); }
        });
      },
    });
  }

  function backup() {
    const out = {};
    COLS.forEach(function (c) { out[c] = vivos(c).map(function (r) { const x = Object.assign({}, r); delete x.dadosDemo; return x; }); });
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'coletanea-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
  }

  async function adicionarExemplos() {
    if (!confirm('Adicionar os exemplos (o dia do Epifany)? Depois dá para editar ou apagar.')) return;
    const ordem = ['pessoas', 'historias'];
    try {
      for (const c of ordem) {
        for (const it of S.exemplos[c]) {
          if (st.db[c].has(it.id)) continue;
          const r = await chamar({ acao: 'salvar', colecao: c, item: it, base: '', legivel: legivel(c, it) });
          aplicar(r.item);
        }
      }
      toast('Exemplos adicionados!');
    } catch (e) { toast(e.message, 'erro'); }
    atualizarTela();
  }

  /* ========================================================= perguntas === */
  const PG = window.PERGUNTAS || [];
  const TURMA = CFG.JOGADORES || [];
  const TOTAL_Q = PG.reduce(function (n, c) { return n + c.q.length; }, 0);
  const perg = { jogador: '', modo: 'responder', abertos: {}, local: null, sujos: {}, timer: null, salvando: false, denovo: false, outroAberto: {} };
  const opcoesDe = function (q) { return q.op === '@turma' ? TURMA : q.op; };
  const idResp = function (j) { return 'resp-' + semAcento(j).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); };
  const respondida = function (r) { return !!(r && ((r.o && r.o.length) || (r.outro && String(r.outro).trim()))); };
  function respostasDe(j) { const it = st.db.respostas.get(idResp(j)); return it && !it.apagado ? (it.respostas || {}) : {}; }
  function minhas() {
    if (!perg.local) perg.local = JSON.parse(JSON.stringify(respostasDe(perg.jogador)));
    return perg.local;
  }
  function fmtResp(r) {
    if (!respondida(r)) return '';
    const o = (r.o || []).join(', ');
    const outro = r.outro && String(r.outro).trim();
    return o + (outro ? (o ? '; ' : '') + 'Outro: ' + outro : '');
  }
  function contar(resps, cat) {
    const qs = cat ? cat.q : PG.reduce(function (a, c) { return a.concat(c.q); }, []);
    return qs.filter(function (q) { return respondida(resps[q.id]); }).length;
  }

  function telaPerguntas() {
    if (!perg.jogador && TURMA.indexOf(autor()) >= 0) perg.jogador = autor();
    let h = '<div class="perg-topo"><h1>❓ Perguntas</h1>' +
      '<p class="fraco">Respostas rápidas para virar cartas. Toque nas opções; se nenhuma servir, use "Outro" e escreva. Salva sozinho.</p>' +
      '<div class="chips">' + [['responder', '✍️ Responder'], ['comparar', '👀 Comparar respostas']].map(function (m) {
        return '<button class="chip' + (perg.modo === m[0] ? ' ativo' : '') + '" data-acao="perg-modo" data-v="' + m[0] + '">' + m[1] + '</button>';
      }).join('') + '</div>';
    if (perg.modo === 'responder') {
      h += '<span class="rotulo">Quem está respondendo?</span><div class="chips">' + TURMA.map(function (j) {
        return '<button class="chip' + (perg.jogador === j ? ' ativo' : '') + '" data-acao="perg-jogador" data-v="' + esc(j) + '">' + esc(j) + '</button>';
      }).join('') + '</div>';
      if (perg.jogador) h += '<div class="progresso"><i id="perg-barra"></i></div><div class="perg-info"><span id="perg-contagem"></span><span id="perg-salvo" class="salvo-perg"></span></div>';
    }
    h += '</div><div id="perg-corpo">' + corpoPerguntas() + '</div>';
    setTimeout(atualizarContagem, 0);
    return h;
  }

  function corpoPerguntas() {
    if (perg.modo === 'comparar') return corpoComparar();
    if (!perg.jogador) return '<div class="vazio"><p>Escolha acima quem está respondendo.</p></div>';
    const r = minhas();
    return PG.map(function (cat) {
      const n = contar(r, cat);
      return '<details class="perg-cat" data-cat="' + cat.id + '"' + (perg.abertos[cat.id] ? ' open' : '') + '>' +
        '<summary><span>' + cat.icone + '</span>' + esc(cat.nome) + '<span class="n' + (n === cat.q.length ? ' completo' : '') + '" data-n="' + cat.id + '">' + n + '/' + cat.q.length + '</span></summary>' +
        (perg.abertos[cat.id] ? cat.q.map(function (q) { return blocoPergunta(q, r[q.id]); }).join('') : '') +
        '</details>';
    }).join('');
  }

  function blocoPergunta(q, r) {
    r = r || {};
    const marcadas = r.o || [];
    const temOutro = !!(r.outro && String(r.outro).trim()) || perg.outroAberto[q.id];
    return '<div class="perg" data-q="' + q.id + '"><p class="perg-t">' + esc(q.t) + (q.m ? ' <small>(pode marcar várias)</small>' : '') + '</p>' +
      '<div class="chips">' + opcoesDe(q).map(function (o) {
        return '<button class="chip' + (marcadas.indexOf(o) >= 0 ? ' ativo' : '') + '" data-acao="perg-op" data-q="' + q.id + '" data-v="' + esc(o) + '">' + esc(o) + '</button>';
      }).join('') +
      '<button class="chip outro' + (temOutro ? ' ativo' : '') + '" data-acao="perg-outro" data-q="' + q.id + '">Outro…</button></div>' +
      (temOutro ? '<input class="perg-outro" data-outro="' + q.id + '" placeholder="Escreva aqui…" value="' + esc(r.outro || '') + '" autocomplete="off">' : '') +
      '</div>';
  }

  function corpoComparar() {
    const todos = {};
    TURMA.forEach(function (j) { todos[j] = respostasDe(j); });
    const quantos = TURMA.map(function (j) { return esc(j) + ': ' + contar(todos[j]) + '/' + TOTAL_Q; }).join(' · ');
    let h = '<p class="fraco">' + quantos + '</p>';
    h += PG.map(function (cat) {
      const qs = cat.q.filter(function (q) { return TURMA.some(function (j) { return respondida(todos[j][q.id]); }); });
      if (!qs.length) return '';
      return '<details class="perg-cat" data-cat="' + cat.id + '"' + (perg.abertos[cat.id] ? ' open' : '') + '>' +
        '<summary><span>' + cat.icone + '</span>' + esc(cat.nome) + '<span class="n">' + qs.length + '</span></summary>' +
        (perg.abertos[cat.id] ? qs.map(function (q) {
          return '<div class="perg"><p class="perg-t">' + esc(q.t) + '</p><div class="comp">' + TURMA.map(function (j) {
            const t = fmtResp(todos[j][q.id]);
            return '<b>' + esc(j) + '</b>' + (t ? '<span>' + esc(t) + '</span>' : '<span class="nada">—</span>');
          }).join('') + '</div></div>';
        }).join('') : '') + '</details>';
    }).join('');
    return h.length > 40 ? h : '<div class="vazio"><p>Ninguém respondeu ainda.</p></div>';
  }

  function atualizarContagem() {
    if (!perg.jogador || perg.modo !== 'responder') return;
    const r = minhas();
    const n = contar(r);
    const barra = $('#perg-barra'); if (barra) barra.style.width = Math.round(100 * n / TOTAL_Q) + '%';
    const c = $('#perg-contagem'); if (c) c.textContent = n + ' de ' + TOTAL_Q + ' respondidas';
    PG.forEach(function (cat) {
      const el = $('[data-n="' + cat.id + '"]');
      if (!el) return;
      const k = contar(r, cat);
      el.textContent = k + '/' + cat.q.length;
      el.classList.toggle('completo', k === cat.q.length);
    });
  }

  function avisoSalvo(txt, erro) { const el = $('#perg-salvo'); if (el) { el.textContent = txt; el.style.color = erro ? 'var(--perigo)' : ''; } }

  function mudouResposta(qid) {
    perg.sujos[qid] = true;
    atualizarContagem();
    avisoSalvo('…');
    clearTimeout(perg.timer);
    perg.timer = setTimeout(salvarRespostas, 1200);
  }

  function legivelResp(j, resps) {
    const out = { 'Jogador': j };
    PG.forEach(function (cat) { cat.q.forEach(function (q) { const t = fmtResp(resps[q.id]); if (t) out[q.t] = t; }); });
    return out;
  }

  async function salvarRespostas() {
    clearTimeout(perg.timer); perg.timer = null;
    if (perg.salvando) { perg.denovo = true; return; }
    if (!perg.jogador || !perg.local || !Object.keys(perg.sujos).length) return;
    const j = perg.jogador, id = idResp(j);
    const enviado = JSON.parse(JSON.stringify(perg.local));
    const atual = st.db.respostas.get(id);
    perg.salvando = true; avisoSalvo('Salvando…');
    try {
      const r = await chamar({ acao: 'salvar', colecao: 'respostas', item: { id: id, jogador: j, respostas: enviado, apagado: false }, base: atual ? atual.atualizado : '', legivel: legivelResp(j, enviado) });
      aplicar(r.item);
      if (!perg.denovo && perg.jogador === j) perg.sujos = {};
      avisoSalvo('Salvo ✓');
    } catch (err) {
      if (err.code === 'conflito' && err.extra && err.extra.atual) {
        // outra tela salvou antes: junta as respostas de lá com as que mudaram aqui
        const deles = Object.assign({}, err.extra.atual, { _col: 'respostas' });
        aplicar(deles);
        if (perg.jogador === j) {
          const novo = Object.assign({}, deles.respostas || {});
          Object.keys(perg.sujos).forEach(function (k) { if (perg.local[k]) novo[k] = perg.local[k]; else delete novo[k]; });
          perg.local = novo;
          perg.denovo = true;
        }
      } else if (err.code === 'codigo') pedirCodigo();
      else { avisoSalvo('Não salvou: ' + err.message, true); perg.timer = setTimeout(salvarRespostas, 8000); }
    } finally {
      perg.salvando = false;
      if (perg.denovo) { perg.denovo = false; salvarRespostas(); }
    }
  }

  function cliquePergunta(a, b) {
    if (a === 'perg-modo') { salvarRespostas(); perg.modo = b.dataset.v; render(); return; }
    if (a === 'perg-jogador') {
      salvarRespostas();
      perg.jogador = b.dataset.v; perg.local = null; perg.sujos = {}; perg.outroAberto = {};
      render(); return;
    }
    const qid = b.dataset.q;
    const q = PG.reduce(function (a2, c) { return a2.concat(c.q); }, []).find(function (x) { return x.id === qid; });
    if (!q) return;
    const r = minhas();
    const cur = r[qid] = r[qid] || { o: [], outro: '' };
    if (a === 'perg-op') {
      const v = b.dataset.v;
      const i = cur.o.indexOf(v);
      if (i >= 0) cur.o.splice(i, 1);
      else if (q.m) cur.o.push(v);
      else cur.o = [v];
      $$('[data-acao="perg-op"][data-q="' + qid + '"]').forEach(function (x) { x.classList.toggle('ativo', cur.o.indexOf(x.dataset.v) >= 0); });
      if (!respondida(cur)) delete r[qid];
      mudouResposta(qid);
    } else if (a === 'perg-outro') {
      const bloco = b.closest('.perg');
      let inp = bloco.querySelector('.perg-outro');
      if (inp && !inp.value.trim()) { inp.remove(); b.classList.remove('ativo'); delete perg.outroAberto[qid]; return; }
      if (!inp) {
        perg.outroAberto[qid] = true;
        bloco.insertAdjacentHTML('beforeend', '<input class="perg-outro" data-outro="' + qid + '" placeholder="Escreva aqui…" autocomplete="off">');
        inp = bloco.querySelector('.perg-outro');
        b.classList.add('ativo');
      }
      inp.focus();
    }
  }

  function digitouOutro(t) {
    const qid = t.dataset.outro;
    const r = minhas();
    const cur = r[qid] = r[qid] || { o: [], outro: '' };
    cur.outro = t.value;
    if (!respondida(cur)) delete r[qid];
    mudouResposta(qid);
  }

  /** Chegaram dados novos do servidor enquanto a aba está aberta. */
  function atualizarPerguntas() {
    const corpo = $('#perg-corpo');
    if (!corpo) return render();
    if (perg.modo === 'comparar') { corpo.innerHTML = corpoComparar(); return; }
    const digitando = document.activeElement && document.activeElement.classList.contains('perg-outro');
    if (perg.salvando || perg.timer || Object.keys(perg.sujos).length || digitando) return;
    perg.local = null; // sem nada pendente aqui: recarrega o que está no servidor
    corpo.innerHTML = corpoPerguntas();
    atualizarContagem();
  }

  /* ========================================================= eventos ===== */
  app.addEventListener('click', function (ev) {
    const b = ev.target.closest('[data-acao]');
    if (!b) return;
    const a = b.dataset.acao;
    if (a === 'voltar') voltar();
    else if (a === 'config') config();
    else if (a === 'sync') { st.erroSync = ''; render(); sincronizar(true); }
    else if (a === 'salvar') salvar();
    else if (a === 'apagar') apagar();
    else if (a === 'exemplos') adicionarExemplos();
    else if (a === 'abrir-arq') abrirArquivo(b.dataset.id, false);
    else if (a === 'baixar-arq') abrirArquivo(b.dataset.id, true);
    else if (a === 'ditar') ditar();
    else if (a === 'parar-ditado') pararDitado();
    else if (a.indexOf('perg-') === 0) cliquePergunta(a, b);
    else if (a === 'filtro') {
      st.filtro = b.dataset.v;
      $$('.chips .chip[data-acao="filtro"]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
      $('#lista').innerHTML = listaCorpo();
    } else if (a === 'tirar-foto') {
      const k = b.dataset.k;
      $('#form').elements[k].value = '';
      $('[data-prev="' + k + '"]').textContent = '—';
      $('[data-escolhe="' + k + '"]').value = '';
      b.remove();
      visibilidade();
    }
  });

  app.addEventListener('submit', function (ev) { ev.preventDefault(); salvar(); });

  app.addEventListener('input', function (ev) {
    const t = ev.target;
    if (t.dataset.outro) { digitouOutro(t); return; }
    if (t.id === 'busca') { st.busca = t.value; $('#lista').innerHTML = listaCorpo(); return; }
    if (t.dataset.filtra) {
      const q = semAcento(t.value);
      $$('[data-ref="' + t.dataset.filtra + '"] .chip').forEach(function (ch) { ch.hidden = q && semAcento(ch.textContent).indexOf(q) < 0 && !ch.querySelector('input').checked; });
      return;
    }
    if (t.name === 'texto' && ditado.ligado) pararDitado();
    if (t.closest('#form')) visibilidade();
  });

  function definirArquivoCampo(k, id) {
    const form = $('#form');
    if (!form) return;
    form.elements[k].value = id || '';
    const m = miniatura(id);
    $('[data-prev="' + k + '"]').innerHTML = m ? '<img src="' + esc(m) + '" alt="">' : '—';
    visibilidade();
  }

  app.addEventListener('change', async function (ev) {
    const t = ev.target;
    if (t.closest('#form') && !t.matches('input[type="file"]')) visibilidade();
    if (t.dataset.escolhe) definirArquivoCampo(t.dataset.escolhe, t.value);
    if (t.type !== 'file' || !t.files || !t.files.length) return;
    const files = Array.from(t.files);
    t.value = '';
    if (t.hasAttribute('data-enviar-lista')) {
      const r = await enviarArquivos(files, {});
      if (r.length === 1) location.hash = '#/arquivos/' + r[0].id + '/editar';
      else if (r.length > 1) toast('Fotos enviadas! Toque em cada uma para colocar a descrição.');
    } else if (t.dataset.enviarPreset) {
      let preset = {};
      try { preset = JSON.parse(t.dataset.enviarPreset); } catch (e) { preset = {}; }
      await enviarArquivos(files, preset);
    } else if (t.dataset.enviaCampo) {
      const k = t.dataset.enviaCampo;
      const v = lerForm();
      const preset = { descricao: v.nome || v.titulo || '', pessoas: st.editando.col === 'pessoas' && st.editando.id ? [st.editando.id] : (v.pessoas || []) };
      const r = await enviarArquivos(files, preset);
      if (r[0]) {
        const sel = $('[data-escolhe="' + k + '"]');
        if (sel) sel.insertAdjacentHTML('beforeend', '<option value="' + esc(r[0].id) + '">' + esc(r[0].descricao || r[0].nome) + '</option>');
        if (sel) sel.value = r[0].id;
        definirArquivoCampo(k, r[0].id);
      }
    }
  });

  // abrir e fechar um tema das perguntas: desenha as perguntas só quando abre (a lista é grande)
  app.addEventListener('toggle', function (ev) {
    const d = ev.target;
    if (!d.matches || !d.matches('.perg-cat')) return;
    const id = d.dataset.cat;
    if (d.open === !!perg.abertos[id]) return;
    perg.abertos[id] = d.open;
    const corpo = $('#perg-corpo');
    if (corpo) { corpo.innerHTML = corpoPerguntas(); atualizarContagem(); }
  }, true);

  window.addEventListener('hashchange', function () { st.navegou = true; navegar(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) sincronizar(); });
  setInterval(function () { if (!document.hidden && !DEMO) sincronizar(); }, (CFG.POLL_SECONDS || 20) * 1000);
  window.addEventListener('beforeunload', function (ev) {
    if (perg.timer) salvarRespostas();
    if (st.envios.some(function (e) { return !e.erro; }) || ditado.ligado || perg.salvando || perg.timer) { ev.preventDefault(); ev.returnValue = ''; }
  });

  /* ========================================================= início ====== */
  st.rota = lerRota();
  st.colLista = st.rota.col;
  render();
  sincronizar(true);
  if (!autor()) pedirNome(true);
})();
