/* Teste do Modo História no terminal: roda duelos robô contra robô em cada capítulo da campanha.
   Uso: node ferramentas/historia_teste.js [duelos por capítulo] [quem fica no bem: Carlos|Virna] [campanha: fantasia|espaco|musica] [só este capítulo]
   Mostra, por capítulo, quantas vezes o bem e o mal venceram, quantos turnos durou e se deu erro. */
'use strict';
const path = require('path');
globalThis.window = globalThis;
const raiz = path.join(__dirname, '..');
for (const f of ['jogo/cartas.js', 'jogo/cartas-historia.js', 'jogo/cartas-historia-espaco.js', 'jogo/cartas-historia-musica.js', 'jogo/cartas-temas.js', 'jogo/cartas-historia-heroi.js', 'jogo/cartas-historia-ninja.js', 'jogo/cartas-mar.js', 'jogo/cartas-oeste.js', 'jogo/cartas-neve.js', 'jogo/cartas-pedra.js', 'jogo/cartas-olimpo.js', 'jogo/baralhos.js', 'historia/campanha.js', 'historia/campanha-espaco.js', 'historia/campanha-musica.js', 'historia/campanha-heroi.js', 'historia/campanha-ninja.js', 'historia/campanha-mar.js', 'historia/campanha-oeste.js', 'historia/campanha-neve.js', 'historia/campanha-pedra.js', 'historia/campanha-olimpo.js', 'jogo/motor.js', 'jogo/regras-historia.js']) require(path.join(raiz, f));
const M = globalThis.Motor, QUAL = process.argv[4] || 'fantasia', SO = process.argv[5] || '', C = globalThis.CAMPANHAS[QUAL];
const n = +(process.argv[2] || 10), BEM = process.argv[3] || 'Carlos', MAL = BEM === 'Carlos' ? 'Virna' : 'Carlos';
const PADRAO = { eu: BEM, adversarios: 1, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, jogadas: 4, espacos: 5, invocacoes: 1,
  ritmo: 'normal', chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, pacGrupo: true, mundo: 'familia', mundoRobos: 'familia' };

// o mesmo duelo que historia/index.html monta (sem cartas ganhas: cada capítulo testado sozinho)
const duelo = cap => globalThis.montarDuelo(C, { cap, bem: BEM });
// confere os dados da campanha: toda carta citada existe e todo caminho leva a algum lugar
function confere() {
  const faltam = new Set(), ver = L => (L || []).forEach(id => { if (!globalThis.CARTAS[id]) faltam.add(id); });
  for (const B of Object.values(C.baralhos)) for (const [k, L] of Object.entries(B)) { if (k === 'sorteio') for (const [, M] of Object.values(L)) ver(M); else ver(L.map(x => x[0])); }
  for (const L of Object.values(C.chefes)) ver(Object.values(L));
  for (const [k, K] of Object.entries(C.capitulos)) {
    const d = K.duelo;
    for (const T of Object.values(d.tema || {})) { ver(T.poe); ver(T.tira); }
    for (const q of ['reforco', 'maoInicial', 'campoInicial', 'extra']) for (const L of Object.values(d[q] || {})) ver(L);
    for (const l of ['bem', 'mal']) { const X = K[l]; for (const L of Object.values(X.ganha || {})) ver(L); if (X.fim ? !C.finais[X.fim] : !C.capitulos[X.vai]) { console.log('CAMINHO QUEBRADO:', k, l); process.exitCode = 1; } }
  }
  if (faltam.size) { console.log('CARTAS QUE NÃO EXISTEM:', [...faltam].join(', ')); process.exitCode = 1; }
}
confere();
const QUAIS = {}, NOVAS = {};
// v142: quantas vezes cada carta nova foi ativada (para ver se o robô usa todas)
const IDS_NOVAS = Object.keys(globalThis.CARTAS).filter(id => ({ espaco: /^nave/, musica: /^banda/, heroi: /^cid/, ninja: /^vila/, mar: /^onda/, oeste: /^sol[A-Z]/, neve: /^frio/, pedra: /^lasca/, olimpo: /^louca/ }[QUAL] || /^hist/).test(id)); // v166: todas as cartas próprias da campanha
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
  return { lado: V ? V.lado : '—', turnos: S.turno, log: S.log, evento: S.evento };
}
(async () => {
  let erros = 0;
  for (const cap of Object.keys(C.capitulos).filter(k => !SO || k === SO)) {
    const r = { bem: 0, mal: 0, turnos: 0, erros: 0, sincro: 0 };
    for (let k = 0; k < n; k++) {
      try { const x = await uma(cap); r[x.lado] = (r[x.lado] || 0) + 1; r.turnos += x.turnos; r.sincro += x.log.filter(l => /Sincro!/.test(typeof l === 'string' ? l : l.txt || l.t || '')).length; x.log.forEach(l => { const m = /viraram (.+?)\./.exec(typeof l === 'string' ? l : l.txt || l.t || ''); if (m) QUAIS[m[1]] = (QUAIS[m[1]] || 0) + 1; }); x.log.forEach(l => { const t = typeof l === 'string' ? l : ''; for (const nm of NOMES_NOVAS) if (t.includes('ativou ' + nm) || t.startsWith('Efeito de ' + nm) || t.startsWith('Efeito rápido de ' + nm) || t.startsWith('Efeito da mão de ' + nm)) NOVAS[nm] = (NOVAS[nm] || 0) + 1; }); r.rapido = (r.rapido || 0) + x.log.filter(l => /^Efeito rápido de/.test(typeof l === 'string' ? l : l.txt || l.t || '')).length; r.termo = (r.termo || 0) + x.log.filter(l => / (esquentou|esfriou) a nave/.test(typeof l === 'string' ? l : '')).length; r.controle = (r.controle || 0) + x.log.filter(l => /pegou o controle do ar/.test(typeof l === 'string' ? l : '')).length; r.hab = (r.hab || 0) + x.log.filter(l => /usou a habilidade de duelista/.test(typeof l === 'string' ? l : '')).length; r.ev = (r.ev || 0) + ((x.evento && x.evento.vezes) || 0); r.flip = (r.flip || 0) + x.log.filter(l => /Ao ser virad|atacad[oa] em defesa/.test(typeof l === 'string' ? l : l.txt || l.t || '')).length; }
      catch (e) { r.erros++; erros++; if (r.erros === 1) console.log(`  ${cap}: ERRO`, e && e.stack || e); }
    }
    console.log(`${C.capitulos[cap].n}. ${C.capitulos[cap].titulo.padEnd(32)} bem ${r.bem} × ${r.mal} mal · ${(r.turnos / n).toFixed(1)} turnos · ${r.sincro} Sincros · ${r.flip || 0} efeitos virado/defesa · ${r.rapido || 0} efeitos rápidos · acontecimento ${((r.ev || 0) / n).toFixed(1)}× e habilidade ${((r.hab || 0) / n).toFixed(1)}× por duelo${QUAL === 'espaco' ? ` · ar mudou ${(r.termo / n).toFixed(1)}× e o controle trocou ${(r.controle / n).toFixed(1)}× por duelo` : ''}${r.erros ? ` · ${r.erros} erros` : ''}`);
  }
  process.exit(erros ? 1 : 0);
})();
