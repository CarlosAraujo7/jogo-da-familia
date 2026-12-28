/* A campanha de Russópolis no Modo História ("O Último Pudim") · v180
   A cena de cada acontecimento e de cada habilidade de duelista, o golpe de cada Personagem e a cena das cartas que têm piada
   própria. O resto usa a cena do efeito (POR_FX, em magias-historia.js e cenas-novas.js). Ferramentas: GH, MH e CH.kit. */
window.HeroiHistoria = function (T) {
  'use strict';
  const { GH, MH, CH, rgba, VW, VH } = T;
  const { lim, mix, eo, ei, eio, ac, ms, espera, soma, tinta, luz, cena, solta, objeto, arte, explosao, PAL, GOLPES, ROSTO } = GH;
  // a altura do rosto na arte de cada um (faixa do golpe)
  Object.assign(ROSTO, { cidCarlosCalda: 19, cidVirnaMadame: 21, cidCarlosPlano: 26, cidVirnaEtiqueta: 23, cidZeneCofre: 47, cidVenancioDuble: 40, cidAmoraSuspeita: 32, cidCarlosCapitao: 26, cidVirnaGuardia: 14, cidCarlosBicicleta: 24, cidVirnaRadio: 29, cidPedroMetro: 31, cidMilenaLhamamovel: 23, sincCidDupla: 34, sincCidMerenda: 26, sincCidRobozao: 40, sincCidSindicato: 35 });
  const { CENA, MAGIA, POR_FX, HAB, rio, vapor, poeira, gotas, treme, veu, letra, caixa, campo, painel, mao, baralho, tranco, gel } = MH;
  const { mostra, linha, some, voa, chuva, arcos, cartasDe, vivos, outro, som, mg } = CH.kit;
  const { EV, HB } = CH, CALDA = '#e09a34', FONTE = 'Bangers,Anton,Impact,sans-serif', el = c => caixa(T.el(c));
  const grito = (txt, x, y, tam, D, giro = -.05) => cena(D, (cx, t) => letra(cx, txt, x, y, tam * mix(1.5, 1, eo(t / ms(170))), giro, '#fff3dc', '#7c1a16', Math.min(1, t / ms(90)) * some(t, D, ms(220)), FONTE));
  const pessoas = P => P.monstros.filter(m => m && !m.moita).map(el).filter(Boolean);

  /* ================= os acontecimentos dos lugares ================= */
  Object.assign(EV, {
    // O Museu: o alarme gira, e os lasers cruzam a sala
    async laser() {
      const L = linha(), D = ms(1450), l = L.U * 1.7; som('sino'); setTimeout(() => som('sino'), ms(330));
      cena(D, (cx, t) => { const s = some(t, D, ms(260)), n = 6; tinta(cx); cx.lineCap = 'round'; for (let i = 0; i < n; i++) { const u = eo((t - i * ms(70)) / ms(260)); if (u <= 0) continue; const y0 = mix(L.t, L.b, (i + .5) / n), y1 = mix(L.t, L.b, ((i * 3 + 2) % n + .5) / n), x1 = mix(L.l, L.r, u), yy = mix(y0, y1, u); for (const [w, c, a] of [[9, '#7c1a16', .35], [4, '#d8392c', .85], [1.5, '#ffd9cf', .9]]) { cx.lineWidth = w; cx.strokeStyle = rgba(c, a * s); cx.beginPath(); cx.moveTo(L.l, y0); cx.lineTo(x1, yy); cx.stroke(); } } });
      mostra('alarme', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 60) * .05 }), 220); await espera(ms(1050));
    },
    // Os Telhados: o vento leva a roupa do varal
    async vento() {
      const L = linha(), V = ms(1300); som('golpeSolta', 'voo'); mg('vento');
      chuva(16, V, (cx, b, q) => { const x = mix(-60, VW() + 60, q), y = L.y + (b.v - .5) * L.U * 4 + Math.sin(q * 9 + b.g) * L.U * .5; solta(cx, 'papel', b.v, x, y, L.U * .22 * b.k, b.g + q * 8, Math.min(1, (1 - q) * 6)); });
      mostra('capa', V, t => { const u = t / V; return { x: mix(-L.U * 2, VW() + L.U * 2, u), y: L.y + Math.sin(u * 8) * L.U * .7, l: L.U * 1.9, g: Math.sin(u * 11) * .4 }; }, 40);
      for (const P of vivos()) for (const b of cartasDe(P)) tranco(b, L.U * .12, 0, 700); await espera(V * .85);
    },
    // O Metrô: alguém puxou a alavanca, e a mesa inteira vai para a frente
    async freio() {
      const L = linha(), D = ms(1300), l = L.U * 1.9; mostra('alavanca', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: .5 * eio(lim((t - ms(300)) / ms(130))) }), 200); await espera(ms(420)); som('ferro'); som('golpeBate', 'terra', true); treme(8, 420);
      for (const P of vivos()) for (const b of cartasDe(P)) tranco(b, L.U * .34, 0, 620); grito('SEGURA!', L.x, L.y - l * .8, L.U * .72, ms(760)); await espera(ms(720));
    },
    // O Laboratório: o frasco sem etiqueta vai para o mais forte de cada lado
    async frasco() {
      const L = linha(), l = L.U * 1.5; som('magia'); mostra('frasco', ms(640), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 55) * .12, antes: cx => { soma(cx); luz(cx, L.x, L.y, l, '#9ad67a', .35); } }), 90); await espera(ms(600)); som('golpeSolta', 'voo');
      const A = vivos().map(P => P.monstros.filter(m => m && !m.moita).sort((a, b) => T.M.atk(b) - T.M.atk(a))[0]).map(m => m && el(m)).filter(Boolean);
      await Promise.all(A.map((a, i) => voa('frasco', L, a, { D: 400, l0: l, l1: L.U * .8, giro: 5, vira: i ? -1 : 1 }))); som('agua'); A.forEach(a => vapor(a.x, a.y, L.U, '#b9e59c', ms(900), { n: 9, a: .5, sobe: 1.6 })); await espera(ms(260));
    },
    // A Feira: saiu pastel, e está quente
    async pastel() {
      const L = linha(), l = L.U * 2; som('agua'); vapor(L.x, L.y, L.U * 1.6, '#fff1d6', ms(1100), { n: 10, a: .4, sobe: 2 }); mostra('pastel', ms(700), t => ({ x: L.x, y: L.y - Math.abs(Math.sin(t / ms(230) * Math.PI)) * L.U * .25, l: l * eo(t / ms(200)) }), 90); await espera(ms(640)); som('golpeSolta', 'voo');
      await Promise.all(vivos().map((P, i) => voa('pastel', L, painel(P), { D: 400, l0: l, l1: L.U * .9, giro: 2, vira: i ? -1 : 1 }))); grito('QUENTE!', L.x, L.y, L.U * .7, ms(620)); await espera(ms(260));
    },
    // O Cofre: o volante gira para um lado e para o outro, e a porta cede
    async combinacao() {
      const L = linha(), D = ms(1450), l = L.U * 2.5; mostra('cofreporta', D, t => { const u = t / ms(1050), g = u < .4 ? 2.6 * eio(u / .4) : u < .72 ? mix(2.6, -.9, eio((u - .4) / .32)) : mix(-.9, .5, eio(lim((u - .72) / .28))); return { x: L.x, y: L.y, l: l * eo(t / ms(200)), g }; }, 220);
      [420, 760, 1050].forEach((t, i) => setTimeout(() => { som(i < 2 ? 'clique' : 'ferro'); if (i === 2) { treme(4, 200); gotas(L.x, L.y, L.U, 'moeda', 12, 1); } }, ms(t))); await espera(ms(1200));
    },
    // O Arranha-Céu: o raio cai em quem está mais alto
    async raio() {
      const L = linha(), T0 = vivos().flatMap(P => P.monstros.filter(m => m && !m.moita)), n = Math.max(0, ...T0.map(m => m.nivel || 4)), A = T0.filter(m => (m.nivel || 4) === n).map(el).filter(Boolean); mg('buraco');
      const D = ms(1250); cena(D, (cx, t) => { const k = Math.min(1, t / ms(260)) * some(t, D, ms(320)); tinta(cx); cx.fillStyle = `rgba(8,12,28,${.5 * k})`; cx.fillRect(0, 0, VW(), VH()); });
      await espera(ms(420)); const Q = A.length ? A : [{ x: L.x, y: L.y, w: L.U }]; som('golpeSolta', 'investida');
      Q.forEach(a => mostra('raio', ms(620), t => { const u = ei(t / ms(150)); return { x: a.x, y: mix(-L.U * 2, a.y - L.U * .5, u), l: L.U * 1.1 }; }, 200)); await espera(ms(150)); som('golpeBate', 'divino', true); treme(9, 380); Q.forEach(a => explosao(a.x, a.y, L.U * .9, 'divino', 0, { k: .9, n: .7, np: .6 })); await espera(ms(560));
    },
    // A Represa: a onda passa de um lado ao outro e deixa tudo doce
    async calda() {
      const L = linha(), V = ms(1350), l = L.U * 4; som('agua'); mostra('onda', V, t => { const u = t / V; return { x: mix(-l * .6, VW() + l * .6, u), y: L.y + Math.sin(u * 10) * L.U * .16, l }; }, 40);
      cena(V, (cx, t) => { const u = t / V, a = some(t, V, ms(360)), x = mix(-l * .6, VW() + l * .6, u); tinta(cx); const g = cx.createLinearGradient(0, 0, x, 0); g.addColorStop(0, rgba(CALDA, 0)); g.addColorStop(1, rgba(CALDA, .42 * a)); cx.fillStyle = g; cx.fillRect(0, L.y - L.U * .6, Math.max(0, x), L.U * 1.3); }); treme(4, 500); await espera(V * .8);
      await Promise.all(vivos().map(P => { const g = gel(P), a = painel(P); return g && a && rio(g, a, PAL.divino, { D: 340, w: L.U * .8, peca: 'baba', n: 8 }); }));
    },
    // O Vulcão: um arroto quente, com brasa
    async lava() {
      const L = linha(), D = ms(1400), l = L.U * 2.4; mostra('vulcao', D, t => ({ x: L.x + Math.sin(t / 13) * (t > ms(360) && t < ms(900) ? 4 : 0), y: L.y, l: l * eo(t / ms(220)) }), 220); som('ronco'); await espera(ms(420)); som('golpeBate', 'fogo', true); treme(9, 620);
      gotas(L.x, L.y - l * .4, L.U * 1.5, 'brasa', 22, 1.4); vapor(L.x, L.y - l * .4, L.U * 2, '#cdbfb2', ms(1100), { n: 12, a: .5, sobe: 2.4, abre: 1.6 }); await espera(ms(760));
    },
  });

  /* ================= as habilidades de duelista ================= */
  Object.assign(HB, {
    async eureca(P) { const L = linha(), a = baralho(P) || painel(P), l = L.U * 1.6; som('clique'); mostra('lampada', ms(1150), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(180)), antes: cx => { soma(cx); luz(cx, L.x, L.y - l * .2, l * 1.5, '#ffdf8a', .5 * lim((t - ms(220)) / ms(140))); } }), 200); await espera(ms(300)); mg('brilho'); grito('EURECA!', L.x, L.y - l * 1.05, L.U * .8, ms(820)); await espera(ms(520)); await rio(L, a, PAL.divino, { D: 340, w: L.U * .9, peca: 'papel', n: 10 }); },
    async ninguem(P) { const g = gel(P) || painel(P), f = campo(P), l = f ? f.h * .34 : 90; mg('sai'); await rio(g, f, PAL.luz, { D: 360, w: l * .6, peca: 'coracao', n: 10 }); mostra('mao', ms(900), t => ({ x: f.x, y: mix(f.b, f.y, eo(t / ms(300))), l: l * 1.4 }), 220); await espera(ms(560)); arcos(f.x, f.y, l * 1.6, '#ffcf5e', ms(640)); mg('brilho'); await espera(ms(260)); },
    async etapa(P) { const Q = outro(P), f = campo(Q), b = painel(P), L = linha(), l = L.U * 1.9; mostra('megafone', ms(1450), t => ({ x: L.x - L.U * 1.4, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 50) * .05 }), 200); ['HA.', 'HA.', 'HA.'].forEach((s, i) => setTimeout(() => { som('golpeBate', 'terra', i === 2); treme(3 + i * 2, 220); grito(s, mix(L.x - L.U * .2, f.x, (i + 1) / 3) + (i - 1) * L.U * .9, mix(L.y, f.y, (i + 1) / 3), L.U * (.8 + i * .25), ms(620)); for (const c of cartasDe(Q)) tranco(c, ac(-4, 4), 4, 220); }, ms(220 + i * 300))); await espera(ms(1300)); },
    async etiqueta(P, D, alvo) { const a = alvo && el(alvo); if (!a) return; const b = painel(P) || linha(); som('golpeSolta', 'voo'); await voa('etiqueta', b, { x: a.x, y: a.y }, { D: 420, l0: a.w * .7, l1: a.w * 1.05, giro: 1 }); som('carimbo'); treme(4, 180); tranco(a, 0, 6, 240); mostra('etiqueta', ms(760), () => ({ x: a.x, y: a.y, l: a.w * 1.05, g: -.12 }), 200); await espera(ms(560)); },
  });

  /* ================= os golpes ================= */
  Object.assign(GOLPES, {
    cidCarlosCalda: { t: 'orbe', o: 'pudim', n3: 1, e: 'fogo', n: 'Etapa 47: Sobremesa', chefe: 1 }, cidVirnaMadame: { t: 'martelo', o: 'colher', e: 'divino', n: 'A Colherada Real', chefe: 1 }, cidCarlosPlano: { t: 'orbe', o: 'mapa', e: 'terra', n: 'Conforme o Previsto' }, cidVirnaEtiqueta: { t: 'orbe', o: 'etiqueta', e: 'trevas', n: 'Já Tem Dona' },
    cidZeneCofre: { t: 'boletos', e: 'terra', n: 'Juros sobre Juros', chefe: 1 }, cidVenancioDuble: { t: 'corpo', e: 'fogo', n: 'Queda Ensaiada' }, cidAmoraSuspeita: { t: 'gata', e: 'trevas', n: 'Unha sem Testemunha' },
    cidCarlosCapitao: { t: 'orbe', o: 'frasco', n3: 1, e: 'arcano', n: 'Hipótese Comprovada', chefe: 1 }, cidVirnaGuardia: { t: 'coluna', e: 'luz', n: 'Pouso de Heroína', chefe: 1 }, cidCarlosBicicleta: { t: 'corpo', e: 'vento', n: 'Sem Freio e com Razão' }, cidVirnaRadio: { t: 'orbe', o: 'radio', e: 'luz', n: 'Câmbio, Desligo' },
    cidPedroMetro: { t: 'escudo', e: 'fogo', n: 'Cuidado com as Portas' }, cidMilenaLhamamovel: { t: 'lhama', e: 'vento', n: 'Zero a Cem' }, colherobo: { t: 'martelo', o: 'colher', e: 'terra', n: 'Mexe e Remexe' },
    sincCidDupla: { t: 'corpo', e: 'divino', n: 'Entrada pela Janela', chefe: 1 }, sincCidMerenda: { t: 'caneca', e: 'terra', n: 'Hora do Lanche' }, sincCidRobozao: { t: 'martelo', o: 'colher', e: 'fogo', n: 'Mexida Sísmica', chefe: 1 }, sincCidSindicato: { t: 'boletos', e: 'trevas', n: 'Mensalidade Atrasada' },
  });
  for (const id in GOLPES) if (/^(cid|sincCid|colherobo)/.test(id) && !GH.TEC[GOLPES[id].t]) { console.warn('golpe sem técnica', id, GOLPES[id].t); GOLPES[id].t = 'corpo'; }

  /* ================= as cartas com cena própria ================= */
  Object.assign(CENA, {
    // O Sinal no Céu: o holofote acende, e o molde de pudim aparece redondo lá no alto
    sinalCeu: async K => { const D = ms(1350), l = K.U * 1.5, S0 = { x: linha().x, y: linha().y - K.U * .2 }, r = K.U * 1.35; som('clique'); mostra('holofote', D, t => ({ x: K.x, y: K.y, l: l * eo(t / ms(200)), vira: S0.x < K.x }), 200); await espera(ms(260)); mg('brilho'); cena(ms(1050), (cx, t) => { const a = Math.min(1, t / ms(220)) * some(t, ms(1050), ms(300)); soma(cx); luz(cx, S0.x, S0.y, r * 1.7, '#ffe2a0', .4 * a); tinta(cx); cx.globalAlpha = .82 * a; cx.fillStyle = '#ffeebf'; cx.beginPath(); cx.arc(S0.x, S0.y, r, 0, 7); cx.fill(); cx.globalAlpha = 1; objeto(cx, arte('pudim'), S0.x, S0.y, r * 1.25, 0, a); }); await espera(ms(820)); },
    // Cadê Minha Máscara?: ela sai do rosto e vai embora voando
    mascaraSome: async K => { const a = K.A[0]; if (!a) return; mg('troca'); mostra('disfarce', ms(420), t => ({ x: a.x, y: a.y - a.h * .1, l: a.w * .85 * eo(t / ms(150)) }), 60); await espera(ms(400)); som('golpeSolta', 'voo'); const b = painel(K.P) || K; await voa('disfarce', { x: a.x, y: a.y - a.h * .1 }, b, { D: 480, l0: a.w * .85, l1: K.U * .6, giro: 5 }); tranco(a, 0, 5, 240); },
    // Saiu na Primeira Página: o jornal gira até a manchete ficar de pé
    manchete: async K => { const L = linha(), D = ms(1150), l = K.U * 2.1; som('abrir'); mostra('jornal', D, t => { const u = eo(t / ms(460)); return { x: mix(K.x, L.x, u), y: mix(K.y, L.y, u), l: l * mix(.3, 1, u), g: (1 - u) * -9 }; }, 200); await espera(ms(460)); som('carimbo'); await espera(ms(460)); },
    // Pisou na Calda: a poça se abre embaixo, e quem veio fica
    pocaCalda: async K => { const a = K.atacante || K.A[0]; if (!a) return; const D = ms(1450); som('agua'); cena(D, (cx, t) => { const u = eo(t / ms(420)), s = some(t, D, ms(260)); tinta(cx); for (const [k, c] of [[1.06, '#5e2f0a'], [1, '#c87a22'], [.72, '#efb14e']]) { cx.fillStyle = rgba(c, .9 * s); cx.beginPath(); cx.ellipse(a.x, a.y + a.h * .4, a.w * .92 * u * k, a.h * .2 * u * k, 0, 0, 7); cx.fill(); } }); gotas(a.x, a.y + a.h * .3, K.U, 'baba', 12, .9); await espera(ms(420)); som('baque'); tranco(a, 0, a.h * .06, 520); await espera(ms(520)); },
    // Multa por Voar sem Seta: o papel comprido carimbado em cima de quem entrou
    multaVoo: async K => { const a = K.invocado || K.A[0]; if (!a) return; som('sino'); await voa('contalonga', painel(K.P) || K, a, { D: 420, l0: K.U * .7, l1: a.w * .8, giro: 1 }); som('carimbo'); treme(3, 160); grito('MULTA!', a.x, a.y, a.w * .42, ms(760), -.16); await espera(ms(640)); },
    // Escudo de Tampa de Panela: a tampa gira e para na frente
    tampaGira: async K => { const a = K.A[0] || K; som('golpeSolta', 'voo'); await voa('tampapanela', K, a, { D: 380, l0: K.U * .8, l1: (a.w || K.U) * 1.15, giro: 8 }); som('ferro'); mostra('tampapanela', ms(620), () => ({ x: a.x, y: a.y, l: (a.w || K.U) * 1.15 }), 220); await espera(ms(420)); },
    // Fatias Rigorosamente Iguais: a régua mede, e cada um leva a metade
    reguaFatia: async K => { const L = linha(), l = K.U * 2; mostra('pudim', ms(1050), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)) }), 160); mostra('regua', ms(1050), t => ({ x: L.x, y: mix(L.y - l, L.y - l * .5, eo(t / ms(320))), l: l * 1.3 }), 160); await espera(ms(620)); som('golpeBate', 'terra', false); await Promise.all(vivos().map((P, i) => voa('pudim', L, painel(P), { D: 420, l0: l * .6, l1: K.U * .7, giro: 1, vira: i ? -1 : 1 }))); mg('brilho'); },
  });
  Object.assign(MAGIA, { cidSinal: 'sinalCeu', cidMascara: 'mascaraSome', cidManchete: 'manchete', cidCaldao: 'pocaCalda', cidMulta: 'multaVoo', cidTampa: 'tampaGira', cidFatia: 'reguaFatia' });
  POR_FX.sinal = 'sinalCeu'; if (HAB && !HAB.sinal) HAB.sinal = K => CENA.sinalCeu(K);
};
