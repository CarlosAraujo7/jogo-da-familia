/* Mede o equilíbrio do jogo com duelos de robô contra robô: quem começa, cada baralho e cada carta que saiu.
   Uso: node ferramentas/equilibrio_teste.js [duelos] [semente] [baralho A] [baralho B] [jogadores]     (baralhos: mistura, familia, mar, d-pedro...)
   Escreve uma linha JSON (para juntar várias rodadas em paralelo): v = vitórias de A, primeiro = vitórias de quem começou,
   cartas = { id: [vezes que saiu, vitórias de quem usou] }, turnos. Juntar: node ferramentas/equilibrio_teste.js junta <arquivos> */
'use strict';
const path = require('path'), fs = require('fs'); globalThis.window = globalThis;
for (const f of ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'baralhos.js', 'decks.js', 'motor.js', 'regras-historia.js']) require(path.join(__dirname, '..', 'jogo', f));
globalThis.mundoPronto = () => true;
// experimentar números num baralho pronto sem mexer no arquivo: AJUSTE='{"d-sincro":{"alto":2}}' node ferramentas/equilibrio_teste.js ...
for (const [k, v] of Object.entries(JSON.parse(process.env.AJUSTE || '{}'))) Object.assign(DECKS_PRONTOS[k], v);
if (process.argv[2] === 'junta') {
  const T = {}; let n = 0, pri = 0, tur = 0; const C = {}, base = [0, 0];
  for (const a of process.argv.slice(3)) for (const l of fs.readFileSync(a, 'utf8').split('\n').filter(x => x[0] === '{')) {
    const r = JSON.parse(l); n += r.n; pri += r.primeiro; tur += r.turnos; const t = T[`${r.a} x ${r.b}`] = T[`${r.a} x ${r.b}`] || [0, 0]; t[0] += r.n; t[1] += r.v;
    for (const [id, [x, v]] of Object.entries(r.cartas)) { const c = C[id] = C[id] || [0, 0]; c[0] += x; c[1] += v; base[0] += x; base[1] += v; }
  }
  console.log(`${n} duelos · quem começa vence ${(100 * pri / n).toFixed(1)}% · ${(tur / n).toFixed(1)} turnos`);
  for (const [k, [x, v]] of Object.entries(T).sort((a, b) => b[1][1] / b[1][0] - a[1][1] / a[1][0])) console.log(`  ${k}: ${(100 * v / x).toFixed(0)}% (${x})`);
  const todas = { ...CARTAS, ...FICHAS, ...SINCROS, ...FUSOES, ...window.FUSOES_MESA }, L = Object.entries(C).filter(x => x[1][0] >= 60).map(([id, [x, v]]) => [id, x, 100 * v / x]).sort((a, b) => b[2] - a[2]);
  const li = ([id, x, p]) => { const c = todas[id] || {}; return `  ${p.toFixed(0)}% ${String(x).padStart(5)}  ${id} · ${c.nome} [${c.mundo || 'familia'} ${c.tipo}${c.nivel ? ` ${c.nivel}★ ${c.atk}/${c.def}` : ''} ${[].concat(c.hab || c.fx || []).map(h => h.fx || h).join('+')}]`; };
  console.log(`média das cartas que saíram: ${(100 * base[1] / base[0]).toFixed(1)}%\nMAIS FORTES\n${L.slice(0, 45).map(li).join('\n')}\nMAIS FRACAS\n${L.slice(-45).map(li).join('\n')}`);
  process.exit(0);
}
const M = Motor, N = +(process.argv[2] || 100), s0 = +(process.argv[3] || 1), A = process.argv[4] || 'mistura', B = process.argv[5] || 'mistura', nj = +(process.argv[6] || 2);
async function uma(semente) {
  const cfg = { eu: 'Carlos', adversarios: nj - 1, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, invocacoes: 1, ritmo: 'normal', chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, mundo: A, mundoRobos: B };
  await new Promise((ok, falha) => {
    M.ligar({ decidir: (P, t, a, robo) => robo(), querAssistir: () => true, nEspNovo: () => 5, salvarCfg: () => {}, estado: () => {}, fimDeJogo: ok, mostrarErro: falha, REDE: { on: false } }, cfg); M.modoAuto(true);
    M.novoJogo({ semente, regras: {}, nomes: ['Carlos', 'Virna', 'Pedro', 'Milena'].slice(0, nj), humanos: ['Carlos'], eu: 'Carlos' });
    const v = setInterval(() => { if (M.S && M.S.fim) { clearInterval(v); ok(); } }, 2);
  });
  return M.S;
}
(async () => {
  const r = { a: A, b: B, n: 0, v: 0, primeiro: 0, turnos: 0, cartas: {} };
  for (let k = 0; k < N; k++) {
    const S = await uma(s0 + k), g = S.jogadores.filter(P => !P.fora); if (g.length !== 1) continue;
    r.n++; r.turnos += S.turno; if (g[0].nome === 'Carlos') r.v++; if (g[0].id === S.inicio) r.primeiro++;
    for (const P of S.jogadores) {
      const ids = new Set(); // o que esta pessoa usou: está no Cemitério dela ou entrou no campo dela
      for (const c of S.todas.values()) if ((c.casa ?? c.dono) === P.id && (P.cemiterio.includes(c) || c.turnoEntrou >= 0 || P.monstros.includes(c) || P.fundo.includes(c))) ids.add(c.id);
      for (const id of ids) { const c = r.cartas[id] = r.cartas[id] || [0, 0]; c[0]++; if (g[0] === P) c[1]++; }
    }
  }
  console.log(JSON.stringify(r)); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
