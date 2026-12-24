/* v164 · A campanha do espaço na mesa do Modo História (só no computador, 1x1).
   Aqui ficam só as coisas deste mundo: o golpe de cada Personagem, a cena de cada carta, os lugares e as cores.
   As ferramentas são as mesmas da fantasia: golpes-historia.js (GH), magias-historia.js (MH) e imersao-historia.js (IM).
   Os objetos são desenhados em golpes/desenhos-espaco.js. Sem riscos de luz, sem piscar: o "laser" é uma cápsula larga e
   macia, e o salto no hiperespaço é a nave crescendo, não as estrelas virando linhas. */
window.EspacoHistoria = function (T) {
  'use strict';
  const { GH, MH, IM, rgba, VW, VH } = T;
  const { TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, cena, nuvem, solta, raio, anel, marca, objeto, arte, explosao, labaredas, marcarFim, PAL, TEC, GOLPES, ROSTO, JEITO, ponto, coice, arremesso } = GH;
  const { CENA, HAB, MAGIA, JEITO_HAB, forca, rio, vapor, poeira, gotas, treme, veu, letra, mostra, caixa, fila, campo, painel, vaga, mao, baralho, gel, tranco, sombra, redemoinho, copia, investe, acaba, tiro, curva, some, barra, cartas, centro, corpo, zzz } = MH;
  const som = (n, ...a) => { const f = T.som()[n]; if (f) try { f(...a); } catch (er) { console.warn('som', n, er); } }, mg = (n, desde = 0) => som('mg', n, desde);
  const OURO = '#ffcf5e', FRIO = '#7cc8ff', QUENTE = '#ff7a2a', NOITE = '#0b1230';

  /* ================= pincéis do espaço ================= */
  // projétil de energia: cápsula curta, larga e macia
  function projetil(cx, x, y, ang, comp, larg, P, a = 1) { if (!(a > .004)) return; cx.save(); soma(cx); cx.translate(x, y); cx.rotate(ang); cx.scale(comp / larg, 1); luz(cx, 0, 0, larg * 1.5, P.forte, .6 * a); luz(cx, 0, 0, larg * .95, P.claro, .85 * a); luz(cx, larg * .12, 0, larg * .5, '#ffffff', a); cx.restore(); }
  // um solzinho: superfície que borbulha, sem raios saindo
  function sol(cx, x, y, r, t, a = 1) {
    if (r < 2) return; soma(cx); luz(cx, x, y, r * 2.5, '#ff6a1c', .5 * a);
    tinta(cx); for (let i = 0; i < 7; i++) { const g = t / 520 + i * TAU / 7; nuvem(cx, x + Math.cos(g) * r * .34, y + Math.sin(g) * r * .34, r * .92, i % 2 ? '#e8581a' : '#b8360a', .85 * a, g, i & 3); }
    soma(cx); for (let i = 0; i < 9; i++) { const g = t / 300 + i * TAU / 9, q = r * (.5 + .16 * Math.sin(t / 110 + i * 2)); luz(cx, x + Math.cos(g) * q, y + Math.sin(g) * q, r * .5, i % 2 ? '#ffb23a' : '#ff8a24', .55 * a); }
    luz(cx, x, y, r * 1.05, '#ffd27a', .8 * a); luz(cx, x, y, r * .55, '#fff6d8', .85 * a);
  }
  // o buraco negro: disco de matéria por trás, o miolo preto com a borda acesa e o disco passando na frente
  function buraco(cx, x, y, r, t, a = 1) {
    if (r < 1.5 || !(a > .004)) return; const inc = -.16;
    const disco = frente => { cx.save(); cx.translate(x, y); cx.rotate(inc); cx.beginPath(); cx.rect(-r * 4, frente ? 0 : -r * 2, r * 8, r * 2); cx.clip(); cx.scale(1, .27); soma(cx); for (const [k, l, c, q] of [[2.5, .9, '#c4481a', .3], [2, .7, '#ff9a3c', .42], [1.55, .5, '#ffd9a0', .55]]) { cx.beginPath(); cx.arc(0, 0, r * k, 0, TAU); cx.lineWidth = r * l; cx.strokeStyle = rgba(c, q * a); cx.stroke(); } for (let i = 0; i < 7; i++) { const g = -t / 380 + i * 2.1, q = r * (1.45 + (i % 3) * .5); luz(cx, Math.cos(g) * q, Math.sin(g) * q, r * .6, '#ffe2b0', .5 * a); } cx.restore(); };
    soma(cx); luz(cx, x, y, r * 2.6, '#ff8a3c', .32 * a); disco(false);
    tinta(cx); cx.globalAlpha = a; const g = cx.createRadialGradient(x, y, r * .8, x, y, r * 1.12); g.addColorStop(0, '#000003'); g.addColorStop(.72, '#04020a'); g.addColorStop(1, 'rgba(4,2,10,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r * 1.12, 0, TAU); cx.fill(); cx.globalAlpha = 1;
    soma(cx); for (const [l, q] of [[.3, .16], [.16, .3], [.06, .8]]) { cx.beginPath(); cx.arc(x, y, r * 1.05, 0, TAU); cx.lineWidth = r * l; cx.strokeStyle = rgba('#ffe6bd', q * a); cx.stroke(); }
    disco(true);
  }
  // estaca de gelo: duas faces, clara e funda
  function estaca(cx, x, y, alt, larg, inc, a = 1) {
    if (alt < 2 || !(a > .004)) return; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(inc); cx.lineJoin = 'round';
    const f = (P, c) => { cx.beginPath(); P.forEach((p, i) => i ? cx.lineTo(p[0] * larg, p[1] * alt) : cx.moveTo(p[0] * larg, p[1] * alt)); cx.closePath(); cx.fillStyle = c; cx.fill(); };
    f([[-.5, .04], [-.4, -.6], [0, -1], [.5, -.52], [.46, .06], [0, .1]], '#dff5ff'); f([[.04, .1], [0, -1], [.5, -.52], [.46, .06]], '#6fbfe8'); f([[-.5, .04], [-.4, -.6], [-.2, -.42], [-.18, .08]], '#ffffff');
    cx.beginPath(); [[-.5, .04], [-.4, -.6], [0, -1], [.5, -.52], [.46, .06], [0, .1]].forEach((p, i) => i ? cx.lineTo(p[0] * larg, p[1] * alt) : cx.moveTo(p[0] * larg, p[1] * alt)); cx.closePath(); cx.lineWidth = Math.max(1.2, larg * .07); cx.strokeStyle = '#1d4f78'; cx.stroke(); cx.restore();
  }
  // moita de gelo que nasce do chão em volta de um ponto; f(t) = quanto já cresceu
  const moita = (w, n, alto = 1) => lista(n, i => { const k = i / (n - 1) * 2 - 1; return { x: k * w * .95 + ac(-.08, .08) * w, y: (1 - k * k) * w * .3 + ac(-.1, .1) * w, h: w * (1.75 - Math.abs(k) * .85) * ac(.85, 1.12) * alto, l: w * ac(.3, .42), g: k * .5 + ac(-.06, .06), at: Math.abs(k) * .35 + ac(0, .1) }; }).sort((a, b) => a.y - b.y);
  const pinta = (cx, M, x, y, u, a = 1) => { for (const e of M) { const q = lim((u - e.at) / (1 - e.at)); if (q > 0) estaca(cx, x + e.x, y + e.y, e.h * (1 - Math.pow(1 - q, 3)), e.l, e.g, a); } };
  const chao = (cx, x, y, r, cor, a) => { soma(cx); cx.save(); cx.translate(x, y); cx.scale(1, .62); luz(cx, 0, 0, r, cor, a); luz(cx, 0, 0, r * .55, '#ffffff', a * .4); cx.restore(); };
  // desenha um objeto que viaja de lado (o desenho olha para a direita)
  const deLado = (cx, im, x, y, l, g, a, s) => { cx.save(); cx.translate(x, y); if (s < 0) cx.scale(-1, 1); objeto(cx, im, 0, 0, l, g, a); cx.restore(); };

  /* ================= técnicas de golpe =================
     Mesma forma das de golpes-historia.js: antes(K, D) enquanto a carta junta energia, solta(K) até a batida. */
  Object.assign(TEC, {
    /* um objeto da piada, arremessado: { o, tam, voltas, fim, p = o que ele espalha } */
    joga: { voo: 340, async solta(K) { const G = K.G; await arremesso(K, G.o, G.tam || 1.4, G.voltas == null ? 1.5 : G.voltas, G.fim || 0); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { peca: G.p, np: 1.5, n: .75 }); await espera(ms(130)); } },
    /* canhões: rajada curta dos dois lados da carta */
    laser: { voo: 370, async solta(K) {
      const n = 4 + K.nivel * 2, V = ms(190), passo = ms(58), w = K.aw, B = lista(n, i => ({ at: i * passo, s: i % 2 ? 1 : -1, x: K.ax + (i === n - 1 ? 0 : ac(-.32, .32) * w), y: K.ay + (i === n - 1 ? 0 : ac(-.36, .36) * w), ok: 0 })), Z = (n - 1) * passo + V;
      coice(K); K.som('voo');
      cena(Z + ms(80), (cx, t) => { B.forEach((b, i) => {
        const u = (t - b.at) / V; if (u <= 0) return; const x0 = K.alto[0] - K.uy * b.s * K.w * .5 + K.ux * K.h * .42, y0 = K.alto[1] + K.ux * b.s * K.w * .5 + K.uy * K.h * .42;
        if (u < .5) { soma(cx); luz(cx, x0, y0, K.w * .62 * (1 - u), K.P.claro, .85 * (1 - u * 2)); }
        if (u >= 1) { if (!b.ok) { b.ok = 1; if (i < n - 1) explosao(b.x, b.y, w * .48, K.E, 0, { n: .4, np: .3 }); } return; }
        const v = u * (.65 + .35 * u); projetil(cx, mix(x0, b.x, v), mix(y0, b.y, v), Math.atan2(b.y - y0, b.x - x0), w * .92, w * .3, K.P);
      }); });
      await espera(Z); K.bate(); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(130));
    } },
    /* rasante: a navinha corta o campo de lado e passa raspando no alvo (n3: o salto, maior e mais fundo) */
    rasante: { voo: 330, async solta(K) {
      const im = arte(K.G.o || 'navinha'), salto = K.G.n3, D = ms(660), w = K.aw, s = K.meu ? 1 : -1, tam = w * (salto ? 4.4 : 3.1), F = lista(46, i => ({ u: i / 46, dy: ac(-.16, .16) * w, r: w * ac(.32, .62) * (salto ? 1.35 : 1), v: i & 3 }));
      coice(K); K.som('investida');
      const pos = u => [K.ax + s * w * mix(-7.4, 8.4, u), K.ay + w * mix(.85, -1.15, u) + Math.sin(Math.PI * u) * w * .32], cresce = u => salto ? mix(.35, 1.12, eio(u * 1.6)) : mix(.85, 1.08, Math.sin(Math.PI * u));
      cena(D + ms(460), (cx, t) => {
        tinta(cx); for (const f of F) { const q = (t - f.u * D) / ms(460); if (q <= 0 || q >= 1) continue; const p = pos(f.u - .06); nuvem(cx, p[0], p[1] + f.dy - q * w * .3, f.r * (.5 + q), K.P.po, .55 * (1 - q), f.v, f.v); }
        soma(cx); for (const f of F) { const q = (t - f.u * D) / ms(210); if (q <= 0 || q >= 1) continue; const p = pos(f.u - .05); luz(cx, p[0], p[1], f.r * 1.25 * (1 - q * .5), q < .4 ? K.P.claro : K.P.forte, .5 * (1 - q)); }
        const u = t / D; if (u >= 1) return; const p = pos(u), k = cresce(u), a = Math.min(1, u * 9, (1 - u) * 8); sombra(cx, p[0], K.ay + w * 1.25, tam * .42 * k, a); soma(cx); luz(cx, p[0] - s * tam * k * .48, p[1] + w * .06, w * .8 * k, '#ffb35a', .85 * a);
        deLado(cx, im, p[0], p[1] + Math.sin(t / 60) * w * .02, tam * k, mix(.06, -.2, u), a, s);
      });
      await espera(D * .5); K.varre = s; K.bate(salto ? 1.4 : 1); explosao(K.ax, K.ay, w, K.E, K.nivel, { n: 1.1 });
      if (salto) cena(ms(760), (cx, t, u) => { soma(cx); for (const d of [0, .16, .32]) { const q = (u - d) / .68; if (q > 0 && q < 1) anel(cx, K.ax, K.ay, w * (.5 + 3.2 * eo(q)), w * .24 * (1 - q), K.P.claro, .8 * (1 - q), .5); } });
      await espera(ms(150));
    } },
    /* a frota: três caças param em formação ao lado da carta e atiram juntos */
    frota: { voo: 420, antes(K, D) {
      const im = arte(K.G.o || 'caca'), ang = Math.atan2(K.uy, K.ux), w = K.w, N = lista(3, i => ({ l: (i - 1) * w * 1.32, t: Math.abs(i - 1) * w * .62 })), Z = D + ms(460);
      K.nave = (i, f = 0) => { const n = N[i]; return [K.alto[0] - K.uy * n.l + K.ux * (w * .95 - n.t + f), K.alto[1] + K.ux * n.l + K.uy * (w * .95 - n.t + f)]; };
      cena(Z + ms(520), (cx, t) => N.forEach((n, i) => { const u = eo((t - D * .1 - i * ms(45)) / (D * .55)), sai = ei((t - Z) / ms(520)); if (u <= 0) return; const [x, y] = K.nave(i, -w * 4 * (1 - u) + sai * w * 11 + Math.sin(t / 170 + i * 2) * w * .05), a = u * (1 - sai * .8);
        soma(cx); luz(cx, x - K.ux * w * .62, y - K.uy * w * .62, w * (.45 + .35 * sai), '#ffb35a', .85 * a); objeto(cx, im, x, y, w * 1.3, ang, a); }));
    }, async solta(K) {
      const n = 6 + K.nivel * 3, V = ms(190), passo = ms(38), w = K.aw, Z = (n - 1) * passo + V, B = lista(n, i => ({ at: i * passo, k: [1, 0, 2][i % 3], x: K.ax + (i === n - 1 ? 0 : ac(-.35, .35) * w), y: K.ay + (i === n - 1 ? 0 : ac(-.4, .4) * w), ok: 0 }));
      K.som('voo');
      cena(Z + ms(60), (cx, t) => B.forEach((b, i) => { const u = (t - b.at) / V; if (u <= 0) return; const [x0, y0] = K.nave(b.k, K.w * .6); if (u < .5) { soma(cx); luz(cx, x0, y0, K.w * .5, K.P.claro, .8 * (1 - u * 2)); } if (u >= 1) { if (!b.ok) { b.ok = 1; if (i < n - 1) explosao(b.x, b.y, w * .46, K.E, 0, { n: .35, np: .25 }); } return; } const v = u * (.65 + .35 * u); projetil(cx, mix(x0, b.x, v), mix(y0, b.y, v), Math.atan2(b.y - y0, b.x - x0), w * .85, w * .28, K.P); }));
      await espera(Z); K.bate(1.2); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(150));
    } },
    /* a teoria do buraco negro: abre em cima do alvo, puxa tudo o que estava na mesa e se fecha de uma vez */
    buraco: { voo: 640, antes(K, D) { K.t0 = performance.now() + D * .35; }, async solta(K) {
      const S1 = ms(500), Q = ms(130), w = K.aw, r0 = w * (.62 + K.nivel * .14), t0 = K.t0, ja = Math.max(0, performance.now() - t0), Z = S1 + Q;
      const L = lista(44, i => ({ a: ac(0, TAU), d: w * ac(1.8, 4.8), at: ac(0, .62), p: ['papel', 'parafuso', 'caco', 'papel'][i % 4], v: i % 4, t: w * ac(.16, .3) }));
      coice(K); K.som('carga'); mg('buraco', .3);
      cena(Z, (cx, t) => {
        const u = lim(t / S1), f = t > S1 ? 1 - ei((t - S1) / Q) : 1, r = r0 * eo(u * 2.2) * f;
        soma(cx); luz(cx, K.ax, K.ay, r0 * 4.4 * eo(u * 2), K.P.forte, .35 * f);
        tinta(cx); for (const l of L) { const q = (u - l.at) / .38; if (q <= 0 || q >= 1) continue; const e = 1 - ei(q), an = l.a + q * 3.2; nuvem(cx, K.ax + Math.cos(an + .2) * l.d * e, K.ay + Math.sin(an + .2) * l.d * .62 * e, l.t * 2.2, K.P.fundo, .35 * e, an, l.v); solta(cx, l.p, l.v, K.ax + Math.cos(an) * l.d * e, K.ay + Math.sin(an) * l.d * .62 * e, l.t * (.35 + .75 * e), an * 2, Math.min(1, q * 6)); }
        buraco(cx, K.ax, K.ay, r, t + ja, 1);
        if (f < 1) { soma(cx); luz(cx, K.ax, K.ay, w * .9 * (1 - f), '#ffffff', 1 - f); }
      });
      await espera(Z); K.bate(1.5); explosao(K.ax, K.ay, w, 'trevas', Math.max(1, K.nivel), { semSuga: 1 }); cena(ms(900), (cx, t, u) => { soma(cx); for (const d of [0, .2]) { const q = (u - d) / .8; if (q > 0) anel(cx, K.ax, K.ay, w * (.4 + 3.6 * eo(q)), w * .3 * (1 - q), d ? K.P.claro : '#ffd9a0', .8 * (1 - q), .5); } });
      await espera(ms(170));
    } },
    /* trinta e sete graus: um sol pequeno cresce em cima do alvo e desce */
    sol: { voo: 260, antes(K, D) {
      const w = K.aw, X = K.ax, Y = Math.max(w * .9, K.ay - w * 2.1); K.sol = [X, Y];
      cena(D, (cx, t, u) => { const q = eo((u - .15) / .85); if (q <= 0) return; tinta(cx); cx.save(); cx.globalAlpha = .3 * q; cx.fillStyle = '#2a0c02'; cx.beginPath(); cx.ellipse(X, K.ay, w * 1.5 * q, w * .9 * q, 0, 0, TAU); cx.fill(); cx.restore(); sol(cx, X, Y, w * .95 * q, t, 1); });
    }, async solta(K) {
      const V = ms(260), w = K.aw, [X, Y] = K.sol; K.som('investida');
      cena(V, (cx, t, u) => { const e = ei(u) * .7 + u * .3; sol(cx, X, mix(Y, K.ay, e), w * (.95 + .25 * e), t + 900, 1); });
      await espera(V); K.bate(1.5); explosao(K.ax, K.ay, w, 'fogo', Math.max(1, K.nivel)); labaredas(K.ax, K.ay, w, Math.max(1, K.nivel)); K.racha();
      cena(ms(900), (cx, t, u) => { soma(cx); for (const d of [0, .18]) { const q = (u - d) / .82; if (q > 0) anel(cx, K.ax, K.ay, w * (.5 + 3.4 * eo(q)), w * .34 * (1 - q), d ? '#ff6a1c' : '#ffd27a', .75 * (1 - q), .5); } });
      await espera(ms(170));
    } },
    /* zero absoluto: o gelo vem rasgando o chão da carta até o alvo e fecha em volta dele */
    espinhos: { voo: 420, antes(K, D) { const G = lista(20, i => ({ a: ac(0, TAU), d: ac(.5, 1.6) * K.aw, at: ac(0, .6), v: i % 6, t: ac(.18, .32) * K.aw })); cena(D + ms(300), (cx, t) => { const u = lim(t / D), s = t > D ? 1 - (t - D) / ms(300) : 1; chao(cx, K.ax, K.ay + K.ah * .2, K.aw * 2 * eo(u), PAL.gelo.forte, .5 * s); tinta(cx); for (const g of G) { const q = (u - g.at) / .4; if (q <= 0) continue; solta(cx, 'neve', g.v, K.ax + Math.cos(g.a + u) * g.d, K.ay + Math.sin(g.a + u) * g.d * .6 - Math.min(1, q) * K.aw * .5, g.t, g.a + u * 2, Math.min(1, q) * .9 * s); } }); },
      async solta(K) {
        const w = K.aw, n = 8, passo = ms(34), C = ms(150), F = ms(170), bx = K.x + K.ux * K.h * .62, by = K.y + K.uy * K.h * .62, T1 = n * passo, Z = T1 + C + F;
        const M = moita(w * 1.02, K.nivel > 1 ? 13 : 11), E = lista(n * 2, i => { const u = (i >> 1) / n, l = i & 1 ? 1 : -1; return { u, x: mix(bx, K.ax, u) - K.uy * l * w * ac(.1, .4), y: mix(by, K.ay, u) + K.ux * l * w * ac(.1, .3), h: w * mix(.5, 1.05, u) * ac(.85, 1.15), l: w * ac(.2, .3), g: l * .22 + ac(-.1, .1) }; }).sort((a, b) => a.y - b.y);
        coice(K); K.som('investida');
        cena(Z, (cx, t) => { const cai = t > Z - ms(70) ? 1 - (t - Z + ms(70)) / ms(70) : 1; for (const e of E) { const q = (t - e.u * T1) / ms(110); if (q > 0) estaca(cx, e.x, e.y, e.h * (1 - Math.pow(1 - lim(q), 3)), e.l, e.g, cai); } chao(cx, K.ax, K.ay + K.ah * .2, w * 2.3, PAL.gelo.forte, .6 * lim((t - T1 * .7) / C)); pinta(cx, M, K.ax, K.ay + K.ah * .36, (t - T1) / C); });
        await espera(T1 + C * .75); K.bate(1.3); await espera(C * .25 + F);
        explosao(K.ax, K.ay, w, 'gelo', Math.max(1, K.nivel), { np: 2 }); gotas(K.ax, K.ay, w, 'neve', 14, .9, 1000); for (let i = 1; i < 4; i++) explosao(mix(bx, K.ax, i / 4), mix(by, K.ay, i / 4), w * .4, 'gelo', 0, { n: .4, np: .6 });
        await espera(ms(130));
      } },
    /* o foguete da base, com encomenda: sobe em arco e desce no alvo */
    foguete: { voo: 520, async solta(K) {
      const im = arte('foguete'), V = ms(520), w = K.aw, s = K.meu ? 1 : -1, pt = u => { const p = ponto(K, u, w * 2.3 * s); return [p[0], p[1] - Math.sin(Math.PI * u) * w * .7]; }, F = lista(34, i => ({ u: i / 34, v: i & 3, r: w * ac(.26, .5), g: ac(-1, 1) }));
      coice(K); K.som('voo');
      cena(V + ms(420), (cx, t) => { const e = q => lim(q) * (.45 + .55 * lim(q)); tinta(cx); for (const f of F) { const q = (t - f.u * V) / ms(440); if (q <= 0 || q >= 1) continue; const p = pt(e(f.u)); nuvem(cx, p[0], p[1], f.r * (.5 + q), '#d8d2c8', .6 * (1 - q), f.g, f.v); } const u = t / V; if (u >= 1) return; const p = pt(e(u)), q = pt(Math.max(0, e(u) - .03)), g = Math.atan2(p[1] - q[1], p[0] - q[0]); soma(cx); luz(cx, p[0] - Math.cos(g) * w * .85, p[1] - Math.sin(g) * w * .85, w * .6, '#ffb35a', .9); objeto(cx, im, p[0], p[1], w * 1.85, g, lim(u * 7)); });
      await espera(V); K.bate(1.1); explosao(K.ax, K.ay, w, K.E, K.nivel); explosao(K.ax, K.ay, w * .8, 'fogo', 0, { n: .5 }); await espera(ms(130));
    } },
    /* sem gravidade: o que estava em volta sobe devagar e despenca junto */
    queda: { voo: 230, antes(K, D) {
      const w = K.aw, N = ['caixote', 'cadeira', 'caneca', 'caixa', 'xicara', 'prato']; K.coisas = lista(5 + K.nivel, i => ({ n: N[i % 6], a: i / (5 + K.nivel) * TAU + .4, d: w * ac(1, 1.5), h: w * ac(1.2, 2.1), g: ac(-.5, .5), vg: ac(-.7, .7), t: w * (i % 6 < 2 ? .95 : .7) }));
      K.sobe = (cx, u, t) => { chao(cx, K.ax, K.ay + w * .3, w * 2.2 * eo(u), PAL.arcano.forte, .55); for (const c of K.coisas) { const e = eo(u); objeto(cx, arte(c.n), K.ax + Math.cos(c.a) * c.d, K.ay + Math.sin(c.a) * c.d * .5 - c.h * e + Math.sin(t / 260 + c.a) * w * .06, c.t, c.g + c.vg * e, lim(u * 3)); } };
      cena(D, (cx, t, u) => K.sobe(cx, u, t));
    }, async solta(K) {
      const P0 = ms(80), V = ms(150), w = K.aw; coice(K); K.som('investida');
      cena(P0 + V, (cx, t) => { const e = ei((t - P0) / V); for (const c of K.coisas) objeto(cx, arte(c.n), mix(K.ax + Math.cos(c.a) * c.d, K.ax + Math.cos(c.a) * w * .45, e), mix(K.ay + Math.sin(c.a) * c.d * .5 - c.h, K.ay + Math.sin(c.a) * w * .3, e), c.t, c.g + c.vg * (1 + e), 1); });
      await espera(P0 + V); K.bate(1.3); explosao(K.ax, K.ay, w, K.E, K.nivel); explosao(K.ax, K.ay, w, 'terra', K.nivel, { peca: 'parafuso', n: .5 }); await espera(ms(140));
    } },
    /* os gêmeos: um esquenta, o outro esfria, e os dois acertam no mesmo lugar */
    gemeos: { voo: 140, antes(K, D) { K.bocas = [-1, 1].map(s => [K.alto[0] - K.uy * s * K.w * 1.15 + K.ux * K.w * .3, K.alto[1] + K.ux * s * K.w * 1.15 + K.uy * K.w * .3]); cena(D, (cx, t, u) => { const [a, b] = K.bocas, r = K.w * .62 * eo(u * 1.2); sol(cx, a[0], a[1], r, t, .95); soma(cx); luz(cx, b[0], b[1], r * 2.2, PAL.gelo.forte, .6); luz(cx, b[0], b[1], r * 1.2, PAL.gelo.claro, .9); tinta(cx); for (let i = 0; i < 5; i++) { const g = -t / 260 + i * TAU / 5; solta(cx, 'neve', i, b[0] + Math.cos(g) * r * 1.05, b[1] + Math.sin(g) * r * 1.05, K.w * .3, g, u); } soma(cx); luz(cx, b[0], b[1], r * .6, '#ffffff', 1); }); },
      async solta(K) {
        const D = ms(K.nivel > 1 ? 860 : 640), l0 = K.aw * (.34 + K.nivel * .1), w = K.aw; coice(K);
        cena(D, (cx, t, u) => { const e = eo(t / ms(120)), l = l0 * (u < .14 ? eo(u / .14) : u > .66 ? 1 - ei((u - .66) / .34) : 1), a = u > .8 ? 1 - (u - .8) / .2 : 1; K.bocas.forEach((b, i) => raio(cx, b[0], b[1], mix(b[0], K.ax, e), mix(b[1], K.ay, e), l, i ? PAL.gelo : PAL.fogo, a, t / 520 + i * .3)); });
        await espera(ms(140)); K.bate(1.3); explosao(K.ax - w * .25, K.ay, w * .9, 'fogo', K.nivel); explosao(K.ax + w * .25, K.ay, w * .9, 'gelo', K.nivel); vapor(K.ax, K.ay, w * 1.5, '#dfe9ee', ms(1300), { n: 16, a: .55, sobe: 1.5 }); await espera(D * .5);
      } },
    /* a frota dos gatos: um salto atrás do outro, cada um de um lado */
    gatos: { voo: 330, async solta(K) {
      const n = 4 + K.nivel, passo = ms(85), D = ms(400), w = K.aw, J = lista(n, i => ({ at: i * passo, s: i % 2 ? -1 : 1, im: arte(i % 2 ? 'gatamae' : 'gata') || arte('gata'), dy: ac(-.3, .3) * w, ok: 0 })), Z = (n - 1) * passo + D * .5;
      coice(K); K.som('investida');
      const unhas = j => { const G = [-1, 0, 1]; cena(ms(520), (cx, t) => G.forEach((d, i) => { const q = lim((t - i * ms(24)) / ms(95)), a = 1 - lim((t - ms(150)) / ms(370)); soma(cx); marca(cx, K.ax + d * w * .32 - j.s * w * .55, K.ay - K.ah * .55 + j.dy, K.ax + d * w * .32 + j.s * w * .45, K.ay + K.ah * .55 + j.dy, w * .15 * j.s, w * .14, K.P, a, q); })); };
      cena(Z + D, (cx, t) => J.forEach((j, i) => { const u = (t - j.at) / D; if (u <= 0 || u >= 1) return; if (u > .5 && !j.ok) { j.ok = 1; unhas(j); if (i < n - 1) explosao(K.ax, K.ay + j.dy, w * .5, K.E, 0, { n: .4, np: .3 }); } const x = K.ax + j.s * w * mix(-3.2, 3.4, u), y = K.ay + j.dy + w * mix(1.4, -1.2, u) - Math.sin(Math.PI * u) * w * .9, a = Math.min(1, u * 8, (1 - u) * 5); soma(cx); luz(cx, x, y, w * .9, K.P.forte, .16 * a); deLado(cx, j.im, x, y, w * 2.3, mix(-.55, .12, u), a, j.s); }));
      await espera(Z); K.bate(1.2); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(150));
    } },
    /* os tenentes arrumando a carga: um joga o caixote, o outro joga a caixa */
    carga: { voo: 700, async solta(K) { await arremesso(K, 'caixote', 1.35, .75, 0); K.som('quedinha'); explosao(K.ax - K.aw * .2, K.ay, K.aw * .7, K.E, 0, { peca: 'parafuso', n: .5 }); await arremesso(K, 'caixa', 1.45, -1, 0); K.bate(1.2); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { peca: 'parafuso', np: 1.6 }); await espera(ms(130)); } },
    /* a Nave Família inteira: entra pela esquerda, para na linha do meio e atira do alto da torre */
    canhao: { voo: 260, antes(K, D) {
      const im = arte('nave'), l = K.w * 6.2, s = K.meu ? 1 : -1, X = K.ax + (K.ax > VW() / 2 ? -1 : 1) * K.w * 4.6, Y = mix(K.ay, K.alto[1], .42), Z = D + ms(720); K.torre = [X + (K.ax > X ? 1 : -1) * l * .1, Y - l * .2];
      cena(Z + ms(420), (cx, t) => { const u = eo(t / (D * .7)), sai = ei((t - Z) / ms(420)), x = mix(-l, X, u) + sai * VW() * .9, y = Y + Math.sin(t / 300) * K.w * .05, a = 1 - sai * .5; sombra(cx, x, y + l * .3, l * .46, .7 * a); soma(cx); luz(cx, x - l * .52, y + l * .05, K.w * (1 + sai), '#ffb35a', .85); objeto(cx, im, x, y, l, 0, a); if (t > D * .45 && t < D) { const q = (t - D * .45) / (D * .55); luz(cx, K.torre[0], K.torre[1], K.w * 1.3 * q, K.P.forte, .8 * q); luz(cx, K.torre[0], K.torre[1], K.w * .55 * q, '#ffffff', q); } });
    }, async solta(K) {
      const D = ms(K.nivel > 1 ? 880 : 680), [x, y] = K.torre, l0 = K.aw * (.44 + K.nivel * .13); K.som('investida');
      cena(D, (cx, t, u) => { const e = eo(t / ms(110)), l = l0 * (u < .14 ? eo(u / .14) : u > .66 ? 1 - ei((u - .66) / .34) : 1 + .04 * Math.sin(t / 45)), a = u > .8 ? 1 - (u - .8) / .2 : 1; raio(cx, x, y, mix(x, K.ax, e), mix(y, K.ay, e), l, K.P, a, t / 520); });
      await espera(ms(130)); K.bate(1.4); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); await espera(D * .5);
    } },
  });
  // o Alien aponta o controle: o feixe de sempre, saindo dele
  TEC.controlar = { voo: TEC.feixe.voo, antes(K, D) { TEC.feixe.antes(K, D); const im = arte(K.G.o), ang = Math.atan2(K.uy, K.ux) + Math.PI / 2; cena(D + ms(560), (cx, t) => { const u = eo(t / (D * .5)), s = t > D + ms(360) ? 1 - (t - D - ms(360)) / ms(200) : 1; objeto(cx, im, K.boca[0] - K.ux * K.w * .85, K.boca[1] - K.uy * K.w * .85, K.w * .62 * (.5 + .5 * u), ang + Math.sin(t / 60) * .04, u * s); }); }, solta: K => TEC.feixe.solta(K) };
  Object.assign(JEITO, { buraco: 'some', sol: 'queima', espinhos: 'congela', gatos: 'unhas', rasante: 'varre', queda: 'desmorona', carga: 'desmorona', gemeos: 'congela', controlar: 'congela', foguete: 'queima' });
  // altura do rosto em cada arte (para a faixa do nome do golpe)
  Object.assign(ROSTO, { espCarlosCientista: 22, espVirnaCapita: 27, espPedroMaquinas: 32, espMilenaPiloto: 28, espCarlosBuraco: 22, espVirnaFrota: 24, espPedroReator: 41, espMilenaSalto: 29, espPlacido: 32, espZene: 24, espRosely: 24, espBibia: 25, espLucymar: 23, espHeitor: 19, espPaulo: 29, espGoodEnd: 19, espCaique: 26, espVenancio: 19, espRejane: 29, espAmora: 28,
    espGataMae: 28, espCarlotinho: 38, espAlienAr: 28, naveCarlosFornalha: 31, naveVirnaZero: 21, naveCarlosCasaco: 22, naveVirnaLeque: 26, naveKaua: 20, naveIan: 72, sincNaveTripulacao: 29, sincNaveTenentes: 32, sincNaveGemeos: 29, sincNaveGatos: 18 });

  /* ================= o golpe de cada um (t = técnica, e = elemento, n = nome, tirado da piada da carta) ================= */
  Object.assign(GOLPES, {
    // a tripulação
    espCarlosCientista: { t: 'joga', o: 'frasco', tam: 1.2, voltas: 1.5, p: 'bolha', e: 'arcano', n: 'Tubo Sem Etiqueta' },
    espVirnaCapita: { t: 'laser', e: 'luz', n: 'Fogo de Alerta' },
    espPedroMaquinas: { t: 'martelo', o: 'chave', e: 'fogo', n: 'Chave de Braço' },
    espMilenaPiloto: { t: 'rasante', o: 'navinha', e: 'vento', n: 'Passou Raspando' },
    espPaulo: { t: 'joga', o: 'caixa', tam: 1.5, voltas: 1, p: 'parafuso', e: 'arcano', n: 'Sobrou uma Peça' },
    espVenancio: { t: 'cristais', e: 'vento', n: 'Cristal Sem Nota Fiscal' },
    espCarlotinho: { t: 'joga', o: 'xicara', tam: 1.15, voltas: 1, p: 'cafe', e: 'terra', n: 'Café Passado na Hora' },
    espLucymar: { t: 'foguete', e: 'divino', n: 'Casaco por Encomenda' },
    naveKaua: { t: 'joga', o: 'caixote', tam: 1.4, voltas: .75, p: 'parafuso', e: 'fogo', n: 'Caixa Errada' },
    naveIan: { t: 'queda', e: 'arcano', n: 'De Ponta-Cabeça' },
    espRosely: { t: 'joga', o: 'prato', tam: 1.6, voltas: 2, p: 'gota', e: 'terra', n: 'Prato Feito' },
    espRejane: { t: 'musica', o: 'megafone', p: 'coracao', e: 'luz', n: 'Grito da Torcida' },
    espPlacido: { t: 'musica', o: 'radio', e: 'fogo', n: 'Entra o Comercial' },
    espPedroReator: { t: 'martelo', o: 'halter', e: 'fogo', n: 'Série de Doze', chefe: 1 },
    // o motim
    naveCarlosCasaco: { t: 'joga', o: 'casaco', tam: 1.7, voltas: 1, e: 'fogo', n: 'Agasalho Obrigatório' },
    naveVirnaLeque: { t: 'musica', o: 'leque', p: 'neve', e: 'gelo', n: 'Ventania de Leque' },
    espAlienAr: { t: 'controlar', o: 'controle', e: 'gelo', n: 'Botou no Máximo' },
    espGataMae: { t: 'gata', o: 'gatamae', e: 'trevas', n: 'Soneca Interrompida' },
    espAmora: { t: 'gata', e: 'arcano', n: 'Patinha em Órbita' },
    espBibia: { t: 'perguntas', e: 'terra', n: 'E o Namoro? Câmbio' },
    espCaique: { t: 'joga', o: 'lagrima', tam: 1.15, voltas: 0, p: 'bolha', e: 'luz', n: 'Lágrima em Órbita' },
    espHeitor: { t: 'escudo', o: 'cracha', e: 'terra', n: 'Crachá, Por Favor' },
    espZene: { t: 'boletos', e: 'terra', n: 'Frete a Cobrar', chefe: 1 },
    espGoodEnd: { t: 'orbe', n3: 1, e: 'divino', n: 'Cota de Patrocínio' },
    // os chefes
    espCarlosBuraco: { t: 'buraco', e: 'trevas', n: 'A Teoria na Prática', chefe: 1 },
    espVirnaFrota: { t: 'frota', o: 'caca', e: 'luz', n: 'Formação em V', chefe: 1 },
    espMilenaSalto: { t: 'rasante', o: 'navinha', n3: 1, e: 'vento', n: 'Salto no Hiperespaço', chefe: 1 },
    naveCarlosFornalha: { t: 'sol', e: 'fogo', n: 'Trinta e Sete Graus', chefe: 1 },
    naveVirnaZero: { t: 'espinhos', e: 'gelo', n: 'Zero Absoluto', chefe: 1 },
    // Sincros
    sincNaveTripulacao: { t: 'canhao', e: 'divino', n: 'Agora Sai a Foto', chefe: 1 },
    sincNaveTenentes: { t: 'carga', e: 'terra', n: 'Carga Pesada' },
    sincNaveGemeos: { t: 'gemeos', e: 'gelo', n: 'Quente e Frio', chefe: 1 },
    sincNaveGatos: { t: 'gatos', e: 'vento', n: 'Da Mesa para o Chão', chefe: 1 },
  });

  /* ================= as cenas das cartas (Truques e Indiretas) ================= */
  const FONTE = 'Anton,Impact,sans-serif', termo = () => T.mesa.querySelector('.cap-termo'), tanque = P => { const e = painel(P), pn = e && e.el.closest('.meu-info, .op-cab'), c = pn && pn.querySelector('.cap-comb'); return caixa(c) || e; };
  const frio = P => (P.lado || 'bem') && /^virna/i.test(P.nome); // quem prefere o frio
  const atkDe = m => window.Motor && Motor.atk ? Motor.atk(m) : m.atk;
  // visor de LED com um número (termostato, contagem)
  function visor(cx, x, y, w, txt, cor, a = 1) { if (!(a > .004)) return; const h = w * .46; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.beginPath(); cx.roundRect(-w / 2, -h / 2, w, h, h * .22); cx.fillStyle = '#0d1a14'; cx.fill(); cx.lineWidth = Math.max(2, w * .035); cx.strokeStyle = '#e9edf3'; cx.stroke(); cx.font = `900 ${h * .78}px ${FONTE}`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = cor; cx.fillText(txt, 0, h * .04); cx.restore(); }
  // o controle do ar na mão: sobe, alguém aperta e o visor mostra os graus; g(t) devolve [texto, cor]
  function comando(K, D, aperta, g) {
    const c = centro(K), l = K.U * 1.25, x = c.x, y = c.y;
    cena(D, (cx, t) => { const u = eo(t / ms(200)), s = some(t, D, ms(200)), p = aperta(t), [txt, cor] = g(t); soma(cx); luz(cx, x, y, K.U * 2.1, cor, .32 * u * s); objeto(cx, arte('controle'), x + p * Math.sin(t / 17) * 2.4, y + (1 - u) * K.U * 1.2, l * (.6 + .4 * u) * (1 - .05 * p), -.12 + Math.sin(t / 260) * .03, u * s); visor(cx, x + K.U * 1.75, y, K.U * 1.7 * (.7 + .3 * u), txt, cor, u * s); });
    return { x, y };
  }
  // manda a carta b para outro lugar enquanto encolhe ou gira; depois ela some sozinha (o motor já a mudou de lugar)
  function vai(b, kf, D, easing) { const g = copia(b, true); marcarFim(b.c.uid, 'nada'); const fim = acaba(g.g.animate(kf(g), { duration: D, easing, fill: 'forwards' }), D).then(() => { g.g.remove(); setTimeout(() => T.voando.delete(b.c.uid), 60); }); return { g, fim }; }

  Object.assign(CENA, {
    // Diário de Bordo: o caderno sobe, se inclina e as folhas vão buscar as cartas
    async diario(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.05, l = K.U * 1.5, D = ms(1080); mg('abre');
      cena(D, (cx, t) => { const u = eo(t / ms(240)), s = some(t, D, ms(240)); sombra(cx, x, y + l * .62, l * .55, u * s); soma(cx); luz(cx, x, y, l * .95, OURO, .32 * u * s); objeto(cx, arte('diario'), x, mix(K.y, y, u), l * (.5 + .5 * u), mix(-.5, -.07, u) + Math.sin(t / 210) * .03, Math.min(1, u * 2) * s); });
      await espera(ms(250)); const b = baralho(K.P), O = { x, y }; rio(O, b, PAL.divino, { D: 330, w: K.U * .9, peca: 'papel', n: 7 }); await espera(ms(90)); await rio(O, b, PAL.divino, { D: 330, w: K.U * .9, peca: 'papel', n: 7, vira: -1 });
    },
    // Ração Espacial: o pudim sai flutuando numa bolinha, a bolinha estoura e vira Paciência
    async racao(K) {
      const x0 = K.x, y0 = K.y, X = K.x + K.U * .2, Y = K.y + K.s * K.U * 1.5, V = ms(620), r = K.U * .92; som('agua', .5);
      cena(V, (cx, t, u) => { const e = eo(u), x = mix(x0, X, e) + Math.sin(t / 130) * K.U * .07, y = mix(y0, Y, e), q = r * (.4 + .6 * e), a = Math.min(1, u * 6), sx = 1 + Math.sin(t / 90) * .04; objeto(cx, arte('pudim'), x, y, q * 1.15, Math.sin(t / 170) * .3, a); cx.save(); cx.translate(x, y); cx.scale(sx, 2 - sx); tinta(cx); const g = cx.createRadialGradient(-q * .3, -q * .35, q * .1, 0, 0, q); g.addColorStop(0, `rgba(255,255,255,${.35 * a})`); g.addColorStop(.7, `rgba(170,220,255,${.1 * a})`); g.addColorStop(1, `rgba(190,232,255,${.5 * a})`); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, q, 0, TAU); cx.fill(); cx.lineWidth = 2; cx.strokeStyle = `rgba(230,248,255,${.8 * a})`; cx.stroke(); cx.restore(); });
      await espera(V); som('marcar'); gotas(X, Y, K.U, 'bolha', 12, .7); explosao(X, Y, K.U * .8, 'luz', 0, { peca: 'coracao', np: 1, n: .4 }); await rio({ x: X, y: Y }, painel(K.P), PAL.luz, { D: 360, w: K.U, peca: 'coracao', n: 10 });
    },
    // Traje Espacial Novo: o capacete desce, encaixa com um giro e trava
    async traje(K) {
      const a = K.A[0]; if (!a) return; const C = ms(330), D = C + ms(620), l = K.U * 1.55, Y = a.y - a.H * .16; som('golpeSolta', 'voo');
      cena(D, (cx, t) => { const u = ei(t / C) * .6 + lim(t / C) * .4, q = t > C ? lim((t - C) / ms(160)) : 0, s = some(t, D, ms(300)); soma(cx); luz(cx, a.x, a.y, K.U * 1.3, '#bfe6ff', .5 * q * s); objeto(cx, arte('capacete'), mix(a.x + K.U * .8, a.x, u), mix(a.y - K.U * 3.2, Y, u), l * (1.15 - .15 * u), mix(-.8, 0, u) + (1 - q) * .22 * (t > C ? 1 : 0), Math.min(1, t / ms(90)) * s); if (q > 0) { soma(cx); anel(cx, a.x, Y + l * .4, l * (.4 + .5 * eo(q)), K.U * .13 * (1 - q), '#dff4ff', 1 - q, .42); } });
      await espera(C); som('ferro', .5); treme(4); await espera(ms(150)); mg('barra', .13); vapor(a.x, a.y + a.H * .1, a.w * 1.2, '#f1f8fc', ms(700), { n: 10, a: .6, sobe: .5, abre: 1.8 }); forca(a.el, true); await espera(ms(120));
    },
    // Raio Trator: a Nave Família para em cima e a carta sobe no facho
    async raioTrator(K) {
      const a = K.A[0]; if (!a) return; const im = arte('nave'), l = K.U * 4.6, C = ms(330), V = ms(560), D = C + V, Y = Math.max(K.U * .78, a.y - K.U * 3.7), s = K.meu ? 1 : -1, B = lista(18, i => ({ x: ac(-.5, .5), at: ac(0, .7), v: i % 4, p: i % 3 ? 'papel' : 'parafuso', t: K.U * ac(.18, .3), g: ac(0, 6) }));
      mg('ritual');
      cena(D + ms(420), (cx, t) => {
        const u = eo(t / C), sai = ei((t - D) / ms(420)), x = mix(a.x - s * K.U * 9, a.x, u) + s * sai * VW() * .7, f = lim((t - C * .75) / ms(180)) * (1 - lim((t - D + ms(120)) / ms(160)));
        if (f > 0) { const y0 = Y + l * .16, y1 = a.y + a.H * .55, w0 = K.U * .36, w1 = a.W * .92; for (const [k, cor, q] of [[1.35, PAL.vento.forte, .2], [1, PAL.vento.claro, .3], [.6, '#ffffff', .22]]) { soma(cx); const g = cx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, rgba(cor, q * f * 1.6)); g.addColorStop(1, rgba(cor, q * f * .55)); cx.fillStyle = g; cx.beginPath(); cx.moveTo(a.x - w0 * k, y0); cx.lineTo(a.x + w0 * k, y0); cx.lineTo(a.x + w1 * k, y1); cx.lineTo(a.x - w1 * k, y1); cx.closePath(); cx.fill(); } chao(cx, a.x, y1, w1 * 1.3, PAL.vento.forte, .6 * f); tinta(cx); for (const b of B) { const q = ((t / ms(700)) + b.at) % 1; solta(cx, b.p, b.v, a.x + b.x * mix(w1, w0, q) * 1.5, mix(y1, y0, q), b.t * (1 - q * .5), b.g + q * 5, f * Math.min(1, q * 6, (1 - q) * 5)); } }
        soma(cx); luz(cx, x - s * l * .5, Y, K.U * .8, '#ffb35a', .8); deLado(cx, im, x, Y + Math.sin(t / 240) * 3, l, 0, 1, s);
      });
      await espera(C + ms(90)); const { fim } = vai(a, g => [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `translateY(${-K.U * .3}px) rotate(5deg) scale(${g.sx * 1.04},${g.sy * 1.04})`, offset: .25 }, { transform: `translateY(${(Y - a.y) * .55}px) rotate(-7deg) scale(${g.sx * .66},${g.sy * .66})`, offset: .65 }, { transform: `translateY(${Y + l * .1 - a.y}px) rotate(4deg) scale(${g.sx * .08},${g.sy * .08})` }], V - ms(90), 'cubic-bezier(.5,.05,.7,.7)');
      await fim; mg('some');
    },
    // Vinte e Três Graus: o quente e o frio se encontram no meio e o visor para no 23
    async vinteTres(K) {
      const D = ms(1000), T0 = ms(430), c = comando(K, D, t => t < T0 ? 1 : 0, t => t < T0 ? [['30°', '16°', '27°', '20°'][Math.min(3, t / ms(108) | 0)], '#ffd9a0'] : ['23°', '#9dff9a']); som('bip');
      const m = { x: VW() / 2, y: VH() / 2 }; cena(D, (cx, t, u) => { const q = eo(t / T0), s = Math.sin(Math.PI * Math.min(1, u * 1.02)); soma(cx); luz(cx, mix(-VW() * .1, m.x, q * .55), m.y, VW() * .42, QUENTE, .3 * s * (1 - q * .6)); luz(cx, mix(VW() * 1.1, m.x, q * .55), m.y, VW() * .42, FRIO, .3 * s * (1 - q * .6)); });
      await espera(T0); som('marcar'); cena(ms(520), (cx, t, u) => { soma(cx); anel(cx, c.x, c.y, K.U * (1 + 4 * eo(u)), K.U * .3 * (1 - u), '#c9ffd0', .6 * (1 - u), .5); }); await espera(ms(140)); rio({ x: c.x, y: c.y }, painel(K.P), PAL.luz, { D: 330, w: K.U * .8, peca: 'coracao', n: 6 }); await espera(ms(160));
    },
    // Dedo Preso no Botão: o visor dispara até o fim da escala
    async noMaximo(K) {
      const f = frio(K.P), Z = f ? 9 : 37, cor = f ? '#8fdcff' : '#ff9a4a', S1 = ms(560), D = S1 + ms(380), S = T.S(), n0 = window.Motor && Motor.graus ? parseInt(Motor.graus(), 10) || 23 : 23, c = comando(K, D, t => Math.min(1, t / S1 * 1.6), t => [`${Math.round(mix(n0, Z, ei(lim((t - ms(120)) / (S1 - ms(120))))))}°`, cor]); som('golpeCarga', f ? 'gelo' : 'fogo', true); [0, 1, 2, 3].forEach(i => setTimeout(() => som('bip'), ms(110) * i + ms(90)));
      await espera(S1); som('ferro', .5); treme(7); explosao(c.x, c.y, K.U, f ? 'gelo' : 'fogo', 0, { peca: f ? 'neve' : undefined, n: .8 }); vapor(c.x, c.y, K.U * 1.8, f ? '#e8f7ff' : '#3a2a24', ms(900), { n: 14, a: .55, sobe: 1.4 }); await rio(c, baralho(K.P), f ? PAL.gelo : PAL.fogo, { D: 320, w: K.U * .8, peca: 'papel', n: 6 });
    },
    // Cada Um no Seu Posto: o megafone chama e alguém vem correndo do baralho
    async postos(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.1, l = K.U * 2, D = ms(900); som('torcida');
      cena(D, (cx, t) => { const u = eo(t / ms(180)), s = some(t, D, ms(200)), am = Math.sin(t / 26) * .035 * (t < ms(560) ? 1 : 0); soma(cx); for (let i = 0; i < 3; i++) { const q = (t - i * ms(130) - ms(90)) / ms(430); if (q > 0 && q < 1) { cx.save(); cx.translate(x + l * .4, y - l * .06); cx.beginPath(); cx.arc(0, 0, K.U * (.35 + 2 * q), -.62, .5); cx.lineWidth = K.U * .2 * (1 - q); cx.lineCap = 'round'; cx.strokeStyle = rgba(OURO, .75 * (1 - q)); cx.stroke(); cx.restore(); } } objeto(cx, arte('megafone'), x, y, l * (.6 + .4 * u), -.12 + am, u * s); });
      await espera(ms(330)); await rio(baralho(K.P), vaga(K.P), PAL.fogo, { D: 330, w: K.U, peca: 'papel', n: 8 }); const v = vaga(K.P); poeira(v.x, v.b, v.W * 1.1, '#8f97a5', 500);
    },
    // Reentrada na Atmosfera: a cápsula desce pegando fogo e para na casa vazia
    async reentrada(K) {
      const v = vaga(K.P); if (!v) return; const V = ms(560), D = V + ms(560), l = K.U * 1.75, im = arte('capsula'), X0 = v.x + (v.x > VW() / 2 ? 1 : -1) * K.U * 4.5, Y0 = -l, pt = u => [mix(X0, v.x, u), mix(Y0, v.y - l * .1, u * u * .55 + u * .45)], F = lista(30, i => ({ u: i / 30, r: K.U * ac(.35, .8), v: i & 3, g: ac(0, 6), d: ac(-.25, .25) * K.U }));
      mg('buraco', .3); som('golpeCarga', 'fogo', true);
      cena(D, (cx, t) => {
        const u = lim(t / V); tinta(cx); for (const f of F) { const q = (t - f.u * V) / ms(520); if (q <= 0 || q >= 1) continue; const p = pt(f.u); nuvem(cx, p[0] + f.d, p[1] - l * .3, f.r * (.6 + q), '#4a3a34', .5 * (1 - q), f.g, f.v); }
        const p = pt(u), q = pt(Math.max(0, u - .04)), g = u < 1 ? Math.atan2(p[1] - q[1], p[0] - q[0]) - Math.PI / 2 : 0, s = some(t, D, ms(300));
        if (u < 1) { soma(cx); for (let i = 0; i < 9; i++) { const a = g + Math.PI / 2, k = (i - 4) / 4, z = l * (.55 - Math.abs(k) * .2); luz(cx, p[0] + Math.cos(a) * z - Math.sin(a) * k * l * .55, p[1] + Math.sin(a) * z + Math.cos(a) * k * l * .55, l * (.55 - Math.abs(k) * .16) * (1 + .12 * Math.sin(t / 30 + i)), i % 2 ? '#ffb23a' : '#ff6a1c', .75); } luz(cx, p[0], p[1] + l * .25, l * .9, '#ff8a3c', .5); }
        objeto(cx, im, p[0], p[1], l, g * .8, s);
        if (u < 1) { soma(cx); luz(cx, p[0], p[1] + l * .42, l * .5, '#ffe9b0', .8); }
      });
      await espera(V); som('baque', 2); som('golpeBate', 'fogo', true); treme(11, 380); poeira(v.x, v.y + l * .4, v.W * 1.7, '#8d8378', 900); explosao(v.x, v.y + l * .2, K.U, 'fogo', 0, { peca: 'rocha', n: .7 }); vapor(v.x, v.y, l * .9, '#dcd6cf', ms(1000), { n: 14, a: .6, sobe: 1.2, abre: 1.5 }); await espera(ms(260));
    },
    // Passeio Espacial: apertou um parafuso, soltaram-se outros dois
    async passeio(K) {
      const n = (K.c && K.c.n) || 2, L = K.Q.fundo.filter(Boolean).sort((a, b) => (b.moita ? 1 : 0) - (a.moita ? 1 : 0)).slice(0, n), A = cartas(L), f = fila(K.Q, 'fundo'); if (!f) return;
      const c = A[0] || f, C = ms(520), D = C + ms(420), l = K.U * 2.7, im = arte('chave'), s = c.x > VW() / 2 ? -1 : 1; L.forEach(x => marcarFim(x.uid, 'desmorona', 'terra', 1)); som('golpeSolta', 'virar'); [.18, .5, .82].forEach(q => setTimeout(() => som('ferro', .32), C * q));
      cena(D, (cx, t) => { const u = lim(t / C), k = Math.floor(u * 3), r = u >= 1 ? 1 : eio(lim((u * 3 - k) * 1.35)), g = (k + r) * .62 - .5, a = Math.min(1, t / ms(110)) * some(t, D, ms(220)), z = u >= 1 ? eo((t - C) / ms(300)) : 0; cx.save(); cx.translate(c.x + s * z * K.U * .9, c.y - z * K.U * .6); if (s > 0) cx.scale(-1, 1); cx.rotate(g + z * .8); objeto(cx, im, -l * .38, 0, l, 0, a); cx.restore(); tinta(cx); solta(cx, 'parafuso', 0, c.x, c.y, K.U * .6, -Math.PI / 2 + g * s, a * (1 - z)); });
      await espera(C); mg('some'); treme(6); (A.length ? A : [c]).forEach((b, i) => setTimeout(() => { tranco(b, 0, -10); gotas(b.x, b.y, K.U, 'parafuso', 9, 1); som('ferro', .3); }, i * ms(90))); await espera(ms(200));
    },
    // O Atalho da Milena: a navinha faz a volta mais comprida da galáxia e ainda chega antes
    async atalho(K) {
      const im = arte('navinha'), c = centro(K), V = ms(980), l = K.U * 2.5, R = K.U * 2.1, s = K.meu ? 1 : -1, W = VW(), pt = u => { if (u < .32) { const q = u / .32; return [mix(-l, c.x, q), mix(c.y + K.U * 2.4 * s, c.y + R * .8 * s, eo(q))]; } if (u < .74) { const a = (u - .32) / .42 * TAU; return [c.x + Math.sin(a) * R * 1.5, c.y + Math.cos(a) * R * .8 * s]; } const q = (u - .74) / .26; return [mix(c.x, W + l, q * (.6 + .4 * q)), c.y + mix(R * .8, -K.U * 1.6, eio(q)) * s]; }, F = lista(60, i => ({ u: i / 60, r: K.U * ac(.2, .42), v: i & 3 }));
      som('investida'); mg('vento', .4);
      cena(V + ms(500), (cx, t) => { const e = q => lim(q) * (.8 + .2 * lim(q)); tinta(cx); for (const f of F) { const q = (t - f.u * V) / ms(520); if (q <= 0 || q >= 1) continue; const p = pt(e(f.u)); nuvem(cx, p[0], p[1], f.r * (.5 + q), '#cfd8d0', .5 * (1 - q), f.v, f.v); } const u = t / V; if (u >= 1) return; const p = pt(e(u)), o = pt(Math.max(0, e(u) - .02)), g = Math.atan2(p[1] - o[1], p[0] - o[0]); soma(cx); luz(cx, p[0] - Math.cos(g) * l * .46, p[1] - Math.sin(g) * l * .46, K.U * .7, '#ffb35a', .85); objeto(cx, im, p[0], p[1], l, g, 1); });
      await espera(V * .72); som('golpeSolta', 'voo'); await rio(baralho(K.P), mao(K.P), PAL.vento, { D: 360, w: K.U * .9, peca: 'papel', n: 7 });
    },
    // Escudo de Força: a cúpula de placas acende na frente e a pancada se espalha nela
    async domo(K) {
      const M = K.M, S0 = ms(260), D = S0 + ms(980), R = K.U * 1.75, s = -K.s, P = PAL.gelo, H = []; let hit = -1; const t0 = performance.now(); som('magia');
      for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const r = R * .17, x = i * r * 1.74 + (j & 1 ? r * .87 : 0), y = j * r * 1.5, d = Math.hypot(x, y * 1.5); if (d < R * .97) H.push([x, y, r * .92, d / R]); }
      cena(D, (cx, t) => { const u = eo(t / S0), f = some(t, D, ms(320)), h = hit < 0 ? 0 : lim(1 - (t - hit) / ms(420)); cx.save(); cx.translate(M.x, M.y + s * K.U * .12); cx.scale(u, u * .92); soma(cx); luz(cx, 0, 0, R * 1.15, P.forte, .34 * f + .4 * h); for (const [x, y, r, d] of H) { const a = (.2 + .42 * d + h * Math.max(0, 1 - Math.abs(d - (1 - h) * 1.1) * 3) * .9) * f; cx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + Math.PI / 6; cx.lineTo(x + Math.cos(an) * r, y * 1.02 + Math.sin(an) * r); } cx.closePath(); cx.fillStyle = rgba(P.forte, a * .38); cx.fill(); cx.lineWidth = 1.6; cx.strokeStyle = rgba(P.claro, a); cx.stroke(); } cx.lineWidth = K.U * .06; cx.strokeStyle = rgba('#eefaff', .75 * f); cx.beginPath(); cx.ellipse(0, 0, R, R * .68, 0, 0, TAU); cx.stroke(); cx.restore(); });
      await barra(K, M, S0 + ms(40), () => { hit = performance.now() - t0; explosao(M.x, M.y, K.U * .8, 'gelo', 0, { n: .5, np: .4 }); });
    },
    // Manutenção Programada: a placa cai no meio do caminho e o serviço rende Combustível
    async manutencao(K) {
      const M = K.M, C = ms(230), D = C + ms(1150), l = K.U * 2.2, im = arte('placa'); som('golpeSolta', 'baque');
      cena(D, (cx, t) => { const u = ei(t / C), q = t > C ? Math.sin((t - C) / ms(48)) * .06 * lim(1 - (t - C) / ms(300)) : (1 - u) * .35, s = some(t, D, ms(260)); sombra(cx, M.x, M.y + l * .5, l * .6 * u, s); objeto(cx, im, M.x, mix(M.y - K.U * 3.6, M.y, u), l, q, Math.min(1, t / ms(70)) * s); });
      setTimeout(() => { som('ferro', .6); treme(5); poeira(M.x, M.y + l * .48, l * 1.2, '#8f97a5', 600); }, C);
      await barra(K, M, C + ms(70), () => gotas(M.x, M.y, K.U, 'parafuso', 8, .8)); await rio(M, tanque(K.P), PAL.divino, { D: 300, w: K.U * .8, peca: 'parafuso', n: 6 });
    },
    // Aperte o Cinto: as duas pontas correm e travam em cima de cada um dos seus
    async cinto(K) {
      const A = cartas(K.P.monstros); if (!A.length) return; const C = ms(260), D = C + ms(820), im = arte('fivela'); som('golpeSolta', 'investida');
      cena(D, (cx, t) => A.forEach((a, i) => { const u = eo((t - i * ms(45)) / C), s = some(t, D, ms(300)), h = K.U * .34, y = a.y + a.H * .04, meia = a.W * .74; if (u <= 0) return; tinta(cx); cx.save(); cx.globalAlpha = s; cx.beginPath(); cx.rect(a.x - meia, y - K.U, meia * 2, K.U * 2); cx.clip(); for (const k of [-1, 1]) { const x0 = a.x + k * meia, x1 = mix(x0, a.x, u); cx.fillStyle = '#1b2130'; cx.fillRect(Math.min(x0, x1), y - h / 2 - 2, Math.abs(x1 - x0), h + 4); cx.fillStyle = '#4a5263'; cx.fillRect(Math.min(x0, x1), y - h / 2, Math.abs(x1 - x0), h); cx.fillStyle = '#8f99ab'; for (let z = 0; z < 2; z++) cx.fillRect(Math.min(x0, x1), y + (z ? .28 : -.34) * h, Math.abs(x1 - x0), h * .06); } cx.restore(); const q = lim((t - i * ms(45) - C * .8) / ms(110)); if (q > 0) objeto(cx, im, a.x, y, a.W * (1.5 - .32 * q), 0, q * s); }));
      A.forEach((a, i) => setTimeout(() => { som('ferro', .34); tranco(a, 0, 4, 260); }, C + i * ms(45))); await espera(C + ms(60)); treme(3); som('golpeCarga', 'divino', false); A.forEach(a => cena(ms(620), (cx, t, u) => { soma(cx); anel(cx, a.x, a.y, a.W * (.6 + .5 * eo(u)), K.U * .14 * (1 - u), OURO, .7 * (1 - u), 1.25); })); await espera(ms(320));
    },
    // Base, Temos um Problema: o alarme acende por cima da ativação e um parafuso passa flutuando
    async problema(K) {
      const a = K.ativada || K.A[0]; if (!a) return; const C = ms(420), D = C + ms(560), l = K.U * 2.5; som('bip'); setTimeout(() => som('bip'), ms(170)); veu({ ...a, W: K.U * 7, H: K.U * 5 }, '#7a0f12', D, .42);
      cena(D, (cx, t) => { const u = eo(t / ms(200)), s = some(t, D, ms(230)), y = a.y - K.U * .1; objeto(cx, arte('tela'), a.x, y + (1 - u) * K.U * .8, l * (.5 + .5 * u), Math.sin(t / 34) * .012, u * s); tinta(cx); const q = u * s, z = l * .2; cx.save(); cx.globalAlpha = q; cx.translate(a.x, y - l * .05); cx.fillStyle = '#3d0709'; cx.fillRect(-l * .405, -l * .25, l * .81, l * .49); cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(0, -z * .98); cx.lineTo(z * 1.08, z * .82); cx.lineTo(-z * 1.08, z * .82); cx.closePath(); cx.fillStyle = '#ffcf3a'; cx.fill(); cx.lineWidth = z * .14; cx.strokeStyle = '#24160c'; cx.stroke(); cx.restore(); letra(cx, '!', a.x, y - l * .025, z * 1.35, 0, '#24160c', 'rgba(0,0,0,0)', q, FONTE); const f = t / D; solta(cx, 'parafuso', 0, mix(a.x - K.U * 2, a.x + K.U * 2, f), a.y + K.U * (.95 - Math.sin(f * 3) * .5), K.U * .62, t / ms(300), Math.min(1, f * 6, (1 - f) * 5)); });
      await espera(C); mg('anula'); som('ferro', .4); treme(7); cena(ms(430), (cx, t, u) => { soma(cx); const f = 1 - ei((u - .4) / .6), z = K.U * 1.1, q = k => eo((t - k) / ms(110)); marca(cx, a.x - z, a.y - z, a.x + z, a.y + z, 0, K.U * .32, PAL.fogo, f, q(0)); marca(cx, a.x + z, a.y - z, a.x - z, a.y + z, 0, K.U * .32, PAL.fogo, f, q(ms(80))); }); explosao(a.x, a.y, K.U * .9, 'fogo', 0, { peca: 'parafuso', np: 1.6, n: .5 }); await espera(ms(200));
    },
    // Briga Pelo Ar: o ataque para no meio porque os dois querem o controle
    async briga(K) {
      const M = K.M, a = K.atacante, D = ms(1250), l = K.U * 1.15, B = lista(16, i => ({ s: i & 1 ? 1 : -1, x: ac(.3, 1.9), y: ac(-.7, .7), at: ac(0, .5), v: i % 6, t: K.U * ac(.26, .42) })); som('torcida', .4);
      cena(D, (cx, t, u) => { const s = Math.min(1, u * 6) * some(t, D, ms(260)), puxa = Math.sin(t / ms(95)) * K.U * .34; soma(cx); luz(cx, M.x - K.U * 1.5, M.y, K.U * 2.1, QUENTE, .55 * s); luz(cx, M.x + K.U * 1.5, M.y, K.U * 2.1, FRIO, .55 * s); for (const b of B) { const q = (u - b.at) / .45; if (q <= 0 || q >= 1) continue; const x = M.x + b.s * b.x * K.U * (1.1 - q * .5), y = M.y + b.y * K.U - q * K.U * .5, z = s * Math.min(1, q * 5, (1 - q) * 4); if (b.s < 0) { soma(cx); luz(cx, x, y, b.t * 1.2, '#ffb23a', .8 * z); luz(cx, x, y, b.t * .5, '#fff0c0', z); } else { tinta(cx); solta(cx, 'neve', b.v, x, y, b.t, b.at * 9 + q * 3, z); } } const g = Math.sin(t / 40) * .07; objeto(cx, arte('controle'), M.x + puxa, M.y, l, g, s); for (const k of [-1, 1]) { cx.save(); cx.translate(M.x + puxa + k * (K.U * 1.32 + Math.sin(t / ms(95)) * k * -K.U * .06), M.y + k * K.U * .22); if (k > 0) cx.scale(-1, 1); objeto(cx, arte('mao'), 0, 0, K.U * 1.25, Math.PI / 2 + g, s); cx.restore(); } });
      [0, 1, 2].forEach(i => setTimeout(() => som('bip'), ms(150) * i + ms(120))); await espera(ms(330)); if (a && a.el) { const dx = M.x - a.x, dy = M.y - a.y, e = corpo(a); som('golpeSolta', 'investida'); if (e) e.animate([{ transform: 'none' }, { transform: `translate(${dx * .24}px,${dy * .24}px) scale(1.06)`, offset: .3 }, { transform: `translate(${dx * .24}px,${dy * .24}px) rotate(-3deg) scale(1.06)`, offset: .5 }, { transform: `translate(${dx * .22}px,${dy * .22}px) rotate(3deg) scale(1.04)`, offset: .68 }, { transform: 'none' }], { duration: ms(820), easing: 'ease-in-out', composite: 'add' }); } await espera(ms(560)); mg('barra', .13);
    },
    // Motim no Convés: a bandeja do almoço passa na frente, e ele vai atrás dela até o seu lado
    async motim(K) {
      const a = K.A[0]; if (!a) return; const v = vaga(K.P) || K, C = ms(330), V = ms(620), D = C + V + ms(240), l = K.U * 1.5, s = K.meu ? 1 : -1, y0 = a.y + s * a.H * .72; som('torcida', .5);
      cena(D, (cx, t) => { const u = eo(t / ms(200)), e = eio((t - C) / V), q = some(t, D, ms(200)), x = mix(a.x, v.x, e), y = mix(y0, v.y + s * a.H * .3, e); sombra(cx, x, y + l * .3, l * .5, u * q); objeto(cx, arte('prato'), x, y - Math.abs(Math.sin(t / ms(120))) * K.U * .08, l * (.6 + .4 * u), Math.sin(t / ms(110)) * .06, u * q); });
      vapor(a.x, y0 - l * .2, l * .6, '#fff2dc', C + ms(300), { n: 9, a: .5, sobe: 1.1 }); await espera(ms(170)); const e = corpo(a); if (e) e.animate([{ transform: 'none' }, { transform: `translateY(${s * 7}px) rotate(-4deg)`, offset: .4 }, { transform: `translateY(${s * 9}px) rotate(4deg)`, offset: .8 }, { transform: 'none' }], { duration: C - ms(60), easing: 'ease-in-out', composite: 'add' }); await espera(C - ms(170));
      const dx = v.x - a.x, dy = v.y - a.y, p = (k, z, r) => g => `translate(${dx * k}px,${dy * k - z}px) rotate(${r}deg) scale(${g.sx},${g.sy})`; som('golpeSolta', 'virar'); const { fim } = vai(a, g => [{ transform: p(0, 0, 0)(g) }, { transform: p(.25, 12, -7)(g), offset: .25 }, { transform: p(.5, 3, 6)(g), offset: .5 }, { transform: p(.75, 12, -5)(g), offset: .75 }, { transform: p(1, 0, 0)(g) }], V, 'cubic-bezier(.4,.1,.5,.95)'); await fim;
    },
    // Quem Desligou a Gravidade?: a mobília inteira do campo dele resolve voar
    async semGravidade(K) {
      const f = campo(K.Q), D = ms(1900); if (!f) return; const N = ['cadeira', 'caixote', 'caneca', 'prato', 'xicara', 'caixa', 'bota', 'pudim'], O = lista(9, i => ({ n: N[i % 8], x: f.l + f.W * (.07 + .86 * (i + .5) / 9) + ac(-.3, .3) * K.U, y: f.y + ac(.05, .42) * f.H, s: K.U * ac(1.3, 2.4), g: ac(-.5, .5), vg: ac(-1, 1), t: K.U * (i % 8 < 2 ? 1.25 : .85), at: ac(0, .16) }));
      mg('volta'); veu({ ...f, W: f.W * 1.15, H: f.H * 1.25 }, '#2b3f8c', D, .5); cena(D, (cx, t, u) => { for (const o of O) { const q = lim((u - o.at) / (1 - o.at)); if (q <= 0) continue; const e = eo(q), a = Math.min(1, q * 7, (1 - q) * 4); objeto(cx, arte(o.n), o.x + Math.sin(t / 420 + o.g * 8) * K.U * .14, o.y - o.s * e, o.t, o.g + o.vg * e, a); } });
      for (const [i, b] of cartas(K.Q.monstros).entries()) { const e = corpo(b); if (e) e.animate([{ transform: 'none' }, { transform: `translateY(-9px) rotate(${i % 2 ? 4 : -4}deg)`, offset: .3 }, { transform: `translateY(-12px) rotate(${i % 2 ? -3 : 3}deg)`, offset: .7 }, { transform: 'none' }], { duration: D * .9, easing: 'ease-in-out', composite: 'add' }); } await espera(ms(900));
    },
    // Chuva de Meteoros: tec, tec, tec em cima de quem atacou
    async meteoros(K) {
      const a = K.atacante || K.A[0]; if (!a) return; const n = 5, V = ms(330), passo = ms(95), im = arte('meteoro'), J = lista(n, i => ({ at: i * passo, x: a.x + (i === n - 1 ? 0 : ac(-.75, .75) * a.w), y: a.y + (i === n - 1 ? 0 : ac(-.6, .6) * a.h * .6), t: K.U * (i === n - 1 ? 1.25 : ac(.55, .85)), g: ac(0, 6), ok: 0 })), Z = (n - 1) * passo + V; mg('buraco', .35);
      cena(Z + ms(60), (cx, t) => J.forEach((j, i) => { const u = (t - j.at) / V; if (u <= 0) return; if (u >= 1) { if (!j.ok) { j.ok = 1; som('golpeBate', 'terra', i === n - 1); treme(i === n - 1 ? 9 : 3, 200); tranco(a, 4, i % 2 ? 6 : -4, 260); explosao(j.x, j.y, K.U * (i === n - 1 ? .95 : .55), 'fogo', 0, { peca: 'rocha', n: i === n - 1 ? .8 : .4, np: i === n - 1 ? 1 : .4 }); } return; } const e = u * (.7 + .3 * u), x = mix(j.x - K.U * 4.6, j.x, e), y = mix(j.y - K.U * 6.4, j.y, e); for (let k = 7; k > 0; k--) { const q = k * K.U * .17; tinta(cx); nuvem(cx, x - q * .58, y - q * .81, j.t * (.5 - k * .03), '#3a2a24', .24, k, k & 3); soma(cx); luz(cx, x - q * .58, y - q * .81, j.t * (.62 - k * .06), k < 4 ? '#ffb23a' : '#ff6a1c', .5 * (1 - k / 9)); } objeto(cx, im, x, y, j.t, j.g + u * 3, Math.min(1, u * 8)); }));
      await espera(Z + ms(120));
    },
    // A Câmara de Descompressão: a escotilha abre, o ar vai embora e ele também; sobra a bota
    async descompressao(K) {
      const a = K.invocado || K.A[0]; if (!a) return; const s = a.x > VW() / 2 ? 1 : -1, E = { x: a.x + s * K.U * 2.3, y: a.y - K.U * .1 }, C = ms(330), V = ms(430), D = C + V + ms(300), l = K.U * 2, B = lista(22, i => ({ a: ac(-1.1, 1.1), d: K.U * ac(1.6, 4.2), at: ac(0, .55), v: i % 4, p: i % 3 ? 'papel' : 'parafuso', t: K.U * ac(.2, .34) })); som('ferro', .4); mg('vento', .3);
      cena(D, (cx, t) => { const u = eo(t / ms(180)), ab = eio((t - ms(90)) / ms(200)) * (1 - eo((t - C - V) / ms(140))), q0 = some(t, D, ms(170)); sombra(cx, E.x, E.y + l * .5, l * .5, u * q0); objeto(cx, arte('escotilha'), E.x, E.y, l * (.6 + .4 * u), ab * .7, u * q0); if (ab > 0) { tinta(cx); cx.globalAlpha = q0; const g = cx.createRadialGradient(E.x, E.y, 0, E.x, E.y, l * .33 * ab + 1); g.addColorStop(0, '#02030a'); g.addColorStop(.8, '#070b1c'); g.addColorStop(1, '#1c2a4c'); cx.fillStyle = g; cx.beginPath(); cx.arc(E.x, E.y, l * .33 * ab + 1, 0, TAU); cx.fill(); cx.fillStyle = '#dfe8ff'; for (let i = 0; i < 7; i++) { cx.beginPath(); cx.arc(E.x + Math.cos(i * 2.4) * l * .22 * ab * ((i % 3 + 1) / 3), E.y + Math.sin(i * 2.4) * l * .22 * ab * ((i % 3 + 1) / 3), 1.4, 0, TAU); cx.fill(); } cx.globalAlpha = 1; } const v = lim((t - ms(150)) / (C + V - ms(150))); for (const b of B) { const q = (v - b.at) / .45; if (q <= 0 || q >= 1) continue; const z = 1 - ei(q), an = Math.PI * (s > 0 ? 1 : 0) + b.a * z; solta(cx, b.p, b.v, E.x + Math.cos(an) * b.d * z, E.y + Math.sin(an) * b.d * z, b.t * (.4 + .6 * z), q * 7, Math.min(1, q * 6)); } });
      await espera(C); const { fim } = vai(a, g => [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `translate(${-s * 6}px,-4px) rotate(${-s * 8}deg) scale(${g.sx * 1.03},${g.sy * 1.03})`, offset: .22 }, { transform: `translate(${E.x - a.x}px,${E.y - a.y}px) rotate(${s * 200}deg) scale(${g.sx * .05},${g.sy * .05})` }], V, 'cubic-bezier(.6,0,.85,.5)');
      cena(V + ms(900), (cx, t, u) => { const e = eo(u); objeto(cx, arte('bota'), a.x + Math.sin(t / 300) * K.U * .1, a.y + a.H * .2 - e * K.U * .75, K.U * .95, .2 + u * 1.6, Math.min(1, u * 9, (1 - u) * 3)); }); await fim; som('ferro', .6); treme(6); await espera(ms(80));
    },
    // Choque Térmico: metade dele a trinta, a outra metade a nove. O nariz decide
    async choque(K) {
      const a = K.invocado || K.A[0]; if (!a) return; const C = ms(520), D = C + ms(520), B = lista(18, i => ({ s: i & 1 ? 1 : -1, x: ac(.05, .5), y: ac(-.6, .6), at: ac(0, .5), v: i % 6, t: a.w * ac(.2, .34) })); som('golpeCarga', 'fogo', false); setTimeout(() => som('golpeCarga', 'gelo', false), ms(130));
      cena(D, (cx, t, u) => { const s = Math.min(1, t / ms(160)) * some(t, D, ms(260)); cx.save(); cx.beginPath(); cx.rect(a.l - a.W * .06, a.t - a.H * .05, a.W * 1.12, a.H * 1.1); cx.clip(); soma(cx); let g = cx.createLinearGradient(a.l, 0, a.x, 0); g.addColorStop(0, rgba(QUENTE, .75 * s)); g.addColorStop(1, rgba(QUENTE, .12 * s)); cx.fillStyle = g; cx.fillRect(a.l - 9, a.t - 9, a.W / 2 + 9, a.H + 18); tinta(cx); g = cx.createLinearGradient(a.x, 0, a.r, 0); g.addColorStop(0, `rgba(210,240,255,${.22 * s})`); g.addColorStop(1, `rgba(190,232,255,${.8 * s})`); cx.fillStyle = g; cx.fillRect(a.x, a.t - 9, a.W / 2 + 9, a.H + 18); cx.restore(); for (const b of B) { const q = (u - b.at) / .5; if (q <= 0 || q >= 1) continue; const x = a.x + b.s * (b.x * a.W + a.W * .12), y = a.y + b.y * a.h * .8 + (b.s < 0 ? -1 : .6) * q * a.h * .5, z = s * Math.min(1, q * 5, (1 - q) * 4); if (b.s < 0) nuvem(cx, x, y, b.t * 1.4, '#ff9a5a', .5 * z, q * 2, b.v & 3); else { tinta(cx); solta(cx, 'neve', b.v, x, y, b.t, q * 4, z); } } });
      const e = corpo(a); if (e) e.animate([{ transform: 'none' }, { transform: 'translate(-3px,0) rotate(-1.5deg)', offset: .2 }, { transform: 'translate(3px,0) rotate(1.5deg)', offset: .35 }, { transform: 'translate(-4px,-3px) rotate(-2.5deg)', offset: .55 }, { transform: 'translate(0,-9px) rotate(-6deg)', offset: .8 }, { transform: 'none' }], { duration: C, easing: 'ease-in-out', composite: 'add' }); await espera(C);
      som('baque', 1); treme(6, 220); const s = K.meu ? 1 : -1; gotas(a.x, a.y, K.U, 'gota', 9, .8); cena(ms(760), (cx, t, u) => letra(cx, 'ATCHIM!', a.x, a.y - s * -a.h * .1 - eo(u) * K.U * .55, K.U * .78 * (.6 + .4 * eo(t / ms(110))), -.09, '#fff6dc', '#24160c', Math.min(1, (1 - u) * 3), FONTE)); await espera(ms(260));
    },
    // Sem Sinal: a antena gira, só vem chuvisco, e ele fica falando sozinho
    async semSinal(K) {
      const a = K.ativada || K.A[0]; if (!a) return; const C = ms(560), D = C + ms(420), l = K.U * 1.7, X = K.x, Y = K.y + K.s * K.U * .95, N = lista(46, () => ({ x: ac(-.5, .5), y: ac(0, 1), w: ac(.08, .3), v: ac(.2, .55), c: Math.random() < .5 })); mg('fraco');
      cena(D, (cx, t) => { const u = eo(t / ms(180)), s = some(t, D, ms(200)); objeto(cx, arte('antena'), X, Y, l * (.6 + .4 * u), Math.sin(t / ms(120)) * .1, u * s); const d = Math.hypot(a.x - X, a.y - Y), an = Math.atan2(a.y - Y, a.x - X); soma(cx); for (let i = 0; i < 3; i++) { const q = (t - i * ms(150)) / ms(430); if (q <= 0 || q >= 1 || K === a) continue; cx.save(); cx.translate(X, Y); cx.rotate(an); cx.beginPath(); cx.setLineDash([K.U * .22, K.U * .16]); cx.arc(0, 0, Math.max(4, d * q), -.3, .3); cx.lineWidth = K.U * .12; cx.strokeStyle = rgba('#dfe8f5', .7 * (1 - q)); cx.stroke(); cx.restore(); }
        tinta(cx); cx.save(); cx.beginPath(); cx.rect(a.l, a.t, a.W, a.H); cx.clip(); const z = Math.min(1, t / ms(260)) * s; cx.fillStyle = `rgba(20,24,34,${.5 * z})`; cx.fillRect(a.l, a.t, a.W, a.H); for (const n of N) { const y = (n.y + t / 1000 * n.v) % 1; cx.fillStyle = n.c ? `rgba(230,236,245,${.5 * z})` : `rgba(90,100,120,${.55 * z})`; cx.fillRect(a.x + n.x * a.W - n.w * a.W / 2, a.t + y * a.H, n.w * a.W, Math.max(2, a.H * .022)); } cx.restore(); });
      ['Alô?', 'Alô?!'].forEach((x, i) => setTimeout(() => cena(ms(620), (cx, t, u) => letra(cx, x, a.x + (i ? .95 : -.95) * K.U, a.y - K.U * ((i ? .2 : .5) + .5 * eo(u)), K.U * .62, i ? .1 : -.1, '#fff6dc', '#24160c', Math.min(1, u * 6, (1 - u) * 4), FONTE)), ms(120) + i * ms(210))); await espera(C); mg('anula'); treme(5); explosao(a.x, a.y, K.U * .8, 'arcano', 0, { peca: 'papel', np: 1, n: .4 }); await espera(ms(180));
    },
    // As Pilhas do Controle: entram as duas, clac, clac, e a energia vai para o tanque
    async pilhas(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.1, l = K.U * .82, C = ms(200), D = ms(1000), im = arte('pilha'); [0, 1].forEach(i => setTimeout(() => { som('ferro', .3); treme(2, 120); }, C + i * ms(150)));
      cena(D, (cx, t) => { const s = some(t, D, ms(220)); for (const i of [0, 1]) { const u = lim((t - i * ms(150)) / C), z = lim((t - i * ms(150) - C) / ms(260)); if (u <= 0) continue; const X = x + (i ? .52 : -.52) * K.U, Y = mix(y - K.U * 2.2, y, ei(u)); soma(cx); luz(cx, X, Y, K.U * .95, '#9dff8a', .6 * z * (1 - .4 * z) * s); objeto(cx, im, X, Y, l, i ? Math.PI : 0, Math.min(1, u * 5) * s); } });
      await espera(C + ms(230)); await rio({ x, y }, tanque(K.P), PAL.vento, { D: 320, w: K.U * .85 }); rio(baralho(K.P), mao(K.P), PAL.vento, { D: 300, w: K.U * .7, peca: 'papel', n: 5 }); await espera(ms(120));
    },
    // Conta de Luz da Galáxia: o papel desenrola em cima de quem estava mais perto
    async contaLuz(K) {
      const b = painel(K.Q); if (!b) return; const C = ms(360), D = C + ms(700), l = K.U * 1.5, im = arte('contaluz'), pt = curva(K, b, K.U * (K.x < b.x ? -1.2 : 1.2)); som('golpeSolta', 'voo'); mg('abre');
      cena(D, (cx, t) => { const u = lim(t / C), e = eio(u), p = pt(e), s = some(t, D, ms(260)), q = lim((t - C) / ms(90)); for (let j = 3; j >= 0; j--) { const z = pt(Math.max(0, e - j * .05)); objeto(cx, im, z[0], z[1], l * mix(.7, 1.05, e) * (1 + .12 * (1 - q) * (u >= 1 ? 1 : 0)), mix(-1.6, -.1, e), (j ? .14 : 1) * s * Math.min(1, u * 8)); } });
      await espera(C); som('carimbo'); treme(7); gotas(b.x, b.y, K.U, 'moeda', 5 + Math.min(8, K.Q.mao.length * 2), 1); explosao(b.x, b.y, K.U * .8, 'divino', 0, { peca: 'papel', np: .8, n: .5 }); await espera(ms(170));
    },
    // O Botão de Autodestruição: três, dois, um
    async botao(K) {
      const k = K.P.combustivel || 0, c = centro(K), l = K.U * 2.7, passo = ms(210), Z = k ? passo * 3 : ms(420), D = Z + ms(260), b = painel(K.Q); if (k) [0, 1, 2].forEach(i => setTimeout(() => som('bip'), passo * i)); else som('clique'); if (k) veu({ x: VW() / 2, y: VH() / 2, W: VW() * 1.4, H: VH() * 1.1 }, '#5a0a0a', D, .4);
      cena(D, (cx, t) => { const u = eo(t / ms(170)), s = some(t, D, ms(180)), ap = lim((t - Z + ms(60)) / ms(70)); sombra(cx, c.x, c.y + l * .36, l * .55, u * s); soma(cx); luz(cx, c.x, c.y, l * .8, '#ff4a3a', .4 * u * s); objeto(cx, arte('botao'), c.x, c.y + ap * 4, l * (.6 + .4 * u) * (1 - .03 * ap), 0, u * s); if (k && t < Z) { const i = Math.floor(t / passo), q = t % passo / passo; letra(cx, String(3 - i), c.x, c.y - l * .62, K.U * (1.7 - .35 * eo(q * 2)), 0, '#fff6dc', '#7a1210', Math.min(1, q * 8, (1 - q) * 5), FONTE); } });
      await espera(Z); if (!k || !b) { vapor(c.x, c.y - l * .2, K.U * .8, '#6b6660', ms(700), { n: 7, a: .5 }); await espera(ms(200)); return; }
      som('estrondo'); treme(14, 520); const w = Math.min(150, K.U * (1 + k * .09)); cena(ms(1000), (cx, t, u) => { soma(cx); for (const d of [0, .14, .28]) { const q = (u - d) / .7; if (q > 0 && q < 1) anel(cx, b.x, b.y, w * (.5 + (2.2 + k * .25) * eo(q)), w * .3 * (1 - q), d ? '#ff6a1c' : '#ffd27a', .8 * (1 - q), .7); } }); for (let i = 0; i < Math.min(5, 1 + Math.ceil(k / 2)); i++) setTimeout(() => { explosao(b.x + ac(-.9, .9) * w, b.y + ac(-.5, .5) * w, w * ac(.6, 1), 'fogo', i ? 0 : 2, { peca: 'parafuso', n: i ? .6 : 1 }); if (i) som('golpeBate', 'fogo', false); }, i * ms(90)); labaredas(b.x, b.y, w, 1); await espera(ms(260));
    },
  });
  Object.assign(MAGIA, {
    espDiario: 'diario', espRacao: 'racao', espTraje: 'traje', espRaio: 'raioTrator', naveVinteTres: 'vinteTres', naveNoMaximo: 'noMaximo', navePostos: 'postos', naveReentrada: 'reentrada', navePasseio: 'passeio', naveAtalho: 'atalho', espEscudo: 'domo', naveManutencao: 'manutencao', naveCinto: 'cinto',
    espProblema: 'problema', espBrigaAr: 'briga', naveMotim: 'motim', naveGravidade: 'semGravidade', espMeteoros: 'meteoros', espDescompressao: 'descompressao', naveChoque: 'choque', naveSinal: 'semSinal', navePilhas: 'pilhas', naveConta: 'contaLuz', espAutodestruicao: 'botao',
  });

  /* ================= os efeitos dos Personagens ================= */
  Object.assign(JEITO_HAB, {
    espCarlosCientista: { obj: 'frasco' }, espVirnaCapita: { E: 'luz', n: 2 }, espPedroMaquinas: { obj: 'chave' }, naveKaua: { obj: 'caixote' }, espVenancio: { obj: 'cristal' }, sincNaveTripulacao: { obj: 'nave' }, espMilenaPiloto: { obj: 'navinha', tam: 1.7, aponta: 1 }, espPaulo: { obj: 'caixa', peca: 'parafuso' },
    espCarlotinho: { mostra: 'xicara' }, espRosely: { mostra: 'prato' }, espLucymar: { ondas: 'antena', cor: '#bfe3ff' }, naveIan: { obj: 'interroga', tam: .95 }, espRejane: { ondas: 'megafone', cor: '#ffd27a' }, espPlacido: { toca: 'radio' }, espAlienAr: { obj: 'controle', E: 'gelo' }, naveCarlosCasaco: { E: 'fogo' }, naveVirnaLeque: { E: 'gelo' }, naveCarlosFornalha: { E: 'fogo', forte: 1 }, naveVirnaZero: { E: 'gelo', forte: 1 }, sincNaveGemeos: { forte: 1 },
    espGataMae: { obj: 'gatamae', tam: 1.6, nivel: 1, fim: 'unhas' }, espAmora: { obj: 'gata', tam: 1.5 }, espBibia: { txt: '?' }, espZene: { obj: 'boleto', tam: 1, n: 3, voltas: 1 }, espGoodEnd: { peca: 'moeda' }, espMilenaSalto: { obj: 'navinha' }, espVirnaFrota: { voa: 'caca' }, sincNaveTenentes: { obj: 'caixote' }, sincNaveGatos: { obj: 'pata' },
  });
  // o objeto da piada aparece por cima da carta enquanto o efeito sai
  const acima = (K, nome, tam = 1.3, D = 760) => { const l = K.U * tam; return mostra(nome, ms(D), t => { const u = eo(t / ms(200)); return { x: K.x, y: K.y - u * K.U * .55 - Math.sin(t / 200) * 2, l: l * (.5 + .5 * u), g: Math.sin(t / 150) * .06, a: Math.min(1, u * 2) }; }, 220); };
  const antes = { curar: HAB.curar, invocar: HAB.invocarDoBaralho, cem: HAB.cem, enfraquece: HAB.enfraquecerAtacante, dano: HAB.danoTodos };
  // o som viaja em ondas largas até o alvo: a vaia da torcida (megafone) e o telefonema da mãe (antena)
  async function ondas(K, a) {
    if (!a) return; const nome = K.J.ondas, cor = K.J.cor, mega = nome === 'megafone', V = ms(560), D = V + ms(240), y0 = K.y - K.U * .35, ang = Math.atan2(a.y - y0, a.x - K.x), d = Math.hypot(a.x - K.x, a.y - y0), esq = Math.cos(ang) < 0, l = K.U * (mega ? 1.55 : 1.35);
    som('golpeCarga', K.E, false); if (mega) som('golpeSolta', 'baque'); else { som('bip'); setTimeout(() => som('bip'), ms(130)); }
    mostra(nome, D, t => { const u = eo(t / ms(170)), z = Math.sin(t / 24) * .03 * lim(1 - t / V); return { x: K.x, y: mix(K.y, y0, u), l: l * (.55 + .45 * u), g: mega ? ang + z : z * 1.6, a: Math.min(1, t / ms(90)), e: mega && esq }; }, 220);
    await espera(ms(150));
    // cada onda é uma meia-lua desenhada (com contorno de tinta, como o megafone), que cresce até chegar no alvo
    cena(V, (cx, t) => {
      tinta(cx); cx.lineJoin = 'round';
      for (let i = 2; i >= 0; i--) {
        const u = (t - i * ms(95)) / ms(350); if (u <= 0 || u >= 1) continue;
        const s = K.U * .85 + (d - K.U * .85) * u, r = K.U * (.34 + .5 * u), A = 1.02, x = r * Math.cos(A), y = r * Math.sin(A);
        cx.save(); cx.translate(K.x, y0); cx.rotate(ang); cx.translate(s - r, 0); cx.globalAlpha = Math.min(1, u * 7, (1 - u) * 5);
        cx.beginPath(); cx.arc(0, 0, r, -A, A); cx.quadraticCurveTo(r * 1.46 - x, 0, x, -y); cx.closePath();
        cx.fillStyle = cor; cx.fill(); cx.lineWidth = Math.max(1.5, K.U * .035); cx.strokeStyle = '#2b1a14'; cx.stroke(); cx.restore();
      }
    });
    await espera(ms(300)); som('golpeBate', K.E, false); treme(4, 200); if (a.c) tranco(a, 0, -K.s * 7, 320); explosao(a.x, a.y, K.U * .75, K.E, 0, { k: .7, n: .5, np: .5 }); await espera(ms(130));
  }
  Object.assign(HAB, {
    enfraquecerAtacante: async K => K.J.ondas ? ondas(K, K.atacante || K.A[0]) : antes.enfraquece(K),
    danoTodos: async K => K.J.ondas ? ondas(K, painel(K.Q)) : antes.dano(K),
    curar: async K => { if (K.J.mostra) { acima(K, K.J.mostra); vapor(K.x, K.y - K.U * .8, K.U * .6, '#fff2dc', ms(800), { n: 8, a: .5 }); await espera(ms(170)); } await antes.curar(K); },
    cem: async K => { if (K.J.mostra) acima(K, K.J.mostra); await antes.cem(K); },
    invocarDoBaralho: async K => { if (!K.J.voa) return antes.invocar(K); const A = baralho(K.P), v = vaga(K.P), V = ms(520), im = arte(K.J.voa); if (!A || !v) return; som('bip'); som('investida'); const pt = curva(A, v, K.U * (A.x < v.x ? -1.4 : 1.4)); cena(V + ms(200), (cx, t) => { const e = eio(t / V), f = t > V ? 1 - (t - V) / ms(200) : 1; for (const i of [-1, 0, 1]) { const q = Math.max(0, e - (i ? .09 : 0)), p = pt(q), o = pt(Math.max(0, q - .03)), g = Math.atan2(p[1] - o[1], p[0] - o[0]), x = p[0] - Math.sin(g) * i * K.U * .7, y = p[1] + Math.cos(g) * i * K.U * .7; soma(cx); luz(cx, x - Math.cos(g) * K.U * .4, y - Math.sin(g) * K.U * .4, K.U * .5, '#ffb35a', .8 * f); objeto(cx, im, x, y, K.U * (i ? .85 : 1.1), g, f * Math.min(1, t / ms(80))); } }); await espera(V); },
    // um pouco de Combustível: o objeto dele trabalha e a energia vai para o tanque
    combustivel: async K => { if (K.J.obj) { const nome = K.J.obj, l = K.U * (nome === 'nave' ? 2.6 : nome === 'chave' ? 1.7 : 1.25); som(nome === 'cristal' ? 'magia' : 'ferro', .3); mostra(nome, ms(640), t => ({ x: K.x, y: K.y - K.U * .25 * eo(t / ms(200)), l: l * (.6 + .4 * eo(t / ms(170))), g: nome === 'chave' ? Math.sin(t / ms(95)) * .55 : Math.sin(t / ms(80)) * .09, a: Math.min(1, t / ms(80)) }), 180); await espera(ms(250)); } await rio(K, tanque(K.P), PAL.divino, { D: 320, w: K.U * .85, peca: K.J.obj === 'cristal' ? 'cristal' : 'parafuso', n: 6 }); som('marcar'); },
    // mexe no termostato: o recado sai da carta e chega no visor
    termo: async K => { const e = caixa(termo()); if (!e) return; const h = K.h || {}, n = T.S().termo ? T.S().termo.n : 0, gosto = frio(K.P) ? -1 : 1, para = lim(((h.max ? 2 * gosto : h.para != null ? h.para : n + (h.d || 0) * (h.meu ? gosto : 1)) + 2) / 4) * 4 - 2, f = para === n ? (n ? n < 0 : gosto < 0) : para < n, P = f ? PAL.gelo : PAL.fogo, g = !!K.J.forte; if (g) { acima(K, 'controle', 1.05, 900); [0, 1, 2].forEach(i => setTimeout(() => som('bip'), ms(90) * i)); await espera(ms(230)); } else { som('bip'); if (f) gotas(K.x, K.y, K.U, 'neve', 7, .6); else vapor(K.x, K.y, K.U, '#ffb27a', ms(620), { n: 8, a: .4 }); } await rio(K, { x: e.x, y: e.y }, P, { D: g ? 360 : 320, w: K.U * (g ? 1.1 : .8), peca: f ? 'neve' : undefined, n: 8 }); som('marcar'); },
    // o frio do ar chega na mão do adversário, e uma carta escapa
    descartar: async K => { const m = mao(K.Q), f = K.J.E === 'gelo'; if (!m) return; if (K.J.obj) acima(K, K.J.obj, 1, 720); await espera(ms(150)); await rio(K, m, PAL[K.E], { D: 360, w: K.U, peca: f ? 'neve' : 'papel', n: 12 }); vapor(m.x, m.y, K.U * 1.6, f ? '#e2f4ff' : '#cbb9d8', ms(620), { n: 9, a: .5, sobe: .7, abre: 2.4 }); som('golpeBate', K.E, false); },
    descartarMeu: async K => { const o = K.J.obj ? K.J.obj : 'saco', V = ms(330), l = K.U * 1.35; som('golpeSolta', 'baque'); mostra(o, V + ms(420), t => { const u = ei(t / V); return { x: K.x + K.U * .3 * u, y: mix(K.y - K.U * 1.2, K.y, u), l, g: t < V ? u * .5 : .5 + Math.sin((t - V) / ms(50)) * .05 * lim(1 - (t - V) / ms(200)), a: Math.min(1, t / ms(70)) }; }, 240); await espera(V); som('ferro', .4); treme(3, 160); gotas(K.x, K.y, K.U, K.J.peca || 'papel', 9, .8); await espera(ms(200)); },
    // o ponto fraco: a lupa acha, o alvo murcha
    enfraquecerInvocado: async K => { const a = K.invocado || K.A[0]; if (!a) return; const V = ms(560), l = K.U * 1.5, pt = curva(K, a, K.U * (K.x < a.x ? -1 : 1)); mg('abre'); cena(V + ms(260), (cx, t) => { const u = eo(t / ms(250)), p = pt(u), z = lim((t - ms(230)) / (V - ms(230))), x = p[0] + Math.sin(z * TAU) * a.W * .22 * (1 - z), y = p[1] + Math.cos(z * TAU) * a.H * .16 * (1 - z), s = some(t, V + ms(260), ms(200)); if (z >= 1) { soma(cx); luz(cx, x - l * .08, y - l * .08, l * .4, '#ff5a4a', .75 * s); } objeto(cx, arte('lupa'), x + l * .09, y + l * .09, l, Math.sin(t / 160) * .05, Math.min(1, u * 3) * s); if (z >= 1) letra(cx, 'X', x - l * .085, y - l * .085, l * .42, 0, '#ff5a4a', '#3a0a08', s, FONTE); }); await espera(V); som('carimbo'); explosao(a.x, a.y, K.U * .7, K.E, 0, { peca: 'papel', n: .4, np: .7 }); await espera(ms(110)); },
    // a teoria vira prática: o mais forte dele cai no buraco
    buracoNegro: async K => {
      const L = K.Q.monstros.filter(Boolean); if ((K.P.combustivel || 0) < 2 || !L.length) { mostra('interroga', ms(620), t => ({ x: K.x, y: K.y - K.U * .8 * eo(t / ms(200)), l: K.U * .8, g: Math.sin(t / 90) * .12 })); som('clique'); await espera(ms(240)); return; }
      const m = [...L].sort((a, b) => atkDe(b) - atkDe(a))[0], a = cartas([m])[0]; if (!a) return; const C = ms(420), V = ms(520), Q = ms(170), r0 = K.U * .95; rio(tanque(K.P), K, PAL.trevas, { D: 300, w: K.U * .8 }); som('golpeCarga', 'trevas', true); mg('buraco', .25); const B = lista(30, i => ({ a: ac(0, TAU), d: K.U * ac(1.6, 3.6), at: ac(0, .6), v: i % 4, p: ['papel', 'parafuso', 'caco'][i % 3], t: K.U * ac(.18, .32) }));
      cena(C + V + Q, (cx, t) => { const f = t > C + V ? 1 - ei((t - C - V) / Q) : 1, u = lim(t / (C + V)); tinta(cx); for (const b of B) { const q = (u - b.at) / .4; if (q <= 0 || q >= 1) continue; const e = 1 - ei(q), an = b.a + q * 3; solta(cx, b.p, b.v, a.x + Math.cos(an) * b.d * e, a.y + Math.sin(an) * b.d * .6 * e, b.t * (.4 + .6 * e), an, Math.min(1, q * 6)); } if (t < C) buraco(cx, a.x, a.y, r0 * .5 * eo(t / C), t, .95); else buraco(cx, a.x, a.y, r0 * mix(.5, 1, eo((t - C) / V)) * f, t, 1); });
      await espera(C); const { fim } = vai(a, g => [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `rotate(14deg) scale(${g.sx * .9},${g.sy * .9})`, filter: 'brightness(.8)', offset: .3 }, { transform: `rotate(200deg) scale(${g.sx * .04},${g.sy * .04})`, filter: 'brightness(0)' }], V, 'cubic-bezier(.55,0,.85,.5)'); await fim; const v = T.el(m); if (v) v.style.visibility = 'hidden'; await espera(Q * .8); mg('some'); treme(9); explosao(a.x, a.y, K.U * .9, 'trevas', 1, { semSuga: 1 }); await espera(ms(130));
    },
    // ninguém dorme com esse calor: a onda passa por cima do campo dele
    acordar: async K => { const f = campo(K.Q); if (!f) return; const D = ms(900), B = lista(24, i => ({ x: ac(-.5, .5) * f.W, at: ac(0, .5), v: i & 3, r: K.U * ac(.5, 1), g: ac(0, 6) })); som('golpeCarga', 'fogo', true); veu({ ...f, W: f.W * 1.12, H: f.H * 1.2 }, '#a8360a', D, .5, (cx, t, u, a) => { for (const b of B) { const q = (u - b.at) / .5; if (q <= 0 || q >= 1) continue; const y = mix(f.b, f.t, q); soma(cx); luz(cx, f.x + b.x + Math.sin(b.g + q * 5) * 12, y, b.r, '#ff7a2a', .4 * a * Math.sin(q * Math.PI)); } }); await espera(ms(360)); cartas(K.Q.monstros).filter(b => b.c.defesa || b.c.moita).forEach((b, i) => setTimeout(() => { tranco(b, 6, -8); vapor(b.x, b.y - b.H * .2, b.w * .7, '#ffd9b8', ms(600), { n: 6, a: .5 }); }, i * ms(70))); await espera(ms(260)); },
    // vira picolé: o gelo fecha em volta dele, e a carta deita virada
    congelar: async K => { const a = K.A[0]; if (!a) return; const w = Math.min(a.w, a.h), C = ms(300), D = C + ms(620), M = moita(w * .95, 11, .95); tiro(K, a, { E: 'gelo', peca: 'neve', n: 2, V: 260 }); await espera(ms(260)); som('golpeCarga', 'gelo', true); cena(D, (cx, t) => { const s = some(t, D, ms(230)); chao(cx, a.x, a.y + a.H * .2, w * 1.7, PAL.gelo.forte, .5 * lim(t / C) * s); pinta(cx, M, a.x, a.y + a.H * .34, t / C, s); }); await espera(C + ms(190)); mg('barra', .13); treme(5); gotas(a.x, a.y, K.U, 'neve', 10, .7); vapor(a.x, a.y + a.H * .2, a.w * 1.4, '#e6f6ff', ms(800), { n: 10, a: .55, sobe: .5, abre: 1.8 }); await espera(ms(110)); },
    // o salto: a nave cresce, some no meio das estrelas e a conta chega no painel dele
    hiperespaco: async K => { const k = K.P.combustivel || 0, b = painel(K.Q); if (!k || !b) { acima(K, 'pilha', .7, 600); som('clique'); await espera(ms(260)); return; } const im = arte(K.J.obj || 'navinha'), V = ms(520), c = { x: K.x, y: K.y - K.U * .4 }, pt = curva(c, b, K.U * (c.x < b.x ? -1.6 : 1.6)); rio(tanque(K.P), K, PAL.divino, { D: 280, w: K.U * .8 }); await espera(ms(220)); som('investida'); mg('vento', .4); cena(V + ms(420), (cx, t) => { const u = lim(t / V), e = ei(u) * .75 + u * .25, p = pt(e), o = pt(Math.max(0, e - .03)), g = Math.atan2(p[1] - o[1], p[0] - o[0]), l = K.U * mix(1.6, 3.2, e); for (let j = 8; j > 0; j--) { const z = pt(Math.max(0, e - j * .035)); tinta(cx); nuvem(cx, z[0], z[1], l * .16 * (1 + j * .06), '#cfe3d2', .22 * (1 - lim((t - V) / ms(420))), j, j & 3); } if (u >= 1) return; soma(cx); luz(cx, p[0] - Math.cos(g) * l * .46, p[1] - Math.sin(g) * l * .46, l * .34, '#ffb35a', .9); cx.save(); cx.translate(p[0], p[1]); cx.rotate(g); if (Math.abs(g) > Math.PI / 2) cx.scale(1, -1); objeto(cx, im, 0, 0, l, 0, Math.min(1, u * 9)); cx.restore(); }); await espera(V); som('golpeBate', 'vento', true); treme(9 + k); const w = K.U * (.9 + k * .08); explosao(b.x, b.y, w, 'vento', 1); cena(ms(800), (cx, t, u) => { soma(cx); for (const d of [0, .18]) { const q = (u - d) / .8; if (q > 0 && q < 1) anel(cx, b.x, b.y, w * (.5 + (2 + k * .2) * eo(q)), w * .24 * (1 - q), PAL.vento.claro, .8 * (1 - q), .6); } }); await espera(ms(150)); },
    // arrumaram a carga, inclusive a dos outros
    destruirFundoAdv: async K => { const L = K.Q.fundo.filter(Boolean).sort((a, b) => (b.moita ? 1 : 0) - (a.moita ? 1 : 0)).slice(0, 1), a = cartas(L)[0]; if (!a) return; marcarFim(a.c.uid, 'desmorona', 'terra', K.meu ? 1 : -1); await tiro(K, a, { obj: K.J.obj || 'caixote', tam: 1.5, voltas: .75, V: 380, E: 'terra', peca: 'parafuso', nivel: 1 }); },
    // a pata empurra, sem tirar os olhos de você
    devolver: async K => { const a = K.A[0]; if (!a || !a.c) return; const C = ms(380), V = ms(430), s = a.x > VW() / 2 ? 1 : -1, l = K.U * 1.55, im = arte(K.J.obj || 'pata'), x0 = a.x - s * (a.W * .5 + l * .35); som('ronco', .4); cena(C + V + ms(260), (cx, t) => { const u = eo(t / ms(230)), toca = t < C ? Math.max(0, Math.sin(lim((t - ms(210)) / ms(170)) * Math.PI)) * K.U * .14 : 0, e = eio((t - C) / (V * .5)), sai = lim((t - C - V * .6) / ms(280)); cx.save(); cx.translate(mix(x0 - s * K.U * 2.6, x0, u) + s * (toca + e * a.W * .75) - s * sai * K.U * 2, a.y); cx.rotate(s * Math.PI / 2); objeto(cx, im, 0, 0, l, 0, Math.min(1, u * 3) * (1 - sai)); cx.restore(); }); setTimeout(() => tranco(a, s * 5, 0, 240), ms(260)); await espera(C); som('golpeSolta', 'baque'); const { fim } = vai(a, g => [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `translate(${s * a.W * .8}px,0) rotate(${s * 6}deg) scale(${g.sx},${g.sy})`, offset: .45, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${s * a.W * 1.25}px,${VH() * .32}px) rotate(${s * 74}deg) scale(${g.sx * .8},${g.sy * .8})`, opacity: 0 }], V, 'cubic-bezier(.3,.6,.4,1)'); await fim; },
  });
  // os Lugares deste mundo trabalham sozinhos no começo do turno
  HAB.combustivel.lugar = K => rio(K, tanque(K.P), PAL.divino, { D: 420, w: K.U * .7, peca: 'parafuso', n: 4 });

  return { projetil, sol, buraco, estaca, moita, pinta, deLado };
};
