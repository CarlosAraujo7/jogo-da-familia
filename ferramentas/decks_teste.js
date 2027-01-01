/* Confere os baralhos prontos (jogo/decks.js): tamanho, cópias, pedidos sem resposta, e quanto cada um vence contra a Mistura.
   Uso: node ferramentas/decks_teste.js [partidas por baralho] [só este] [mostra] */
'use strict';
const path = require('path'); globalThis.window = globalThis;
for (const f of ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'baralhos.js', 'decks.js', 'motor.js', 'regras-historia.js']) require(path.join(__dirname, '..', 'jogo', f));
globalThis.mundoPronto = () => true;
const M = Motor, N = +(process.argv[2] ?? 40), so = process.argv[3], mostra = process.argv[4]; let erros = 0;
for (const id of Object.keys(DECKS_PRONTOS)) for (const t of [30, 40, 50]) {
  const L = Decks.monta(id, t), q = {}; L.forEach(x => q[x] = (q[x] || 0) + 1);
  if (L.length !== t || Object.values(q).some(n => n > 2) || L.some(x => !CARTAS[x])) { erros++; console.log('ERRO', id, t, L.length); }
  if (JSON.stringify(L) !== JSON.stringify(Decks.monta(id, t))) { erros++; console.log('ERRO: não sai sempre igual', id); }
  if (t === 40 && (!so || so === id)) {
    const F = Baralhos.falhas(L, { mesa: true }), duras = F.filter(f => CARTAS[f.id].tipo !== 'parente'), p = L.filter(x => CARTAS[x].tipo === 'parente');
    if (duras.length) erros++;
    console.log(`${id.padEnd(13)} ${p.length} Personagens (${p.filter(x => CARTAS[x].nivel >= 5).length} altos), ${L.filter(x => CARTAS[x].tipo === 'truque').length} Truques, ${L.filter(x => CARTAS[x].tipo === 'indireta').length} Indiretas, ${L.extra.length} no extra; pedidos sem resposta: ${duras.length} nas magias, ${F.length - duras.length} nos Personagens`);
    if (mostra) console.log(Object.entries(q).map(([x, n]) => `   ${n}x ${CARTAS[x].nome} [${CARTAS[x].mundo || 'familia'}] ${CARTAS[x].tipo} ${CARTAS[x].nivel || CARTAS[x].fx}`).join('\n'), '\n   extra:', L.extra.join(' '));
  }
}
async function uma(semente, id) {
  const cfg = { eu: 'Carlos', adversarios: 1, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, invocacoes: 1, ritmo: 'normal', chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, mundo: id, mundoRobos: 'mistura' };
  await new Promise((ok, falha) => {
    M.ligar({ decidir: (P, t, a, robo) => robo(), querAssistir: () => true, nEspNovo: () => 5, salvarCfg: () => {}, estado: () => {}, fimDeJogo: ok, mostrarErro: falha, REDE: { on: false } }, cfg); M.modoAuto(true);
    M.novoJogo({ semente, regras: {}, nomes: semente % 2 ? ['Carlos', 'Virna'] : ['Virna', 'Carlos'], humanos: ['Carlos'], eu: 'Carlos' });
    const v = setInterval(() => { if (M.S && M.S.fim) { clearInterval(v); ok(); } }, 5);
  });
  return !M.S.jogadores.find(P => P.nome === 'Carlos').fora;
}
(async () => {
  if (N) for (const id of Object.keys(DECKS_PRONTOS)) { if (so && so !== id) continue; let v = 0; for (let k = 1; k <= N; k++) try { if (await uma(k * 7, id)) v++; } catch (e) { erros++; console.log(id, e.stack || e); break; } console.log(`${id}: venceu ${Math.round(v / N * 100)}% da Mistura`); }
  process.exit(erros ? 1 : 0);
})();
