/* Teste do motor no terminal: roda partidas inteiras entre robôs, sem navegador.
   Uso: node ferramentas/duelo_teste.js [semente] [jogadores] [partidas] [nova] [mundo]
   Com "nova", joga com as regras da mesa nova de 3 e 4 pessoas do computador (as do Modo História).
   Mostra quem venceu, quantos turnos durou e uma "impressão digital" do registro (igual para a mesma semente). */
'use strict';
const path = require('path');
globalThis.window = globalThis;
const raiz = path.join(__dirname, '..', 'jogo');
for (const f of ['artes/lista.js', 'cartas.js', ...(process.argv[5] === 'nova' ? ['cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-temas.js', 'cartas-mesa.js', 'baralhos.js'] : []), 'motor.js', ...(process.argv[5] === 'nova' ? ['regras-historia.js'] : [])]) { try { require(path.join(raiz, f)); } catch (e) { if (f === 'motor.js' || f === 'cartas.js') throw e; } }
globalThis.mundoPronto = () => true; // aqui as artes não importam
const M = globalThis.Motor;
const semente0 = +(process.argv[2] || 1), n = +(process.argv[3] || 2), partidas = +(process.argv[4] || 1);
const NOVA = process.argv[5] === 'nova', MUNDO = process.argv[6] || 'familia';
const PADRAO = { eu: 'Carlos', adversarios: n - 1, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, jogadas: 4, espacos: 8, invocacoes: 1,
  ritmo: 'normal', chegada: true, dado: false, fimBaralho: 'reembaralhar', apanhei: true, vitimismo: true, pacGrupo: true, mundo: MUNDO, mundoRobos: MUNDO };
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };

async function uma(semente) {
  const cfg = { ...PADRAO };
  let fim = null;
  const tela = {
    // uma tela "vazia": responde o que as regras perguntam, como faria o robô
    decidir: (P, tipo, fnLocal, fnRobo) => fnRobo(),
    querAssistir: () => true,
    nEspNovo: () => 5,
    salvarCfg: () => {},
    estado: () => {},
    fimDeJogo: () => { fim = M.S; },
    mostrarErro: e => { throw e; },
    REDE: { on: false },
    mesaNova: () => NOVA,
  };
  M.ligar(tela, cfg);
  M.modoAuto(true);
  // a semente da partida: o motor lê ?semente= só no navegador; aqui usamos o online, que recebe a semente pronta
  const nomes = ['Carlos', 'Virna', 'Pedro', 'Milena'].slice(0, n);
  const t0 = Date.now();
  await new Promise((ok, falha) => {
    tela.fimDeJogo = () => { fim = M.S; ok(); };
    tela.mostrarErro = falha;
    tela.REDE.on = false;
    M.novoJogo({ semente, nova: NOVA, regras: {}, nomes, humanos: ['Carlos'], eu: 'Carlos' });
    const vigia = setInterval(() => { if (M.S && M.S.fim) { clearInterval(vigia); ok(); } }, 5);
  });
  const S = M.S, vivo = S.jogadores.filter(P => !P.fora).map(P => P.nome);
  return { semente, vencedor: vivo.join(' e ') || '—', turnos: S.turno, linhas: S.log.length, digital: hash(S.log.join('\n')), ms: Date.now() - t0 };
}

(async () => {
  let erros = 0;
  for (let k = 0; k < partidas; k++) {
    try { const r = await uma(semente0 + k); console.log(`semente ${r.semente}: venceu ${r.vencedor} em ${r.turnos} turnos, ${r.linhas} linhas, digital ${r.digital} (${r.ms} ms)`); }
    catch (e) { erros++; console.log(`semente ${semente0 + k}: ERRO`, e && e.stack || e); }
  }
  process.exit(erros ? 1 : 0);
})();
