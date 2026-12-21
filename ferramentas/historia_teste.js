/* Teste do Modo História no terminal: roda duelos robô contra robô em cada capítulo da campanha.
   Uso: node ferramentas/historia_teste.js [duelos por capítulo] [quem fica no bem: Carlos|Virna]
   Mostra, por capítulo, quantas vezes o bem e o mal venceram, quantos turnos durou e se deu erro. */
'use strict';
const path = require('path');
globalThis.window = globalThis;
const raiz = path.join(__dirname, '..');
for (const f of ['jogo/cartas.js', 'jogo/cartas-historia.js', 'historia/campanha.js', 'jogo/motor.js']) require(path.join(raiz, f));
const M = globalThis.Motor, C = globalThis.CAMPANHAS.fantasia;
const n = +(process.argv[2] || 10), BEM = process.argv[3] || 'Carlos', MAL = BEM === 'Carlos' ? 'Virna' : 'Carlos';
const PADRAO = { eu: BEM, adversarios: 1, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, jogadas: 4, espacos: 5, invocacoes: 1,
  ritmo: 'normal', chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, pacGrupo: true, mundo: 'familia', mundoRobos: 'familia' };

// o mesmo baralho que historia/index.html monta (sem cartas ganhas: cada capítulo testado sozinho)
function baralho(lado, cap) {
  const K = C.capitulos[cap], B = C.baralhos[lado], nome = lado === 'bem' ? BEM : MAL, d = K.duelo;
  const base = [...B[nome], ...B.comum].flatMap(([id, k]) => Array(k).fill(id));
  return [...base, ...(K.n >= 3 ? [C.chefes[lado][nome]] : []), ...((d.reforco || {})[lado] || []), ...((d.extra || {})[lado] || [])];
}
function duelo(cap) {
  const d = C.capitulos[cap].duelo, mao = { bem: [], mal: [] };
  for (const [k, L] of Object.entries(d.maoInicial || {})) mao[k === 'quemPerde' ? 'bem' : k].push(...L);
  return { cap, titulo: C.capitulos[cap].titulo, eu: BEM, lados: { [BEM]: 'bem', [MAL]: 'mal' }, baralhos: { [BEM]: baralho('bem', cap), [MAL]: baralho('mal', cap) },
    paciencia: d.paciencia || {}, mao, campo: d.campoInicial || {}, regras: C.regras };
}
const QUAIS = {}, NOVAS = {};
// v142: quantas vezes cada carta nova foi ativada (para ver se o robô usa todas)
const IDS_NOVAS = ['histEspelho', 'histHoraJanta', 'histCancaoNinar', 'histAbraco', 'histFamilia', 'histTrocaPlantao', 'histMutirao', 'histMilenaArqueira', 'histLabia', 'histPedagio', 'histMulta', 'histToque', 'histBrecho', 'histEmprestimo', 'histDesafio', 'histVenancioCobrador'];
const NOMES_NOVAS = IDS_NOVAS.map(id => globalThis.CARTAS[id].nome);
process.on('exit', () => { console.log('Sincros:', JSON.stringify(QUAIS)); console.log('Cartas novas usadas:', JSON.stringify(Object.fromEntries(NOMES_NOVAS.map(x => [x, NOVAS[x] || 0])))); });
async function uma(cap) {
  const cfg = { ...PADRAO };
  const tela = { decidir: (P, tipo, fnLocal, fnRobo) => fnRobo(), querAssistir: () => true, nEspNovo: () => 5, salvarCfg: () => {}, estado: () => {}, REDE: { on: false } };
  M.ligar(tela, cfg); M.modoAuto(true);
  globalThis.HISTORIA_DUELO = duelo(cap);
  await new Promise((ok, falha) => {
    tela.fimDeJogo = ok; tela.mostrarErro = falha;
    M.novoJogo();
    const vigia = setInterval(() => { if (M.S && M.S.fim) { clearInterval(vigia); ok(); } }, 5);
  });
  const S = M.S, V = S.jogadores.find(P => !P.fora);
  return { lado: V ? V.lado : '—', turnos: S.turno, log: S.log };
}
(async () => {
  let erros = 0;
  for (const cap of Object.keys(C.capitulos)) {
    const r = { bem: 0, mal: 0, turnos: 0, erros: 0, sincro: 0 };
    for (let k = 0; k < n; k++) {
      try { const x = await uma(cap); r[x.lado] = (r[x.lado] || 0) + 1; r.turnos += x.turnos; r.sincro += x.log.filter(l => /Sincro!/.test(typeof l === 'string' ? l : l.txt || l.t || '')).length; x.log.forEach(l => { const m = /viraram (.+?)\./.exec(typeof l === 'string' ? l : l.txt || l.t || ''); if (m) QUAIS[m[1]] = (QUAIS[m[1]] || 0) + 1; }); x.log.forEach(l => { const t = typeof l === 'string' ? l : ''; for (const nm of NOMES_NOVAS) if (t.includes('ativou ' + nm) || t.startsWith('Efeito de ' + nm)) NOVAS[nm] = (NOVAS[nm] || 0) + 1; }); r.flip = (r.flip || 0) + x.log.filter(l => /Ao ser virad|atacad[oa] em defesa/.test(typeof l === 'string' ? l : l.txt || l.t || '')).length; }
      catch (e) { r.erros++; erros++; if (r.erros === 1) console.log(`  ${cap}: ERRO`, e && e.stack || e); }
    }
    console.log(`${C.capitulos[cap].n}. ${C.capitulos[cap].titulo.padEnd(32)} bem ${r.bem} × ${r.mal} mal · ${(r.turnos / n).toFixed(1)} turnos · ${r.sincro} Sincros · ${r.flip || 0} efeitos virado/defesa${r.erros ? ` · ${r.erros} erros` : ''}`);
  }
  process.exit(erros ? 1 : 0);
})();
