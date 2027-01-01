/* Confere, com contas certas, os efeitos que o efeitos_teste.js só mostra: os passivos, os rápidos e os que contam turnos,
   com 2 e com 4 pessoas na mesa. Uso: node ferramentas/regras_teste.js */
'use strict';
const path = require('path'); globalThis.window = globalThis;
const raiz = path.join(__dirname, '..', 'jogo');
for (const f of ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'baralhos.js', 'texto-cartas.js', 'motor.js', 'regras-historia.js']) require(path.join(raiz, f));
const M = globalThis.Motor, nada = () => new Promise(() => { });
const cfg = { eu: 'Carlos', adversarios: 3, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6, invocacoes: 1, ritmo: 'normal', chegada: false, dado: false, apanhei: false, vitimismo: false, mundo: 'familia', mundoRobos: 'familia' };
let parado = true;
const tela = { decidir: (P, t, l, r) => r(), nEspNovo: () => 5, salvarCfg() { }, estado() { }, fimDeJogo() { }, mostrarErro: e => { throw e; }, REDE: { on: false }, render: () => parado ? nada() : undefined };
M.ligar(tela, cfg); M.modoAuto(true);
let bons = 0; const ruins = [];
const igual = (o, veio, espera) => { if (veio === espera) bons++; else ruins.push(`${o}: veio ${veio}, era ${espera}`); };
const poe = (P, id, onde = 'monstros', o = {}) => { const c = M.novaCarta(id, P.id); Object.assign(c, { turnoEntrou: 0, baixadaTurno: 0 }, o); if (Array.isArray(P[onde]) && ['mao', 'cemiterio', 'baralho'].includes(onde)) P[onde].push(c); else P[onde][P[onde].indexOf(null)] = c; return c; };
// uma carta comum, sem efeito, com a força pedida
const boneco = (P, a, d, o = {}) => { const c = poe(P, 'pedroVolei', 'monstros', o); Object.assign(c, { atk: a, def: d, hab: [], habHist: [], nome: `Boneco ${a}/${d}` }); return c; };
function mesa(n) {
  cfg.adversarios = n - 1; parado = true; M.novoJogo(); parado = false; const S = M.S;
  Object.assign(S, { vez: 0, inicio: 0, turno: 9, volta: 4, fase: 'principal', batalha: true });
  S.jogadores.forEach((P, i) => { P.mao = []; P.cemiterio = []; P.paciencia = 8000 - i * 500; P.monstros.fill(null); P.fundo.fill(null); });
  return S;
}
const golpe = (P, a, X, b) => M.golpearHist(P, a, X, b, {});
const usa = (P, id, alvo, evento) => { const c = M.novaCarta(id, P.id); return M.FX[c.fx]({ carta: c, jogador: P, alvo, evento }); };

(async () => {
  for (const n of [2, 4]) {
    const r = t => `${n} pessoas · ${t}`; let S, P, X, a, b;
    const nova = () => { S = mesa(n); [P, X] = S.jogadores; };
    // ---------- passivos ----------
    nova(); a = poe(P, 'histSeuPlacido'); b = boneco(X, 500, 1000, { defesa: true }); await golpe(P, a, X, b); igual(r('perfura: a diferença contra a defesa tira Paciência'), X.paciencia, 7500 - (CARTAS.histSeuPlacido.atk - 1000));
    nova(); a = poe(P, 'histJordelia'); boneco(X, 500, 1000); igual(r('atacaDireto: pode com gente na frente'), M.passaDireto(a), true); await golpe(P, a, X, null); igual(r('atacaDireto: tira metade'), X.paciencia, 7500 - 700);
    nova(); poe(X, 'histPedroIsca'); b = boneco(X, 500, 500); igual(r('provoca: a isca é o Pedro'), M.iscaDe(X).id, 'histPedroIsca');
    nova(); a = poe(X, 'histCamelia'); await M.destruir(a); igual(r('escudoTurno: segura a 1ª vez'), M.noCampo(a), true); await M.destruir(a); igual(r('escudoTurno: a 2ª não'), M.noCampo(a), false);
    nova(); a = poe(P, 'histDuda'); P.baralho.length = 10; await golpe(P, a, X, null); igual(r('causou: a Duda compra 1'), P.mao.length, 1);
    nova(); a = poe(P, 'histCarlito'); b = boneco(X, 500, 500); await golpe(P, a, X, b); igual(r('venceu: o Carlito ganha 400 de vez'), M.atk(a), CARTAS.histCarlito.atk + 400);
    nova(); a = poe(P, 'histMilenaCarroceira'); { const Y = S.jogadores[n - 1]; Y.paciencia = 3000; b = boneco(Y, 1000, 500); await golpe(P, a, Y, b); igual(r('atropelar: quem perde é o dono de quem caiu'), Y.paciencia, 3000 - 700 - 500); }
    nova(); a = boneco(P, 1000, 500); b = boneco(X, 1000, 500); { const c = poe(P, 'histVirnaCupido'); await M.FX.cupido({ carta: { fonte: c }, jogador: P, alvo: b }); await M.destruir(b); igual(r('cupido: os dois caem juntos'), M.noCampo(c), false); }
    // ---------- força ----------
    nova(); a = boneco(P, 1500, 800); a.buffAtk = 300; await usa(P, 'histTrocaPlantao', a); igual(r('troca de ATQ e DEF com bônus'), `${M.atk(a)}/${M.def(a)}`, '800/1800'); await usa(P, 'histTrocaPlantao', a); igual(r('trocar duas vezes volta ao que era'), `${M.atk(a)}/${M.def(a)}`, '1800/800');
    nova(); a = boneco(P, 800, 800); b = boneco(X, 2000, 100); await usa(P, 'histImitacao', a); igual(r('imitar o mais forte'), M.atk(a), 2000);
    // ---------- a Fusão ataca no turno em que entra (o caso do Carlos: Milena na lhama + atacar duas vezes + mais ATQ) ----------
    nova(); { a = M.novaFusao('milenaTropa', 0); a.turnoEntrou = S.turno; P.monstros[0] = a; await usa(P, 'histMaisUma', a); a.buffAtk += 500;
      igual(r('Fusão nova: pode atacar'), M.podeAtacar(P, a), ''); await M.atacar(P, a, X, boneco(X, 500, 500)); igual(r('Fusão nova com "atacar duas vezes": ataca de novo'), M.podeAtacar(P, a), '');
      await M.atacar(P, a, X, boneco(X, 500, 500)); igual(r('Fusão nova: a 3ª vez não'), M.podeAtacar(P, a), 'Já atacou'); }
    // ---------- turnos ----------
    const vezDe = Y => S.turno + ((Y.id - S.vez + n) % n || n), U = () => S.jogadores[n - 1];
    nova(); a = boneco(U(), 1000, 1000); await M.FX.prender({ carta: M.novaCarta('histLucymarDormir', 0), jogador: P, alvo: a }); igual(r('preso até o fim do próximo turno do dono'), a.preso, vezDe(U()));
    nova(); S.vez = 1; a = boneco(X, 1000, 1000); await usa(P, 'histCela', null, { tipo: 'ataque', atacante: a, de: X }); igual(r('preso na vez dele: vale até a próxima dele'), a.preso, S.turno + n);
    nova(); a = boneco(U(), 1000, 1000); await usa(P, 'histBarril', a); igual(r('barril: fim do próximo turno do dono'), a.bomba.em, vezDe(U()));
    nova(); a = boneco(U(), 1000, 1000); await usa(P, 'histFerias', a); igual(r('férias: volta na 2ª vez do dono'), S.ferias[0].turno, vezDe(U()) + n);
    nova(); await usa(P, 'histToque'); igual(r('toque de recolher: a próxima vez de cada um'), S.jogadores.slice(1).every(Y => Y.semBatalha === vezDe(Y)), true);
    nova(); U().paciencia = 9000; await usa(P, 'histSilencio'); igual(r('silêncio: a próxima vez de quem está na frente'), U().calado, vezDe(U()));
    nova(); a = boneco(P, 500, 500); await usa(P, 'histGrita', a); igual(r('grita: chama a briga até a sua próxima vez'), M.iscaDe(P) === a && a.isca, vezDe(P) - 1);
    nova(); S.vez = 1; a = boneco(X, 1000, 1000); await usa(P, 'histLabia', null, { tipo: 'ataque', atacante: a, de: X }); igual(r('lábia: até o fim do seu próximo turno'), a.volta.turno, vezDe(P));
    // ---------- quem causou ----------
    nova(); { const Y = U(); S.vez = Y.id; S.causador = Y.id; P.fundo[0] = poe(P, 'histTroco', 'fundo', { moita: true }); P.fundo[1] = null; const antes = Y.paciencia; S.batalha = false; await M.dano(P, 900); S.causador = null; await M.soltarMomentos(); igual(r('troco: volta em quem causou'), Y.paciencia, antes - 900); }
    if (n === 4) {
      nova(); poe(S.jogadores[2], 'histTroco', 'fundo', { moita: true }); S.vez = 1; const t = S.jogadores.map(Y => Y.paciencia); await M.dano(P, 900); await M.soltarMomentos(); igual(r('troco: só abre quando é o dono que apanha'), S.jogadores[1].paciencia, t[1]);
      nova(); S.jogadores[1].fora = true; S.vez = 0; const t0 = S.turno, espera = M.proximaVez(S.jogadores[2]); if (M.proximo) { M.proximo(); S.turno++; igual(r('lugar vazio também conta 1 turno'), S.turno, espera); }
    }
    // ---------- da mão, rápidos e do Cemitério ----------
    nova(); S.vez = 1; { const c = poe(P, 'histCarlotinhoBolso', 'mao'); a = boneco(X, 2000, 0); const q = await M.perguntar({ tipo: 'ataque', de: X, atacante: a, alvoJogador: P, alvo: null }); igual(r('Carlotinho de Bolso responde da mão'), q && q.carta.uid, c.uid); }
    nova(); S.vez = 1; poe(P, 'histHeitorFiscal'); a = boneco(X, 2000, 1000); { const q = await M.perguntar({ tipo: 'invocacao', de: X, carta: a, especial: true }); if (q) await M.corrente(q); igual(r('Heitor: metade do ATQ e da DEF'), `${M.atk(a)}/${M.def(a)}`, '1000/500'); }
    nova(); S.vez = 1; poe(P, 'histHeitorFiscal'); a = boneco(X, 2000, 1000); { const q = await M.perguntar({ tipo: 'invocacao', de: X, carta: a, especial: false }); igual(r('Heitor: só contra Invocação Especial'), !q, true); }
    nova(); S.vez = 1; { P.baralho.length = 10; const c = poe(P, 'histZeneCofre'); await M.dano(P, 1000); await M.soltarMomentos(); igual(r('Zenê do Cofre: recupera metade'), P.paciencia, 8000 - 1000 + 500); igual(r('Zenê do Cofre: compra 1'), P.mao.length, 1); igual(r('Zenê do Cofre: 1 vez por turno'), c.usouEfeito, S.turno); }
    nova(); { const c = poe(P, 'histAmoraVidas', 'cemiterio'); if (M.renascer) { await M.renascer(P); igual(r('Amora volta do Cemitério, em defesa'), M.noCampo(c) && c.defesa, true); } }
    // ---------- contínuas e equipamentos ----------
    nova(); a = boneco(P, 1000, 1000); b = boneco(P, 1000, 1000); b.nivel = 5; poe(P, 'histUniao', 'fundo'); a.nivel = 3; igual(r('União dos Pequenos: +600/+400 até 3 estrelas'), `${M.atk(a)}/${M.def(a)} ${M.atk(b)}/${M.def(b)}`, '1600/1400 1000/1000');
    nova(); { const L = poe(X, 'histCabeca', 'fundo'); a = boneco(P, 1000, 1000); a.nivel = 5; igual(r('Cuidado com a Cabeça: 5 estrelas não ataca'), !!M.tetoDe(P, a), true); a.nivel = 4; igual(r('Cuidado com a Cabeça: 4 estrelas ataca'), !!M.tetoDe(P, a), false); }
    nova(); a = boneco(P, 1000, 1000); { const L = poe(P, 'histCapa', 'fundo'); L.equipado = a.uid; igual(r('capa: +200/+300'), `${M.atk(a)}/${M.def(a)}`, '1200/1300'); await M.destruir(a); igual(r('capa: vai no lugar'), M.noCampo(a) && P.cemiterio.includes(L), true); }
    // ---------- termostato fora da nave ----------
    nova(); for (const id of Object.keys(CARTAS)) { const c = M.novaCarta(id, 0); for (const h of [c, ...M.habs(c), ...[].concat(c.mais || [])]) if (['termo', 'calor', 'geada'].includes(h && h.fx)) ruins.push(r(`${id} ainda depende do termostato`)); }
  }
  console.log(`${bons} contas certas${ruins.length ? `, ${ruins.length} erradas:\n   ` + ruins.join('\n   ') : ''}`);
  process.exit(ruins.length ? 1 : 0);
})().catch(e => { console.log('ERRO', e.stack); process.exit(1); });
