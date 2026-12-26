/* Magias do Modo História (Carlos x Virna, 1x1, no computador) · v161
   O que aparece na mesa quando um Truque ou uma Indireta resolve e quando um Personagem usa o efeito dele. Cada carta tem
   a cena da piada da arte dela: o baú morde, a grade cai, o sino toca, a tina despenca, a cancela desce. Carta sem cena
   própria usa uma pelo tipo de efeito. Aqui só se desenha: quem muda o jogo é o motor, logo depois que a cena "acerta"
   (a promessa resolve no instante da batida, e o resto da fumaça termina por cima do efeito, sem atrasar ninguém).
   Desenho no canvas de efeitos do jogo.js, com a biblioteca de golpes-historia.js. Sem riscos de luz, sem piscar. */
window.MagiasHistoria = function (T) {
  'use strict';
  const { GH, rgba, VW, VH } = T;
  const { TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, cena, nuvem, solta, selo, raio, anel, marca, objeto, arte, explosao, labaredas, marcarFim, golpeDe, PAL } = GH;
  const som = (n, ...a) => { const f = T.som()[n]; if (f) try { f(...a); } catch (er) { console.warn('som', n, er); } }, mg = (n, desde = 0) => som('mg', n, desde);
  const ROSA = '#ff8db2', OURO = '#ffcf5e', NOITE = '#141c44';

  /* ===== onde está cada coisa na mesa ===== */
  const ret = (r, el) => r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.min(r.width, r.height), h: Math.max(r.width, r.height), l: r.left, t: r.top, r: r.right, b: r.bottom, W: r.width, H: r.height, el } : null;
  const caixa = el => el ? ret((el.querySelector('.pos') || el).getBoundingClientRect(), el) : null;
  const meu = P => P.id === T.eu(), ach = (P, a, b) => T.mesa.querySelector(meu(P) ? a : b);
  const fila = (P, q) => { const el = ach(P, `.meu-grade ${q === 'fundo' ? '.l-fundo' : '.l-monstros'}`, `.op[data-jog="${P.id}"] .op-campo ${q === 'fundo' ? '.l-f' : '.l-m'}`); return el && ret(el.getBoundingClientRect(), el); };
  const campo = P => { const a = fila(P, 'monstros'), b = fila(P, 'fundo'); if (!a || !b) return a || b; const l = Math.min(a.l, b.l), r = Math.max(a.r, b.r), t = Math.min(a.t, b.t), z = Math.max(a.b, b.b); return { x: (l + r) / 2, y: (t + z) / 2, l, r, t, b: z, W: r - l, H: z - t, w: z - t, h: r - l }; };
  const vaga = P => { const f = fila(P, 'monstros'), i = P.monstros.indexOf(null), s = f && f.el.querySelectorAll('.slot')[i < 0 ? 2 : i]; return s ? ret(s.getBoundingClientRect(), s) : f; };
  const lugarDe = sel => { const el = T.mesa.querySelector(sel); return el && ret(el.getBoundingClientRect(), el); };
  const painel = P => lugarDe(`[data-pac="${P.id}"]`), baralho = P => lugarDe(`[data-baralho="${P.id}"]`), gel = P => lugarDe(`[data-acao="cemiterio"][data-jog="${P.id}"]`);
  const mao = P => { const r = meu(P) ? lugarDe('.mao') : lugarDe(`.op[data-jog="${P.id}"] .op-mao`); if (r) return r; const f = campo(P); return { ...f, y: meu(P) ? VH() : 0 }; };
  const cartas = L => L.filter(Boolean).map(c => { const b = caixa(T.el(c)); return b && { ...b, c }; }).filter(Boolean);
  const centro = K => { const a = campo(K.P), b = campo(K.Q); return a && b ? { x: (a.x + b.x) / 2, y: (Math.min(a.b, b.b) + Math.max(a.t, b.t)) / 2 } : { x: VW() / 2, y: VH() / 2 }; };

  /* ===== mexer na mesa e nas cartas de verdade ===== */
  const acaba = (an, D) => Promise.race([an.finished.catch(() => { }), espera(D + 350)]);
  function treme(f = 6, D = 260) { T.mesa.animate([{ translate: '0 0' }, { translate: `${-f * .5}px ${f}px`, offset: .12 }, { translate: `${f * .5}px ${-f * .6}px`, offset: .35 }, { translate: `${-f * .25}px ${f * .3}px`, offset: .62 }, { translate: '0 0' }], { duration: D, easing: 'ease-out' }); }
  const corpo = b => b && b.el && (b.el.querySelector('.pos') || b.el);
  function tranco(b, dx = 0, dy = 0, D = 420) { const e = corpo(b); if (e) e.animate([{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) rotate(${dx * .3}deg)`, offset: .22 }, { transform: `translate(${-dx * .3}px,${-dy * .3}px)`, offset: .55 }, { transform: 'none' }], { duration: D, easing: 'cubic-bezier(.2,.8,.3,1)', composite: 'add' }); }
  // a cópia da carta, solta por cima da mesa inclinada (a de verdade fica escondida até ela voltar)
  function copia(b, acima) { // acima: por cima do canvas de efeitos (a carta que entra no portal)
    const el = b.el, r = el.getBoundingClientRect(), w = el.offsetWidth || r.width, h = el.offsetHeight || r.height, g = el.cloneNode(true);
    g.removeAttribute('data-uid'); g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo', 'mira', 'mirado'); g.classList.add('voo-hist');
    if (el.dataset.dono !== String(T.eu())) g.classList.add('voo-op');
    g.style.cssText = `position:fixed;left:${r.left + r.width / 2 - w / 2}px;top:${r.top + r.height / 2 - h / 2}px;margin:0;--w:${w}px;width:${w}px;height:${h}px;z-index:${acima ? 336 : 250};pointer-events:none;transform:scale(${r.width / w},${r.height / h})`;
    (acima ? document.body : T.camada()).append(g); el.style.visibility = 'hidden';
    const placa = el.parentElement && el.parentElement.querySelector('.forca-md'); if (placa) placa.style.visibility = 'hidden';
    if (b.c) T.voando.add(b.c.uid);
    return { g, sx: r.width / w, sy: r.height / h, solta() { g.remove(); if (placa) placa.style.visibility = ''; if (b.c) T.voando.delete(b.c.uid); const v = b.c && T.el(b.c) || el; v.style.visibility = ''; el.style.visibility = ''; } };
  }
  // o atacante investe até M (a barreira, a boca do baú...); fica: não volta (a carta some ali)
  async function investe(b, M, bate, fica) {
    const k = copia(b), dx = M.x - b.x, dy = M.y - b.y, d = Math.hypot(dx, dy) || 1, q = Math.max(0, d - b.w * (fica ? .1 : .7)) / d, X = dx * q, Y = dy * q, inc = dy < 0 ? 1 : -1;
    const p = (x, y, e, i) => `translate(${x}px,${y}px) perspective(${b.w * 9}px) rotateX(${i}deg) scale(${k.sx * e},${k.sy * e})`, D = ms(340);
    som('golpeSolta', 'investida');
    await acaba(k.g.animate([{ transform: p(0, 0, 1, 0) }, { transform: p(-dx / d * 10, -dy / d * 10 - 14, 1.18, -9 * inc), offset: .52, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: p(X, Y, fica ? .8 : 1.06, 14 * inc) }], { duration: D, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }), D);
    bate(k);
    if (fica) return k;
    const V = ms(430);
    acaba(k.g.animate([{ transform: p(X, Y, 1.06, 14 * inc) }, { transform: p(X * .3, Y * .3 - 8, 1.07, -10 * inc), offset: .45, easing: 'cubic-bezier(.4,0,.3,1)' }, { transform: p(0, 0, 1, 0) }], { duration: V, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }), V).then(() => k.solta());
    return k;
  }

  /* ===== pincéis das magias ===== */
  const curva = (A, B, alt) => { const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; return u => { const c = Math.sin(Math.PI * u) * alt; return [A.x + dx * u + nx * c, A.y + dy * u + ny * c]; }; };
  const some = (t, D, s) => t > D - s ? Math.max(0, (D - t) / s) : 1;
  function sombra(cx, x, y, r, a) { cx.save(); tinta(cx); cx.translate(x, y); cx.scale(1, .34); const g = cx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(0,0,0,${.5 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.fill(); cx.restore(); }
  function bola(cx, x, y, r, t) {
    tinta(cx); for (let i = 0; i < 5; i++) { const a = t / 260 + i * TAU / 5; nuvem(cx, x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5, r * .8, '#7a2208', .55, a, i & 3); }
    soma(cx); luz(cx, x, y, r * 2, '#ff6a1c', .7);
    for (let i = 0; i < 7; i++) { const a = t / 170 + i * TAU / 7, q = r * (.6 + .12 * Math.sin(t / 60 + i * 2)); luz(cx, x + Math.cos(a) * q, y + Math.sin(a) * q, r * .55, i % 2 ? '#ffb23a' : '#ff7a1e', .7); }
    luz(cx, x, y, r * 1.05, '#ffd27a', .95); luz(cx, x, y, r * .55, '#fffbe6', 1);
  }
  // o redemoinho do portal e do alçapão: braços que afinam para o centro
  function redemoinho(cx, x, y, r, giro, a, fundo, meio_, claro, achata = 1) {
    if (r < 2 || a <= 0) return;
    cx.save(); tinta(cx); cx.translate(x, y); cx.scale(1, achata); cx.globalAlpha = a;
    const g = cx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, claro); g.addColorStop(.3, meio_); g.addColorStop(1, fundo); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.fill();
    cx.rotate(giro); cx.lineCap = 'round';
    for (let b = 0; b < 5; b++) { cx.rotate(TAU / 5); let q = null; for (let i = 0; i <= 20; i++) { const u = i / 20, an = u * 3.4, z = r * .95 * (1 - u * .9), p = [Math.cos(an) * z, Math.sin(an) * z]; if (q) { cx.globalAlpha = a * (.16 + .5 * u) * (b % 2 ? 1 : .6); cx.strokeStyle = claro; cx.lineWidth = r * .15 * (1 - u) + 1; cx.beginPath(); cx.moveTo(q[0], q[1]); cx.lineTo(p[0], p[1]); cx.stroke(); } q = p; } }
    cx.restore();
  }
  // um véu macio de cor por cima de um pedaço da mesa (noite, calor, rosa)
  function veu(r, cor, D, f = .6, x) {
    if (!r) return espera(0);
    return cena(D, (cx, t, u) => { const a = f * Math.min(1, u * 6, (1 - u) * 3); tinta(cx); cx.save(); cx.translate(r.x, r.y); cx.scale(1, r.H / r.W * 1.3); const R0 = r.W * .74, g = cx.createRadialGradient(0, 0, 0, 0, 0, R0); for (const [p, k] of [[0, 1], [.45, .92], [.62, .72], [.76, .42], [.88, .16], [1, 0]]) g.addColorStop(p, rgba(cor, a * k)); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, R0, 0, TAU); cx.fill(); cx.restore(); if (x) x(cx, t, u, a / f); });
  }
  // o rio de luz que liga dois lugares (baralho, Cemitério, Paciência): largo e macio, com as peças da carta boiando nele
  function rio(A, B, P, { D = 380, peca, w = 60, larg = .5, arco = .2, n = 12, vira = 1, some: sm = 280 } = {}) {
    if (!A || !B) return espera(0);
    const d = Math.hypot(B.x - A.x, B.y - A.y), pt = curva(A, B, d * arco * (B.x >= A.x ? -1 : 1) * vira), V = ms(D), S0 = ms(sm);
    const G = peca ? lista(n, i => ({ at: i / n * .34, c: ac(-.3, .3) * w, v: i % 4, t: w * ac(.24, .4), f: ac(0, 6) })) : [];
    cena(V + S0, (cx, t) => {
      const h = eio(t / V), f = t > V ? 1 - (t - V) / S0 : 1; soma(cx);
      for (let i = 17; i >= 0; i--) { const q = h - i * .026; if (q <= 0) continue; const p = pt(Math.min(1, q)); luz(cx, p[0], p[1], w * larg * (1.5 - i / 17), i < 4 ? P.claro : P.forte, .42 * f * (1 - i / 19)); }
      const c = pt(h); luz(cx, c[0], c[1], w * larg * .8, P.miolo, .9 * f);
      tinta(cx); for (const g of G) { const q = lim(eio((t - g.at * V) / V)); if (q <= 0 || q >= 1) continue; const p = pt(q); solta(cx, peca, g.v, p[0] + Math.sin(g.f + q * 7) * g.c, p[1] + Math.cos(g.f + q * 7) * g.c, g.t, g.f + q * 5, Math.min(1, q * 8, (1 - q) * 8), Math.cos(g.f + q * 8)); }
    });
    return espera(V);
  }
  // coluna larga de luz que desce do alto, com penas ou corações caindo dentro
  const CONE = new Map();
  function cone(cor) {
    if (CONE.has(cor)) return CONE.get(cor);
    const W = 96, H = 160, c = document.createElement('canvas'); c.width = W; c.height = H;
    const cx = c.getContext('2d'), im = cx.createImageData(W, H), [r, g, b] = /\d+/.test(cor) && cor[0] !== '#' ? cor.match(/\d+/g).map(Number) : [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16));
    for (let y = 0; y < H; y++) {
      const k = y / (H - 1), meia = .2 + .3 * k, v = k * k * (3 - 2 * k);
      for (let x = 0; x < W; x++) { const d = Math.abs(x / (W - 1) - .5) / meia, i = (y * W + x) * 4; im.data[i] = r; im.data[i + 1] = g; im.data[i + 2] = b; im.data[i + 3] = d >= 1 ? 0 : 255 * v * Math.pow(1 - d * d, 1.6); }
    }
    cx.putImageData(im, 0, 0); CONE.set(cor, c); return c;
  }
  function facho(x, y, larg, P, D, { peca = 'pena', n = 14, alt = larg * 2.3 } = {}) {
    const B = lista(n, i => ({ x: ac(-.46, .46) * larg, at: ac(0, .5), v: i % 4, f: ac(0, 6), t: larg * ac(.11, .18) }));
    return cena(D, (cx, t, u) => {
      const a = Math.min(1, u * 5, (1 - u) * 2.6), l = larg * (.45 + .55 * eo(u * 3.5)); soma(cx);
      for (const [k, cor, q] of [[2.1, P.forte, .3], [1.5, P.claro, .42], [.9, P.miolo, .5]]) { cx.globalAlpha = q * a; cx.drawImage(cone(cor), x - l * k / 2, y - alt, l * k, alt); }
      cx.globalAlpha = 1;
      cx.save(); cx.translate(x, y); cx.scale(1, .42); luz(cx, 0, 0, l * 1.05, P.claro, .8 * a); luz(cx, 0, 0, l * .6, P.miolo, .7 * a); cx.restore();
      tinta(cx); for (const b of B) { const q = (u - b.at) / .62; if (q <= 0 || q >= 1) continue; solta(cx, peca, b.v, x + b.x + Math.sin(b.f + q * 6) * larg * .1, mix(y - alt * .92, y, q), b.t, Math.sin(b.f + q * 5) * .7, Math.min(1, q * 6, (1 - q) * 4), Math.cos(b.f + q * 7)); }
    });
  }
  // fumaça ou vapor subindo de um ponto
  function vapor(x, y, r, cor, D, { n = 12, a = .5, sobe = 1.8, abre = 1 } = {}) { const B = lista(n, i => ({ x: ac(-.5, .5) * r * abre, at: ac(0, .45), v: i & 3, r: r * ac(.35, .7), f: ac(0, 6) })); return cena(D, (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .55; if (q <= 0 || q >= 1) continue; nuvem(cx, x + b.x + Math.sin(b.f + q * 4) * r * .16, y - q * r * sobe, b.r * (.6 + q), cor, a * Math.sin(q * Math.PI), b.f + q, b.v); } }); }
  function poeira(x, y, larg, cor = '#a48b69', D = 700) { const B = lista(12, i => ({ x: (i / 11 - .5) * larg, v: ac(-.2, .2), r: ac(.12, .24) * Math.min(larg, 260), k: i & 3 })); return cena(ms(D), (cx, t, u) => { tinta(cx); for (const b of B) nuvem(cx, x + b.x * (1 + .35 * eo(u)), y - eo(u) * b.r * .7, b.r * (.5 + .8 * eo(u)), cor, .6 * (1 - u), b.v * 8, b.k); }); }
  function gotas(x, y, w, tipo, n, forca = 1, D = 760) { const B = lista(n, i => { const a = ac(-Math.PI, 0); return { vx: Math.cos(a) * w * ac(.5, 1.7) * forca, vy: Math.sin(a) * w * ac(.8, 2.2) * forca, t: w * ac(.14, .3), v: i % 4, f: ac(0, 6) }; }); return cena(ms(D), (cx, t, u) => { tinta(cx); for (const b of B) solta(cx, tipo, b.v, x + b.vx * u, y + b.vy * u + w * 3 * forca * u * u, b.t, tipo === 'gota' || tipo === 'baba' ? Math.atan2(b.vy + w * 6 * forca * u, b.vx) : b.f + u * 5, u > .7 ? (1 - u) / .3 : 1); }); }
  function letra(cx, s, x, y, tam, giro, cor, borda, a, fonte = 'Georgia,serif') { if (!(a > .004)) return; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(giro); cx.font = `900 ${tam}px ${fonte}`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.lineWidth = tam * .16; cx.strokeStyle = borda; cx.strokeText(s, 0, 0); cx.fillStyle = cor; cx.fillText(s, 0, 0); cx.restore(); }
  // um objeto que nasce, fica e sai: f(t) devolve onde ele está
  function mostra(nome, D, f, sm = 200) { return cena(D, (cx, t) => { const q = f(t); if (!q) return; if (q.antes) q.antes(cx); objeto(cx, arte(nome), q.x, q.y, q.l, q.g || 0, (q.a == null ? 1 : q.a) * some(t, D, ms(sm)), q.e); if (q.depois) q.depois(cx); }); }

  /* ===== ATQ que sobe ou desce: setas largas pintadas, correndo para cima (ouro) ou para baixo (roxo) dentro da carta ===== */
  function seta(cx, x, y, w, cima, cor, borda, a) { cx.save(); tinta(cx); cx.translate(x, y); if (!cima) cx.scale(1, -1); cx.globalAlpha = a; cx.beginPath(); cx.moveTo(-w / 2, w * .2); cx.lineTo(0, -w * .26); cx.lineTo(w / 2, w * .2); cx.lineTo(w / 2, w * .46); cx.lineTo(0, 0); cx.lineTo(-w / 2, w * .46); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = w * .11; cx.strokeStyle = borda; cx.stroke(); cx.fillStyle = cor; cx.fill(); cx.restore(); }
  const vistos = new WeakMap();
  function forca(el, cima = true) {
    const b = caixa(el); if (!b) return;
    const antes = vistos.get(el) || 0; if (performance.now() - antes < 250) return; vistos.set(el, performance.now());
    mg(cima ? 'forca' : 'fraco');
    const cor = cima ? '#ffd45e' : '#a99bff', borda = cima ? '#7a3f06' : '#2a1a66', base = cima ? '#ff9a2e' : '#4a36b8', G = lista(3, i => ({ at: i * .16, x: (i - 1) * b.W * .26 }));
    cena(ms(950), (cx, t, u) => {
      const a = Math.min(1, u * 6, (1 - u) * 2.4); cx.save(); cx.beginPath(); cx.rect(b.l - 5, b.t - (cima ? b.H * .28 : 5), b.W + 10, b.H * 1.28 + 5); cx.clip(); soma(cx);
      const g = cx.createLinearGradient(0, cima ? b.b : b.t, 0, cima ? b.t : b.b); g.addColorStop(0, rgba(base, .55 * a)); g.addColorStop(.75, rgba(base, .16 * a)); g.addColorStop(1, rgba(base, 0)); cx.fillStyle = g; cx.fillRect(b.l, b.t, b.W, b.H);
      for (const s of G) { const q = (u - s.at) / .62; if (q <= 0 || q >= 1) continue; const e = eo(q), y = cima ? mix(b.b, b.t - b.H * .1, e) : mix(b.t, b.b + b.H * .02, e); seta(cx, b.x + s.x, y, b.W * .44, cima, cor, borda, Math.min(1, q * 6, (1 - q) * 3)); }
      cx.restore();
    });
  }

  /* ===== tiro curto de efeito: o objeto da carta (ou uma bola do elemento) voa até o alvo e estoura pequeno ===== */
  async function tiro(K, a, { obj, peca, E = K.E, tam = .9, n = 1, voltas = 0, aponta, nivel = 0, V = 320, k = .85 } = {}) {
    if (!a) return;
    const P = PAL[E], w = K.U, D = ms(V), G = lista(n, i => ({ at: i * ms(60), alt: (i - (n - 1) / 2) * w * .7 + (K.x < a.x ? -1 : 1) * w * .5, dx: n > 1 ? ac(-.2, .2) * w : 0 }));
    som('golpeSolta', 'voo'); if (K.el) tranco(K, 0, K.s * -5, 300);
    cena(D + (n - 1) * ms(60), (cx, t) => {
      for (const g of G) {
        const u = (t - g.at) / D; if (u <= 0 || u >= 1) continue; const pt = curva(K, { x: a.x + g.dx, y: a.y }, g.alt), e = u * (.45 + .55 * u), p = pt(e), q = pt(Math.max(0, e - .05)), an = Math.atan2(p[1] - q[1], p[0] - q[0]);
        soma(cx); for (let j = 8; j > 0; j--) { const z = pt(Math.max(0, e - j * .03)); luz(cx, z[0], z[1], w * (.5 - j * .04), j < 3 ? P.claro : P.forte, .4 * (1 - j / 9)); } luz(cx, p[0], p[1], w * .75, P.forte, .7);
        if (obj && arte(obj)) objeto(cx, arte(obj), p[0], p[1], w * tam, aponta ? an : u * TAU * voltas, Math.min(1, u * 8)); else if (peca) { tinta(cx); solta(cx, peca, 0, p[0], p[1], w * .62, an + (voltas ? u * TAU * voltas : 0), 1); } else { luz(cx, p[0], p[1], w * .4, P.miolo, 1); luz(cx, p[0], p[1], w * .2, '#ffffff', 1); }
      }
    });
    await espera(D); som('golpeBate', E, nivel > 0); treme(3 + nivel * 4, 200); tranco(a, (a.x - K.x) / (Math.hypot(a.x - K.x, a.y - K.y) || 1) * 9, (a.y - K.y) / (Math.hypot(a.x - K.x, a.y - K.y) || 1) * 9);
    explosao(a.x, a.y, Math.min(w * 1.1, a.w || w), E, nivel, { k, peca, np: peca ? .8 : 1 });
    if (n > 1) await espera(ms(60) * (n - 1) * .5);
  }

  /* ===== as cenas ===== */
  const CENA = {
    // Bola de Fogo Acadêmica: o livro se abre, a chama cresce nas páginas e voa; o alvo sai chamuscado
    async bolaFogo(K) {
      const a = K.A[0]; if (!a) return;
      const C = ms(330), V = ms(330), O = { x: K.x, y: K.y + K.s * K.U * 1.15 }, r = K.U * .6;
      som('golpeCarga', 'fogo', false);
      cena(C + ms(260), (cx, t) => { const q = eo(t / ms(200)), f = t > C ? 1 - (t - C) / ms(260) : 1; objeto(cx, arte('livro'), K.x, K.y + K.s * K.U * .1, K.U * 1.7 * (.6 + .4 * q), 0, q * f); });
      const pt = curva(O, a, K.U * (O.x < a.x ? -.9 : .9));
      cena(C + V, (cx, t) => {
        if (t < C) { const u = eo(t / C); bola(cx, mix(K.x, O.x, u), mix(K.y, O.y, u), r * (.25 + .75 * u), t); return; }
        const u = (t - C) / V, e = u * (.4 + .6 * u), p = pt(e);
        for (let j = 9; j > 0; j--) { const q = pt(Math.max(0, e - j * .035)); tinta(cx); nuvem(cx, q[0], q[1], r * (1.15 - j * .06), '#3a2018', .26, j, j & 3); soma(cx); luz(cx, q[0], q[1], r * (1.3 - j * .1), j < 4 ? '#ffb23a' : '#ff6a1c', .5 * (1 - j / 11)); }
        bola(cx, p[0], p[1], r * (1 + .3 * e), t);
      });
      await espera(C); som('golpeSolta', 'investida');
      await espera(V); som('golpeBate', 'fogo', true); treme(8); tranco(a, 0, K.s * 14); explosao(a.x, a.y, K.U, 'fogo', 1, { peca: 'papel', np: .5 }); labaredas(a.x, a.y, K.U, 0); vapor(a.x, a.y, a.w * .9, '#2c2422', ms(1500), { a: .55 });
      await espera(ms(120));
    },
    // O Rugido do Dragão: o fogo varre a fileira inteira do adversário, de ponta a ponta
    async rugido(K) {
      const f = fila(K.Q, 'monstros'), A = cartas(K.QM), D = ms(820), C = ms(260); if (!f) return;
      const O = { x: K.x, y: K.y + K.s * K.U * .7 }, N = 230, alvo = u => ({ x: mix(f.l + K.U * .4, f.r - K.U * .4, u), y: f.y });
      mg('buraco', .3); som('golpeCarga', 'fogo', true); veu({ x: VW() / 2, y: VH() / 2, W: VW() * 1.5, H: VH() * 1.2 }, '#2a0c02', D + C + ms(500), .5);
      cena(C + D, (cx, t) => { const u = lim(t / C), s = some(t, C + D, ms(200)); soma(cx); luz(cx, O.x, O.y, K.U * (.6 + 1.1 * eo(u)), '#ff6a1c', .8 * s); luz(cx, O.x, O.y, K.U * (.3 + .5 * eo(u)), '#ffe9a8', .9 * s); });
      await espera(C); treme(9, D);
      const L = lista(N, i => ({ at: i / N, a: ac(-1, 1), r: K.U * ac(.55, 1.15), f: ac(0, 6), k: i & 3 })), vida = .34;
      cena(D * (1 + vida) + ms(60), (cx, t) => {
        const u = t / D;
        for (const passo of [0, 1]) { if (passo) soma(cx); else tinta(cx); for (const l of L) {
          const q = (u - l.at) / vida; if (q <= 0 || q >= 1) continue;
          const e = 1 - Math.pow(1 - q, 1.6), B = alvo(l.at), dx = B.x - O.x, dy = B.y - O.y, d = Math.hypot(dx, dy) || 1, ab = l.a * K.U * (.08 + 1.25 * e), x = O.x + dx * e * 1.1 - dy / d * ab, y = O.y + dy * e * 1.1 + dx / d * ab - q * q * K.U * .35, r = l.r * (.35 + 1.15 * e);
          if (!passo) { if (l.k === 0) nuvem(cx, x, y, r * 1.25, '#5a1606', .5 * Math.sin(q * Math.PI), l.f + q * 2, l.k); continue; }
          luz(cx, x, y, r, q < .22 ? '#ffe9a6' : q < .5 ? '#ffb23a' : q < .78 ? '#ff6a1c' : '#a32a08', .5 * Math.min(1, q * 9) * (1 - q));
        } }
      });
      for (const a of A) { const u = lim((a.x - f.l - K.U * .4) / (f.W - K.U * .8 || 1)); setTimeout(() => { som('golpeBate', 'fogo', true); explosao(a.x, a.y, K.U, 'fogo', 1); labaredas(a.x, a.y, K.U, 1); marcarFim(a.c.uid, 'queima', 'fogo', K.meu ? 1 : -1); }, u * D + ms(130)); }
      await espera(D + ms(160)); for (const a of A) marcarFim(a.c.uid, 'queima', 'fogo', K.meu ? 1 : -1);
    },
    // A Vassourada: uma vassoura do tamanho da mesa passa na fileira de trás
    async vassourada(K) {
      const f = fila(K.Q, 'fundo'); if (!f) return;
      const D = ms(560), l = K.U * 4.4, y = f.y, x0 = f.l - K.U * 1.6, x1 = f.r + K.U * 1.6, im = arte('vassoura');
      mg('vento', .55); K.Q.fundo.filter(Boolean).forEach(c => marcarFim(c.uid, 'varre', 'terra', 1));
      const B = lista(30, i => ({ at: i / 30, r: K.U * ac(.4, .85), k: i & 3, dy: ac(-.4, .5) * f.H }));
      cena(D + ms(700), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - b.at * D) / ms(620); if (q <= 0 || q >= 1) continue; nuvem(cx, mix(x0, x1, b.at) + q * K.U, y + b.dy - q * K.U * .5, b.r * (.5 + q), '#b8a182', .62 * (1 - q), b.k + q, b.k); } });
      cena(D, (cx, t, u) => { const e = eio(u), x = mix(x0, x1, e), g = 1.35 - .55 * Math.sin(u * Math.PI) - .3 * u; sombra(cx, x, f.b, K.U * 1.6, .8); for (let j = 3; j >= 0; j--) { const q = eio(Math.max(0, u - j * .03)), X = mix(x0, x1, q); objeto(cx, im, X - Math.cos(g) * l * .42, y - Math.sin(g) * l * .42, l, g, (j ? .13 : 1) * Math.min(1, u * 9, (1 - u) * 7)); } });
      cartas(K.QF).forEach(b => setTimeout(() => tranco(b, 16, -6), lim((b.x - x0) / (x1 - x0)) * D));
      await espera(D * .62); treme(7);
    },
    // A Muralha da Guilda: pedra e tábua sobem na frente da fileira inteira; o ataque bate e volta
    async muralha(K) {
      const f = fila(K.P, 'monstros'); if (!f) return;
      const im = arte('muro'), H = K.U * 1.75, L = H * 640 / 240, n = Math.ceil(f.W * 1.04 / L), W = f.W * 1.06 / n, base = K.meu ? f.t + K.U * .32 : f.b + K.U * 1.2, S0 = ms(300), D = S0 + ms(1150);
      mg('muro'); poeira(f.x, base, f.W * 1.1, '#a08a68', 1100); treme(5, 420);
      cena(D, (cx, t) => { const u = 1 - Math.pow(1 - lim(t / S0), 3), s = t > D - ms(380) ? ei((t - D + ms(380)) / ms(380)) : 0; tinta(cx); cx.save(); cx.beginPath(); cx.rect(f.l - 60, base - H * 1.2, f.W + 120, H * 1.2); cx.clip(); cx.globalAlpha = 1 - s * .4; if (im) for (let i = 0; i < n; i++) cx.drawImage(im, f.x - W * n / 2 + i * W, base - H * (u - s), W + 1, H); cx.restore(); sombra(cx, f.x, base, f.W * .55, .5 * (1 - s)); });
      const M = { x: K.M.x, y: base - H * .5 };
      await barra(K, M, S0 + ms(60), () => { gotas(M.x, M.y, K.U, 'pedra', 12, .8); });
    },
    // Escudo Arcano: o coração de cristal aparece na frente e a pancada vira pétala
    async escudo(K) {
      const M = K.M, S0 = ms(230), D = S0 + ms(900), l = K.U * 2.5; som('magia');
      cena(D, (cx, t) => { const u = eo(t / S0), s = some(t, D, ms(320)); soma(cx); luz(cx, M.x, M.y, l * .8 * u, ROSA, .6 * s); objeto(cx, arte('coracao'), M.x, M.y - (1 - u) * -K.s * K.U * .4, l * (.45 + .55 * u) * (1 + (1 - s) * .12), 0, u * s * .96); });
      await barra(K, M, S0, () => { for (let i = 0; i < 3; i++) cena(ms(620 + i * 130), (cx, t, u) => { soma(cx); anel(cx, M.x, M.y, l * (.42 + (.35 + i * .14) * eo(u)), K.U * .16 * (1 - u), i % 2 ? '#ffd6e2' : ROSA, .85 * (1 - u), .92); }); explosao(M.x, M.y, K.U, 'luz', 0, { np: 1.7, n: .5 }); });
    },
    // Reforços da Guilda: dois escudos se fecham na frente do alvo
    async reforcos(K) {
      const M = K.M, S0 = ms(250), D = S0 + ms(950), l = K.U * 1.75; som('golpeSolta', 'investida');
      cena(D, (cx, t) => { const u = ei(t / S0), s = some(t, D, ms(300)); for (const k of [-1, 1]) { const x = M.x + k * mix(K.U * 5, K.U * .72, u); for (let j = 2; j >= 0; j--) objeto(cx, arte('escudo'), x + k * j * K.U * .35 * (1 - u), M.y, l, k * (1 - u) * 1.4, (j ? .2 * (1 - u) : 1) * s * Math.min(1, t / ms(60))); } });
      setTimeout(() => { mg('barra', .13); treme(7); gotas(M.x, M.y, K.U, 'prata', 10, .7); }, S0);
      await barra(K, M, S0 + ms(120));
    },
    // Baú Falso: o atacante vem com tudo, e o baú abre a boca
    async bau(K) {
      const M = K.M, a = K.atacante, l = K.U * 2.5, S0 = ms(240), hb = l * 190 / 280, ht = l * 150 / 280; let morde = -1, k = null; const t0 = performance.now();
      som('baque', 1); poeira(M.x, M.y + hb * .6, l, '#8a7352', 600);
      const D = S0 + ms(1250);
      cena(D, (cx, t) => {
        const u = eo(t / S0), s = some(t, D, ms(260)), abre = morde < 0 ? eo((t - S0 * .5) / ms(220)) : 1 - eo((t - morde) / ms(80)), mast = morde < 0 || t < morde + ms(140) ? 0 : Math.max(0, Math.sin((t - morde - ms(140)) / ms(62))) * .16 * lim(1 - (t - morde - ms(140)) / ms(560)), y = M.y + (1 - u) * l * .3;
        sombra(cx, M.x, M.y + hb * .72, l * .62, u * s); objeto(cx, arte('baubase'), M.x, y + hb * .32, l * (.7 + .3 * u), 0, u * s);
        cx.save(); cx.translate(M.x - l * .42, y - hb * .08); cx.rotate(-(abre * .75 + mast)); objeto(cx, arte('bautampa'), l * .42, -ht * .42 - abre * l * .06, l * (.7 + .3 * u), 0, u * s); cx.restore();
      });
      await espera(S0 + ms(60));
      if (a && a.el) { marcarFim(a.c.uid, 'nada'); k = await investe(a, { x: M.x, y: M.y + K.U * .05 }, () => { }, true); }
      morde = performance.now() - t0; await espera(ms(70)); som('mordida'); treme(11); gotas(M.x, M.y, K.U, 'moeda', 8, .7); explosao(M.x, M.y, K.U * .8, 'terra', 0, { peca: 'pedra', np: .6, n: .4 });
      if (k) { k.g.remove(); T.voando.delete(a.c.uid); }
      await espera(ms(240));
    },
    // A Cela da Masmorra: o chão abre, a grade cai em volta e o atacante desce para a cela
    async cela(K) {
      const a = K.atacante; if (!a) return;
      const l = K.U * 2.1, C = ms(260), Q = ms(330), V = ms(420), D = C + Q + V + ms(260), h = l * 300 / 272, im = arte('grade'); mg('espadas');
      const cai = t => ei((t - C - Q) / V); // 0 = de pé; 1 = lá embaixo
      // o alçapão fica no chão, embaixo da carta: abre com a grade chegando e fecha depois que a cela desceu
      const al = document.createElement('i'); al.className = 'alcapao'; al.style.cssText = `left:${a.x - a.W * .84}px;top:${a.y - a.H * .6}px;width:${a.W * 1.68}px;height:${a.H * 1.3}px`; T.camada().append(al);
      acaba(al.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(0)', offset: C * .35 / D }, { transform: 'scaleY(1)', offset: (C * .35 + ms(180)) / D }, { transform: 'scaleY(1)', offset: (C + Q + V) / D }, { transform: 'scaleY(0)' }], { duration: D, easing: 'ease-in-out', fill: 'both' }), D).then(() => al.remove());
      await espera(C * .45); const k = copia(a), y0 = -K.U * .02;
      k.g.animate([{ transform: `scale(${k.sx},${k.sy})` }, { transform: `translateY(${y0}px) scale(${k.sx},${k.sy})`, offset: (C * .55 + Q) / (C * .55 + Q + V), easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: `translateY(${a.h * .1}px) scale(${k.sx * .16},${k.sy * .16})`, filter: 'brightness(.25)' }], { duration: C * .55 + Q + V, fill: 'forwards' });
      cena(C * .55 + Q + V, (cx, t0) => { const t = t0 + C * .45, u = ei(t / C), c = cai(t), z = 1 - .84 * c; objeto(cx, im, a.x, mix(mix(a.y - K.U * 4.4, a.y - h * .06, u), a.y + a.h * .1, c), l * z, 0, Math.min(1, u * 5) * (1 - lim((c - .8) * 5))); });
      await espera(C * .55); som('ferro'); treme(10); poeira(a.x, a.y + h * .42, l * 1.2, '#7d766a', 700);
      marcarFim(a.c.uid, 'nada'); await espera(Q); som('golpeSolta', 'investida'); await espera(V * .92); k.g.remove(); T.voando.delete(a.c.uid); som('baque', 2); treme(5, 200);
      const v = T.el(a.c); if (v) v.style.visibility = 'hidden';
    },
    // O Espelho da Torre: a pancada entra no vidro e volta pelo mesmo caminho
    async espelho(K) {
      const a = K.atacante, M = K.M, S0 = ms(250), l = K.U * 1.9, V = ms(200), D = S0 + V * 2 + ms(620), E = K.Ea; som('magia');
      cena(D, (cx, t) => { const u = eo(t / S0), s = some(t, D, ms(280)), b = t > S0 + V ? lim(1 - (t - S0 - V) / ms(260)) : 0; objeto(cx, arte('espelho'), M.x, M.y, l * u * (1 + b * .06), Math.sin(t / 45) * .05 * b, s); if (b > 0) { soma(cx); luz(cx, M.x, M.y, l * .75, '#ffffff', .8 * b); } });
      await espera(S0); if (!a) return;
      tranco(a, (M.x - a.x) * .06, (M.y - a.y) * .06); som('golpeSolta', 'investida');
      const r = (A, B, D0) => cena(D0 + ms(140), (cx, t) => { const u = eo(t / D0), f = t > D0 ? 1 - (t - D0) / ms(140) : 1; raio(cx, A.x, A.y, mix(A.x, B.x, u), mix(A.y, B.y, u), K.U * .3 * f, PAL[E], f, t / 300); });
      r(a, M, V); await espera(V); mg('barra', .13); gotas(M.x, M.y, K.U, 'cristal', 7, .6); r(M, a, V * .85); await espera(V * .85);
      som('golpeBate', E, true); treme(10); tranco(a, (a.x - M.x) * .1, (a.y - M.y) * .1); explosao(a.x, a.y, K.U, E, 1); await espera(ms(120));
    },
    // Hora da Janta!: o caldeirão pousa no meio da mesa, o vapor toma o campo e as espadas caem
    async janta(K) {
      const c = centro(K), l = K.U * 3, C = ms(260), D = C + ms(1500), h = l * .9; som('investida'); const E = cartas(K.QM).filter(b => !b.c.defesa).slice(0, 4);
      cena(D, (cx, t) => { const u = ei(t / C), s = some(t, D, ms(340)), q = lim(1 - (t - C) / ms(200)), am = t > C ? Math.sin((t - C) / ms(38)) * .05 * q : 0; sombra(cx, c.x, c.y + h * .42, l * .7 * u, s); objeto(cx, arte('panela'), c.x, mix(c.y - K.U * 5, c.y, u), l, am, Math.min(1, u * 6) * s); });
      await espera(C); som('ferro', .6); som('baque', 2); treme(9); poeira(c.x, c.y + h * .4, l * 1.3, '#a48b69', 700); setTimeout(() => som('sino', 520, .7), ms(120));
      gotas(c.x, c.y - h * .3, K.U, 'gota', 8, .7); vapor(c.x, c.y - h * .3, l * .62, '#f3e8d6', ms(1300), { n: 16, a: .3, sobe: 1.5, abre: 3.4 }); const b = campo(K.Q); veu({ ...c, W: b.W * 1.5, H: VH() * .95 }, '#6b3d14', ms(1350), .34);
      const im = arte('espada'); E.forEach((e, i) => cena(ms(900), (cx, t) => { const u = lim((t - i * ms(70)) / ms(480)); if (u <= 0) return; objeto(cx, im, e.x + e.w * .3 * eo(u), e.y - e.w * .5 + ei(u) * e.w * .9, e.w * 1.25, -.9 + eo(u) * 2.2, some(t, ms(900), ms(260))); }));
      await espera(ms(560));
    },
    // O Portal de Volta para Casa: o anel de pedra se abre embaixo da carta e a engole
    async portal(K) {
      const a = K.A[0]; if (!a) return;
      const C = ms(280), V = ms(340), D = C + V + ms(360), r = K.U * 1.45, g = copia(a, true), e = g.g; mg('buraco', .25); marcarFim(a.c.uid, 'nada');
      cena(D, (cx, t) => { const u = eo(t / C), f = t > C + V ? 1 - ei((t - C - V) / ms(360)) : 1, k = u * f; redemoinho(cx, a.x, a.y, r * .74 * k, -t / 210, .95, '#0a1c44', '#2c62b0', '#cfe8ff', .9); objeto(cx, arte('portal'), a.x, a.y, r * 2.1 * k, t / 900, Math.min(1, u * 2)); });
      await espera(C);
      acaba(e.animate([{ transform: `scale(${g.sx},${g.sy})`, filter: 'none' }, { transform: `scale(${g.sx * 1.06},${g.sy * 1.06}) rotate(-8deg)`, filter: 'none', offset: .25 }, { transform: `scale(${g.sx * .04},${g.sy * .04}) rotate(240deg)`, filter: 'brightness(.5)' }], { duration: V, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }), V).then(() => { e.remove(); setTimeout(() => T.voando.delete(a.c.uid), 60); });
      await espera(V); mg('some');
    },
    // Feitiço da Coroa: a coroa flutua sobre o alvo e puxa os fios de marionete
    async feitico(K) {
      const a = K.A[0]; if (!a) return;
      const C = ms(300), D = C + ms(900), l = K.U * 1.35, X = a.x, Y = a.y - a.w * 1.35, FI = [[-.42, -.55], [.42, -.55], [-.5, .1], [.5, .1], [0, -.6]]; som('golpeCarga', 'trevas', false);
      vapor(a.x, a.y + a.h * .3, a.w * 1.4, '#3b1466', D, { n: 16, a: .6, sobe: 1.1, abre: 1.4 });
      cena(D, (cx, t) => { const u = eo(t / C), s = some(t, D, ms(260)), b = Math.sin(t / ms(150)) * K.U * .06, y = mix(K.y, Y, u) + b, x = mix(K.x, X, u); if (u > .75) { const q = lim((t - C * .7) / ms(200)); tinta(cx); FI.forEach(([dx, dy], i) => { const px = a.x + dx * a.W, py = a.y + dy * a.H * .8, ex = mix(x + dx * l * .6, px, q), ey = mix(y + l * .2, py, q); for (const [w, c] of [[4.5, '#1a0a2c'], [2, '#d9b8ff']]) { cx.globalAlpha = .9 * s; cx.lineWidth = w; cx.strokeStyle = c; cx.beginPath(); cx.moveTo(x + dx * l * .6, y + l * .2); cx.quadraticCurveTo((x + ex) / 2 + Math.sin(t / 90 + i) * 6, (y + ey) / 2, ex, ey); cx.stroke(); } }); } soma(cx); luz(cx, x, y, l * .9, PAL.trevas.forte, .55 * s); objeto(cx, arte('coroaouro'), x, y, l * (.5 + .5 * u), Math.sin(t / ms(170)) * .08, Math.min(1, u * 3) * s); });
      await espera(C + ms(140)); som('golpeSolta', 'virar'); const e = corpo(a); if (e) e.animate([{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-5deg)', offset: .3 }, { transform: 'translateY(-14px) rotate(5deg)', offset: .65 }, { transform: 'translateY(-16px) rotate(0)' }], { duration: ms(420), easing: 'ease-in-out', composite: 'add' });
      await espera(ms(400));
    },
    // Sino da Guilda: três badaladas e alguém sai do baralho
    async sino(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.35, l = K.U * 2, D = ms(1150), P0 = ms(150); som('sino', 392, 1); setTimeout(() => som('sino', 392, .8), ms(330));
      badala(x, y, l, D, P0, OURO); await espera(ms(420)); await rio(baralho(K.P), vaga(K.P), PAL.divino, { D: 330, w: K.U, peca: 'pena' });
    },
    // Toque de Recolher: o sino grande e a noite cai no campo do adversário
    async toque(K) {
      const c = campo(K.Q), l = K.U * 3, D = ms(1750); if (!c) return;
      som('sino', 196, 1.2); setTimeout(() => som('sino', 196, 1), ms(480));
      const E = lista(26, () => ({ x: ac(-.48, .48) * c.W, y: ac(-.48, .42) * c.H, r: ac(1.4, 3.4), f: ac(0, 6) }));
      veu({ ...c, W: c.W * 1.12, H: c.H * 1.2 }, NOITE, D, .86, (cx, t, u, a) => { for (const e of E) { cx.fillStyle = `rgba(255,246,214,${.85 * a * (.6 + .4 * Math.sin(e.f + t / 500))})`; cx.beginPath(); cx.arc(c.x + e.x, c.y + e.y, e.r, 0, TAU); cx.fill(); } const mx = c.r - K.U * .8, my = c.t + K.U * .7, r = K.U * .48; soma(cx); luz(cx, mx, my, r * 2.4, '#cfdcff', .4 * a); tinta(cx); cx.fillStyle = `rgba(250,244,220,${a})`; cx.beginPath(); cx.arc(mx, my, r, 1.05, TAU - 1.05); cx.arc(mx + r * .5, my, r * .866, TAU - 1.57, 1.57, true); cx.closePath(); cx.fill(); });
      badala(c.x, c.y - K.U * .1, l, D * .92, ms(180), '#ffe0a0'); await espera(ms(760));
      cartas(K.QM).forEach((b, i) => zzz(b, i * ms(90)));
    },
    // A Multa da Biblioteca: o papel cai em cima da ativação e o carimbo encerra o assunto
    async multa(K) {
      const a = K.ativada || K.A[0]; if (!a) return;
      const C = ms(220), D = C + ms(900), l = K.U * 1.75; let bateu = 0; mg('abre');
      cena(D, (cx, t) => { const u = eo(t / C), s = some(t, D, ms(240)); objeto(cx, arte('pergaminho'), a.x, mix(a.y - K.U * 1.6, a.y, u), l * (1.5 - .5 * u), (1 - u) * .5 - .05, Math.min(1, u * 2) * s); const q = lim((t - C - ms(80)) / ms(120)); if (q > 0) { const k = mix(2.4, 1, ei(q)); if (q >= 1 && !bateu) { bateu = 1; som('carimbo'); treme(7); } cx.save(); cx.translate(a.x, a.y); cx.rotate(-.2); cx.scale(k, k); cx.globalAlpha = q * s; const w = l * .92, h = l * .36; cx.lineWidth = l * .035; cx.strokeStyle = '#b3201a'; cx.lineJoin = 'round'; cx.strokeRect(-w / 2, -h / 2, w, h); cx.lineWidth = l * .014; cx.strokeRect(-w / 2 + l * .04, -h / 2 + l * .04, w - l * .08, h - l * .08); cx.restore(); letra(cx, 'MULTA', a.x, a.y + l * .01, l * .25 * k, -.2, '#b3201a', 'rgba(255,240,210,.65)', q * s, 'Anton,Impact,sans-serif'); } });
      await espera(C + ms(230)); mg('anula'); explosao(a.x, a.y, K.U * .8, 'terra', 0, { peca: 'papel', np: 1.2, n: .3 }); await espera(ms(200));
    },
    // Contramágica: o selo prende a ativação, o X corta e tudo vira caco de cristal
    async contramagica(K) {
      const a = K.ativada || K.A[0]; if (!a) return;
      const C = ms(260), D = C + ms(560), P = PAL.arcano, r = K.U * 1.25; som('golpeCarga', 'arcano', false);
      cena(C + ms(330), (cx, t) => { const u = eo(t / C), f = t > C ? 1 - (t - C) / ms(330) : 1; soma(cx); luz(cx, a.x, a.y, r * u, P.forte, .5 * f); selo(cx, a.x, a.y, r * (1.5 - .5 * u) * (1 + (1 - f) * .3), P.forte, u * f, t / 420, .92); });
      await espera(C); mg('anula');
      cena(D - C, (cx, t, u) => { soma(cx); const q = k => eo((t - k) / ms(110)), f = 1 - ei((u - .45) / .55), z = r * .95; marca(cx, a.x - z, a.y - z, a.x + z, a.y + z, 0, K.U * .34, P, f, q(0)); marca(cx, a.x + z, a.y - z, a.x - z, a.y + z, 0, K.U * .34, P, f, q(ms(90))); });
      await espera(ms(170)); treme(7); explosao(a.x, a.y, K.U, 'arcano', 0, { peca: 'cristal', np: 1.8 }); await espera(ms(120));
    },
    // Emboscada do Cavaleiro Negro: escurece em volta de quem chegou, e a lâmina passa
    async emboscada(K) {
      const a = K.invocado || K.A[0]; if (!a) return;
      const C = ms(300), P = { miolo: '#ffffff', claro: '#ffb1a6', forte: '#c4162c', fundo: '#2a0408' }, z = K.U * 2; mg('facas', .35);
      vapor(a.x, a.y + a.h * .4, a.w * 2.2, '#120a18', ms(1000), { n: 22, a: .85, sobe: .8, abre: 1.6 }); veu({ ...a, W: K.U * 5, H: K.U * 4 }, '#0a0510', ms(1000), .7);
      await espera(C); som('golpeBate', 'trevas', true); const s = K.meu ? 1 : -1; marcarFim(a.c.uid, 'corta', 'trevas', s);
      cena(ms(460), (cx, t, u) => { soma(cx); marca(cx, a.x - z * s, a.y - z * .7, a.x + z * s, a.y + z * .7, K.U * .3, K.U * .5, P, 1 - ei((u - .3) / .7), eo(t / ms(100))); });
      await espera(ms(130)); treme(10); explosao(a.x, a.y, K.U, 'trevas', 0, { semSuga: 1 }); await espera(ms(80));
    },
    // A Conta do Dragão: a nota fiscal se desenrola até o atacante, e as moedas dele vão embora
    async conta(K) {
      const a = K.atacante || K.A[0]; if (!a) return;
      const V = ms(460), D = V + ms(700), w = K.U * .74, pt = curva(K, a, K.U * (K.x < a.x ? -.8 : .8)), n = 34; mg('abre');
      cena(D, (cx, t) => {
        const u = eio(t / V), s = some(t, D, ms(260)); tinta(cx); cx.globalAlpha = s; const E = [], G = [];
        for (let i = 0; i <= n; i++) { const q = i / n * u, p = pt(q), z = pt(Math.min(1, q + .01)), an = Math.atan2(z[1] - p[1], z[0] - p[0]), on = Math.sin(q * 16 - t / 110) * w * .07; E.push([p[0] - Math.sin(an) * (w / 2) + 0, p[1] + Math.cos(an) * (w / 2) + on]); G.push([p[0] + Math.sin(an) * (w / 2), p[1] - Math.cos(an) * (w / 2) + on]); }
        const forma = () => { cx.beginPath(); E.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); for (let i = n; i >= 0; i--) cx.lineTo(G[i][0], G[i][1]); cx.closePath(); };
        cx.lineJoin = 'round'; forma(); cx.lineWidth = 6; cx.strokeStyle = '#24160c'; cx.stroke(); cx.fillStyle = '#f3e6c4'; cx.fill();
        for (let i = 1; i < n; i += 1) { const A = E[i], B = G[i]; cx.lineWidth = i % 5 ? 2 : 4; cx.strokeStyle = i % 5 ? 'rgba(80,58,34,.55)' : 'rgba(160,30,20,.7)'; cx.beginPath(); cx.moveTo(mix(A[0], B[0], .16), mix(A[1], B[1], .16)); cx.lineTo(mix(A[0], B[0], i % 5 ? .62 : .84), mix(A[1], B[1], i % 5 ? .62 : .84)); cx.stroke(); }
        const h = pt(u); objeto(cx, arte('boleto'), h[0], h[1], K.U * .9, Math.sin(t / 90) * .12, s);
      });
      await espera(V); som('golpeBate', 'terra', false); treme(6); tranco(a, 0, K.s * 9); explosao(a.x, a.y, K.U * .9, 'fogo', 0, { peca: 'moeda', np: 1.6 }); await espera(ms(130));
    },
    // A Carruagem Estressada: a lhama atravessa a mesa e leva o atacante junto
    async carruagem(K) {
      const a = K.atacante || K.A[0]; if (!a) return;
      const s = K.meu ? 1 : -1, D = ms(620), l = K.U * 2.7, x0 = s > 0 ? -l * 2 : VW() + l * 2, x1 = s > 0 ? VW() + l * 2.4 : -l * 2.4, pa = lim((a.x - x0) / (x1 - x0)); mg('vento', .5); som('investida');
      const B = lista(34, i => ({ at: i / 34, r: K.U * ac(.45, .95), k: i & 3 }));
      cena(D + ms(650), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - b.at * D) / ms(560); if (q <= 0 || q >= 1) continue; nuvem(cx, mix(x0, x1, b.at) - s * l * .8, a.y + K.U * .62 - q * K.U * .6, b.r * (.5 + q), '#b8a182', .6 * (1 - q), b.k + q, b.k); } });
      cena(D, (cx, t, u) => { const x = mix(x0, x1, u), y = a.y - Math.abs(Math.sin(u * 22)) * K.U * .16, g = Math.sin(u * 22) * .05; cx.save(); cx.translate(x, y); cx.scale(s, 1); sombra(cx, -l * .4, K.U * .78, l * 1.3, .8); objeto(cx, arte('carroca'), -l * .98, K.U * .14 + Math.sin(u * 30) * 3, l * 1.05, -g * .8, 1); objeto(cx, arte('lhamabranca'), 0, 0, l, g, 1); cx.restore(); });
      marcarFim(a.c.uid, 'varre', 'terra', s);
      await espera(D * pa); som('golpeBate', 'terra', true); treme(12, 340); explosao(a.x, a.y, K.U, 'terra', 1, { peca: 'pena', np: 1.3 }); marcarFim(a.c.uid, 'varre', 'terra', s); await espera(ms(60));
    },
    // A Pergunta da Esfinge: três perguntas rodam em volta e quem chegou volta para casa pensar
    async esfinge(K) {
      const a = K.invocado || K.A[0]; if (!a) return;
      const C = ms(620), S3 = ['?', '?!', '??']; som('magia'); poeira(a.x, a.y + a.h * .4, K.U * 3, '#d9b872', 1200); vapor(a.x, a.y + a.h * .5, a.w * 1.8, '#d9b872', C + ms(500), { n: 18, a: .5, sobe: 1, abre: 1.7 });
      cena(C + ms(160), (cx, t) => { const u = lim(t / C), f = t > C ? 1 - (t - C) / ms(160) : 1; for (let i = 0; i < 3; i++) { const q = lim((t - i * ms(70)) / ms(220)), an = i * TAU / 3 + t / ms(230), r = K.U * mix(1.35, .3, ei(u)); letra(cx, S3[i], a.x + Math.cos(an) * r, a.y + Math.sin(an) * r * .75, K.U * .95 * eo(q), Math.sin(t / 130 + i) * .16, '#ffe08a', '#5b3a0a', eo(q) * f); } });
      await espera(C); som('golpeBate', 'terra', false); treme(6); explosao(a.x, a.y, K.U * .9, 'terra', 0, { np: .5 }); await espera(ms(60));
    },
    // A Pizza Encantada: gira como um disco até o Personagem que vai comer
    async pizza(K) {
      const a = K.A[0]; if (!a) return;
      const V = ms(400), pt = curva(K, a, K.U * (K.x <= a.x ? -1 : 1)), D = V + ms(420), l = K.U * 1.25; som('golpeSolta', 'voo');
      cena(D, (cx, t) => { const u = lim(t / V), e = eio(u), p = pt(e), f = t > V ? 1 - (t - V) / ms(420) : 1; for (let j = 4; j >= 0; j--) { const q = pt(Math.max(0, e - j * .05)); objeto(cx, arte('pizza'), q[0], q[1] - Math.sin(Math.PI * u) * K.U * .4, l * (t > V ? .9 + .1 * f : 1), t / 60 - j * .3, (j ? .14 : 1) * f * Math.min(1, u * 8)); } });
      vapor(a.x, a.y, a.w * .9, '#fff0d8', D + ms(300), { n: 8, a: .4 });
      await espera(V); som('acerto'); explosao(a.x, a.y, K.U * .85, 'fogo', 0, { peca: 'gota', np: 1.2, n: .7 }); await espera(ms(60));
    },
    // Poção de Vida: a rolha salta e o rosa corre até a sua Paciência
    async pocao(K) {
      const C = ms(260), D = C + ms(800), x = K.x, y = K.y + K.s * K.U * 1.1, l = K.U * 1.05, B = painel(K.P); mg('brilho');
      cena(D, (cx, t) => { const u = eo(t / ms(180)), q = eio((t - C) / ms(260)), s = some(t, D, ms(240)); objeto(cx, arte('pocao'), x, y, l * (.5 + .5 * u), (B && B.x < x ? -1 : 1) * q * 1.9, u * s); });
      await espera(C + ms(120)); gotas(x, y, K.U * .8, 'coracao', 7, .6);
      await rio({ x: x + (B && B.x < x ? -1 : 1) * l * .5, y }, B, PAL.luz, { D: 420, w: K.U * 1.1, peca: 'coracao', n: 14, larg: .62 }); if (B) explosao(B.x, B.y, K.U * .8, 'luz', 0, { peca: 'coracao', np: 1.1, n: .4 });
    },
    // Pergaminho Antigo: desenrola, as letras acendem e o baralho responde
    async pergaminho(K) { await rolo(K); const b = baralho(K.P), n = K.c.n || 2; for (let i = 0; i < Math.min(2, n); i++) { const r = rio({ x: K.x, y: K.y + K.s * K.U * .9 }, b, PAL.divino, { D: 330, w: K.U * .9, peca: 'papel', vira: i ? -1 : 1, n: 7 }); if (i || n < 2) await r; else await espera(ms(90)); } },
    // A Senha do Wi-Fi Lendária: o pergaminho abre e o sinal pega, uma barra de cada vez
    async wifi(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.05; rolo(K, ms(1000)); await espera(ms(200));
      const D = ms(820); [0, 1, 2].forEach(i => setTimeout(() => som('marcar'), ms(110) * i));
      cena(D, (cx, t) => { const s = some(t, D, ms(220)); tinta(cx); cx.lineCap = 'round'; for (const [k, cor] of [[1.75, '#16284f'], [1, '#8fd0ff']]) { cx.globalAlpha = s; cx.fillStyle = cor; cx.beginPath(); cx.arc(x, y - K.U * .1, K.U * .1 * (k > 1 ? 1.4 : 1), 0, TAU); cx.fill(); for (let i = 0; i < 3; i++) { const q = eo((t - ms(90) * (i + 1)) / ms(140)); if (q <= 0) continue; cx.lineWidth = K.U * .13 * k; cx.strokeStyle = cor; cx.globalAlpha = q * s; cx.beginPath(); cx.arc(x, y - K.U * .1, K.U * (.32 + i * .3) * (.7 + .3 * q), -Math.PI * .76, -Math.PI * .24); cx.stroke(); } } });
      await espera(ms(430)); await rio({ x, y }, baralho(K.P), PAL.arcano, { D: 340, w: K.U * .9, peca: 'papel', n: 8 });
    },
    // A Marmita do Aventureiro: abre a tampa, sobe o cheiro, e alguém volta do Cemitério
    async marmita(K) {
      const g = gel(K.P) || K, x = K.x, y = K.y + K.s * K.U * .95, l = K.U * 1.5, D = ms(1150); som('golpeSolta', 'baque');
      cena(D, (cx, t) => { const u = eo(t / ms(200)), s = some(t, D, ms(220)); sombra(cx, x, y + l * .42, l * .6, u * s); objeto(cx, arte('marmita'), x, y, l * (.5 + .5 * u), Math.sin(t / 60) * .04 * lim(1 - (t - ms(200)) / ms(300)), u * s); });
      await espera(ms(180)); vapor(x, y - l * .3, l * .8, '#fff2dc', ms(950), { n: 14, a: .6, sobe: 1.7 }); await rio({ x, y }, g, PAL.fogo, { D: 260, w: K.U * .8 }); mg('sai'); await rio(g, mao(K.P), PAL.divino, { D: 340, w: K.U, peca: 'pena', n: 9 });
    },
    // O Ritual da Senha: a roda de velas acende no seu campo
    async ritual(K) {
      const f = fila(K.P, 'monstros') || K, n = 9, rx = Math.min(f.W * .4, K.U * 3.4), ry = rx * .36, D = ms(1500), im = arte('vela'); mg('ritual');
      cena(D, (cx, t) => { const u = eo(t / ms(320)), s = some(t, D, ms(420)); cx.save(); soma(cx); cx.translate(f.x, f.y); cx.scale(1, ry / rx); luz(cx, 0, 0, rx * 1.15, '#ff9a3a', .42 * u * s); selo(cx, 0, 0, rx * .95 * (.7 + .3 * u), '#ffb65a', .9 * u * s, t / 1500); cx.restore(); for (const tras of [1, 0]) for (let i = 0; i < n; i++) { const an = i / n * TAU + .3, sy = Math.sin(an); if ((sy < 0) !== !!tras) continue; const q = eo((t - i * ms(32)) / ms(180)); if (q <= 0) continue; const X = f.x + Math.cos(an) * rx, Y = f.y + sy * ry, h = K.U * .85; soma(cx); luz(cx, X, Y - h * .62, K.U * .5 * (1 + .1 * Math.sin(t / 70 + i)), '#ffb23a', .55 * q * s); objeto(cx, im, X, Y - h * .34, h * .46 * (.6 + .4 * q), 0, q * s); } });
      vapor(f.x, f.y, K.U * 1.6, '#cfc6b8', D, { n: 12, a: .35, sobe: 1.6 }); await espera(ms(640));
    },
    // A Oração da Clériga: a luz desce no Cemitério e traz alguém de volta
    async oracao(K) { const g = gel(K.P) || K, v = vaga(K.P); mg('volta', 1.15); facho(g.x, g.y + g.H * .4, K.U * 1.5, PAL.divino, ms(1200)); await espera(ms(380)); rio(g, v, PAL.divino, { D: 400, w: K.U * 1.2, peca: 'pena', n: 14, larg: .6 }); await espera(ms(330)); if (v) facho(v.x, v.b, K.U * 1.4, PAL.divino, ms(1000)); await espera(ms(110)); },
    // A Necromancia de Brechó: a mão fantasma, de etiqueta no pulso, pesca alguém no Cemitério dele
    async brecho(K) {
      const g = gel(K.Q) || K, v = vaga(K.P) || K, S0 = ms(320), V = ms(420), D = S0 + V + ms(260), l = K.U * 1.6, F = { miolo: '#ffffff', claro: '#d3effc', forte: '#6fb4d6', fundo: '#1f4a63' }; mg('sai'); vapor(g.x, g.y + K.U * .3, K.U * 1.6, '#9cc8dc', ms(900), { n: 16, a: .6, sobe: 1.3 });
      const pt = curva({ x: g.x, y: g.y - K.U * .7 }, v, K.U * 1.1), B = lista(16, i => ({ at: i / 16, v: i & 3, f: ac(0, 6) }));
      cena(D + ms(300), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - S0 - b.at * V) / ms(460); if (q <= 0 || q >= 1) continue; const p = pt(eio(b.at)); nuvem(cx, p[0], p[1] - q * K.U * .4, K.U * (.35 + .4 * q), '#a9d3e6', .5 * (1 - q), b.f, b.v); } });
      cena(D, (cx, t) => { const u = eo(t / S0), q = eio((t - S0) / V), p = pt(q), s = some(t, D, ms(220)), x = t < S0 ? g.x : p[0], y = t < S0 ? mix(g.y + K.U * .5, g.y - K.U * .7, u) : p[1]; soma(cx); luz(cx, x, y, l * .8, F.forte, .45 * u * s); if (t > S0 * .8) { const k = K.U * .62; cx.save(); tinta(cx); cx.globalAlpha = .75 * s; cx.translate(x, y - l * .5); cx.rotate(Math.sin(t / 120) * .1); const G = cx.createLinearGradient(0, -k * .7, 0, k * .7); G.addColorStop(0, '#f3fcff'); G.addColorStop(1, '#6fb4d6'); cx.fillStyle = G; cx.strokeStyle = '#1f4a63'; cx.lineWidth = 3; cx.beginPath(); cx.rect(-k / 2, -k * .7, k, k * 1.4); cx.fill(); cx.stroke(); cx.restore(); } objeto(cx, arte('mao'), x, y, l * (.5 + .5 * u), Math.sin(t / 150) * .08, u * s * .95); });
      await espera(S0 + V); som('baque', 1);
    },
    // O Empréstimo Sem Volta: contrato, assinatura e uma corda puxando a carta
    async emprestimo(K) {
      const a = K.A[0]; if (!a) return;
      const V = ms(320), D = V + ms(700), l = K.U * 1.5, pt = curva(K, a, K.U * (K.x < a.x ? -.6 : .6)); mg('abre');
      cena(D, (cx, t) => { const u = eio(t / V), p = pt(u), s = some(t, D, ms(240)), q = lim((t - V - ms(40)) / ms(320)); objeto(cx, arte('pergaminho'), p[0], p[1], l * (.6 + .4 * u), (1 - u) * -1.2, Math.min(1, u * 5) * s); if (q > 0) { cx.save(); tinta(cx); cx.globalAlpha = s; cx.lineCap = 'round'; cx.lineWidth = K.U * .05; cx.strokeStyle = '#1c2a66'; cx.beginPath(); for (let i = 0; i <= 30 * q; i++) { const z = i / 30; cx.lineTo(a.x - l * .3 + z * l * .58, a.y + l * .12 + Math.sin(z * 17) * l * .07 * (1 - z * .5)); } cx.stroke(); cx.restore(); } });
      await espera(V); som('golpeSolta', 'marcar'); await espera(ms(330)); som('golpeSolta', 'virar');
      cena(ms(420), (cx, t, u) => { tinta(cx); const s = some(t, ms(420), ms(140)), k = eo(u * 2.4), ex = mix(K.x, a.x, k), ey = mix(K.y, a.y, k); cx.globalAlpha = s; cx.lineCap = 'round'; for (const [w, c, d] of [[K.U * .16, '#2e1a0a', []], [K.U * .1, '#c79a56', []], [K.U * .1, '#8a5a26', [K.U * .08, K.U * .1]]]) { cx.lineWidth = w; cx.strokeStyle = c; cx.setLineDash(d); cx.beginPath(); cx.moveTo(K.x, K.y); cx.quadraticCurveTo((K.x + ex) / 2, (K.y + ey) / 2 + K.U * .5 * (1 - u), ex, ey); cx.stroke(); } cx.setLineDash([]); });
      tranco(a, (K.x - a.x) * .05, (K.y - a.y) * .05, 420); await espera(ms(240));
    },
    // Desafio no Corredor: duas espadas se cruzam em cima do desafiado
    async desafio(K) {
      const a = K.A[0]; if (!a) return;
      const C = ms(260), D = C + ms(760), l = K.U * 2.5, im = arte('espada'); mg('facas', .4);
      cena(D, (cx, t) => { const u = ei(t / C), s = some(t, D, ms(260)), b = t > C ? lim(1 - (t - C) / ms(240)) : 0; soma(cx); anel(cx, a.x, a.y + a.h * .3, K.U * 1.5 * eo(t / ms(300)), K.U * .1, '#ff9a3a', .6 * s, .4); for (const k of [-1, 1]) { const g = k > 0 ? -.72 : Math.PI + .72, x = a.x - k * mix(K.U * 4, 0, u) + Math.sin(t / 20) * 2 * b; objeto(cx, im, x, a.y + K.U * .1 - (1 - u) * K.U * .4, l, g, Math.min(1, t / ms(70)) * s); } });
      await espera(C); mg('barra', .13); treme(9); gotas(a.x, a.y - K.U * .25, K.U, 'prata', 12, .8); explosao(a.x, a.y - K.U * .25, K.U * .55, 'fogo', 0, { n: .5, np: 0 }); await espera(ms(260));
    },
    // Abraço em Grupo: um coração sai de cada um e todos se juntam no mais forte
    async abraco(K) {
      const A = cartas(K.P.monstros).filter(b => !b.c.moita), a = A.slice().sort((x, y) => y.c.atk - x.c.atk)[0]; if (!a) return; mg('brilho');
      const f = campo(K.P); veu({ ...fila(K.P, 'monstros'), W: f.W * 1.1, H: K.U * 3 }, '#a8406b', ms(1200), .34);
      await Promise.all(A.map((b, i) => b === a ? espera(ms(420)) : espera(i * ms(50)).then(() => rio(b, a, PAL.luz, { D: 380, w: K.U, peca: 'coracao', n: 10, arco: .3, vira: i % 2 ? 1 : -1 })))); explosao(a.x, a.y, K.U, 'luz', 0, { peca: 'coracao', np: 1.6 }); await espera(ms(80));
    },
    // Bênção da Guilda: um brinde em cima de cada Personagem seu
    async bencao(K) {
      const A = cartas(K.P.monstros).filter(b => !b.c.moita), im = arte('caneca'), D = ms(1050); if (!A.length) return; mg('brilho');
      A.forEach((a, i) => { const k = i % 2 ? 1 : -1; cena(D + i * ms(60), (cx, t0) => { const t = t0 - i * ms(60); if (t < 0) return; const u = eo(t / ms(260)), s = some(t, D, ms(260)), g = Math.sin(lim((t - ms(260)) / ms(200)) * Math.PI) * .4 * k; soma(cx); luz(cx, a.x, a.y, a.w * 1.1 * u, OURO, .45 * s); objeto(cx, im, a.x, a.y + a.w * .3 - u * a.w * .8, a.w * .95 * (.5 + .5 * u), g, Math.min(1, u * 2) * s); }); setTimeout(() => { som('golpeSolta', 'marcar'); gotas(a.x, a.y - a.w * .7, a.w * .8, 'gota', 7, .7); }, ms(330) + i * ms(60)); });
      await espera(ms(420) + (A.length - 1) * ms(60));
    },
    // Ninguém Mexe com a Minha Família: uma redoma dourada fecha sobre o seu campo
    async familia(K) {
      const f = fila(K.P, 'monstros'); if (!f) return;
      const D = ms(1500), rx = f.W * .56, ry = K.U * 1.5; som('golpeCarga', 'divino', false); mg('barra', 0);
      cena(D, (cx, t) => { const u = eo(t / ms(380)), s = some(t, D, ms(460)), y = f.y; cx.save(); soma(cx); cx.translate(f.x, y); cx.scale(rx, ry * u + .001); const g = cx.createRadialGradient(0, 0, .2, 0, 0, 1); g.addColorStop(0, 'rgba(255,214,120,.04)'); g.addColorStop(.72, `rgba(255,200,90,${.2 * s})`); g.addColorStop(.93, `rgba(255,226,150,${.62 * s})`); g.addColorStop(1, 'rgba(255,226,150,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 1, 0, TAU); cx.fill(); cx.restore(); for (let i = 0; i < 5; i++) { const q = eo((t - ms(120) - i * ms(45)) / ms(240)), x = f.x + (i / 4 - .5) * rx * 1.5, h = Math.sqrt(Math.max(0, 1 - Math.pow((x - f.x) / rx, 2))) * ry; if (q > 0) objeto(cx, arte('escudo'), x, y + K.s * h * .92, K.U * .62 * q, 0, q * s); } });
      await espera(ms(480));
    },
    // A Troca de Plantão: as duas setas rodam e ATQ vira DEF
    async troca(K) {
      const a = K.A[0]; if (!a) return;
      const D = ms(820), r = K.U * 1.05; mg('troca');
      cena(D, (cx, t, u) => { const e = eio(lim(t / ms(620))), s = some(t, D, ms(220)) * Math.min(1, t / ms(90)); for (const [k, cor, claro] of [[0, '#e8973a', '#ffd99a'], [1, '#3f7fd0', '#b9dcff']]) { cx.save(); tinta(cx); cx.globalAlpha = s; cx.translate(a.x, a.y); cx.rotate(k * Math.PI + e * Math.PI * 1.5); const arco = l => { cx.beginPath(); cx.arc(0, 0, r, -.2, 1.95); cx.lineWidth = l; cx.stroke(); }; cx.lineCap = 'butt'; cx.strokeStyle = '#24160c'; arco(K.U * .3); cx.strokeStyle = cor; arco(K.U * .2); cx.strokeStyle = claro; cx.globalAlpha = s * .7; arco(K.U * .05); cx.globalAlpha = s; cx.rotate(-.2); cx.beginPath(); cx.moveTo(r - K.U * .32, 2); cx.lineTo(r + K.U * .32, 2); cx.lineTo(r, -K.U * .46); cx.closePath(); cx.lineWidth = K.U * .06; cx.strokeStyle = '#24160c'; cx.lineJoin = 'round'; cx.stroke(); cx.fillStyle = cor; cx.fill(); cx.restore(); } });
      await espera(ms(470));
    },
    // O Mutirão da Guilda: três marteladas na casa vazia, e o irmão de estrela chega
    async mutirao(K) {
      const v = vaga(K.P) || K, im = arte('martelo'), P0 = ms(190), D = P0 * 3 + ms(200), l = K.U * 1.7;
      cena(D, (cx, t) => { const i = Math.min(2, Math.floor(t / P0)), q = lim((t - i * P0) / P0), g = q < .55 ? mix(-1.1, .25, ei(q / .55)) : mix(.25, -1.1, eo((q - .55) / .45)), k = i % 2 ? -1 : 1, s = some(t, D, ms(150)); cx.save(); cx.translate(v.x + k * K.U * .8, v.y + K.U * .25); cx.scale(-k, 1); cx.rotate(g); objeto(cx, im, l * .42, 0, l, 0, s); cx.restore(); });
      for (let i = 0; i < 3; i++) setTimeout(() => { som('baque', 1); treme(4, 150); gotas(v.x, v.y + K.U * .2, K.U, 'pedra', 5, .6, 560); poeira(v.x, v.y + K.U * .4, K.U * 2, '#a48b69', 520); }, i * P0 + P0 * .52);
      await espera(P0 * 2.6); await rio(baralho(K.P), v, PAL.terra, { D: 260, w: K.U });
    },
    // A Lábia da Coroa: a conversa no ouvido, a rosa, e o atacante muda de lado
    async labia(K) {
      const a = K.atacante || K.A[0]; if (!a) return;
      const V = ms(380), D = V + ms(620), pt = curva(K, a, K.U * (K.x < a.x ? -1.2 : 1.2)); som('golpeCarga', 'luz', false);
      cena(D, (cx, t) => { const u = eio(t / V), p = pt(u), s = some(t, D, ms(260)); objeto(cx, arte('rosa'), p[0], p[1], K.U * .85, Math.sin(t / 110) * .25 + (1 - u) * 1.2, Math.min(1, u * 6) * s); });
      rio(K, a, { ...PAL.luz, forte: '#c04fa0' }, { D: 380, w: K.U, peca: 'coracao', n: 12, arco: .26 }); await espera(V);
      veu({ ...a, W: K.U * 3.4, H: K.U * 3 }, '#9a2f78', ms(760), .55); const B = lista(9, i => ({ a: i / 9 * TAU, v: i % 3 })); cena(ms(760), (cx, t, u) => { tinta(cx); for (const b of B) { const an = b.a + u * 4, r = K.U * mix(1.25, .75, u); solta(cx, 'coracao', b.v, a.x + Math.cos(an) * r, a.y + Math.sin(an) * r * .8, K.U * .34, Math.sin(an) * .3, Math.min(1, u * 5, (1 - u) * 4)); } });
      tranco(a, 0, -K.s * -8, 500); await espera(ms(360));
    },
    // O Pedágio do Reino: a cancela desce na cara de quem chegou, e a moeda muda de bolso
    async pedagio(K) {
      const a = K.invocado || K.A[0]; if (!a) return;
      const C = ms(300), D = C + ms(1000), y = a.y + a.h * .12, px = a.x - K.U * 1.35, l = K.U * 3; som('golpeSolta', 'baque');
      cena(D, (cx, t) => { const u = eo(t / ms(160)), q = lim((t - ms(110)) / (C - ms(110))), s = some(t, D, ms(260)), g = -1.25 * (1 - ei(q)) - (t > C ? Math.abs(Math.sin((t - C) / ms(55))) * .06 * lim(1 - (t - C) / ms(260)) : 0); sombra(cx, px, y + K.U * .75, K.U * .6, u * s); cx.save(); cx.translate(px, y - K.U * .12); cx.rotate(g); objeto(cx, arte('braco'), l * .46, 0, l, 0, u * s); cx.restore(); objeto(cx, arte('poste'), px, y + K.U * .1, K.U * .85, 0, u * s); });
      await espera(C); som('ferro', .5); treme(6); await rio(a, K, PAL.divino, { D: 380, w: K.U * .9, peca: 'moeda', n: 14, larg: .32 });
    },
    // A Canção de Ninar: as notas chegam e o Personagem cochila ali mesmo
    async ninar(K) {
      const a = K.invocado || K.A[0]; if (!a) return; const n = 9, V = ms(420), B = lista(n, i => ({ at: i / n * ms(260), alt: ac(-1.1, 1.1) * K.U, v: i % 6, t: K.U * ac(.75, 1.05), f: ac(0, 6) })); som('golpeCarga', 'luz', false);
      cena(V + ms(300), (cx, t) => { tinta(cx); for (const b of B) { const u = (t - b.at) / V; if (u <= 0 || u >= 1) continue; const p = curva(K, a, b.alt)(eio(u)); solta(cx, 'nota', b.v, p[0], p[1] + Math.sin(b.f + u * 9) * K.U * .12, b.t, Math.sin(b.f + u * 7) * .3, Math.min(1, u * 6, (1 - u) * 5)); } });
      await espera(V * .9); veu({ ...a, W: K.U * 3, H: K.U * 2.8 }, '#3a3f8f', ms(1100), .6); zzz(a, 0); await espera(ms(260));
    },
    // Banho de Emergência: a tina despenca, espuma para todo lado
    async banho(K) {
      const a = K.A[0]; if (!a) return;
      const C = ms(280), D = C + ms(820), l = K.U * 2.3; som('investida');
      cena(D, (cx, t) => { const u = ei(t / C), s = some(t, D, ms(260)), q = lim(1 - (t - C) / ms(240)); sombra(cx, a.x, a.y + K.U * .75, l * .62 * u, s); objeto(cx, arte('tina'), a.x, mix(a.y - K.U * 5, a.y, u), l, t > C ? Math.sin((t - C) / ms(34)) * .05 * q : (1 - u) * .3, Math.min(1, u * 6) * s); });
      await espera(C); som('agua'); som('baque', 2); treme(10); gotas(a.x, a.y - K.U * .4, K.U, 'bolha', 22, 1); gotas(a.x, a.y - K.U * .4, K.U, 'baba', 12, 1.1); vapor(a.x, a.y - K.U * .2, K.U * 1.7, '#e6f4fb', ms(1000), { n: 16, a: .7, sobe: .9, abre: 1.6 }); marcarFim(a.c.uid, 'petalas', 'vento', 1, { peca: 'bolha' }); await espera(ms(220));
    },
    // Grande Amor, Vem Aqui!: o selo se abre na casa vazia e o facho cor-de-rosa traz a pessoa
    async teleporte(K) { const v = vaga(K.P) || K, D = ms(1100); som('magia'); cena(D, (cx, t) => { const u = eo(t / ms(260)), s = some(t, D, ms(300)); soma(cx); selo(cx, v.x, v.y, K.U * 1.5 * u, ROSA, u * s, t / 500, .6); }); rio(K, v, PAL.luz, { D: 300, w: K.U, peca: 'coracao', n: 9 }); await espera(ms(280)); facho(v.x, v.b, K.U * 1.6, PAL.luz, ms(900), { peca: 'coracao' }); await espera(ms(240)); },
    // Espada Longa de Família: gira no ar e entra na mão de quem vai usar
    async equipar(K) {
      const a = K.A[0]; if (!a) return;
      const V = ms(440), D = V + ms(460), pt = curva(K, { x: a.x, y: a.y }, K.U * (K.x <= a.x ? -1.1 : 1.1)), l = K.U * 1.9; som('golpeSolta', 'investida');
      cena(D, (cx, t) => { const u = lim(t / V), e = eio(u), f = t > V ? 1 - ei((t - V) / ms(460)) : 1; soma(cx); luz(cx, a.x, a.y, K.U * 1.2, OURO, .5 * f * lim((u - .8) * 5)); for (let j = 3; j >= 0; j--) { const q = Math.max(0, e - j * .045), p = pt(q), g = mix(-TAU * 2, -Math.PI / 2, eo(q)); objeto(cx, arte('espada'), p[0], p[1], l, g, (j ? .15 : 1) * f * Math.min(1, u * 7)); } });
      await espera(V); mg('barra', .13); treme(4); gotas(a.x, a.y - K.U * .3, K.U, 'prata', 7, .6); forca(a.el, true); await espera(ms(120));
    },
    // Lugar: a paisagem da carta se abre por cima do seu campo, como uma janela
    async lugar(K) {
      const f = campo(K.P), url = T.arteDe(K.c); if (!f || !url) return;
      const d = document.createElement('div'); d.className = 'lugar-abre'; d.innerHTML = `<i style="background-image:url('${url}')"></i><b>${K.c.nome.replace(/[<>&]/g, '')}</b>`;
      const p = K.U * .16; d.style.cssText = `left:${f.l - p}px;top:${f.t - p}px;width:${f.W + p * 2}px;height:${f.H + p * 2}px`; T.camada().append(d);
      const ox = lim((K.x - f.l + p) / (f.W + p * 2)) * 100, oy = lim((K.y - f.t + p) / (f.H + p * 2)) * 100, D = ms(1500); som('magia'); mg('abre');
      acaba(d.animate([{ clipPath: `circle(0% at ${ox}% ${oy}%)`, opacity: 1 }, { clipPath: `circle(125% at ${ox}% ${oy}%)`, opacity: 1, offset: .34, easing: 'linear' }, { clipPath: `circle(125% at ${ox}% ${oy}%)`, opacity: 1, offset: .74, easing: 'ease-in' }, { clipPath: `circle(125% at ${ox}% ${oy}%)`, opacity: 0 }], { duration: D, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' }), D).then(() => d.remove());
      await espera(ms(980));
    },
    /* ----- por tipo de efeito (carta sem cena própria) ----- */
    async acerta(K) { const a = K.A[0]; if (a) await tiro(K, a, { nivel: 1 }); },
    async sopra(K) { const a = K.A[0]; if (a) { mg('some'); await tiro(K, a, { E: 'vento' }); } },
    async levanta(K) { const v = K.A[0] || vaga(K.P); await rio(K, v, PAL.divino, { D: 340, w: K.U }); },
  };
  // o balanço do sino com as ondas do som abrindo dos dois lados
  function badala(x, y, l, D, passo, cor) {
    const h = l * 262 / 240;
    cena(D, (cx, t) => { const u = eo(t / ms(170)), s = some(t, D, ms(280)), g = Math.sin(t / passo) * .42 * Math.max(.25, 1 - t / D) * u; for (let i = 0; i < 4; i++) { const q = (t - i * passo * 3.14) / ms(620); if (q <= 0 || q >= 1) continue; soma(cx); for (const k of [-1, 1]) { cx.save(); cx.translate(x, y + h * .2); cx.scale(k, 1); cx.beginPath(); cx.arc(0, 0, l * (.5 + .95 * eo(q)), -.62, .62); cx.lineCap = 'round'; for (const [w, a] of [[.2, .12], [.1, .22], [.045, .4]]) { cx.lineWidth = l * w * (1 - q * .5); cx.strokeStyle = rgba(cor, a * (1 - q) * s); cx.stroke(); } cx.restore(); } } cx.save(); tinta(cx); cx.translate(x, y - h * .46); cx.rotate(g); objeto(cx, arte('sino'), 0, h * .46, l * (.5 + .5 * u), 0, u * s); cx.restore(); });
  }
  function zzz(b, atraso) { const w = b.w; setTimeout(() => cena(ms(1500), (cx, t, u) => { for (let i = 0; i < 3; i++) { const q = (u - i * .2) / .58; if (q <= 0 || q >= 1) continue; letra(cx, 'Z', b.x + w * (.18 + .26 * i) + Math.sin(q * 5 + i) * w * .08, b.y - w * (.25 + .85 * q + i * .1), w * (.3 + i * .09), -.16 + Math.sin(q * 4) * .1, '#e8ecff', '#2c3170', Math.min(1, q * 5, (1 - q) * 3), 'Anton,Impact,sans-serif'); } }), atraso); }
  function rolo(K, D = ms(980)) { const x = K.x, y = K.y + K.s * K.U * .95, l = K.U * 2.2, S0 = ms(260); mg('abre'); cena(D, (cx, t) => { const u = eo(t / S0), s = some(t, D, ms(260)), im = arte('pergaminho'); if (!im) return; const h = l * im.naturalHeight / im.naturalWidth; sombra(cx, x, y + h * .5, l * .55, u * s); soma(cx); luz(cx, x, y, l * .75, OURO, .4 * u * s); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 3) * s; cx.translate(x, y); cx.scale(1, .16 + .84 * u); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); }); return espera(S0 + ms(80)); }
  // o atacante bate na barreira que acabou de subir e volta
  async function barra(K, M, D, bater) {
    await espera(D); const a = K.atacante, E = K.Ea;
    const bate = () => { mg('barra', .13); som('golpeBate', E, false); treme(8); explosao(M.x, M.y, K.U * .85, E, 0, { n: .8, np: .6 }); if (bater) bater(); };
    if (a && a.el) await investe(a, M, bate); else bate();
    await espera(ms(200));
  }

  /* ===== que cena cada carta usa ===== */
  const MAGIA = {
    fantBolaFogo: 'bolaFogo', histRugido: 'rugido', histVassourada: 'vassourada', fantBanho: 'banho', histPortal: 'portal', histFeitico: 'feitico', histEmprestimo: 'emprestimo', histDesafio: 'desafio', histTrocaPlantao: 'troca',
    histMuralha: 'muralha', fantEscudo: 'escudo', fantReforcos: 'reforcos', fantBauFalso: 'bau', histCela: 'cela', histEspelho: 'espelho', histHoraJanta: 'janta', histLabia: 'labia', fantCarruagem: 'carruagem', fantContaDragao: 'conta', histFamilia: 'familia',
    fantEmboscada: 'emboscada', fantEsfinge: 'esfinge', histPedagio: 'pedagio', histCancaoNinar: 'ninar', fantContramagica: 'contramagica', histMulta: 'multa',
    fantSino: 'sino', histToque: 'toque', fantPocao: 'pocao', fantPergaminho: 'pergaminho', fantSenhaWifi: 'wifi', fantMarmita: 'marmita', histRitual: 'ritual', histOracao: 'oracao', histBrecho: 'brecho', histAbraco: 'abraco', histBencao: 'bencao', histMutirao: 'mutirao',
    fantPizza: 'pizza', fantGrandeAmor: 'teleporte', fantEspada: 'equipar',
  };
  const POR_FX = { enfraquecer: 'acerta', destruir: 'acerta', dano: 'acerta', devolver: 'portal', devolverInvocado: 'esfinge', controlar: 'feitico', emprestar: 'emprestimo', desafio: 'desafio', trocarAD: 'troca', buff: 'levanta', buffTodos: 'bencao', buffAttr: 'bencao', curar: 'pocao', comprar: 'pergaminho', buscar: 'wifi',
    invocarDoBaralho: 'sino', chamarNome: 'teleporte', chamarIguais: 'mutirao', reviver: 'oracao', resgatar: 'marmita', roubarCemiterio: 'brecho', anularAtaque: 'escudo', encerrarBatalha: 'janta', refletir: 'espelho', destruirAtacante: 'cela', roubarAtacante: 'labia', enfraquecerAtacante: 'conta',
    destruirInvocado: 'emboscada', adormecer: 'ninar', pedagio: 'pedagio', anularAtivacao: 'contramagica', destruirTodosAdv: 'rugido', destruirFundoAdv: 'vassourada', semBatalha: 'toque', semSacrificio: 'ritual', blindar: 'familia', abraco: 'abraco', equipar: 'equipar', lugar: 'lugar' };

  /* ===== monta tudo o que a cena precisa saber ===== */
  function monta(c, P, alvo, ev) {
    const S = T.S(), e0 = ev || {}, Q = T.rival(P, alvo, e0.alvo, e0.atacante, e0.carta, e0.elo && e0.elo.carta, e0.de, e0.alvoJogador), na = caixa(T.el(c)), morto = !na && S.jogadores.find(x => x.cemiterio && x.cemiterio.includes(c)), org = na || (morto && gel(morto)) || (alvo && alvo.uid && caixa(T.el(alvo))) || fila(P, 'fundo'); if (!org || !Q) return null;
    const f0 = fila(P, 'fundo'), slot = f0 && f0.el.querySelector('.slot'), U = Math.max(46, Math.min(na ? org.w : 999, slot ? slot.getBoundingClientRect().height * .72 : org.w)), mm = meu(P), s = mm ? -1 : 1; ev = ev || {};
    const cx_ = x => { if (!x) return null; const b = x.uid ? caixa(T.el(x)) : painel(x); return b && { ...b, c: x.uid ? x : null }; };
    const Qs = S.jogadores.length === 2 ? [Q] : S.jogadores.filter(x => x !== P && !x.fora), K = { c, id: c.id, P, Q, Qs, QM: Qs.flatMap(x => x.monstros), QF: Qs.flatMap(x => x.fundo), meu: mm, s, U, x: org.x, y: org.y, w: org.w, el: T.el(c), org, E: golpeDe(c.fonte || c).e, ev, atacante: cx_(ev.atacante), defensor: ev.alvo && ev.alvo.uid ? cx_(ev.alvo) : null, invocado: ev.tipo === 'invocacao' || (ev.carta && !ev.elo) ? cx_(ev.carta) : null, ativada: ev.elo ? cx_(ev.elo.carta) : null };
    K.Ea = ev.atacante ? golpeDe(ev.atacante).e : 'terra';
    K.A = [alvo && cx_(alvo), K.atacante, K.invocado, K.ativada].filter(Boolean);
    // onde uma barreira fica: na frente de quem seria atingido (ou da fileira, no ataque direto)
    const fm = fila(P, 'monstros'), d = K.defensor || (fm && { x: K.atacante ? mix(fm.x, K.atacante.x, .5) : fm.x, y: fm.y }); K.M = d ? { x: d.x, y: d.y + s * U * 1.12 } : { x: VW() / 2, y: VH() / 2 };
    return K;
  }
  // Truque ou Indireta resolvendo: devolve true se teve cena
  async function magia(e) {
    const c = e.carta, n = MAGIA[c.id] || (c.sub === 'lugar' ? 'lugar' : c.sub === 'equip' ? 'equipar' : POR_FX[c.fx]), K = CENA[n] && monta(c, e.jogador, e.alvo, e.evento); if (!K) return false;
    K.E = { indireta: 'trevas' }[c.tipo] || (/fogo/i.test(c.nome) ? 'fogo' : 'arcano');
    try { await CENA[n](K); } catch (er) { console.warn('magia', c.id, er); }
    return true;
  }

  /* ===== efeito de Personagem: curto, com o objeto e o elemento dele ===== */
  const JEITO_HAB = { // fim: como a carta destruída por ele some
    fantCarlosMago: { peca: 'papel' }, fantPaulo: { peca: 'papel' }, fantCarlosArqui: { obj: 'livro', tam: 1.1, nivel: 1 }, fantAmora: { obj: 'gata', tam: 1.5 }, fantGataMae: { obj: 'gatamae', tam: 1.6, nivel: 1 }, fantVenancio: { obj: 'cristal', tam: .8, n: 3, aponta: 1 },
    histCarlosProibido: { obj: 'grimorio', tam: 1.3, nivel: 1, voltas: 1 }, histVirnaCoroa: { obj: 'coroa', tam: 1.1, voltas: 1, nivel: 1 }, histMilenaArqueira: { obj: 'flecha', tam: 1.3, n: 4, aponta: 1 }, histVenancioCobrador: { peca: 'papel', n: 3 }, histGuardaCoroa: { obj: 'espada', tam: 1.3, voltas: 1 },
    fantZeneDragao: { peca: 'moeda', E: 'fogo', nivel: 1, n: 3 }, fantRosely: { peca: 'moeda', n: 2 }, fantBibia: { txt: '?' }, fantLucymar: { obj: 'sino', tam: .9 }, fantRejane: { peca: 'coracao', n: 3 }, fantPedroSono: { obj: 'travesseiro', tam: 1.1, voltas: 2 }, fantMilenaLhama: { obj: 'lhamabranca', tam: 1.4 },
    sincMalExercito: { obj: 'espada', tam: 1.5, n: 3, aponta: 1, nivel: 1 }, sincMalConselho: { E: 'trevas', n: 3 }, sincMalMadrugada: { E: 'trevas', peca: 'caco' }, sincMalFofoca: { txt: '!?' }, fantVirnaCleriga: { peca: 'petala', n: 2 },
  };
  const leva = (P, peca, w) => ({ D: 330, w, peca, n: 8 });
  const HAB = {
    curar: async K => { const B = painel(K.P); gotas(K.x, K.y, K.w, 'coracao', 5, .5); await rio(K, B, PAL.luz, { D: 360, w: K.U, peca: 'coracao', n: 9 }); }, cem: async K => { tiro(K, painel(K.Q), { peca: 'moeda' }); await espera(ms(330)); },
    comprar: async K => rio(K, baralho(K.P), PAL[K.E], leva(K.P, 'papel', K.U * .8)), buscar: async K => rio(K, baralho(K.P), PAL[K.E], leva(K.P, 'folha', K.U * .8)), invocarDoBaralho: async K => rio(baralho(K.P), vaga(K.P), PAL[K.E], leva(K.P, null, K.U)), chamarPar: async K => { if (vaga(K.P)) { await rio(K, vaga(K.P), PAL[K.E], leva(K.P, null, K.U)); } },
    enfraquecer: async K => tiro(K, K.A[0], K.J), destruir: async K => { const a = K.A[0]; if (!a) return; if (a.c && (K.id === 'fantGataMae' || K.J.fim)) marcarFim(a.c.uid, K.J.fim || 'unhas', 'vento', K.meu ? 1 : -1); else if (a.c) marcarFim(a.c.uid, K.id === 'sincMalExercito' ? 'corta' : 'some', K.E, K.meu ? 1 : -1); await tiro(K, a, K.J); },
    enfraquecerAtacante: async K => tiro(K, K.atacante || K.A[0], K.J), enfraquecerTodos: async K => { const A = cartas(K.QM).filter(b => !b.c.moita); A.forEach((a, i) => setTimeout(() => tiro(K, a, K.J), i * ms(80))); await espera(ms(340) + A.length * ms(60)); },
    dano: async K => tiro(K, painel(K.Q), K.J), danoTodos: async K => { await Promise.all(K.Qs.map((x, i) => espera(i * ms(90)).then(() => tiro(K, painel(x), K.J)))); }, flechas: async K => tiro(K, painel(K.Q), { ...K.J, n: Math.max(2, K.P.monstros.filter(Boolean).length) }), cobranca: async K => tiro(K, painel(K.Q), K.J),
    reviver: K => CENA.oracao(K), adormecer: K => CENA.ninar(K), buff: async K => rio(K, K.A[0], PAL.divino, { D: 300, w: K.U, peca: K.J.peca }), turbo: async K => { mostra('martelo', ms(700), t => ({ x: K.x, y: K.y - K.U * (.3 + .7 * eo(t / ms(260))), l: K.U * 1.5, g: -Math.PI / 2 + Math.sin(t / 90) * .12, a: Math.min(1, t / ms(90)) })); await espera(ms(330)); },
    // Plácido: um acorde no talo e o ataque para
    anularAtaque: async K => { const a = K.atacante; if (!a) return; som('golpeCarga', 'fogo', false); mostra(K.J.toca || 'alaude', ms(900), t => ({ x: K.x, y: K.y - K.U * .5, l: K.U * 1.5, g: Math.sin(t / 40) * .06, a: Math.min(1, t / ms(100)) })); await espera(ms(200)); const ang = Math.atan2(a.y - K.y, a.x - K.x), d = Math.hypot(a.x - K.x, a.y - K.y), N = lista(12, i => ({ at: i * ms(22), c: ac(-.8, .8) * K.U, v: i % 6 })); cena(ms(640), (cx, t) => { soma(cx); for (let i = 0; i < 4; i++) { const u = (t - i * ms(75)) / ms(330); if (u <= 0 || u >= 1) continue; const r = d * u; cx.save(); cx.translate(K.x, K.y); cx.rotate(ang); cx.beginPath(); cx.arc(0, 0, Math.max(4, r), -.3, .3); cx.lineCap = 'round'; for (const [w, q] of [[.42, .16], [.2, .3], [.09, .5]]) { cx.lineWidth = K.U * w; cx.strokeStyle = rgba('#ffb85a', q * Math.min(1, u * 5, (1 - u) * 3)); cx.stroke(); } cx.restore(); } tinta(cx); for (const n of N) { const u = (t - n.at) / ms(360); if (u <= 0 || u >= 1) continue; const p = curva(K, a, n.c)(u); solta(cx, 'nota', n.v, p[0], p[1], K.U * .45, Math.sin(u * 8) * .3, Math.min(1, u * 6, (1 - u) * 5)); } }); await espera(ms(340)); mg('barra', .13); treme(6); tranco(a, (a.x - K.x) / d * 16, (a.y - K.y) / d * 16, 460); await espera(ms(120)); },
    voltarMao: async K => { const g = gel(K.P); mg('sai'); await rio(g, mao(K.P), PAL.vento, { D: 340, w: K.U, peca: 'folha', n: 8 }); },
  };
  async function hab(c, h, P, alvo, ev) {
    const f = HAB[h.fx], K = f && monta(c, P, alvo, ev); if (!K) return false;
    K.J = JEITO_HAB[c.id] || {}; K.h = h; if (K.J.E) K.E = K.J.E;
    if (c.sub === 'lugar') { if (h.fx === 'curar') rio(K, painel(P), PAL.fogo, { D: 420, w: K.U * .7 }); else if (h.fx === 'comprar') rio(K, baralho(P), PAL.divino, { D: 420, w: K.U * .7 }); else if (f.lugar) f.lugar(K); return true; } // Lugar: todo turno, sem segurar o jogo
    try { if (K.J.txt && K.A[0] == null && /dano/.test(h.fx)) await pergunta(K, painel(K.Q)); else if (K.J.txt && K.A[0]) await pergunta(K, K.A[0]); else await f(K); } catch (er) { console.warn('efeito', c.id, er); }
    return true;
  }
  async function pergunta(K, a) { if (!a) return; const V = ms(340), pt = curva(K, a, K.U * (K.x < a.x ? -1 : 1)); som('golpeSolta', 'voo'); cena(V, (cx, t, u) => { for (let j = 2; j >= 0; j--) { const p = pt(eio(Math.max(0, u - j * .06))); letra(cx, K.J.txt, p[0], p[1], K.U * .9, Math.sin(u * 9) * .2, '#ffe08a', '#5b3a0a', j ? .18 : 1); } }); await espera(V); som('golpeBate', K.E, false); treme(3, 180); explosao(a.x, a.y, K.U * .8, K.E, 0, { k: .8, n: .6, np: .6 }); }

  /* ===== o d20 de bronze: rola pelo meio da mesa e para no número que saiu ===== */
  async function d20(r, P) {
    const S = T.S(), Q = T.rival(P), f = fila(P, 'fundo'); if (!f || !Q) return;
    const U = (f.el.querySelector('.slot') || f.el).getBoundingClientRect().height * .72, c = centro({ P, Q }), s = meu(P) ? 1 : -1, V = ms(760), D = V + ms(900), l = U * 1.9, X0 = c.x - U * 6, Y0 = c.y + s * U * 1.6, pulo = u => Math.abs(Math.cos(Math.PI * 2.5 * Math.pow(u, .75))) * Math.pow(1 - u, 1.4) * U * 1.7;
    let n = 1 + Math.floor(Math.random() * 20), troca = 0; som('dado', 1); [.32, .58, .8].forEach((q, i) => setTimeout(() => som('dado', .9 - i * .2), V * q));
    cena(D, (cx, t) => { const u = lim(t / V), e = 1 - Math.pow(1 - u, 2.2), x = mix(X0, c.x, e), y = mix(Y0, c.y, e), g = (1 - e) * -TAU * 2.4, a = Math.min(1, u * 9) * some(t, D, ms(240)); if (u < 1 && t - troca > 70 + 130 * u) { troca = t; n = 1 + Math.floor(Math.random() * 20); } if (u >= 1) n = r; const z = pulo(u); sombra(cx, x, y + l * .48, l * .5 * (1 - z / (U * 4)), a); if (u >= 1 && r >= 10) { soma(cx); luz(cx, x, y, l * .9, r === 20 ? '#fff0b0' : OURO, .5 * a); } objeto(cx, arte('d20'), x, y - z, l, g, a); letra(cx, String(n), x, y - z + l * .07, l * (n > 9 ? .24 : .28), g, r === 20 && u >= 1 ? '#fff6cf' : '#3a2008', r === 20 && u >= 1 ? '#8a4a08' : '#f2d69a', a, 'Anton,Impact,sans-serif'); });
    await espera(V); som('dadoFim', 1); if (r === 20) { explosao(c.x, c.y, U * 1.2, 'divino', 1, { peca: 'moeda' }); treme(6); } else if (r === 1) vapor(c.x, c.y, U * 1.4, '#3a332c', ms(800), { a: .6 }); await espera(ms(430));
  }

  return { magia, hab, forca, d20, CENA, HAB, MAGIA, POR_FX, monta, rio, facho, vapor, poeira, gotas, treme, veu, letra, mostra, caixa, campo, fila, painel, vaga, mao, baralho, gel, tranco, sombra, redemoinho, copia, investe, acaba, tiro, curva, some, barra, cartas, centro, corpo, zzz, JEITO_HAB };
};
