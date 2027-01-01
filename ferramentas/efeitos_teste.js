/* Confere os efeitos: joga cada carta num campo preparado (regras da mesa de 3 e 4 pessoas) e mostra o que mudou de verdade
   ao lado do texto dela. Uso: node ferramentas/efeitos_teste.js [mundo|todos] [parte do nome ou do código] */
'use strict';
const path = require('path'); globalThis.window = globalThis;
const raiz = path.join(__dirname, '..', 'jogo');
for (const f of ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'motor.js', 'regras-historia.js']) { try { require(path.join(raiz, f)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } }
const M = globalThis.Motor, mundo = process.argv[2] || 'todos', so = process.argv[3] || '';
const nada = () => new Promise(() => { });
const cfg = { eu: 'Carlos', adversarios: 2, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, jogadas: 4, espacos: 8, invocacoes: 1, ritmo: 'normal', chegada: false, dado: false, apanhei: true, vitimismo: true, pacGrupo: true, mundo: 'familia', mundoRobos: 'familia' };
let parado = true; // a partida de verdade fica parada no primeiro desenho
const tela = { decidir: (P, t, l, r) => r(), nEspNovo: () => 5, salvarCfg() { }, estado() { }, fimDeJogo() { }, mostrarErro: e => { throw e; }, REDE: { on: false }, render: () => parado ? nada() : undefined };
M.ligar(tela, cfg); M.modoAuto(true);
const nome = c => c.nome.length > 26 ? c.nome.slice(0, 25) + '…' : c.nome;
const foto = S => { const o = {}; for (const P of S.jogadores) { const p = P.id ? 'R' + P.id : 'EU'; o[p + ' Paciência'] = P.paciencia; o[p + ' mão'] = P.mao.length; o[p + ' baralho'] = P.baralho.length; o[p + ' combustível'] = P.combustivel || 0;
  for (const c of [...P.monstros, ...P.fundo].filter(Boolean)) o[`${p} campo: ${nome(c)}#${c.uid}`] = c.tipo === 'parente' ? `${M.atk(c)}/${M.def(c)}${c.moita ? ' virado' : ''}${c.defesa ? ' defesa' : ''}${c.preso >= S.turno ? ' preso' : ''}${c.bomba ? ' bomba' : ''}${c.escudo ? ' ESCUDO' : ''}${c.vinculo ? ' vínculo' : ''}${c.esqueceu ? ' esqueceu' : ''}${c.duasTurno === S.turno ? ' 2 ataques' : ''}${c.diretoAte === S.turno ? ' direto' : ''}` : c.moita ? 'virada' : 'aberta';
  for (const c of P.cemiterio) o[`${p} cemitério: ${nome(c)}#${c.uid}`] = 'lá'; } return o; };
const dif = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]).map(k => `${k.replace(/#\d+$/, '')} ${a[k] === undefined ? '+' : a[k] + ' →'} ${b[k] === undefined ? 'saiu' : b[k]}`);
const poe = (P, id, onde, o = {}) => { const c = M.novaCarta(id, P.id); Object.assign(c, { moita: false, defesa: false, turnoEntrou: 0, buffAtk: 0, baixadaTurno: 0 }, o); if (onde === 'mao' || onde === 'cemiterio' || onde === 'baralho') P[onde].push(c); else P[onde][P[onde].indexOf(null)] = c; return c; };
function campo(id) {
  parado = true; M.novoJogo(); parado = false;
  const S = M.S, [P, R1, R2] = S.jogadores, m = CARTAS[id].mundo || 'familia', D = CARTAS[id];
  Object.assign(S, { vez: 0, inicio: 0, turno: 9, volta: 4, fase: 'principal', batalha: false });
  for (const X of S.jogadores) { X.mundo = MUNDOS[m] ? m : 'familia'; X.mao = []; X.cemiterio = []; X.combustivel = 3; X.baralho = M.comSorte(() => baralhoDoMundo(X.mundo, 40)).map(i => M.novaCarta(i, X.id)); }
  P.paciencia = 5000; R1.paciencia = 7000; R2.paciencia = 6000;
  const nomes = [].concat(D.hab || []).filter(h => h.nomes).flatMap(h => h.nomes);
  for (const X of [P, R1, R2]) { for (const i of ['tiaRejane', 'pedroVolei']) poe(X, i, 'monstros'); poe(X, 'janela', 'fundo', { moita: true, baixadaTurno: 99 }); poe(X, 'carlosGala', 'cemiterio'); poe(X, 'kaua', 'cemiterio'); poe(X, 'marcelino', 'cemiterio'); poe(X, 'artigoAceito', 'cemiterio'); poe(X, 'tosa', 'mao'); poe(X, 'gusmao', 'mao'); }
  const par = nomes.length && Object.keys(CARTAS).find(i => i !== id && CARTAS[i].tipo === 'parente' && (CARTAS[i].mundo || 'familia') === m && nomes.some(n => CARTAS[i].nome.includes(n)));
  if (par) poe(P, par, 'monstros');
  return { S, P, R1, R2 };
}
async function testa(id) {
  const D = CARTAS[id], out = [];
  const roda = async (rot, faz) => { const X = campo(id); const ini = X.S.log.length; let r; try { r = await faz(X); } catch (e) { out.push(`   !! ${rot}: ERRO ${e.message}`); return; } if (!r) return;
    const d = dif(r.antes, foto(X.S)); out.push(`   ${rot}: ${r.nao ? 'NÃO DEU: ' + r.nao : d.length ? d.join(' | ') : 'NADA MUDOU · ' + X.S.log.slice(0, X.S.log.length - ini).join(' / ').slice(0, 200)}`); };
  if (D.tipo === 'parente') {
    const L = [].concat(D.hab || []);
    if (L.some(h => h.quando === 'sempre')) await roda('no campo', async ({ S, P }) => { const a = foto(S); poe(P, id, 'monstros'); return { antes: a }; });
    if (L.some(h => h.quando === 'entrar')) await roda('ao entrar', async ({ S, P }) => { const c = poe(P, id, 'monstros'), a = foto(S); await M.usarHab(c, 'entrar'); return { antes: a }; });
    for (const q of ['turno', 'venceu', 'causou', 'virar', 'defender']) if (L.some(h => h.quando === q)) await roda(q, async ({ S, P, R1 }) => { const c = poe(P, id, 'monstros'), a = foto(S); await M.usarHab(c, q, null, { atacante: R1.monstros[0], caiu: R1.monstros[0] }); return { antes: a }; });
    if (L.some(h => h.quando === 'ativar')) await roda('ativar', async ({ S, P }) => { const c = poe(P, id, 'monstros'), a = foto(S), n = M.podeUsarEfeito(c); if (!n) await M.usarEfeito(P, c); return { antes: a, nao: n }; });
    if (L.some(h => h.quando === 'sair')) await roda('ao sair', async ({ S, P }) => { const c = poe(P, id, 'monstros'), a = foto(S); await M.destruir(c); return { antes: a }; });
    return out;
  }
  if (D.tipo === 'truque') await roda('da mão', async ({ S, P }) => { const c = poe(P, id, 'mao'), a = foto(S), n = M.podeAtivarDaMao(P, c); if (n) return { antes: a, nao: n }; const alvo = c.alvo ? M.botAlvo(P, c) || M.alvosPossiveis(P, c.alvo, c)[0] : undefined; await M.ativarDaMao(P, c, alvo); if (c.sub === 'lugar') { for (let k = 0; k < (c.lugar.cada || 1); k++) await M.usarLugares(P); } return { antes: a }; });
  const g = D.gatilho; if (g === 'ataque' || g === 'livre') for (const dir of [0, 1]) await roda(dir ? 'ataque direto' : 'ataque', async ({ S, P, R1 }) => { const c = poe(P, id, 'fundo', { moita: true }); if (dir) P.monstros.fill(null); const a = foto(S); S.vez = 1; S.batalha = true; const at = R1.monstros[0]; at.buffAtk = 700; a[`R1 campo: ${nome(at)}#${at.uid}`] = '(atacante)'; tela.resposta = c; tela.decidir = (X, t, l, r) => t === 'resposta' ? { carta: c, jogador: P, alvo: c.alvo ? M.botAlvo(P, c, { tipo: 'ataque', de: R1, atacante: at, alvo: P.monstros[0] }) || M.alvosPossiveis(P, c.alvo, c)[0] : undefined } : r(); await M.atacar(R1, at, P, dir ? null : P.monstros[0]); tela.decidir = (X, t, l, r) => r(); return { antes: a, nao: c.moita ? 'não abriu' : '' }; });
  else if (g) await roda('resposta ' + g, async ({ S, P, R1 }) => { const c = poe(P, id, 'fundo', { moita: true }); S.vez = 1; const a = foto(S), x = g === 'invocacao' ? poe(R1, 'carlosGala', 'monstros') : null;
    tela.decidir = (X, t, l, r) => t === 'resposta' ? { carta: c, jogador: P, alvo: c.alvo ? M.botAlvo(P, c) || M.alvosPossiveis(P, c.alvo, c)[0] : undefined } : r();
    if (g === 'invocacao') { const r = await M.perguntar({ tipo: 'invocacao', de: R1, carta: x, especial: true }); if (r) await M.corrente(r); }
    else if (g === 'ativacao') { const t = poe(R1, 'artigoAceito', 'mao'); await M.ativarDaMao(R1, t); }
    else if (g === 'dano') await M.dano(P, 1000, 'batalha'); else if (g === 'cura') await M.curar(R1, 1000); else if (g === 'compra') await M.comprar(R1, 2);
    else if (g === 'destruido') { S.emBatalha = true; await M.destruir(P.monstros[1]); S.emBatalha = false; } else if (g === 'fimTurno') { R1.monstros[0].atacouEm = S.turno; M.momento('fimTurno', { de: R1 }); }
    await M.soltarMomentos(); tela.decidir = (X, t, l, r) => r(); return { antes: a, nao: c.moita ? 'não abriu' : '' }; });
  return out;
}
(async () => {
  for (const [id, D] of Object.entries(CARTAS)) {
    const m = D.mundo || 'familia'; if (mundo !== 'todos' && m !== mundo) continue; if (so && !(id + D.nome).toLowerCase().includes(so.toLowerCase())) continue;
    const t = await testa(id); if (!t.length) continue;
    console.log(`${id} · ${D.nome} · ${D.efeito || [].concat(D.hab || []).map(h => h.texto).join(' ## ')}\n${t.join('\n')}`);
  }
  process.exit(0);
})();
