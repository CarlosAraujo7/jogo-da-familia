/* A campanha do Mar de Domingo no Modo História ("Sorvete ou Feijão?") · v182
   A cena de cada acontecimento e de cada habilidade de duelista, e o golpe de cada Personagem do mundo dos piratas (os da era e os do baralho).
   As cartas usam a cena do efeito (POR_FX, em magias-historia.js e cenas-novas.js). Ferramentas: GH, MH e CH.kit. */
window.MarHistoria = function (T) {
  'use strict';
  const { GH, MH, CH, VW, VH } = T;
  const { mix, eo, ei, eio, lim, ms, espera, soma, tinta, luz, cena, solta, PAL, GOLPES, ROSTO } = GH;

  Object.assign(ROSTO, { marCarlos: 21, marVirna: 19, marPedro: 19, marMilena: 24, marCarlosLivros: 23, marVirnaTempestade: 27, marPedroAncora: 34, marMilenaPolvo: 26, marZene: 23, marRosely: 28, marBibia: 26, marLucymar: 26, marHeitor: 32, marPaulo: 31, marGoodEnd: 26, marCaique: 47, marVenancio: 21, marGemeos: 32, marLhama: 23, marAmora: 36, marGataMae: 33, marCarlotinho: 29, ondaCarlosCapitao: 24, ondaVirnaRainha: 31, ondaCarlosBuraco: 31, ondaVirnaEtiqueta: 20, ondaZeneFreezer: 28, ondaHeitorAncora: 24, ondaCarlosCartografo: 23, ondaVirnaFarol: 21, ondaCarlosBinoculo: 26, ondaVirnaColete: 19, ondaPedroRemo: 22, ondaMilenaGolfinho: 19, colherinha: 26, sincOndaRemada: 33, sincOndaRancho: 17, sincOndaEsqueletos: 32, sincOndaFreezer: 19, sincMarAmigos: 33, sincMarPrimas: 23 }); // altura do rosto na arte (%), para a faixa do golpe
  const { rio, vapor, gotas, treme, caixa, campo, painel, baralho, tranco } = MH;
  const { mostra, linha, some, voa, chuva, cartasDe, vivos, som, mg } = CH.kit, { EV, HB } = CH, el = c => caixa(T.el(c));
  const daMesa = () => vivos().flatMap(P => cartasDe(P));
  const adv = P => vivos().filter(X => X !== P);
  const entrega = async (o, L, l0) => { som('golpeSolta', 'voo'); await Promise.all(vivos().map((P, i) => { const b = painel(P); return b && voa(o, L, b, { D: 420, l0, l1: L.U * .8, giro: 1, vira: i ? -1 : 1 }); })); };
  // a onda atravessa a mesa
  const onda = (V, L, l) => mostra('ondamar', V, t => { const u = t / V; return { x: mix(-l * .6, VW() + l * .6, u), y: L.y + Math.sin(u * 9) * L.U * .16, l }; }, 40);

  Object.assign(EV, {
    // O Porto: o peixe pula na chapa e vai um para cada um
    async peixefrito() { const L = linha(), l = L.U * 2; som('baque'); vapor(L.x, L.y - l * .2, L.U * 1.3, '#f4ece0', ms(1100), { n: 9, a: .4, sobe: 2 }); mostra('peixefrito', ms(820), t => ({ x: L.x, y: L.y - Math.abs(Math.sin(t / 120)) * L.U * .3, l: l * eo(t / ms(200)), g: Math.sin(t / 120) * .16 }), 120); await espera(ms(740)); await entrega('peixefrito', L, L.U); },
    // A Ilha: a pá entra na areia três vezes
    async cavaram() { const L = linha(), P0 = ms(330), D = P0 * 3 + ms(260), l = L.U * 2.1; mostra('paareia', D, t => { const q = Math.min(1, (t % P0) / P0), k = t < P0 * 3 ? Math.sin(q * Math.PI) : 0; return { x: L.x, y: L.y - L.U * .5 * k, l: l * eo(t / ms(180)), g: .3 - k * .25 }; }, 200); for (let i = 0; i < 3; i++) { await espera(P0 * .92); som('baque'); gotas(L.x, L.y + L.U * .8, L.U, 'pedra', 7, .7); } treme(3, 220); await espera(ms(240)); },
    // A Calmaria: o barco para, e a vela murcha
    async semvento() { const L = linha(), l = L.U * 2.4, D = ms(1500); mg('vento'); mostra('veleiro', D, t => { const u = eo(t / (D * .7)); return { x: mix(L.x - L.U * 4, L.x, u), y: L.y + Math.sin(t / 260) * L.U * .1, l, g: Math.sin(t / 300) * .06 * (1 - u) }; }, 260); for (const b of daMesa()) tranco(b, 0, L.U * .08, 600); await espera(D * .84); },
    // O Naufrágio: um sopro frio devolve o papel a cada um
    async assombrado() { const L = linha(), D = ms(1350); mg('some'); vapor(L.x, L.y, L.U * 2, '#cfe4ea', D, { n: 14, a: .42, sobe: 1.4 }); mostra('lampiao', D, t => ({ x: L.x + Math.sin(t / 260) * L.U * .5, y: L.y + Math.sin(t / 190) * L.U * .16, l: L.U * 1.7 * eo(t / ms(240)), g: Math.sin(t / 260) * .12, antes: cx => { soma(cx); luz(cx, L.x, L.y, L.U * 2, '#a8dfe8', .34 * some(t, D, ms(260))); } }), 260); await espera(ms(760)); await Promise.all(vivos().map(P => { const b = painel(P); return b && rio(L, b, PAL.gelo || PAL.luz, { D: 380, w: L.U * .7, peca: 'papel', n: 8 }); })); },
    // O Jangadão: a mesa inclina, e a conta escorrega para os dois lados
    async comandamar() { const L = linha(); som('ferro'); for (const b of daMesa()) tranco(b, L.U * .22, 0, 760); treme(3, 420); mostra('contalonga', ms(760), t => ({ x: L.x + Math.sin(t / 180) * L.U * .5, y: L.y, l: L.U * 2 * eo(t / ms(200)), g: Math.sin(t / 180) * .14 }), 120); await espera(ms(700)); await entrega('contalonga', L, L.U * 1.4); som('marcar'); },
    // O Recife: a vitrola toca, e cada carta dá o seu passinho
    async refrao() { const L = linha(), D = ms(1600), l = L.U * 2.2; som('torcida'); mostra('vitrola', D, t => ({ x: L.x, y: L.y - Math.abs(Math.sin(t / 150)) * L.U * .08, l: l * eo(t / ms(200)), g: Math.sin(t / 150) * .05 }), 240); chuva(10, D, (cx, k, q) => solta(cx, 'nota', k.v % 4, L.x + (k.v - .5) * L.U * 6, mix(L.y, L.y - L.U * 3.4 * k.k, eo(q)), L.U * .4 * k.k, Math.sin(q * 6 + k.g) * .3, Math.min(1, q * 6, (1 - q) * 5))); daMesa().forEach((b, i) => setTimeout(() => tranco(b, 0, -L.U * .26, 460), ms(300) + i * ms(70))); await espera(D * .82); },
    // O Farol: a luz varre a mesa de um lado ao outro, devagar
    async clarao() { const L = linha(), D = ms(1600), l = L.U * 2.5; som('sino'); cena(D, (cx, t, u) => { const s = Math.min(1, t / ms(300)) * some(t, D, ms(420)), a = mix(-1.15, 1.15, eio(u)), R = Math.max(VW(), VH()); soma(cx); cx.save(); cx.translate(L.x, L.y - l * .3); cx.rotate(a); for (const v of [-1, 1]) { const g = cx.createLinearGradient(0, 0, v * R, 0); g.addColorStop(0, `rgba(255,232,170,${.3 * s})`); g.addColorStop(1, 'rgba(255,232,170,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(v * R, -R * .13); cx.lineTo(v * R, R * .13); cx.closePath(); cx.fill(); } cx.restore(); }); mostra('farolzinho', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(220)) }), 260); await espera(D * .82); },
    // A Gruta: o chinelo desliza no gelo e leva um
    async escorregou() { const L = linha(), V = ms(1000), l = L.U * 1.6; mg('vento'); mostra('chinelo', V, t => { const u = t / V; return { x: mix(-l, VW() + l, eio(u)), y: L.y + Math.sin(u * 7) * L.U * .14, l, g: 1.4 + u * 5 }; }, 40); await espera(V * .5); som('quedinha'); for (const b of daMesa()) tranco(b, L.U * .12, 0, 460); gotas(L.x, L.y, L.U, 'neve', 9, .8); await espera(V * .45); },
    // O Polvo: dois tentáculos sobem, sacodem a mesa e descem
    async tentaculo() { const D = ms(1500), L = linha(), l = L.U * 4; som('agua'); for (const s of [-1, 1]) mostra('tentaculo', D, t => { const u = Math.min(1, eo(t / ms(420))) * some(t, D, ms(420)); return { x: L.x + s * L.U * 4.2, y: mix(VH() + l, L.y + L.U * .9, u), l, g: s * (.1 + Math.sin(t / 170) * .1), vira: s > 0 }; }, 200); await espera(ms(560)); som('baque'); treme(6, 520); for (const b of daMesa()) tranco(b, L.U * .14, -L.U * .14, 520); gotas(L.x, L.y, L.U * 1.2, 'gota', 12, .9); await espera(ms(660)); },
  });

  Object.assign(HB, {
    async homemaomar(P) { const L = linha(), f = campo(P) || painel(P), a = painel(P) || L; som('golpeSolta', 'voo'); await voa('boiasalva', a, f, { D: 520, l0: L.U, l1: L.U * 2, giro: 2 }); som('agua'); gotas(f.x, f.y, L.U * 1.2, 'gota', 12, .9); mostra('boiasalva', ms(760), t => ({ x: f.x, y: f.y + Math.sin(t / 150) * L.U * .12, l: L.U * 2 }), 240); await espera(ms(560)); mg('brilho'); },
    async todosremam(P) { const L = linha(), l = L.U * 2.6, V = ms(1300), s = T.M.S.jogadores.indexOf(P) ? -1 : 1; som('agua'); mostra('veleiro', V, t => { const u = t / V; return { x: mix(s > 0 ? -l : VW() + l, s > 0 ? VW() + l : -l, u), y: L.y + Math.sin(u * 14) * L.U * .16, l, vira: s < 0 }; }, 40); cartasDe(P).forEach((b, i) => setTimeout(() => tranco(b, 0, -L.U * .24, 420), ms(260) + i * ms(90))); await espera(V * .8); mg('forca'); },
    async xmarca(P) { const X = adv(P)[0], b = X && (painel(X) || campo(X)), L = linha(); if (!b) return; som('golpeSolta', 'voo'); await voa('paareia', painel(P) || L, b, { D: 440, l0: L.U, l1: L.U * 1.7, giro: 1 }); for (let i = 0; i < 2; i++) { som('baque'); gotas(b.x, b.y, L.U, 'pedra', 8, .8); treme(3, 180); await espera(ms(240)); } const a = baralho(P) || painel(P); if (a) await rio(b, a, PAL.terra, { D: 380, w: L.U * .6, peca: 'papel', n: 7 }); },
    async seteportas(P) { const X = adv(P)[0], f = X && campo(X), L = linha(); som('ferro'); mg('vento'); if (f) { vapor(f.x, f.y, L.U * 2.4, '#dff2fa', ms(1300), { n: 16, a: .44, sobe: 1 }); chuva(18, ms(1300), (cx, k, q) => solta(cx, 'neve', k.v % 4, f.x + (k.v - .5) * L.U * 9, mix(f.y - L.U * 2, f.y + L.U * 2, q), L.U * .34 * k.k, k.g + q * 2, Math.min(1, q * 6, (1 - q) * 5))); cartasDe(X).forEach(b => tranco(b, L.U * .05, 0, 700)); } await espera(ms(1000)); },
  });

  const g = (t, e, n, op) => ({ t, e, n, ...op }), X = { chefe: 1 };
  Object.assign(GOLPES, {
    // a coleção
    marCarlos: g('orbe', 'vento', 'Para Aquele Lado!', { o: 'mapa' }), marVirna: g('orbe', 'luz', 'Boia na Testa', { o: 'boiasalva' }), marPedro: g('martelo', 'fogo', 'Bala no Braço'), marMilena: g('corpo', 'vento', 'Pulo da Gávea'),
    marCarlosLivros: g('grimorio', 'arcano', 'Capítulo Molhado', X), marVirnaTempestade: g('coluna', 'divino', 'Trovão com Hora Marcada', X), marPedroAncora: g('martelo', 'terra', 'Quarta Série de Doze', { ...X, o: 'ancora' }), marMilenaPolvo: g('corpo', 'trevas', 'Abraço de Oito Braços', X),
    marZene: g('boletos', 'trevas', 'Taxa de Uso do Mar', X), marRosely: g('orbe', 'fogo', 'Peixe do Dia', { o: 'peixefrito' }), marBibia: g('perguntas', 'arcano', 'E o Casamento?'), marLucymar: g('feixe', 'divino', 'Já São Dez Horas'), marHeitor: g('lamina', 'trevas', 'Revista Geral', X), marPaulo: g('orbe', 'vento', 'Cheguei! Cadê a Ilha?', { o: 'mapa' }),
    marGoodEnd: g('espadas', 'divino', 'Ordem do Almirante', X), marCaique: g('musica', 'vento', 'Canção de Uma Pessoa Só'), marVenancio: g('lamina', 'vento', 'Espada de Papelão'), marGemeos: g('orbe', 'terra', 'Balde Duplo', { o: 'caixote', n3: 1 }),
    marLhama: g('cuspe', 'terra', 'Cuspe Salgado'), marAmora: g('gata', 'trevas', 'Unha no Leme'), marGataMae: g('gata', 'fogo', 'Dona do Convés', { o: 'gatamae' }), marCarlotinho: g('travesseiro', 'terra', 'Proa Fofinha'), colherinha: g('orbe', 'luz', 'Colherada', { o: 'colherona' }),
    // a campanha
    ondaCarlosCapitao: g('orbe', 'terra', 'Quadragésimo Buraco', { ...X, o: 'paareia' }), ondaVirnaRainha: g('coluna', 'gelo', 'Sete Portas de Frio', X), ondaCarlosBuraco: g('orbe', 'terra', 'Areia no Olho', { o: 'paareia' }), ondaVirnaEtiqueta: g('boletos', 'gelo', 'Isso Tem Dona'), ondaZeneFreezer: g('boletos', 'gelo', 'Diária Vencida', X), ondaHeitorAncora: g('lamina', 'trevas', 'Qual É a Senha?'),
    ondaCarlosCartografo: g('orbe', 'divino', 'Colher para Todos', { ...X, o: 'colherona', n3: 1 }), ondaVirnaFarol: g('feixe', 'luz', 'Luz de Voltar para Casa', X), ondaCarlosBinoculo: g('orbe', 'vento', 'Lado Errado da Luneta', { o: 'bota' }), ondaVirnaColete: g('orbe', 'luz', 'Boia Bem Apertada', { o: 'boiasalva' }), ondaPedroRemo: g('martelo', 'terra', 'Remada Alta'), ondaMilenaGolfinho: g('corpo', 'vento', 'Salto do Golfinho'),
    sincOndaRemada: g('dupla', 'vento', 'Um, Dois! Um, Dois!', X), sincOndaRancho: g('caneca', 'fogo', 'Sino do Almoço'), sincOndaEsqueletos: g('espadas', 'trevas', 'Assalto à Geladeira', X), sincOndaFreezer: g('martelo', 'gelo', 'Porta no Dedo', { o: 'caixa' }), sincMarAmigos: g('dupla', 'terra', 'Dois Remos, Um Bote', X), sincMarPrimas: g('dupla', 'divino', 'O Oitavo Mar', X),
  });
  for (const id in GOLPES) if (/^(mar[A-Z]|onda[A-Z]|sincMar|sincOnda)/.test(id) && !GH.TEC[GOLPES[id].t]) { console.warn('golpe sem técnica', id, GOLPES[id].t); GOLPES[id].t = 'corpo'; }
};
