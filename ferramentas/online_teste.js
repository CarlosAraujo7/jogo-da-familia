/* Teste do duelo online no terminal, sem navegador nem internet: cada pessoa roda o seu próprio motor (como cada aparelho
   faz) e só as decisões passam de um para o outro. A cada decisão, os aparelhos têm que estar iguais: Paciência, cartas,
   campo e o próximo sorteio. As pessoas jogam cartas ao acaso, para passar por mais regras que o robô.
   Uso: node ferramentas/online_teste.js [semente] [pessoas] [robôs] [partidas] [mundo]
   Um baralho pronto para cada pessoa (v181): node ferramentas/online_teste.js 1 2 0 20 decks
   Modo História na sala (v176): node ferramentas/online_teste.js 1 2 0 36 historia:fantasia (cada partida é um capítulo, nas duas versões) */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const [semente0, pessoas, robos, partidas] = [2, 3, 4, 5].map((i, k) => +(process.argv[i] || [1, 2, 0, 20][k]));
const MUNDO = process.argv[6] || 'familia', HISTORIA = /^historia:/.test(MUNDO) ? MUNDO.slice(9) : null, DECKS = MUNDO === 'decks';
const raiz = path.join(__dirname, '..', 'jogo'), NOMES = ['Carlos', 'Virna', 'Pedro', 'Milena'].slice(0, pessoas + robos);
const REGRAS = { paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, jogadas: 4, espacos: 8, invocacoes: 1, chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, pacGrupo: true, mundo: DECKS ? 'mistura' : MUNDO, mundoRobos: DECKS ? 'proprio' : MUNDO, tempo: 15 };
const FONTES = ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'baralhos.js', 'decks.js', 'motor.js', 'regras-historia.js', ...(HISTORIA ? fs.readdirSync(path.join(raiz, '../historia')).filter(f => /^campanha.*\.js$/.test(f)).sort((x, y) => x.length - y.length).map(f => '../historia/' + f) : [])].map(f => {
  let t = fs.readFileSync(path.join(raiz, f), 'utf8');
  // só aqui: deixa ler e devolver a sorte da partida (a escolha de uma pessoa não gasta sorteio)
  if (f === 'motor.js') { const a = 'get seq() { return seq; }'; if (!t.includes(a)) throw Error('motor.js mudou: ajuste este teste'); t = t.replace(a, a + ', get semente() { return semente; }, set semente(v) { semente = v; }'); }
  return new vm.Script(t, { filename: f });
});
// quem não é o dono da vez não pode gastar sorteio nem depender do sorteio do aparelho
function aparelho(k) {
  const g = { console, setTimeout, clearTimeout, setInterval, clearInterval, performance }; g.window = g; vm.createContext(g);
  FONTES.forEach(s => s.runInContext(g)); vm.runInContext('globalThis.mundoPronto = () => true', g);
  return { k, g, M: g.Motor };
}
const A = Array.from({ length: pessoas }, (_, k) => aparelho(k));
const acaso = s => () => { s = (s + 0x6D2B79F5) >>> 0; let x = s; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

// uma jogada qualquer que as regras deixam
function jogadaAoAcaso(M, P, r) {
  const S = M.S, L = [], um = a => a[Math.floor(r() * a.length)], alvo = c => { if (!c.alvo) return [undefined]; return M.alvosPossiveis(P, c.alvo, c); };
  for (const c of P.mao) {
    if (c.tipo === 'parente') {
      if (!M.podeInvocar(P, c)) { const T = P.monstros.filter(Boolean).sort(() => r() - .5).slice(0, M.nTrib(c)); if (T.length === M.nTrib(c)) L.push({ a: 'invocar', c, moita: r() < .3, tribs: T }); }
      if (!M.podeChamar(P, c) && M.quemChama(P, c)) L.push({ a: 'invocar', c, moita: false, tribs: [], esp: true });
    } else {
      if (!M.podeBaixar(P) && c.sub !== 'lugar' && c.sub !== 'equip') L.push({ a: 'baixar', c });
      if (c.tipo === 'truque' && !M.podeAtivarDaMao(P, c)) { const T = alvo(c); if (T.length) L.push({ a: 'ativarMao', c, alvo: um(T) }); }
    }
  }
  for (const c of P.fundo) if (c && c.moita && !M.podeAtivarNoCampo(P, c)) { const T = alvo(c); if (T.length) L.push({ a: 'ativarCampo', c, alvo: um(T) }); }
  for (const c of P.monstros) if (c) {
    if (!M.podeMudar(c)) L.push({ a: 'posicao', c });
    if (S.batalha && !M.podeAtacar(P, c)) { const a = M.alvosDeAtaque(P, c), T = [...[...a.uids].map(u => S.todas.get(u)), ...[...a.jogs].map(j => S.jogadores[j])]; if (T.length) { const t = um(T), at = { a: 'atacar', c, alvoJ: t.uid ? S.jogadores[t.dono] : t, alvoC: t.uid ? t : null }; L.push(at, at, at, at); } }
  }
  for (const F of M.extraPronto(P)) { const C = M.combosExtra(P, F); if (C.length) { const x = { a: F.sincro ? 'sincro' : 'casar', c: F, mats: um([...C]) }; L.push(x, x, x); } }
  // v176: o que é do capítulo também passa pela rede (habilidade, controle do ar, desviar da casa marcada)
  if (P.duelista && !M.podeDuelista(P)) { const D = P.duelista, T = D.alvo ? M.alvosPossiveis(P, D.alvo, D) : [undefined]; if (T.length) L.push({ a: 'duelista', alvo: um(T) }); }
  if (S.termo) for (const d of [-1, 1]) if (!M.podeTermo(P, d)) L.push({ a: 'termo', d });
  if (!L.length || r() < .06) return S.batalha ? { a: 'encerrar' } : (S.batalha = true, jogadaAoAcaso(M, P, r));
  return um(L);
}

// v176: o capítulo desta partida (os 9 em ordem, primeiro com o Carlos no bem, depois com a Virna)
function capituloDe(semente) {
  const g = A[0].g, C = Object.values(g.CAMPANHAS).find(K => K.id === HISTORIA || K.mundo === HISTORIA), L = Object.keys(C.capitulos), i = semente - semente0;
  return JSON.parse(JSON.stringify(g.montarDuelo(C, { cap: L[i % L.length], bem: Math.floor(i / L.length) % 2 ? 'Virna' : 'Carlos', semente: 's' + semente })));
}
const decksDe = semente => { const L = Object.keys(A[0].g.DECKS_PRONTOS); return Object.fromEntries(NOMES.slice(0, pessoas).map((n, i) => [n, L[(semente * pessoas + i) % L.length]])); };
function partida(semente) {
  const fila = new Map(), espera = new Map(), usos = {}; let nDecs = 0;
  const publica = (n, m) => { fila.set(n, m); (espera.get(n) || []).forEach(f => f(m)); espera.delete(n); };
  const recebe = n => fila.has(n) ? Promise.resolve(fila.get(n)) : new Promise(res => espera.set(n, [...(espera.get(n) || []), res]));
  const MAX = 45, prazo = Date.now() + 8000; // jogada ao acaso pode não acabar nunca: no turno 45 o duelo para e os aparelhos são comparados
  const fins = A.map(({ k, M }) => new Promise((ok, falha) => {
    const r = acaso(semente * 7919 + k), S = () => M.S, J = i => S().jogadores[i], X = M.CANCELA;
    const ser = v => v == null ? null : v === X ? { $x: 1 } : typeof v !== 'object' ? v : Array.isArray(v) ? v.map(ser) : typeof v.uid === 'string' && S().todas.get(v.uid) === v ? { $c: v.uid } : S().jogadores.includes(v) ? { $j: v.id } : Object.fromEntries(Object.keys(v).filter(q => typeof v[q] !== 'function').map(q => [q, ser(v[q])]));
    const des = v => v === null || typeof v !== 'object' ? v : Array.isArray(v) ? v.map(des) : v.$x ? X : v.$c ? S().todas.get(v.$c) || null : v.$j != null ? J(v.$j) : Object.fromEntries(Object.keys(v).map(q => [q, des(v[q])]));
    const retrato = () => S().jogadores.map(P => [P.paciencia, P.mao.map(c => c.id), P.baralho.map(c => c.id), P.cemiterio.length, P.monstros.map(c => c && [c.id, M.atk(c), M.def(c), c.moita, c.defesa]), P.fundo.map(c => c && [c.id, c.moita])].map(x => JSON.stringify(x)).join(' ')).join('\n') + `\nseq ${M.seq} sorte ${M.semente}`;
    const decidir = async (P, tipo, fnLocal, fnRobo) => {
      const n = S().nDec++, h = retrato();
      if (S().turno > MAX) { ok(M.S); return new Promise(() => { }); }
      if (n % 50 === 0) { await new Promise(r => setTimeout(r)); if (Date.now() > prazo) throw Error(`lento demais: decisão ${n}, turno ${S().turno}, último: ${S().log.slice(-3).join(' | ')}`); }
      if (P.id === M.EU) {
        nDecs++; const antes = M.semente, v = await (tipo === 'cmd' ? fnLocal : fnRobo)(); M.semente = antes;
        if (tipo === 'cmd') usos[v.a] = (usos[v.a] || 0) + 1; else usos['?' + tipo] = (usos['?' + tipo] || 0) + 1;
        const m = JSON.parse(JSON.stringify({ de: P.id, tipo, v: ser(v), h })); publica(n, m); return des(m.v);
      }
      const m = await recebe(n);
      if (m.de !== P.id || m.tipo !== tipo || m.h !== h) {
        const a = m.h.split('\n'), b = h.split('\n'), i = a.findIndex((x, q) => x !== b[q]);
        throw Error(`desencontro na decisão ${n} (${tipo}/${m.tipo}, turno ${S().turno}, aparelho ${k}):\n  ${a[i]}\n  ${b[i]}\n  último: ${S().log.slice(-3).join(' | ')}`);
      }
      return des(m.v);
    };
    M.ligar({
      decidir, querAssistir: () => true, salvarCfg() { }, regrasDe: o => ({ ...o }), estado() { },
      nEspNovo: () => 5, REDE: { on: true }, fimDeJogo: () => ok(M.S), mostrarErro: falha,
      turnoHumano: async P => { for (let q = 0; q < 60 && !P.fora && !S().fim; q++) { const c = await decidir(P, 'cmd', () => q > 45 ? { a: 'encerrar' } : jogadaAoAcaso(M, P, r)); if (c.a === 'encerrar') break; await M.rodar(P, c); } },
    }, { ...REGRAS, modo: 'online' });
    M.novoJogo({ semente, regras: REGRAS, nomes: NOMES, humanos: NOMES.slice(0, pessoas), eu: NOMES[k], decks: DECKS ? decksDe(semente) : undefined, historia: HISTORIA ? { ...capituloDe(semente), eu: NOMES[k] } : null });
  }));
  let t; const limite = new Promise((_, f) => { t = setTimeout(() => f(Error('travou: ninguém decide há 15 s')), 15000); });
  return Promise.race([Promise.all(fins), limite]).finally(() => clearTimeout(t)).then(F => {
    const reg = F.map(S => `${S.turno} ${S.jogadores.map(P => P.paciencia)}`); if (new Set(reg).size > 1) throw Error('fins diferentes: ' + reg.join(' / '));
    return { turnos: F[0].turno, nDecs, usos };
  });
}
(async () => {
  let ruins = 0, turnos = 0, decs = 0; const U = {}, vistos = new Set();
  for (let k = 0; k < partidas; k++) {
    try { const x = await partida(semente0 + k); turnos += x.turnos; decs += x.nDecs; for (const q in x.usos) U[q] = (U[q] || 0) + x.usos[q]; }
    catch (e) { ruins++; const m = String(e && e.stack || e); if (vistos.size < 3) { vistos.add(m); console.log(`semente ${semente0 + k}: ${m}`); } if (/travou/.test(m)) break; }
  }
  console.log(`${MUNDO}, ${pessoas} pessoas e ${robos} robôs: ${partidas - ruins}/${partidas} partidas iguais em todos os aparelhos; ${(turnos / partidas).toFixed(0)} turnos e ${(decs / partidas).toFixed(0)} decisões por partida`, JSON.stringify(U));
  process.exit(ruins ? 1 : 0);
})();
