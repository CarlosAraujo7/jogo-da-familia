/* Duelo em Família · regras das cartas novas do Modo História (v166).
   O Carlos pediu cartas com efeitos variados mesmo, e não só "anulo o ataque e destruo o monstro". Aqui fica o que cada efeito faz
   (FX), quando ele não pode ser usado (CONDICAO) e o que o robô sabe dele (BOT: usar na vez dele, responder, em quem mirar).
   Os gatilhos, as cartas contínuas, as fichas e as marcas (preso, bomba, isca, férias...) ficam no motor.js.
   Carregar depois do motor.js. Desde a v177 as cartas da história também entram nos outros duelos, com 2 a 4 pessoas. */
(() => {
  'use strict';
  const M = globalThis.Motor; if (!M || !M.BOT) return;
  const { FX, CONDICAO, BOT, atk, def, dano, curar, comprar, destruir, tirar, paraCemiterio, noCampo, log, flutuar, elDe, elJog, render, espera, chamadoFx, momento, usarHab,
    adversarios, vivos, humano, decidir, escolherAlvo, embaralhar, sorte, alvosPossiveis, valorMonstro, novaFicha, limparMarcas, botAlvo, som, CANCELA, habs } = M;
  const S = new Proxy({}, { get: (_, k) => M.S[k], set: (_, k, v) => { M.S[k] = v; return true; } });
  const J = i => M.S.jogadores[i], adv = (P, E) => E && E.de && E.de !== P && !E.de.fora ? E.de : adversarios(P).reduce((a, b) => b.paciencia > a.paciencia ? b : a, adversarios(P)[0]); // com mais gente na mesa: quem causou a resposta; senão, quem tem mais Paciência
  const N = (e, padrao) => e.carta.n || padrao;
  const noEspaco = () => !!M.S.historia && M.S.historia.mundo === 'espaco';

  /* ---------- ajudas ---------- */
  const aviso = (onde, txt, cor = 'info') => flutuar(onde, txt, cor);
  const nada = async (P, linha, txt) => { log(linha); aviso(elJog(P), txt || linha, 'info'); await render(); };
  const vaga = P => P.monstros.indexOf(null);
  const deFrente = P => P.monstros.filter(m => m && !m.moita);
  const maisForte = L => [...L].sort((a, b) => atk(b) - atk(a))[0];
  const maisFraco = L => [...L].sort((a, b) => valorMonstro(a) - valorMonstro(b))[0];
  // escolher 1 carta de uma lista (a pessoa vê a janela; o robô usa a conta dele)
  async function escolhe(P, L, carta, titulo, robo) {
    if (L.length < 2) return L[0];
    const r = () => robo(L) || L[0];
    return (humano(P) ? await decidir(P, 'carta', M.tela.escolherCarta ? () => M.tela.escolherCarta(L, carta, titulo) : null, r) : r()) || L[0];
  }
  async function opcao(P, ops, carta, robo) {
    if (ops.length < 2) return ops[0];
    const r = () => robo(ops) || ops[0];
    return (humano(P) ? await decidir(P, 'opcao', M.tela.escolherOpcao ? () => M.tela.escolherOpcao(ops, carta) : null, r) : r()) || ops[0];
  }
  // quanto uma carta vale para o robô na hora de ficar com ela
  function valor(P, c) {
    if (c.tipo === 'parente') { const n = c.nivel || 4, tem = P.monstros.filter(Boolean).length; return c.atk * (n <= 4 ? 1 : n <= 6 ? (tem >= 1 ? 1.05 : .5) : (tem >= 2 ? 1.05 : .35)); }
    if (c.tipo === 'indireta') return 1150;
    return ['destruir', 'devolver', 'ferias', 'controlar', 'emprestar', 'destruirTodosAdv'].includes(c.fx) && alvosPossiveis(P, 'parenteAdv').length ? 1900 : 1300;
  }
  const melhor = P => L => [...L].sort((a, b) => valor(P, b) - valor(P, a))[0];
  const pior = P => L => [...L].sort((a, b) => valor(P, a) - valor(P, b))[0];
  // põe um Personagem no campo por efeito
  async function entra(P, c, o = {}) {
    const k = vaga(P); if (k < 0) return false;
    if (!c.ficha) { const b = P.baralho.indexOf(c); if (b >= 0) P.baralho.splice(b, 1); else tirar(c); }
    Object.assign(c, { dono: P.id, moita: false, defesa: !!o.defesa, buffAtk: 0, turnoEntrou: S.turno, mudou: false, atacou: false, duas: false });
    P.monstros[k] = c;
    if (o.log) log(o.log);
    await render();
    if (!o.quieto) await chamadoFx(null, c);
    if (!c.ficha && !o.semEfeito) await usarHab(c, 'entrar');
    if (!o.semResposta) momento('invocacao', { de: P, carta: c, especial: true });
    return true;
  }
  const noCemiterio = P => P.cemiterio.filter(c => c.tipo === 'parente' && !c.fusao && !c.sincro);
  // "neste turno" vale para o turno do adversário que está correndo; na sua vez, vale para o próximo dele
  const turnoDele = (P, X) => (S.vez === P.id ? M.proximaVez(X) : S.turno);
  // o turno em que acaba o próximo turno do P (se ele estiver jogando, este mesmo)
  const fimDaVez = P => (S.vez === P.id ? S.turno : M.proximaVez(P));
  const ev = e => e.evento || {};
  const mudaAtq = (c, n) => { c.buffAtk = (c.buffAtk || 0) + n; aviso(elDe(c), `${n < 0 ? '−' : '+'}${Math.abs(n)} ATQ`, n < 0 ? 'dano' : 'cura'); };

  /* ================= efeitos ================= */
  Object.assign(FX, {
    // ---------- achar e trocar cartas ----------
    // vê as cartas do topo do baralho, fica com 1 e põe as outras no fundo
    espiarTopo: async e => {
      const P = e.jogador, L = P.baralho.slice(-N(e, 3)).reverse(); if (!L.length) return nada(P, 'O baralho acabou.');
      const c = await escolhe(P, L, e.carta, 'Escolha 1 para a mão (as outras vão para o fundo)', melhor(P));
      P.baralho.splice(P.baralho.length - L.length, L.length); P.baralho.unshift(...L.filter(x => x !== c)); P.mao.push(c);
      log(P.id === M.EU ? `Você ficou com ${c.nome}.` : `${P.nome} olhou ${L.length} cartas e ficou com 1.`); await render();
    },
    // paga Paciência, vê algumas cartas do baralho inteiro e escolhe
    encomenda: async e => {
      const P = e.jogador; await dano(P, e.carta.custo || 800, 'custo'); if (P.fora) return; await espera(500); // o número do custo sai antes de a janela abrir
      const T = embaralhar([...P.baralho]), L = T.filter((c, i) => T.findIndex(x => x.id === c.id) === i).slice(0, N(e, 5)); if (!L.length) return nada(P, 'O baralho acabou.');
      const c = await escolhe(P, L, e.carta, 'Escolha 1 carta para a sua mão', melhor(P));
      P.baralho.splice(P.baralho.indexOf(c), 1); P.mao.push(c); embaralhar(P.baralho);
      log(P.id === M.EU ? `Chegou ${c.nome}.` : `${P.nome} recebeu 1 carta.`); await render();
    },
    // devolve Personagens do Cemitério para o baralho e compra
    bazar: async e => {
      const P = e.jogador, L = noCemiterio(P).sort((a, b) => b.atk - a.atk).slice(0, e.carta.k || 3);
      for (const c of L) { tirar(c); P.baralho.push(c); } embaralhar(P.baralho);
      log(`Voltaram para o baralho: ${L.map(c => c.nome).join(', ') || 'ninguém'}.`); await render(); await comprar(P, N(e, 2));
    },
    recuperarTruque: async e => {
      const P = e.jogador, L = P.cemiterio.filter(c => c.tipo === 'truque' && c.sub !== 'lugar' && c.id !== e.carta.id); if (!L.length) return nada(P, 'Não tinha Truque no Cemitério.', 'Nenhum Truque');
      const U = L.filter((c, i) => L.findIndex(x => x.id === c.id) === i).slice(-6), c = await escolhe(P, U, e.carta, 'Escolha 1 Truque para voltar à mão', melhor(P));
      tirar(c); P.mao.push(c); log(`${c.nome} voltou para a mão de ${P.nome}.`); await render();
    },
    // compra 1, ou 2 com dois dos quatro no campo
    grupo: async e => {
      const P = e.jogador, q = ['Carlos', 'Virna', 'Pedro', 'Milena'].filter(n => deFrente(P).some(m => M.temPessoa(m, n))).length;
      log(q >= 2 ? 'O grupo está animado: compra 2.' : 'Pouca gente online: compra 1.'); await comprar(P, q >= 2 ? 2 : 1);
    },
    // os dois trocam 1 carta e compram 1
    amigoSecreto: async e => {
      const P = e.jogador, X = adv(P); if (!P.mao.length || !X.mao.length) { await nada(P, 'Alguém veio sem presente.', 'Sem presente'); } else {
        const a = await escolhe(P, [...P.mao], e.carta, 'Escolha a carta que você vai dar', pior(P)), b = await escolhe(X, [...X.mao], e.carta, 'Escolha a carta que você vai dar', pior(X));
        if (M.tela.passoFx) await M.tela.passoFx('presentes', { P });
        tirar(a); tirar(b); a.dono = X.id; b.dono = P.id; X.mao.push(a); P.mao.push(b);
        log(P.id === M.EU ? `Você deu ${a.nome} e ganhou ${b.nome}.` : X.id === M.EU ? `Você deu ${b.nome} e ganhou ${a.nome}.` : 'Os dois trocaram 1 carta.'); await render();
      }
      for (const Y of [P, X]) if (!Y.fora) await comprar(Y, 1, false, true);
    },
    // vê a mão do adversário e manda 1 carta para o fundo do baralho dele
    espiarMao: async e => {
      const P = e.jogador, X = adv(P); if (!X.mao.length) return nada(P, `${X.nome} está sem cartas na mão.`, 'Mão vazia');
      const c = await escolhe(P, [...X.mao], e.carta, `A mão de ${X.nome}: mande 1 para o fundo do baralho`, melhor(X));
      tirar(c); X.baralho.unshift(c); log(`${c.nome} saiu da mão de ${X.nome} e foi para o fundo do baralho.`); await render();
    },
    // todas as cartas de trás, dos dois lados, voltam para a mão
    faxina: async e => {
      const L = vivos().flatMap(X => X.fundo.filter(c => c && c.uid !== e.carta.uid)); if (!L.length) return nada(e.jogador, 'Não tinha nada para varrer.', 'Já estava limpo');
      for (const c of L) { const X = J(c.dono); tirar(c); Object.assign(c, { moita: false, equipado: null, contador: 0, resta: null }); X.mao.push(c); }
      log(`A faxina devolveu ${L.length} carta${L.length > 1 ? 's' : ''} para a mão de quem jogou.`); await render();
    },
    // ---------- escolhas e sorte ----------
    cardapio: async e => {
      const P = e.jogador, ops = (e.carta.ops || []).filter(o => o.alvo !== 'forte' || deFrente(P).length);
      const o = await opcao(P, ops, e.carta, L => (L.find(x => x.fx === 'curar') && P.paciencia < 3000 ? L.find(x => x.fx === 'curar') : null) || (S.vez === P.id && !S.batalha && deFrente(P).length && alvosPossiveis(P, 'parenteAdv').some(m => atk(m) >= atk(maisForte(deFrente(P)))) ? L.find(x => x.fx === 'buff') : null) || L.find(x => x.fx === 'comprar'));
      log(`${P.nome} pediu: ${o.nome}.`); await FX[o.fx]({ ...e, carta: { ...e.carta, n: o.n, fx: o.fx, alvo: null }, alvo: o.alvo === 'forte' ? maisForte(deFrente(P)) : undefined });
    },
    caraCoroa: async e => {
      const P = e.jogador, cara = sorte() < .5, X = adv(P);
      log(`${P.nome} jogou a moeda: ${cara ? 'cara' : 'coroa'}.`);
      if (M.tela.moedaFx) await M.tela.moedaFx(cara, P); else aviso(elJog(P), cara ? 'Cara!' : 'Coroa!', cara ? 'cura' : 'dano');
      if (!cara) { await dano(P, N(e, 500), 'custo'); return; }
      const m = maisForte(X.monstros.filter(Boolean)); if (m) await destruir(m); else await dano(X, 1000);
    },
    // quem está atrás recebe metade da diferença (até um limite)
    dividir: async e => {
      const P = e.jogador, X = adv(P), n = Math.min(N(e, 1500), Math.floor((X.paciencia - P.paciencia) / 2)); if (n <= 0) return nada(P, 'A conta já estava dividida.', 'Conta certa');
      await dano(X, n); if (!P.fora && !S.fim) await curar(P, n);
    },
    // ---------- força e batalha ----------
    tudoNada: async e => { const c = e.alvo; if (!noCampo(c)) return; const n = atk(c); mudaAtq(c, n); c.quebraFim = S.turno; log(`${c.nome} apostou tudo: ATQ ${atk(c)}, e cai no fim do turno.`); await render(); },
    bis: async e => {
      const c = e.alvo; if (!noCampo(c)) return; c.duasTurno = S.turno; if (c.atacou) { c.atacou = false; c.duas = true; }
      log(`${c.nome} pode atacar duas vezes neste turno.`); aviso(elDe(c), 'Ataca 2 vezes!', 'cura'); await render();
    },
    imitar: async e => {
      const c = e.alvo, f = maisForte(alvosPossiveis(e.jogador, 'parenteAdv')); if (!noCampo(c) || !f) return nada(e.jogador, 'Não tinha quem imitar.');
      const n = Math.max(0, atk(f) - atk(c)); if (n) mudaAtq(c, n); log(`${c.nome} imitou ${f.nome}: ATQ ${atk(c)} até o fim do turno.`); await render();
    },
    quedaBraco: async e => {
      const c = e.alvo, meu = maisForte(deFrente(e.jogador)); if (!noCampo(c)) return; mudaAtq(c, -N(e, 600)); if (meu) mudaAtq(meu, N(e, 600));
      log(`Queda de braço: ${c.nome} perdeu ${N(e, 600)} de ATQ${meu ? ` e ${meu.nome} ganhou ${N(e, 600)}` : ''} até o fim do turno.`); await render();
    },
    diretoAgora: async e => { const c = e.alvo; if (!noCampo(c)) return; c.diretoAte = S.turno; log(`${c.nome} pode atacar direto neste turno (tira metade).`); aviso(elDe(c), 'Passa por cima!', 'cura'); await render(); },
    maisUm: async e => { const x = M.S.invExtra; M.S.invExtra = { turno: S.turno, n: (x && x.turno === S.turno ? x.n : 0) + 1 }; log(`${e.jogador.nome} pode invocar mais 1 vez neste turno.`); aviso(elJog(e.jogador), 'Mais 1 invocação!', 'cura'); await render(); },
    // enquanto estiver no campo, copia a força de quem escolheu
    copiarForca: async e => {
      const c = e.carta.fonte, a = e.alvo; if (!c || !noCampo(c) || !noCampo(a)) return; const A = atk(a), D = def(a);
      c.fixo = { atk: ((c.fixo && c.fixo.atk) || 0) + A - atk(c), def: ((c.fixo && c.fixo.def) || 0) + D - def(c) }; log(`${c.nome} ficou igualzinho a ${a.nome}: ATQ ${atk(c)}, DEF ${def(c)}.`); aviso(elDe(c), 'Igualzinho!', 'cura'); await render();
    },
    temperar: async e => { const c = e.carta.fonte; if (!c || !noCampo(c)) return; c.fixo = { atk: ((c.fixo && c.fixo.atk) || 0) + N(e, 400), def: (c.fixo && c.fixo.def) || 0 }; log(`${c.nome} ganhou ${N(e, 400)} de ATQ de vez.`); aviso(elDe(c), `+${N(e, 400)} ATQ de vez`, 'cura'); await render(); },
    atropelar: async e => { const c = ev(e).caiu; if (c) await dano(S.jogadores.length > 2 && c.dono !== e.jogador.id && !J(c.dono).fora ? J(c.dono) : adv(e.jogador), Math.max(100, Math.floor(c.atk / 2))); },
    // ---------- marcas ----------
    bomba: async e => { const c = e.alvo; if (!noCampo(c)) return; c.bomba = { em: fimDaVez(J(c.dono)), n: N(e, 500), mundo: e.carta.mundo }; log(`${e.carta.mundo === 'espaco' ? 'A panela' : 'O barril'} ficou no colo de ${c.nome}: estoura no fim do próximo turno de ${J(c.dono).nome}.`); aviso(elDe(c), e.carta.mundo === 'espaco' ? 'Vai estourar!' : 'Pavio aceso!', 'dano'); await render(); },
    esquecer: async e => { const c = e.alvo; if (!noCampo(c)) return; c.esqueceu = true; log(`${c.nome} esqueceu o que ia fazer: fica sem efeito.`); if (N(e, 0)) mudaAtq(c, -N(e, 0)); aviso(elDe(c), 'Esqueceu!', 'dano'); await render(); },
    provocar: async e => {
      const c = e.alvo; if (!noCampo(c)) return; const t = S.jogadores.length > 2 ? M.proximaVez(e.jogador) - 1 : S.vez === e.jogador.id ? S.turno + 1 : S.turno; c.isca = t; c.defAte = { n: N(e, 800), ate: t };
      const E = ev(e); if (E.tipo === 'ataque' && E.alvoJogador === e.jogador && E.alvo !== c) { E.alvo = c; log(`O ataque mudou de rumo: agora é em ${c.nome}.`); }
      log(`${c.nome} chamou a briga para si (+${N(e, 800)} de DEF).`); aviso(elDe(c), 'Vem em mim!', 'info'); await render();
    },
    cupido: async e => {
      const c = e.carta.fonte, a = e.alvo; if (!c || !noCampo(c) || !noCampo(a)) return; c.vinculo = a.uid; a.vinculo = c.uid;
      log(`${c.nome} e ${a.nome} ficaram amarrados: se um cair, o outro cai junto.`); aviso(elDe(a), 'Flechado!', 'info'); await render();
    },
    ferias: async e => {
      const c = e.alvo; if (!noCampo(c)) return; const X = J(c.dono);
      if (c.ficha) { log(`${c.nome} foi e não voltou.`); paraCemiterio(c); await render(); return; }
      tirar(c); limparMarcas(c); Object.assign(c, { moita: false, defesa: false, buffAtk: 0, volta: null });
      (M.S.ferias = M.S.ferias || []).push({ c, turno: M.proximaVez(X) + (S.vez === X.id ? 0 : S.jogadores.length) }); log(`${c.nome} saiu de férias e volta daqui a pouco.`); await render();
    },
    calar: async e => { const X = adv(e.jogador, ev(e)); X.calado = turnoDele(e.jogador, X); log(`${X.nome} não pode usar Truques ${X.calado === S.turno ? 'neste turno' : 'no próximo turno'}.`); aviso(elJog(X), 'Silêncio!', 'info'); await render(); },
    // ---------- fichas ----------
    fichas: async e => {
      const P = e.jogador; let n = 0; for (let k = 0; k < N(e, 2) && vaga(P) >= 0; k++) { await entra(P, novaFicha(e.carta.qualFicha, P.id), { defesa: true, quieto: k > 0, semResposta: true }); n++; }
      log(n ? `${n} ${n > 1 ? 'fichas entraram' : 'ficha entrou'} no campo de ${P.nome}.` : 'Campo cheio: não coube ninguém.'); await render();
    },
    copiaPirata: async e => {
      const P = e.jogador, c = ev(e).carta; if (!c || vaga(P) < 0) return nada(P, 'Não deu para gravar a cópia.', 'Sem espaço');
      await entra(P, novaFicha('copia', P.id, { nome: `${c.nome.split(',')[0]} (cópia pirata)`, atk: c.atk, def: c.def, nivel: c.nivel || 4, attr: c.attr, foto: c.foto, arte: c.arte, golpeDe: c.golpeDe || c.id }), { log: `${P.nome} fez uma cópia pirata de ${c.nome}.`, semResposta: true });
    },
    // ---------- respostas a um ataque ----------
    // o golpe vai para outro Personagem de quem atacou
    desviarAtaque: async e => {
      const E = ev(e), a = E.atacante, X = E.de; if (!a || !X) return; const L = X.monstros.filter(m => m && m !== a);
      if (!L.length) { E.anulado = true; log(`${a.nome} errou o alvo e não achou mais ninguém.`); return; }
      const bate = L.filter(m => valorMonstro(m) < atk(a)), alvo = bate.length ? [...bate].sort((x, y) => valorMonstro(y) - valorMonstro(x))[0] : maisFraco(L);
      E.alvo = alvo; E.alvoJogador = X; log(`${a.nome} errou de alvo e foi para cima de ${alvo.moita ? 'um Personagem virado' : alvo.nome}, do próprio lado.`); aviso(elDe(alvo), 'Errou de alvo!', 'info'); await espera(300);
    },
    entraNaFrente: async e => {
      const P = e.jogador, E = ev(e), c = P.mao.filter(m => m.tipo === 'parente' && (m.nivel || 4) <= (e.carta.nivelMax || 4)).sort((a, b) => b.def - a.def)[0]; if (!c || vaga(P) < 0) return nada(P, 'Ninguém se ofereceu.');
      await entra(P, c, { defesa: true, log: `${c.nome} pulou na frente: "deixa que eu levo!".`, semResposta: true }); if (noCampo(c) && E.tipo === 'ataque') E.alvo = c;
    },
    // um Personagem do baralho chega para receber o golpe
    reforcoFrente: async e => {
      const P = e.jogador, E = ev(e), L = P.baralho.filter(m => m.tipo === 'parente' && (m.nivel || 4) <= (e.carta.nivelMax || 4)), c = L.sort((a, b) => b.def - a.def)[0]; if (!c || vaga(P) < 0) { E.anulado = true; log('O reforço chegou só no grito: o ataque parou.'); return; }
      await entra(P, c, { defesa: true, log: `${c.nome} chegou de reforço e ficou na frente.`, semResposta: true }); embaralhar(P.baralho); if (noCampo(c) && E.tipo === 'ataque') E.alvo = c;
    },
    bauVira: async e => {
      const P = e.jogador, E = ev(e); if (vaga(P) < 0) { E.anulado = true; log('O baú mordeu a mão de quem atacou: o ataque parou.'); return; }
      const c = novaFicha('bau', P.id); await entra(P, c, { defesa: true, log: 'O baú abriu a boca: era um Personagem!', semResposta: true }); if (E.tipo === 'ataque') E.alvo = c;
    },
    prender: async e => {
      const E = ev(e), a = E.atacante || e.alvo; if (E.tipo === 'ataque') E.anulado = true; if (!noCampo(a)) return; a.preso = M.proximaVez(J(a.dono));
      log(`${a.nome} ficou preso: não ataca, não muda de posição e não usa efeito até o fim do próximo turno dele.`); aviso(elDe(a), 'Preso!', 'info'); await render();
    },
    devolverAtacante: async e => { const E = ev(e); E.anulado = true; if (E.atacante) await FX.devolverInvocado({ ...e, evento: { carta: E.atacante } }); },
    semDano: async e => { const P = e.jogador, E = ev(e); E.semDano = P.id; P.semDano = S.turno; log(`${P.nome} não perde Paciência em batalha neste turno.`); aviso(elJog(P), 'Sem dano neste turno', 'cura'); await render(); },
    viraCura: async e => { const E = ev(e); E.viraCura = e.jogador.id; log(`O dano desta batalha vai virar Paciência para ${e.jogador.nome}.`); aviso(elJog(e.jogador), 'O dano vira cura!', 'cura'); await render(); },
    dadoMestre: async e => {
      const E = ev(e), a = E.atacante, P = e.jogador, r = 1 + Math.floor(sorte() * 6); log(`${P.nome} rolou o dado do Mestre: ${r}.`);
      if (M.tela.dadoFx) await M.tela.dadoFx(r, P); else { aviso(elJog(P), `🎲 ${r}`, r >= 4 ? 'cura' : 'info'); await espera(500); }
      if (r === 1) { log('O dado caiu embaixo da mesa: não valeu nada.'); aviso(elJog(P), 'Caiu embaixo da mesa', 'info'); return; }
      if (r <= 3) { if (noCampo(a)) { mudaAtq(a, -Math.floor(atk(a) / 2)); log(`${a.nome} tropeçou e ficou com metade do ATQ.`); await render(); } return; }
      E.anulado = true; log(r === 6 ? 'Crítico! O golpe voltou.' : 'O Mestre disse que não: o ataque parou.'); if (r === 6 && a && !E.de.fora) await dano(E.de, Math.floor(atk(a) / 2));
    },
    // carta contínua que cobra por ataque: o ataque que a acordou também paga
    catraca: async e => { const X = ev(e).de; if (X && !X.fora) await dano(X, e.carta.taxa || 300); },
    // carta contínua que não deixa os grandes atacarem: o ataque que a acordou também para
    teto: async e => { const E = ev(e); if (E.atacante) { E.anulado = true; log(`${E.atacante.nome} bateu a cabeça e parou.`); aviso(elDe(E.atacante), 'Não passa!', 'info'); await espera(300); } },
    ficar: async () => {},
    // ---------- respostas a outras coisas ----------
    tambemCompro: async e => comprar(e.jogador, Math.min(3, ev(e).n || 1), false, true),
    xarope: async e => { const E = ev(e); log('Trocaram o xarope: o que era cura virou dano.'); if (E.jogador && !E.jogador.fora) await dano(E.jogador, 2 * E.n); },
    troco: async e => { const n = Math.min(N(e, 1500), ev(e).n || 0); if (n) await dano(adv(e.jogador, ev(e)), n); },
    cofrinho: async e => { const n = Math.floor((ev(e).n || 0) / 2); if (n) await curar(e.jogador, n); if (!e.jogador.fora) await comprar(e.jogador, 1, false, true); },
    voltaJa: async e => {
      const P = e.jogador, c = (ev(e).cartas || []).filter(x => P.cemiterio.includes(x) && !x.ficha).sort((a, b) => b.atk - a.atk)[0]; if (!c || vaga(P) < 0) return nada(P, 'Não deu tempo de voltar.');
      await entra(P, c, { log: `${c.nome} pediu só mais cinco minutinhos e voltou.` }); c.quebraFim = fimDaVez(P);
    },
    cansar: async e => {
      const X = ev(e).de || adv(e.jogador), L = X.monstros.filter(m => m && m.atacouEm === S.turno); if (!L.length) return;
      for (const m of L) { m.defesa = true; m.preso = M.proximaVez(X); aviso(elDe(m), 'Cansou!', 'info'); } log(`${L.map(m => m.nome).join(', ')} cansou de tanto atacar: não faz nada no próximo turno.`); som.posicao(); await render();
    },
    apagaTudo: async e => {
      const L = vivos().flatMap(X => X.monstros.filter(m => m && !m.moita && !m.ficha)); if (!L.length) return;
      for (const m of L) Object.assign(m, { moita: true, defesa: true }); som.virar(); log('Apagaram a luz: todo mundo no campo virou para baixo.'); await render();
    },
    // na vez do outro, o seu mais forte dá um golpe
    contraAtaque: async e => {
      const P = e.jogador, X = adv(P, ev(e)), a = maisForte(deFrente(P).filter(m => !(m.preso >= S.turno))); if (!a || X.fora) return nada(P, 'Ninguém para sair da emboscada.');
      const L = X.monstros.filter(Boolean), b = L.filter(m => valorMonstro(m) < atk(a)), alvo = L.length ? (b.length ? maisForte(b) : null) : null; if (L.length && !alvo) return nada(P, `${a.nome} olhou o campo e preferiu esperar.`);
      const era = a.defesa; a.defesa = false; await render(); log(`${a.nome} saiu da emboscada e atacou ${alvo ? (alvo.moita ? 'um Personagem virado' : alvo.nome) : X.nome + ' direto'}.`);
      await M.golpearHist(P, a, X, alvo, {}); if (noCampo(a)) a.defesa = era; await render();
    },
    meiaForca: async e => { const c = ev(e).carta; if (!noCampo(c)) return; c.meia = true; log(`${c.nome} foi feito às pressas: entrou com metade da força.`); aviso(elDe(c), 'Pela metade!', 'dano'); await render(); },
    trocarDono: async e => {
      const P = e.jogador, a = ev(e).carta, b = maisFraco(P.monstros.filter(Boolean)); if (!noCampo(a) || !b) return nada(P, 'Não tinha figurinha para trocar.');
      const X = J(a.dono), ka = X.monstros.indexOf(a), kb = P.monstros.indexOf(b);
      Object.assign(a, { dono: P.id, volta: null, atacou: false, buffAtk: 0 }); Object.assign(b, { dono: X.id, volta: null, buffAtk: 0 }); X.monstros[ka] = b; P.monstros[kb] = a;
      log(`Troca feita: ${a.nome} foi para ${P.nome}, e ${b.nome} foi para ${X.nome}.`); aviso(elDe(a), 'Trocado!', 'info'); await render();
    },
    // copia o Truque que o adversário ativou (o dele também acontece)
    eco: async e => {
      const P = e.jogador, c = ev(e).elo && ev(e).elo.carta; if (!c || !FX[c.fx]) return;
      let alvo; if (c.alvo) { const f = { ...c, dono: P.id }; alvo = humano(P) ? await decidir(P, 'alvo', () => escolherAlvo(P, f), () => botAlvo(P, f)) : botAlvo(P, f); if (!alvo || alvo === CANCELA) return nada(P, 'O eco não achou ninguém.'); }
      log(`O eco repetiu ${c.nome} para ${P.nome}.`); await FX[c.fx]({ carta: { ...c, uid: e.carta.uid, dono: P.id }, jogador: P, alvo }); for (const p of [].concat(c.mais || [])) if (!P.fora && FX[p.fx]) await FX[p.fx]({ carta: { ...c, ...p, uid: e.carta.uid }, jogador: P, alvo });
    },
    // quem ativou paga Paciência ou perde a carta
    cheque: async e => {
      const elo = ev(e).elo; if (!elo) return; const X = elo.jogador, n = N(e, 1000);
      const o = X.paciencia > n ? await opcao(X, [{ id: 'paga', nome: `Pagar ${n}`, texto: `Você perde ${n} de Paciência e o Truque acontece.` }, { id: 'perde', nome: 'Não pagar', texto: 'O Truque é anulado.' }], e.carta, L => (X.paciencia >= 3500 && !['curar', 'comprar'].includes(elo.carta.fx) ? L[0] : L[1])) : { id: 'perde' };
      if (o.id === 'paga') { log(`${X.nome} pagou para a carta valer.`); await dano(X, n, 'custo'); } else { elo.anulado = true; log(`${X.nome} não quis pagar.`); }
    },
    // ---------- efeitos de Personagem ----------
    descartaDestroi: async e => {
      const P = e.jogador; if (!P.mao.length) return; const c = await escolhe(P, [...P.mao], e.carta, 'Escolha 1 carta para descartar', pior(P)); paraCemiterio(c); som.cemiterio(); log(`${P.nome} descartou ${c.nome}.`); await render();
      if (!noCampo(e.alvo)) return; if (M.tela.passoFx) await M.tela.passoFx('meteoro', { P, alvo: e.alvo }); await destruir(e.alvo);
    },
    // v178: puxa a Plateia (só na campanha da banda; nos outros duelos a carta usa o que está em foraDaHistoria)
    plateia: async e => { await M.puxarPlateia(e.jogador, N(e, 1)); },
    // v180: acende o Sinal no Céu (só na campanha de Russópolis; nos outros duelos vale o foraDaHistoria)
    sinal: async e => { await M.acenderSinal(e.jogador, N(e, 1)); },
    curarPorDano: async e => curar(e.jogador, N(e, 500)),
  });

  /* v171 · cartas de busca no duelo novo: quem joga escolhe qual carta vem (o robô fica com a melhor), e todo mundo vê qual foi.
     "puro": só a própria carta citada (a Lhama de Guerra), e não alguém que a tem no nome (Milena na Lhama de Guerra). */
  const QUATRO = ['Carlos', 'Virna', 'Pedro', 'Milena'];
  const buscaveis = (P, h) => P.baralho.filter(c => (h.qualquer || c.tipo === 'parente') && (!(h.nomes || []).length || h.nomes.some(x => M.cita(c, x))) && (!h.puro || !QUATRO.some(n => M.temPessoa(c, n))) && (!h.attr || c.attr === h.attr));
  const umaDeCada = L => [...new Map(L.map(c => [c.id, c])).values()];
  const buscarAntes = FX.buscar;
  FX.buscar = async e => {
    if (!M.S.nova) return buscarAntes(e);
    const P = e.jogador, L = umaDeCada(buscaveis(P, e.carta)).sort((a, b) => valor(P, b) - valor(P, a));
    if (!L.length) return nada(P, 'Não tinha essa carta no baralho.', 'Não tinha no baralho');
    const c = await escolhe(P, L.slice(0, 12), e.carta, 'Escolha 1 carta do baralho', melhor(P));
    P.baralho.splice(P.baralho.indexOf(c), 1); embaralhar(P.baralho); P.mao.push(c);
    log(`${P.nome} buscou ${c.nome} no baralho.`); aviso(elJog(P), `Buscou ${c.nome.split(',')[0]}`, 'cura');
    await render();
  };
  // v171: o escudo que fica no Personagem até ele ser atacado
  FX.escudar = async e => { const a = e.alvo; if (!noCampo(a)) return; a.escudo = { mundo: e.carta.mundo || '', nome: e.carta.nome }; log(`${a.nome} ficou com um escudo: o próximo ataque contra ele para.`); aviso(elDe(a), 'Com escudo!', 'cura'); await render(); };

  /* ================= quando não dá ('' ou nada = dá) ================= */
  const temAdv = P => alvosPossiveis(P, 'parenteAdv').length, eco = new Set(['comprar', 'curar', 'dano', 'pix', 'd20', 'buff', 'buffTodos', 'buffAttr', 'destruir', 'devolver', 'enfraquecer', 'enfraquecerTodos', 'danoTodos', 'cem', 'resgatar', 'descartar', 'destruirFundoAdv', 'invocarDoBaralho', 'chamarIguais', 'reviver', 'roubarCemiterio', 'abraco',
    'espiarTopo', 'encomenda', 'grupo', 'espiarMao', 'cardapio', 'caraCoroa', 'quedaBraco', 'fichas', 'bomba', 'esquecer', 'ferias', 'calar', 'recuperarTruque', 'semBatalha']);
  const soTruque = f => (P, c, E) => c.tipo === 'truque' ? f(P, c, E) : ''; // o efeito de Personagem não trava a entrada dele
  Object.assign(CONDICAO, {
    // v171: ninguém gasta uma carta que não ia fazer nada
    buscar: soTruque((P, c) => (buscaveis(P, c).length ? '' : 'Não tem essa carta no baralho')),
    chamarNome: (P, c) => (vaga(P) < 0 ? 'Campo cheio' : [...P.mao, ...P.baralho].some(x => x.tipo === 'parente' && c.nomes.some(n => M.cita(x, n)) && (x.nivel || 4) <= (c.nivelMax || 6)) ? '' : 'Ninguém para chamar'),
    resgatar: soTruque(P => (noCemiterio(P).length ? '' : 'Cemitério sem Personagem')),
    reviver: soTruque((P, c) => (vaga(P) < 0 ? 'Campo cheio' : noCemiterio(P).some(x => (x.nivel || 4) <= (c.nivelMax || 4)) ? '' : 'Ninguém para trazer de volta')),
    invocarDoBaralho: soTruque((P, c) => (vaga(P) < 0 ? 'Campo cheio' : P.baralho.some(x => x.tipo === 'parente' && (!c.attr || x.attr === c.attr) && (x.nivel || 4) <= (c.nivelMax || 4)) ? '' : 'Ninguém no baralho')),
    buffAttr: soTruque((P, c) => (deFrente(P).some(m => m.attr === (c.attrBuff || c.alvoAttr)) ? '' : 'Ninguém desse tipo no seu campo')),
    buffTodos: soTruque(P => (deFrente(P).length ? '' : 'Ninguém no seu campo')),
    enfraquecerTodos: soTruque(P => (temAdv(P) ? '' : 'Ninguém para enfraquecer')),
    destruirTodosAdv: soTruque(P => (adversarios(P).some(X => X.monstros.some(Boolean)) ? '' : 'Campo do adversário vazio')),
    destruirFundoAdv: soTruque(P => (adversarios(P).some(X => X.fundo.some(Boolean)) ? '' : 'Não tem nada atrás')),
    coroa: P => (M.coroa() === P ? 'Você está na frente' : ''),
    escudar: P => (deFrente(P).some(m => !m.escudo) ? '' : 'Todos já têm escudo'),
    encomenda: (P, c) => (P.paciencia > (c.custo || 800) ? '' : 'Paciência de menos'),
    bazar: (P, c) => (noCemiterio(P).length >= (c.k || 3) ? '' : `Precisa de ${c.k || 3} Personagens no Cemitério`),
    recuperarTruque: (P, c) => (c.tipo === 'truque' && !P.cemiterio.some(x => x.tipo === 'truque' && x.sub !== 'lugar' && x.id !== c.id) ? 'Nenhum Truque no Cemitério' : ''),
    amigoSecreto: P => (P.mao.length >= 2 && adv(P).mao.length ? '' : 'Os dois precisam de carta na mão'),
    espiarMao: (P, c) => (c.tipo === 'truque' && !adv(P).mao.length ? 'O adversário está sem cartas' : ''),
    faxina: (P, c) => (vivos().some(X => X.fundo.some(x => x && x.uid !== c.uid)) ? '' : 'Não tem nada atrás'),
    dividir: P => (adv(P).paciencia > P.paciencia ? '' : 'Só para quem está atrás'),
    imitar: P => (temAdv(P) ? '' : 'Não tem quem imitar'),
    fichas: P => (vaga(P) >= 0 ? '' : 'Campo cheio'),
    maisUm: P => (P.mao.some(c => c.tipo === 'parente') ? '' : 'Ninguém na mão para invocar'),
    calar: (P, c, E) => (adv(P, E).calado >= turnoDele(P, adv(P, E)) ? 'Já está em silêncio' : ''),
    descartaDestroi: P => (P.mao.length ? '' : 'Precisa de 1 carta para descartar'),
    copiaPirata: P => (vaga(P) >= 0 ? '' : 'Campo cheio'),
    entraNaFrente: (P, c) => (vaga(P) >= 0 && P.mao.some(m => m.tipo === 'parente' && (m.nivel || 4) <= (c.nivelMax || 4)) ? '' : 'Ninguém na mão para entrar'),
    trocarDono: (P, c, E) => (P.monstros.some(Boolean) && (!E || !E.carta || !E.carta.ficha) ? '' : 'Precisa de alguém para trocar'),
    viraCura: (P, c, E) => (!E || !E.alvo || (!E.alvo.defesa && !E.alvo.moita && atk(E.atacante) > atk(E.alvo)) || (E.alvo && M.perfura(E.atacante)) ? '' : 'Este ataque não tira Paciência'),
    voltaJa: (P, c, E) => (vaga(P) >= 0 && (!E || !E.cartas || E.cartas.some(x => P.cemiterio.includes(x))) ? '' : 'Ninguém para voltar'),
    cansar: (P, c, E) => (E && E.de && !E.de.monstros.some(m => m && m.atacouEm === S.turno) ? 'Ninguém atacou' : ''),
    contraAtaque: P => (deFrente(P).length ? '' : 'Ninguém para atacar'),
    teto: (P, c, E) => (!E || !E.atacante || (E.atacante.nivel || 4) >= (c.altura || 5) ? '' : 'Este passa pela porta'),
    apagaTudo: P => (vivos().some(X => X.monstros.some(m => m && !m.moita && !m.ficha)) ? '' : 'Ninguém para cima'),
    eco: (P, c, E) => { const x = E && E.elo && E.elo.carta; return !E ? '' : x && x.tipo === 'truque' && eco.has(x.fx) && (!x.alvo || alvosPossiveis(P, x.alvo).length) && !(CONDICAO[x.fx] && CONDICAO[x.fx](P, { ...x, dono: P.id })) ? '' : 'Este Truque não faz eco'; },
    cheque: (P, c, E) => (!E || (E.elo && E.elo.carta.tipo === 'truque') ? '' : 'Só contra Truque'),
  });

  /* ================= o robô ================= */
  const custaCaro = (P, E, n = 700) => { const A = atk(E.atacante), V = E.alvo; return !V ? A >= n : V.moita || A >= valorMonstro(V); };
  const forteAdv = (P, n) => alvosPossiveis(P, 'parenteAdv').some(m => atk(m) >= n);
  const vaiAtacar = P => !M.semAtaque() && !M.travaBatalha(P), prontos = P => deFrente(P).filter(m => !m.defesa && !m.atacou && !(m.preso >= S.turno));
  Object.assign(BOT.usar, {
    sinal: P => (P.sinal || 0) < 3 || sorte() < .3,
    escudar: P => deFrente(P).some(m => !m.escudo && atk(m) >= 1500) && sorte() < .6,
    espiarTopo: () => true, encomenda: P => P.paciencia > 3500, bazar: () => true, recuperarTruque: () => true, grupo: P => deFrente(P).length >= 2 || sorte() < .5,
    amigoSecreto: P => sorte() < .6, espiarMao: P => adv(P).mao.length >= 2, faxina: P => adv(P).fundo.filter(Boolean).length >= 2 && adv(P).fundo.filter(Boolean).length > P.fundo.filter(Boolean).length,
    cardapio: () => true, caraCoroa: P => forteAdv(P, 1600) && P.paciencia > 1500, dividir: P => adv(P).paciencia - P.paciencia >= 1200,
    tudoNada: P => { const m = prontos(P)[0], X = adv(P); return vaiAtacar(P) && !!m && (X.monstros.every(c => !c) ? atk(maisForte(prontos(P))) * 2 >= X.paciencia : forteAdv(P, atk(maisForte(prontos(P))) + 100) && sorte() < .5); },
    bis: P => vaiAtacar(P) && prontos(P).length > 0 && (adv(P).monstros.every(c => !c) || alvosPossiveis(P, 'parenteAdv').some(m => valorMonstro(m) < atk(maisForte(prontos(P))))),
    imitar: P => { const m = prontos(P)[0]; return vaiAtacar(P) && !!m && forteAdv(P, atk(maisForte(prontos(P)))); }, quedaBraco: P => vaiAtacar(P) && prontos(P).length > 0 && forteAdv(P, atk(maisForte(prontos(P))) - 200),
    diretoAgora: P => vaiAtacar(P) && adv(P).monstros.some(Boolean) && prontos(P).some(m => atk(m) >= 1400), maisUm: P => vaga(P) >= 0 && P.mao.some(c => c.tipo === 'parente' && (c.nivel || 4) <= 4),
    bomba: P => forteAdv(P, 1500), esquecer: P => alvosPossiveis(P, 'parenteAdv').some(m => habs(m).some(h => ['sempre', 'turno', 'rapido', 'ativar', 'causou', 'venceu'].includes(h.quando))) && sorte() < .8,
    buffTodos: P => vaiAtacar(P) && prontos(P).length >= 1 && (prontos(P).length >= 2 || forteAdv(P, atk(maisForte(prontos(P))) - 100)), trocarAD: P => vaiAtacar(P) && prontos(P).some(m => def(m) - atk(m) >= 500),
    provocar: () => false, ferias: P => forteAdv(P, 1700), calar: () => sorte() < .5, fichas: P => P.monstros.filter(Boolean).length <= 2, ficar: P => deFrente(P).filter(m => (m.nivel || 4) <= 3).length >= 1 || sorte() < .4,
  });
  Object.assign(BOT.responder, {
    escudar: (P, E) => E.tipo === 'ataque' && !!E.alvo && !E.alvo.moita && !E.alvo.escudo && custaCaro(P, E),
    desviarAtaque: (P, E) => custaCaro(P, E), entraNaFrente: (P, E) => atk(E.atacante) >= 900, reforcoFrente: (P, E) => custaCaro(P, E), bauVira: (P, E) => custaCaro(P, E), prender: (P, E) => custaCaro(P, E),
    devolverAtacante: (P, E) => custaCaro(P, E), semDano: (P, E) => { const A = atk(E.atacante), V = E.alvo; return !V ? A >= 1000 : !V.defesa && !V.moita && A - atk(V) >= 700; },
    viraCura: (P, E) => (!E.alvo ? atk(E.atacante) >= 800 : atk(E.atacante) - atk(E.alvo) >= 500), dadoMestre: (P, E) => custaCaro(P, E), catraca: () => true, teto: () => true, ficar: () => true, provocar: (P, E, c) => E.tipo === 'ataque' && custaCaro(P, E),
    tambemCompro: () => true, xarope: (P, E) => E.n >= 400, troco: (P, E) => E.n >= 600, cofrinho: (P, E) => E.n >= 700, voltaJa: (P, E) => E.carta.atk >= 1400, cansar: (P, E) => E.de.monstros.filter(m => m && m.atacouEm === S.turno).some(m => atk(m) >= 1400),
    apagaTudo: P => { const a = maisForte(deFrente(adv(P))), b = maisForte(deFrente(P)); return !!a && (!b || atk(a) > atk(b)); },
    contraAtaque: P => { const a = maisForte(deFrente(P)), L = adv(P).monstros.filter(Boolean); return !!a && (!L.length || L.some(m => valorMonstro(m) < atk(a))); },
    meiaForca: (P, E) => atk(E.carta) >= 1500, copiaPirata: (P, E) => atk(E.carta) >= 1600, trocarDono: (P, E) => { const b = maisFraco(P.monstros.filter(Boolean)); return !!b && atk(E.carta) >= valorMonstro(b) + 600; },
    eco: (P, E) => { const x = E.elo.carta; return ['destruir', 'devolver', 'ferias', 'bomba'].includes(x.fx) ? forteAdv(P, 1300) : sorte() < .7; }, cheque: (P, E) => E.elo.jogador !== P && sorte() < .75,
    comprar: (P, E) => E.tipo !== 'ativacao' && E.tipo !== 'ataque', invocarDoBaralho: P => vaga(P) >= 0, destruir: (P, E) => E.tipo === 'destruido' && forteAdv(P, 1000), esquecer: () => sorte() < .25, bis: () => false, calar: () => false,
  });
  Object.assign(BOT.alvo, {
    escudar: (P, L, c, E) => { const M2 = L.filter(m => !m.escudo); return E && E.tipo === 'ataque' && E.alvo && M2.includes(E.alvo) ? E.alvo : maisForte(M2) || null; },
    tudoNada: (P, L) => maisForte(L.filter(m => !m.defesa && !m.atacou)) || null, bis: (P, L) => maisForte(L.filter(m => !m.defesa && !(m.preso >= S.turno))) || null, imitar: (P, L) => [...L].filter(m => !m.defesa && !m.atacou).sort((a, b) => atk(a) - atk(b))[0] || null,
    diretoAgora: (P, L) => maisForte(L.filter(m => !m.defesa && !m.atacou)) || null, provocar: (P, L) => [...L].sort((a, b) => def(b) - def(a))[0],
    esquecer: (P, L) => [...L].sort((a, b) => (habs(b).length ? 1000 : 0) + atk(b) - (habs(a).length ? 1000 : 0) - atk(a))[0], cupido: (P, L) => maisForte(L), copiarForca: (P, L) => maisForte(L), ferias: (P, L) => maisForte(L), bomba: (P, L) => maisForte(L.filter(m => !m.bomba)) || null, quedaBraco: (P, L) => maisForte(L),
  });
})();
