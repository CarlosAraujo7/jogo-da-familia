/* Duelo em Família · motor: as regras do duelo, sem nada de tela.
   Aqui ficam o estado da partida, as ações (comprar, invocar, atacar, efeitos), os robôs e o turno.
   Tudo o que é visual (desenho da mesa, animações, sons, escolhas na tela) passa pela "tela", que o jogo.js liga
   com Motor.ligar(). Sem tela (no teste do terminal), essas chamadas não fazem nada e a partida corre sozinha. */
(() => {
  'use strict';
  let S = null, EU = 0, cfg = {};
  let tela = {};
  // o que as regras pedem à tela (animações, sons, escolhas); sem tela, nada acontece
  const acabou = (...a) => tela.acabou ? tela.acabou(...a) : undefined;
  const animarAtaque = (...a) => tela.animarAtaque ? tela.animarAtaque(...a) : undefined;
  const baixadaFx = (...a) => tela.baixadaFx ? tela.baixadaFx(...a) : undefined;
  const casarFx = (...a) => tela.casarFx ? tela.casarFx(...a) : undefined;
  const sincroFx = (...a) => tela.sincroFx ? tela.sincroFx(...a) : casarFx(...a);
  const chamadoFx = (...a) => tela.chamadoFx ? tela.chamadoFx(...a) : undefined;
  const comando = (...a) => tela.comando ? tela.comando(...a) : undefined;
  const confronto = (...a) => tela.confronto ? tela.confronto(...a) : undefined;
  const contar = (...a) => tela.contar ? tela.contar(...a) : undefined;
  const corDaVez = (...a) => tela.corDaVez ? tela.corDaVez(...a) : undefined;
  const decidir = (...a) => tela.decidir ? tela.decidir(...a) : undefined;
  const desfazerFx = (...a) => tela.desfazerFx ? tela.desfazerFx(...a) : undefined;
  const destaque = (...a) => tela.destaque ? tela.destaque(...a) : undefined;
  const elAlvo = (...a) => tela.elAlvo ? tela.elAlvo(...a) : undefined;
  const elDe = (...a) => tela.elDe ? tela.elDe(...a) : undefined;
  const elJog = (...a) => tela.elJog ? tela.elJog(...a) : undefined;
  const elos = (...a) => tela.elos ? tela.elos(...a) : undefined;
  const entradaEpica = (...a) => tela.entradaEpica ? tela.entradaEpica(...a) : undefined;
  const nome = s => (globalThis.nomeReal ? globalThis.nomeReal(s) : s); // troca o apelido pelo nome de verdade (jogo/nomes.js)
  const escolher = (...a) => tela.escolher ? tela.escolher(...a) : undefined;
  const escolherAlvo = (...a) => tela.escolherAlvo ? tela.escolherAlvo(...a) : undefined;
  const espera = (...a) => tela.espera ? tela.espera(...a) : undefined;
  const estilhacar = (...a) => tela.estilhacar ? tela.estilhacar(...a) : undefined;
  const faixa = (...a) => tela.faixa ? tela.faixa(...a) : undefined;
  const faixaFase = (...a) => tela.faixaFase ? tela.faixaFase(...a) : undefined;
  const fimDeJogo = (...a) => tela.fimDeJogo ? tela.fimDeJogo(...a) : undefined;
  const flutuar = (...a) => tela.flutuar ? tela.flutuar(...a) : undefined;
  const frente = (...a) => tela.frente ? tela.frente(...a) : undefined;
  const fx = (...a) => tela.fx ? tela.fx(...a) : undefined;
  const golpe = (...a) => tela.golpe ? tela.golpe(...a) : undefined;
  const letreiro = (...a) => tela.letreiro ? tela.letreiro(...a) : undefined;
  const livre = (...a) => tela.livre ? tela.livre(...a) : undefined;
  // v161: as cenas das ativações do Modo História (magias-historia.js). Só desenham: o efeito continua sendo do motor.
  const magiaFx = (...a) => tela.magiaFx ? tela.magiaFx(...a) : undefined;
  const habFx = (...a) => tela.habFx ? tela.habFx(...a) : undefined;
  const d20Fx = (...a) => tela.d20Fx ? tela.d20Fx(...a) : undefined;
  const chefeFx = (...a) => tela.chefeFx ? tela.chefeFx(...a) : undefined;
  // v162: o termostato da campanha do espaço (a temperatura mudou; o controle trocou de mão)
  const termoFx = (...a) => tela.termoFx ? tela.termoFx(...a) : undefined;
  const controleFx = (...a) => tela.controleFx ? tela.controleFx(...a) : undefined;
  // v162: o acontecimento do capítulo e a habilidade de duelista (só no Modo História)
  const eventoFx = (...a) => tela.eventoFx ? tela.eventoFx(...a) : undefined;
  const duelistaFx = (...a) => tela.duelistaFx ? tela.duelistaFx(...a) : undefined;
  const mostrarErro = (...a) => tela.mostrarErro ? tela.mostrarErro(...a) : undefined;
  const nEspNovo = (...a) => tela.nEspNovo ? tela.nEspNovo(...a) : undefined;
  const numero = (...a) => tela.numero ? tela.numero(...a) : undefined;
  const perguntarHumano = (...a) => tela.perguntarHumano ? tela.perguntarHumano(...a) : undefined;
  const pouso = (...a) => tela.pouso ? tela.pouso(...a) : undefined;
  const preCarregar = (...a) => tela.preCarregar ? tela.preCarregar(...a) : undefined;
  const querAssistir = (...a) => tela.querAssistir ? tela.querAssistir(...a) : undefined;
  const raioFx = (...a) => tela.raioFx ? tela.raioFx(...a) : undefined;
  const regrasDe = (...a) => tela.regrasDe ? tela.regrasDe(...a) : undefined;
  const render = (...a) => tela.render ? tela.render(...a) : undefined;
  const revelarCompra = (...a) => tela.revelarCompra ? tela.revelarCompra(...a) : undefined;
  const rolarDados = (...a) => tela.rolarDados ? tela.rolarDados(...a) : undefined;
  const sacrificioFx = (...a) => tela.sacrificioFx ? tela.sacrificioFx(...a) : undefined;
  const salvarCfg = (...a) => tela.salvarCfg ? tela.salvarCfg(...a) : undefined;
  const seloFx = (...a) => tela.seloFx ? tela.seloFx(...a) : undefined;
  const tremer = (...a) => tela.tremer ? tela.tremer(...a) : undefined;
  const turnoHumano = (...a) => tela.turnoHumano ? tela.turnoHumano(...a) : undefined;
  const som = new Proxy({}, { get: (_, k) => (...a) => tela.som && tela.som[k] ? tela.som[k](...a) : undefined });
  const REDE = new Proxy({}, { get: (_, k) => (tela.REDE || {})[k], set: (_, k, v) => { if (tela.REDE) tela.REDE[k] = v; return true; } });

  const NOMES = ['Carlos', 'Virna', 'Pedro', 'Milena'];
  // v170: todo mundo começa com a Paciência inteira (8000 no padrão), de 2 a 4 pessoas
  const pacInicial = (n, o = cfg) => Math.max(2000, o.paciencia);
  const GATILHO = { ataque: 'quando te atacarem', invocacao: 'quando alguém invocar', ativacao: 'quando alguém ativar uma carta', livre: 'a qualquer momento',
    // v166 (Modo História): gatilhos das cartas novas
    dano: 'quando você perder Paciência', destruido: 'quando um Personagem seu for para o Cemitério', cura: 'quando o adversário recuperar Paciência', compra: 'quando o adversário comprar por efeito', fimTurno: 'no fim do turno do adversário' };
  const CANCELA = Symbol('cancela');
  // sorte da partida: no duelo online todo celular usa a mesma semente, então embaralha igual e os robôs decidem igual.
  // (os efeitos visuais continuam com Math.random: não mexem no jogo)
  let semente = (Math.random() * 2 ** 32) >>> 0;
  const sorte = () => { semente = (semente + 0x6D2B79F5) >>> 0; let x = semente; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const comSorte = fn => { const mr = Math.random; Math.random = sorte; try { return fn(); } finally { Math.random = mr; } };
  const embaralhar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  class FimDeJogo extends Error {}
  let seq = 0;

  /* ================= tela inicial ================= */
  /* um mundo novo só aparece para escolher quando todas as artes dele já estão no jogo */
  const prontoM = m => !globalThis.mundoPronto || globalThis.mundoPronto(m);
  function novaCarta(id, dono) {
    const c = { uid: 'c' + (++seq), id, ...CARTAS[id], dono, moita: false, defesa: false, buffAtk: 0, turnoEntrou: -1, mudou: false, atacou: false, baixadaTurno: -1 };
    S.todas.set(c.uid, c);
    if (S.nova && c.nivelHist) c.nivel = c.nivelHist; // v140: estrelas próprias do Modo História (para as Sincros de 1 e 2)
    if (S.nova && !S.historia && (globalThis.COMBOS_MESA || {})[id]) c.hab = [COMBOS_MESA[id], ...(c.habHist || c.hab ? [].concat(c.habHist || c.hab) : [])]; // v169: na mesa de 3 ou 4, os quatro chamam um parceiro
    // v171: no Modo História o par que está do outro lado da mesa nunca entra no seu campo: a carta não mostra esse efeito
    if (S.historia && c.hab && S.jogadores.length === 2) { const rival = S.jogadores[1 - dono].nome, H = [].concat(c.hab), F = H.filter(h => !(h.fx === 'casal' && h.nomes && h.nomes.every(n => n === rival))); if (F.length < H.length) c.hab = F; }
    if (S.nova && c.naHistoria) Object.assign(c, c.naHistoria); // v166: o efeito atual de uma carta antiga
    if (!S.historia && c.foraDaHistoria) Object.assign(c, c.foraDaHistoria); // v177: o que ela faz onde não há termostato
    if (S.jogadores.length > 2 && globalThis.textoMesa) globalThis.textoMesa(c); // v177: "o adversário" vira quem é, com mais gente na mesa
    return c;
  }
  // v166 · ficha (Modo História): Personagem que um efeito cria. Vale no campo e como sacrifício; ao sair do campo, some
  function novaFicha(id, dono, muda) {
    const c = { uid: 'c' + (++seq), id, tipo: 'parente', papel: 'Ficha', nivel: 1, ...(globalThis.FICHAS || {})[id], ...muda, ficha: true, dono, moita: false, defesa: false, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false, baixadaTurno: -1 };
    S.todas.set(c.uid, c);
    return c;
  }
  // as fusões de cada jogador nascem no Cartório (fora do baralho); casa = de quem é o Cartório
  function novaFusao(id, dono) {
    const c = { uid: 'c' + (++seq), id, ...(FUSOES[id] || (globalThis.FUSOES_MESA || {})[id]), fusao: true, casa: dono, dono, moita: false, defesa: false, buffAtk: 0, turnoEntrou: -1, mudou: false, atacou: false, baixadaTurno: -1 };
    S.todas.set(c.uid, c);
    return c;
  }
  // Sincro (só no Modo História): as cartas ficam no baralho extra de cada lado, fora do baralho
  function novaSincro(id, dono) {
    const c = { uid: 'c' + (++seq), id, ...globalThis.SINCROS[id], sincro: true, dono, moita: false, defesa: false, buffAtk: 0, turnoEntrou: -1, mudou: false, atacou: false, baixadaTurno: -1 };
    S.todas.set(c.uid, c);
    return c;
  }
  const J = i => S.jogadores[i];
  const eu = () => S.jogadores[EU];
  // só para testar em localhost: ?robo faz o seu lado jogar sozinho (e, no duelo online, mandar as decisões pela rede)
  let AUTO = typeof location !== 'undefined' && location.hostname === 'localhost' && /[?&]robo\b/.test(location.search);
  const ASSISTIR = typeof location !== 'undefined' && /[?&]assistir\b/.test(location.search); // ?robo&assistir: mostra tudo como numa partida de verdade
  /* Quem decide por si: na mesa de teste, só você; no duelo online, cada lugar ocupado por uma pessoa.
     Os robôs decidem com a sorte da partida (a mesma em todo celular), então não precisam mandar nada. */
  const humano = P => REDE.on ? S.humanos.has(P.id) : P.id === EU;
  // os outros, na ordem da mesa a partir de quem vem depois de você
  const outros = () => { const n = S.jogadores.length; return Array.from({ length: n - 1 }, (_, k) => S.jogadores[(EU + 1 + k) % n]); };
  const vivos = () => S.jogadores.filter(x => !x.fora);
  const adversarios = P => vivos().filter(x => x !== P);
  /* Lugares (ficam para cima atrás, no campo de quem jogou) com aura fortalecem os Personagens do atributo deles;
     Equipamentos fortalecem o Personagem em que estão presos. */
  const bonusLugar = (c, k) => {
    const P = S && S.jogadores && S.jogadores[c.dono];
    if (!P || !P.monstros.includes(c)) return 0;
    let b = 0;
    for (const L of P.fundo) {
      if (!L || L.moita) continue;
      if ((L.sub === 'lugar' || L.sub === 'continua') && L.aura && L.aura[k] && (!L.aura.ate || (c.nivel || 4) <= L.aura.ate) && (!L.aura.attr || L.aura.attr === c.attr) && (!L.aura.nomes || L.aura.nomes.some(x => cita(c, x)))) b += L.aura[k];
      if (L.sub === 'equip' && L.equipado === c.uid && L.equip) {
        const e = L.equip;
        b += (e.nomes && e.nomes.some(x => cita(c, x)) && e[k + 'Nome']) || e[k] || 0;
      }
    }
    return b;
  };
  const presoNaRede = c => { const P = J(c.dono); return P.fundo.some(L => L && L.sub === 'equip' && L.equipado === c.uid && L.equip.semAtaque); };
  /* Efeitos de Personagem (campo hab, um objeto ou uma lista):
     quando 'entrar' (ao ser invocado com a cara para cima), 'sair' (ao ir do campo para o Cemitério),
     'turno' (no começo de cada turno do dono) ou 'sempre' (passivo, enquanto estiver no campo, para cima). */
  // habHist: efeitos que só valem no Modo História (v140: efeitos ao ser virado e em defesa), sem mudar as outras mesas
  const habs = c => c.esqueceu ? [] : [].concat(c.hab || [], (S && S.nova && c.habHist) || []); // v166: quem esqueceu fica sem efeito
  // v171: no duelo novo, quem o texto cita vale pelo nome ou pelo papel ("com o Pedro no campo" conta o Antonio Epifany)
  const cita = (c, nome) => c.nome.includes(nome) || (!!S && !!S.nova && temPessoa(c, nome));
  const confere = (h, m) => (!h.attr || m.attr === h.attr) && (!h.nomes || h.nomes.some(x => cita(m, x)));
  const ativos = c => { const P = S && S.jogadores && S.jogadores[c.dono]; return P && P.monstros.includes(c) && !c.moita; };
  function bonusHab(c, k) {
    if (!ativos(c)) return 0;
    const P = S.jogadores[c.dono], outros = P.monstros.filter(m => m && m !== c && !m.moita);
    let b = 0;
    for (const h of habs(c)) {
      if (h.quando !== 'sempre') continue;
      if (h.fx === 'maoCheia' && k === 'atk') b += h.n * P.mao.length;
      if (h.fx === 'porCombustivel' && k === 'atk') b += h.n * (P.combustivel || 0);
      if (h.fx === 'porAliado' && k === 'atk') b += h.n * outros.filter(m => confere(h, m)).length;
      if (h.fx === 'casal' && outros.some(m => confere(h, m))) b += h.n;
      if (h.fx === 'sozinho' && k === 'atk' && !outros.length) b += h.n;
      if (h.fx === 'calor' && k === 'atk' && S.termo && S.termo.n > 0) b += h.n * S.termo.n;
      if (h.fx === 'farol' && k === 'atk' && S.sinal) b += h.n * (P.sinal || 0);
      if (h.fx === 'palmas' && k === 'atk' && S.plateia) b += h.n * Math.max(0, plateia(P));
      if (h.fx === 'frio' && k === 'def' && S.termo && S.termo.n < 0) b -= h.n * S.termo.n;
    }
    for (const m of outros) for (const h of habs(m)) if (h.quando === 'sempre' && h.fx === 'aura' && h[k] && confere(h, c)) b += h[k];
    return b;
  }
  // v171: de onde vem cada bônus do ATQ ('atk') ou da DEF ('def') de um Personagem no campo: [quem dá, quanto]
  function partesDe(c, k) {
    const L = [], P = S.jogadores[c.dono]; if (!ativos(c)) return L;
    const soma = (de, n) => { if (!n) return; const x = L.find(y => y[0] === de); if (x) x[1] += n; else L.push([de, n]); };
    for (const X of P.fundo) {
      if (!X || X.moita) continue;
      if (X.sub === 'equip' && X.equipado !== c.uid) continue;
      const guarda = P.fundo; P.fundo = guarda.map(y => y === X ? y : null); soma(X.nome, bonusLugar(c, k)); P.fundo = guarda;
    }
    const outros = P.monstros.filter(m => m && m !== c && !m.moita);
    for (const m of outros) for (const h of habs(m)) if (h.quando === 'sempre' && h.fx === 'aura' && h[k] && confere(h, c)) soma(m.nome, h[k]);
    soma('Efeito dela mesma', bonusHab(c, k) - outros.reduce((t, m) => t + habs(m).reduce((u, h) => u + (h.quando === 'sempre' && h.fx === 'aura' && h[k] && confere(h, c) ? h[k] : 0), 0), 0));
    if (k === 'atk' && c.buffAtk) soma('Até o fim do turno', c.buffAtk);
    return L;
  }
  // v142: "A Troca de Plantão" troca o ATQ e a DEF até o fim do turno (v177: os que estão valendo na hora, com os bônus)
  const troca = (c, k) => (S && c.troca && c.troca.turno === S.turno ? (k === 'atk' ? c.troca.n : -c.troca.n) : 0);
  /* v162 · Termostato (campanha 2 do Modo História, "O Controle do Ar-Condicionado"). S.termo = { n: -2 a 2, dono: quem está
     com o controle, mexeu: turno em que ele foi usado }. Calor: todo Personagem no campo ganha 200 de ATQ e perde 200 de DEF
     por nível. Frio: o contrário. Na sua vez, fora da Batalha, quem está com o controle muda 1 nível. Quem perde Paciência em
     batalha larga o controle, e o outro pega. */
  const TERMO = { passo: 200, max: 2, graus: [9, 16, 23, 30, 37] };
  const clima = P => (P.nome === 'Carlos' ? 1 : -1); // o Carlos sente frio e quer calor; a Virna sente calor e quer frio
  const graus = (n = S && S.termo ? S.termo.n : 0) => TERMO.graus[n + 2];
  const bonusTermo = (c, k) => {
    if (!S || !S.termo || !S.termo.n) return 0;
    const P = S.jogadores[c.dono]; if (!P || !P.monstros.includes(c)) return 0;
    let b = (k === 'atk' ? 1 : -1) * TERMO.passo * S.termo.n;
    // a Imperatriz do Zero Absoluto: no frio, os Personagens do outro lado perdem ainda mais ATQ
    if (k === 'atk' && S.termo.n < 0) for (const X of S.jogadores) if (X !== P) for (const m of X.monstros) if (m && !m.moita) for (const h of habs(m)) if (h.quando === 'sempre' && h.fx === 'geada') b += h.n * S.termo.n;
    return b;
  };
  // v166 (Modo História): meia = entrou pela metade; fixo = o que ganhou ou perdeu enquanto estiver no campo; defAte = DEF a mais até um turno
  const base = (c, k) => { const n = c[k]; return (c.meia ? Math.floor(n / 2) : n) + ((c.fixo && c.fixo[k]) || 0); };
  const atk = c => Math.max(0, base(c, 'atk') + (c.buffAtk || 0) + bonusLugar(c, 'atk') + bonusHab(c, 'atk') + bonusTermo(c, 'atk') + troca(c, 'atk'));
  const def = c => Math.max(0, base(c, 'def') + (c.defAte && S && c.defAte.ate >= S.turno ? c.defAte.n : 0) + bonusLugar(c, 'def') + bonusHab(c, 'def') + bonusTermo(c, 'def') + troca(c, 'def'));
  function podeTermo(P, d) {
    if (!S || !S.termo) return 'Sem termostato';
    if (S.termo.dono !== P.id) return 'O controle está com o outro lado';
    if (S.vez !== P.id || S.fase !== 'principal') return 'Só na sua vez';
    if (S.batalha && P.id === EU) return 'Durante a Batalha não dá';
    if (S.termo.mexeu === S.turno) return 'Você já mexeu no ar neste turno';
    if (d && Math.abs(S.termo.n + d) > TERMO.max) return d > 0 ? 'Já está no máximo' : 'Já está no mínimo';
    return '';
  }
  async function mudarTermo(n, P) {
    if (!S.termo) return false;
    const antes = S.termo.n; n = Math.max(-TERMO.max, Math.min(TERMO.max, n));
    if (n === antes) { log(`O ar já estava em ${graus()} graus.`); return false; }
    S.termo.n = n;
    log(`${P.nome} ${n > antes ? 'esquentou' : 'esfriou'} a nave: ${graus()} graus.`);
    await termoFx(antes, n, P);
    await render();
    return true;
  }
  async function mexerTermo(P, d) { if (podeTermo(P, d)) return; S.termo.mexeu = S.turno; est(P, 'termo'); await mudarTermo(S.termo.n + Math.sign(d), P); }
  async function pegarControle(P) {
    if (!S.termo || S.termo.dono === P.id || P.fora || S.fim) return;
    const de = S.termo.dono == null ? null : J(S.termo.dono); S.termo.dono = P.id;
    log(`${P.nome} pegou o controle do ar-condicionado.`); est(P, 'controle');
    await controleFx(P, de); await render();
  }
  /* v178 · A Plateia (campanha 3 do Modo História, "Só Mais Uma"). S.plateia = { n: -3 a 3 }: para cima de zero ela está com o
     primeiro lugar da mesa; para baixo, com o segundo. Cada Truque que vale e cada golpe que tira Paciência em batalha puxa 1 passo.
     Quem começa o próprio turno com ela toda do seu lado ganha um bis: 1 Truque do Cemitério volta para a mão, e ela volta ao meio. */
  const PLATEIA = { max: 3 };
  const plateia = P => (S && S.plateia ? (P.id === 0 ? 1 : -1) * S.plateia.n : 0);
  async function puxarPlateia(P, d = 1) {
    if (!S.plateia || !P || P.fora || S.fim) return;
    const antes = S.plateia.n, n = Math.max(-PLATEIA.max, Math.min(PLATEIA.max, antes + (P.id === 0 ? d : -d))); if (n === antes) return;
    S.plateia.n = n; const m = plateia(P);
    log(m === PLATEIA.max ? `A plateia está toda com ${P.nome}.` : m === 0 ? 'A plateia ficou dividida.' : `A plateia foi para o lado de ${P.nome}.`);
    if (tela.plateiaFx) await tela.plateiaFx(antes, n, P);
    await render();
  }
  async function bisDaPlateia(P) {
    if (!S.plateia || plateia(P) < PLATEIA.max) return;
    S.plateia.n = 0; est(P, 'bis'); log(`"Mais um! Mais um!" ${P.nome} ganhou um bis da plateia.`);
    if (tela.bisFx) await tela.bisFx(P);
    if (P.cemiterio.some(c => c.tipo === 'truque' && c.sub !== 'lugar')) await FX.recuperarTruque({ jogador: P, carta: { id: '', nome: 'O bis da plateia' } });
    else { log('Não tinha Truque no Cemitério: o bis virou 1 carta.'); await comprar(P, 1); }
    await render();
  }
  /* v180 · O Sinal no Céu (campanha 4 do Modo História, "O Último Pudim"). Cada um tem até 3 luzes (P.sinal). Acende 1 quando um
     Personagem seu é destruído e quando você perde Paciência em batalha. Quem começa o próprio turno com as 3 acesas chama reforço:
     compra 1 carta, e os Personagens dele ganham 400 de ATQ até o fim do turno. Depois as luzes se apagam. */
  const SINAL = { max: 3, atk: 400 };
  async function acenderSinal(P, n = 1) {
    if (!S.sinal || !P || P.fora || S.fim) return;
    const antes = P.sinal || 0, v = Math.min(SINAL.max, antes + n); if (v === antes) return;
    P.sinal = v; log(v === SINAL.max ? `O Sinal de ${P.nome} está completo: o reforço chega no próximo turno.` : `${P.nome} acendeu o Sinal: ${v} de ${SINAL.max}.`);
    if (tela.sinalFx) await tela.sinalFx(P, antes, v);
    await render();
  }
  async function reforcoDoSinal(P) {
    if (!S.sinal || (P.sinal || 0) < SINAL.max) return;
    P.sinal = 0; est(P, 'reforcos'); log(`O reforço chegou para ${P.nome}.`);
    if (tela.reforcoFx) await tela.reforcoFx(P);
    await comprar(P, 1); if (P.fora) return;
    const L = P.monstros.filter(m => m && !m.moita);
    for (const m of L) { m.buffAtk += SINAL.atk; flutuar(elDe(m), `+${SINAL.atk} ATQ`, 'cura'); }
    if (L.length) log(`Os Personagens de ${P.nome} ganharam ${SINAL.atk} de ATQ até o fim do turno.`);
    await render();
  }
  // batalha: X perdeu Paciência para Y
  const largarControle = async (X, Y) => { if (S.termo && !S.fim && (S.termo.dono === X.id || S.termo.dono == null)) await pegarControle(Y); };
  // v142 (Modo História): a Batalha pode ser travada (Toque de Recolher) ou encerrada no meio (Hora da Janta!)
  const travaBatalha = P => !S || !S.nova ? '' : P.semBatalha === S.turno ? 'Toque de recolher' : S.fimBatalha === S.turno ? 'A batalha acabou' : '';
  const nEsp = () => (S && S.esp) || nEspNovo();
  const temJogada = () => !cfg.jogadas || (S && S.nova) || S.jogadas < cfg.jogadas; // sem limite de jogadas
  /* Chamado (Invocação Especial): o Personagem cujo texto cita alguém entra da mão, sem sacrifício e sem
     gastar a Invocação Normal, se esse alguém estiver para cima no seu campo. Um Chamado por turno; gasta 1 jogada. */
  const chamaNomes = c => c.tipo !== 'parente' ? [] : [...new Set([].concat(c.chama || [], ...habs(c).filter(h => h.fx === 'casal').map(h => h.nomes || [])))];
  const quemChama = (P, c) => P.monstros.find(m => m && m !== c && !m.moita && chamaNomes(c).some(n => cita(m, n)));
  function podeChamar(P, c) {
    if (!chamaNomes(c).length) return 'Não tem Chamado';
    if (!temJogada()) return 'Acabaram as jogadas';
    if (S.chamou === S.turno) return 'Já fez um Chamado neste turno';
    if (!P.monstros.includes(null)) return 'Campo cheio';
    if (!quemChama(P, c)) return `Precisa de ${chamaNomes(c).join(' ou ')} no campo`;
    return '';
  }
  /* Casamento (fusão): os materiais são Personagens para cima no seu campo, um diferente para cada material.
     com: a carta que você tocou entra entre os materiais; os outros são os mais fracos que servem. */
  const serveDe = (m, nomes, F) => m && !m.moita && !m.fusao && m.tipo === 'parente' && (!F || !F.mundo || m.mundo === F.mundo) && nomes.some(n => m.nome.includes(n));
  function materiais(P, F, com) {
    const campo = P.monstros.filter(m => m && !m.moita && !m.fusao).sort((a, b) => (a === com ? -1 : b === com ? 1 : atk(a) - atk(b)));
    const usados = [];
    const ir = i => {
      if (i === F.materiais.length) return !com || usados.includes(com);
      for (const m of campo) if (!usados.includes(m) && serveDe(m, F.materiais[i], F)) { usados.push(m); if (ir(i + 1)) return true; usados.pop(); }
      return false;
    };
    return ir(0) ? [...usados] : null;
  }
  /* Casamento no Cartório (Truque): os noivos podem vir do campo ou da mão. Usa primeiro os do campo
     (os mais fracos) e, se faltar, os da mão. Precisa de pelo menos um no campo ou de um espaço livre. */
  function materiaisComMao(P, F) {
    const fraco = (a, b) => atk(a) - atk(b);
    const campo = P.monstros.filter(m => m && !m.moita && !m.fusao).sort(fraco);
    const mao = P.mao.filter(m => m.tipo === 'parente' && !m.fusao).sort(fraco);
    const todos = [...campo, ...mao], usados = [];
    const ir = i => {
      if (i === F.materiais.length) return true;
      for (const m of todos) if (!usados.includes(m) && serveDe(m, F.materiais[i], F)) { usados.push(m); if (ir(i + 1)) return true; usados.pop(); }
      return false;
    };
    if (!ir(0)) return null;
    if (!usados.some(m => P.monstros.includes(m)) && !P.monstros.includes(null)) return null;
    // o primeiro material é o que está no campo (a fusão entra no lugar dele)
    return usados.sort((a, b) => (P.monstros.includes(b) ? 1 : 0) - (P.monstros.includes(a) ? 1 : 0));
  }
  const melhorCasamento = P => (P.cartorio || []).map(F => ({ F, mats: materiaisComMao(P, F) })).filter(x => x.mats).sort((a, b) => b.F.atk - a.F.atk)[0] || null;
  // as fusões do Cartório que esta carta ajuda a formar (só as que dá para fazer agora, com o que está no campo)
  const casamentos = (P, c) => (P.cartorio || []).filter(F => F.materiais.some(L => serveDe(c, L, F)) && materiais(P, F, c));
  function podeCasar(P, F) {
    if (S.fase !== 'principal') return 'Espere a sua vez';
    if (!temJogada()) return 'Acabaram as jogadas';
    if (!P.cartorio.includes(F)) return 'Já está no campo';
    if (!materiais(P, F)) return F.uniao ? 'Falta gente dessa dupla no campo' : 'Faltam os noivos no campo';
    return '';
  }
  const nomeCurto = m => m.nome.split(/[ ,]/)[0];
  // rodada de chegada: com 3 ou 4 jogadores ninguém ataca na 1ª rodada; no 1x1 (como no Yu-Gi-Oh) só quem começa não ataca
  const semAtaque = () => cfg.chegada && S.volta === 1 && (S.jogadores.length > 2 || S.vez === S.inicio);
  const nTrib = c => (S && S.semTrib === S.turno && c.dono === S.vez ? 0 : c.nivel >= 7 ? 2 : c.nivel >= 5 ? 1 : 0);
  // v130: cada linha guarda também a rodada, o turno e de quem era a vez (histórico agrupado do Modo História)
  const log = m => { S.log.push(m); (S.logMeta = S.logMeta || []).push({ turno: S.turno, volta: S.volta, vez: S.vez }); if (S.log.length > 300) { S.log.shift(); S.logMeta.shift(); } };

  function local(c) {
    const P = J(c.dono);
    if (P.mao.includes(c)) return 'mao';
    if (P.monstros.includes(c)) return 'monstros';
    if (P.fundo.includes(c)) return 'fundo';
    if (S.centro.includes(c)) return 'centro';
    if (P.cemiterio.includes(c)) return 'cemiterio';
    if (P.cartorio && P.cartorio.includes(c)) return 'cartorio';
    if (P.extra && P.extra.includes(c)) return 'extra';
    return null;
  }
  const noCampo = c => !!c && J(c.dono).monstros.includes(c);
  function tirar(c) {
    const P = J(c.dono); let k;
    if ((k = P.mao.indexOf(c)) >= 0) P.mao.splice(k, 1);
    if ((k = P.monstros.indexOf(c)) >= 0) {
      P.monstros[k] = null;
      // o Equipamento cai junto com o Personagem
      for (const X of S.jogadores) for (const L of X.fundo) if (L && L.sub === 'equip' && L.equipado === c.uid) { log(`${L.nome} caiu junto.`); paraCemiterio(L); }
    }
    if ((k = P.fundo.indexOf(c)) >= 0) P.fundo[k] = null;
    if ((k = S.centro.indexOf(c)) >= 0) S.centro.splice(k, 1);
    if ((k = P.cemiterio.indexOf(c)) >= 0) P.cemiterio.splice(k, 1);
    if (P.cartorio && (k = P.cartorio.indexOf(c)) >= 0) P.cartorio.splice(k, 1);
    if (P.extra && (k = P.extra.indexOf(c)) >= 0) P.extra.splice(k, 1);
  }
  // v166: as marcas das cartas novas (cela, bomba, cupido...) somem quando a carta sai do campo
  const limparMarcas = c => { if (S && S.nova) Object.assign(c, { fixo: null, escudo: null, meia: false, esqueceu: false, preso: 0, bomba: null, vinculo: null, quebraFim: 0, isca: 0, diretoAte: 0, duasTurno: 0, defAte: null, escudoUsado: 0, atacouEm: 0, resta: null, troca: null }); return c; };
  function paraCemiterio(c) {
    if (c && c.tipo === 'parente' && noCampo(c)) est(J(c.dono), 'perdidos');
    tirar(c);
    if (c.ficha) return; // a ficha some
    limparMarcas(c);
    if (c.volta) { c.dono = c.volta.dono; c.volta = null; } // v142: emprestado (Lábia, Empréstimo) vai para o Cemitério de quem é
    Object.assign(c, { moita: false, defesa: false, buffAtk: 0, atacou: false, mudou: false, equipado: null, contador: 0, duas: false, troca: null });
    // a fusão não vai para o Cemitério: volta para o Cartório de quem casou (e pode casar de novo)
    if (c.fusao && !S.nova) { c.dono = c.casa; J(c.casa).cartorio.push(c); log(`${c.nome} voltou para o Cartório.`); return; }
    // Modo História (como no Yu-Gi-Oh): Fusão e Sincro destruídas vão para o Cemitério e não voltam ao baralho extra
    if (c.fusao || c.sincro) c.dono = c.casa || c.dono;
    J(c.dono).cemiterio.push(c);
  }
  function coroa() {
    const v = vivos(); if (v.length < 2) return null;
    const max = Math.max(...v.map(x => x.paciencia));
    const top = v.filter(x => x.paciencia === max);
    return top.length === 1 ? top[0] : null;
  }
  function ordemApos(P) {
    const n = S.jogadores.length, out = [];
    for (let k = 1; k < n; k++) { const x = S.jogadores[(P.id + k) % n]; if (!x.fora) out.push(x); }
    return out;
  }

  /* ================= desenho ================= */

  const efsLugar = c => [].concat(c.lugar || []);
  async function comprar(P, n, revela = false, quieto = false) {
    let comprou = 0;
    if (!quieto && S.fase === 'principal') momento('compra', { jogador: P, de: P, n }); // v166
    for (let k = 0; k < n; k++) {
      if (!P.baralho.length) {
        if (cfg.fimBaralho === 'reembaralhar' && P.cemiterio.some(c => !c.fusao && !c.sincro)) {
          if (comprou) { await render(); comprou = 0; }
          // v178: Sincro e Fusão ficam no Cemitério (iam para o baralho e apareciam na mão)
          const fica = P.cemiterio.filter(c => c.fusao || c.sincro), volta = P.cemiterio.filter(c => !c.fusao && !c.sincro);
          P.cemiterio = fica; P.baralho = embaralhar(volta);
          log(`${P.nome} embaralhou o Cemitério e fez um baralho novo.`);
          await render();
        } else {
          if (comprou) await render();
          log(`${P.nome} precisava comprar e não tinha carta.`);
          await eliminar(P);
          return;
        }
      }
      const c = P.baralho.pop();
      if (revela) { if (comprou) { await render(); comprou = 0; } await revelarCompra(c); }
      P.mao.push(c); comprou++;
    }
    if (comprou) await render();
  }

  /* dano na Paciência: número grande, um grito da família conforme o tamanho, o contador descendo
     e, se for em você, a tela pisca vermelha nas bordas */
  // v130: números do duelo para o placar do fim (Modo História)
  function est(P, k, n = 1) { if (!P) return; S.est = S.est || {}; const e = S.est[P.id] = S.est[P.id] || {}; e[k] = (e[k] || 0) + n; }
  // v170: enquanto o efeito de alguém acontece, o dano é dessa pessoa
  // v177: com mais de 2 na mesa, quem fez isso com o P (o golpe, o efeito ou, na falta deles, quem está jogando)
  const culpado = P => { const v = S.jogadores.filter(x => x !== P && !x.fora); return v.length < 2 ? S.jogadores.find(x => x !== P && !x.fora) || S.jogadores.find(x => x !== P) : [...(S.emBatalha ? S.briga || [] : []), S.causador, S.vez].map(i => v.find(x => x.id === i)).find(Boolean) || v[0]; };
  // v177: em que turno começa a próxima vez de alguém. Cada lugar da mesa conta 1 turno, mesmo o de quem já saiu
  const proximaVez = P => { const n = S.jogadores.length; return S.turno + ((P.id - S.vez + n) % n || n); };
  async function causa(P, f, e) { const antes = S.causador; S.causador = P.id; try { return await f(e); } finally { S.causador = antes; } }
  const GRITOS = [[3000, 'Voadora!'], [2000, 'Chinelada!'], [1000, 'Pancada!'], [400, 'Toma!']];
  // como (v166, Modo História): 'batalha', 'custo' (preço que a própria pessoa paga) ou 'lugar' (acontecimento do capítulo)
  async function dano(P, n, como) {
    if (n <= 0 || P.fora) return;
    const antes = P.paciencia;
    if (como !== 'custo' && como !== 'lugar') momento('dano', { jogador: P, de: culpado(P), n, batalha: como === 'batalha' });
    if (tela.segurarPac) tela.segurarPac(P, antes);
    P.paciencia -= n;
    if (!S.maiorDano || n > S.maiorDano.n) S.maiorDano = { n, id: P.id, nome: P.nome };
    est(P, 'sofrido', n);
    if (S.jogadores.length > 2 || (S.nova && !S.historia)) { // v170: fora da história, guarda de quem veio o golpe (para o fim do duelo)
      const q = como === 'custo' || como === 'lugar' ? null : como === 'batalha' ? (S.briga || []).find(id => id !== P.id) : S.causador;
      P.tirou = q != null && q !== P.id ? q : null;
      if (P.tirou != null) { const o = J(q); if (S.jogadores.length > 2) est(o, 'causado', n); if (!o.golpeMax || n > o.golpeMax.n) o.golpeMax = { n, em: P.id }; }
    }
    if (P.duelista && !P.duelista.usada) carregarDuelista(P, n);
    if (S.jogadores.length === 2) { const o = S.jogadores.find(x => x !== P); est(o, 'causado', n); if (!o.maiorGolpe || n > o.maiorGolpe) o.maiorGolpe = n; }
    log(`${P.nome} perdeu ${n} de Paciência.`);
    const el = elJog(P), g = GRITOS.find(([m]) => n >= m);
    numero(el, '−' + n, 'dano', n >= 2000);
    som.golpe(n >= 1000);
    if (g) golpe(el, g[1], n >= 2000 ? 'forte' : 'dano');
    tremer(el, n >= 1000);
    // computador: quem levou o golpe faz careta; quem bateu comemora (só golpes fortes)
    if (tela.reacao && n >= 1000) { tela.reacao(P, 'dor'); const b = J(S.vez); if (n >= 2000 && b && b !== P) setTimeout(() => tela.reacao(b, 'vitoria'), 2700); }
    if (tela.cenaPaciencia) tela.cenaPaciencia(P, antes);
    if (P.id === EU) fx('ferida', [{ opacity: 0 }, { opacity: n >= 2000 ? 1 : .7, offset: .15 }, { opacity: 0 }], { duration: 700 });
    await render();
    contar(P, antes);
    if (P.paciencia <= 0) await eliminar(P);
  }
  async function curar(P, n) {
    const antes = P.paciencia;
    if (S.fase === 'principal') momento('cura', { jogador: P, de: P, n }); // v166
    if (tela.segurarPac) tela.segurarPac(P, antes);
    P.paciencia += n;
    log(`${P.nome} recuperou ${n} de Paciência.`);
    const el = elJog(P);
    numero(el, '+' + n, 'cura');
    som.cura();
    // faíscas verdes sobem da barra de quem se recuperou
    if (el) {
      const r = (el.querySelector('[data-pac]') || el).getBoundingClientRect();
      for (let k = 0; k < 12; k++) {
        const x = r.left + r.width * Math.random(), y = r.top + r.height * Math.random(), s = .6 + Math.random() * .8;
        fx('bolha-cura', [{ transform: `translate(${x}px,${y}px) scale(${s})`, opacity: 0 }, { transform: `translate(${x}px,${y - 10}px) scale(${s})`, opacity: 1, offset: .2 }, { transform: `translate(${x + (Math.random() - .5) * 20}px,${y - 50 - Math.random() * 30}px) scale(.3)`, opacity: 0 }],
          { duration: 800 + Math.random() * 400, delay: k * 35, easing: 'ease-out', fill: 'backwards' });
      }
    }
    await render();
    contar(P, antes);
  }

  async function eliminar(P) {
    if (P.fora) return;
    P.fora = true; P.paciencia = Math.max(0, P.paciencia);
    if (P.id !== EU) som.fora();
    (S.saidas = S.saidas || []).push({ id: P.id, volta: S.volta, por: P.paciencia <= 0 && P.tirou != null ? P.tirou : null });
    // quem sai: as cartas do campo apagam e se desfazem, e o lugar da pessoa fica cinza com um "Saiu!" carimbado
    await espera(900); // deixa o número do dano terminar antes do carimbo
    const area = elJog(P), els = [...P.monstros, ...P.fundo].filter(Boolean).map(elDe).filter(Boolean);
    if (S.nova && S.jogadores.length > 2 && vivos().length > 1 && tela.saiuFx) tela.saiuFx(P); // v169
    if (S.nova && tela.quebraFinal) { await tela.quebraFinal(P); els.length = 0; if (!S.historia && area) golpe(area, 'Saiu!', 'forte'); } // Modo História: o campo e a mão se quebram um a um
    else if (area) { golpe(area, 'Saiu!', 'forte'); area.animate([{ filter: 'none' }, { filter: 'grayscale(1) brightness(.7)' }], { duration: 700, fill: 'forwards' }); }
    await Promise.all(els.map((el, i) => espera(i * 70).then(() => acabou(el.animate([{ filter: 'none', opacity: 1 }, { filter: 'grayscale(1) brightness(.55)', opacity: 1, offset: .4 }, { filter: 'grayscale(1) brightness(.3) blur(2px)', transform: 'translateY(10px) scale(.9)', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'forwards' })))));
    for (const c of [...P.monstros, ...P.fundo, ...P.mao]) if (c) paraCemiterio(c);
    log(S.historia ? `${P.nome} ficou sem Paciência.` : `${P.nome} perdeu a paciência e saiu do jogo!`);
    await render();
    const assiste = P.id === EU && cfg.palpiteiro && vivos().length >= 2;
    // no Modo História o fim já conta tudo: o campo se quebra, a cena dos dois e VITÓRIA ou DERROTA
    if (!(S.nova && tela.quebraFinal)) await faixa(P.id === EU ? 'Você perdeu a paciência!' : `${P.nome} perdeu a paciência!`, assiste ? 'Agora você é Palpiteiro: a cada rodada, tira 200 de alguém' : cfg.palpiteiro && vivos().length >= 2 ? 'Saiu do jogo e virou Palpiteiro' : 'Saiu do jogo');
    if (vivos().length <= 1) throw new FimDeJogo();
    // contra os robôs, quem sai escolhe: assistir os outros até o fim ou ver o placar agora
    // (no duelo online, quem sai sempre continua assistindo, para o celular não perder o passo dos outros)
    if (P.id === EU && !assiste && !REDE.on) {
      if (!(AUTO || await querAssistir())) throw new FimDeJogo();
      S.assistindo = true;
      log('Você saiu, mas ficou assistindo.');
      await render();
    }
  }

  // Os Grandes Amores: enquanto estão no campo, os Personagens Amor do dono não são destruídos em batalha
  function protegidoBatalha(c) {
    const P = J(c.dono);
    const F = P.monstros.find(m => m && m !== c && !m.moita && habs(m).some(h => h.fx === 'protegeAttr' && h.attr === c.attr));
    if (!F || c.moita) return false;
    flutuar(elDe(c), 'Protegido!', 'cura');
    log(`${c.nome} não foi destruído: ${F.nome} protegem.`);
    return true;
  }
  const destruirBatalha = (...cs) => destruir(...cs.filter(c => !protegidoBatalha(c)));
  async function destruir(...cs) {
    cs = cs.filter(noCampo);
    // v142 (Modo História): "Ninguém Mexe com a Minha Família" protege os Personagens do dono neste turno
    cs = cs.filter(c => { if (J(c.dono).blindado !== S.turno) return true; flutuar(elDe(c), 'Protegido!', 'cura'); log(`${c.nome} não foi para o Cemitério: ninguém mexe com a família.`); return false; });
    if (S.nova) cs = await segurar(cs); // v166: armadura, capa
    await Promise.all(cs.map(c => {
      const el = elDe(c);
      if (!el) return null;
      tremer(el, true);
      const jaFoi = estilhacar(el, c) === 'nada'; // v161 (Modo História): a cena da magia já levou a carta
      if (jaFoi) return null;
      som.quebra();
      // a carta clareia e some de baixo para cima, desfocando (o pó sai dela)
      return acabou(el.animate([{ filter: 'none', transform: 'none', opacity: 1, clipPath: 'inset(0 0 0 0)' },
        { filter: 'brightness(1.8) saturate(.6)', transform: 'scale(1.04)', opacity: 1, clipPath: 'inset(0 0 0 0)', offset: .25 },
        { filter: 'brightness(1.6) saturate(.3) blur(1.5px)', transform: 'scale(1.02) translateY(-4px)', opacity: .4, clipPath: 'inset(0 0 100% 0)' }], { duration: 560, easing: 'ease-in', fill: 'forwards' }));
    }));
    const juntos = S.nova ? cs.map(c => c.vinculo && S.todas.get(c.vinculo)).filter(o => o && noCampo(o) && !cs.includes(o)) : []; // v166: a flecha da cupido
    if (S.nova) for (const X of S.jogadores) { const L = cs.filter(c => c.dono === X.id && !c.ficha); if (L.length) momento('destruido', { jogador: X, de: culpado(X), carta: [...L].sort((a, b) => b.atk - a.atk)[0], cartas: L, batalha: !!S.emBatalha }); }
    for (const c of cs) { log(c.ficha ? `${c.nome} saiu do campo.` : `${c.nome} foi para o Cemitério.`); paraCemiterio(c); }
    if (cs.length) await render();
    for (const c of cs) if (!c.ficha) await usarHab(c, 'sair');
    if (S.sinal) for (const X of S.jogadores) await acenderSinal(X, cs.filter(c => c.dono === X.id && !c.ficha).length);
    if (juntos.length) { log(`A flecha da cupido: ${juntos.map(c => c.nome).join(' e ')} foi junto.`); await espera(300); await destruir(...juntos); }
  }
  // v166: quem não cai: a armadura (a 1ª vez em cada turno) e a capa (o Equipamento vai no lugar)
  async function segurar(cs) {
    const fica = [];
    for (const c of cs) {
      const capa = J(c.dono).fundo.find(L => L && L.sub === 'equip' && L.equipado === c.uid && L.equip && L.equip.protege);
      if (!c.moita && habs(c).some(h => h.quando === 'sempre' && h.fx === 'escudoTurno') && c.escudoUsado !== S.turno) { c.escudoUsado = S.turno; log(`${c.nome} aguentou: a armadura segura a primeira vez em cada turno.`); flutuar(elDe(c), 'A armadura segurou!', 'cura'); if (tela.seguraFx) await tela.seguraFx(c, 'armadura'); }
      else if (capa) { log(`${capa.nome} foi para o Cemitério no lugar de ${c.nome}.`); flutuar(elDe(c), 'A capa foi no lugar!', 'cura'); if (tela.seguraFx) await tela.seguraFx(c, 'capa', capa); paraCemiterio(capa); await render(); }
      else fica.push(c);
    }
    return fica;
  }
  /* v166 · momentos (Modo História): o que acabou de acontecer e pode acordar uma Indireta (perdeu Paciência, um Personagem caiu,
     o outro lado se curou, comprou por efeito, alguém entrou por Invocação Especial). Ficam guardados e só são perguntados
     quando a jogada termina, para não abrir uma corrente no meio de outra. */
  function momento(tipo, d) {
    if (!S || !S.nova || S.fim || S.fase === 'compra') return;
    const L = S.momentos = S.momentos || [], v = tipo !== 'invocacao' && L.find(m => m.tipo === tipo && m.jogador === d.jogador && m.de === d.de);
    if (!v) { L.push({ tipo, ...d }); return; }
    if (d.n) v.n += d.n;
    if (d.batalha) v.batalha = true;
    if (d.carta) { v.cartas = (v.cartas || []).concat(d.cartas || []); if (d.carta.atk > v.carta.atk) v.carta = d.carta; }
  }
  async function soltarMomentos() {
    if (!S.nova || S.soltando) return;
    S.soltando = true;
    try {
      for (let k = 0; S.momentos && S.momentos.length && k < 12 && !S.fim; k++) {
        const ev = S.momentos.shift();
        if ((ev.jogador && ev.jogador.fora) || (ev.de && ev.de.fora) || (ev.tipo === 'invocacao' && !noCampo(ev.carta))) continue;
        const r = await perguntar(ev); if (r) await corrente(r);
      }
    } finally { S.soltando = false; S.momentos = []; }
  }

  // v166: "Traz Mais Um!" deixa invocar mais uma vez no turno
  const limInvocar = () => cfg.invocacoes + (S && S.invExtra && S.invExtra.turno === S.turno ? S.invExtra.n : 0);
  function podeInvocar(P, c) {
    if (cfg.invocacoes && S.invocacoes >= limInvocar()) return cfg.invocacoes === 1 ? 'Já invocou neste turno' : 'Acabaram as invocações';
    if (!temJogada()) return 'Acabaram as jogadas';
    const t = nTrib(c), meus = P.monstros.filter(Boolean).length;
    if (meus < t) return `Precisa sacrificar ${t} Personagem${t > 1 ? 's' : ''}`;
    if (!t && meus >= P.monstros.length) return 'Campo cheio';
    return '';
  }
  function podeBaixar(P) {
    if (!temJogada()) return 'Acabaram as jogadas';
    if (!P.fundo.includes(null)) return 'Sem espaço atrás';
    return '';
  }
  function alvosPossiveis(P, tipo, c) {
    // efeito só mira Personagem virado para cima: o virado ninguém sabe quem é (pedido do Carlos, 19/12/2026)
    if (tipo === 'parenteAdv') return adversarios(P).flatMap(x => x.monstros.filter(m => m && !m.moita && !(c && c.fx === 'destruir' && c.nivelMax && (m.nivel || 4) > c.nivelMax)));
    if (tipo === 'parenteAdv4') return adversarios(P).flatMap(x => x.monstros.filter(m => m && !m.moita && (m.nivel || 4) <= 4));
    if (tipo === 'parenteMeu') return P.monstros.filter(m => m && !m.moita);
    if (tipo === 'parenteQualquer') return S.jogadores.filter(x => !x.fora).flatMap(x => x.monstros.filter(m => m && !m.moita));
    if (tipo === 'jogadorAdv') return adversarios(P);
    return [];
  }
  const temAlvo = (P, c) => !c.alvo || alvosPossiveis(P, c.alvo, c).length > 0;
  // v166 (Modo História): por que esta carta ou este efeito não dá para usar agora ('' = dá)
  const CONDICAO = { hiperespaco: P => P.combustivel ? '' : 'Sem Combustível' }; // v181: não deixa gastar a carta à toa com o tanque vazio
  const falta = (P, c, ev) => S.nova && CONDICAO[c.fx] ? CONDICAO[c.fx](P, c, ev) || '' : '';
  function podeAtivarDaMao(P, c) {
    if (c.tipo === 'indireta') return 'Indireta só se usa respondendo';
    if (!temJogada()) return 'Acabaram as jogadas';
    if (c.sub === 'lugar' && !P.fundo.includes(null) && (S.nova || !P.fundo.some(x => x && x.sub === 'lugar' && !x.moita))) return 'Sem espaço atrás';
    if (c.sub === 'equip' && !P.fundo.includes(null)) return 'Sem espaço atrás';
    if (P.calado === S.turno) return 'Silêncio: neste turno você não usa Truques';
    if (c.sub === 'continua' && !P.fundo.includes(null)) return 'Sem espaço atrás';
    if (falta(P, c)) return falta(P, c);
    if (c.fx === 'cartorio' && !melhorCasamento(P)) return 'Faltam os noivos';
    if (!temAlvo(P, c)) return 'Não tem alvo';
    return '';
  }
  function podeMudar(c) {
    if (c.preso >= S.turno) return 'Está preso';
    if (c.turnoEntrou === S.turno) return 'Entrou neste turno';
    if (c.mudou) return 'Já mudou neste turno';
    if (c.atacou || c.duas) return 'Já atacou';
    return '';
  }
  // "Já apanhei hoje": com 3 ou mais, quem apanhou de 2 pessoas diferentes fica protegido até a vez dele.
  // Quem está sem nenhum Personagem no campo ("sem ninguém em casa") já fica protegido depois de apanhar de 1.
  const semNinguem = x => !x.monstros.some(Boolean);
  const apanhou = x => cfg.apanhei && vivos().length > 2 && (x.atacadoPor.size >= 2 || (x.atacadoPor.size >= 1 && semNinguem(x)));
  const protegido = (x, P) => apanhou(x) && !x.atacadoPor.has(P.id);
  // v166 (Modo História): quem ataca direto mesmo com gente na frente (tira metade), e quem é a isca do turno
  const passaDireto = c => !!S.nova && !!c && !c.moita && (c.diretoAte === S.turno || habs(c).some(h => h.quando === 'sempre' && h.fx === 'atacaDireto'));
  const iscaDe = X => S.nova ? X.monstros.find(m => m && !m.moita && (m.isca >= S.turno || habs(m).some(h => h.quando === 'sempre' && h.fx === 'provoca'))) : null;
  function alvosDeAtaque(P, a) {
    const uids = new Set(), jogs = new Set();
    for (const x of adversarios(P)) {
      if (protegido(x, P)) continue;
      const ms = x.monstros.filter(Boolean), isca = iscaDe(x);
      if (isca) { uids.add(isca.uid); continue; }
      if (ms.length) ms.forEach(m => uids.add(m.uid)); else jogs.add(x.id);
      if (ms.length && passaDireto(a)) jogs.add(x.id);
    }
    return { uids, jogs };
  }
  // v166: as cartas contínuas do outro lado que mexem no ataque ("Teto Baixo", "A Catraca da Ponte")
  const contrarias = (P, k) => S.nova ? adversarios(P).flatMap(x => x.fundo.filter(L => L && !L.moita && L.sub === 'continua' && L[k])) : [];
  const tetoDe = (P, c) => contrarias(P, 'altura').find(L => (c.nivel || 4) >= L.altura);
  function podeAtacar(P, c) {
    if (S.fase !== 'principal') return 'Espere a sua vez';
    if (c.preso >= S.turno) return 'Está preso';
    if (tetoDe(P, c)) return `Não passa: ${tetoDe(P, c).nome}`;
    if (semAtaque()) return 'Rodada de chegada';
    if (travaBatalha(P)) return travaBatalha(P);
    if (P.id === EU && !S.batalha) return 'Toque em Atacar primeiro';
    if (c.defesa) return 'Está em defesa';
    if (c.atacou) return 'Já atacou';
    // (29/12/2026) a Fusão ataca no turno em que entra, como a Sincro e como no Yu-Gi-Oh
    if (presoNaRede(c)) return 'Não sai da rede';
    const a = alvosDeAtaque(P, c);
    if (!a.uids.size && !a.jogs.size) return adversarios(P).some(x => protegido(x, P)) ? 'Todo mundo já apanhou hoje' : 'Ninguém para atacar';
    return '';
  }
  function podeAtivarNoCampo(P, c) {
    if (!c.moita) return 'Já está ativa';
    if (c.fx === 'cartorio' && !melhorCasamento(P)) return 'Faltam os noivos';
    const rapida = c.tipo === 'truque';
    if (rapida && P.calado === S.turno) return 'Silêncio: neste turno você não usa Truques';
    if (falta(P, c)) return falta(P, c);
    if (c.tipo === 'truque' && c.sub === 'normal') return temAlvo(P, c) ? '' : 'Não tem alvo';
    // no Modo História só a Indireta (armadilha) espera o próximo turno; o Truque baixado já pode ser usado
    if (c.baixadaTurno >= S.turno && (S.nova ? c.tipo === 'indireta' : c.sub !== 'lugar' && c.sub !== 'equip')) return 'Só a partir do próximo turno';
    if (!rapida && c.gatilho !== 'livre') return 'Só ' + GATILHO[c.gatilho];
    return temAlvo(P, c) ? '' : 'Não tem alvo';
  }
  function podeJogarDaMao(c) {
    if (S.fase !== 'principal') return false;
    if (c.tipo === 'parente') return !podeInvocar(eu(), c) || !podeChamar(eu(), c);
    if (c.tipo === 'indireta') return !podeBaixar(eu());
    return !podeAtivarDaMao(eu(), c) || (c.sub !== 'lugar' && c.sub !== 'equip' && !podeBaixar(eu()));
  }

  /* ---------- Truque e Indireta: um selo de luz na carta ao ativar, um raio até o alvo e, no fim, a carta se desfaz ---------- */
  async function invocar(P, c, moita, tribs = [], especial = false) {
    // o Personagem forte entra na casa de quem foi sacrificado (mais impacto: ele toma o lugar)
    const kTrib = tribs.length ? P.monstros.indexOf(tribs[0]) : -1;
    if (tribs.length) {
      await sacrificioFx(tribs);
      for (const t of tribs) paraCemiterio(t);
      log(`${P.nome} sacrificou ${tribs.map(t => t.nome).join(' e ')}.`);
      await render();
    }
    let k = espaco(P, P.monstros);
    if (kTrib >= 0 && P.monstros[kTrib] === null) k = kTrib;
    if (k < 0) return;
    if (S.semTrib === S.turno && (c.nivel || 0) >= 5) { S.semTrib = -1; log(`${c.nome} entrou sem sacrifício.`); }
    if (S.nova && !moita) await chefeFx(c, P);
    tirar(c);
    Object.assign(c, { moita, defesa: moita, turnoEntrou: S.turno, mudou: false, atacou: false });
    P.monstros[k] = c;
    if (especial) S.chamou = S.turno; else S.invocacoes++;
    S.jogadas++; est(P, 'invocou'); if ((c.nivel || 0) >= 7) est(P, 'setes');
    const quem = especial && quemChama(P, c);
    log(moita ? `${P.nome} baixou um Personagem virado.` : especial ? `Chamado: ${quem ? quem.nome : P.nome} chamou ${c.nome} (Invocação Especial, ATQ ${atk(c)}).` : `${P.nome} invocou ${c.nome} (ATQ ${atk(c)}).`);
    const animando = render();
    await pouso(c); if (!moita && tela.invocouFx) tela.invocouFx(P, c); // brilho, "Chegou com tudo!" e efeito de entrada saem no mesmo instante do "tum", não depois da animação inteira
    if (especial && P.id !== EU) await destaque(c, P, `Chamado por ${quem ? quem.nome : P.nome}`, 'fez uma Invocação Especial');
    if (especial) await chamadoFx(quem, c);
    else if (!moita && !S.nova) seloFx(c); // acende ao pousar, junto com o efeito de entrada (sem esperar o brilho acabar)
    if (!moita && (c.especial || atk(c) >= 3000)) await entradaEpica(c);
    // v149, Modo História: como no Master Duel, primeiro o emblema da posição aparece na carta e só depois vem o efeito
    // (Personagem sem efeito ao entrar não acende: no MD só aparece o emblema)
    if (!moita && !especial && S.nova && habs(c).some(h => h.quando === 'entrar')) { await espera(520); seloFx(c); }
    if (!moita) await usarHab(c, 'entrar');
    await animando;
    if (!moita && noCampo(c)) {
      const ev = { tipo: 'invocacao', de: P, carta: c, especial };
      const r = await perguntar(ev);
      if (r) await corrente(r);
    }
  }

  /* Casamento: os noivos se levantam e voam um para o outro, clarão dourado, e a fusão cai com peso no lugar do primeiro */
  async function casar(P, F, mats, cartorio = false) {
    const ok = m => J(m.dono) === P && !m.moita && (noCampo(m) || (cartorio && P.mao.includes(m)));
    if (!P.cartorio.includes(F) || !mats || mats.length !== F.materiais.length || mats.some(m => !ok(m))) return;
    const k = P.monstros.includes(mats[0]) ? P.monstros.indexOf(mats[0]) : P.monstros.indexOf(null);
    if (k < 0) return;
    log(`${F.uniao ? 'Juntaram' : 'Casamento'}! ${mats.map(m => m.nome).join(' + ')} viraram ${F.nome}.`);
    await casarFx(mats);
    for (const m of mats) paraCemiterio(m);
    tirar(F);
    Object.assign(F, { dono: P.id, moita: false, defesa: false, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false, duas: false });
    P.monstros[k] = F;
    if (!cartorio) S.jogadas++; // pelo Truque, a jogada já foi gasta com ele
    const animando = render();
    await pouso(F);
    const el = elDe(F);
    if (el) golpe(el, F.uniao ? 'Juntaram!' : 'Casamento!', 'chamado');
    if (P.id !== EU) await destaque(F, P, mats.map(nomeCurto).join(' + '), F.uniao ? 'juntou a dupla' : 'fez um Casamento');
    await seloFx(F);
    await entradaEpica(F);
    await usarHab(F, 'entrar');
    await animando;
    if (noCampo(F) && !cartorio) {
      const r = await perguntar({ tipo: 'invocacao', de: P, carta: F });
      if (r) await corrente(r);
    }
  }

  /* Sincro (Modo História): dois Personagens para cima no seu campo com as MESMAS estrelas vão para o Cemitério
     e entra do baralho extra a Sincro dessas mesmas estrelas (v137: não soma; 4+4 = Sincro de 4). Não gasta a Invocação Normal.
     com: a carta que você tocou entra entre os materiais; a outra é a mais fraca que serve. */
  const serveSincro = m => m && !m.moita && !m.fusao && !m.sincro && !m.ficha && m.tipo === 'parente';
  // v170: quem está na carta. O Pedro também é o Epifany, e o Carlos também é o Gênio da Franja: vale o nome ou o papel da pessoa
  const PAPEL_DE = { Carlos: 'O Dono da Casa', Virna: 'Grande Amor', Pedro: 'O Hóspede', Milena: 'Prima' };
  const temPessoa = (c, nome) => c.nome.includes(nome) || (!!PAPEL_DE[nome] && c.papel === PAPEL_DE[nome]);
  const serveJunto = m => m && !m.moita && !m.ficha && m.tipo === 'parente';
  // Sincro dos quatro: as cartas juntas têm de trazer todo mundo que ela pede, e nenhuma pode estar sobrando (uma dupla vale por dois)
  const cobre = (F, L) => F.pede.every(n => L.some(m => temPessoa(m, n))) && L.every(m => F.pede.some(n => temPessoa(m, n) && !L.some(o => o !== m && temPessoa(o, n))));
  function materiaisSincro(P, F, com) {
    if (F.juntos) {
      const L = P.monstros.filter(m => serveJunto(m) && F.pede.some(n => temPessoa(m, n)));
      let melhor = null, peso = Infinity;
      for (let k = 1; k < 1 << L.length; k++) {
        const M = L.filter((_, i) => k >> i & 1);
        if (M.length < 2 || (com && !M.includes(com)) || !cobre(F, M)) continue;
        const p = M.reduce((t, m) => t + atk(m), 0);
        if (p < peso) { peso = p; melhor = M; }
      }
      return melhor && com ? [com, ...melhor.filter(m => m !== com)] : melhor;
    }
    const n = F.nivel;
    const campo = P.monstros.filter(m => serveSincro(m) && (m.nivel || 4) === n).sort((a, b) => (a === com ? -1 : b === com ? 1 : atk(a) - atk(b)));
    if (com && campo[0] !== com) return null;
    if (F.pede) { // v169: Sincro de dupla (amigos, primas): um material de cada nome
      for (const a of campo) for (const b of campo) if (a !== b && servePar(F, a, b) && (!com || a === com)) return [a, b];
      return null;
    }
    return campo.length >= 2 ? campo.slice(0, 2) : null;
  }
  const servePar = (F, a, b) => !F.pede || (temPessoa(a, F.pede[0]) && temPessoa(b, F.pede[1])) || (temPessoa(a, F.pede[1]) && temPessoa(b, F.pede[0]));
  const materiaisValem = (P, F, mats) => Array.isArray(mats) && new Set(mats).size === mats.length && mats.every(m => m && J(m.dono) === P && noCampo(m)) && (F.juntos
    ? mats.length >= 2 && mats.every(serveJunto) && cobre(F, mats)
    : mats.length === 2 && mats.every(m => serveSincro(m) && (m.nivel || 4) === F.nivel) && servePar(F, mats[0], mats[1]));
  const umaDeCada = L => L.filter((F, i) => L.findIndex(x => x.id === F.id) === i); // cópias iguais aparecem uma vez no menu
  const sincronias = (P, c) => umaDeCada((P.extra || []).filter(F => materiaisSincro(P, F, c)));
  function podeSincro(P, F) {
    if (S.fase !== 'principal' || S.vez !== P.id) return 'Espere a sua vez';
    if (S.batalha) return 'Só fora da batalha';
    if (!(P.extra || []).includes(F)) return 'Já está no campo';
    if (!materiaisSincro(P, F)) return F.juntos ? `Precisa de ${F.pede.slice(0, -1).join(', ')} e ${F.pede[F.pede.length - 1]} no campo, de qualquer estrela` : F.pede ? `Precisa de ${F.pede.join(' e ')} de ${F.nivel} estrelas no campo` : `Precisa de 2 Personagens de ${F.nivel} estrelas no campo`;
    return '';
  }
  /* v171: o que dá para fazer agora com o baralho extra, e com quem. Cada combinação é uma lista de Personagens do campo;
     quando há mais de uma, é a pessoa quem escolhe (a janela do baralho extra, no jogo.js). */
  function combosExtra(P, F) {
    const campo = P.monstros.filter(m => m && !m.moita), sai = [], vistas = new Set();
    const guarda = L => { const k = L.map(m => m.uid).sort().join(); if (!vistas.has(k)) { vistas.add(k); sai.push(L); } };
    if (F.sincro) { for (let k = 3; k < 1 << campo.length; k++) { const M = campo.filter((_, i) => k >> i & 1); if (materiaisValem(P, F, M)) guarda(M); } return sai; }
    const ir = (i, L) => { if (i === F.materiais.length) return guarda(L); for (const m of campo) if (!L.includes(m) && serveDe(m, F.materiais[i], F)) ir(i + 1, [...L, m]); };
    ir(0, []); return sai;
  }
  const podeExtra = (P, F) => F.sincro ? podeSincro(P, F) : S.batalha ? 'Só fora da batalha' : podeCasar(P, F);
  const extraPronto = P => S.vez !== P.id || S.fase !== 'principal' || S.batalha ? [] : umaDeCada([...(P.extra || []), ...(P.cartorio || [])]).filter(F => !podeExtra(P, F));
  async function sincronizar(P, F, mats) {
    if (!(P.extra || []).includes(F) || !materiaisValem(P, F, mats)) return;
    const k = P.monstros.indexOf(mats[0]);
    est(P, 'sincros');
    log(`Sincro! ${mats.map(m => m.nome).join(' + ')}${F.juntos ? '' : ` (${F.nivel} + ${F.nivel} estrelas)`} viraram ${F.nome}.`);
    await sincroFx(mats, F);
    for (const m of mats) paraCemiterio(m);
    tirar(F);
    Object.assign(F, { dono: P.id, moita: false, defesa: false, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false, duas: false });
    P.monstros[k] = F;
    const animando = render();
    await pouso(F);
    const el = elDe(F);
    if (el) golpe(el, 'Sincro!', 'chamado');
    if (P.id !== EU) await destaque(F, P, mats.map(nomeCurto).join(' + '), 'fez uma Sincro');
    await entradaEpica(F);
    await animando; // v160: o efeito ao entrar começa depois do pouso (e não por cima dele)
    await usarHab(F, 'entrar');
    if (noCampo(F)) {
      const r = await perguntar({ tipo: 'invocacao', de: P, carta: F, especial: true });
      if (r) await corrente(r);
    }
  }

  // o espaço onde a pessoa soltou a carta (vem no comando; se não estiver livre, o primeiro livre)
  function espaco(P, L) {
    const k = S.slotPref;
    S.slotPref = null;
    if (k != null && L[k] === null) return k;
    // v162: com a chuva de meteoros marcada, quem não escolhe a casa cai numa casa segura (se houver)
    const M = L === P.monstros ? marcadas(P) : [], salva = M.length ? L.findIndex((x, i) => x === null && !M.includes(i)) : -1;
    return salva >= 0 ? salva : L.indexOf(null);
  }
  async function baixar(P, c) {
    const k = espaco(P, P.fundo);
    if (k < 0) return;
    tirar(c);
    Object.assign(c, { moita: true, defesa: false, baixadaTurno: S.turno });
    P.fundo[k] = c;
    S.jogadas++;
    log(`${P.nome} baixou uma carta virada.`);
    const animando = render();
    await pouso(c);
    await baixadaFx(c);
    await animando;
  }

  async function ativarDaMao(P, c, alvo) {
    tirar(c);
    // todo Truque ativado da mão vai para uma casa livre da sua fileira de Truques e se resolve ali
    // (só vai para o meio se a fileira estiver cheia)
    let k = espaco(P, P.fundo);
    // fundo cheio e já tem um Lugar: o novo toma o lugar do velho, direto na casa
    if (k < 0 && c.sub === 'lugar' && !S.nova) {
      const v = P.fundo.findIndex(x => x && x.sub === 'lugar' && !x.moita);
      if (v >= 0) { const velho = P.fundo[v]; log(`${P.nome} saiu de ${velho.nome}.`); paraCemiterio(velho); k = v; }
    }
    if (k >= 0) { c.moita = false; P.fundo[k] = c; } else S.centro.push(c);
    S.jogadas++;
    render();
    await pouso(c); // o som da magia e o selo saem quando a carta assenta na casa
    await corrente({ carta: c, jogador: P, alvo, acabouDeChegar: true });
  }

  async function mudarPosicao(P, c) {
    if (podeMudar(c)) return; // regra: quem entrou, já mudou ou já atacou neste turno não troca de posição (só efeito de carta)
    const virou = c.moita;
    if (c.moita) { c.moita = false; c.defesa = false; som.virar(); log(`${P.nome} virou ${c.nome} para cima.`); }
    else { som.posicao(); c.defesa = !c.defesa; log(`${P.nome} pôs ${c.nome} em ${c.defesa ? 'defesa' : 'ataque'}.`); }
    c.mudou = true;
    await render();
    if (virou && S.nova) await usarHab(c, 'virar');
  }

  /* ---------- ataque ---------- */

  const temHab = (c, fx) => habs(c).some(h => h.fx === fx);
  async function atacar(P, a, alvoJ, alvoC) {
    // ataque duplo (fusão de Gala): o primeiro ataque num adversário com 2 ou mais Personagens deixa atacar de novo
    if (temHab(a, 'ataqueDuplo') && !a.duas && alvoJ.monstros.filter(Boolean).length >= 2) { a.duas = true; log(`${a.nome} pode atacar mais uma vez neste turno.`); }
    else if (S.nova && !a.duas && (a.duasTurno === S.turno || temHab(a, 'duasVezes'))) { a.duas = true; log(`${a.nome} ainda pode atacar mais uma vez neste turno.`); } // v166
    else a.atacou = true;
    const antes = apanhou(alvoJ);
    // a primeira investida do turno anuncia a Batalha (na sua vez, ela já apareceu quando você tocou em Atacar)
    if (S.faixaBatalha !== S.turno) { S.faixaBatalha = S.turno; if (!(await faixaFase('batalha', P))) await faixa('Fase de batalha', '', corDaVez(P), { pequena: true }); }
    alvoJ.atacadoPor.add(P.id); est(P, 'ataques');
    S.ui.mira = { a: a.uid, alvo: alvoC ? alvoC.uid : null };
    if (!antes && apanhou(alvoJ) && vivos().length > 2) {
      log(`${alvoJ.nome} já apanhou ${alvoJ.atacadoPor.size >= 2 ? 'de 2' : 'sem ninguém em casa'} hoje: ninguém mais ataca ${alvoJ.id === EU ? 'você até a sua vez' : alvoJ.nome + ' até a vez de ' + alvoJ.nome}.`);
      flutuar(elJog(alvoJ), 'Já apanhei hoje!', 'info');
    }
    log(`${P.nome} atacou ${alvoC ? (alvoC.moita ? `um Personagem virado de ${alvoJ.nome}` : `${alvoC.nome} de ${alvoJ.nome}`) : alvoJ.nome + ' direto'} com ${a.nome}.`);
    await render();
    const bat = { tipo: 'ataque', de: P, atacante: a, alvoJogador: alvoJ, alvo: alvoC, anulado: false };
    if (S.nova) {
      a.atacouEm = S.turno;
      for (const L of contrarias(P, 'taxa')) { log(`${L.nome}: ${P.nome} pagou ${L.taxa} para atacar.`); if (tela.taxaFx) await tela.taxaFx(L, a); await dano(P, L.taxa); if (P.fora || S.fim) { S.ui.mira = null; return; } }
      if (temHab(a, 'semResposta') && elegiveis(alvoJ, bat).length) { bat.semResposta = true; log(`${a.nome} cortou o barato: ninguém responde a este ataque.`); flutuar(elDe(a), 'Sem resposta!', 'info'); }
    }
    const r = await perguntar(bat);
    if (r) await corrente(r);
    S.ui.mira = null;
    if (S.nova) { alvoC = bat.alvo; alvoJ = bat.alvoJogador; } // v166: a resposta pode ter trocado o alvo
    if (bat.anulado || !noCampo(a) || alvoJ.fora) {
      if (bat.anulado) { log('O ataque foi anulado.'); flutuar(elDe(a) || elJog(P), 'Anulado!', 'info'); }
      await render();
      return;
    }
    if (alvoC && !noCampo(alvoC)) { log('O alvo saiu do campo; o ataque parou.'); await render(); return; }
    await render();
    if (S.nova && alvoC && alvoC.escudo && !alvoC.moita) { await baterNoEscudo(P, a, alvoC); return; } // v171
    if (S.nova) { await golpearHist(P, a, alvoJ, alvoC, bat); return; } // v166: a batalha da história tem regras a mais
    if (!alvoC) await letreiro('Ataque direto', 'passa');
    await animarAtaque(a, alvoC ? elDe(alvoC) : elJog(alvoJ));
    if (!alvoC) { est(P, 'diretos'); await dano(alvoJ, atk(a)); await largarControle(alvoJ, P); return; }
    if (alvoC.moita) { alvoC.moita = false; som.virar(); log(`Era ${alvoC.nome}!`); await render(); await espera(350); }
    const A = atk(a);
    await confronto(a, alvoC, A, alvoC.defesa ? def(alvoC) : atk(alvoC), alvoC.defesa);
    if (!alvoC.defesa) {
      const D = atk(alvoC);
      if (A > D) { await destruirBatalha(alvoC); await dano(alvoJ, A - D); await largarControle(alvoJ, P); }
      else if (A < D) { await destruirBatalha(a); await dano(P, D - A); await largarControle(P, alvoJ); }
      else { flutuar(elDe(a), 'Empate!', 'info'); await destruirBatalha(a, alvoC); }
    } else {
      const D = def(alvoC);
      if (A > D) await destruirBatalha(alvoC);
      else if (A < D) { som.bloqueio(); flutuar(elDe(alvoC), 'Segurou!', 'info'); await dano(P, D - A); await largarControle(P, alvoJ); }
      else { som.bloqueio(); flutuar(elDe(alvoC), 'Empate!', 'info'); log('Empate: ninguém se machucou.'); }
    }
  }
  // v171: o escudo fica no Personagem até o próximo ataque contra ele. O golpe bate, o ataque para e o escudo se desfaz
  async function baterNoEscudo(P, a, alvoC) {
    const E = alvoC.escudo;
    S.golpe = { quem: null, n: 0, escudo: true };
    try { await animarAtaque(a, elDe(alvoC)); } finally { S.golpe = null; }
    alvoC.escudo = null;
    log(`O escudo de ${alvoC.nome} parou o ataque de ${a.nome} e se desfez.`);
    flutuar(elDe(alvoC), 'O escudo segurou!', 'cura');
    if (tela.escudoQuebra) tela.escudoQuebra(alvoC, E);
    await render();
  }
  /* v166 · a batalha do Modo História, já depois das respostas. Regras a mais: atravessar a defesa (perfura), atacar direto com gente
     na frente (metade), efeitos de quem venceu a batalha ou tirou Paciência, turno sem dano e dano que vira cura.
     bat: { semDano, viraCura } vêm das respostas. Também serve para um golpe fora da vez (A Emboscada do Cavaleiro Negro). */
  const perfura = c => habs(c).some(h => h.quando === 'sempre' && h.fx === 'perfura') || J(c.dono).fundo.some(L => L && L.sub === 'equip' && L.equipado === c.uid && L.equip && L.equip.perfura);
  async function golpearHist(P, a, alvoJ, alvoC, bat = {}) {
    // v130: a carta virada é revelada antes do golpe (como no Yu-Gi-Oh); no Master Duel o dano aparece no impacto, sem confronto de números
    let virou = false;
    if (alvoC && alvoC.moita) { alvoC.moita = false; virou = true; som.virar(); log(`Era ${alvoC.nome}!`); await render(); await espera(350); }
    const A = atk(a), D = alvoC ? (alvoC.defesa ? def(alvoC) : atk(alvoC)) : 0;
    // quem perde Paciência e quanto (a tela mostra este número no impacto)
    let perde = null, n = 0;
    if (!alvoC) { perde = alvoJ; n = alvoJ.monstros.some(Boolean) ? Math.floor(A / 2) : A; }
    else if (A > D) { if (!alvoC.defesa || perfura(a)) { perde = alvoJ; n = A - D; } }
    else if (A < D) { perde = P; n = D - A; }
    const semDano = !!perde && (bat.semDano === perde.id || perde.semDano === S.turno), cura = !!perde && !semDano && bat.viraCura === perde.id;
    S.golpe = { quem: perde ? perde.id : null, n: semDano || cura ? 0 : n };
    const bater = async () => {
      if (!perde || !n) return 0;
      if (semDano) { log(`${perde.nome} não perdeu Paciência nesta batalha.`); flutuar(elJog(perde), 'Sem dano!', 'cura'); return 0; }
      if (cura) { log('O golpe bateu na muralha e virou Paciência.'); await curar(perde, n); return 0; }
      S.briga = [P.id, alvoJ.id]; await dano(perde, n, 'batalha'); await largarControle(perde, perde === P ? alvoJ : P); await puxarPlateia(perde === P ? alvoJ : P); await acenderSinal(perde); return n;
    };
    S.emBatalha = true;
    try {
      await animarAtaque(a, alvoC ? elDe(alvoC) : elJog(alvoJ));
      if (!alvoC) {
        est(P, 'diretos'); const tirou = await bater();
        if (tirou && !S.fim && noCampo(a)) await usarHab(a, 'causou', null, { atacante: a });
        return;
      }
      if (!alvoC.defesa) {
        if (A > D) await destruirBatalha(alvoC); else if (A < D) await destruirBatalha(a); else { flutuar(elDe(a), 'Empate!', 'info'); await destruirBatalha(a, alvoC); }
      } else if (A > D) await destruirBatalha(alvoC);
      else if (A < D) flutuar(elDe(alvoC), 'Segurou!', 'info');
      else { flutuar(elDe(alvoC), 'Empate!', 'info'); log('Empate: ninguém se machucou.'); }
      const tirou = await bater();
      if (S.fim) return;
      // efeito de quem venceu a batalha (o outro caiu) e de quem tirou Paciência
      const venceu = !noCampo(alvoC) && noCampo(a) ? a : !noCampo(a) && noCampo(alvoC) ? alvoC : null;
      if (venceu && !venceu.moita) await usarHab(venceu, 'venceu', null, { atacante: a, caiu: venceu === a ? alvoC : a });
      if (tirou && perde === alvoJ && noCampo(a)) await usarHab(a, 'causou', null, { atacante: a });
      // efeito de quem foi atacado em defesa (depois do cálculo, mesmo que tenha sido destruído) e de quem foi virado (como o FLIP do Yu-Gi-Oh)
      if (alvoC.defesa && !S.fim) await usarHab(alvoC, 'defender', null, { atacante: a });
      if (virou && !S.fim) await usarHab(alvoC, 'virar', null, { atacante: a });
    } finally { S.emBatalha = false; S.golpe = null; }
  }

  /* ---------- bate-boca (corrente de respostas) ---------- */
  // velocidade de magia: 1 = Truque normal, Lugar, Equipamento e efeito de Personagem; 2 = Truque Rápido e Indireta;
  // 3 = Indireta que responde a uma ativação (anula)
  /* v147 · efeito rápido de Personagem (Modo História, como o "efeito rápido" de monstro do Yu-Gi-Oh): habHist com
     quando: 'rapido'. Um Personagem seu, para cima, responde a uma jogada do adversário (ataque, invocação, ativação
     ou qualquer uma, pelo gatilho), uma vez por turno, com velocidade 2. Não vai para o Cemitério depois. */
  // v166: quando: 'mao' = o efeito sai da mão (a carta é descartada como custo), também na vez do adversário
  const habRapido = c => (S && S.nova && c && c.tipo === 'parente') ? habs(c).find(h => h.quando === (J(c.dono).mao.includes(c) ? 'mao' : 'rapido')) || null : null;
  const NOVOS = new Set(['dano', 'destruido', 'cura', 'compra', 'fimTurno']); // o "a qualquer momento" não é perguntado nestes, para não abrir janela demais
  const fonteRapida = c => { const h = habRapido(c); return h ? { ...h, nome: c.nome, uid: c.uid, dono: c.dono, fonte: c, tipo: 'parente', efeito: h.texto } : c; };
  const velocidade = c => c.tipo === 'parente' ? 2 : c.tipo === 'indireta' ? (c.gatilho === 'ativacao' ? 3 : 2) : (c.tipo === 'truque' && c.sub === 'rapida' ? 2 : 1);
  function serve(P, c, ev) {
    if (ev.de === P) return false;
    if ((ev.tipo === 'dano' || ev.tipo === 'destruido') && ev.jogador !== P) return false; // v177: só quem apanhou responde
    if (c.tipo === 'parente') {
      const h = habRapido(c), daMao = P.mao.includes(c);
      if (!h || (!daMao && (c.moita || !noCampo(c))) || c.usouEfeito === S.turno || c.preso >= S.turno) return false;
      const f = fonteRapida(c);
      if (falta(P, f, ev) || (h.soDireto && ev.alvo) || (h.soEspecial && !ev.especial) || (h.soBatalha && !ev.batalha) || (h.gatilho === 'livre' && NOVOS.has(ev.tipo))) return false;
      if (h.gatilho && h.gatilho !== 'livre' && !servePorGatilho(P, h.gatilho, f, ev)) return false;
      if (ev.tipo === 'ativacao' && velocidade(ev.elo.carta) > 2) return false;
      return !h.alvo || alvosPossiveis(P, h.alvo, f).length > 0;
    }
    const g = c.tipo === 'indireta' ? c.gatilho : (c.sub === 'rapida' ? (c.gatilho || 'livre') : null);
    if (!g) return false;
    if (g === 'ataque' && !(ev.tipo === 'ataque' && ev.alvoJogador === P)) return false;
    if (g === 'invocacao' && !(ev.tipo === 'invocacao' && atk(ev.carta) >= (c.minAtk || 0))) return false;
    if (g === 'ativacao' && ev.tipo !== 'ativacao') return false;
    if (S.nova) { // v166
      if (NOVOS.has(ev.tipo) ? g !== ev.tipo : NOVOS.has(g)) return false;
      if ((c.soDireto && ev.alvo) || (c.soEspecial && !ev.especial) || (c.soBatalha && !ev.batalha)) return false;
      if (c.tipo === 'truque' && P.calado === S.turno) return false;
      if (falta(P, c, ev)) return false;
    }
    // Modo História: velocidade de magia como no Yu-Gi-Oh. Contra uma resposta que anula (velocidade 3, como a
    // Contramágica) só entra outra resposta que anula; Truque Rápido e Indireta comum (velocidade 2) não.
    if (S.nova && ev.tipo === 'ativacao' && velocidade(ev.elo.carta) > velocidade(c)) return false;
    return temAlvo(P, c);
  }
  function servePorGatilho(P, g, c, ev) {
    if (g === 'ataque') return ev.tipo === 'ataque' && ev.alvoJogador === P;
    if (g === 'invocacao') return ev.tipo === 'invocacao' && atk(ev.carta) >= (c.minAtk || 0);
    if (g === 'ativacao') return ev.tipo === 'ativacao';
    if (NOVOS.has(g)) return ev.tipo === g;
    return true;
  }
  function elegiveis(P, ev) {
    if (P.fora) return [];
    if (S.nova && S.escuro === S.turno) return []; // v162: as velas se apagaram, ninguém responde neste turno
    let L = P.fundo.filter(c => c && c.moita && c.baixadaTurno < S.turno && serve(P, c, ev));
    if (S.nova) L = L.concat(P.monstros.filter(c => c && habRapido(c) && serve(P, c, ev)), P.mao.filter(c => habRapido(c) && serve(P, c, ev)));
    if (S.nova && ev.semResposta) return []; // v166
    // "Não perguntar neste turno": vale por jogador (no online, todos os celulares precisam saber)
    if (P.silencio === S.turno) L = L.filter(c => c.gatilho === 'ataque' && ev.tipo === 'ataque');
    return L;
  }

  async function perguntar(ev) {
    for (const P of ordemApos(ev.de)) {
      const cand = elegiveis(P, ev);
      if (!cand.length) continue;
      let r = humano(P) ? await decidir(P, 'resposta', () => perguntarHumano(P, ev, cand), () => botResponde(P, ev, cand)) : botResponde(P, ev, cand);
      if (r && r.silenciar) { P.silencio = S.turno; r = null; }
      if (r) { r.evento = ev; if (P.id !== EU) await espera(350); return r; }
    }
    return null;
  }

  function nomeAlvo(a) {
    if (!a) return '';
    if (a.uid) return a.dono === EU ? `${a.moita ? 'seu Personagem virado' : a.nome + ' (seu)'}` : `${a.moita ? 'um Personagem virado' : a.nome} de ${J(a.dono).nome}`;
    return a.id === EU ? 'você' : a.nome;
  }
  function descEvento(ev) {
    if (ev.tipo === 'ataque') return `${ev.de.nome} vai atacar ${ev.alvo ? nomeAlvo(ev.alvo) : 'você direto'} com ${ev.atacante.nome} (ATQ ${atk(ev.atacante)}).`;
    if (ev.tipo === 'invocacao') return `${ev.de.nome} invocou ${ev.carta.nome} (ATQ ${atk(ev.carta)}).`;
    if (ev.tipo === 'ativacao') return `${ev.de.nome} ativou ${ev.elo.carta.nome}${ev.elo.alvo ? ' em ' + nomeAlvo(ev.elo.alvo) : ''}.`;
    const voce = ev.jogador && ev.jogador.id === EU; // v166
    if (ev.tipo === 'dano') return `${voce ? 'Você perdeu' : ev.jogador.nome + ' perdeu'} ${ev.n} de Paciência.`;
    if (ev.tipo === 'destruido') return `${ev.cartas.map(c => c.nome).join(' e ')} ${ev.cartas.length > 1 ? 'foram' : 'foi'} para o Cemitério.`;
    if (ev.tipo === 'cura') return `${ev.de.nome} recuperou ${ev.n} de Paciência.`;
    if (ev.tipo === 'compra') return `${ev.de.nome} comprou ${ev.n} carta${ev.n > 1 ? 's' : ''} por efeito.`;
    if (ev.tipo === 'fimTurno') return `O turno de ${ev.de.nome} está acabando.`;
    return '';
  }

  async function corrente(primeiro) {
    const elos = [primeiro];
    await anunciar(primeiro, 1);
    for (;;) {
      const ult = elos[elos.length - 1];
      const r = await perguntar({ tipo: 'ativacao', de: ult.jogador, elo: ult });
      if (!r) break;
      elos.push(r);
      // corrente (como no Yu-Gi-Oh): cada resposta ganha o seu número e fica presa à anterior
      if (tela.correnteElo && !S.nova) await tela.correnteElo(elos.map(x => x.carta), elos.length);
      await anunciar(r, elos.length, elos.map(x => x.carta));
    }
    for (let k = elos.length - 1; k >= 0; k--) {
      const e = elos[k];
      // resolve de trás para frente: o último elo brilha, resolve e se parte
      if (elos.length > 1 && tela.correnteResolve) await tela.correnteResolve(e.carta, k + 1, e.anulado);
      if (e.anulado) {
        log(`${e.carta.nome} foi anulada.`);
        flutuar(elDe(e.carta), 'Anulada!', 'info');
        await espera(300);
        if (e.carta.tipo === 'parente') { await render(); continue; }
        if (local(e.carta) && e.devolver) { const X = J(e.carta.dono); tirar(e.carta); e.carta.moita = false; X.mao.push(e.carta); log(`${e.carta.nome} voltou para a mão de ${X.nome}: não pode jogar lixo no lixo.`); }
        else if (local(e.carta)) paraCemiterio(e.carta);
        await render();
        continue;
      }
      await resolver(e);
      if (elos.length > 1 && tela.correnteParte) await tela.correnteParte(k + 1);
    }
    if (elos.length > 1 && tela.correnteFim) tela.correnteFim();
  }

  async function anunciar(e, n, cadeia) {
    const c = e.carta, rap = habRapido(c);
    if (rap && local(c) === 'monstros') c.usouEfeito = S.turno;
    if (rap && local(c) === 'mao') { e.daMao = fonteRapida(c); if (tela.daMaoFx) await tela.daMaoFx(c, e.jogador); paraCemiterio(c); som.cemiterio(); }
    if (local(c) === 'fundo' && c.moita) { c.moita = false; som.virar(); if (c.tipo === 'indireta' && !(S.nova && n > 1)) som.armadilha(); await render(); }
    if (c.tipo !== 'indireta' && c.tipo !== 'parente' && !(S.nova && n > 1)) som.magia();
    log(`${e.jogador.nome} ativou ${c.nome}${e.alvo ? ' em ' + nomeAlvo(e.alvo) : ''}.`); est(e.jogador, 'ativou');
    if (e.acabouDeChegar) { tela.mostrarLog && tela.mostrarLog(); }
    else await render();
    // v128 (Modo História): primeiro a carta aparece grande, depois vem o efeito dela na mesa
    // v147: o efeito rápido de Personagem sempre aparece grande (mesmo o seu, como elo 1 em resposta a um ataque): sem isso
    // a carta só acendia na casa e o ataque sumia sem explicação
    const mostra = !(e.jogador.id === EU && n === 1) || !!rap;
    if (rap && !e.daMao) flutuar(elDe(c), 'Efeito!', 'info');
    // v161: da 2ª resposta em diante a carta aparece uma vez só (antes vinha o elo e depois a mesma carta grande outra vez, ~5 s por elo)
    if (S.nova && n > 1 && tela.correnteElo) await tela.correnteElo(cadeia, n, e, `${rap ? (e.daMao ? 'Efeito da mão · ' : 'Efeito rápido · ') : ''}Elo ${n}${e.alvo ? ' · Alvo: ' + nomeAlvo(e.alvo) : ''}`);
    else if (S.nova && mostra) await destaque(c, e.jogador, (rap ? (e.daMao ? 'Efeito da mão' : 'Efeito rápido') : '') + (n > 1 ? `${rap ? ' · ' : ''}Bate-boca · resposta ${n - 1}` : (e.alvo ? (rap ? ' · ' : '') + 'Alvo: ' + nomeAlvo(e.alvo) : '')));
    if (c.tipo !== 'parente') await seloFx(c);
    if (S.nova || !mostra) return;
    // Lugar e Equipamento do adversário também vêm para o meio: na casa dele a carta é minúscula e só se via
    // um quadradinho com faíscas no canto da tela (19/12/2026)
    await destaque(c, e.jogador, n > 1 ? `Bate-boca · resposta ${n - 1}` : (e.alvo ? 'Alvo: ' + nomeAlvo(e.alvo) : ''));
  }

  const N = (e, padrao) => (e.carta.n || padrao) + (e.carta.crescendo && e.jogador && S.setlist && S.setlist.turno === S.turno ? e.carta.crescendo * (S.setlist[e.jogador.id] || 0) : 0);
  const buff = async e => {
    if (!noCampo(e.alvo)) return;
    e.alvo.buffAtk += N(e, 700);
    log(`${e.alvo.nome} ganhou ${N(e, 700)} de ATQ até o fim do turno.`);
    flutuar(elDe(e.alvo), `+${N(e, 700)} ATQ`, 'cura');
    await render();
  };
  const danoJog = async e => { if (!e.alvo.fora) await dano(e.alvo, N(e, 500)); };
  const FX = {
    comprar: async e => comprar(e.jogador, N(e, 2)),
    // Rolar o d20 (Fantasia): 1 a 9 compra 1, 10 a 19 compra 2, 20 compra 3
    d20: async e => {
      const r = 1 + Math.floor(sorte() * 20), n = r === 20 ? 3 : r >= 10 ? 2 : 1;
      log(`${e.jogador.nome} rolou o d20: ${r}${r === 20 ? '. Crítico!' : r === 1 ? '. Falha crítica, mas compra 1 mesmo assim.' : '.'}`);
      if (S.nova) await d20Fx(r, e.jogador);
      else { flutuar(elJog(e.jogador), `🎲 ${r}`, r >= 10 ? 'cura' : 'info'); await render(); await espera(500); }
      await comprar(e.jogador, n);
    },
    destruir: async e => { if (noCampo(e.alvo)) await destruir(e.alvo); },
    curar: async e => curar(e.jogador, N(e, 1000)),
    buff, dano: danoJog,
    cem: async e => {
      const L = adversarios(e.jogador);
      for (const x of L) await dano(x, N(e, 100));
      if (!e.jogador.fora) await curar(e.jogador, N(e, 100) * L.length);
    },
    tigrinho: async e => { if (!e.alvo.fora) await dano(e.alvo, N(e, 500)); if (!e.jogador.fora) await curar(e.jogador, N(e, 500)); },
    resgatar: async e => {
      const P = e.jogador, L = P.cemiterio.filter(x => x.tipo === 'parente' && !x.fusao && !x.sincro).sort((a, b) => b.atk - a.atk);
      if (!L.length) { log('Não tinha Personagem no Cemitério para trazer de volta.'); flutuar(elJog(P), 'Cemitério vazio', 'info'); await render(); return; }
      tirar(L[0]); P.mao.push(L[0]);
      log(`${P.nome} trouxe ${L[0].nome} de volta para a mão.`);
      await render();
    },
    // respostas: sem o evento certo (ataque, invocação, ativação) não fazem nada, em vez de quebrar o jogo
    anularAtaque: async e => { if (e.evento) e.evento.anulado = true; },
    destruirAtacante: async e => { const a = e.evento && e.evento.atacante; if (noCampo(a)) await destruir(a); },
    destruirInvocado: async e => { const a = e.evento && e.evento.carta; if (noCampo(a)) await destruir(a); },
    anularAtivacao: async e => { const elo = e.evento && e.evento.elo; if (!elo) return; elo.anulado = true; if (e.carta.devolve) elo.devolver = true; },
    turbo: async e => { const m = e.carta.fonte; if (m && noCampo(m)) { m.buffAtk = (m.buffAtk || 0) + N(e, 300); flutuar(elDe(m), `+${N(e, 300)} ATQ`, 'cura'); await render(); } },
    lugar: async () => {},
    equipar: async () => {},
    // Casamento no Cartório: faz a fusão mais forte que der, com noivos do campo ou da mão
    cartorio: async e => {
      const P = e.jogador, m = melhorCasamento(P);
      if (!m) { log('Faltaram os noivos: ninguém casou.'); flutuar(elJog(P), 'Faltam os noivos', 'info'); await render(); return; }
      const daMao = m.mats.filter(x => P.mao.includes(x));
      if (daMao.length) log(`${daMao.map(x => x.nome).join(' e ')} ${daMao.length > 1 ? 'vieram' : 'veio'} da mão direto para o Cartório.`);
      await casar(P, m.F, m.mats, true);
    },
    semSacrificio: async e => { S.semTrib = S.turno; log(`${e.jogador.nome} pode invocar 1 Personagem sem sacrifício neste turno.`); flutuar(elJog(e.jogador), 'Sem sacrifício!', 'cura'); await render(); },
    invocarDoBaralho: async e => {
      const P = e.jogador, h = e.carta, k = P.monstros.indexOf(null);
      const i = P.baralho.findIndex(c => c.tipo === 'parente' && (!h.attr || c.attr === h.attr) && (c.nivel || 4) <= (h.nivelMax || 4));
      if (k < 0 || i < 0) { log(k < 0 ? 'Campo cheio: ninguém entrou.' : 'Não achou ninguém no baralho.'); return; }
      const [c] = P.baralho.splice(i, 1);
      Object.assign(c, { moita: false, defesa: false, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} veio do baralho direto para o campo de ${P.nome}.`);
      momento('invocacao', { de: P, carta: c, especial: true }); await render();
      await usarHab(c, 'entrar');
    },
    // Invocação Especial de alguém citado (da mão ou do baralho), sem gastar a Invocação Normal
    chamarNome: async e => {
      const P = e.jogador, nomes = e.carta.nomes || [], k = P.monstros.indexOf(null);
      const ok = c => c.tipo === 'parente' && nomes.some(x => cita(c, x)) && (c.nivel || 4) <= (e.carta.nivelMax || 6);
      const c = [...P.mao.filter(ok), ...P.baralho.filter(ok)].sort((a, b) => b.atk - a.atk)[0];
      if (k < 0 || !c) { log(k < 0 ? 'Campo cheio: ninguém veio.' : 'Ninguém atendeu o chamado.'); flutuar(elJog(P), k < 0 ? 'Campo cheio' : 'Ninguém veio', 'info'); await render(); return; }
      const daMao = P.mao.includes(c);
      tirar(c); if (!daMao) P.baralho.splice(P.baralho.indexOf(c), 1);
      Object.assign(c, { moita: false, defesa: false, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} atendeu o chamado e veio ${daMao ? 'da mão' : 'do baralho'} (Invocação Especial).`);
      momento('invocacao', { de: P, carta: c, especial: true }); await render();
      await chamadoFx(null, c);
      await usarHab(c, 'entrar');
    },
    abandonar: async e => {
      const L = e.carta.fonte;
      if (L && local(L) === 'fundo') { log(`${L.nome} foi abandonada. Até a próxima.`); paraCemiterio(L); await render(); }
    },
    buffTodos: async e => {
      const L = e.jogador.monstros.filter(m => m && !m.moita);
      if (!L.length) return;
      for (const m of L) { m.buffAtk += N(e, 300); flutuar(elDe(m), `+${N(e, 300)} ATQ`, 'cura'); }
      log(`Os Personagens de ${e.jogador.nome} ganharam ${N(e, 300)} de ATQ até o fim do turno.`);
      await render();
    },
    buffAttr: async e => {
      const L = e.jogador.monstros.filter(m => m && !m.moita && m.attr === (e.carta.attrBuff || e.carta.alvoAttr));
      if (!L.length) { log('Não tinha ninguém desse atributo no campo.'); flutuar(elJog(e.jogador), 'Ninguém para fortalecer', 'info'); await render(); return; }
      for (const m of L) { m.buffAtk += N(e, 500); flutuar(elDe(m), `+${N(e, 500)} ATQ`, 'cura'); }
      log(`${L.map(m => m.nome).join(', ')} ganhou ${N(e, 500)} de ATQ até o fim do turno.`);
      await render();
    },
    revidar: async e => { const X = e.evento && e.evento.de; if (X && !X.fora) await dano(X, N(e, 300)); },
    multarAtivador: async e => { const X = e.evento && e.evento.elo && e.evento.elo.jogador; if (X && !X.fora) await dano(X, N(e, 300)); },
    defesaAtacante: async e => { const a = e.evento && e.evento.atacante; if (noCampo(a)) { a.defesa = true; log(`${a.nome} ficou em defesa (efeito de ${e.carta ? e.carta.nome : 'uma carta'}).`); await render(); som.posicao(); flutuar(elDe(a), 'Efeito: defesa', 'info'); await espera(600); } },
    devolver: async e => FX.devolverInvocado({ ...e, evento: { carta: e.alvo } }),
    devolverInvocado: async e => {
      const c = e.evento && e.evento.carta;
      if (!noCampo(c)) return;
      if (c.ficha) { log(`${c.nome} saiu do campo.`); paraCemiterio(c); await render(); return; }
      if (c.fusao || c.sincro) { paraCemiterio(c); await render(); return; }
      const X = J(c.dono); tirar(c); limparMarcas(c); Object.assign(c, { moita: false, defesa: false, buffAtk: 0 }); X.mao.push(c);
      log(`${c.nome} voltou para a mão de ${X.nome}.`);
      await render();
    },
    perder: async e => { if (!e.jogador.fora) await dano(e.jogador, N(e, 300)); },
    danoTodos: async e => { for (const x of adversarios(e.jogador)) await dano(x, N(e, 100)); },
    /* Combustível (mundo Espaço): a Ponte de Comando junta marcadores; algumas cartas ficam mais fortes ou gastam tudo */
    combustivel: async e => {
      const P = e.jogador; P.combustivel = Math.min(9, (P.combustivel || 0) + N(e, 1));
      flutuar(elJog(P), `+${N(e, 1)} Combustível (${P.combustivel} de 9)`, 'info');
      log(`${P.nome} juntou Combustível: agora tem ${P.combustivel}.`);
      await render();
    },
    hiperespaco: async e => {
      const P = e.jogador, k = P.combustivel || 0;
      if (!k) { log('Sem Combustível: o salto ficou para depois.'); return; }
      P.combustivel = 0;
      log(`${P.nome} gastou ${k} de Combustível: cada adversário perde ${N(e, 400) * k}.`);
      for (const x of adversarios(P)) await dano(x, N(e, 400) * k);
    },
    buracoNegro: async e => {
      const P = e.jogador;
      if ((P.combustivel || 0) < 2) { log('O buraco negro precisa de 2 de Combustível. Ficou só na teoria.'); return; }
      const L = adversarios(P).flatMap(x => x.monstros.filter(Boolean));
      if (!L.length) return;
      P.combustivel -= 2;
      const m = [...L].sort((a, b) => atk(b) - atk(a))[0];
      log(`${P.nome} gastou 2 de Combustível: o buraco negro puxou ${m.nome}.`);
      await destruir(m);
    },
    // Modo História: Invocação Especial do Personagem mais forte do seu Cemitério (até o nível da carta)
    reviver: async e => {
      const P = e.jogador, k = P.monstros.indexOf(null);
      const c = P.cemiterio.filter(x => x.tipo === 'parente' && !x.fusao && !x.sincro && (x.nivel || 4) <= (e.carta.nivelMax || 8)).sort((a, b) => b.atk - a.atk)[0];
      if (k < 0 || !c) { log(k < 0 ? 'Campo cheio: ninguém voltou.' : 'Ninguém no Cemitério para voltar.'); flutuar(elJog(P), k < 0 ? 'Campo cheio' : 'Cemitério vazio', 'info'); await render(); return; }
      tirar(c);
      Object.assign(c, { moita: false, defesa: false, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} voltou do Cemitério para o campo de ${P.nome} (Invocação Especial).`);
      momento('invocacao', { de: P, carta: c, especial: true }); await render();
      await chamadoFx(null, c);
      await usarHab(c, 'entrar');
    },
    // Modo História: destrói cartas da fila de trás do adversário (primeiro as viradas)
    destruirFundoAdv: async e => {
      const L = adversarios(e.jogador).flatMap(x => x.fundo.filter(Boolean)).sort((a, b) => (b.moita ? 1 : 0) - (a.moita ? 1 : 0)).slice(0, N(e, 1));
      if (!L.length) { log('O adversário não tinha nada atrás.'); flutuar(elJog(e.jogador), 'Nada atrás', 'info'); await render(); return; }
      await Promise.all(L.map(c => { const el = elDe(c); if (!el) return null; tremer(el, true); estilhacar(el, c); som.quebra();
        return acabou(el.animate([{ opacity: 1, filter: 'none' }, { opacity: 0, filter: 'brightness(1.8) blur(2px)', transform: 'scale(1.06)' }], { duration: 480, easing: 'ease-in', fill: 'forwards' })); }));
      log(`Foram para o Cemitério: ${L.map(c => c.moita ? `${c.nome} (estava virada)` : c.nome).join(', ')}.`);
      for (const c of L) paraCemiterio(c);
      await render();
    },
    destruirTodosAdv: async e => { const L = adversarios(e.jogador).flatMap(x => x.monstros.filter(Boolean)); if (L.length) await destruir(...L); },
    enfraquecerTodos: async e => {
      for (const x of adversarios(e.jogador)) for (const m of x.monstros) if (m) { m.buffAtk -= N(e, 300); flutuar(elDe(m), `−${N(e, 300)} ATQ`, 'dano'); }
      log(`Os Personagens dos adversários perderam ${N(e, 300)} de ATQ até o fim do turno.`);
      await render();
    },
    descartar: async e => {
      const X = e.alvo; if (!X || X.fora || !X.mao.length) return;
      for (let k = 0; k < N(e, 1) && X.mao.length; k++) { const c = X.mao[Math.floor(sorte() * X.mao.length)]; paraCemiterio(c); som.cemiterio(); log(`${X.nome} descartou ${c.nome}.`); }
      await render();
    },
    descartarMeu: async e => {
      const X = e.jogador;
      for (let k = 0; k < N(e, 1) && X.mao.length; k++) { const c = X.mao[Math.floor(sorte() * X.mao.length)]; paraCemiterio(c); som.cemiterio(); log(`${X.nome} descartou ${c.nome}.`); }
      await render();
    },
    voltarMao: async e => {
      const c = e.carta.fonte, P = e.jogador;
      if (!c || !P.cemiterio.includes(c) || c.fusao || c.sincro) return;
      tirar(c); c.buffAtk = 0; P.mao.push(c);
      log(`${c.nome} voltou para a mão de ${P.nome}.`);
      await render();
    },
    buscar: async e => {
      const P = e.jogador, nomes = e.carta.nomes || [];
      const k = P.baralho.findIndex(c => (e.carta.qualquer || c.tipo === 'parente') && (!nomes.length || nomes.some(x => cita(c, x))) && (!e.carta.attr || c.attr === e.carta.attr));
      if (k < 0) { log('Não achou ninguém no baralho.'); return; }
      const [c] = P.baralho.splice(k, 1); P.mao.push(c);
      log(`${P.nome} buscou ${c.nome} no baralho.`);
      await render();
    },
    enfraquecer: async e => {
      if (!noCampo(e.alvo)) return;
      e.alvo.buffAtk -= N(e, 500);
      log(`${e.alvo.nome} perdeu ${N(e, 500)} de ATQ até o fim do turno.`);
      flutuar(elDe(e.alvo), `−${N(e, 500)} ATQ`, 'dano');
      await render();
    },
    enfraquecerAtacante: async e => {
      const a = e.evento && e.evento.atacante;
      if (!noCampo(a)) return;
      a.buffAtk -= N(e, 800);
      log(`${a.nome} perdeu ${N(e, 800)} de ATQ.`);
      flutuar(elDe(a), `−${N(e, 800)} ATQ`, 'dano');
      await render();
    },
    acelerar: async e => {
      if (!noCampo(e.alvo)) return;
      const de_novo = e.alvo.atacou;
      e.alvo.atacou = false;
      e.alvo.buffAtk += N(e, 300);
      log(`${e.alvo.nome} acelerou: +${N(e, 300)} de ATQ${de_novo ? ' e pode atacar de novo' : ''}.`);
      flutuar(elDe(e.alvo), `+${N(e, 300)} ATQ`, 'cura');
      await render();
    },
    /* ---------- v142, Modo História: efeitos novos, mais variados que "destruo" e "aumento o ATQ" ---------- */
    // O Espelho da Torre: anula o ataque e devolve metade do ATQ do atacante em quem atacou
    refletir: async e => {
      const ev = e.evento, a = ev && ev.atacante; if (!ev) return;
      ev.anulado = true;
      if (a && ev.de && !ev.de.fora) { log(`O golpe de ${a.nome} bateu no espelho e voltou.`); await dano(ev.de, Math.floor(atk(a) / 2)); }
    },
    // Hora da Janta!: anula o ataque e a Batalha de quem atacou acaba
    encerrarBatalha: async e => {
      const ev = e.evento; if (!ev) return;
      ev.anulado = true; S.fimBatalha = S.turno;
      log('A janta está na mesa: a Batalha acabou.'); flutuar(elJog(ev.de), 'Fim da Batalha', 'info'); await render();
    },
    // Canção de Ninar: o Personagem que acabou de entrar dorme (vira para baixo, em defesa)
    adormecer: async e => {
      const c = e.evento && e.evento.carta; if (!noCampo(c)) return;
      Object.assign(c, { moita: true, defesa: true });
      som.virar(); log(`${c.nome} pegou no sono e virou para baixo.`); await render();
    },
    // Abraço em Grupo: cada Personagem seu ganha 200 de ATQ por Personagem seu no campo
    abraco: async e => {
      const L = e.jogador.monstros.filter(m => m && !m.moita), n = N(e, 200) * e.jogador.monstros.filter(Boolean).length;
      if (!L.length) { log('Não tinha ninguém para abraçar.'); flutuar(elJog(e.jogador), 'Ninguém no campo', 'info'); await render(); return; }
      for (const m of L) { m.buffAtk += n; flutuar(elDe(m), `+${n} ATQ`, 'cura'); }
      log(`Abraço em grupo: os Personagens de ${e.jogador.nome} ganharam ${n} de ATQ até o fim do turno.`); await render();
    },
    // Ninguém Mexe com a Minha Família: neste turno, os seus Personagens não vão para o Cemitério
    blindar: async e => {
      e.jogador.blindado = S.turno;
      log(`Neste turno ninguém manda os Personagens de ${e.jogador.nome} para o Cemitério.`); flutuar(elJog(e.jogador), 'Família protegida', 'cura'); await render();
    },
    // A Troca de Plantão: o ATQ e a DEF de 1 Personagem trocam até o fim do turno
    trocarAD: async e => {
      const c = e.alvo; if (!noCampo(c)) return;
      const A = atk(c), D = def(c); c.troca = { turno: S.turno, n: troca(c, 'atk') + D - A };
      log(`${c.nome} trocou de plantão: ATQ ${atk(c)} e DEF ${def(c)} até o fim do turno.`); flutuar(elDe(c), 'ATQ ⇄ DEF', 'info'); await render();
    },
    // O Mutirão da Guilda: chama do baralho alguém com as mesmas estrelas de um Personagem seu para cima (prepara a Sincro)
    chamarIguais: async e => {
      const P = e.jogador, k = P.monstros.indexOf(null);
      const niveis = new Set(P.monstros.filter(m => m && !m.moita && !m.sincro && !m.fusao).map(m => m.nivel || 4));
      const ok = c => c.tipo === 'parente' && niveis.has(c.nivel || 4) && (c.nivel || 4) <= 4;
      const L = P.baralho.filter(ok), c = L.find(x => (P.extra || []).some(F => F.nivel === (x.nivel || 4))) || L[0];
      if (k < 0 || !c) { log(k < 0 ? 'Campo cheio: ninguém veio ajudar.' : 'Ninguém com as mesmas estrelas no baralho.'); flutuar(elJog(P), k < 0 ? 'Campo cheio' : 'Ninguém veio', 'info'); await render(); return; }
      P.baralho.splice(P.baralho.indexOf(c), 1);
      Object.assign(c, { moita: false, defesa: false, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} veio do baralho ajudar no mutirão (Invocação Especial, ${c.nivel || 4} estrelas).`); momento('invocacao', { de: P, carta: c, especial: true });
      await render(); await chamadoFx(null, c); await usarHab(c, 'entrar');
    },
    // v169, mesa de 3 e 4: chama o parceiro das mesmas estrelas, em defesa e sem o efeito de entrada dele (1 vez por turno)
    chamarPar: async e => {
      const P = e.jogador, h = e.carta, k = P.monstros.indexOf(null);
      if (P.parChamado === S.turno) return;
      const ok = c => c.tipo === 'parente' && (c.nivel || 4) === h.nivel && h.nomes.some(x => cita(c, x));
      const c = [...P.mao.filter(ok), ...P.baralho.filter(ok)][0];
      if (k < 0 || !c) { log(k < 0 ? 'Campo cheio: ninguém entrou.' : `Nenhum ${h.nomes[0]} de ${h.nivel} estrelas atendeu.`); flutuar(elJog(P), k < 0 ? 'Campo cheio' : 'Ninguém veio', 'info'); await render(); return; }
      P.parChamado = S.turno;
      const daMao = P.mao.includes(c);
      tirar(c); if (!daMao) P.baralho.splice(P.baralho.indexOf(c), 1);
      Object.assign(c, { moita: false, defesa: true, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} atendeu ao chamado e veio ${daMao ? 'da mão' : 'do baralho'}, em defesa.`);
      momento('invocacao', { de: P, carta: c, especial: true }); await render();
      await chamadoFx(null, c);
    },
    // Milena, Arqueira da Guilda: 300 de dano para cada Personagem seu no campo
    flechas: async e => {
      const n = N(e, 300) * e.jogador.monstros.filter(Boolean).length;
      for (const x of adversarios(e.jogador)) await dano(x, n);
    },
    // A Lábia da Coroa: o atacante para e passa para o seu lado até o fim do seu próximo turno
    roubarAtacante: async e => {
      const ev = e.evento, a = ev && ev.atacante, P = e.jogador; if (!ev) return;
      ev.anulado = true;
      const k = P.monstros.indexOf(null);
      if (!noCampo(a) || k < 0) { if (k < 0) log('Sem espaço no campo: o atacante só parou.'); return; }
      const dono = a.dono; tirar(a);
      Object.assign(a, { dono: P.id, volta: { dono, turno: proximaVez(P) }, atacou: false, defesa: false, buffAtk: 0, mudou: false });
      P.monstros[k] = a;
      log(`${a.nome} se convenceu e passou para o lado de ${P.nome} até o fim do próximo turno.`); flutuar(elDe(a), 'Convencido!', 'info'); await render();
    },
    // O Pedágio do Reino: quem invocou perde metade do ATQ do Personagem que entrou
    pedagio: async e => { const ev = e.evento; if (ev && ev.carta && ev.de && !ev.de.fora) await dano(ev.de, Math.floor(atk(ev.carta) / 2)); },
    // Toque de Recolher: no próximo turno do adversário ninguém dele ataca
    semBatalha: async e => {
      for (const x of adversarios(e.jogador)) x.semBatalha = proximaVez(x);
      log('Toque de recolher: no próximo turno, ninguém do adversário ataca.'); flutuar(elJog(e.jogador), 'Toque de recolher', 'info'); await render();
    },
    // Necromancia de Brechó: o Personagem mais forte do Cemitério do adversário entra no seu campo
    roubarCemiterio: async e => {
      const P = e.jogador, k = P.monstros.indexOf(null);
      const c = adversarios(P).flatMap(x => x.cemiterio).filter(x => x.tipo === 'parente' && !x.fusao && !x.sincro && (x.nivel || 4) <= (e.carta.nivelMax || 6)).sort((a, b) => b.atk - a.atk)[0];
      if (k < 0 || !c) { log(k < 0 ? 'Campo cheio: ninguém veio do brechó.' : 'O Cemitério do adversário não tinha ninguém que servisse.'); flutuar(elJog(P), k < 0 ? 'Campo cheio' : 'Nada no brechó', 'info'); await render(); return; }
      tirar(c);
      Object.assign(c, { dono: P.id, casa: P.id, moita: false, defesa: false, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false });
      P.monstros[k] = c;
      log(`${c.nome} saiu do Cemitério do adversário e veio lutar por ${P.nome} (Invocação Especial).`); momento('invocacao', { de: P, carta: c, especial: true });
      await render(); await chamadoFx(null, c); await usarHab(c, 'entrar');
    },
    // O Empréstimo Sem Volta: pega 1 Personagem do adversário até o fim do turno (ele pode atacar)
    emprestar: async e => {
      const P = e.jogador, m = e.alvo, k = P.monstros.indexOf(null);
      if (!noCampo(m)) return;
      if (k < 0) { log('Não tinha espaço no campo para o emprestado.'); flutuar(elJog(P), 'Campo cheio', 'info'); await render(); return; }
      const dono = m.dono; tirar(m);
      Object.assign(m, { dono: P.id, volta: { dono, turno: S.turno }, atacou: false, defesa: false, buffAtk: 0, mudou: false, turnoEntrou: -1 });
      P.monstros[k] = m;
      log(`${P.nome} pegou ${m.nome} emprestado até o fim do turno.`); flutuar(elDe(m), 'Emprestado!', 'info'); await render();
    },
    // A Multa da Biblioteca: quem ativou a carta anulada descarta 1 carta
    descartarAtivador: async e => {
      const X = e.evento && e.evento.elo && e.evento.elo.jogador; if (!X || X.fora || !X.mao.length) return;
      const c = X.mao[Math.floor(sorte() * X.mao.length)]; paraCemiterio(c); som.cemiterio();
      log(`${X.nome} pagou a multa e descartou ${c.nome}.`); await render();
    },
    // Desafio no Corredor: o seu Personagem mais forte e o alvo medem o ATQ; o mais fraco vai para o Cemitério
    desafio: async e => {
      const P = e.jogador, alvo = e.alvo, meu = P.monstros.filter(m => m && !m.moita).sort((a, b) => atk(b) - atk(a))[0];
      if (!noCampo(alvo) || !meu) { log('Ninguém do seu lado para aceitar o desafio.'); flutuar(elJog(P), 'Ninguém para desafiar', 'info'); await render(); return; }
      const A = atk(meu), B = atk(alvo);
      log(`Desafio no corredor: ${meu.nome} (${A}) contra ${alvo.nome} (${B}).`); await espera(400);
      await destruir(...(A > B ? [alvo] : A < B ? [meu] : [meu, alvo]));
    },
    /* v162, campanha do espaço: mexe no termostato. d = quantos níveis (+ esquenta, − esfria); para = vai direto a esse nível;
       max = vai ao máximo do gosto de quem usou (calor do Carlos, frio da Virna); pega = o controle passa para a sua mão */
    termo: async e => {
      const P = e.jogador, h = e.carta; if (!S.termo) return;
      if (h.pega) await pegarControle(P);
      if (h.max || h.para != null || h.d) await mudarTermo(h.max ? TERMO.max * clima(P) : h.para != null ? h.para : S.termo.n + h.d * (h.meu ? clima(P) : 1), P);
    },
    enfraquecerInvocado: async e => {
      const c = e.evento && e.evento.carta; if (!noCampo(c)) return;
      c.buffAtk -= N(e, 500); log(`${c.nome} perdeu ${N(e, 500)} de ATQ até o fim do turno.`); flutuar(elDe(c), `−${N(e, 500)} ATQ`, 'dano'); await render();
    },
    descartarAdv: async e => { for (const x of adversarios(e.jogador)) await FX.descartar({ ...e, alvo: x }); },
    // habilidades de duelista (v162)
    pesquisar: async e => {
      // L: até 3 Truques diferentes (sem repetir a mesma carta)
      const P = e.jogador, T = embaralhar(P.baralho.filter(c => c.tipo === 'truque')), L = T.filter((c, i) => T.findIndex(x => x.id === c.id) === i).slice(0, N(e, 3)); if (!L.length) { log('Não tinha mais Truque no baralho.'); return; }
      // o robô pega o que ajuda mais na hora: quem tira gente do campo, se o adversário tem alguém forte; senão, o primeiro
      const robo = () => L.find(c => ['destruir', 'devolver', 'controlar', 'emprestar'].includes(c.fx) && alvosPossiveis(P, 'parenteAdv').some(m => atk(m) >= 1500)) || L[0];
      const c = (humano(P) ? await decidir(P, 'carta', tela.escolherCarta ? () => tela.escolherCarta(L, e.carta) : null, robo) : robo()) || L[0];
      P.baralho.splice(P.baralho.indexOf(c), 1); P.mao.push(c); embaralhar(P.baralho);
      log(P.id === EU ? `Você achou ${c.nome}.` : `${P.nome} achou 1 Truque.`); await render();
    },
    abracoCura: async e => curar(e.jogador, N(e, 500) * Math.max(2, e.jogador.monstros.filter(Boolean).length)),
    ondaCalor: async e => { for (const x of adversarios(e.jogador)) await dano(x, N(e, 400) * Math.max(1, S.termo ? S.termo.n : 0)); },
    // cada Personagem do adversário em defesa (ou virado) vai para o ataque, de cara para cima: ninguém dorme com esse calor
    acordar: async e => {
      const L = adversarios(e.jogador).flatMap(x => x.monstros.filter(m => m && (m.defesa || m.moita)));
      if (!L.length) { log('Todo mundo já estava de pé.'); return; }
      for (const m of L) { if (m.moita) som.virar(); Object.assign(m, { moita: false, defesa: false }); flutuar(elDe(m), 'De pé!', 'info'); }
      log(`${L.map(m => m.nome).join(', ')} foi para a posição de ataque.`); await render();
    },
    // 1 Personagem do adversário congela: vira para baixo, em defesa
    congelar: async e => {
      const c = e.alvo; if (!noCampo(c)) return;
      Object.assign(c, { moita: true, defesa: true }); som.virar(); log(`${c.nome} ${e.carta && e.carta.id === 'ordem' ? 'se ajoelhou' : 'congelou'} e virou para baixo.`); await render();
    },
    // Venâncio, Cobrador da Coroa: o adversário perde 150 por carta na mão
    cobranca: async e => { for (const x of adversarios(e.jogador)) if (x.mao.length) await dano(x, N(e, 150) * x.mao.length); },
    controlar: async e => {
      const P = e.jogador, m = e.alvo;
      if (!noCampo(m)) return;
      const k = P.monstros.indexOf(null);
      if (k < 0) { log('Não tinha espaço no campo para trazer o Personagem.'); flutuar(elJog(P), 'Campo cheio', 'info'); await render(); return; }
      tirar(m); m.dono = P.id; m.atacou = true; m.buffAtk = 0; P.monstros[k] = m;
      log(`${P.nome} tomou o controle de ${m.nome}.`);
      await render();
    },
    coroa: async e => {
      const c = coroa();
      if (!c) { log('Ninguém está com a Coroa: não pegou em ninguém.'); flutuar(elDe(e.carta) || elJog(e.jogador), 'Sem Coroa', 'info'); await render(); return; }
      if (c === e.jogador) { log(`A Coroa é de ${c.nome}: voltou e não deu em nada.`); await render(); return; }
      await dano(c, N(e, 700));
    },
  };
  // nomes antigos (cartas de teste)
  Object.assign(FX, { comprar2: FX.comprar, pizza: buff, pix: danoJog, status: async e => { if (!e.alvo.fora) await dano(e.alvo, N(e, 600)); } });
  /* efeito de Personagem que você ativa (hab com quando: 'ativar'): uma vez por turno, na sua vez.
     cansa: true = no fim do turno ele fica em defesa. */
  const habAtivar = c => habs(c).find(h => h.quando === 'ativar');
  function podeUsarEfeito(c) {
    const h = habAtivar(c);
    if (!h) return 'Sem efeito para ativar';
    if (!noCampo(c) || c.moita) return 'Precisa estar para cima';
    if (S.fase !== 'principal' || S.vez !== c.dono) return 'Só na sua vez';
    if (c.usouEfeito === S.turno) return 'Já usou neste turno';
    if (c.preso >= S.turno) return 'Está preso';
    if (falta(J(c.dono), h)) return falta(J(c.dono), h);
    if (h.alvo && !alvosPossiveis(J(c.dono), h.alvo).length) return 'Não tem alvo';
    return '';
  }
  async function usarEfeito(P, c) {
    const h = habAtivar(c);
    c.usouEfeito = S.turno;
    if (h.cansa) c.cansado = S.turno;
    await usarHab(c, 'ativar');
  }
  // brilho dourado: o que dá para ativar agora (só você vê nas suas cartas)
  function ativavel(c) {
    if (!S || c.dono !== EU || S.vez !== EU || S.ui.ocupado || S.fase !== 'principal' || S.fim) return false;
    const lc = local(c);
    if (lc === 'fundo') return c.moita && !podeAtivarNoCampo(eu(), c);
    if (lc === 'monstros') return (!!habAtivar(c) && !podeUsarEfeito(c)) || (!S.nova && !S.batalha && !c.moita && !c.fusao && temJogada() && casamentos(eu(), c).length > 0);
    // na mão o dourado é só para o especial: Truque/Equipamento/Lugar que dá para ativar e Invocação Especial.
    // Invocação normal não brilha (no começo da vez quase toda Personagem dá para invocar, e a mão inteira acendia).
    if (lc === 'mao' && !S.batalha) return S.fase === 'principal' && (c.tipo === 'parente' ? !podeChamar(eu(), c) : c.tipo !== 'indireta' && !podeAtivarDaMao(eu(), c));
    return false;
  }
  const ehDano = c => c.fx === 'dano' || c.fx === 'pix' || c.fx === 'status' || c.fx === 'tigrinho';

  async function usarHab(c, quando, lista, evento) {
    for (const h of lista || habs(c)) {
      if ((!lista && h.quando !== quando) || !FX[h.fx]) continue;
      const P = J(c.dono);
      if (P.fora) return;
      const fonte = { ...h, nome: c.nome, uid: c.uid, dono: c.dono, fonte: c };
      let alvo;
      if (h.alvo) {
        if (!alvosPossiveis(P, h.alvo).length) continue;
        alvo = humano(P) ? await decidir(P, 'alvo', () => escolherAlvo(P, fonte), () => botAlvo(P, fonte)) : botAlvo(P, fonte);
        if (!alvo || alvo === CANCELA) continue;
      }
      log(`Efeito de ${c.nome}: ${h.texto || ''}`.replace(/: $/, '.'));
      flutuar(elDe(c) || elJog(P), 'Efeito!', 'info');
      if (S.nova) await habFx(c, h, P, alvo, evento);
      await causa(P, FX[h.fx], { carta: fonte, jogador: P, alvo, evento });
      for (const p of [].concat(h.mais || [])) if (!P.fora && FX[p.fx]) await causa(P, FX[p.fx], { carta: { ...fonte, ...p }, jogador: P, alvo });
      await render();
    }
  }
  // Lugares: contam os turnos do dono e soltam o efeito a cada "cada" turnos
  async function usarLugares(P) {
    for (const L of [...P.fundo]) {
      if (!L || L.moita || L.sub !== 'lugar' || !L.lugar || P.fora) continue;
      L.contador = (L.contador || 0) + 1;
      const prontos = efsLugar(L).filter(h => L.contador % (h.cada || 1) === 0);
      if (prontos.length) await usarHab(L, null, prontos);
      else await render();
    }
  }

  async function resolver(e) {
    const c = e.carta;
    if (e.daMao || habRapido(c)) {
      const f = e.daMao || fonteRapida(c), P = e.jogador;
      if (!e.daMao && (!noCampo(c) || c.moita)) { log(`${c.nome} saiu do campo: o efeito não aconteceu.`); await render(); return; }
      log(`${e.daMao ? 'Efeito da mão' : 'Efeito rápido'} de ${c.nome}: ${f.texto || ''}`.replace(/: $/, '.'));
      if (!(await habFx(c, f, P, e.alvo, e.evento)) && e.alvo) await raioFx(c, elAlvo(e));
      if (FX[f.fx]) await causa(e.jogador, FX[f.fx], { ...e, carta: f });
      for (const p of [].concat(f.mais || [])) if (!P.fora && FX[p.fx]) await causa(e.jogador, FX[p.fx], { ...e, carta: { ...f, ...p } });
      await render();
      return;
    }
    if (!(S.nova && await magiaFx(e)) && c.tipo !== 'parente' && c.sub !== 'lugar') await raioFx(c, elAlvo(e));
    await causa(e.jogador, FX[c.fx], e);
    for (const p of [].concat(c.mais || [])) if (!e.jogador.fora && FX[p.fx]) await causa(e.jogador, FX[p.fx], { ...e, carta: { ...c, ...p } });
    const P = e.jogador;
    // Setlist: conta os Truques que cada um ativou neste turno (a música vai crescendo)
    if (c.tipo === 'truque') { if (!S.setlist || S.setlist.turno !== S.turno) S.setlist = { turno: S.turno }; S.setlist[P.id] = (S.setlist[P.id] || 0) + 1; if (c.crescendo || P.mao.some(x => x.crescendo)) flutuar(elJog(P), `Crescendo: ${S.setlist[P.id]} Truque${S.setlist[P.id] > 1 ? 's' : ''}`, 'info'); est(P, 'truques'); await puxarPlateia(P); }
    if (c.sub === 'lugar' && local(c) && !P.fora) {
      const velho = !S.nova && P.fundo.find(x => x && x !== c && x.sub === 'lugar' && !x.moita); // v169: no duelo novo um Lugar não tira o outro
      if (velho) { log(`${P.nome} saiu de ${velho.nome}.`); paraCemiterio(velho); }
      const k = local(c) === 'fundo' ? -2 : espaco(P, P.fundo);
      if (k === -2) { Object.assign(c, { moita: false, contador: 0 }); log(`${P.nome} agora está em: ${c.nome}.`); }
      else if (k < 0) paraCemiterio(c);
      else { tirar(c); Object.assign(c, { moita: false, contador: 0 }); P.fundo[k] = c; log(`${P.nome} agora está em: ${c.nome}.`); }
    } else if (c.sub === 'equip' && local(c) && !P.fora) {
      const k = local(c) === 'fundo' ? -2 : espaco(P, P.fundo);
      if (k === -1 || !noCampo(e.alvo) || e.alvo.dono !== P.id) paraCemiterio(c);
      else if (k === -2) { Object.assign(c, { moita: false, equipado: e.alvo.uid }); log(`${e.alvo.nome} agora está com ${c.nome}.`); }
      else { tirar(c); Object.assign(c, { moita: false, equipado: e.alvo.uid }); P.fundo[k] = c; log(`${e.alvo.nome} agora está com ${c.nome}.`); }
    } else if (c.sub === 'continua' && local(c) && !P.fora) { // v166: fica para cima atrás, pelo prazo dela
      if (local(c) !== 'fundo') { const k = espaco(P, P.fundo); if (k < 0) paraCemiterio(c); else { tirar(c); P.fundo[k] = c; } }
      if (local(c) === 'fundo') { Object.assign(c, { moita: false, resta: c.prazo || null }); log(`${c.nome} fica no campo${c.prazo ? ` por ${c.prazo} turno${c.prazo > 1 ? 's' : ''} do adversário` : ''}.`); }
    } else if (local(c)) {
      await desfazerFx(c);
      if (local(c)) paraCemiterio(c);
    }
    await render();
  }

  /* ================= você ================= */
  // executa um comando (seu, de outra pessoa pela rede ou de um robô): é o mesmo caminho para todos
  async function rodar(P, cmd) {
    const c = cmd.c;
    if (cmd.a === 'termo') { await mexerTermo(P, cmd.d); return; } // v162: o controle do ar-condicionado
    if (cmd.a === 'duelista') { await usarDuelista(P, cmd.alvo); await soltarMomentos(); return; } // v162: a habilidade de duelista
    if (cmd.a === 'mover') { await mover(P, c, cmd.k); return; } // v162: desviar da casa marcada
    if (cmd.a !== 'encerrar' && !c) { console.warn('comando sem carta', cmd); return; }
    S.slotPref = cmd.k == null ? null : cmd.k;
    if (cmd.a === 'invocar') await invocar(P, c, !!cmd.moita, cmd.tribs || [], !!cmd.esp);
    else if (cmd.a === 'ativarMao') await ativarDaMao(P, c, cmd.alvo);
    else if (cmd.a === 'ativarCampo') await corrente({ carta: c, jogador: P, alvo: cmd.alvo });
    else if (cmd.a === 'baixar') await baixar(P, c);
    else if (cmd.a === 'atacar') await atacar(P, c, cmd.alvoJ, cmd.alvoC || null);
    else if (cmd.a === 'efeito') await usarEfeito(P, c);
    else if (cmd.a === 'posicao') await mudarPosicao(P, c);
    else if (cmd.a === 'casar') await casar(P, c, cmd.mats);
    else if (cmd.a === 'sincro') await sincronizar(P, c, cmd.mats);
    S.slotPref = null;
    await soltarMomentos();
  }
  // robô (ou você no modo ?robo): no online, a sua jogada automática também vai para a rede
  async function jogar(P, cmd) {
    if (humano(P)) cmd = await decidir(P, 'cmd', null, () => cmd);
    await rodar(P, cmd);
  }
  const valorMonstro = m => (m.moita ? 1300 : m.defesa ? def(m) : atk(m));

  // v166: o que o robô sabe das cartas novas (preenchido pelo regras-historia.js): quando usar na vez dele, quando responder e em quem mirar
  const BOT = { usar: {}, responder: {}, alvo: {} };
  function botAlvo(P, c, ev) {
    const L = alvosPossiveis(P, c.alvo, c);
    if (!L.length) return null;
    if (S.nova && BOT.alvo[c.fx]) { const a = BOT.alvo[c.fx](P, L, c, ev); if (a !== undefined) return a; }
    if (c.alvo === 'jogadorAdv') {
      if (ev && ev.de && ev.de !== P && !ev.de.fora) return ev.de;
      const dmg = c.n || 500;
      const mata = L.find(x => x.paciencia <= dmg);
      if (mata) return mata;
      return [...L].sort((a, b) => b.paciencia - a.paciencia + (sorte() - .5) * 400)[0];
    }
    if (c.fx === 'desafio') { const f = Math.max(0, ...P.monstros.filter(m => m && !m.moita).map(atk)); const ok = L.filter(m => atk(m) < f); return [...(ok.length ? ok : L)].sort((a, b) => atk(b) - atk(a))[0]; }
    if (c.fx === 'trocarAD') {
      // o seu que defende melhor do que ataca vira atacante; ou o atacante do adversário que tem pouca DEF
      if (ev && ev.tipo === 'ataque' && L.includes(ev.atacante) && def(ev.atacante) < atk(ev.atacante)) return ev.atacante;
      const meu = L.filter(m => m.dono === P.id && !m.defesa && m.def - m.atk >= 500).sort((a, b) => (b.def - b.atk) - (a.def - a.atk))[0];
      return meu || null;
    }
    if (c.alvo === 'parenteMeu') {
      if (ev && ev.tipo === 'ataque' && ev.alvo && ev.alvo.dono === P.id) return ev.alvo;
      return [...L].sort((a, b) => atk(b) - atk(a))[0];
    }
    return [...L].sort((a, b) => valorMonstro(b) - valorMonstro(a))[0];
  }

  function prejudica(P, elo) {
    const a = elo.alvo;
    if (a === P || (a && a.uid && a.dono === P.id)) return true;
    const ev = elo.evento;
    if (!ev) return false;
    if (ev.tipo === 'ataque' && ev.de === P) return true;
    if (ev.tipo === 'invocacao' && ev.de === P) return true;
    if (ev.tipo === 'ativacao' && ev.elo && ev.elo.jogador === P) return true;
    return false;
  }

  /* v166 · o robô da história não gasta tudo no primeiro ataque: usa no máximo uma resposta de batalha por turno (a não ser que vá
     perder o duelo), deixa passar golpe pequeno e, entre as respostas que servem, escolhe uma ao acaso. */
  function calmaHist(P, ev, cand) {
    if (ev.tipo !== 'ataque') return embaralhar([...cand]);
    const A = atk(ev.atacante), V = ev.alvo, leva = !V ? A : V.moita || V.defesa ? 0 : Math.max(0, A - atk(V)), letal = leva >= P.paciencia;
    if (letal) return embaralhar([...cand]);
    if (P.respondeuBatalha === S.turno) return [];
    const custa = !V ? A : V.moita ? 700 : A > valorMonstro(V) ? 500 + valorMonstro(V) * .5 : 0;
    if (custa < 700 || sorte() > (custa >= 1800 ? .8 : .55)) return cand.filter(c => c.tipo === 'parente'); // o efeito rápido de quem está no campo não custa carta
    return embaralhar([...cand]);
  }
  function botResponde(P, ev, cand) {
    if (S.nova) cand = calmaHist(P, ev, cand);
    for (const c0 of cand) {
      const c = fonteRapida(c0); // efeito rápido de Personagem: o robô pensa no efeito, não na carta
      let quer = false;
      if (S.nova && BOT.responder[c.fx]) {
        if (!BOT.responder[c.fx](P, ev, c)) continue;
        const alvo = c.alvo ? botAlvo(P, c, ev) : undefined;
        if (c.alvo && !alvo) continue;
        if (ev.tipo === 'ataque') P.respondeuBatalha = S.turno;
        return { carta: c0, jogador: P, alvo };
      }
      if (ev.tipo === 'ataque') {
        const A = atk(ev.atacante), V = ev.alvo ? valorMonstro(ev.alvo) : 0;
        const perde = !ev.alvo || ev.alvo.moita || A >= V;
        if (['anularAtaque', 'destruirAtacante', 'enfraquecerAtacante', 'refletir', 'encerrarBatalha', 'roubarAtacante'].includes(c.fx)) quer = (perde && (!ev.alvo ? A >= 700 : true)) || sorte() < .15;
        if (c.fx === 'buff' || c.fx === 'pizza') quer = !!ev.alvo && !ev.alvo.defesa && !ev.alvo.moita && A >= atk(ev.alvo) && atk(ev.alvo) + (c.n || 700) > A;
      }
      if (ev.tipo === 'invocacao' && (c.fx === 'destruirInvocado' || c.fx === 'devolverInvocado')) quer = atk(ev.carta) >= 1200 || sorte() < .4;
      if (ev.tipo === 'ataque' && c.fx === 'defesaAtacante') quer = true;
      // v142, Modo História
      if (ev.tipo === 'ataque' && c.fx === 'trocarAD') quer = !!ev.alvo && !ev.alvo.moita && !ev.alvo.defesa && def(ev.atacante) < atk(ev.alvo) && atk(ev.atacante) >= atk(ev.alvo);
      if (ev.tipo === 'ataque' && c.fx === 'blindar') quer = !!ev.alvo && !ev.alvo.moita && atk(ev.atacante) >= valorMonstro(ev.alvo);
      if (ev.tipo === 'invocacao' && (c.fx === 'adormecer' || c.fx === 'pedagio')) quer = atk(ev.carta) >= 1500 || sorte() < .3;
      if (ev.tipo === 'invocacao' && c.fx === 'enfraquecerInvocado') quer = true;
      if (ev.tipo === 'ataque' && c.fx === 'termo') quer = !!S.termo && S.termo.dono !== P.id;
      if (c.gatilho === 'livre' && !ehDano(c)) quer = (c.tipo === 'parente' && quer) || sorte() < .15;
      if (ev.tipo === 'ativacao' && c.fx === 'anularAtivacao') quer = prejudica(P, ev.elo) ? sorte() < .85 : sorte() < .08;
      if (ehDano(c)) quer = sorte() < .18;
      if (!quer) continue;
      const alvo = c.alvo ? botAlvo(P, c, ev) : undefined;
      if (c.alvo && !alvo) continue;
      if (ev.tipo === 'ataque') P.respondeuBatalha = S.turno;
      return { carta: c0, jogador: P, alvo };
    }
    return null;
  }

  function escolhaInvocacao(P) {
    let melhor = null;
    for (const c of P.mao) {
      if (c.tipo !== 'parente' || podeInvocar(P, c)) continue;
      const t = nTrib(c);
      const tribs = P.monstros.filter(Boolean).sort((a, b) => atk(a) - atk(b)).slice(0, t);
      if (tribs.some(x => atk(x) >= c.atk)) continue;
      const nota = c.atk - tribs.reduce((s, x) => s + atk(x), 0) * (S.nova ? .3 : .55) + sorte() * 150; // v183: sacrificava pouco, e os de 7 estrelas mofavam na mão
      if (!melhor || nota > melhor.nota) melhor = { c, tribs, nota };
    }
    if (!melhor) return null;
    const forte = Math.max(0, ...adversarios(P).flatMap(x => x.monstros.filter(m => m && !m.moita && !m.defesa).map(atk)));
    melhor.moita = melhor.c.atk < forte && melhor.c.def > melhor.c.atk;
    // Modo História: quem tem efeito ao ser virado ou em defesa costuma ir virado (para o efeito acontecer)
    if (S.nova && !melhor.moita && habs(melhor.c).some(h => h.quando === 'virar' || h.quando === 'defender') && sorte() < .7) melhor.moita = true;
    // Modo História: se este Personagem fecha uma Sincro com outro do mesmo nível já de cara para cima, entra de cara para cima
    if (S.nova && melhor.moita && (P.extra || []).some(F => F.nivel === (melhor.c.nivel || 4)) && P.monstros.some(m => serveSincro(m) && (m.nivel || 4) === (melhor.c.nivel || 4))) melhor.moita = false;
    return melhor;
  }

  // v183: o meu mais forte (que pode atacar) com n a mais de ATQ passa a vencer alguém, ou acaba com quem está sem Personagens
  function forcaVale(P, n) {
    const m = P.monstros.filter(x => x && !x.moita && !x.defesa && !x.atacou).sort((a, b) => atk(b) - atk(a))[0]; if (!m) return false;
    const A = atk(m);
    return adversarios(P).some(x => { const L = x.monstros.filter(Boolean), f = y => y.defesa ? def(y) : atk(y); return !L.length ? x.paciencia > A && x.paciencia <= A + n : L.some(y => !y.moita && f(y) >= A && f(y) < A + n && f(y) >= 1500); });
  }

  function alvoDeAtaqueBot(P, a) {
    const A = atk(a), c = coroa();
    let melhor = null;
    for (const x of adversarios(P)) {
      if (protegido(x, P)) continue;
      const isca = iscaDe(x), ms = isca ? [isca] : x.monstros.filter(Boolean);
      if (!isca && ms.length && passaDireto(a)) { const d = Math.floor(A / 2), n = d + (x.paciencia <= d ? 3000 : 0) + sorte() * 200; if (!melhor || n > melhor.n) melhor = { n, jog: x, carta: null }; }
      // com 3 ou mais, os robôs espalham os ataques: preferem o líder e evitam quem já apanhou nesta rodada (se não for para acabar com ele)
      const varios = vivos().length > 2;
      const bonus = (c === x ? (varios ? 600 : 250) : 0) + (x.paciencia <= A ? 2000 : 0) - (varios && x.paciencia > A ? 450 * x.atacadoPor.size + (x.paciencia < 3000 ? 300 : 0) : 0);
      if (!ms.length) { const n = A + bonus + sorte() * 300; if (!melhor || n > melhor.n) melhor = { n, jog: x, carta: null }; continue; }
      for (const m of ms) {
        let n = -1;
        if (m.moita) n = A >= 1500 ? 350 : -1;
        else if (m.defesa) n = A > def(m) ? 400 + (S.nova && perfura(a) ? A - def(m) : 0) : -1;
        else if (A > atk(m)) n = 300 + (A - atk(m)) + bonus * .5;
        if (n > 0) { n += sorte() * 250; if (!melhor || n > melhor.n) melhor = { n, jog: x, carta: m }; }
      }
    }
    return melhor;
  }

  /* v162: o robô e o termostato. A nota de um nível = o que dá para ganhar na Batalha deste turno (se ainda houver) menos o que o
     adversário consegue fazer na vez dele. Só muda se valer a pena. */
  function notaTermo(P, n, ataque) {
    const antes = S.termo.n; S.termo.n = n;
    try {
      const A = adversarios(P)[0]; if (!A) return 0;
      const meus = P.monstros.filter(Boolean), dele = A.monstros.filter(Boolean), desc = (a, b) => b - a;
      let v = 0;
      if (ataque) {
        const at = meus.filter(m => !m.moita && !m.defesa && !m.atacou).map(atk).sort(desc);
        const al = dele.map(m => ({ f: m.moita ? 1300 - TERMO.passo * n : m.defesa ? def(m) : atk(m), sobra: !m.moita && !m.defesa })).sort((a, b) => b.f - a.f);
        for (const f of at) { if (!al.length) { v += f; continue; } const i = al.findIndex(x => f > x.f); if (i >= 0) { v += 500 + (al[i].sobra ? f - al[i].f : 0); al.splice(i, 1); } }
      }
      const df = meus.map(m => (m.moita || m.defesa ? def(m) : atk(m))).sort(desc);
      for (const f of dele.map(atk).sort(desc)) { if (!df.length) { v -= f * .7; continue; } const i = df.findIndex(x => f > x); if (i >= 0) { v -= 420; df.splice(i, 1); } }
      return v;
    } finally { S.termo.n = antes; }
  }
  async function botTermo(P, ataque) {
    if (!S.termo || podeTermo(P, 0)) return;
    const op = [-1, 0, 1].filter(d => !d || !podeTermo(P, d)).map(d => ({ d, v: notaTermo(P, S.termo.n + d, ataque) + (d ? -120 : 0) + (d === clima(P) ? 60 : 0) })).sort((a, b) => b.v - a.v)[0];
    if (op && op.d) { await jogar(P, { a: 'termo', d: op.d }); await espera(300); }
  }
  /* v166 · o robô da história não enche mais a fileira de trás: baixa 1 ou 2 por turno, no máximo 3 viradas ao mesmo tempo, sem repetir
     o efeito, e guarda o resto na mão. A escolha muda de um turno para o outro. */
  async function botBaixa(P) {
    const viradas = () => P.fundo.filter(c => c && c.moita), limite = sorte() < .35 ? 1 : 2, teto = sorte() < .3 ? 2 : 3;
    const nota = c => (c.tipo === 'indireta' ? 1 : .2) + sorte();
    const L = P.mao.filter(c => c.tipo === 'indireta' || (c.tipo === 'truque' && c.sub === 'rapida')).sort((a, b) => nota(b) - nota(a));
    let n = 0;
    for (const c of L) {
      if (n >= limite || viradas().length >= teto || podeBaixar(P) || P.fundo.filter(x => !x).length <= 1) break;
      if (viradas().some(x => x.fx === c.fx) || (c.sub === 'continua' && P.fundo.some(x => x && x.id === c.id))) continue;
      await jogar(P, { a: 'baixar', c }); n++; await espera(350);
      if (P.fora || S.fim) return;
    }
  }
  async function botTurno(P) {
    const fora = () => P.fora || S.fim;
    await espera(500);
    // Lugar
    for (const c of P.mao.filter(x => x.sub === 'lugar')) {
      if (!temJogada()) break;
      const lug = P.fundo.filter(x => x && x.sub === 'lugar' && !x.moita);
      if (S.nova ? lug.length > 2 || lug.some(x => x.id === c.id) || P.fundo.filter(x => !x).length < 3 : lug.length) { if (S.nova) continue; break; }
      if (podeAtivarDaMao(P, c)) break;
      if (sorte() < .75) { await jogar(P, { a: 'ativarMao', c }); await espera(400); break; }
    }
    if (fora()) return;
    // v162, Modo História: o Truque que libera o sacrifício (O Ritual da Senha, O Atalho da Milena) vem antes da Invocação, quando
    // há alguém forte na mão para chamar (antes o robô nunca usava)
    if (S.nova && P.monstros.includes(null) && (!cfg.invocacoes || S.invocacoes < cfg.invocacoes)) {
      const c = P.mao.find(x => x.tipo === 'truque' && x.fx === 'semSacrificio');
      if (c && S.semTrib !== S.turno && !podeAtivarDaMao(P, c) && P.mao.some(x => x.tipo === 'parente' && (x.nivel || 0) >= 5)) { await jogar(P, { a: 'ativarMao', c }); await espera(400); if (fora()) return; }
    }
    // Invocação
    while (temJogada() && (!cfg.invocacoes || S.invocacoes < limInvocar())) {
      const inv = escolhaInvocacao(P);
      if (!inv) break;
      await jogar(P, { a: 'invocar', c: inv.c, moita: inv.moita, tribs: inv.tribs });
      await espera(450);
      if (fora()) return;
    }
    // Chamado (Invocação Especial)
    for (const c of [...P.mao].sort((a, b) => b.atk - a.atk)) {
      if (!P.mao.includes(c) || podeChamar(P, c)) continue;
      await jogar(P, { a: 'invocar', c, moita: false, tribs: [], esp: true }); await espera(450);
      if (fora()) return;
      break;
    }
    // Truques da mão
    for (const c of [...P.mao]) {
      if (!temJogada()) break;
      if (c.tipo !== 'truque' || c.sub === 'lugar' || !P.mao.includes(c)) continue;
      if (S.nova && podeAtivarDaMao(P, c)) continue;
      let usar = false;
      if (c.sub === 'equip') {
        if (podeAtivarDaMao(P, c)) continue;
        const ms = P.monstros.filter(m => m && !m.moita && !P.fundo.some(L => L && L.equipado === m.uid));
        const m = c.equip.semAtaque ? [...ms].sort((a, b) => atk(a) - atk(b))[0] : [...ms].sort((a, b) => atk(b) - atk(a))[0];
        if (!m || sorte() < .3) continue;
        await jogar(P, { a: 'ativarMao', c, alvo: m }); await espera(400); continue;
      }
      if (c.fx === 'comprar' || c.fx === 'comprar2') usar = true;
      if (c.fx === 'combustivel') usar = (P.combustivel || 0) < 7;
      if (c.fx === 'cobranca') usar = adversarios(P).some(x => x.mao.length >= 3);
      if (c.fx === 'termo') usar = !!S.termo && (c.max ? S.termo.n !== TERMO.max * clima(P) : S.termo.dono !== P.id);
      if (c.fx === 'curar') usar = P.paciencia <= (S.pacInicio || cfg.paciencia) - (c.n || 1000);
      if (c.fx === 'cem') usar = true;
      if (c.fx === 'resgatar') usar = P.cemiterio.some(x => x.tipo === 'parente' && !x.fusao && !x.sincro && x.atk >= 1200);
      if (c.fx === 'destruir') usar = alvosPossiveis(P, 'parenteAdv').some(m => valorMonstro(m) >= 1200);
      if (ehDano(c)) usar = sorte() < .5;
      if (c.fx === 'coroa') { const k = coroa(); usar = !!k && k !== P; }
      if (c.fx === 'enfraquecer') usar = sorte() < .4;
      if (c.fx === 'controlar') usar = P.monstros.includes(null);
      if (c.fx === 'acelerar') usar = sorte() < .25;
      if (c.fx === 'buscar') usar = true;
      if (c.fx === 'd20') usar = true;
      if (c.fx === 'hiperespaco') usar = (P.combustivel || 0) >= 2;
      if (c.fx === 'devolver') usar = alvosPossiveis(P, 'parenteAdv').some(m => valorMonstro(m) >= 1500);
      if (c.fx === 'enfraquecerTodos') usar = adversarios(P).some(x => x.monstros.some(Boolean)) && sorte() < .6;
      if (c.fx === 'invocarDoBaralho') usar = P.monstros.includes(null);
      if (c.fx === 'cartorio') usar = !podeAtivarDaMao(P, c);
      if (c.fx === 'chamarNome') usar = P.monstros.includes(null);
      // v142, Modo História
      if (c.fx === 'abraco') usar = !semAtaque() && P.monstros.filter(m => m && !m.moita && !m.defesa).length >= 2 && sorte() < .8;
      if (c.fx === 'blindar' || c.fx === 'trocarAD') usar = false; // ficam baixadas, para responder
      if (c.fx === 'chamarIguais') usar = P.monstros.includes(null) && P.monstros.some(m => m && !m.moita && !m.sincro && P.baralho.some(x => x.tipo === 'parente' && (x.nivel || 4) === (m.nivel || 4) && (x.nivel || 4) <= 4));
      if (c.fx === 'semBatalha') usar = adversarios(P).some(x => x.semBatalha !== proximaVez(x) && x.monstros.filter(m => m && !m.moita).reduce((t, m) => t + atk(m), 0) >= 2000) && sorte() < .8;
      if (c.fx === 'roubarCemiterio') usar = P.monstros.includes(null) && adversarios(P).some(x => x.cemiterio.some(m => m.tipo === 'parente' && !m.fusao && !m.sincro && m.atk >= 1400));
      if (c.fx === 'emprestar') usar = !semAtaque() && P.monstros.includes(null) && alvosPossiveis(P, 'parenteAdv').some(m => atk(m) >= 1500);
      if (c.fx === 'desafio') { const f = Math.max(0, ...P.monstros.filter(m => m && !m.moita).map(atk)); usar = alvosPossiveis(P, 'parenteAdv').some(m => atk(m) < f && atk(m) >= 1200); }
      if (c.fx === 'buffAttr') usar = P.monstros.some(m => m && !m.moita && m.attr === c.alvoAttr) && sorte() < .7;
      if (c.fx === 'perder') usar = P.paciencia > (c.n || 300) + 1500;
      if (c.fx === 'reviver') usar = P.monstros.includes(null) && P.cemiterio.some(x => x.tipo === 'parente' && !x.fusao && !x.sincro && x.atk >= 1500);
      if (c.fx === 'destruirFundoAdv') usar = adversarios(P).some(x => x.fundo.filter(Boolean).length >= Math.min(2, c.n || 1));
      if (c.fx === 'destruirTodosAdv') usar = adversarios(P).reduce((n, x) => n + x.monstros.filter(Boolean).length, 0) >= 2 && P.paciencia > ((c.mais && c.mais.n) || 0) + 1000;
      if (c.fx === 'controlar' && c.alvo) usar = P.monstros.includes(null) && alvosPossiveis(P, c.alvo).some(m => valorMonstro(m) >= 1400);
      // v183: a força a mais entra quando faz vencer uma luta que não dava (ou quando acaba com o adversário), e quem prende segura o mais forte
      if (c.fx === 'buff' && c.alvo === 'parenteMeu') usar = !semAtaque() && forcaVale(P, c.n || 700);
      if (c.fx === 'prender' && c.alvo === 'parenteAdv') usar = alvosPossiveis(P, 'parenteAdv').some(m => !m.moita && atk(m) >= 1500);
      if (S.nova && BOT.usar[c.fx]) usar = !!BOT.usar[c.fx](P, c);
      if (!usar) continue;
      const alvo = c.alvo ? botAlvo(P, c) : undefined;
      if (c.alvo && !alvo) continue;
      await jogar(P, { a: 'ativarMao', c, alvo });
      await espera(400);
      if (fora()) return;
    }
    // Cartas viradas no campo que já dá para usar
    for (const c of [...P.fundo]) {
      if (!c || !c.moita || c.baixadaTurno >= S.turno) continue;
      if (ehDano(c)) {
        const alvo = botAlvo(P, c);
        if (alvo) { await jogar(P, { a: 'ativarCampo', c, alvo }); await espera(400); if (fora()) return; }
      }
    }
    // v166, Modo História: "Traz Mais Um!" e afins deixam invocar de novo depois dos Truques
    while (S.nova && S.invocacoes < limInvocar() && S.invExtra && S.invExtra.turno === S.turno) {
      const inv = escolhaInvocacao(P); if (!inv) break;
      await jogar(P, { a: 'invocar', c: inv.c, moita: inv.moita, tribs: inv.tribs }); await espera(450);
      if (fora()) return;
    }
    // Baixar Indiretas e Truques Rápidos
    if (S.nova) { await botBaixa(P); if (fora()) return; }
    else for (const c of [...P.mao]) {
      if (podeBaixar(P)) break;
      if (c.tipo === 'indireta' || (c.tipo === 'truque' && c.sub === 'rapida')) { await jogar(P, { a: 'baixar', c }); await espera(350); }
    }
    // Casamento: se tem os noivos no campo, quase sempre casa (a fusão mais forte primeiro)
    const pesoF = F => F.atk + (F.mundo ? 350 : 0) + sorte() * 400; // v183: as do lugar primeiro, e nem sempre a mesma
    for (const F of P.cartorio.map(F => [F, pesoF(F)]).sort((a, b) => b[1] - a[1]).map(x => x[0])) {
      if (podeCasar(P, F) || sorte() < .15) continue;
      await jogar(P, { a: 'casar', c: F, mats: materiais(P, F) }); await espera(450);
      if (fora()) return;
    }
    // Sincro: troca dois Personagens iguais pela Sincro quando ela é mais forte que os dois
    for (const F of [...(P.extra || [])].sort((a, b) => !!b.pede - !!a.pede || b.atk - a.atk)) { // v169: as de dupla primeiro
      const ms = materiaisSincro(P, F);
      if (!ms || podeSincro(P, F) || F.atk < Math.max(...ms.map(atk)) + (F.nivel <= 2 ? 300 : 600) || sorte() < .1) continue;
      await jogar(P, { a: 'sincro', c: F, mats: ms }); await espera(450);
      if (fora()) return;
    }
    // Efeitos de Personagem que dá para ativar
    for (const m of [...P.monstros]) {
      if (!m || podeUsarEfeito(m) || sorte() < .2) continue;
      await jogar(P, { a: 'efeito', c: m }); await espera(350);
      if (fora()) return;
    }
    if (S.evento || P.duelista) { await botCapitulo(P); if (fora()) return; }
    if (S.termo && !semAtaque() && !travaBatalha(P)) { await botTermo(P, true); if (fora()) return; }
    // v178: quem ficou em defesa (ou virado) e tem quem vencer vai para o ataque. O robô nunca mudava de posição, e o duelo podia empacar
    if (!semAtaque() && !travaBatalha(P)) for (const m of [...P.monstros]) {
      if (!m || !noCampo(m) || !m.defesa || m.ficha || podeMudar(m) || tetoDe(P, m) || presoNaRede(m)) continue;
      if (atk(m) < 1000 || (def(m) > atk(m) + 400 && habs(m).some(h => h.fx === 'provoca')) || !alvoDeAtaqueBot(P, m)) continue;
      await jogar(P, { a: 'posicao', c: m }); await espera(350); if (fora()) return;
    }
    // Batalha
    if (!semAtaque() && !travaBatalha(P)) {
      await espera(350);
      for (const a of [...P.monstros]) {
        if (fora() || travaBatalha(P)) return;
        for (let v = 0; v < (S.nova ? 2 : 1); v++) { // v166: quem ataca duas vezes no turno
          if (fora() || travaBatalha(P)) return;
          if (!a || !noCampo(a) || a.defesa || a.atacou) break;
          if (S.nova && (a.preso >= S.turno || tetoDe(P, a) || presoNaRede(a))) break;
          const t = alvoDeAtaqueBot(P, a);
          if (!t) break;
          await jogar(P, { a: 'atacar', c: a, alvoJ: t.jog, alvoC: t.carta });
          await espera(450);
        }
      }
    }
    if (S.termo && !fora()) await botTermo(P, false); // depois da Batalha: arruma a temperatura para a vez do outro
    await espera(300);
  }

  /* ================= v162 · jogabilidade própria do Modo História =================
     1. Acontecimento do capítulo: S.evento = { fx, nome, ico, cada, texto, em }. A cada N turnos (N ímpar, para cair ora na vez
        de um, ora na do outro) o lugar faz alguma coisa, igual para os dois lados e anunciada antes. Nenhum tira a última Paciência.
     2. Habilidade de duelista: P.duelista = { nome, texto, fx, custo, carga, usada }. Carrega com a Paciência que você perde e
        vale uma vez por duelo, na sua Fase Principal.
     3. Desviar (só na chuva de meteoros): uma vez por turno, um Personagem seu muda para uma casa vazia do lado dele. */
  const marcadas = P => (S && S.evento && S.evento.marcas && S.evento.marcas[P.id]) || [];
  const faltaEvento = () => (S && S.evento ? S.evento.em - S.turno : 0);
  // o lugar machuca, mas não decide o duelo: sempre sobra 100
  const danoLugar = async (X, n) => dano(X, Math.max(0, Math.min(n, X.paciencia - 100)));
  const maisForte = L => L.filter(Boolean).sort((a, b) => valorMonstro(b) - valorMonstro(a))[0];
  const emCampo = () => vivos().flatMap(X => X.monstros.filter(Boolean));
  const EVENTOS = {
    // ---------- campanha 1 ----------
    rodada: async E => { for (const X of vivos()) await comprar(X, E.n || 1); },
    esfinge: async () => {
      const [a, b] = [...vivos()].sort((x, y) => y.paciencia - x.paciencia);
      if (!b || a.paciencia === b.paciencia) { log(nome('Empate na Paciência: a Tia Bibia perguntou para os dois.')); for (const X of vivos()) await danoLugar(X, 200); return; }
      log(`${a.nome} está na frente: a pergunta foi para ${a.nome}.`); await danoLugar(a, 300); if (!b.fora) await comprar(b, 1);
    },
    ronda: async () => {
      const L = emCampo().filter(m => m.moita);
      if (!L.length) { log(nome('O Heitor passou com a tocha e não achou ninguém escondido.')); return; }
      for (const m of L) { m.moita = false; m.defesa = true; } som.virar();
      log(`A tocha iluminou: ${L.map(m => m.nome).join(', ')}.`); await render(); await espera(500);
      for (const m of L) if (noCampo(m)) await usarHab(m, 'virar');
    },
    todosPerdem: async E => { for (const X of vivos()) await danoLugar(X, E.n || 300); },
    solavanco: async () => { for (const X of vivos()) { if (X.mao.length) await FX.descartarMeu({ jogador: X, carta: { n: 1 } }); await comprar(X, 1); } },
    boleto: async E => { for (const X of vivos()) if (X.mao.length) await danoLugar(X, (E.n || 100) * X.mao.length); },
    roteador: async () => {
      for (const X of vivos()) {
        const L = X.baralho.filter(c => c.tipo === 'truque'); if (!L.length) { log(`${X.nome} não tinha mais Truque no baralho.`); continue; }
        const c = L[Math.floor(sorte() * L.length)]; X.baralho.splice(X.baralho.indexOf(c), 1); X.mao.push(c);
        log(X.id === EU ? `Você baixou ${c.nome}.` : `${X.nome} baixou 1 Truque.`);
      }
      await render();
    },
    escuro: async () => { S.escuro = S.turno; log('Neste turno ninguém responde: nem Indireta, nem Truque Rápido, nem efeito rápido.'); },
    torcida: async E => {
      const [a, b] = [...vivos()].sort((x, y) => x.paciencia - y.paciencia);
      if (!b || a.paciencia === b.paciencia) { log(`Está empatado: a ${E.fx === 'rodadacana' ? 'bodega' : 'praça'} torceu para os dois.`); for (const X of vivos()) await curar(X, 200); return; }
      log(`A ${E.fx === 'rodadacana' ? 'bodega' : 'praça'} torceu para ${a.nome}, que está atrás.`); await curar(a, E.n || 600);
    },
    // ---------- campanha 3 (a banda) ----------
    // o vizinho bate na parede: o mais forte de cada lado abaixa o volume
    vizinho: async () => {
      const L = vivos().map(X => X.monstros.filter(m => m && !m.moita && !m.defesa).sort((a, b) => atk(b) - atk(a))[0]).filter(Boolean);
      if (!L.length) { log('Não tinha ninguém em ataque: ninguém precisou se sentar.'); return; }
      for (const m of L) m.defesa = true; som.posicao(); log(`Foi para a defesa: ${L.map(m => m.nome).join(' e ')}.`); await render();
    },
    // o técnico achou o cabo: o último Truque do Cemitério de cada um volta para a mão
    cabo: async () => {
      for (const X of vivos()) {
        const c = [...X.cemiterio].reverse().find(x => x.tipo === 'truque' && x.sub !== 'lugar'); if (!c) { log(`${X.nome} não tinha Truque no Cemitério: comprou 1 carta.`); await comprar(X, 1); continue; }
        tirar(c); X.mao.push(c); log(`${c.nome} voltou para a mão de ${X.nome}.`);
      }
      await render();
    },
    // a van fez a curva: 1 carta sorteada da mão de cada um cai na mochila do outro
    malas: async () => {
      const [a, b] = vivos(); if (!b || !a.mao.length || !b.mao.length) { log('Alguém estava sem carta na mão: nada trocou de lado.'); return; }
      const x = a.mao[Math.floor(sorte() * a.mao.length)], y = b.mao[Math.floor(sorte() * b.mao.length)];
      tirar(x); tirar(y); x.dono = b.id; y.dono = a.id; b.mao.push(x); a.mao.push(y);
      log(a.id === EU ? `Você perdeu ${x.nome} e ficou com ${y.nome}.` : b.id === EU ? `Você perdeu ${y.nome} e ficou com ${x.nome}.` : 'As mãos trocaram 1 carta.'); await render();
    },
    retoque: async E => { for (const X of vivos()) await curar(X, (E.n || 200) * Math.max(1, X.monstros.filter(m => m && !m.moita).length)); },
    comanda: async E => { for (const X of vivos()) { const n = X.monstros.filter(Boolean).length; if (n) await danoLugar(X, (E.n || 150) * n); else log(`${X.nome} estava sem ninguém na mesa: não pagou nada.`); } },
    contrato: async E => { for (const X of vivos()) await FX.espiarTopo({ jogador: X, carta: { nome: E.nome, n: E.n || 3 } }); },
    // a plateia puxa para quem está atrás na Paciência
    raul: async E => {
      const [a, b] = [...vivos()].sort((x, y) => x.paciencia - y.paciencia);
      if (!b || a.paciencia === b.paciencia) { log('Metade pediu Raul, metade pediu a outra. A plateia ficou onde estava.'); return; }
      await puxarPlateia(a, E.n || 2);
    },
    apagao: async () => { await FX.apagaTudo({}); },
    // o síndico multa quem está fazendo mais barulho
    sindico: async E => {
      const X = vivos().find(x => plateia(x) > 0); if (!X) { log('Estava tudo quieto: o síndico multou os dois, por precaução.'); for (const Y of vivos()) await danoLugar(Y, 200); return; }
      const n = plateia(X); log(`O barulho vinha do lado de ${X.nome}.`); S.plateia.n = 0; await danoLugar(X, (E.n || 300) * n); await render();
    },
    // ---------- campanha 4 (Russópolis) ----------
    // o alarme do museu pega o lado que está mais cheio
    laser: async () => {
      const [a, b] = [...vivos()].sort((x, y) => y.monstros.filter(Boolean).length - x.monstros.filter(Boolean).length), n = X => X.monstros.filter(Boolean).length;
      if (!b || n(a) === n(b)) { log('Os dois encostaram no laser.'); for (const X of vivos()) await danoLugar(X, 200); return; }
      log(`${a.nome} tinha mais gente na sala: o alarme tocou desse lado.`); await danoLugar(a, 400);
    },
    vento: async E => {
      const L = emCampo().filter(m => !m.moita).sort((x, y) => atk(y) - atk(x)); if (L.length < 2 || atk(L[0]) === atk(L[L.length - 1])) { log(E.fx === 'jumentada' ? 'O jumento olhou para todo mundo e continuou sentado.' : 'O vento passou e só levou a roupa do varal.'); return; }
      const a = L[0], b = L[L.length - 1]; a.buffAtk -= 500; b.buffAtk += 500; flutuar(elDe(a), '−500 ATQ', 'dano'); flutuar(elDe(b), '+500 ATQ', 'cura');
      log(`${E.fx === 'jumentada' ? 'O jumento' : 'O vento'} segurou ${a.nome} (−500 de ATQ) e empurrou ${b.nome} (+500 de ATQ) até o fim do turno.`); await render();
    },
    freio: async () => { for (const X of vivos()) await comprar(X, 1); S.fimBatalha = S.turno; log('Todo mundo caiu para a frente: ninguém ataca neste turno.'); await render(); },
    frasco: async E => {
      const mi = E.fx === 'miragem';
      const L = vivos().map(X => X.monstros.filter(m => m && !m.moita).sort((a, b) => atk(b) - atk(a))[0]).filter(Boolean); if (!L.length) { log(mi ? 'O lago estava lá, mas ninguém foi beber.' : 'O frasco caiu no chão e ninguém bebeu.'); return; }
      for (const m of L) { const n = sorte() < .5 ? 800 : -400; m.buffAtk += n; flutuar(elDe(m), n > 0 ? '+800 ATQ' : '−400 ATQ', n > 0 ? 'cura' : 'dano'); log(n > 0 ? `${m.nome} bebeu ${mi ? 'água de verdade' : 'o frasco certo'}: +800 de ATQ até o fim do turno.` : `${m.nome} bebeu detergente: −400 de ATQ até o fim do turno.`); }
      await render();
    },
    pastel: async () => { for (const X of vivos()) { await danoLugar(X, 200); if (!X.fora) await comprar(X, 1); } },
    combinacao: async E => {
      for (const X of vivos()) {
        const L = X.baralho.slice(-2).reverse(); if (!L.length) continue;
        for (const c of L) paraCemiterio(c); som.cemiterio(L.length); log(`${['cavaram', 'escavacao'].includes(E.fx) ? `No buraco de ${X.nome} tinha coisa` : `A gaveta de ${X.nome} abriu`}: ${L.map(c => c.nome).join(' e ')} foi para o Cemitério.`);
        if (L.some(c => c.tipo === 'parente')) await curar(X, 400);
      }
      await render();
    },
    raio: async E => {
      const L = emCampo().filter(m => !m.moita); if (!L.length) { log(E.fx === 'atolou' ? 'O piche fez "blup". Não tinha ninguém para puxar.' : E.fx === 'lustre' ? 'Pingou no chão. Ninguém se molhou.' : E.fx === 'clarao' ? 'A luz passou e não pegou ninguém.' : 'O raio caiu na antena. Sorte de todo mundo.'); return; }
      const n = Math.max(...L.map(m => m.nivel || 4)), A = L.filter(m => (m.nivel || 4) === n);
      for (const m of A) { m.buffAtk -= 1000; flutuar(elDe(m), '−1000 ATQ', 'dano'); } log(`${E.fx === 'atolou' ? 'O piche puxou quem pesava mais' : E.fx === 'lustre' ? 'O lustre pingou em quem estava mais alto' : E.fx === 'clarao' ? 'A luz do farol pegou o mais alto' : 'O raio procurou o mais alto'}: ${A.map(m => m.nome).join(', ')} perdeu 1000 de ATQ até o fim do turno.`); await render();
    },
    calda: async E => { for (const X of vivos()) { const n = Math.min(800, 100 * X.cemiterio.filter(c => c.tipo === 'parente').length); if (n) await curar(X, n); else log(`${X.nome} não tinha ninguém no Cemitério para ${E.fx === 'chuvaestrelas' ? 'lembrar' : 'a calda trazer'}.`); } },
    lava: async () => { for (const X of vivos()) { await danoLugar(X, 300); await acenderSinal(X, 1); } },
    // ---------- campanha 2 ----------
    sobremesa: async () => { for (const X of vivos()) if (!S.termo || S.termo.dono !== X.id) await comprar(X, 1); },
    meteoros: async () => {
      const L = vivos().flatMap(X => marcadas(X).map(k => X.monstros[k]).filter(Boolean));
      if (L.length) await destruir(...L); else log('As pedras passaram direto: não tinha ninguém nas casas marcadas.');
    },
    porta: async E => {
      const L = vivos().map(X => X.monstros.filter(m => m && !m.moita && !m.sincro).sort((a, b) => atk(a) - atk(b))[0]).filter(Boolean);
      if (!L.length) { log(['escorregou', 'inclinou'].includes(E.fx) ? 'Ninguém escorregou desta vez.' : E.fx === 'caronaptero' ? 'A mãe passou e não achou ninguém para levar.' : 'A porta abriu e não puxou ninguém.'); return; }
      for (const m of L) await FX.devolverInvocado({ evento: { carta: m } });
    },
    gravidade: async () => {
      const L = emCampo().filter(m => !m.moita); if (!L.length) { log('Não tinha ninguém no campo para virar.'); return; }
      for (const m of L) m.defesa = !m.defesa; som.posicao(); log('Quem estava em ataque foi para a defesa, e quem estava em defesa foi para o ataque.'); await render();
    },
    reator: async E => { for (const X of vivos()) await FX.combustivel({ jogador: X, carta: { n: E.n || 1 } }); },
    colo: async () => {
      for (const X of vivos()) {
        const b = X.monstros.find(m => m && !m.moita && m.attr === 'bicho');
        if (b) { log(`A Gata Mãe deitou no colo de ${X.nome} (${b.nome} pediu).`); await comprar(X, 1); } else { log(`${X.nome} não tinha nenhum Bicho no campo: levou uma patada.`); await danoLugar(X, 300); }
      }
    },
    computador: async () => {
      const D = S.termo && S.termo.dono != null ? J(S.termo.dono) : null; if (!D) { log('Ninguém estava com o controle: o computador ficou esperando.'); return; }
      await mudarTermo(S.termo.n + clima(D), D);
    },
    puxao: async () => {
      const L = vivos().map(X => X.fundo.filter(Boolean).sort((a, b) => (b.moita ? 1 : 0) - (a.moita ? 1 : 0))[0]).filter(Boolean);
      if (!L.length) { log('Não tinha nada solto na fila de trás.'); return; }
      await Promise.all(L.map(c => estilhacar(elDe(c), c)));
      log(`Foi embora: ${L.map(c => c.nome).join(' e ')}.`); for (const c of L) paraCemiterio(c); som.cemiterio(L.length); await render();
    },
    hino: async E => {
      const L = emCampo().filter(m => m.defesa || m.moita), V = L.filter(m => m.moita); if (!L.length) { log('Já estava todo mundo de pé.'); return; }
      for (const m of L) { m.moita = false; m.defesa = false; } som.posicao(); log(`${E.fx === 'refrao' ? 'Levantou para dançar' : E.fx === 'rexcantou' ? 'Pulou da cama' : 'De pé para o hino'}: ${L.map(m => m.nome).join(', ')}.`); await render();
      for (const m of V) if (noCampo(m)) await usarHab(m, 'virar');
    },
  };
  // ---------- campanha 5 (a Vila do Cafezinho): a mesma conta de um acontecimento que já existe, com a cena desta era ----------
  Object.assign(EVENTOS, { chaleira: EVENTOS.rodada, neblina: EVENTOS.escuro, balanco: EVENTOS.gravidade, prova: EVENTOS.contrato, pechincha: EVENTOS.malas, banho: EVENTOS.retoque, correnteza: EVENTOS.puxao, cuspida: EVENTOS.todosPerdem, sinotemplo: EVENTOS.vizinho });
  // ---------- campanha 6 (o Mar de Domingo): também sem conta nova, só a cena e o texto do registro mudam ----------
  Object.assign(EVENTOS, { peixefrito: EVENTOS.pastel, cavaram: EVENTOS.combinacao, assombrado: EVENTOS.cabo, comandamar: EVENTOS.comanda, refrao: EVENTOS.hino, clarao: EVENTOS.raio, escorregou: EVENTOS.porta, tentaculo: EVENTOS.solavanco,
    semvento: async () => { for (const X of vivos()) await comprar(X, 1); S.fimBatalha = S.turno; log('As velas murcharam: ninguém ataca neste turno.'); await render(); } });
  // ---------- campanha 7 (o Oeste do Meio-Dia): contas que já existem, com a cena e o texto do registro daqui ----------
  Object.assign(EVENTOS, { rodadacana: EVENTOS.torcida, apito: EVENTOS.freio, miragem: EVENTOS.frasco, jumentada: EVENTOS.vento, desabou: EVENTOS.puxao, bolafeno: EVENTOS.malas, sombraandou: EVENTOS.gravidade, badalada: EVENTOS.escuro, pingou: EVENTOS.retoque });
  // ---------- campanha 8 (o Inverno de Cem Domingos): duas contas novas, e o resto com a cena e o texto do registro daqui ----------
  Object.assign(EVENTOS, { chocolate: EVENTOS.pastel, patinou: EVENTOS.vizinho, nevecobriu: EVENTOS.apagao, inclinou: EVENTOS.porta, memoria: EVENTOS.cabo, lustre: EVENTOS.raio, pedidoaurora: EVENTOS.contrato,
    // cada um perde por Personagem para cima no campo dos outros (contado antes de a primeira bola acertar)
    guerradeneve: async E => {
      const V = vivos(), n = V.map(X => V.filter(Y => Y !== X).reduce((t, Y) => t + Y.monstros.filter(m => m && !m.moita).length, 0)); if (!n.some(Boolean)) { log('Ninguém tinha quem jogasse: as bolas de neve derreteram na mão.'); return; }
      for (let i = 0; i < V.length; i++) if (n[i]) await danoLugar(V[i], (E.n || 100) * n[i]);
    },
    // cobre quem está com mais frio e descobre o outro
    cobertorcurto: async E => {
      const L = [...vivos()].sort((x, y) => x.paciencia - y.paciencia), a = L[0], b = L[L.length - 1];
      if (!b || a.paciencia === b.paciencia) { log('Os dois puxaram com a mesma força: o cobertor ficou no meio.'); for (const X of vivos()) await curar(X, 200); return; }
      log(`O cobertor cobriu ${a.nome} e descobriu ${b.nome}.`); await curar(a, E.n || 500); await danoLugar(b, 300);
    } });
  // ---------- campanha 9 (a Idade da Segunda-Feira): uma conta nova, e o resto com a cena e o texto do registro daqui ----------
  Object.assign(EVENTOS, { rexcantou: EVENTOS.hino, manadapassou: EVENTOS.puxao, atolou: EVENTOS.raio, caronaptero: EVENTOS.porta, rodadesceu: EVENTOS.gravidade, escavacao: EVENTOS.combinacao, horadescanso: EVENTOS.vizinho, chuvaestrelas: EVENTOS.calda,
    // o susto custa Paciência a cada um e acorda o mais forte de cada lado
    solucou: async E => {
      for (const X of vivos()) await danoLugar(X, E.n || 200);
      const L = vivos().map(X => X.monstros.filter(m => m && !m.moita).sort((a, b) => atk(b) - atk(a))[0]).filter(Boolean); if (!L.length) { log('Não tinha ninguém no campo para levar o susto.'); return; }
      for (const m of L) { m.buffAtk += 500; flutuar(elDe(m), '+500 ATQ', 'cura'); } log(`Levou um susto: ${L.map(m => m.nome).join(' e ')} ganhou 500 de ATQ até o fim do turno.`); await render();
    } });
  // ---------- campanha 10 (o Olimpo da Louça Suja): cinco contas novas, e o resto com a cena e o texto do registro daqui ----------
  Object.assign(EVENTOS, { pratosujo: EVENTOS.comanda, tampatrocada: EVENTOS.malas, oraculofalou: EVENTOS.contrato, espumou: EVENTOS.retoque,
    esqueci: async () => { for (const X of vivos()) await comprar(X, 1); S.fimBatalha = S.turno; log('Ninguém lembra por que estava brigando: neste turno ninguém ataca.'); await render(); },
    // a curva empurra quem está correndo e firma quem freou
    curvafechada: async () => {
      let n = 0; for (const X of vivos()) for (const m of X.monstros) { if (!m || m.moita) continue; n++; if (m.defesa) { m.defAte = { n: 400, ate: S.turno }; flutuar(elDe(m), '+400 DEF', 'cura'); } else { m.buffAtk = (m.buffAtk || 0) + 400; flutuar(elDe(m), '+400 ATQ', 'cura'); } }
      log(n ? 'A curva empurrou todo mundo: +400 de ATQ para quem está em ataque, +400 de DEF para quem está em defesa.' : 'A biga passou, e não tinha ninguém no campo.'); await render();
    },
    cavaloabriu: async () => { for (const X of vivos()) { if (X.monstros.includes(null)) await FX.fichas({ jogador: X, carta: { nome: 'Abriram a Portinha', qualFicha: 'ajudante', n: 1 } }); else log(`${X.nome} estava com o campo cheio: o soldadinho voltou para o cavalo.`); } },
    balanca: async () => {
      const V = vivos(), q = V.map(X => X.mao.length), alto = Math.max(...q), baixo = Math.min(...q);
      if (alto === baixo) { log('A balança ficou no meio: cada um compra 1 carta.'); for (const X of V) await comprar(X, 1); return; }
      for (const [i, X] of V.entries()) { if (q[i] === alto) await FX.descartarMeu({ jogador: X, carta: { n: 1 } }); else if (q[i] === baixo) await comprar(X, 1); }
    },
    goteira: async () => { for (const X of vivos()) { const n = Math.min(6, X.cemiterio.filter(c => c.tipo === 'parente').length); if (n) await danoLugar(X, 100 * n); else log(`${X.nome} não tinha ninguém no Cemitério: não pingou nada.`); } },
  });
  // o que precisa ser sabido antes (as casas que os meteoros vão acertar)
  function prepararEvento() {
    const E = S.evento; if (E.fx !== 'meteoros') return;
    E.marcas = {};
    for (const X of S.jogadores) E.marcas[X.id] = embaralhar(X.monstros.map((_, i) => i)).slice(0, E.n || 2);
  }
  async function tocarEvento(P) {
    const E = S.evento; if (S.turno !== E.em) return;
    log(`${E.nome}: ${E.texto}`);
    await eventoFx(E, 'antes', P);
    await EVENTOS[E.fx](E, P);
    E.em = S.turno + E.cada; E.vezes = (E.vezes || 0) + 1;
    if (!S.fim) { prepararEvento(); await eventoFx(E, 'depois', P); await render(); }
  }

  function podeMover(P, c) {
    if (!S || !S.evento || S.evento.fx !== 'meteoros') return 'Aqui não precisa';
    if (S.vez !== P.id || S.fase !== 'principal' || (S.batalha && P.id === EU)) return 'Só na sua Fase Principal';
    if (!c || !P.monstros.includes(c)) return 'Não está no seu campo';
    if (P.moveu === S.turno) return 'Já desviou neste turno';
    if (!P.monstros.includes(null)) return 'Não tem casa vazia';
    return '';
  }
  async function mover(P, c, k) {
    if (podeMover(P, c) || P.monstros[k] !== null) return;
    P.monstros[P.monstros.indexOf(c)] = null; P.monstros[k] = c; P.moveu = S.turno; est(P, 'desvios');
    log(`${P.nome} desviou ${c.moita && P.id !== EU ? 'um Personagem virado' : c.nome} para outra casa.`); som.posicao(); await render();
  }

  function carregarDuelista(P, n) {
    const D = P.duelista, era = D.carga; D.carga = Math.min(D.custo, era + n);
    if (era < D.custo && D.carga >= D.custo) { log(`${P.nome} já pode usar a habilidade: ${D.nome}.`); if (tela.duelistaPronto) tela.duelistaPronto(P, D); }
  }
  function podeDuelista(P) {
    const D = P && P.duelista;
    if (!D) return 'Sem habilidade';
    if (D.usada) return 'Já usou neste duelo';
    if (D.carga < D.custo) return `Carrega quando você perde ${D.custo} de Paciência`;
    if (S.vez !== P.id || S.fase !== 'principal' || (S.batalha && P.id === EU)) return 'Só na sua Fase Principal';
    if (D.alvo && !alvosPossiveis(P, D.alvo).length) return 'Sem alvo agora';
    return '';
  }
  async function usarDuelista(P, alvo) {
    if (podeDuelista(P)) return;
    const D = P.duelista, carta = { ...D, tipo: 'duelista', dono: P.id };
    D.usada = true; est(P, 'duelista'); log(`${P.nome} usou a habilidade de duelista, ${D.nome}: ${D.texto}`);
    await duelistaFx(P, D, alvo);
    await causa(P, FX[D.fx], { carta, jogador: P, alvo });
    for (const p of [].concat(D.mais || [])) if (!P.fora && FX[p.fx]) await causa(P, FX[p.fx], { carta: { ...carta, ...p }, jogador: P, alvo });
    await render();
  }
  // o robô: desvia quem está na casa marcada e usa a habilidade quando ela rende
  async function botCapitulo(P) {
    const M = marcadas(P);
    if (M.length && faltaEvento() <= 2) {
      const c = maisForte(M.map(k => P.monstros[k])), k = P.monstros.findIndex((x, i) => x === null && !M.includes(i));
      if (c && k >= 0 && !podeMover(P, c)) { await jogar(P, { a: 'mover', c, k }); await espera(350); }
    }
    if (podeDuelista(P)) return;
    const D = P.duelista, dele = adversarios(P).flatMap(X => X.monstros.filter(m => m && !m.moita)), meus = P.monstros.filter(m => m && !m.moita && !m.defesa);
    let usar = true, alvo;
    if (D.fx === 'buffTodos') usar = !semAtaque() && !travaBatalha(P) && meus.length >= (P.paciencia < 2500 ? 1 : 2);
    if (D.fx === 'semBatalha') usar = dele.reduce((n, m) => n + atk(m), 0) >= 2000;
    if (D.fx === 'descartarAdv') usar = adversarios(P).some(X => X.mao.length);
    if (D.fx === 'recuperarTruque') usar = P.cemiterio.some(c => c.tipo === 'truque' && c.sub !== 'lugar');
    if (D.fx === 'plateia') usar = plateia(P) <= 1 || P.paciencia < 3000;
    if (D.fx === 'espiarTopo') usar = P.paciencia < 6500;
    if (D.fx === 'reviver') usar = P.monstros.includes(null) && P.cemiterio.some(c => c.tipo === 'parente' && c.atk >= 1500 && (c.nivel || 4) <= (D.nivelMax || 4));
    if (D.fx === 'ondaCalor') usar = !!S.termo && S.termo.n >= 1;
    if (D.fx === 'abracoCura') usar = P.monstros.filter(Boolean).length >= 2 || P.paciencia < 2000;
    if (D.alvo) { alvo = maisForte(alvosPossiveis(P, D.alvo)); usar = !!alvo && atk(alvo) >= 1500; }
    if (usar) { await jogar(P, { a: 'duelista', alvo }); await espera(400); }
  }

  /* ================= turno ================= */
  async function descartarExcesso(P) {
    const lim = cfg.limiteMao;
    if (!lim || P.mao.length <= lim) return;
    const n = P.mao.length - lim;
    const valor = c => (c.tipo === 'parente' ? c.atk : 1500);
    const robo = () => [...P.mao].sort((a, b) => valor(a) - valor(b)).slice(0, n);
    const fora = humano(P) ? await decidir(P, 'descarte', () => new Promise(res => {
      const d = { n, sel: new Set(), ok: () => { S.ui.descarte = null; res([...d.sel].map(u => S.todas.get(u))); } };
      S.ui.descarte = d; render();
    }), robo) : robo();
    for (const c of fora) if (c) paraCemiterio(c);
    if (fora.length) som.cemiterio(fora.length);
    log(`${P.nome} descartou ${n} carta${n > 1 ? 's' : ''} (mão cheia).`);
    await render();
  }

  async function turno() {
    const P = J(S.vez);
    S.turno++; S.fase = 'compra'; S.jogadas = 0; S.invocacoes = 0; if (!S.nova) S.ui.sel = null; S.ui.filtro = null; S.batalha = false;
    for (const m of P.monstros) if (m) { m.atacou = false; m.mudou = false; m.duas = false; }
    P.atacadoPor.clear();
    if (S.nova) await voltarDasFerias(P);
    const tarde = cfg.tarde && S.volta >= cfg.tarde;
    await render();
    // v130, Modo História: o "Vez de ..." vai junto na faixa da Fase de Compra (eram duas faixas seguidas)
    // v130, Modo História: a troca de turno é uma faixa como as das fases (o TURN CHANGE do Master Duel)
    if (!(await faixaFase('vez', P))) await faixa(P.id === EU ? 'Sua vez!' : `Vez de ${P.nome}`, `Rodada ${S.volta}${semAtaque() ? (S.jogadores.length > 2 ? ' · rodada de chegada, ninguém ataca' : ' · quem começa não ataca') : tarde ? ' · tá tarde, gente' : ''}`, corDaVez(P), { grande: true });
    if (tarde) {
      log(`Tá tarde, gente: ${P.nome} perde 300.`);
      await dano(P, 300);
      if (P.fora) return;
    }
    S.faseHist = null;
    if (S.evento) { await tocarEvento(P); if (P.fora || S.fim) return; } // v162: o acontecimento do capítulo
    if (S.plateia) { await bisDaPlateia(P); if (P.fora || S.fim) return; } // v178: a plateia inteira do seu lado
    if (S.sinal) { await reforcoDoSinal(P); if (P.fora || S.fim) return; } // v180: as 3 luzes do Sinal
    let n = S.turno === 1 ? 0 : cfg.compra;
    if (cfg.maoVazia && P.mao.length === 0) n = 5;
    // v157: a faixa da Fase de Compra só entra quando há compra (no 1º turno ninguém compra), e a da Fase de Apoio só
    // quando algo acontece nela (efeito de Personagem a cada turno ou um Lugar no campo); antes passavam todas sempre
    if (n) await faixaFase('compra', P); else S.faseHist = 'compra';
    const k = coroa(), menor = Math.min(...vivos().map(x => x.paciencia));
    if (n && cfg.vitimismo && k && k !== P && P.paciencia === menor && P.paciencia * 2 <= k.paciencia) {
      n++;
      log(`Vitimismo: ${P.nome} está muito atrás e compra 1 carta a mais.`);
      flutuar(elJog(P), '+1 carta', 'cura');
    }
    if (n) { log(`${P.nome} comprou ${n} carta${n > 1 ? 's' : ''}.`); await comprar(P, n, (P.id === EU || S.nova) && n <= 2 && (!AUTO || ASSISTIR)); }
    if (P.fora) return;
    if (P.monstros.some(m => m && !m.moita && habs(m).some(h => h.quando === 'turno')) || P.fundo.some(L => L && !L.moita && L.sub === 'lugar' && L.lugar)) await faixaFase('apoio', P);
    else S.faseHist = 'apoio';
    for (const m of [...P.monstros]) if (m && !m.moita) await usarHab(m, 'turno');
    if (P.fora) return;
    await usarLugares(P);
    if (P.fora) return;
    if (S.nova) await renascer(P);
    S.fase = 'principal'; S.momentos = [];
    await faixaFase('principal1', P);
    await render();
    if (!humano(P)) await botTurno(P);
    else if (P.id === EU && AUTO) { await botTurno(P); await decidir(P, 'cmd', null, () => ({ a: 'encerrar' })); }
    else await turnoHumano(P);
    S.fase = 'fim'; if (!S.nova) S.ui.sel = null; S.ui.ocupado = false;
    await faixaFase('fim', P);
    const cansaram = [];
    for (const m of P.monstros) if (m && m.cansado === S.turno) { m.cansado = null; if (!m.defesa && !m.moita) { m.defesa = true; cansaram.push(m); log(`${m.nome} cansou (efeito dela) e ficou em defesa.`); } }
    await render();
    if (cansaram.length) { som.posicao(); for (const m of cansaram) flutuar(elDe(m), 'Cansou: defesa', 'info'); await espera(700); }
    if (!P.fora) await descartarExcesso(P);
    if (S.nova && !P.fora) { await fimDoTurno(P); if (S.fim) return; }
    for (const x of S.jogadores) for (const m of x.monstros) if (m) m.buffAtk = 0;
    // v142 (Modo História): quem foi emprestado volta para o dono no fim do turno combinado
    for (const x of S.jogadores) for (const m of [...x.monstros]) if (m && m.volta && m.volta.turno <= S.turno) {
      const D = J(m.volta.dono), k = D.monstros.indexOf(null); tirar(m);
      if (k < 0 || D.fora) { m.volta = null; m.dono = D.id; D.cemiterio.push(m); log(`${m.nome} não tinha lugar para voltar e foi para o Cemitério.`); continue; }
      Object.assign(m, { dono: D.id, volta: null, atacou: false, defesa: false, mudou: false });
      D.monstros[k] = m; log(`${m.nome} voltou para o campo de ${D.nome}.`);
    }
    await render();
  }

  /* v166 · o que as cartas novas deixam para depois (só no Modo História) */
  // quem foi passar "Uma Semana na Praia" volta no começo do turno combinado
  async function voltarDasFerias(P) {
    for (const f of (S.ferias || []).filter(x => x.turno <= S.turno && x.c.dono === P.id)) {
      S.ferias.splice(S.ferias.indexOf(f), 1);
      const k = P.monstros.indexOf(null);
      if (k < 0) { P.cemiterio.push(f.c); log(`${f.c.nome} voltou das férias e não tinha lugar: foi para o Cemitério.`); continue; }
      Object.assign(f.c, { moita: false, defesa: false, buffAtk: 0, atacou: false, mudou: false, duas: false }); P.monstros[k] = f.c;
      log(`${f.c.nome} voltou das férias.`); await render(); await chamadoFx(null, f.c);
    }
  }
  // quem tem efeito 'renascer' volta do Cemitério, em defesa, se o dono começa a vez sem ninguém
  async function renascer(P) {
    if (P.monstros.some(Boolean)) return;
    const c = P.cemiterio.find(x => x.tipo === 'parente' && habs(x).some(h => h.quando === 'renascer')); if (!c) return;
    tirar(c); Object.assign(c, { moita: false, defesa: true, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false }); P.monstros[Math.floor(P.monstros.length / 2)] = c;
    log(`${c.nome} voltou do Cemitério: ainda tinha vida sobrando.`); await render(); await chamadoFx(null, c); await usarHab(c, 'renasceu');
  }
  async function fimDoTurno(P) {
    const r = await perguntar({ tipo: 'fimTurno', de: P }); if (r) await corrente(r);
    if (S.fim) return;
    // o que tinha hora marcada: bomba, "tudo ou nada", "só mais cinco minutinhos"
    const todos = () => S.jogadores.flatMap(x => x.monstros.filter(Boolean));
    for (const m of todos().filter(x => x.bomba && x.bomba.em <= S.turno)) {
      const n = m.bomba.n, X = J(m.dono); m.bomba0 = m.bomba.mundo === 'espaco' ? 'A panela' : 'O barril'; m.bomba = null; if (!noCampo(m)) continue;
      log(`${m.bomba0 || 'O barril'} estourou no colo de ${m.nome}!`); if (tela.bombaFx) await tela.bombaFx(m); await destruir(m); if (!X.fora && n) await dano(X, n);
    }
    const cai = todos().filter(x => x.quebraFim && x.quebraFim <= S.turno);
    if (cai.length) { for (const m of cai) { m.quebraFim = 0; log(`O tempo de ${m.nome} acabou.`); } await destruir(...cai); }
    // as contínuas do outro lado contam os turnos dele
    for (const X of adversarios(P)) for (const L of [...X.fundo]) if (L && !L.moita && L.sub === 'continua' && L.resta) { L.resta--; if (L.resta <= 0) { log(`${L.nome} acabou.`); await desfazerFx(L); paraCemiterio(L); } }
    await render();
    await soltarMomentos();
  }

  function proximo() {
    const n = S.jogadores.length, pos = i => (i - S.inicio + n) % n;
    let i = S.vez;
    do { i = (i + 1) % n; if (J(i).fora) S.turno++; } while (J(i).fora); // v177: o lugar vazio também conta (veja proximaVez)
    const nova = pos(i) <= pos(S.vez);
    if (nova) S.volta++;
    S.vez = i;
    return nova;
  }

  /* Começo de cada volta: quem já saiu palpita e tira 200 de alguém (sem repetir a pessoa). */
  async function novaVolta() {
    if (cfg.tarde && S.volta === cfg.tarde) await faixa('Tá tarde, gente!', 'Daqui pra frente, cada um perde 300 no começo da vez');
    if (!cfg.palpiteiro) return;
    for (const P of S.jogadores) {
      if (!P.fora || vivos().length < 2) continue;
      let L = vivos().filter(x => x.id !== P.palpite);
      if (!L.length) L = vivos();
      const robo = () => { const k = coroa(); return k && L.includes(k) ? k : L.slice().sort((a, b) => b.paciencia - a.paciencia)[sorte() < .7 ? 0 : Math.floor(sorte() * L.length)]; };
      let alvo;
      if (humano(P)) {
        alvo = await decidir(P, 'palpite', async () => {
          await faixa('Palpiteiro', 'Escolha quem perde 200');
          const v = await escolher('Palpiteiro: toque em quem vai perder 200', { jogs: new Set(L.map(x => x.id)), cancelavel: false });
          return J(v.jog);
        }, robo);
      } else { alvo = robo(); await espera(400); }
      P.palpite = alvo.id;
      log(`${P.nome} palpitou: ${alvo.id === EU ? 'você perde' : alvo.nome + ' perde'} 200.`);
      flutuar(elJog(P) || elJog(alvo), 'Palpite!', 'info');
      await dano(alvo, 200);
    }
  }

  function novoJogo(on) {
    seq = 0;
    let nomes;
    const HIST = on ? on.historia || null : globalThis.HISTORIA_DUELO; // v176: a história também é jogada na sala online
    if (on) {
      if (REDE.histAntes) { Object.assign(cfg, REDE.histAntes); REDE.histAntes = null; } // as regras do capítulo anterior não ficam
      // as regras do anfitrião valem só para este duelo (as suas continuam guardadas)
      if (!REDE.cfgAntes) REDE.cfgAntes = regrasDe(cfg);
      if (HIST) { REDE.histAntes = Object.fromEntries(Object.keys(HIST.regras || {}).map(k => [k, cfg[k]])); cfg = { ...cfg, ...HIST.regras }; }
      else cfg = { ...cfg, ...on.regras };
      semente = on.semente >>> 0;
      nomes = on.nomes;
      EU = nomes.indexOf(on.eu);
    } else if (HIST) {
      // Modo História: Carlos contra Virna, com as regras e os baralhos do capítulo (as suas regras continuam guardadas)
      if (!HIST.cfgAntes) HIST.cfgAntes = Object.fromEntries(Object.keys(HIST.regras || {}).map(k => [k, cfg[k]]));
      cfg = { ...cfg, ...HIST.regras };
      EU = 0;
      nomes = [HIST.eu, HIST.eu === 'Carlos' ? 'Virna' : 'Carlos'];
    } else {
      salvarCfg();
      EU = 0;
      // teste (só no localhost): ?semente=N repete a mesma partida
      const ms = AUTO && typeof location !== 'undefined' && /[?&]semente=(\d+)/.exec(location.search); if (ms) semente = +ms[1] >>> 0;
      nomes = [cfg.eu, ...NOMES.filter(n => n !== cfg.eu).slice(0, cfg.adversarios)];
    }
    // v175: o modelo antigo acabou. Todo duelo usa as regras atuais, em qualquer aparelho (computador, celular, online e história)
    const nova = true, esp = nEspNovo();
    S = {
      esp,
      jogadores: nomes.map((nome, id) => ({ id, nome, paciencia: pacInicial(nomes.length), baralho: [], mao: [], monstros: Array(esp).fill(null), fundo: Array(esp).fill(null), cemiterio: [], fora: false, atacadoPor: new Set(), palpite: null, silencio: -1 })),
      todas: new Map(), lugar: null, centro: [], vez: 0, inicio: 0, turno: 0, volta: 1, fase: '', jogadas: 0, invocacoes: 0,
      log: [], ui: { botoes: [] }, fim: false, nDec: 0, pacInicio: pacInicial(nomes.length),
      humanos: new Set(on ? on.humanos.map(n => nomes.indexOf(n)) : [0]),
      historia: HIST || null, termo: null,
      nova,
    };
    // cada um joga com o baralho do seu mundo (no online, quem criou a sala escolhe para as pessoas e para os robôs)
    // v171: os temas novos (MUNDOS_PC) só existem fora da história
    const vale = m => !!MUNDOS[m] && prontoM(m) && (!(globalThis.MUNDOS_PC || {})[m] || (S.nova && !HIST));
    const prontos = Object.keys(MUNDOS).filter(vale);
    // v172: 'mistura' (cartas de todos os mundos) também só fora da história
    // v181: cada pessoa pode ter o seu baralho (on.decks, na sala online); "proprio" é o robô com o baralho dele
    const prontoDe = m => globalThis.Decks && !HIST && Decks.ha(m);
    const mundoDe = P => { let m = (on && on.decks && on.decks[P.nome]) || (S.humanos.has(P.id) ? cfg.mundo : cfg.mundoRobos); if (m === 'proprio' && globalThis.Decks) m = Decks.de(P.nome) || 'mistura'; if (prontoDe(m)) return m; if (m === 'mistura' && S.nova && !HIST && globalThis.baralhoMistura) return m; return m === 'surpresa' ? prontos[Math.floor(sorte() * prontos.length)] : (vale(m) ? m : 'familia'); };
    // v166: "Duelar de novo" joga o mesmo capítulo com outro sorteio de cartas
    const vez = HIST ? (HIST.vezes = (HIST.vezes || 0) + 1) - 2 : -1, sorteado = HIST && (vez >= 0 && HIST.outros && HIST.outros.length ? HIST.outros[vez % HIST.outros.length] : HIST.baralhos);
    if (HIST) for (const P of S.jogadores) { P.attr = 'familia'; P.mundo = HIST.mundo || 'fantasia'; P.lado = HIST.lados[P.nome]; P.baralho = embaralhar(sorteado[P.nome].filter(id => CARTAS[id]).map(id => novaCarta(id, P.id))); }
    else for (const P of S.jogadores) { const mm = mundoDe(P); let L = comSorte(() => prontoDe(mm) ? Decks.monta(mm, cfg.baralho) : mm === 'mistura' ? baralhoMistura(cfg.baralho) : baralhoDoMundo(mm, cfg.baralho)); if (mm === 'mistura' || prontoDe(mm)) P.extraIds = L.extra; else if (S.nova && globalThis.comDuplas) { const L0 = L; L = comSorte(() => comDuplas(L0, L0.mundo || 'familia')); } P.attr = L.attr; P.mundo = L.mundo || 'familia'; P.deck = prontoDe(mm) ? DECKS_PRONTOS[mm].nome : ''; P.baralho = embaralhar(L.map(id => novaCarta(id, P.id))); }
    // v151: no Modo História, a 2ª cópia (4ª, ...) de uma carta com fotoB usa a segunda versão da arte (pedido de 19/12: artes mais variadas dos 4)
    if (HIST) for (const P of S.jogadores) { const n = {}; for (const c of P.baralho) if (c.fotoB) c.arteB = ((n[c.id] = (n[c.id] || 0) + 1) % 2 === 0); }
    log(S.historia && S.historia.titulo ? `${S.historia.capitulo ? S.historia.capitulo + ': ' : ''}${S.historia.titulo}.` : S.jogadores.map(P => `${P.nome}: ${P.deck || MUNDOS[P.mundo] || 'Mistura'}`).join(' · ') + '.');
    const mesaNova = S.nova && !HIST; // v169: na mesa de 3 ou 4 há mais Fusões e duas cópias de cada Sincro de 3 e 4 estrelas
    for (const P of S.jogadores) {
      // v183: só as Fusões que este baralho consegue fazer (com alguém diferente para cada lugar), para a janela não encher de carta que nunca sai
      const gente = [...P.baralho, ...P.mao].filter(c => c.tipo === 'parente');
      const temGente = F => { const ir = (i, usados) => i === F.materiais.length || gente.some(m => !usados.includes(m) && serveDe({ ...m, moita: false }, F.materiais[i], F) && ir(i + 1, [...usados, m])); return ir(0, []); };
      const todas = { ...globalThis.FUSOES, ...globalThis.FUSOES_MESA };
      P.cartorio = Object.keys(todas).filter(id => temGente(todas[id])).map(id => novaFusao(id, P.id));
    }
    // Modo História: cada lado tem o seu baralho extra de Sincros
    for (const P of S.jogadores) P.extra = P.extraIds ? P.extraIds.map(id => novaSincro(id, P.id)) : S.nova ? Object.keys(globalThis.SINCROS || {}).filter(id => (!HIST || globalThis.SINCROS[id].lado === P.lado) && (globalThis.SINCROS[id].mundo || 'fantasia') === P.mundo).flatMap(id => mesaNova && globalThis.SINCROS[id].nivel >= 3 && !globalThis.SINCROS[id].juntos ? [id, id] : [id]).map(id => novaSincro(id, P.id)) : [];
    // v179: no Modo História quem começa é sempre o vilão, sem dados (pedido do Carlos, 27/12/2026)
    S.inicio = S.vez = HIST ? Math.max(0, S.jogadores.findIndex(P => P.lado === 'mal')) : Math.floor(sorte() * S.jogadores.length);
    if (tela.estado) tela.estado(S, EU, cfg);
    if (tela.abrirMesa) tela.abrirMesa();
    partida();
  }
  /* Modo História: o que o capítulo dá a cada lado antes do duelo (Paciência a mais, cartas na mão, cartas já no campo) */
  async function prepararCapitulo() {
    const H = S.historia;
    for (const P of S.jogadores) {
      const lado = P.lado, pac = (H.paciencia || {})[lado] || 0;
      if (pac) { P.paciencia += pac; log(`${P.nome} começa com ${pac} de Paciência a mais.`); }
      const comb = (H.combustivel || {})[lado] || 0;
      if (comb) { P.combustivel = comb; log(`${P.nome} começa com ${comb} de Combustível.`); }
      for (const id of (H.mao || {})[lado] || []) if (CARTAS[id]) P.mao.push(novaCarta(id, P.id));
      for (const id of (H.campo || {})[lado] || []) {
        if (!CARTAS[id]) continue;
        const c = novaCarta(id, P.id), fila = c.tipo === 'parente' ? P.monstros : P.fundo, k = fila.indexOf(null);
        if (k < 0) continue;
        fila[k] = c;
        log(`${c.nome} já começa no campo de ${P.nome}.`);
      }
    }
    // v162: a habilidade de duelista de cada lado e o acontecimento do capítulo
    for (const P of S.jogadores) { const h = (H.habilidades || {})[P.lado]; if (h) P.duelista = { custo: 2000, ...h, carga: 0, usada: false }; }
    if (H.evento && EVENTOS[H.evento.fx]) { S.evento = { cada: 3, ...H.evento }; S.evento.em = 1 + S.evento.cada; prepararEvento(); }
    if (H.plateia) { S.plateia = { n: 0 }; const D = S.jogadores.find(P => P.lado === H.plateia.lado); if (D && H.plateia.n) S.plateia.n = (D.id === 0 ? 1 : -1) * H.plateia.n; }
    if (H.sinal) { S.sinal = true; for (const P of S.jogadores) P.sinal = Math.min(SINAL.max, H.sinal[P.lado] || 0); }
    if (H.termostato) {
      const D = S.jogadores.find(P => P.lado === H.termostato.lado) || null;
      S.termo = { n: H.termostato.n || 0, dono: D ? D.id : null, mexeu: -1 };
      log(`O ar está em ${graus()} graus, e o controle está ${D ? 'com ' + D.nome : 'sem dono'}.`);
    }
    await render();
  }
  async function partida() {
    try {
      preCarregar();
      await render();
      if (S.nova && som.preparar) await som.preparar(); // v173: os sons prontos antes da primeira carta
      if (S.historia && tela.abrirHistoria) await tela.abrirHistoria();
      else if (cfg.dado && !S.historia) { await rolarDados(); await render(); }
      for (const P of S.jogadores) P.mao.push(...P.baralho.splice(-cfg.maoInicial));
      log(`Todo mundo comprou ${cfg.maoInicial} cartas.`);
      if (S.historia) await prepararCapitulo();
      if (!S.historia) log('Baralhos: ' + S.jogadores.map(P => `${P.nome} ${ATRIBUTOS[P.attr]}`).join(', ') + '.');
      await render();
      // como no Master Duel: as cartas chegam na mão e o DUELO! se monta no meio da mesa
      if (S.historia && S.historia.titulo && !(S.historia.abertura && S.historia.abertura.length)) await faixa(S.historia.titulo, S.historia.capitulo || '', '#c9a35a'); // v130: com a cena de abertura, o título já apareceu
      await letreiro('Duelo!');
      if (!cfg.dado && !S.historia) await faixa(J(S.vez).id === EU ? 'Você começa' : `${J(S.vez).nome} começa`, '', corDaVez(J(S.vez)), { pequena: true });
      for (;;) { await turno(); if (S.fim) return; if (proximo()) await novaVolta(); if (S.fim) return; }
    } catch (e) {
      if (e instanceof FimDeJogo) { if (!S.fim) fimDeJogo(); }
      else { console.error(e); mostrarErro(e); }
    }
  }

  /* ---------- dado para a ordem: todo mundo rola, quem tirar mais começa (empate rola de novo) ---------- */

  const Motor = {
    // v166: por onde o regras-historia.js põe os efeitos novos e o que o robô sabe deles
    BOT, CONDICAO, momento, soltarMomentos, golpearHist, novaFicha, limparMarcas, limInvocar, iscaDe, passaDireto, perfura, tetoDe, contrarias, falta, usarHab, valorMonstro, botAlvo, NOVOS, proximaVez, culpado, plateia, puxarPlateia, PLATEIA, acenderSinal, SINAL, proximo, renascer,
    decidir: (...a) => decidir(...a), escolherAlvo: (...a) => escolherAlvo(...a), render: (...a) => render(...a), flutuar: (...a) => flutuar(...a), espera: (...a) => espera(...a), chamadoFx: (...a) => chamadoFx(...a),
    elDe: (...a) => elDe(...a), elJog: (...a) => elJog(...a), som, get tela() { return tela; },
    TERMO, clima, graus, podeTermo, mudarTermo, pegarControle, bonusTermo,
    EVENTOS, marcadas, faltaEvento, podeMover, podeDuelista, tocarEvento,
    NOMES, pacInicial, temPessoa, cita, partesDe, GATILHO, CANCELA, sorte, comSorte, embaralhar, FimDeJogo, prontoM, novaCarta, novaFusao, J, eu, AUTO, humano, outros, vivos, adversarios, bonusLugar, presoNaRede, habs, confere, ativos, bonusHab, atk, def, nEsp, temJogada, chamaNomes, quemChama, podeChamar, serveDe, materiais, materiaisComMao, melhorCasamento, casamentos, podeCasar, materiaisSincro, sincronias, combosExtra, podeExtra, extraPronto, podeSincro, sincronizar, novaSincro, nomeCurto, semAtaque, travaBatalha, nTrib, log, local, noCampo, tirar, paraCemiterio, coroa, ordemApos, efsLugar, comprar, GRITOS, dano, curar, eliminar, protegidoBatalha, destruirBatalha, destruir, podeInvocar, podeBaixar, alvosPossiveis, temAlvo, podeAtivarDaMao, podeMudar, semNinguem, apanhou, protegido, alvosDeAtaque, podeAtacar, podeAtivarNoCampo, podeJogarDaMao, invocar, casar, espaco, baixar, ativarDaMao, mudarPosicao, temHab, atacar, serve, elegiveis, perguntar, nomeAlvo, descEvento, corrente, anunciar, N, buff, danoJog, FX, habAtivar, habRapido, fonteRapida, podeUsarEfeito, usarEfeito, ativavel, ehDano, usarHab, usarLugares, resolver, rodar, jogar, valorMonstro, botAlvo, prejudica, botResponde, escolhaInvocacao, alvoDeAtaqueBot, botTurno, descartarExcesso, turno, proximo, novaVolta, novoJogo, partida,
    ligar(t, c) { tela = t || {}; if (c) cfg = c; },
    usarCfg(c) { cfg = c; },
    modoAuto(v) { AUTO = !!v; },
    get S() { return S; }, get EU() { return EU; }, get cfg() { return cfg; }, get seq() { return seq; },
  };
  globalThis.Motor = Motor;
})();
