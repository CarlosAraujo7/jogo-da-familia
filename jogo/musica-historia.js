/* A campanha da Música no Modo História ("Só Mais Uma") · v178
   A cena de cada acontecimento e de cada habilidade de duelista, o golpe de cada Personagem da banda e a cena das cartas que
   têm piada própria. O resto das cartas usa a cena do efeito (POR_FX, em magias-historia.js e cenas-novas.js).
   As ferramentas são as de golpes-historia.js (GH), magias-historia.js (MH) e capitulo-historia.js (CH.kit). */
window.MusicaHistoria = function (T) {
  'use strict';
  const { GH, MH, CH, rgba, VW, VH } = T;
  const { TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, cena, solta, objeto, arte, explosao, PAL, GOLPES, ROSTO } = GH;
  const { CENA, MAGIA, POR_FX, rio, vapor, poeira, gotas, treme, veu, letra, caixa, campo, painel, mao, baralho, tranco, gel, cartas } = MH;
  const { mostra, linha, some, voa, chuva, arcos, cartasDe, emBando, vivos, outro, som, mg } = CH.kit;
  const { EV, HB } = CH, OURO = '#ffcf5e', FONTE = 'Anton,Impact,sans-serif', el = c => caixa(T.el(c));

  /* ================= os acontecimentos dos lugares ================= */
  Object.assign(EV, {
    // Ensaio na Garagem: três pancadas na parede, e a mesa sente cada uma
    async vizinho() {
      const L = linha(), l = L.U * 4.6, D = ms(1500), B = [ms(340), ms(620), ms(900)]; mostra('muro', D, t => { const b = B.filter(x => t > x).pop(), q = b ? Math.max(0, 1 - (t - b) / ms(200)) : 0; return { x: L.x + Math.sin(t / 14) * q * 7, y: L.y, l: l * eo(t / ms(240)) }; }, 240);
      B.forEach((b, i) => setTimeout(() => { som('golpeBate', 'terra', i === 2); treme(i === 2 ? 8 : 4, 200); gotas(L.x + (i - 1) * L.U * 1.1, L.y, L.U, 'pedra', 6, .8); }, b)); setTimeout(() => cena(ms(620), (cx, t) => letra(cx, 'ABAIXA!', L.x, L.y, L.U * .8, -.07, '#fff3dc', '#7c1a16', Math.min(1, t / ms(90)) * some(t, ms(620), ms(200)), FONTE)), B[2]); await espera(ms(1300));
    },
    // A Passagem de Som: o cabo é jogado para os dois lados, e o som volta
    async cabo() {
      const L = linha(), l = L.U * 1.9; mostra('cabo', ms(640), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(220)), g: Math.sin(t / 70) * .06 }), 120); await espera(ms(560)); som('golpeSolta', 'voo');
      await Promise.all(vivos().map((P, i) => voa('cabo', L, painel(P), { D: 420, l0: l, l1: L.U * .8, giro: 3, vira: i ? -1 : 1, brilho: OURO }))); som('ferro'); mg('brilho');
    },
    // A Van: a curva joga a bagagem de um lado para o outro
    async malas() {
      const L = linha(), [A, B] = vivos(); if (!B) return; som('golpeSolta', 'investida'); treme(6, 320);
      for (const P of vivos()) for (const b of cartasDe(P)) tranco(b, (P === A ? 1 : -1) * L.U * .26, 0, 620);
      const a = mao(A), b = mao(B); if (!a || !b) return; await Promise.all([voa('mala', a, b, { D: 780, l0: L.U * 1.3, l1: L.U * 1.3, giro: 6, arco: .3 }), voa('mala', b, a, { D: 780, l0: L.U * 1.3, l1: L.U * 1.3, giro: -6, arco: .3 })]); som('ferro');
    },
    // O Camarim: o batom passa por cima da mesa e deixa brilho nos dois lados
    async retoque() {
      const L = linha(), D = ms(1050), l = L.U * 1.7; mg('brilho'); mostra('batom', D, t => { const u = t / D; return { x: mix(L.l, L.r, eio(u)), y: L.y + Math.sin(u * 9) * L.U * .5, l, g: .5 + Math.sin(u * 9) * .25, a: some(t, D, ms(160)) }; }, 120);
      cena(D + ms(300), (cx, t) => { tinta(cx); cx.lineCap = 'round'; cx.lineWidth = L.U * .17; cx.strokeStyle = rgba('#d8405a', .8 * some(t, D + ms(300), ms(300))); cx.beginPath(); const n = 40; for (let i = 0; i <= n * Math.min(1, t / D); i++) { const u = i / n, x = mix(L.l, L.r, eio(u)), y = L.y + Math.sin(u * 9) * L.U * .5 + L.U * .8; i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke(); });
      await espera(D * .8); await Promise.all(vivos().map(P => rio(L, painel(P), PAL.luz, { D: 340, w: L.U * .8, peca: 'coracao', n: 8 })));
    },
    // O Bar: a comanda desenrola e bate na mesa
    async comanda() {
      const L = linha(), D = ms(1250), l = L.U * 1.5; som('abrir'); mostra('contalonga', D, t => ({ x: L.x, y: mix(L.t - L.U * 3, L.y, eo(t / ms(420))), l, g: Math.sin(t / 130) * .05 }), 60); await espera(ms(420)); som('carimbo'); treme(4, 200);
      for (const P of vivos()) P.monstros.filter(Boolean).forEach((m, i) => { const b = el(m); if (b) setTimeout(() => { som('clique'); gotas(b.x, b.y, L.U * .7, 'moeda', 5, .7); }, i * ms(90)); }); await espera(ms(640));
    },
    // A Gravadora: a caneta assina embaixo do contrato
    async contrato() {
      const L = linha(), D = ms(1350), l = L.U * 2.2, x0 = L.x - L.U * .7, y0 = L.y + L.U * .72; mg('abre'); mostra('pergaminho', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(230)) }), 200);
      const pt = u => [x0 + u * L.U * 1.4, y0 - Math.sin(u * 15) * L.U * .16 * (1 - u * .5)]; cena(D, (cx, t) => { const u = lim((t - ms(330)) / ms(560)), a = some(t, D, ms(200)); if (u <= 0) return; tinta(cx); cx.lineCap = 'round'; cx.lineWidth = L.U * .06; cx.strokeStyle = rgba('#1c3f70', a); cx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const p = pt(i / 40); i ? cx.lineTo(...p) : cx.moveTo(...p); } cx.stroke(); const p = pt(u); objeto(cx, arte('caneta'), p[0] + L.U * .5, p[1] - L.U * .5, L.U * 1.1, 0, a); }); await espera(ms(960)); som('carimbo'); await espera(ms(200));
    },
    // O Palco: alguém gritou lá do fundo, e a praça foi junto
    async raul() {
      const L = linha(), l = L.U * 3.4, D = ms(1400), txt = 'TOCA RAUL!'; som('torcida'); mostra('plateia', D, t => ({ x: L.x, y: L.y + L.U * .8 - Math.abs(Math.sin(t / ms(170))) * L.U * .28, l: l * eo(t / ms(220)) }), 220);
      cena(D, (cx, t) => letra(cx, txt, L.x, L.y - L.U * 1.2, L.U * .78 * mix(1.7, 1, eo((t - ms(160)) / ms(180))), -.05, '#fff3dc', '#7c1a16', lim((t - ms(160)) / ms(100)) * some(t, D, ms(240)), FONTE)); setTimeout(() => arcos(L.x, L.y - L.U * .4, L.U * 2.6, OURO, ms(820)), ms(200)); await espera(ms(1150));
    },
    // O Apagão: só a lanterna, que passa uma vez e se apaga
    async apagao() {
      const L = linha(), D = ms(1500); som('clique'); mg('buraco');
      cena(D, (cx, t) => { const u = t / D, k = Math.min(1, t / ms(140)) * some(t, D, ms(320)), a = mix(-.72, .72, eio(lim((u - .12) / .68))), X = L.x, Y = VH() * 1.02, R = VH() * 1.05, on = u > .1 && u < .84; tinta(cx); cx.fillStyle = `rgba(5,5,14,${.74 * k})`; cx.fillRect(0, 0, VW(), VH()); if (!on) return; soma(cx); cx.save(); cx.translate(X, Y); cx.rotate(a); const g = cx.createLinearGradient(0, 0, 0, -R); g.addColorStop(0, 'rgba(255,244,190,.5)'); g.addColorStop(1, 'rgba(255,244,190,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(-18, 0); cx.lineTo(18, 0); cx.lineTo(R * .24, -R); cx.lineTo(-R * .24, -R); cx.fill(); cx.restore(); });
      mostra('lanterna', D, t => { const u = t / D, a = mix(-.72, .72, eio(lim((u - .12) / .68))); return { x: L.x, y: VH() * .97, l: L.U * 1.9, g: a - Math.PI / 2 }; }, 160); await espera(ms(1320)); som('clique'); await espera(ms(160));
    },
    // O Condomínio: o síndico desce de roupão, e o barulho murcha
    async sindico() {
      const L = linha(), D = ms(1450), l = L.U * 2.5, P = vivos().find(x => T.M.plateia(x) > 0); som('sino'); mostra('roupao', D, t => { const u = eo(t / ms(420)); return { x: L.x, y: mix(-l, L.y, u) - Math.abs(Math.sin(t / 110)) * L.U * .1 * (1 - u), l }; }, 120);
      await espera(ms(420)); som('carimbo'); treme(5, 220); cena(ms(860), (cx, t) => letra(cx, 'DEPOIS DAS DEZ, NÃO!', L.x, L.y - l * .72, L.U * .5 * mix(1.4, 1, eo(t / ms(160))), -.03, '#fff3dc', '#7c1a16', Math.min(1, t / ms(90)) * some(t, ms(860), ms(200)), FONTE)); await espera(ms(460));
      await Promise.all((P ? [P] : vivos()).map(X => { const a = painel(X); return a && rio(L, a, PAL.fogo, { D: 340, w: L.U * .8, peca: 'papel', n: 7 }); }));
    },
  });

  /* ================= as habilidades de duelista ================= */
  Object.assign(HB, {
    // Direto no Refrão: a partitura pula a introdução e a página certa vem para a mão
    async refrao(P) { const g = gel(P) || painel(P), a = mao(P), L = linha(), l = L.U * 1.9; mg('abre'); mostra('partitura', ms(1000), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 120) * .05, antes: cx => { soma(cx); luz(cx, L.x, L.y, l, '#a6ceff', .4); } }), 200); rio(g, L, PAL.arcano, { D: 360, w: L.U * .8, peca: 'nota', n: 9 }); await espera(ms(620)); await rio(L, a, PAL.divino, { D: 380, w: L.U, peca: 'nota', n: 12 }); },
    // Agora Só Vocês!: o microfone vira para a plateia, e a voz volta para ela
    async coro(P) { const L = linha(), l = L.U * 1.7, a = painel(P); mostra('microfone', ms(1250), t => ({ x: L.x, y: L.y, l: l * .62 * eo(t / ms(180)), g: Math.PI * .8 * eio(lim((t - ms(200)) / ms(300))) }), 200); setTimeout(() => { som('torcida'); arcos(L.x, L.y + L.U * .2, L.U * 2.6, OURO, ms(820)); }, ms(480)); await espera(ms(880)); await rio(L, a, PAL.luz, { D: 380, w: L.U, peca: 'coracao', n: 12 }); mg('brilho'); },
    // Pausa para Explicação: o pergaminho desce sobre o campo do outro, e ninguém mais toca
    async rodape(P) { const f = campo(outro(P)), L = linha(), l = L.U * 2.6; mg('ritual'); veu(f, '#2a1a4a', ms(1500), .5); mostra('pergaminho', ms(1350), t => ({ x: f.x, y: mix(f.t - L.U, f.y, eo(t / ms(380))), l }), 220); cena(ms(1350), (cx, t) => { const n = Math.floor(lim((t - ms(380)) / ms(560)) * 7), a = some(t, ms(1350), ms(200)); tinta(cx); cx.strokeStyle = rgba('#3a2412', .8 * a); cx.lineWidth = L.U * .035; for (let i = 0; i < n; i++) { cx.beginPath(); cx.moveTo(f.x - l * .27, f.y - l * .2 + i * l * .065); cx.lineTo(f.x + l * (.27 - (i % 3) * .05), f.y - l * .2 + i * l * .065); cx.stroke(); } }); await espera(ms(1000)); som('carimbo'); treme(4, 200); await espera(ms(180)); },
    // Eu Ouvi "Mais Uma"?: o disco volta para o começo em cima de quem vai repetir
    async encore(P, D, alvo) { const a = alvo && el(alvo); if (!a) return; const l = a.w * 1.5, V = ms(1000); mg('troca'); mostra('vinil', V, t => { const u = t / V; return { x: a.x, y: a.y, l: l * eo(t / ms(200)), g: -9 * eio(u), a: .92 }; }, 220); await espera(ms(760)); som('golpeCarga', 'trevas', false); cena(ms(700), (cx, t) => letra(cx, 'x2', a.x, a.y - a.h * .1, a.w * .6 * mix(1.6, 1, eo(t / ms(140))), -.08, '#ffe27a', '#4a1430', Math.min(1, t / ms(80)) * some(t, ms(700), ms(180)), FONTE)); tranco(a, 0, -a.h * .1, 380); await espera(ms(240)); },
  });

  /* ================= os golpes ================= */
  // a altura do rosto na arte (%), para a faixa do golpe
  Object.assign(ROSTO, { musCarlosTeclado: 21, musVirnaVoz: 24, musPedroBateria: 20, musMilenaGuitarra: 19, musCarlosOrquestra: 26, musVirnaBis: 17, musPedroSolo: 25, musMilenaMosh: 30, musPlacido: 22, musZene: 27, musRosely: 26, musBibia: 26, musLucymar: 25, musHeitor: 20, musPaulo: 22, musGoodEnd: 23, musCaique: 30, musVenancio: 36, musRejane: 48, musRoadies: 25, musAmora: 32, musGataMae: 34, musCarlotinho: 34, musVizinho: 17, bandaCarlosSuite: 19, bandaVirnaEncore: 20, bandaCarlosPartitura: 28, bandaVirnaMicrofone: 17, bandaHeitorLista: 20, bandaBibiaCritica: 28, bandaAmoraPiano: 39, bandaCarlosOuvido: 22, bandaVirnaBanquinho: 13, bandaPedroParede: 23, bandaPedroBaqueta: 22, bandaMilenaVan: 36, sincBandaCompleta: 19, sincBandaVan: 33, sincBandaFilarmonica: 18, sincBandaFaClube: 42 });
  Object.assign(GOLPES, {
    // a banda de sempre
    musCarlosTeclado: { t: 'musica', o: 'partitura', e: 'arcano', n: 'Fuga em Ré Menor' }, musVirnaVoz: { t: 'musica', o: 'microfone', e: 'luz', n: 'Nota Sustentada' }, musPedroBateria: { t: 'martelo', o: 'baquetas', e: 'fogo', n: 'Virada no Prato' }, musMilenaGuitarra: { t: 'musica', o: 'guitarra', e: 'vento', n: 'Riff com Fuzz' },
    musCarlosOrquestra: { t: 'feixe', e: 'arcano', n: 'Todos no Tutti', chefe: 1 }, musVirnaBis: { t: 'coluna', e: 'divino', n: 'Holofote Só Nela', chefe: 1 }, musPedroSolo: { t: 'martelo', o: 'baquetas', e: 'fogo', n: 'Solo Sem Hora para Acabar', chefe: 1 }, musMilenaMosh: { t: 'martelo', o: 'guitarra', e: 'vento', n: 'Guitarra no Chão', chefe: 1 },
    musPlacido: { t: 'musica', o: 'microfone', e: 'fogo', n: 'Sucesso do Rádio' }, musZene: { t: 'boletos', e: 'terra', n: 'Cachê Adiantado', chefe: 1 }, musRosely: { t: 'caneca', e: 'terra', n: 'Conta da Mesa Seis' }, musBibia: { t: 'perguntas', e: 'luz', n: 'Grito da Primeira Fila' }, musLucymar: { t: 'coluna', e: 'divino', n: 'Orgulho de Mãe' },
    musHeitor: { t: 'escudo', e: 'terra', n: 'Sem Pulseira, Sem Papo' }, musPaulo: { t: 'orbe', o: 'cabo', e: 'arcano', n: 'Retorno no Talo' }, musGoodEnd: { t: 'orbe', o: 'vinil', n3: 1, e: 'arcano', n: 'Contrato de Três Discos', chefe: 1 }, musCaique: { t: 'musica', o: 'microfone', e: 'luz', n: 'Sofrência Acústica' }, musVenancio: { t: 'orbe', o: 'vinil', e: 'fogo', n: 'Disco na Testa' },
    musRejane: { t: 'corpo', e: 'terra', n: 'Cartaz na Frente' }, musRoadies: { t: 'martelo', o: 'amplificador', e: 'terra', n: 'Caixa Pesada' }, musAmora: { t: 'gata', e: 'arcano', n: 'Unha no Alto-Falante' }, musGataMae: { t: 'gata', o: 'gatamae', e: 'vento', n: 'Diva Não Espera' }, musCarlotinho: { t: 'corpo', e: 'terra', n: 'Abraço do Mascote' }, musVizinho: { t: 'orbe', o: 'amplificador', e: 'fogo', n: 'Grave Até o Talo' },
    // os da campanha
    bandaCarlosSuite: { t: 'orbe', o: 'partitura', n3: 1, e: 'trevas', n: 'Quarto Movimento', chefe: 1 }, bandaVirnaEncore: { t: 'coluna', e: 'trevas', n: 'De Novo, do Começo!', chefe: 1 }, bandaCarlosPartitura: { t: 'orbe', o: 'partitura', e: 'trevas', n: 'Compasso Corrigido' }, bandaVirnaMicrofone: { t: 'musica', o: 'microfone', e: 'trevas', n: 'Ninguém Me Tira Daqui' },
    bandaHeitorLista: { t: 'orbe', o: 'megalista', e: 'terra', n: 'Seu Nome Não Está' }, bandaBibiaCritica: { t: 'perguntas', e: 'terra', n: 'Duas Estrelas' }, bandaAmoraPiano: { t: 'gata', e: 'luz', n: 'Dó, Ré, Miau' }, bandaCarlosOuvido: { t: 'musica', o: 'partitura', e: 'arcano', n: 'De Cabeça Mesmo' }, bandaVirnaBanquinho: { t: 'musica', o: 'microfone', e: 'luz', n: 'Baixinho, Mas Acerta' },
    bandaPedroParede: { t: 'martelo', o: 'amplificador', e: 'fogo', n: 'Parede de Som' }, bandaPedroBaqueta: { t: 'orbe', o: 'baquetas', e: 'fogo', n: 'Baqueta Voadora' }, bandaMilenaVan: { t: 'corpo', e: 'vento', n: 'Segura na Curva' },
    sincBandaCompleta: { t: 'musica', o: 'microfone', e: 'divino', n: 'Todo Mundo no Refrão', chefe: 1 }, sincBandaVan: { t: 'musica', o: 'microfone', e: 'fogo', n: 'Coro Desafinado' }, sincBandaFilarmonica: { t: 'feixe', e: 'trevas', n: 'Quatro Horas de Tutti', chefe: 1 }, sincBandaFaClube: { t: 'perguntas', e: 'trevas', n: 'Mais Uma, Já!' },
  });
  // um golpe com objeto só usa técnica que aceita objeto; se a técnica não existir, cai no golpe de corpo
  for (const id in GOLPES) if (/^(mus|banda|sincBanda)/.test(id) && !GH.TEC[GOLPES[id].t]) { console.warn('golpe sem técnica', id, GOLPES[id].t); GOLPES[id].t = 'corpo'; }

  /* ================= as cartas com cena própria ================= */
  Object.assign(CENA, {
    // Canta Comigo!: o microfone vai para o meio e a plateia responde
    coroPlateia: async K => { const L = linha(), l = K.U * 1.15; mostra('microfone', ms(1100), t => { const u = eio(t / ms(360)); return { x: mix(K.x, L.x, u), y: mix(K.y, L.y, u), l: l * (.7 + .3 * u), g: Math.sin(t / 110) * .1 }; }, 120); await espera(ms(420)); som('torcida'); arcos(L.x, L.y, L.U * 2.3, OURO, ms(760)); gotas(L.x, L.y, L.U, 'nota', 12, 1); await espera(ms(420)); },
    // Fumaça de show: sobe do chão e ninguém vê o adversário
    maquinaFumaca: async K => { const f = campo(K.Q); som('golpeSolta', 'voo'); veu(f, '#cfd3e6', ms(1500), .6); for (let i = 0; i < 6; i++) setTimeout(() => vapor(mix(f.l, f.r, (i + .5) / 6), f.b, K.U * 1.6, '#dfe3f2', ms(1100), { n: 9, a: .5, sobe: 2, abre: 1.6 }), i * ms(60)); await espera(ms(760)); },
    // O disco arranhado volta alguns giros e traz o Truque de volta
    discoRiscado: async K => { const l = K.U * 1.7, a = mao(K.P); mg('troca'); mostra('vinil', ms(980), t => { const u = t / ms(980), p = Math.floor(u * 4) / 4 + eo((u * 4) % 1) / 4; return { x: K.x, y: K.y, l: l * eo(t / ms(180)), g: -p * TAU * .8 }; }, 180); [0, 1, 2].forEach(i => setTimeout(() => som('clique'), ms(240) * i + 60)); await espera(ms(760)); if (a) await rio(K, a, PAL.arcano, { D: 340, w: K.U * .9, peca: 'nota', n: 9 }); },
    // Um, dois, três e...: as baquetas contam
    contagem: async K => { ['1', '2', '3'].forEach((n, i) => setTimeout(() => { som('ferro'); cena(ms(300), (cx, t) => letra(cx, n, K.x + (i - 1) * K.U * .9, K.y - K.U * 1.3, K.U * .8 * mix(1.5, 1, eo(t / ms(100))), 0, '#ffe27a', '#4a1430', Math.min(1, t / ms(50)) * some(t, ms(300), ms(90)), FONTE)); }, i * ms(210))); mostra('baquetas', ms(760), t => ({ x: K.x, y: K.y, l: K.U * 1.5 * (1 + .1 * Math.abs(Math.cos(t / ms(210) * Math.PI))), g: 0 }), 60); await espera(ms(680)); if (CENA.reforcos) await CENA.reforcos(K); },
    // Era Playback!: o cabo sai da tomada e a força cai pela metade
    playback: async K => { const a = K.atacante || K.A[0]; if (!a) return; const V = ms(820); mostra('microfone', V, t => { const u = t / V; return { x: a.x, y: a.y - a.h * .1, l: a.w * .5 * eo(t / ms(140)), g: u > .45 ? (u - .45) * 3 : 0 }; }, 120); await espera(ms(380)); som('clique'); gotas(a.x, a.y, K.U, 'nota', 8, .8); tranco(a, 0, a.h * .08, 360); await espera(ms(260)); },
    // A Corda Arrebentou: ela enrola em quem veio
    cordaSolta: async K => { const a = K.atacante || K.A[0]; if (!a) return; const D = ms(980), n = 46; som('ferro'); cena(D, (cx, t) => { const u = eo(t / ms(420)), s = some(t, D, ms(220)); tinta(cx); cx.lineCap = 'round'; for (const [w, c] of [[K.U * .1, '#24160c'], [K.U * .05, '#e8edf4']]) { cx.lineWidth = w; cx.strokeStyle = rgba(c, s); cx.beginPath(); for (let i = 0; i <= n * u; i++) { const q = i / n, an = q * TAU * 3, x = a.x + Math.cos(an) * a.w * .56, y = mix(a.y - a.h * .42, a.y + a.h * .42, q) + Math.sin(an) * a.h * .08; i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke(); } }); await espera(ms(400)); som('golpeBate', 'terra', false); tranco(a, 5, 0, 260); await espera(ms(300)); },
    // Fecha a Cortina!: os dois panos correm e a Batalha acaba
    cortina: async K => { const D = ms(1350), W = VW(), H = VH(); som('golpeSolta', 'investida'); cena(D, (cx, t) => { const u = t < ms(420) ? eo(t / ms(420)) : 1 - ei(lim((t - ms(880)) / ms(470))), w = W * .52 * u; tinta(cx); for (const s of [0, 1]) { const x0 = s ? W - w : 0, n = 9; for (let i = 0; i < n; i++) { const g = cx.createLinearGradient(x0 + i * w / n, 0, x0 + (i + 1) * w / n, 0); g.addColorStop(0, '#5d1018'); g.addColorStop(.5, '#b02a30'); g.addColorStop(1, '#5d1018'); cx.fillStyle = g; cx.fillRect(x0 + i * w / n, 0, w / n + 1, H); } cx.fillStyle = '#d6a23c'; cx.fillRect(x0, H - 14, w, 14); } }); await espera(ms(430)); som('golpeBate', 'terra', false); await espera(ms(520)); },
  });
  Object.assign(MAGIA, { bandaCoro: 'coroPlateia', bandaFumaca: 'maquinaFumaca', bandaVinil: 'discoRiscado', bandaContagem: 'contagem', bandaPlayback: 'playback', bandaCorda: 'cordaSolta', bandaCortina: 'cortina' });
  POR_FX.plateia = POR_FX.plateia || 'coroPlateia'; POR_FX.recuperarTruque = POR_FX.recuperarTruque || 'discoRiscado';
};
