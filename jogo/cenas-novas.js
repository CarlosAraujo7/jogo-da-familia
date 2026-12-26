/* Cenas das cartas novas do Modo História (só no computador, 1x1) · v166
   O Carlos pediu mais cartas e efeitos variados. Aqui cada carta nova ganha a cena da piada dela: o barril rola até o colo
   do outro, o pombo entrega a caixa, o porquinho leva a martelada, as velas se apagam, a conta é rasgada no meio.
   Também ficam aqui o golpe de cada pessoa nova, os efeitos delas e o que a mesa mostra no meio de uma jogada (a moeda, o
   dado do Mestre, a bomba que estoura, a taxa da catraca, a capa que vai no lugar).
   As ferramentas são as de golpes-historia.js (GH) e magias-historia.js (MH); os objetos, de golpes/. Uma promessa resolve
   no instante da batida, e o resto termina por cima. Sem riscos de luz e sem piscar. Carregar depois de espaco-historia.js. */
window.CenasNovas = function (T) {
  'use strict';
  const { GH, MH, rgba, VW, VH } = T;
  const { TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, cena, nuvem, solta, anel, marca, objeto, arte, explosao, labaredas, marcarFim, PAL, TEC, GOLPES, ROSTO, JEITO, ponto, coice } = GH;
  const { CENA, HAB, MAGIA, POR_FX, JEITO_HAB, rio, facho, vapor, poeira, gotas, treme, veu, letra, mostra, caixa, fila, campo, painel, vaga, mao, baralho, gel, tranco, sombra, copia, investe, acaba, tiro, curva, some, cartas, centro, corpo, zzz } = MH;
  const som = (n, ...a) => { const f = T.som()[n]; if (f) try { f(...a); } catch (er) { console.warn('som', n, er); } }, mg = (n, desde = 0) => som('mg', n, desde);
  const FONTE = 'Anton,Impact,sans-serif', OURO = '#ffcf5e', TINTA = '#24160c';
  const naNave = () => document.body.dataset.mundoH === 'espaco';
  const outro = P => T.rival(P), dono = c => T.S().jogadores.find(p => p.id === c.dono);
  const atkDe = m => window.Motor && Motor.atk ? Motor.atk(m) : m.atk;
  const forteDe = P => { const m = [...P.monstros].filter(c => c && !c.moita).sort((a, b) => atkDe(b) - atkDe(a))[0]; return m && cartas([m])[0]; };
  const vagas = (P, n) => { const f = fila(P, 'monstros'); if (!f) return []; const L = f.el.querySelectorAll('.slot'); return P.monstros.map((m, i) => m ? null : L[i]).filter(Boolean).slice(0, n).map(caixa).filter(Boolean); };
  const unidade = P => { const f = fila(P, 'fundo'), s = f && f.el.querySelector('.slot'); return s ? s.getBoundingClientRect().height * .72 : 70; };
  const alt = (nome, l) => { const i = arte(nome); return i ? l * i.naturalHeight / i.naturalWidth : l; };
  const depois = (t, f) => setTimeout(f, ms(t));

  /* ================= pincéis ================= */
  // texto que cabe na largura pedida
  function escreve(cx, s, x, y, larg, tam, cor, a = 1, borda) {
    if (!(a > .004)) return;
    cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.font = `900 ${tam}px ${FONTE}`; const k = Math.min(1, larg / (cx.measureText(s).width || 1));
    cx.translate(x, y); cx.scale(k, k); cx.textAlign = 'center'; cx.textBaseline = 'middle';
    if (borda) { cx.lineJoin = 'round'; cx.lineWidth = tam * .18; cx.strokeStyle = borda; cx.strokeText(s, 0, 0); }
    cx.fillStyle = cor; cx.fillText(s, 0, 0); cx.restore();
  }
  // balão de fala com texto (esp < 0: o rabinho do outro lado)
  function balao(cx, x, y, l, s, a = 1, giro = 0, esp = 1) {
    if (!(a > .004)) return;
    cx.save(); cx.translate(x, y); cx.rotate(giro); cx.save(); if (esp < 0) cx.scale(-1, 1); objeto(cx, arte('balaofala'), 0, 0, l, 0, a); cx.restore();
    escreve(cx, s, 0, -l * .1, l * .76, l * .27, '#33200f', a); cx.restore();
  }
  // balão que aparece, fica e sai
  const fala = (x, y, l, s, D = 900, esp = 1, giro = 0) => cena(ms(D), (cx, t) => { const u = eo(t / ms(150)); balao(cx, x, y + (1 - u) * l * .16, l * (.6 + .4 * u), s, Math.min(1, t / ms(80)) * some(t, ms(D), ms(180)), giro, esp); });
  // carimbo de borracha: q (0 a 1) é a descida
  function carimbo(cx, s, x, y, l, q, a, { cor = '#b3201a', giro = -.2, h = .42 } = {}) {
    if (q <= 0 || !(a > .004)) return; const k = mix(2.3, 1, ei(q)), H = l * h;
    cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, q * a); cx.translate(x, y); cx.rotate(giro); cx.scale(k, k); cx.lineJoin = 'round';
    cx.fillStyle = 'rgba(255,241,214,.82)'; cx.fillRect(-l / 2, -H / 2, l, H); cx.strokeStyle = cor; cx.lineWidth = l * .04; cx.strokeRect(-l / 2, -H / 2, l, H); cx.lineWidth = l * .014; cx.strokeRect(-l * .455, -H / 2 + l * .045, l * .91, H - l * .09);
    escreve(cx, s, 0, l * .012, l * .84, H * .66, cor, q * a); cx.restore();
  }
  // um objeto despenca, assenta e treme um instante; a promessa resolve na batida
  function cai(nome, x, y, l, { C = 230, fica = 760, alto = 4, giro = .3, peso = 1, cor = '#a48b69', toca, sai = 240, por, antes } = {}) {
    const C0 = ms(C), D = C0 + ms(fica), h = alt(nome, l);
    cena(D, (cx, t) => {
      const u = ei(t / C0), s = some(t, D, ms(sai)), g = t > C0 ? Math.sin((t - C0) / ms(36)) * .045 * lim(1 - (t - C0) / ms(260)) : (1 - u) * giro;
      sombra(cx, x, y + h * .48, l * .56 * u, s); if (antes) antes(cx, t - C0, s); objeto(cx, arte(nome), x, mix(y - l * alto * .5 - h, y, u), l, g, Math.min(1, t / ms(70)) * s); if (por && t > C0) por(cx, t - C0, s);
    });
    return espera(C0).then(() => { if (toca) toca(); else som('baque', peso); treme(2 + peso * 3, 220); poeira(x, y + h * .46, l * 1.25, cor, 560); });
  }
  // o objeto se parte em fatias da própria pintura, que voam e caem
  function parte(nome, x, y, l, { n = 6, forca = 1, D = 780, giro = 0 } = {}) {
    const im = arte(nome); if (!im) return espera(0);
    const h = alt(nome, l), R = Math.hypot(l, h), a0 = ac(0, 1), F = lista(n, i => { const a = (i + a0) / n * TAU, b = (i + 1 + a0) / n * TAU, m = (a + b) / 2, v = l * ac(.7, 1.3) * forca; return { a, b, m, vx: Math.cos(m) * v, vy: Math.sin(m) * v * .7 - l * .7 * forca, g: ac(-2.4, 2.4) }; });
    return cena(ms(D), (cx, t, u) => { tinta(cx); for (const f of F) { cx.save(); cx.globalAlpha = u > .65 ? (1 - u) / .35 : 1; cx.translate(x + f.vx * u, y + f.vy * u + l * 1.9 * forca * u * u); cx.rotate(giro + f.g * u); cx.beginPath(); cx.moveTo(0, 0); for (const [k, q] of [[f.a, 1], [f.m, 1.3], [f.b, 1]]) cx.lineTo(Math.cos(k) * R * q, Math.sin(k) * R * q); cx.closePath(); cx.clip(); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); } });
  }
  // pilha de moedas em pé
  function pilha(cx, x, y, r, n, a = 1, bal = 0) {
    if (n < 1 || !(a > .004)) return; const e = r * .3; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineJoin = 'round'; cx.lineWidth = Math.max(1.4, r * .09); cx.strokeStyle = '#5a3706';
    for (let i = 0; i < n; i++) {
      const X = x + Math.sin(i * 2.1) * r * .09 + bal * i * r * .05, Y = y - i * e;
      cx.beginPath(); cx.moveTo(X + r, Y - e); cx.lineTo(X + r, Y); cx.ellipse(X, Y, r, r * .4, 0, 0, Math.PI); cx.lineTo(X - r, Y - e); cx.closePath(); cx.fillStyle = i % 2 ? '#d9962a' : '#c98420'; cx.fill(); cx.stroke();
      cx.beginPath(); cx.ellipse(X, Y - e, r, r * .4, 0, 0, TAU); cx.fillStyle = '#ffd873'; cx.fill(); cx.stroke();
    }
    cx.restore();
  }
  // a bola de cristal da Josineide
  function bolaCristal(cx, x, y, r, t, a) {
    if (!(a > .004) || r < 2) return;
    cx.save(); soma(cx); luz(cx, x, y, r * 1.9, '#9d7bff', .5 * a); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineJoin = 'round'; cx.strokeStyle = TINTA; cx.lineWidth = r * .07;
    const b = cx.createLinearGradient(0, y + r * .7, 0, y + r * 1.25); b.addColorStop(0, '#e2ad4a'); b.addColorStop(1, '#6d430f'); cx.fillStyle = b; cx.beginPath(); cx.moveTo(x - r * .64, y + r * 1.24); cx.lineTo(x - r * .44, y + r * .74); cx.lineTo(x + r * .44, y + r * .74); cx.lineTo(x + r * .64, y + r * 1.24); cx.closePath(); cx.fill(); cx.stroke();
    const g = cx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#f6f0ff'); g.addColorStop(.4, '#a98af0'); g.addColorStop(.8, '#4b2ea3'); g.addColorStop(1, '#2a1766'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill();
    cx.save(); cx.clip(); for (let i = 0; i < 4; i++) { const k = t / 420 + i * TAU / 4; nuvem(cx, x + Math.cos(k) * r * .42, y + Math.sin(k) * r * .42, r * .62, i % 2 ? '#e7dcff' : '#7f5fe0', .5 * a, k, i); } cx.restore();
    cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.stroke(); cx.globalAlpha = .75 * a; cx.fillStyle = '#ffffff'; cx.beginPath(); cx.ellipse(x - r * .4, y - r * .48, r * .24, r * .13, -.6, 0, TAU); cx.fill(); cx.restore();
  }
  // pegada de bota e X de tesouro (tinta, com contorno)
  function pegada(cx, x, y, l, g, a) { if (!(a > .004)) return; cx.save(); tinta(cx); cx.globalAlpha = a; cx.translate(x, y); cx.rotate(g); for (const [e, c] of [[l * .15, '#2e1a0c'], [0, '#ecd3a0']]) { cx.fillStyle = c; cx.beginPath(); cx.ellipse(l * .3, 0, l * .5 + e * .7, l * .34 + e * .7, 0, 0, TAU); cx.fill(); cx.beginPath(); cx.roundRect(-l * .86 - e * .7, -l * .27 - e * .7, l * .46 + e * 1.4, l * .54 + e * 1.4, l * .16); cx.fill(); } cx.restore(); }
  function xis(cx, x, y, r, a, cor = '#d2382a') { if (!(a > .004)) return; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineCap = 'round'; for (const [w, c] of [[.56, '#3a0d08'], [.32, cor]]) { cx.lineWidth = r * w; cx.strokeStyle = c; cx.beginPath(); cx.moveTo(x - r, y - r); cx.lineTo(x + r, y + r); cx.moveTo(x + r, y - r); cx.lineTo(x - r, y + r); cx.stroke(); } cx.restore(); }
  // seta pintada ao longo de um caminho: pt(u) = [x, y], de 0 até u1
  function setaCaminho(cx, pt, u1, w, cor, claro, a) {
    if (u1 < .08 || !(a > .004)) return; const n = 28, E = [], F = [], cab = Math.min(u1 * .45, .15), fim = u1 - cab;
    for (let i = 0; i <= n; i++) { const q = i / n * fim, p = pt(q), z = pt(q + .008), g = Math.atan2(z[1] - p[1], z[0] - p[0]), m = w * (.3 + .7 * i / n) / 2; E.push([p[0] - Math.sin(g) * m, p[1] + Math.cos(g) * m]); F.push([p[0] + Math.sin(g) * m, p[1] - Math.cos(g) * m]); }
    const p = pt(fim), q = pt(u1), g = Math.atan2(q[1] - p[1], q[0] - p[0]), W = w * 1.15;
    cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineJoin = 'round'; cx.beginPath(); E.forEach((e, i) => i ? cx.lineTo(e[0], e[1]) : cx.moveTo(e[0], e[1])); cx.lineTo(p[0] - Math.sin(g) * W, p[1] + Math.cos(g) * W); cx.lineTo(q[0], q[1]); cx.lineTo(p[0] + Math.sin(g) * W, p[1] - Math.cos(g) * W); for (let i = n; i >= 0; i--) cx.lineTo(F[i][0], F[i][1]); cx.closePath();
    cx.lineWidth = w * .34; cx.strokeStyle = TINTA; cx.stroke(); const k = pt(0), G = cx.createLinearGradient(k[0], k[1], q[0], q[1]); G.addColorStop(0, cor); G.addColorStop(1, claro); cx.fillStyle = G; cx.fill(); cx.restore();
  }
  const bezier = (A, B, C, D) => u => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [a * A.x + b * B.x + c * C.x + d * D.x, a * A.y + b * B.y + c * C.y + d * D.y]; };
  // corda trançada entre dois pontos (barriga: quanto ela cai no meio)
  function corda(cx, A, B, w, barriga, a) { if (!(a > .004)) return; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineCap = 'round'; for (const [l, c, d] of [[w * 1.5, '#2e1a0a', []], [w, '#c79a56', []], [w, '#8a5a26', [w * .8, w]]]) { cx.lineWidth = l; cx.strokeStyle = c; cx.setLineDash(d); cx.beginPath(); cx.moveTo(A.x, A.y); cx.quadraticCurveTo((A.x + B.x) / 2, (A.y + B.y) / 2 + barriga, B.x, B.y); cx.stroke(); } cx.setLineDash([]); cx.restore(); }
  // o verso das cartas, pintado uma vez com as cores do mundo
  const VERSOS = new Map();
  function verso() {
    const e = getComputedStyle(T.mesa), a = e.getPropertyValue('--verso1').trim() || '#2b1a14', b = e.getPropertyValue('--verso2').trim() || '#40281c', k = a + b; if (VERSOS.has(k)) return VERSOS.get(k);
    const c = document.createElement('canvas'); c.width = 100; c.height = 144; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 60, 144); g.addColorStop(0, b); g.addColorStop(1, a);
    x.fillStyle = '#17100b'; x.beginPath(); x.roundRect(0, 0, 100, 144, 9); x.fill(); x.fillStyle = '#d6b878'; x.beginPath(); x.roundRect(3, 3, 94, 138, 7); x.fill(); x.fillStyle = g; x.beginPath(); x.roundRect(7, 7, 86, 130, 5); x.fill();
    x.strokeStyle = '#d6b878'; x.lineWidth = 3; x.beginPath(); x.arc(50, 72, 30, 0, TAU); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(50, 72, 23, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(50, 52); x.lineTo(65, 72); x.lineTo(50, 92); x.lineTo(35, 72); x.closePath(); x.stroke(); VERSOS.set(k, c); return c;
  }
  // cartas viradas voando de um lugar a outro, uma atrás da outra
  function voaCartas(A, B, n, { V = 420, passo = 90, arco = .8, w = 62 } = {}) {
    if (!A || !B || n < 1) return espera(0); const D = ms(V), p0 = ms(passo), im = verso(), Z = D + p0 * (n - 1);
    cena(Z, (cx, t) => { for (let i = 0; i < n; i++) { const u = (t - i * p0) / D; if (u <= 0 || u >= 1) continue; const e = eio(u), h = Math.sin(Math.PI * u), p = curva(A, B, (i % 2 ? -1 : 1) * arco * w * (1 + i * .25))(e), v = Math.abs(Math.cos(u * TAU)), k = 1 + .25 * h; sombra(cx, p[0], p[1] + w * .6, w * .5, .5 * h); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 8, (1 - u) * 8); cx.translate(p[0], p[1] - h * w * .45); cx.rotate((i % 2 ? -1 : 1) * h * .35); cx.scale(k * Math.max(.12, v), k); cx.drawImage(im, -w * .35, -w * .5, w * .7, w); cx.restore(); } });
    return espera(Z);
  }
  // manda a carta b para outro lugar por um caminho; o motor já a mudou de lugar quando ela some
  // (fica: a carta continua na mesa, só muda de casa; a cópia espera a de verdade aparecer antes de sair)
  function vai(b, kf, D, easing, fica) {
    const k = copia(b, true); if (!fica) marcarFim(b.c.uid, 'nada');
    const fim = acaba(k.g.animate(kf(k), { duration: D, easing, fill: 'forwards' }), D).then(() => { if (!fica) k.g.remove(); setTimeout(() => { T.voando.delete(b.c.uid); if (fica) setTimeout(() => k.g.remove(), 70); }, 60); }); return { g: k, fim };
  }
  // a imagem de uma carta (meio transparente) viaja até M, virando para o novo dono; a de verdade fica onde está
  function fantasma(b, M, { D = 520, a = .88, filtro = 'none', sai = 220, gira = true, alto = .5, tam } = {}) {
    if (!b || !M) return espera(0); const el = b.el, r = el.getBoundingClientRect(), w = el.offsetWidth || r.width, h = el.offsetHeight || r.height, g = el.cloneNode(true), V = ms(D), Z = V + ms(sai);
    g.removeAttribute('data-uid'); g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo', 'mira', 'mirado'); g.classList.add('voo-hist'); if (el.dataset.dono !== String(T.eu())) g.classList.add('voo-op'); g.querySelectorAll('.marcas-h').forEach(x => x.remove());
    const s = r.width / w, dx = M.x - (r.left + r.width / 2), dy = M.y - (r.top + r.height / 2), z = s * (tam || 1), G = gira ? 180 : 0, q = (u, k, o, extra = 0) => ({ transform: `translate(${dx * u}px,${dy * u - extra}px) rotate(${G * u}deg) scale(${mix(s, z, u) * k})`, opacity: o, filter: filtro });
    g.style.cssText = `position:fixed;left:${r.left + r.width / 2 - w / 2}px;top:${r.top + r.height / 2 - h / 2}px;margin:0;--w:${w}px;width:${w}px;height:${h}px;z-index:334;pointer-events:none;opacity:0`; document.body.append(g); if (window.ArteInteira) ArteInteira(g);
    const f = V / Z; acaba(g.animate([{ ...q(0, 1, 0), easing: 'ease-out' }, { ...q(0, 1.08, a), offset: .14 * f, easing: 'cubic-bezier(.45,0,.3,1)' }, { ...q(.5, 1.16, a, w * alto * s), offset: .56 * f, easing: 'cubic-bezier(.4,0,.5,1)' }, { ...q(1, 1, a), offset: f, easing: 'ease-in' }, q(1, 1.04, 0)], { duration: Z, fill: 'both' }), Z).then(() => g.remove());
    return espera(V);
  }
  // ondas de som: meias-luas com contorno de tinta, que crescem de A até B
  function ondas(A, B, U, cor, { n = 3, V = 560, ab = 1 } = {}) {
    const Z = ms(V), ang = Math.atan2(B.y - A.y, B.x - A.x), d = Math.hypot(B.x - A.x, B.y - A.y);
    return cena(Z, (cx, t) => { tinta(cx); cx.lineJoin = 'round'; for (let i = n - 1; i >= 0; i--) { const u = (t - i * ms(95)) / (Z * .62); if (u <= 0 || u >= 1) continue; const s = U * .8 + (d - U * .8) * u, r = U * (.34 + .5 * u) * ab, x = r * Math.cos(1.02), y = r * Math.sin(1.02); cx.save(); cx.translate(A.x, A.y); cx.rotate(ang); cx.translate(s - r, 0); cx.globalAlpha = Math.min(1, u * 7, (1 - u) * 5); cx.beginPath(); cx.arc(0, 0, r, -1.02, 1.02); cx.quadraticCurveTo(r * 1.46 - x, 0, x, -y); cx.closePath(); cx.fillStyle = cor; cx.fill(); cx.lineWidth = Math.max(1.5, U * .035); cx.strokeStyle = '#2b1a14'; cx.stroke(); cx.restore(); } });
  }
  // estrelinhas de quem bateu a cabeça, rodando em cima da carta
  function tonto(b, D = 1100) { const n = 5, r = b.W * .52; return cena(ms(D), (cx, t) => { const s = some(t, ms(D), ms(240)) * Math.min(1, t / ms(120)); for (const tras of [1, 0]) for (let i = 0; i < n; i++) { const a = i / n * TAU + t / ms(210), sy = Math.sin(a); if ((sy < 0) !== !!tras) continue; const x = b.x + Math.cos(a) * r, y = b.t - b.H * .02 + sy * r * .32, k = b.W * (.13 + .03 * sy); cx.save(); tinta(cx); cx.globalAlpha = s * (sy < 0 ? .7 : 1); cx.translate(x, y); cx.rotate(a * .6); cx.beginPath(); for (let j = 0; j < 10; j++) { const q = j * Math.PI / 5 - Math.PI / 2, z = j % 2 ? k * .46 : k; cx.lineTo(Math.cos(q) * z, Math.sin(q) * z); } cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = k * .36; cx.strokeStyle = '#5a3706'; cx.stroke(); cx.fillStyle = '#ffd45e'; cx.fill(); cx.restore(); } }); }
  // cansaço: a carta cede para um lado e volta devagar
  function cede(b, g = 5) { const e = corpo(b); if (e) e.animate([{ transform: 'none' }, { transform: `translateY(${b.H * .05}px) rotate(${g}deg)`, offset: .3, easing: 'ease-in-out' }, { transform: `translateY(${b.H * .07}px) rotate(${g * .8}deg)`, offset: .72, easing: 'ease-in-out' }, { transform: 'none' }], { duration: ms(980), easing: 'cubic-bezier(.3,.7,.3,1)', composite: 'add' }); }

  /* ================= as cenas dos Truques ================= */
  Object.assign(CENA, {
    // O Mapa Rabiscado: o papel abre, os passos andam até o baralho e o X marca o lugar
    async mapa(K) {
      const b = baralho(K.P) || K, x = K.x, y = K.y + K.s * K.U * 1.05, l = K.U * 2.3, S0 = ms(240), V = ms(500), D = S0 + V + ms(560), n = 9, pt = curva({ x, y }, b, K.U * (b.x > x ? -1.1 : 1.1));
      mg('abre'); [0, 1, 2, 3].forEach(i => setTimeout(() => som('marcar'), S0 + V * .18 * (i + 1)));
      cena(D, (cx, t) => {
        const u = eo(t / S0), s = some(t, D, ms(240)), im = arte('mapa'), h = alt('mapa', l); if (!im) return;
        sombra(cx, x, y + h * .5, l * .5, u * s); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 3) * s; cx.translate(x, y); cx.rotate(-.06); cx.scale(.16 + .84 * u, 1); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore();
        for (let k = 1; k <= n; k++) { const q = lim((t - S0 - k / n * V * .8) / ms(90)); if (q <= 0) continue; const f = .2 + k / (n + 1) * .72, p = pt(f), z = pt(f + .01), g = Math.atan2(z[1] - p[1], z[0] - p[0]), o = (k % 2 ? 1 : -1) * K.U * .11; pegada(cx, p[0] - Math.sin(g) * o, p[1] + Math.cos(g) * o, K.U * .2, g, q * s); }
        const q = lim((t - S0 - V * .82) / ms(130)); if (q > 0) xis(cx, b.x, b.y, K.U * .42 * mix(1.9, 1, eo(q)), q * s);
      });
      await espera(S0 + V * .9); som('carimbo'); treme(4, 180); await espera(ms(190));
    },
    // O Cardápio da Taverna (na nave, a máquina de lanches): despenca do lado da carta, e a sineta chama
    async cardapio(K) {
      const nave = K.id === 'naveMaquina', l = K.U * (nave ? 1.75 : 2.3), x = K.x, y = K.y + K.s * K.U * (nave ? 1.5 : 1.35);
      som('golpeSolta', 'investida'); await cai(nave ? 'maquina' : 'cardapio', x, y, l, { fica: 470, sai: 170, peso: nave ? 2 : 1, cor: nave ? '#8f97a5' : undefined }); // sai antes de a janela da escolha abrir
      if (nave) { som('ferro', .5); depois(170, () => { som('quedinha'); gotas(x, y + l * .55, K.U * .6, 'parafuso', 3, .5); }); } else depois(60, () => som('sino', 880, .5));
      await espera(ms(430));
    },
    // Ninhada, guardas e drones: cada ficha vai para a sua casa do jeito dela
    async fichas(K) {
      const q0 = K.c.qualFicha, nome = { lhaminha: 'lhamabranca', guardinha: 'elmo', drone: 'drone' }[q0] || 'lhamabranca', L = vagas(K.P, K.c.n || 2), passo = ms(150), V = ms(q0 === 'guardinha' ? 640 : 520), voa = q0 === 'drone'; if (!L.length) return;
      L.forEach((v, i) => setTimeout(() => {
        const e = v.x < K.x ? -1 : 1, l = K.U * (q0 === 'lhaminha' ? 1.2 : voa ? 1.25 : .95), pulos = q0 === 'lhaminha' ? 3 : 2; som('golpeSolta', voa ? 'voo' : 'baque');
        cena(V + ms(180), (cx, t) => { const u = lim(t / V), k = eio(u), x = mix(K.x, v.x, k), y = mix(K.y, v.y, k), h = voa ? Math.sin(Math.PI * u) * K.U * .9 + Math.sin(t / 90) * K.U * .05 : Math.abs(Math.sin(u * Math.PI * pulos)) * K.U * .5, a = Math.min(1, u * 8) * (t > V ? 1 - (t - V) / ms(180) : 1); sombra(cx, x, y + K.U * .5, l * .5 * (1 - h / (K.U * 3)), a); cx.save(); cx.translate(x, y - h); if (e < 0) cx.scale(-1, 1); objeto(cx, arte(nome), 0, 0, l, voa ? .1 * Math.cos(Math.PI * u) : Math.sin(u * Math.PI * pulos * 2) * .1, a); cx.restore(); });
        setTimeout(() => { som('quedinha'); poeira(v.x, v.y + K.U * .42, K.U * 1.5, voa ? '#8f97a5' : undefined, 460); if (q0 === 'guardinha') zzz(v, 0); }, V);
      }, i * passo));
      await espera(V + (L.length - 1) * passo);
    },
    // O Barril que Não Era de Suco: rola pela mesa até o colo do outro (na nave, a panela de pressão)
    async bomba(K) {
      const a = K.A[0]; if (!a) return; const d = Math.hypot(a.x - K.x, a.y - K.y);
      if (K.id === 'navePanela') {
        const V = ms(430), D = V + ms(900), l = K.U * 1.55, pt = curva(K, { x: a.x, y: a.y - a.H * .05 }, K.U * (K.x < a.x ? -1.2 : 1.2)); som('golpeSolta', 'voo');
        cena(D, (cx, t) => { const u = lim(t / V), p = pt(eio(u)), s = some(t, D, ms(260)), z = t > V ? Math.sin((t - V) / 15) * 1.6 : 0; sombra(cx, p[0], a.y + K.U * .45, l * .5 * u, s); objeto(cx, arte('panelapressao'), p[0] + z, p[1] - Math.sin(Math.PI * u) * K.U * .6, l * (1 + .2 * Math.sin(Math.PI * u)), t < V ? (1 - u) * -1.1 : z * .012, Math.min(1, u * 8) * s); });
        await espera(V); som('ferro', .6); treme(6); tranco(a, 0, 7); for (const k of [-1, 1]) { const B = lista(12, i => ({ at: i / 12 * .55, r: K.U * ac(.2, .36), v: i & 3 })); cena(ms(900), (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .45; if (q <= 0 || q >= 1) continue; nuvem(cx, a.x + k * (l * .42 + q * K.U * 1.3), a.y - l * .2 - q * K.U * .55, b.r * (.6 + 1.5 * q), '#eef4f8', .7 * (1 - q), b.v, b.v); } }); } som('agua'); await espera(ms(330)); return;
      }
      const V = ms(620), D = V + ms(720), l = K.U * 1.3, h = alt('barril', l), dir = a.x >= K.x ? 1 : -1, voltas = Math.max(1, Math.round(d / (l * Math.PI))), Y = a.y - K.U * .08; som('golpeSolta', 'baque'); [.3, .62].forEach(q => setTimeout(() => som('quedinha'), V * q));
      cena(D, (cx, t) => {
        const u = lim(t / V), e = 1 - Math.pow(1 - u, 1.9), x = mix(K.x, a.x, e), y = mix(K.y, Y, e) - Math.abs(Math.sin(e * voltas * Math.PI)) * K.U * .14 * (1 - e), g = dir * voltas * TAU * (e - 1), s = some(t, D, ms(260)), px = x + Math.sin(g) * h * .52, py = y - Math.cos(g) * h * .52;
        sombra(cx, x, y + h * .46, l * .56, s); objeto(cx, arte('barril'), x, y, l, g, Math.min(1, u * 9) * s); soma(cx); luz(cx, px, py, K.U * .3, '#ff9a2e', .95 * s); luz(cx, px, py, K.U * .14, '#fff3c0', s);
      });
      await espera(V); som('ferro', .35); treme(4, 200); tranco(a, dir * 7, 4); vapor(a.x, Y - h * .55, K.U * .5, '#4a4038', ms(900), { n: 9, a: .6, sobe: 2 }); som('ronco', .3); await espera(ms(300));
    },
    // Tudo ou Nada: as moedas todas vão para a mesa, em duas pilhas, e entram na carta de uma vez
    async tudoNada(K) {
      const a = K.A[0]; if (!a) return; const B = painel(K.P), n = 11, C = ms(640), J = ms(210), r = K.U * .3; som('golpeCarga', 'fogo', true); if (B) rio(B, a, PAL.divino, { D: 460, w: K.U, peca: 'moeda', n: 18 });
      [0, 1, 2, 3, 4].forEach(i => setTimeout(() => som('marcar'), C * (.16 + i * .17)));
      cena(C + J, (cx, t) => { const m = Math.ceil(n * lim((t - ms(90)) / (C * .82))), j = ei((t - C) / J); for (const k of [-1, 1]) pilha(cx, a.x + k * mix(a.W * .5 + r * 1.4, r * .5, j), a.b - a.H * .06, r * (1 - .3 * j), m, 1 - lim((j - .6) * 2.5), k * Math.sin(t / 34) * .12 * lim(t / C)); });
      await espera(C + J * .8); som('golpeBate', 'fogo', true); treme(7); explosao(a.x, a.y, K.U, 'fogo', 0, { peca: 'moeda', np: 1.8 }); labaredas(a.x, a.y, K.U, 0); await espera(ms(140));
    },
    // Mais Uma! Mais Uma!: a plateia pede bis e joga rosas; o piloto automático mexe o manche sozinho
    async bis(K) {
      const a = K.A[0]; if (!a) return;
      if (K.id === 'navePiloto') {
        const D = ms(1050), l = K.U * 1.6, x = a.x, y = a.y - a.H * .12; som('bip'); depois(170, () => som('bip')); cena(D, (cx, t) => { const u = eo(t / ms(200)), s = some(t, D, ms(230)), g = Math.sin(t / ms(120)) * .34 * lim((t - ms(180)) / ms(120)); soma(cx); luz(cx, x, y, K.U * 1.5, '#7cc8ff', .5 * u * s); objeto(cx, arte('manche'), x + g * K.U * .3, y, l * (.5 + .5 * u), g, u * s); escreve(cx, 'AUTO', x, y + l * .72, K.U * 1.5, K.U * .42, '#8dffb0', u * s, '#0d1a14'); });
        await espera(ms(560)); som('acerto'); explosao(a.x, a.y, K.U * .8, 'arcano', 0, { peca: 'parafuso', np: .8, n: .5 }); await espera(ms(110)); return;
      }
      const F = [['MAIS UMA!', -2.3, -.5, 1], ['BIS!', 2.1, -.9, -1], ['MAIS UMA!', 1.9, .95, -1]], V = ms(430), R = lista(5, i => ({ x: a.x + (i - 2) * K.U * 1.5, at: ms(130) + i * ms(55), c: ac(-.8, .8) * K.U, dx: ac(-.28, .28) * a.W, g: ac(-3, 3) })); som('torcida', .6);
      F.forEach(([s, x, y, e], i) => depois(i * 110, () => { som('marcar'); fala(a.x + x * K.U, a.y + y * K.U, K.U * (i === 1 ? 1.5 : 2), s, 950 - i * 60, e, (i - 1) * .08); }));
      cena(V + ms(430), (cx, t) => { for (const f of R) { const u = (t - f.at) / V; if (u <= 0) continue; const e = lim(u), A = { x: f.x, y: K.meu ? VH() + K.U * .5 : -K.U * .5 }, p = curva(A, { x: a.x + f.dx, y: a.y + a.H * .1 }, f.c)(eio(e)); objeto(cx, arte('rosa'), p[0], p[1] - Math.sin(Math.PI * e) * K.U * .7, K.U * .72, f.g * (1 - e) + .3, Math.min(1, u * 6) * (u > 1 ? 1 - lim((u - 1) * 1.6) : 1)); } });
      await espera(V + ms(240)); som('acerto'); explosao(a.x, a.y, K.U * .8, 'luz', 0, { n: .6 }); await espera(ms(110));
    },
    // Faxina de Sexta-Feira: uma vassoura em cada fileira de trás, e um pé de meia no fim
    async faxina(K) {
      const L = [K.Q, K.P].map(P => ({ P, f: fila(P, 'fundo') })).filter(o => o.f), D = ms(640), l = K.U * 3.9; if (!L.length) return; mg('vento', .5);
      L.forEach(({ P, f }, i) => {
        const s = i ? -1 : 1, x0 = s > 0 ? f.l - K.U * 1.5 : f.r + K.U * 1.5, x1 = s > 0 ? f.r + K.U * 1.5 : f.l - K.U * 1.5, B = lista(26, j => ({ at: j / 26, r: K.U * ac(.35, .75), k: j & 3, dy: ac(-.4, .5) * f.H }));
        cena(D + ms(640), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - b.at * D) / ms(600); if (q <= 0 || q >= 1) continue; nuvem(cx, mix(x0, x1, b.at) + s * q * K.U, f.y + b.dy - q * K.U * .5, b.r * (.5 + q), '#c3b094', .6 * (1 - q), b.k + q, b.k); } });
        cena(D, (cx, t, u) => { const g = s > 0 ? 1.35 - .8 * Math.sin(u * Math.PI) : Math.PI - 1.35 + .8 * Math.sin(u * Math.PI); for (let j = 2; j >= 0; j--) { const X = mix(x0, x1, eio(Math.max(0, u - j * .03))); objeto(cx, arte('vassoura'), X - Math.cos(g) * l * .42, f.y - Math.sin(g) * l * .42, l, g, (j ? .14 : 1) * Math.min(1, u * 9, (1 - u) * 7)); } });
        cartas(P.fundo.filter(c => c && c !== K.c)).forEach(b => setTimeout(() => tranco(b, s * 16, -6), lim((b.x - x0) / (x1 - x0)) * D));
        gotas(f.x, f.y, K.U, 'bolha', 10, .9, 1100);
      });
      const c = centro(K); depois(420, () => { som('quedinha'); cena(ms(820), (cx, t, u) => objeto(cx, arte('meia'), c.x + K.U * (1 - 2 * u), c.y - Math.sin(Math.PI * u) * K.U * 1.5, K.U * .9, u * 7, Math.min(1, u * 8, (1 - u) * 4))); });
      await espera(D * .8); treme(6);
    },
    // O Bazar da Guilda (e a Sucata): três voltam do Cemitério para o baralho, e o caixote faz a troca
    async bazar(K) {
      const g = gel(K.P) || K, b = baralho(K.P) || K, nave = K.id === 'naveSucata', l = K.U * (nave ? 1.7 : 1.6), D = ms(1050), y = g.y - K.U * .1; mg('sai');
      cena(D, (cx, t) => { const u = eo(t / ms(200)), s = some(t, D, ms(230)); sombra(cx, g.x, y + l * .45, l * .55, u * s); objeto(cx, arte(nave ? 'engrenagem' : 'engradado'), g.x, y + (1 - u) * K.U * .4, l * (.5 + .5 * u), nave ? t / ms(380) : Math.sin(t / 30) * .035, u * s); });
      await espera(ms(170)); gotas(g.x, y - l * .3, K.U, nave ? 'parafuso' : 'moeda', 8, .7); som(nave ? 'ferro' : 'marcar', .5); await voaCartas(g, b, 3, { w: K.U * 1.25, V: 430, passo: 110, arco: 1 }); som('quedinha');
    },
    // A Encomenda Chegou!: paga na entrega, e o pombo larga a caixa em cima do baralho
    async pombo(K) {
      const b = baralho(K.P) || K, B = painel(K.P), s = b.x > VW() / 2 ? 1 : -1, V = ms(640), S = ms(430), l = K.U * 1.75, x0 = b.x - s * VW() * .5, y0 = b.y - K.U * 2.7, Y = b.y - K.U * 1.15; if (B) rio(B, K, PAL.divino, { D: 320, w: K.U * .8, peca: 'moeda', n: 10 }); som('golpeSolta', 'voo');
      cena(V + S, (cx, t) => {
        const u = lim(t / V), e = 1 - Math.pow(1 - u, 2), v = ei((t - V) / S), x = mix(x0, b.x - s * K.U * .15, e) + s * v * VW() * .26, y = mix(y0, Y, e) - v * K.U * 3.6 + Math.sin(t / 62) * K.U * .09, a = Math.min(1, u * 6) * (1 - lim((v - .75) * 4)), c = lim((t - V) / ms(170));
        objeto(cx, arte('engradado'), t < V ? x : b.x, t < V ? y + l * .55 : mix(Y + l * .55, b.y, ei(c)), l * .62, t < V ? Math.sin(t / 80) * .1 : 0, t < V ? a : 1 - lim((t - V - ms(250)) / ms(180)));
        cx.save(); cx.translate(x, y); if (s < 0) cx.scale(-1, 1); objeto(cx, arte('pombo'), 0, 0, l, -.12 + Math.sin(t / 62) * .06, a); cx.restore();
      });
      await espera(V + ms(170)); som('baque', 1); treme(4, 200); poeira(b.x, b.y + K.U * .5, K.U * 1.7, undefined, 520); await espera(ms(170));
    },
    // Silêncio na Biblioteca!: um psiu baixinho, um PSIU! enorme, e o lado de lá fica quieto
    async psiu(K) {
      const c = campo(K.Q), x = K.x, y = K.y + K.s * K.U * 1.15; som('marcar'); fala(x - K.U * .9, y + K.U * .35, K.U * 1.25, 'psiu.', 520);
      await espera(ms(330)); som('golpeSolta', 'baque'); som('ronco', .5); treme(5, 260); fala(x + K.U * .5, y - K.U * .1, K.U * 3, 'PSIU!', 980, 1, -.05);
      if (c) veu({ ...c, W: c.W * 1.1, H: c.H * 1.15 }, '#18233f', ms(1300), .58, (cx, t, u, a) => { for (let i = 0; i < 3; i++) { cx.fillStyle = `rgba(232,238,255,${a * lim((t - ms(180) * (i + 1)) / ms(140))})`; cx.beginPath(); cx.arc(c.x + (i - 1) * K.U * .75, c.y, K.U * .17, 0, TAU); cx.fill(); } });
      await espera(ms(560));
    },
    // Cara ou Coroa: a carta só entrega a moeda; quem mostra o resultado é a moedaFx, lá embaixo
    async nadaAinda(K) { som('golpeSolta', 'marcar'); await espera(ms(60)); },
    // Divide a Conta!: a conta comprida é rasgada no meio, e cada um leva a sua metade
    async divide(K) {
      const A = painel(K.Q), B = painel(K.P), c = centro(K), C = ms(330), R = ms(200), V = ms(430), D = C + R + V, l = K.U * 1.3; if (!A || !B) return; mg('abre');
      cena(D, (cx, t) => {
        const im = arte('contalonga'), h = alt('contalonga', l), u = eo(t / C), r = eo((t - C) / R), v = ei((t - C - R) / V); if (!im) return;
        for (const k of [-1, 1]) { const M = k < 0 ? A : B, z = (.4 + .6 * u) * (1 - v * .62); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 3) * (1 - lim((v - .8) * 5)); cx.translate(mix(c.x + k * r * K.U * .42, M.x, v), mix(c.y, M.y, v)); cx.rotate(k * (r * .14 + v * .5)); cx.scale(z, z); cx.beginPath(); cx.moveTo(k * l, -h / 2 - 4); for (let i = 0; i <= 10; i++) cx.lineTo((i % 2 ? 1 : -1) * l * .05, -h / 2 + h * i / 10); cx.lineTo(k * l, h / 2 + 4); cx.closePath(); cx.clip(); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); }
      });
      await espera(C); som('golpeSolta', 'virar'); treme(5, 220); gotas(c.x, c.y, K.U, 'papel', 7, .7); await espera(R + V * .96); som('golpeBate', 'terra', false); explosao(A.x, A.y, K.U * .8, 'fogo', 0, { peca: 'moeda', np: 1 }); explosao(B.x, B.y, K.U * .7, 'luz', 0, { peca: 'coracao', np: .9, n: .4 }); await espera(ms(80));
    },
    // Traz Mais Um!: a cadeira escorrega até a casa vazia, e a caneca já vem junto
    async cadeira(K) {
      const nome = naNave() ? 'cadeira' : 'banqueta', v = vagas(K.P, 1)[0] || K, s = v.x > VW() / 2 ? 1 : -1, V = ms(400), D = V + ms(760), l = K.U * (naNave() ? 1.45 : 1.25), h = alt(nome, l); som('investida'); fala(K.x, K.y + K.s * K.U * 1.2, K.U * 2.2, 'TRAZ MAIS UM!', 1000);
      cena(D, (cx, t) => { const u = lim(t / V), e = 1 - Math.pow(1 - u, 2.4), a = Math.min(1, u * 7) * some(t, D, ms(240)), g = (t < V ? -s * .2 * (1 - e) : 0) + (t > V ? Math.sin((t - V) / ms(40)) * .06 * lim(1 - (t - V) / ms(240)) : 0), x = v.x + s * K.U * 6 * (1 - e); sombra(cx, x, v.y + h * .45, l * .55, a); objeto(cx, arte(nome), x, v.y, l, g, a); });
      await espera(V * .92); som('baque', 1); treme(4, 180); poeira(v.x, v.y + h * .45, K.U * 2, undefined, 520); depois(150, () => { som('ferro', .3); gotas(v.x + K.U * .5, v.y - K.U * .3, K.U * .7, 'gota', 6, .6); }); cena(ms(700), (cx, t) => { const u = ei((t - ms(60)) / ms(100)); if (u > 0) objeto(cx, arte('caneca'), v.x + K.U * .62, mix(v.y - K.U * 1.3, v.y + K.U * .1, u), K.U * .8, 0, u * some(t, ms(700), ms(220))); }); await espera(ms(260));
    },
    // Uma Semana na Praia: guarda-sol, mala, e lá se foi (em Marte, a carona é de foguete)
    async ferias(K) {
      const a = K.A[0]; if (!a) return; const marte = K.id === 'naveFolga', s = a.x > VW() / 2 ? 1 : -1, C = ms(470), V = ms(560), D = C + V; veu({ ...a, W: K.U * 5.4, H: K.U * 4.4 }, marte ? '#b04a20' : '#e9a93e', D + ms(120), .46); som(marte ? 'bip' : 'agua');
      const sai = t => ei((t - C) / V), px = q => marte ? 0 : s * q * VW() * .62, py = q => marte ? -q * VH() * .95 : -Math.abs(Math.sin(q * 9)) * K.U * .3;
      cena(D, (cx, t) => {
        const u = eo((t - ms(40)) / ms(220)), m = ei((t - ms(150)) / ms(170)), q = sai(t), X = a.x + px(q), Y = a.y + py(q), f = 1 - lim((q - .85) * 7);
        if (marte) { soma(cx); if (q > 0) for (let i = 0; i < 6; i++) luz(cx, a.x - a.W * .62, Y + K.U * (1.05 + i * .28), K.U * (.55 - i * .07), i < 2 ? '#fff0c0' : '#ff8a2c', .75 * f); objeto(cx, arte('foguete'), a.x - a.W * .62, Y + (1 - u) * K.U * 1.5, K.U * 1.9, -Math.PI / 2, u * f); }
        else objeto(cx, arte('guardasol'), X - s * a.W * .1, Y - a.H * .34 - (1 - u) * K.U, a.W * 1.75 * (.5 + .5 * u), -s * .12, u * f);
        if (t > ms(150)) objeto(cx, arte('mala'), X + s * a.W * .6, mix(Y - K.U * 1.6, Y + a.H * .3, m), K.U * 1.05, t > C ? Math.sin(t / 34) * .1 : 0, Math.min(1, m * 3) * f);
      });
      depois(320, () => { som('baque', 1); treme(3, 160); }); await espera(C); som('golpeSolta', 'investida'); if (marte) vapor(a.x - a.W * .5, a.b, K.U * 1.6, '#d8c3b4', ms(900), { n: 14, a: .6, sobe: .5, abre: 1.6 });
      const { fim } = vai(a, g => marte ? [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `translateY(${-VH() * .95}px) rotate(5deg) scale(${g.sx * .9},${g.sy * .9})` }] : lista(13, i => { const q = i / 12; return { transform: `translate(${px(q)}px,${py(q)}px) rotate(${Math.sin(q * 18) * 5}deg) scale(${g.sx},${g.sy})` }; }), V, 'cubic-bezier(.55,.06,.8,.5)'); await fim;
    },
    // Imitação Barata: a imagem do mais forte dele vem até a sua carta, meio torta, com nariz e bigode de plástico
    async imitar(K) {
      const a = K.A[0], f = forteDe(K.Q); if (!a || !f) return; som('magia'); rio(f, a, PAL.arcano, { D: 480, w: K.U * .8 }); fantasma(f, a, { D: 500, sai: 420, filtro: 'saturate(.55) brightness(1.15)', tam: a.H / f.H });
      const l = a.W * 1.15; depois(430, () => mostra('disfarce', ms(820), t => { const u = ei(t / ms(170)); return { x: a.x, y: mix(a.y - a.H * .9, a.y - a.H * .12, u), l, g: t > ms(170) ? .1 : -.3 * (1 - u), a: Math.min(1, t / ms(70)) }; }, 260));
      await espera(ms(600)); som('quedinha'); tranco(a, 0, 5, 260); await espera(ms(260));
    },
    // Queda de Braço: os dois braços se agarram em cima da mesa, balançam, e o dele desce
    async quedaBraco(K) {
      const a = K.A[0], b = forteDe(K.P); if (!a) return; const c = b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : centro(K), l = K.U * 1.75, C = ms(820), Q = ms(130), D = C + Q + ms(520), y = c.y + l * .42; som('golpeCarga', 'terra', true); let bateu = 0;
      const tira = (cx, x0, y0, x1, y1, w, cor) => { cx.lineCap = 'round'; cx.lineWidth = w; cx.strokeStyle = cor; cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke(); };
      cena(D, (cx, t) => {
        const u = eo(t / ms(180)), s = some(t, D, ms(260)), cai = ei((t - C) / Q), g = t < C ? (Math.sin(t / ms(118)) * .2 - .12 * Math.sin(t / ms(300))) * lim(t / ms(260)) + Math.sin(t / 17) * .012 : mix(-.2, 1.18, cai), R = l * .95, hx = c.x + Math.sin(g) * R, hy = y - Math.cos(g) * R * .95;
        cx.save(); tinta(cx); cx.globalAlpha = u * s; sombra(cx, c.x, y + l * .1, l * 1.5, s); cx.globalAlpha = u * s; cx.lineJoin = 'round'; cx.fillStyle = '#7a4c22'; cx.strokeStyle = TINTA; cx.lineWidth = l * .05; cx.beginPath(); cx.roundRect(c.x - l * 1.25, y, l * 2.5, l * .24, l * .06); cx.fill(); cx.stroke(); cx.fillStyle = '#99652f'; cx.fillRect(c.x - l * 1.2, y + l * .03, l * 2.4, l * .06);
        for (const [k, manga, pele, claro] of [[1, '#8c2f3a', '#e0a27c', '#f3c4a2'], [-1, '#2f5f9a', '#d99a70', '#efbb95']]) { const ex = c.x + k * l * .66, ey = y - l * .06, mx = mix(ex, hx, .4), my = mix(ey, hy, .4); tira(cx, ex, ey, hx, hy, l * .38, TINTA); tira(cx, ex, ey, hx, hy, l * .29, pele); tira(cx, mix(ex, hx, .45), mix(ey, hy, .45) - l * .02, mix(ex, hx, .74), mix(ey, hy, .74) - l * .02, l * .1, claro); tira(cx, ex, ey, mx, my, l * .44, TINTA); tira(cx, ex, ey, mx, my, l * .34, manga); }
        cx.translate(hx, hy); cx.rotate(g); cx.fillStyle = '#d99a70'; cx.strokeStyle = TINTA; cx.lineWidth = l * .05; cx.beginPath(); cx.roundRect(-l * .25, -l * .24, l * .5, l * .46, l * .15); cx.fill(); cx.stroke(); cx.lineWidth = l * .035; for (const dx of [-.1, .02, .14]) { cx.beginPath(); cx.moveTo(l * dx, -l * .22); cx.lineTo(l * (dx - .03), l * .03); cx.stroke(); } cx.fillStyle = '#efbb95'; cx.beginPath(); cx.roundRect(-l * .2, l * .02, l * .36, l * .13, l * .06); cx.fill(); cx.stroke(); cx.restore();
        if (cai >= 1 && !bateu) { bateu = 1; som('baque', 2); som('ferro', .3); treme(10); poeira(hx, y + l * .1, l * 2.2, '#a48b69', 640); gotas(hx, y, K.U, 'pedra', 10, .8); tranco(a, 9, 6); }
      });
      await espera(C + Q + ms(160));
    },
    // O Martelo do Carlito chega girando; a Capa Alugada cai nas costas
    async equiparNovo(K) {
      const a = K.A[0]; if (!a) return;
      if (K.id === 'histCapa') { const V = ms(560), D = V + ms(420), l = a.W * 1.75; mg('vento', .7); cena(D, (cx, t) => { const u = lim(t / V), e = eio(u), f = t > V ? 1 - ei((t - V) / ms(420)) : 1; objeto(cx, arte('capa'), a.x + Math.sin(u * 6) * K.U * .5 * (1 - u), mix(a.y - K.U * 3.4, a.y + a.H * .06, e), l * mix(.8, 1, e), Math.cos(u * 6) * .24 * (1 - u), Math.min(1, u * 6) * f); }); await espera(V); som('golpeSolta', 'virar'); poeira(a.x, a.b, a.W * 1.7, '#c98a7c', 480); await espera(ms(130)); return; }
      const V = ms(460), D = V + ms(460), pt = curva(K, a, K.U * (K.x <= a.x ? -1.1 : 1.1)), l = K.U * 2; som('golpeSolta', 'investida');
      cena(D, (cx, t) => { const u = lim(t / V), e = eio(u), f = t > V ? 1 - ei((t - V) / ms(460)) : 1; for (let j = 3; j >= 0; j--) { const q = Math.max(0, e - j * .045), p = pt(q); objeto(cx, arte('martelo'), p[0], p[1], l, mix(-TAU * 2, -Math.PI / 2, eo(q)), (j ? .15 : 1) * f * Math.min(1, u * 7)); } });
      await espera(V); som('ferro', .7); treme(6); gotas(a.x, a.y, K.U, 'prata', 9, .7); explosao(a.x, a.y, K.U * .6, 'fogo', 0, { np: 0, n: .5 }); await espera(ms(130));
    },
    // A União dos Pequenos: um em cima do outro, embaixo de um sobretudo só
    async uniao(K) {
      const x = K.x, y0 = K.y + K.s * K.U * .5, P0 = ms(190), D = P0 * 3 + ms(760), n = 3, base = y0 + K.U * 1.1; [0, 1, 2].forEach(i => setTimeout(() => { som('quedinha'); poeira(x, base, K.U * 1.8, undefined, 380); }, P0 * i + P0 * .5));
      cena(D, (cx, t) => { const k = Math.min(n, t / P0), i = Math.min(n - 1, Math.floor(k)), p = lim(k - i), sobe = Math.min(n, i + eo(p)), h = K.U * (1.1 + .72 * sobe), l = K.U * 1.75, H = alt('sobretudo', l), s = some(t, D, ms(260)), bal = Math.sin(t / ms(105)) * .07 * lim(t / P0 / 2); if (!arte('sobretudo')) return; sombra(cx, x, base, l * .6, s); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, t / ms(80)) * s; cx.translate(x, base); cx.rotate(bal); cx.scale(1, h / H); cx.drawImage(arte('sobretudo'), -l / 2, -H, l, H); cx.restore(); const g = arte('gorro'); if (g) { cx.save(); cx.translate(x, base); cx.rotate(bal); objeto(cx, g, 0, -h - K.U * .18, K.U * .95, -bal * 1.6, s * Math.min(1, t / ms(80))); cx.restore(); } });
      await espera(P0 * 3 + ms(120)); som('acerto'); cartas(K.P.monstros.filter(m => m && !m.moita && (m.nivel || 4) <= 3)).forEach((b, i) => setTimeout(() => MH.forca(b.el, true), i * ms(70))); await espera(ms(200));
    },
    // Espiar pela Fechadura: a porta fica na frente da mão dele, e a fechadura acende (na nave, o rádio escuta)
    async fechadura(K) {
      const m = mao(K.Q), c = campo(K.Q); if (!m) return; const x = m.x, y = lim((m.y - K.s * K.U * .2) / VH()) * VH(), l = K.U * 1.75;
      if (K.id === 'naveRadio') { const Y = K.y + K.s * K.U * 1.2, D = ms(1050); som('bip'); [150, 300].forEach(t => depois(t, () => som('bip'))); mostra('radio', D, t => { const u = eo(t / ms(180)); return { x: K.x, y: Y, l: K.U * 1.9 * (.5 + .5 * u), g: Math.sin(t / 26) * .03, a: u }; }, 220); depois(170, () => ondas({ x: K.x, y: Y }, { x, y }, K.U, '#bfe3ff', { n: 4, V: 640 })); await espera(ms(720)); voaCartas({ x, y }, { x: K.x, y: Y }, 1, { w: K.U, V: 320 }); await espera(ms(200)); return; }
      const h = alt('portachave', l), Y = c ? mix(y, c.y, .32) : y; mg('abre'); await cai('portachave', x, Y, l, { fica: 640, sai: 170, alto: 3, por: (cx, t, s) => { const q = eo((t - ms(120)) / ms(260)) * s, kx = x + l * .24, ky = Y - h * .02; soma(cx); luz(cx, kx, ky, K.U * .8 * q, '#ffd87a', .9 * q); luz(cx, kx, ky, K.U * .34 * q, '#fffbe6', q); } });
      await espera(ms(600)); // a porta some antes de a mão dele abrir na janela
    },
    // Amigo Secreto da Guilda: dois embrulhos aparecem, um de cada lado, e tremem de curiosidade
    async embrulhos(K) {
      const L = [K.P, K.Q].map(P => { const f = fila(P, 'monstros') || K; return { x: f.x, y: mix(f.y, centro(K).y, .3) }; }), l = K.U * 1.35; som('golpeSolta', 'baque');
      L.forEach((p, i) => depois(i * 120, () => { cai('presente', p.x + (i ? 1 : -1) * K.U * 1.1, p.y, l, { fica: 430, sai: 160, alto: 2.4 }); })); await espera(ms(740));
    },
    // O Grupo da Família: as mensagens não param de chegar
    async grupo(K) {
      const F = ['bom dia!', 'kkkkkk', 'quem vai?', 'BOM DIA!', 'oi, sumidos', 'bom dia!!'], X = [[-1.9, .7], [1.7, .55], [-.3, 1.55], [2.6, 1.5], [-2.7, 1.75], [.9, 2.45]];
      X.forEach(([x, y], i) => depois(i * 85, () => { som('marcar'); fala(lim((K.x + x * K.U) / VW()) * VW(), K.y + K.s * y * K.U, K.U * [1.55, 1.45, 1.7, 1.75, 1.85, 1.6][i], F[i], 1080 - i * 50, x > 0 ? -1 : 1, (i % 2 ? .05 : -.05)); }));
      await espera(ms(640)); await rio({ x: K.x, y: K.y + K.s * K.U }, baralho(K.P), PAL.arcano, { D: 330, w: K.U * .8, peca: 'papel', n: 8 });
    },
    // Grita que Ele Vem!: o megafone aponta para o lado de lá, e a carta estufa o peito
    async grita(K) {
      const a = K.A[0], f = fila(K.Q, 'monstros'); if (!a || !f) return; const A = { x: a.x, y: a.y + K.s * a.H * .5 }, g = Math.atan2(f.y - A.y, f.x - A.x), D = ms(980), l = K.U * 1.6, e = Math.cos(g) < 0; som('torcida', .35); som('golpeSolta', 'baque');
      mostra('megafone', D, t => { const u = eo(t / ms(170)), z = Math.sin(t / 22) * .03 * lim(1 - t / ms(620)); return { x: A.x, y: A.y, l: l * (.55 + .45 * u), g: g + z, a: Math.min(1, t / ms(80)), e }; }, 220);
      depois(110, () => { ondas(A, { x: mix(A.x, f.x, .9), y: mix(A.y, f.y, .9) }, K.U * 1.15, '#ffd27a', { n: 4, V: 640 }); fala(a.x + (a.x > VW() / 2 ? -1 : 1) * K.U * 1.9, a.y - K.U * .4, K.U * 2, 'VEM EM MIM!', 860, a.x > VW() / 2 ? -1 : 1); }); await espera(ms(430)); treme(5, 240); const k = corpo(a); if (k) k.animate([{ transform: 'none' }, { transform: 'scale(1.12)', offset: .35 }, { transform: 'none' }], { duration: ms(460), easing: 'cubic-bezier(.3,.8,.3,1)', composite: 'add' }); await espera(ms(240));
    },
    // O Atalho pelo Telhado: o telhado cobre a fileira dele, alguém passa correndo por cima, e o gato não gosta
    async telhado(K) {
      const f = fila(K.Q, 'monstros'), a = K.A[0]; if (!f || !a) return; const im = () => arte('telhas'), H = K.U * .95, L = H * 166 / 62, n = Math.ceil(f.W * 1.04 / L), W = f.W * 1.06 / n, S0 = ms(260), V = ms(560), D = S0 + V + ms(460), s = a.x > f.x ? -1 : 1, y = f.y + H * .1; mg('muro'); let k0 = -1;
      cena(D, (cx, t) => { const u = 1 - Math.pow(1 - lim(t / S0), 3), z = some(t, D, ms(260)), i0 = im(); if (!i0) return; const h = W * i0.height / i0.width; sombra(cx, f.x, y + h * .8, f.W * .55, z * .8); cx.save(); tinta(cx); cx.globalAlpha = u * z; for (let i = 0; i < n; i++) cx.drawImage(i0, f.x - W * n / 2 + i * W, y - h / 2 + (1 - u) * K.U * 1.6 + Math.max(0, Math.sin(((t - S0) / V - i / n) * 9)) * (t > S0 && t < S0 + V ? 3 : 0), W + 1, h); cx.restore(); });
      await espera(S0); som('golpeSolta', 'investida'); const x0 = f.x - s * f.W * .56, x1 = f.x + s * f.W * .56, l = K.U * 1.1;
      cena(V, (cx, t, u) => { const k = Math.floor(u * 5); if (k !== k0) { k0 = k; som('quedinha'); gotas(mix(x0, x1, u), y, K.U * .8, 'pedra', 4, .6, 520); } for (let j = 0; j <= k; j++) { const q = (j + .5) / 5; pegada(cx, mix(x0, x1, q), y - (j % 2 ? 1 : -1) * K.U * .12, K.U * .24, s > 0 ? 0 : Math.PI, Math.min(1, (u - j / 5) * 9)); } const x = mix(x0, x1, u), h = Math.abs(Math.sin(u * Math.PI * 5)) * K.U * .5; cx.save(); cx.translate(x, y - K.U * .55 - h); if (s < 0) cx.scale(-1, 1); objeto(cx, arte(naNave() ? 'bota' : 'botina'), 0, 0, l * .75, Math.sin(u * 31) * .3, Math.min(1, u * 8, (1 - u) * 8)); cx.restore(); });
      await espera(V * .75); mostra('gata', ms(620), t => { const u = eo(t / ms(150)); return { x: f.x - s * f.W * .3, y: y - K.U * .75 * u, l: K.U * 1.5 * (.5 + .5 * u), g: Math.sin(t / ms(60)) * .05, a: u }; }, 200); await espera(ms(200));
    },
    // Esqueceu o que Ia Dizer: a pergunta fica rodando, e as anotações vão embora voando
    async esqueceu(K) {
      const a = K.A[0]; if (!a) return; const D = ms(1200), B = lista(12, i => ({ at: i / 12 * .5, x: ac(-.4, .4) * a.W, vx: ac(-1.4, 1.4) * K.U, v: i % 4, t: K.U * ac(.26, .42), f: ac(0, 6) })); mg('some'); fala(a.x + (a.x > VW() / 2 ? -1 : 1) * K.U * 1.7, a.y - K.U * .9, K.U * 2.1, 'era sobre o quê?', 1050, a.x > VW() / 2 ? -1 : 1);
      veu({ ...a, W: K.U * 3.4, H: K.U * 3.2 }, '#6d7488', D, .5); cena(D, (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .5; if (q <= 0 || q >= 1) continue; solta(cx, 'papel', b.v, a.x + b.x + b.vx * q, a.y - a.H * .3 - q * K.U * 1.9, b.t, b.f + q * 3, Math.min(1, q * 6, (1 - q) * 4), Math.cos(b.f + q * 9)); } for (let i = 0; i < 3; i++) { const g = i * TAU / 3 + t / ms(300), q = Math.min(1, t / ms(160) - i * .3); objeto(cx, arte('interroga'), a.x + Math.cos(g) * a.W * .62, a.y - a.H * .16 + Math.sin(g) * K.U * .34, K.U * .5 * eo(q), Math.sin(t / 130 + i) * .2, lim(q) * some(t, D, ms(220))); } });
      cede(a, -4); await espera(ms(620));
    },

    /* ================= as cenas das Indiretas ================= */
    // Errou de Alvo (e a Rota Recalculada): a seta do golpe faz o retorno e volta para o próprio lado
    async desvia(K) {
      const a = K.atacante || K.A[0], M = K.M; if (!a) return; const X = dono(a.c), L = X.monstros.filter(m => m && m !== a.c), v = m => window.Motor.valorMonstro(m), bate = L.filter(m => v(m) < atkDe(a.c)), e0 = L.length ? (bate.length ? [...bate].sort((p, q) => v(q) - v(p))[0] : [...L].sort((p, q) => v(p) - v(q))[0]) : null, b = e0 && cartas([e0])[0] || { x: a.x + (a.x > VW() / 2 ? -1 : 1) * a.W * .95, y: a.y };
      const nave = K.id === 'naveRota', s = b.x >= a.x ? 1 : -1, N = { x: mix(a.x, M.x, .92), y: mix(a.y, M.y, .92) }, pt = bezier(a, N, { x: b.x + s * K.U * .5, y: mix(b.y, M.y, 1.05) }, b), V = ms(620), D = V + ms(420), l = K.U * 1.5;
      if (nave) { som('bip'); depois(150, () => som('bip')); mostra('gps', D, t => { const u = eo(t / ms(180)); return { x: M.x, y: M.y, l: l * (.5 + .5 * u), g: Math.sin(t / 40) * .02, a: u }; }, 220); fala(M.x + (M.x > VW() / 2 ? -1 : 1) * K.U * 2, M.y - K.U * .3, K.U * 2.2, 'FAÇA O RETORNO', 980, M.x > VW() / 2 ? -1 : 1); } else { som('marcar'); fala(M.x - K.U * 1.7, M.y - K.U * .2, K.U * 1.9, 'À ESQUERDA!', 620, 1); depois(260, () => { som('marcar'); fala(M.x + K.U * 1.7, M.y - K.U * .4, K.U * 1.9, 'A SUA OU A MINHA?', 780, -1); }); }
      const e = corpo(a); if (e) e.animate([{ transform: 'none' }, { transform: `translate(${(M.x - a.x) * .18}px,${(M.y - a.y) * .18}px)`, offset: .3 }, { transform: `translate(${(b.x - a.x) * .1}px,${(M.y - a.y) * .06}px) rotate(${s * 9}deg)`, offset: .68 }, { transform: 'none' }], { duration: ms(900), easing: 'cubic-bezier(.3,.6,.3,1)', composite: 'add' });
      som('golpeSolta', 'investida'); cena(D, (cx, t) => setaCaminho(cx, pt, eio(t / V), K.U * .42, nave ? '#2f7fd0' : '#c8431f', nave ? '#8fd6ff' : '#ffb04a', some(t, D, ms(260)))); await espera(V); som('acerto'); tranco(b.c ? b : a, 0, K.s * -6, 300); await espera(ms(170));
    },
    // Também Quero!: se tem para um, tem para todos
    async tambem(K) { const m = mao(K.Q), b = baralho(K.P); som('marcar'); fala(K.x, K.y + K.s * K.U * 1.15, K.U * 2.7, 'EU TAMBÉM QUERO!', 950); await espera(ms(260)); await rio(m, b, PAL.divino, { D: 400, w: K.U * .9, peca: 'papel', n: 9 }); },
    // Trocaram o Xarope: a garrafa vira em cima da Paciência dele, e o que era cura borbulha
    async xarope(K) {
      const B = painel(K.Q); if (!B) return; const V = ms(400), E = ms(420), D = V + E + ms(220), l = K.U * .95, X = B.x - K.U * .5, Y = B.y - K.U * (B.y > VH() / 2 ? 1.15 : -.1), pt = curva(K, { x: X, y: Y }, K.U * (K.x < X ? -1 : 1)), P = lista(16, i => ({ at: i / 16 * .8, x: ac(-.2, .3) * K.U, v: i % 4, t: K.U * ac(.18, .3) })); som('golpeSolta', 'voo');
      cena(D, (cx, t) => { const u = lim(t / V), p = pt(eio(u)), q = eio((t - V) / ms(170)), s = some(t, D, ms(200)); objeto(cx, arte('xarope'), p[0], p[1], l, q * 2 + (1 - u) * -.6, Math.min(1, u * 7) * s); if (t > V + ms(90)) { tinta(cx); for (const g of P) { const z = ((t - V - ms(90)) / E - g.at) / .4; if (z > 0 && z < 1) solta(cx, 'baba', g.v, X + K.U * .55 + g.x, Y + K.U * (.15 + 1.1 * z * z), g.t, Math.PI / 2, 1 - ei(z)); } } });
      await espera(V + ms(200)); som('agua'); vapor(B.x, B.y, K.U * 1.4, '#7ea83a', ms(1050), { n: 18, a: .6, sobe: 1, abre: 2.2 }); gotas(B.x, B.y, K.U, 'baba', 9, .7); await espera(ms(260)); treme(4, 200);
    },
    // Mexeu com Um, Mexeu com Todos: a família inteira vira a esquina
    async familiaTodos(K) {
      const b = baralho(K.P) || K, v = vagas(K.P, 1)[0] || K, n = 5, V = ms(560), im = verso(), w = K.U * 1.25, N = lista(n, i => ({ at: i * ms(46), dy: ac(-.55, .55) * K.U, f: ac(0, 6) })), Z = V + n * ms(46), s = v.x > b.x ? 1 : -1; som('ronco', .6); som('golpeSolta', 'investida'); fala(K.x, K.y + K.s * K.U * 1.2, K.U * 2.3, 'QUEM FOI?!', 1000);
      cena(Z + ms(420), (cx, t) => { tinta(cx); for (let i = 0; i < 22; i++) { const q = (t - i / 22 * Z) / ms(420); if (q <= 0 || q >= 1) continue; const u = eio(i / 22); nuvem(cx, mix(b.x, v.x, u) - s * K.U * .4, mix(b.y, v.y, u) + K.U * .5 - q * K.U * .4, K.U * (.35 + .5 * q), '#b8a182', .6 * (1 - q), i, i & 3); } });
      cena(Z, (cx, t) => N.forEach((c, i) => { const u = (t - c.at) / V; if (u <= 0 || u >= 1) return; const e = eio(u), h = Math.abs(Math.sin(u * 13 + c.f)) * K.U * .3; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 8, (1 - u) * 9); cx.translate(mix(b.x, v.x, e), mix(b.y, v.y, e) + c.dy * Math.sin(Math.PI * u) - h); cx.rotate(Math.sin(u * 13 + c.f) * .16); cx.drawImage(im, -w * .35, -w * .5, w * .7, w); cx.restore(); }));
      treme(6, V); await espera(Z * .94); som('baque', 2); treme(8); poeira(v.x, v.y + K.U * .5, K.U * 2.6, undefined, 620); await espera(ms(90));
    },
    // Se Eu Caio, Você Cai: a corda sai do Cemitério, laça o outro e puxa junto
    async caiJunto(K) {
      const a = K.A[0], g = gel(K.P) || K; if (!a) return; const V = ms(330), Q = ms(260), Z = ms(400), D = V + Q + Z, pt = curva(g, a, K.U * (g.x < a.x ? -1 : 1)); som('golpeSolta', 'investida'); fala(g.x - K.U * .2, g.y - K.U * 1.3, K.U * 1.9, 'VEM JUNTO!', 900, g.x > VW() / 2 ? -1 : 1);
      const dx = (g.x - a.x) * .5, dy = (g.y - a.y) * .5;
      cena(D, (cx, t) => { const u = eo(t / V), q = ei((t - V - Q) / Z), P0 = t < V ? pt(u) : [a.x + dx * q, a.y + dy * q], f = 1 - lim((q - .7) * 3.4), z = 1 - .8 * q; corda(cx, g, { x: P0[0], y: P0[1] }, K.U * .1, t < V ? K.U * .3 : K.U * .1 * (1 - lim((t - V) / ms(120))), f); if (t > V * .75) { cx.save(); tinta(cx); cx.globalAlpha = f; const r = mix(1.5, 1, eo((t - V * .75) / ms(200))); for (const [w, c] of [[K.U * .16, '#2e1a0a'], [K.U * .1, '#c79a56']]) { cx.lineWidth = w; cx.strokeStyle = c; cx.beginPath(); cx.ellipse(P0[0], P0[1], a.W * .6 * r * z, a.H * .2 * r * z, 0, 0, TAU); cx.stroke(); } cx.restore(); } });
      await espera(V); som('ferro', .3); tranco(a, dx * .06, dy * .06, 300); await espera(Q); som('golpeSolta', 'virar'); const { fim } = vai(a, k => [{ transform: `scale(${k.sx},${k.sy})` }, { transform: `translate(${dx}px,${dy}px) rotate(${dx > 0 ? 70 : -70}deg) scale(${k.sx * .2},${k.sy * .2})`, filter: 'brightness(.35)' }], Z, 'cubic-bezier(.6,0,.9,.6)'); await fim; som('baque', 2); treme(5, 200);
    },
    // O Troco na Mesma Moeda: o saco pesado atravessa a mesa; na nave, o cartão volta carimbado
    async troco(K) {
      const A = painel(K.P) || K, B = painel(K.Q); if (!B) return; const nave = K.id === 'naveReembolso', V = ms(430), l = K.U * (nave ? 1.3 : 1.35), pt = curva(A, B, K.U * (A.x < B.x ? -1.6 : 1.6)); som('golpeSolta', 'voo');
      if (nave) { const D = V + ms(820); cena(D, (cx, t) => { const u = lim(t / V), p = pt(eio(u)), s = some(t, D, ms(220)); objeto(cx, arte('cartao'), p[0], p[1], l, (1 - u) * TAU * 1.2, Math.min(1, u * 7) * s); carimbo(cx, 'REEMBOLSO', B.x, B.y, K.U * 1.9, lim((t - V - ms(70)) / ms(120)), s, { h: .34 }); }); await espera(V + ms(190)); som('carimbo'); treme(6); explosao(B.x, B.y, K.U * .8, 'arcano', 0, { peca: 'papel', np: 1.2, n: .5 }); await espera(ms(100)); return; }
      cena(V, (cx, t, u) => { const e = eio(u), h = Math.sin(Math.PI * u) * K.U * .9; for (let j = 3; j >= 0; j--) { const p = pt(Math.max(0, e - j * .04)); objeto(cx, arte('saco') || arte('porquinho'), p[0], p[1] - h, l * (1 + .3 * Math.sin(Math.PI * u)), u * 3.4, (j ? .14 : 1) * Math.min(1, u * 8)); } });
      await espera(V); som('golpeBate', 'terra', true); treme(9); explosao(B.x, B.y, K.U, 'terra', 0, { peca: 'moeda', np: 2.4, n: .7 }); gotas(B.x, B.y, K.U, 'moeda', 12, 1); await espera(ms(110));
    },
    // Quebraram o Cofrinho: o porquinho, a martelada, e as moedas voltam para casa
    async cofrinho(K) {
      const x = K.x, y = K.y + K.s * K.U * 1.2, l = K.U * 1.75, H = ms(360), S0 = ms(230), D = S0 + H; som('golpeSolta', 'baque'); let foi = 0;
      cena(D, (cx, t) => { const u = ei(t / S0), q = lim((t - S0) / H), h = alt('porquinho', l), g = q < .5 ? mix(-.5, -1.5, eo(q * 2)) : mix(-1.5, .15, ei((q - .5) * 2)); sombra(cx, x, y + h * .5, l * .55 * u, 1); objeto(cx, arte('porquinho'), x + (q > 0 ? Math.sin(t / 14) * 1.5 : 0), mix(y - K.U * 2.6, y, u), l, 0, Math.min(1, u * 5)); if (q > 0) { cx.save(); cx.translate(x + l * 1.05, y - h * .1); cx.rotate(g - Math.PI / 2 + .55); objeto(cx, arte('martelo'), K.U * 1, 0, K.U * 2.1, 0, Math.min(1, q * 6), true); cx.restore(); } if (t >= S0 && !foi) { foi = 1; som('quedinha'); } });
      await espera(D); som('golpeBate', 'terra', false); som('ferro', .4); treme(8); parte('porquinho', x, y, l, { n: 7 }); gotas(x, y, K.U, 'moeda', 12, .9); explosao(x, y, K.U * .7, 'luz', 0, { np: 0, n: .4 }); depois(120, () => mostra('papel' in (window.GOLPES_SVG || {}) ? 'papel' : 'cheque', ms(760), t => ({ x: x - K.U * .8, y: y - K.U * .5 - Math.sin(t / 90) * 3, l: K.U * .9, g: -.14, a: eo(t / ms(130)) }), 220));
      await espera(ms(90)); await rio({ x, y }, painel(K.P), PAL.divino, { D: 380, w: K.U, peca: 'moeda', n: 14 });
    },
    // Deixa que Eu Levo!: alguém salta da mão; na nave, a porta automática abre
    async deixa(K) {
      const v = vagas(K.P, 1)[0] || K, m = mao(K.P);
      if (K.id === 'navePorta') { const l = v.W * 1.25, h = alt('portanave', l), S0 = ms(220), A = ms(260), D = S0 + A + ms(620), im = () => arte('portanave'); som('golpeSolta', 'baque'); cena(D, (cx, t) => { const i0 = im(); if (!i0) return; const u = eo(t / S0), a = eio((t - S0) / A), s = some(t, D, ms(240)), y = v.y - h * .06; cx.save(); tinta(cx); cx.globalAlpha = u * s; cx.fillStyle = '#0c1420'; cx.fillRect(v.x - l / 2, y - h / 2, l, h); cx.restore(); soma(cx); cx.save(); cx.beginPath(); cx.rect(v.x - l / 2, y - h / 2, l, h); cx.clip(); luz(cx, v.x, y + h * .3, h * .8, '#bfe6ff', .9 * a * s); cx.restore(); cx.save(); tinta(cx); cx.globalAlpha = u * s; cx.beginPath(); cx.rect(v.x - l / 2, y - h / 2, l, h); cx.clip(); cx.drawImage(i0, v.x - l / 2, y - h / 2 - a * h * .94, l, h); cx.restore(); cx.save(); cx.globalAlpha = u * s; cx.lineWidth = l * .06; cx.strokeStyle = '#2b3342'; cx.strokeRect(v.x - l / 2, y - h / 2, l, h); cx.restore(); }); await espera(S0); som('bip'); mg('barra', .2); await espera(A * .8); await rio(m, v, PAL.arcano, { D: 260, w: K.U }); return; }
      som('marcar'); fala(v.x + (v.x > VW() / 2 ? -1 : 1) * K.U * 1.6, v.y - K.U * .8, K.U * 2.5, 'DEIXA QUE EU LEVO!', 950, v.x > VW() / 2 ? -1 : 1); await espera(ms(200)); som('golpeSolta', 'investida'); await rio(m, v, PAL.terra, { D: 330, w: K.U * 1.1, peca: 'pedra', n: 7 }); som('baque', 1); poeira(v.x, v.y + K.U * .5, K.U * 2.2, undefined, 520);
    },
    // Bateu o Cansaço: a bigorna do almoço em cima de cada um que atacou; na nave, o ponto bate de novo
    async cansaco(K) {
      const t0 = T.S().turno, L = cartas((K.ev.de || K.Q).monstros.filter(m => m && m.atacouEm === t0)), nave = K.id === 'naveHoraExtra'; if (!L.length) return; som('golpeCarga', 'terra', false);
      L.forEach((a, i) => depois(i * 110, () => { cai(nave ? 'relogioponto' : 'bigorna', a.x, a.y - a.H * .1, K.U * (nave ? 1.15 : 1.45), { C: 330, fica: 760, alto: 3.4, giro: nave ? 0 : .1, peso: nave ? 1 : 2, toca: nave ? () => { som('ferro', .5); depois(130, () => som('carimbo')); } : undefined }).then(() => { cede(a, i % 2 ? -6 : 6); for (const k of [-1, 1]) cena(ms(700), (cx, t, u) => { objeto(cx, arte('lagrima'), a.x + k * a.W * (.42 + .28 * u), a.t + a.H * (.16 - .2 * Math.sin(Math.PI * u * .8) + .3 * u * u), K.U * .26, k * -.5, Math.min(1, u * 6, (1 - u) * 4)); }); }); }));
      await espera(ms(330 + 380) + (L.length - 1) * ms(110));
    },
    // A Catraca da Ponte: trava no caminho e gira na passada; na nave, o cilindro conta o ar
    async catraca(K) {
      const a = K.atacante, M = K.M, B = painel(K.Q); if (K.id === 'naveOxigenio') { const l = K.U * .95; await cai('oxigenio', M.x, M.y, l, { fica: 1000, cor: '#8f97a5', toca: () => som('ferro', .6) }); if (a) { const N = lista(10, i => ({ at: i / 10 * .5, c: ac(-.8, .8) * K.U, v: i % 2, t: K.U * ac(.2, .36) })); cena(ms(760), (cx, t, u) => { tinta(cx); for (const b of N) { const q = (u - b.at) / .5; if (q <= 0 || q >= 1) continue; const p = curva(a, M, b.c)(eio(q)); solta(cx, 'bolha', b.v, p[0], p[1], b.t, 0, Math.min(1, q * 5, (1 - q) * 5)); } }); som('agua'); } await espera(ms(470)); return; }
      const l = K.U * 1.35, h = alt('catraca', l); await cai('catraca', M.x, M.y, l, { fica: 1040, toca: () => som('ferro', .7) });
      if (a) { const e = corpo(a); if (e) e.animate([{ transform: 'none' }, { transform: `translate(${(M.x - a.x) * .5}px,${(M.y - a.y) * .5}px)`, offset: .38, easing: 'ease-out' }, { transform: `translate(${(M.x - a.x) * .46}px,${(M.y - a.y) * .46}px) rotate(2deg)`, offset: .62 }, { transform: 'none' }], { duration: ms(760), easing: 'cubic-bezier(.4,.1,.3,1)', composite: 'add' }); depois(290, () => { som('ferro', .5); treme(4, 180); gotas(M.x, M.y - h * .2, K.U, 'moeda', 7, .7); }); }
      await espera(ms(320)); if (B) await rio(B, M, PAL.divino, { D: 330, w: K.U * .8, peca: 'moeda', n: 9 });
    },
    // Cuidado com a Cabeça!: a viga é baixa, e o grandão não viu; na nave, a rampa apita no limite de carga
    async cabeca(K) {
      const a = K.atacante, M = K.M, nave = K.id === 'naveLimite', l = K.U * (nave ? 1.7 : 3.2); som('golpeSolta', 'investida'); await cai(nave ? 'cargamax' : 'viga', M.x, M.y, l, { fica: 1500, alto: 2.2, giro: 0, peso: 1, cor: nave ? '#8f97a5' : undefined, toca: () => som(nave ? 'ferro' : 'baque', nave ? .5 : 1) });
      if (nave) { som('bip'); depois(140, () => som('bip')); depois(280, () => som('bip')); await espera(ms(260)); if (a) { tranco(a, 0, (M.y - a.y) * .12, 420); fala(a.x + (a.x > VW() / 2 ? -1 : 1) * K.U * 1.8, a.y, K.U * 2.1, 'PESO ACIMA DO LIMITE', 900, a.x > VW() / 2 ? -1 : 1); } await espera(ms(420)); return; }
      if (!a || !a.el) { await espera(ms(200)); return; } await investe(a, { x: M.x, y: M.y }, () => { som('golpeBate', 'terra', false); treme(9); gotas(M.x, M.y, K.U, 'pedra', 9, .7); explosao(M.x, M.y - K.s * K.U * .2, K.U * .6, 'terra', 0, { n: .4, np: .3 }); const s = M.x > VW() / 2 ? -1 : 1; cena(ms(640), (cx, t) => { const u = eo(t / ms(110)); letra(cx, 'TOC!', M.x + s * K.U * 1.5, M.y - K.U * .7, K.U * .95 * (.5 + .5 * u), -.12 * s, '#fff1c9', '#7a2d0c', u * some(t, ms(640), ms(200)), FONTE); }); }); depois(300, () => tonto(a)); await espera(ms(320));
    },
    // Só Mais Cinco Minutinhos: a ampulheta vira, e quem tinha ido embora volta para a cama; na nave, a cápsula de fuga
    async cincoMinutos(K) {
      const g = gel(K.P) || K, v = vagas(K.P, 1)[0] || K; if (K.id === 'naveCapsula') { const S0 = ms(230), V = ms(560), D = S0 + V + ms(520), l = K.U * 1.25, pt = curva({ x: g.x, y: g.y - K.U }, v, K.U * (g.x > v.x ? 1.8 : -1.8)); som('golpeCarga', 'fogo', false); mg('sai'); cena(D, (cx, t) => { const u = eo(t / S0), q = eio((t - S0) / V), p = t < S0 ? [g.x, mix(g.y, g.y - K.U, u)] : pt(q), z = pt(Math.min(1, q + .02)), an = q > 0 && q < 1 ? Math.atan2(z[1] - p[1], z[0] - p[0]) * .25 : 0, s = some(t, D, ms(260)); sombra(cx, p[0], v.y + K.U * .6, l * .5 * q, s); if (q > 0 && q < 1) { soma(cx); luz(cx, p[0], p[1] + K.U * .7, K.U * .7, '#ffb35a', .8); } objeto(cx, arte('capsula'), p[0], p[1], l * (.5 + .5 * u), an, u * s); }); await espera(S0 + V); som('ferro', .6); treme(7); vapor(v.x, v.y + K.U * .4, K.U * 1.8, '#eef4f8', ms(900), { n: 16, a: .65, sobe: .5, abre: 1.8 }); await espera(ms(200)); return; }
      const G = ms(420), D = G + ms(620), l = K.U * 1.35, x = g.x, y = g.y - K.U * .2; som('magia'); mg('volta', 1.15); cena(D, (cx, t) => { const u = eo(t / ms(160)), q = eio((t - ms(120)) / G), s = some(t, D, ms(220)); soma(cx); luz(cx, x, y, K.U * 1.3, OURO, .5 * u * s); objeto(cx, arte('ampulheta'), x, y, l * (.5 + .5 * u), q * Math.PI, u * s); }); fala(v.x + (v.x > VW() / 2 ? -1 : 1) * K.U * 1.5, v.y - K.U * .8, K.U * 2.2, 'só mais cinco...', 1100, v.x > VW() / 2 ? -1 : 1); await espera(G + ms(40)); som('marcar'); await rio(g, v, PAL.divino, { D: 380, w: K.U * 1.1, peca: 'pena', n: 12 });
    },
    // O Eco da Torre: o Truque dele bate na parede e volta repetido, cada vez mais perto de você
    async eco(K) {
      const a = K.ativada || K.A[0]; if (!a) return; som('magia'); if (K.id === 'naveEco') mostra('antena', ms(1150), t => { const u = eo(t / ms(180)); return { x: K.x, y: K.y + K.s * K.U * .9, l: K.U * 1.4 * (.5 + .5 * u), g: Math.sin(t / 60) * .03, a: u }; }, 220);
      const M = { x: K.x, y: K.y + K.s * K.U * .4 }; ondas(a, M, K.U * 1.1, '#cfd9ff', { n: 4, V: 700 }); if (a.el) for (let i = 0; i < 2; i++) depois(i * 170, () => { som('marcar'); fantasma(a, K, { D: 520, a: .7 - i * .25, sai: 260, alto: .4 }); }); await espera(ms(720)); som('acerto'); explosao(K.x, K.y, K.U * .8, 'arcano', 0, { n: .6, np: .6 }); await espera(ms(90));
    },
    // Cópia Pirata: a imagem dele atravessa a mesa tremida e ganha o carimbo; na nave, o tubo do laboratório enche
    async pirata(K) {
      const a = K.invocado || K.A[0], v = vagas(K.P, 1)[0]; if (!a || !v) return; const nave = K.id === 'naveClone', l = v.W * 1.5, h = alt('clone', l);
      if (nave) { const D = ms(1400); som('agua'); cena(D, (cx, t) => { const u = eo(t / ms(220)), s = some(t, D, ms(280)); soma(cx); luz(cx, v.x, v.y, l * .9, '#59e0c8', .5 * u * s); objeto(cx, arte('clone'), v.x, v.y + (1 - u) * K.U * .8, l, 0, u * s * .92); }); vapor(v.x, v.y + h * .3, K.U * 1.2, '#b8f0e4', ms(1200), { n: 12, a: .4, sobe: 1.3 }); }
      som('magia'); fantasma(a, v, { D: 620, a: .82, filtro: nave ? 'hue-rotate(110deg) saturate(.7) brightness(1.15)' : 'saturate(.35) contrast(1.15) brightness(1.1)', sai: 320, tam: v.H / a.H * .98 }); if (!nave) depois(80, () => fantasma(a, { x: v.x + 7, y: v.y - 5 }, { D: 640, a: .35, filtro: 'hue-rotate(150deg) saturate(1.4)', sai: 240 }));
      await espera(ms(640)); som('carimbo'); treme(5, 200); const D = ms(820); cena(D, (cx, t) => carimbo(cx, nave ? 'CLONE' : 'CÓPIA', v.x, v.y, K.U * 1.35, lim(t / ms(90)), some(t, D, ms(260)))); await espera(ms(130));
    },
    // Com Pressa Sai Malfeito: três marteladas correndo, dois remendos, e a carta fica torta
    async pressa(K) {
      const a = K.invocado || K.A[0]; if (!a) return; const P0 = ms(120), l = K.U * 1.35, D = P0 * 3 + ms(120); cena(D, (cx, t) => { const i = Math.min(2, Math.floor(t / P0)), q = lim((t - i * P0) / P0), g = q < .55 ? mix(-1, .2, ei(q / .55)) : mix(.2, -1, (q - .55) / .45), k = i % 2 ? -1 : 1; cx.save(); cx.translate(a.x + k * a.W * .75, a.y + (i - 1) * a.H * .2); cx.scale(-k, 1); cx.rotate(g); objeto(cx, arte('martelo'), l * .42, 0, l, 0, some(t, D, ms(100))); cx.restore(); });
      for (let i = 0; i < 3; i++) setTimeout(() => { som('ferro', .35); gotas(a.x, a.y + (i - 1) * a.H * .2, K.U * .8, naNave() ? 'parafuso' : 'prata', 4, .6, 460); }, i * P0 + P0 * .55); await espera(P0 * 3); const R = ms(980); [[-.2, -.2, -.5], [.18, .16, .6]].forEach(([x, y, g], i) => depois(i * 110, () => { som('carimbo'); mostra('remendo', R, t => { const u = ei(t / ms(110)); return { x: a.x + x * a.W, y: a.y + y * a.H, l: a.W * .8 * mix(1.8, 1, u), g, a: u }; }, 280); })); await espera(ms(240)); treme(4, 180); cede(a, 7); await espera(ms(200));
    },
    // A Emboscada do Cavaleiro Negro: a cortina de sombra se abre e a lâmina aparece ao lado do seu mais forte
    async cavaleiro(K) {
      const b = forteDe(K.P), f = fila(K.P, 'monstros'); if (!b || !f) return; const D = ms(1150), l = K.U * 2.3, s = b.x > VW() / 2 ? -1 : 1; mg('facas', .35); veu({ ...f, W: f.W * 1.15, H: K.U * 3.6 }, '#0b0714', D + ms(150), .72); vapor(b.x, b.b, b.W * 2.4, '#1c1030', D, { n: 24, a: .8, sobe: 1, abre: 1.6 });
      cena(D, (cx, t) => { const u = eio((t - ms(200)) / ms(330)), z = some(t, D, ms(240)); if (u <= 0) return; soma(cx); luz(cx, b.x, b.y, b.W * 1.5, '#8c1f3a', .5 * u * z); objeto(cx, arte('espada'), b.x + s * b.W * .72, mix(b.b + K.U, b.y - K.U * .15, u), l, -Math.PI / 2, u * z); });
      await espera(ms(420)); som('golpeCarga', 'trevas', false); const k = corpo(b); if (k) k.animate([{ transform: 'none', filter: 'brightness(1)' }, { transform: 'translateY(-8px) scale(1.07)', filter: 'brightness(.62)', offset: .4 }, { transform: 'none', filter: 'brightness(1)' }], { duration: ms(640), easing: 'ease-in-out' }); await espera(ms(380));
    },
    // Apagaram as Velas: as velas acendem em volta da mesa, alguém sopra, e fica todo mundo no escuro
    async velas(K) {
      const c = centro(K), n = 9, rx = Math.min(VW() * .26, K.U * 5), ry = K.U * 1.5, A = ms(380), S = ms(420), D = A + S + ms(620); mg('ritual'); depois(380, () => mg('vento', .7));
      cena(D, (cx, t) => { for (const tras of [1, 0]) for (let i = 0; i < n; i++) { const an = i / n * TAU + .35, sy = Math.sin(an); if ((sy < 0) !== !!tras) continue; const q = eo((t - i * ms(22)) / ms(160)); if (q <= 0) continue; const x = c.x + Math.cos(an) * rx, y = c.y + sy * ry, h = K.U * .95, off = t > A + (x - c.x + rx) / (rx * 2) * S, z = q * some(t, D, ms(300)); if (!off) { soma(cx); luz(cx, x, y - h * .6, K.U * .55 * (1 + .08 * Math.sin(t / 70 + i)), '#ffb23a', .6 * z); } objeto(cx, arte(off ? 'velaoff' : 'vela'), x, y - h * .34, h * .46 * (.6 + .4 * q), 0, z); } });
      const B = lista(14, i => ({ at: i / 14, v: i & 3, dy: ac(-1, 1) * ry })); cena(A + S + ms(500), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - A - b.at * S * .4) / ms(620); if (q <= 0 || q >= 1) continue; nuvem(cx, mix(c.x - rx * 1.4, c.x + rx * 1.4, q), c.y + b.dy * (.6 + q * .5), K.U * (.5 + .5 * q), '#cdd6e6', .34 * Math.sin(Math.PI * q), q * 3, b.v); } });
      depois(560, () => veu({ x: VW() / 2, y: VH() / 2, W: VW() * 1.35, H: VH() * 1.2 }, '#05060e', ms(1050), .82)); await espera(A + S + ms(160));
    },
    // Troca de Figurinhas: as duas cartas se cruzam no meio da mesa, cada uma vira a do outro
    async figurinhas(K) {
      const a = K.invocado || K.A[0], L = K.P.monstros.filter(Boolean), v = m => window.Motor.valorMonstro(m), b = L.length && cartas([[...L].sort((x, y) => v(x) - v(y))[0]])[0]; if (!a || !b) return; const D = ms(760); som('golpeSolta', 'virar'); mostra('figurinha', D + ms(200), t => { const u = eo(t / ms(180)), c = centro(K); return { x: c.x, y: c.y, l: K.U * 1.25 * (.5 + .5 * u), g: Math.sin(t / 90) * .12, a: u * .95 }; }, 260);
      const ida = (o, d, k) => vai(o, g => lista(11, i => { const u = i / 10, e = eio(u), h = Math.sin(Math.PI * u) * k * K.U * 1.6; return { transform: `translate(${(d.x - o.x) * e + h}px,${(d.y - o.y) * e}px) rotate(${180 * e}deg) scale(${g.sx * (1 + .16 * Math.sin(Math.PI * u))},${g.sy * (1 + .16 * Math.sin(Math.PI * u))})`, offset: u }; }), D, 'linear', true).fim; await Promise.all([ida(a, b, 1), ida(b, a, -1)]); som('acerto'); treme(4, 180);
    },
    // Cheque Sem Fundo: o cheque cai em cima do Truque dele, e o carimbo do banco avisa
    async cheque(K) {
      const a = K.ativada || K.A[0]; if (!a) return; const C = ms(240), D = C + ms(980), l = K.U * 2.6; mg('abre'); cena(D, (cx, t) => { const u = eo(t / C), s = some(t, D, ms(240)); objeto(cx, arte('cheque'), a.x + (1 - u) * K.U * 1.4, mix(a.y - K.U * 1.6, a.y, u), l * (1.25 - .25 * u), (1 - u) * .7 - .06, Math.min(1, u * 2) * s); carimbo(cx, 'SEM FUNDO', a.x + K.U * .1, a.y, K.U * 1.95, lim((t - C - ms(120)) / ms(110)), s, { h: .32, giro: -.14 }); }); await espera(C + ms(230)); som('carimbo'); treme(7); await espera(ms(330));
    },
    // A Herança do Baú: o testamento desce do Cemitério, com o lacre, e o baralho entrega a parte de cada um
    async heranca(K) {
      const g = gel(K.P) || K, b = baralho(K.P) || K, x = mix(g.x, VW() / 2, .3), y = mix(g.y, VH() / 2, .3), l = K.U * 2, D = ms(1250), h = alt('pergaminho', l); mg('abre'); cena(D, (cx, t) => { const im = arte('pergaminho'); if (!im) return; const u = eo(t / ms(260)), s = some(t, D, ms(240)), q = lim((t - ms(330)) / ms(110)); sombra(cx, x, y + h * .5, l * .5, u * s); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 3) * s; cx.translate(x, y); cx.scale(1, .16 + .84 * u); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); if (q > 0) { const r = K.U * .3 * mix(2, 1, ei(q)); cx.save(); tinta(cx); cx.globalAlpha = q * s; cx.translate(x + l * .2, y + h * .26); cx.lineJoin = 'round'; cx.lineWidth = r * .14; cx.strokeStyle = '#3d0a08'; for (const k of [-1, 1]) { cx.fillStyle = '#8e1d18'; cx.beginPath(); cx.moveTo(k * r * .1, r * .4); cx.lineTo(k * r * .75, r * 1.7); cx.lineTo(k * r * .34, r * 1.5); cx.lineTo(k * r * .05, r * 1.75); cx.closePath(); cx.fill(); cx.stroke(); } cx.beginPath(); for (let i = 0; i <= 20; i++) { const an = i / 20 * TAU, z = r * (1 + .07 * Math.sin(i * 2.9)); cx.lineTo(Math.cos(an) * z, Math.sin(an) * z); } cx.closePath(); cx.fillStyle = '#c42f26'; cx.fill(); cx.stroke(); cx.fillStyle = '#e4685c'; cx.beginPath(); cx.arc(0, 0, r * .56, 0, TAU); cx.fill(); cx.restore(); } }); await espera(ms(430)); som('carimbo'); treme(4, 160); await espera(ms(110)); for (let i = 0; i < 2; i++) { const r = rio({ x, y }, b, PAL.divino, { D: 330, w: K.U * .9, peca: 'moeda', vira: i ? -1 : 1, n: 8 }); if (i) await r; else await espera(ms(90)); }
    },
    // A Caixa-Preta: cai, apita duas vezes, e a gravação vai para o baralho
    async caixaPreta(K) { const x = K.x, y = K.y + K.s * K.U * 1.1, l = K.U * 1.6; await cai('caixapreta', x, y, l, { fica: 980, cor: '#8f97a5', toca: () => som('ferro', .6) }); som('bip'); depois(150, () => som('bip')); fala(x + (x > VW() / 2 ? -1 : 1) * K.U * 1.9, y - K.U * .5, K.U * 2.2, 'quem mexeu no ar?', 900, x > VW() / 2 ? -1 : 1); await espera(ms(260)); for (let i = 0; i < 2; i++) { const r = rio({ x, y }, baralho(K.P), PAL.arcano, { D: 330, w: K.U * .9, peca: 'parafuso', vira: i ? -1 : 1, n: 6 }); if (i) await r; else await espera(ms(90)); } },
    // Airbag: enche num instante na frente de você, e a pancada afunda sem machucar
    async airbag(K) {
      const a = K.atacante, M = K.M, l = K.U * 3, S0 = ms(170), D = S0 + ms(1150); let bate = -1; const t0 = performance.now(); som('golpeSolta', 'baque'); mg('vento', .6); vapor(M.x, M.y, K.U * 1.6, '#f2f6fa', ms(700), { n: 12, a: .5, sobe: .5, abre: 2 });
      cena(D, (cx, t) => { const u = eo(t / S0), q = bate < 0 ? 0 : Math.sin(lim((t - bate) / ms(340)) * Math.PI) * .22, m = ei((t - D + ms(420)) / ms(420)), im = arte('airbag'), h = alt('airbag', l); if (!im) return; sombra(cx, M.x, M.y + h * .5, l * .5 * u, 1 - m); cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, u * 3) * (1 - lim((m - .6) * 2.5)); cx.translate(M.x, M.y + K.s * q * K.U * -.8); cx.scale((.2 + .8 * u) * (1 + q * .6) * (1 + m * .12), (.2 + .8 * u) * (1 - q) * (1 - m * .7)); cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); }); await espera(S0 + ms(40)); if (a && a.el) await investe(a, M, () => { bate = performance.now() - t0; som('baque', 1); som('golpeSolta', 'baque'); treme(5, 260); }); else await espera(ms(200)); await espera(ms(190));
    },

    /* ================= cenas antigas que mudaram de efeito nesta versão ================= */
    // Baú Falso: agora ele fica: cai na casa vazia, abre a boca e vira Personagem
    async bauFica(K) {
      const v = vagas(K.P, 1)[0] || K.M, l = K.U * 2.1, S0 = ms(240), D = S0 + ms(900), hb = l * 190 / 280, ht = l * 150 / 280; som('golpeSolta', 'baque'); let deu = 0;
      cena(D, (cx, t) => { const u = ei(t / S0), s = some(t, D, ms(220)), T0 = t - S0, abre = T0 < 0 ? 0 : T0 < ms(330) ? eo(T0 / ms(170)) : T0 < ms(410) ? 1 - eo((T0 - ms(330)) / ms(80)) : .28 * Math.abs(Math.sin((T0 - ms(410)) / ms(70))) * lim(1 - (T0 - ms(410)) / ms(420)), y = mix(v.y - K.U * 3.4, v.y, u); sombra(cx, v.x, v.y + hb * .72, l * .6 * u, s); objeto(cx, arte('baubase'), v.x, y + hb * .32, l, 0, Math.min(1, u * 4) * s); cx.save(); cx.translate(v.x - l * .42, y - hb * .08); cx.rotate(-abre * .8); objeto(cx, arte('bautampa'), l * .42, -ht * .42 - abre * l * .06, l, 0, Math.min(1, u * 4) * s); cx.restore(); if (T0 > ms(400) && !deu) { deu = 1; som('mordida'); treme(8); gotas(v.x, v.y, K.U, 'moeda', 7, .7); } });
      await espera(S0); som('baque', 2); treme(5, 200); poeira(v.x, v.y + hb * .6, l * 1.2, '#8a7352', 600); await espera(ms(520));
    },
    // A Carruagem Estressada: a lhama leva o atacante na boleia, de volta para a mão do dono
    async carruagemLeva(K) {
      const a = K.atacante || K.A[0]; if (!a) return; const s = K.meu ? 1 : -1, D = ms(680), l = K.U * 2.7, x0 = s > 0 ? -l * 2 : VW() + l * 2, x1 = s > 0 ? VW() + l * 2.4 : -l * 2.4, pa = lim((a.x - x0) / (x1 - x0)), H = mao(K.Q), B = lista(34, i => ({ at: i / 34, r: K.U * ac(.45, .95), k: i & 3 })); mg('vento', .5); som('investida');
      cena(D + ms(650), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - b.at * D) / ms(560); if (q <= 0 || q >= 1) continue; nuvem(cx, mix(x0, x1, b.at) - s * l * .8, a.y + K.U * .62 - q * K.U * .6, b.r * (.5 + q), '#b8a182', .6 * (1 - q), b.k + q, b.k); } });
      cena(D, (cx, t, u) => { const x = mix(x0, x1, u), y = a.y - Math.abs(Math.sin(u * 22)) * K.U * .16, g = Math.sin(u * 22) * .05; cx.save(); cx.translate(x, y); cx.scale(s, 1); sombra(cx, -l * .4, K.U * .78, l * 1.3, .8); objeto(cx, arte('carroca'), -l * .98, K.U * .14 + Math.sin(u * 30) * 3, l * 1.05, -g * .8, 1); objeto(cx, arte('lhamabranca'), 0, 0, l, g, 1); cx.restore(); });
      await espera(D * pa); som('golpeBate', 'terra', true); treme(11, 320); explosao(a.x, a.y, K.U * .8, 'terra', 0, { peca: 'pena', np: 1.3, n: .6 }); const V = ms(460), dx = s * K.U * 2.6, tx = H.x - a.x, ty = H.y - a.y; const { fim } = vai(a, g => [{ transform: `scale(${g.sx},${g.sy})` }, { transform: `translate(${dx}px,${-K.U * .9}px) rotate(${s * 40}deg) scale(${g.sx * 1.06},${g.sy * 1.06})`, offset: .42, easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: `translate(${tx}px,${ty}px) rotate(${s * 180}deg) scale(${g.sx * .6},${g.sy * .6})`, opacity: .2 }], V, 'cubic-bezier(.2,.7,.4,1)'); await fim;
    },
    // Reforços da Guilda: a trombeta chama, e os escudos se fecham na casa de quem chega
    async reforcoChega(K) {
      const v = vagas(K.P, 1)[0] || K.M, b = baralho(K.P) || K, l = K.U * 1.75, S0 = ms(270), D = S0 + ms(760), e = K.x > VW() / 2; som('sino', 523, .5); som('torcida', .25); mostra('trombeta', ms(820), t => { const u = eo(t / ms(160)); return { x: K.x, y: K.y + K.s * K.U * .9, l: K.U * 1.9 * (.5 + .5 * u), g: (e ? .2 : -.2) + Math.sin(t / 24) * .02, a: u }; }, 200); await espera(ms(200)); await rio(b, v, PAL.divino, { D: 330, w: K.U * 1.1, peca: 'pena', n: 9 }); som('golpeSolta', 'investida');
      cena(D, (cx, t) => { const u = ei(t / S0), s = some(t, D, ms(280)); for (const k of [-1, 1]) for (let j = 2; j >= 0; j--) objeto(cx, arte('escudo'), v.x + k * mix(K.U * 4, K.U * .62, u) + k * j * K.U * .35 * (1 - u), v.y + K.s * K.U * .45, l, k * (1 - u) * 1.4, (j ? .2 * (1 - u) : 1) * s * Math.min(1, t / ms(60))); }); await espera(S0); mg('barra', .13); treme(6); gotas(v.x, v.y, K.U, 'prata', 9, .7); await espera(ms(110));
    },
    // Escudo Arcano: o coração de cristal cobre a sua Paciência, e o baralho dá uma carta
    async escudoPaciencia(K) {
      const B = painel(K.P) || K.M, l = K.U * 2.6, S0 = ms(260), D = S0 + ms(1050); som('magia'); rio(K, B, PAL.luz, { D: 260, w: K.U, peca: 'coracao', n: 9 }); cena(D, (cx, t) => { const u = eo((t - ms(120)) / S0), s = some(t, D, ms(320)); if (u <= 0) return; soma(cx); luz(cx, B.x, B.y, l * .85 * u, '#ff8db2', .6 * s); objeto(cx, arte('coracao'), B.x, B.y, l * (.45 + .55 * u), 0, u * s * .94); }); await espera(S0 + ms(150)); mg('barra', 0); for (let i = 0; i < 2; i++) cena(ms(640 + i * 150), (cx, t, u) => { soma(cx); anel(cx, B.x, B.y, l * (.42 + (.35 + i * .16) * eo(u)), K.U * .16 * (1 - u), i % 2 ? '#ffd6e2' : '#ff8db2', .8 * (1 - u), .92); }); await espera(ms(260));
    },
    // A Cela da Masmorra: a grade cai em volta do atacante e fica: ele perde a vez
    async celaFica(K) {
      const a = K.atacante || K.A[0]; if (!a) return; const l = a.W * 1.75, C = ms(250), D = C + ms(1150), im = () => arte('grade'), h = alt('grade', l); mg('espadas'); cena(D, (cx, t) => { const u = ei(t / C), s = some(t, D, ms(320)), z = t > C ? Math.sin((t - C) / 17) * 2.4 * lim(1 - (t - C) / ms(230)) : 0; sombra(cx, a.x, a.y + h * .46, l * .6 * u, s); objeto(cx, im(), a.x + z, mix(a.y - K.U * 4.4, a.y, u), l, 0, Math.min(1, u * 5) * s); const q = lim((t - C - ms(170)) / ms(130)); if (q > 0) objeto(cx, arte('corrente'), a.x + l * .34, a.y + h * .2, K.U * .95 * mix(1.8, 1, ei(q)), .12, q * s); });
      await espera(C); som('ferro'); treme(9); poeira(a.x, a.y + h * .44, l * 1.2, '#7d766a', 700); tranco(a, 0, 6, 260); await espera(ms(300)); som('ferro', .5); await espera(ms(220));
    },
    // A Muralha da Guilda: sobe na frente da fileira, e no vão das pedras cresce coração em vez de limo
    async muralhaCura(K) {
      const f = fila(K.P, 'monstros'), B = painel(K.P); if (!f) return; const H = K.U * 1.6, L = H * 640 / 240, n = Math.ceil(f.W * 1.04 / L), W = f.W * 1.06 / n, base = K.meu ? f.t + K.U * .3 : f.b + K.U * 1.1, S0 = ms(300), D = S0 + ms(1100), N = lista(14, i => ({ x: f.x + ((i + .5) / 14 - .5) * f.W + ac(-.2, .2) * K.U, y: base - H * ac(.15, .85), at: S0 + i * ms(22), t: K.U * ac(.24, .38), v: i % 3 })); mg('muro'); poeira(f.x, base, f.W * 1.1, '#a08a68', 1100); treme(5, 420);
      cena(D, (cx, t) => { const im = arte('muro'), u = 1 - Math.pow(1 - lim(t / S0), 3), s = t > D - ms(360) ? ei((t - D + ms(360)) / ms(360)) : 0; tinta(cx); cx.save(); cx.beginPath(); cx.rect(f.l - 60, base - H * 1.3, f.W + 120, H * 1.3); cx.clip(); cx.globalAlpha = 1 - s * .4; if (im) for (let i = 0; i < n; i++) cx.drawImage(im, f.x - W * n / 2 + i * W, base - H * (u - s), W + 1, H); cx.restore(); for (const c of N) { const q = eo((t - c.at) / ms(170)); if (q > 0) { tinta(cx); solta(cx, 'coracao', c.v, c.x, c.y + s * H, c.t * q, Math.sin(c.x) * .2, q * (1 - s)); } } }); await espera(S0 + ms(330)); som('magia'); await rio({ x: f.x, y: base - H * .5 }, B, PAL.luz, { D: 340, w: K.U, peca: 'coracao', n: 10 });
    },
    // Escudo de Energia!: a cúpula de hexágonos cobre a sua Paciência e guarda a pancada
    async domoCura(K) {
      const M = painel(K.P) || K.M, S0 = ms(260), D = S0 + ms(1050), R = K.U * 1.75, P = PAL.gelo, H = []; som('magia'); for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const r = R * .17, x = i * r * 1.74 + (j & 1 ? r * .87 : 0), y = j * r * 1.5, d = Math.hypot(x, y * 1.5); if (d < R * .97) H.push([x, y, r * .92, d / R]); }
      cena(D, (cx, t) => { const u = eo(t / S0), f = some(t, D, ms(320)), h = lim((t - S0) / ms(520)); cx.save(); cx.translate(M.x, M.y); cx.scale(u, u * .92); soma(cx); luz(cx, 0, 0, R * 1.15, P.forte, .34 * f); for (const [x, y, r, d] of H) { const a = (.24 + .4 * d + (h > 0 && h < 1 ? Math.max(0, 1 - Math.abs(d - (1 - h)) * 3) * .7 : 0)) * f; cx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + Math.PI / 6; cx.lineTo(x + Math.cos(an) * r, y * 1.02 + Math.sin(an) * r); } cx.closePath(); cx.fillStyle = rgba(P.forte, a * .38); cx.fill(); cx.lineWidth = 1.6; cx.strokeStyle = rgba(P.claro, a); cx.stroke(); } cx.lineWidth = K.U * .06; cx.strokeStyle = rgba('#eefaff', .75 * f); cx.beginPath(); cx.ellipse(0, 0, R, R * .68, 0, 0, TAU); cx.stroke(); cx.restore(); }); await espera(S0 + ms(330)); mg('barra', .1); await espera(ms(140));
    },
    // Manutenção Programada: a placa cai em cima do atacante, ele fica parado, e o serviço rende Combustível
    async manutencaoFica(K) {
      const a = K.atacante || K.A[0]; if (!a) return; const l = K.U * 1.9; await cai('placa', a.x, a.y, l, { fica: 1150, cor: '#8f97a5', giro: .35, toca: () => som('ferro', .6) }); tranco(a, 0, 6, 260); gotas(a.x, a.y, K.U, 'parafuso', 8, .8); await espera(ms(240)); const B = painel(K.P), pn = B && B.el.closest('.meu-info, .op-cab'), c = pn && pn.querySelector('.cap-comb'); await rio(a, (c && caixa(c)) || B, PAL.divino, { D: 330, w: K.U * .8, peca: 'parafuso', n: 6 });
    },
  });

  /* ================= os temas da mesa de 3 e 4 pessoas (v171) ================= */
  Object.assign(CENA, {
    // Bomba de Fumaça: a nuvem abre na frente do alvo, o golpe entra nela e não acha ninguém
    async fumaca(K) {
      const M = K.M, S0 = ms(240), D = S0 + ms(1150), N = lista(16, i => ({ a: i / 16 * TAU + ac(-.2, .2), d: K.U * ac(.15, 1.25), r: K.U * ac(.7, 1.15), g: ac(-.5, .5), v: i % 4, at: ac(0, .35) }));
      som('golpeSolta', 'voo'); mg('sai'); cena(D, (cx, t) => { const s = some(t, D, ms(520)); tinta(cx); for (const n of N) { const u = eo(lim((t / S0 - n.at) / .9)); nuvem(cx, M.x + Math.cos(n.a) * n.d * (u + t / D * .3), M.y + Math.sin(n.a) * n.d * .62 * u - t / D * K.U * .25, n.r * (.35 + .65 * u), '#c9c4b8', .85 * u * s, n.g * (1 + t / D), n.v); } });
      await espera(S0 + ms(90)); const a = K.atacante; if (a && a.el) await investe(a, M, () => { som('baque', .5); poeira(M.x, M.y, K.U * 1.6, '#d8d3c6', 520); }); await espera(ms(240));
    },
    // Arremesso de Ônibus: vem girando pela mesa e para em cima de quem você escolheu
    async onibus(K) {
      const a = K.A[0]; if (!a) return; const V = ms(560), l = K.U * 2.7, h = alt('onibus', l), e = a.x < K.x ? -1 : 1; som('golpeSolta', 'investida'); if (a.c) marcarFim(a.c.uid, 'desmorona', 'terra');
      cena(V, (cx, t, u) => { const k = ei(u), y = mix(K.y, a.y, k) - Math.sin(Math.PI * u) * K.U * 2.4, x = mix(K.x, a.x, k); sombra(cx, x, mix(K.y, a.y, k) + K.U * .5, l * .4, .7); cx.save(); cx.translate(x, y); if (e < 0) cx.scale(-1, 1); objeto(cx, arte('onibus'), 0, 0, l * mix(.5, 1, eo(u * 1.6)), (1 - eo(u)) * -4.6, Math.min(1, u * 9)); cx.restore(); });
      await espera(V); som('baque', 1.6); treme(9, 320); explosao(a.x, a.y, K.U * 1.2, 'terra', 1, { np: 1.2 }); poeira(a.x, a.y + h * .3, l * 1.2, '#a48b69', 700);
      cena(ms(620), (cx, t, u) => objeto(cx, arte('onibus'), a.x, a.y - Math.sin(Math.min(1, u * 2.4) * Math.PI) * K.U * .22, l, .1 * (1 - u), 1 - ei((u - .5) * 2))); await espera(ms(260));
    },
    // Lámen e lanche: a comida assenta na mesa, solta vapor e vira Paciência
    async comida(K) {
      const n = K.id === 'ninLamen' ? 'tigela' : 'sanduiche', x = K.x, y = K.y + K.s * K.U * .4, l = K.U * 1.6, B = painel(K.P), T0 = ms(230), D = T0 + ms(1050); som('golpeSolta', 'baque');
      cena(D, (cx, t) => { const u = ei(lim(t / T0)), s = some(t, D, ms(280)); sombra(cx, x, y + l * .4, l * .5 * u, s); if (n === 'tigela') for (let i = 0; i < 3; i++) { const q = (t / ms(900) + i / 3) % 1; nuvem(cx, x + (i - 1) * l * .2 + Math.sin(q * 5 + i) * l * .05, y - l * (.3 + q * .6), l * (.12 + q * .16), '#f3eee2', .4 * Math.sin(Math.PI * q) * s * u, q, i); } objeto(cx, arte(n), x, mix(y - l * 1.1, y, u), l, 0, Math.min(1, t / ms(90)) * s); });
      await espera(T0); som('baque', .5); await espera(ms(260)); if (!B) return; await rio({ x, y: y - l * .2 }, B, PAL.luz, { D: 420, w: K.U * 1.1, peca: 'coracao', n: 14, larg: .62 }); explosao(B.x, B.y, K.U * .8, 'luz', 0, { peca: 'coracao', np: 1.1, n: .4 });
    },
  });
  // as fichas dos temas chegam numa nuvem de fumaça
  const fichasAntes = CENA.fichas;
  CENA.fichas = async K => {
    if (!['clone', 'robozinho'].includes(K.c.qualFicha || (K.h && K.h.qualFicha))) return fichasAntes(K);
    const L = vagas(K.P, 2); som('golpeSolta', 'voo'); L.forEach((v, i) => setTimeout(() => { mg('sai'); poeira(v.x, v.y + K.U * .2, K.U * 2, '#d8d3c6', 700); const N = lista(8, j => ({ a: j / 8 * TAU, r: K.U * ac(.45, .75), v: j % 4 })), D = ms(760); cena(D, (cx, t, u) => { tinta(cx); for (const n of N) nuvem(cx, v.x + Math.cos(n.a) * K.U * .6 * eo(u), v.y + Math.sin(n.a) * K.U * .5 * eo(u), n.r * (.4 + .7 * eo(u)), '#ddd8cc', .85 * (1 - ei(u)), u * .4, n.v); }); }, i * ms(140)));
    await espera(ms(420));
  };

  /* ================= que cena cada carta usa ================= */
  Object.assign(MAGIA, {
    histMapa: 'mapa', histCardapio: 'cardapio', naveMaquina: 'cardapio', histNinhada: 'fichas', histGuardas: 'fichas', naveDrones: 'fichas', histBarril: 'bomba', navePanela: 'bomba', histTudoNada: 'tudoNada', histMaisUma: 'bis', navePiloto: 'bis', histFaxina: 'faxina', histBazar: 'bazar', naveSucata: 'bazar',
    histEncomenda: 'pombo', histSilencio: 'psiu', histCaraCoroa: 'nadaAinda', histDivide: 'divide', histTrazMais: 'cadeira', histFerias: 'ferias', naveFolga: 'ferias', histImitacao: 'imitar', histQuedaBraco: 'quedaBraco', histMartelo: 'equiparNovo', histCapa: 'equiparNovo', histUniao: 'uniao', histFechadura: 'fechadura', naveRadio: 'fechadura',
    histAmigoSecreto: 'embrulhos', histGrupo: 'grupo', histGrita: 'grita', histTelhado: 'telhado', histEsqueceu: 'esqueceu',
    histErrou: 'desvia', naveRota: 'desvia', histTambemQuero: 'tambem', histXarope: 'xarope', histMexeu: 'familiaTodos', histCaiJunto: 'caiJunto', histTroco: 'troco', naveReembolso: 'troco', histCofrinho: 'cofrinho', histDeixa: 'deixa', navePorta: 'deixa', histCansaco: 'cansaco', naveHoraExtra: 'cansaco', histCatraca: 'catraca', naveOxigenio: 'catraca',
    histCabeca: 'cabeca', naveLimite: 'cabeca', histCincoMinutos: 'cincoMinutos', naveCapsula: 'cincoMinutos', histDado: 'nadaAinda', histEco: 'eco', naveEco: 'eco', histPirata: 'pirata', naveClone: 'pirata', histPressa: 'pressa', histCavaleiroNegro: 'cavaleiro', histVelas: 'velas', histFigurinha: 'figurinhas', histCheque: 'cheque', histHeranca: 'heranca', naveCaixaPreta: 'caixaPreta', naveAirbag: 'airbag',
    fantBauFalso: 'bauFica', fantCarruagem: 'carruagemLeva', fantReforcos: 'reforcoChega', fantEscudo: 'escudoPaciencia', histCela: 'celaFica', histMuralha: 'muralhaCura', espEscudo: 'levanta', naveManutencao: 'manutencaoFica',
    ninFumaca: 'fumaca', herOnibus: 'onibus', ninLamen: 'comida', herLanche: 'comida', // v171
  });
  POR_FX.escudar = 'levanta';
  // carta sem cena própria usa a do efeito
  Object.assign(POR_FX, { espiarTopo: 'mapa', cardapio: 'cardapio', fichas: 'fichas', bomba: 'bomba', tudoNada: 'tudoNada', bis: 'bis', faxina: 'faxina', bazar: 'bazar', encomenda: 'pombo', calar: 'psiu', caraCoroa: 'nadaAinda', dividir: 'divide', maisUm: 'cadeira', ferias: 'ferias', imitar: 'imitar', quedaBraco: 'quedaBraco', ficar: 'uniao', espiarMao: 'fechadura', amigoSecreto: 'embrulhos', grupo: 'grupo',
    provocar: 'grita', diretoAgora: 'telhado', esquecer: 'esqueceu', desviarAtaque: 'desvia', tambemCompro: 'tambem', xarope: 'xarope', troco: 'troco', cofrinho: 'cofrinho', entraNaFrente: 'deixa', cansar: 'cansaco', catraca: 'catraca', teto: 'cabeca', voltaJa: 'cincoMinutos', dadoMestre: 'nadaAinda', eco: 'eco', copiaPirata: 'pirata', meiaForca: 'pressa', contraAtaque: 'cavaleiro', apagaTudo: 'velas', trocarDono: 'figurinhas', cheque: 'cheque',
    semDano: 'escudoPaciencia', bauVira: 'bauFica', devolverAtacante: 'carruagemLeva', reforcoFrente: 'reforcoChega', prender: 'celaFica', viraCura: 'muralhaCura', recuperarTruque: 'marmita' });

  /* ================= os efeitos dos Personagens novos ================= */
  Object.assign(JEITO_HAB, {
    histJosineide: { ve: 'cristal' }, naveVirnaNavegadora: { ve: 'gps' }, histDuda: { estrelas: 1 }, histKarolyanne: { E: 'fogo' }, histPlacidoBardo: { toca: 'alaude' }, histHeitorFiscal: { txt: '' }, histCamelia: { E: 'gelo' }, histZeneCofre: { cofre: 1 },
    naveCarlosHolograma: { holo: 1 }, naveMilenaRe: { obj: 'navinha' }, histMilenaCarroceira: { obj: 'carroca' },
  });
  const comprarAntes = HAB.comprar;
  Object.assign(HAB, {
    // a bola de cristal (ou o GPS) mostra o que vem no baralho
    espiarTopo: async K => { const b = baralho(K.P) || K, y = K.y + K.s * K.U * .2 - K.U * .5, D = ms(1050), gps = K.J.ve === 'gps'; som(gps ? 'bip' : 'magia'); cena(D, (cx, t) => { const u = eo(t / ms(220)), s = some(t, D, ms(240)); if (gps) objeto(cx, arte('gps'), K.x, y, K.U * 1.6 * (.5 + .5 * u), Math.sin(t / 60) * .03, u * s); else bolaCristal(cx, K.x, y, K.U * .78 * (.4 + .6 * u), t, u * s); }); await espera(ms(330)); await rio({ x: K.x, y }, b, PAL[gps ? 'gelo' : 'arcano'], { D: 360, w: K.U * .8, peca: gps ? undefined : 'cristal', n: 7 }); },
    // Nilo: o frasco certo sai do Cemitério e vai para a mão
    recuperarTruque: async K => { const g = gel(K.P) || K, m = mao(K.P), V = ms(460), pt = curva(g, m, K.U * (g.x > m.x ? 1.4 : -1.4)); mg('sai'); await rio(K, g, PAL.gelo, { D: 280, w: K.U * .8, peca: 'bolha', n: 8 }); cena(V, (cx, t, u) => { const p = pt(eio(u)); soma(cx); luz(cx, p[0], p[1], K.U * .9, PAL.gelo.forte, .5); objeto(cx, arte('pocao'), p[0], p[1] - Math.sin(Math.PI * u) * K.U * .5, K.U * .95, Math.sin(u * 9) * .3, Math.min(1, u * 7, (1 - u) * 6)); }); await espera(V * .92); som('acerto'); gotas(m.x, m.y, K.U, 'bolha', 8, .7); },
    // Karolyanne junta o fogo em cima de quem ela olhou; o meteoro cai depois que a carta é descartada (ver passoFx)
    descartaDestroi: async K => { const a = K.A[0]; if (!a) return; som('golpeCarga', 'fogo', true); const D = ms(620); cena(D, (cx, t, u) => { cx.save(); cx.translate(a.x, a.y); cx.scale(1, .62); soma(cx); luz(cx, 0, 0, a.w * (1.5 - .5 * u), '#ff6a1c', .5 * Math.min(1, u * 4, (1 - u) * 4)); cx.restore(); }); await rio(K, { x: a.x, y: Math.max(K.U, a.y - K.U * 2.6) }, PAL.fogo, { D: 420, w: K.U * 1.1 }); },
    // Carlito volta para a bigorna: três marteladas e a lâmina fica mais forte
    temperar: async K => { const x = K.x, y = K.y + K.w * .1, l = K.U * 1.5, P0 = ms(175), D = P0 * 3 + ms(300); cena(D, (cx, t) => { const u = eo(t / ms(130)), s = some(t, D, ms(200)), i = Math.min(2, Math.floor(t / P0)), q = lim((t - i * P0) / P0), g = q < .5 ? mix(-1.25, 0, ei(q * 2)) : mix(0, -1.25, eo((q - .5) * 2)); objeto(cx, arte('bigorna'), x, y + K.U * .3, l * (.5 + .5 * u), 0, u * s); cx.save(); cx.translate(x + K.U * 1.35, y - K.U * .28); cx.scale(-1, 1); cx.rotate(g); objeto(cx, arte('martelo'), K.U * .75, 0, K.U * 1.7, 0, u * s); cx.restore(); }); for (let i = 0; i < 3; i++) setTimeout(() => { som('ferro', .45 + i * .15); treme(2 + i * 2, 140); gotas(x, y - K.U * .1, K.U, 'prata', 5, .8, 480); explosao(x, y - K.U * .1, K.U * .34, 'fogo', 0, { n: .4, np: 0 }); }, i * P0 + P0 * .5); await espera(P0 * 3); },
    // Plácido Júnior: o acorde final acende um amigo
    bis: async K => { const a = K.A[0]; if (!a) return; som('golpeCarga', 'luz', false); som('sino', 392, .5); depois(110, () => som('sino', 494, .5)); depois(220, () => som('sino', 587, .6)); mostra('alaude', ms(980), t => ({ x: K.x, y: K.y - K.U * .4, l: K.U * 1.6, g: -.3 + Math.sin(t / 44) * .05, a: Math.min(1, t / ms(100)) }), 220); const V = ms(430), B = lista(11, i => ({ at: ms(170) + i * ms(24), c: ac(-1, 1) * K.U, v: i % 6, t: K.U * ac(.36, .56) })); cena(ms(170) + V + ms(280), (cx, t) => { tinta(cx); for (const b of B) { const u = (t - b.at) / V; if (u <= 0 || u >= 1) continue; const p = curva(K, a, b.c)(eio(u)); solta(cx, 'nota', b.v, p[0], p[1], b.t, Math.sin(u * 8) * .3, Math.min(1, u * 6, (1 - u) * 6)); } }); await espera(ms(560)); explosao(a.x, a.y, K.U * .8, 'luz', 0, { peca: 'nota', np: 1, n: .6 }); await espera(ms(110)); },
    // Virna Cupido: a flecha acerta, e o laço amarra os dois
    cupido: async K => { const a = K.A[0]; if (!a) return; await tiro(K, a, { obj: 'flecha', tam: 1.5, aponta: 1, E: 'luz', peca: 'coracao', V: 330 }); som('sino', 784, .35); const D = ms(1150), n = 9; mostra('flechado', ms(900), t => { const u = eo(t / ms(170)); return { x: a.x, y: a.y - a.H * .1, l: a.W * 1.1 * mix(1.5, 1, u), g: -.1, a: u }; }, 260); cena(D, (cx, t) => { const u = eio(t / ms(420)), s = some(t, D, ms(260)); corda2(cx, K, a, K.U * .06, K.U * .8 * Math.sin(Math.PI * Math.min(1, t / D + .2)), u, s); for (let i = 1; i < n; i++) { const q = i / n; if (q > u) break; const p = curva(K, a, 0)(q); tinta(cx); solta(cx, 'coracao', i % 3, p[0], p[1] + Math.sin(Math.PI * q) * K.U * .4, K.U * .3, Math.sin(t / 160 + i) * .2, s); } }); await espera(ms(430)); },
    // Milena sem freio (e de ré): o que sobrou do embalo vai até a Paciência dele
    atropelar: async K => { const B = painel(K.Q); if (!B) return; const o = K.J.obj || 'carroca', nav = o === 'navinha', V = ms(520), l = K.U * (nav ? 2 : 2.3), pt = curva(K, B, 0), e = B.x < K.x; som('investida'); mg('vento', .5); if (nav) { som('bip'); depois(130, () => som('bip')); } const F = lista(24, i => ({ u: i / 24, r: K.U * ac(.3, .6), v: i & 3 })); cena(V + ms(480), (cx, t) => { tinta(cx); for (const f of F) { const q = (t - f.u * V) / ms(460); if (q <= 0 || q >= 1) continue; const p = pt(ei(f.u) * .6 + f.u * .4); nuvem(cx, p[0], p[1] + K.U * .4 - q * K.U * .4, f.r * (.5 + q), nav ? '#c9d3e0' : '#b8a182', .6 * (1 - q), f.v, f.v); } const u = t / V; if (u >= 1) return; const p = pt(ei(u) * .6 + u * .4); cx.save(); cx.translate(p[0], p[1] - Math.abs(Math.sin(u * 16)) * K.U * .14); if (nav ? !e : e) cx.scale(-1, 1); objeto(cx, arte(o), 0, 0, l, Math.sin(u * 16) * .06, Math.min(1, u * 8)); cx.restore(); }); await espera(V); som('golpeBate', 'terra', true); treme(10); explosao(B.x, B.y, K.U, 'terra', 0, { peca: nav ? 'parafuso' : 'pedra', np: 1.4 }); await espera(ms(90)); },
    // o Mestre dos Disfarces (e o Holograma): a imagem do outro vem e assenta em cima dele
    copiarForca: async K => { const a = K.A[0]; if (!a) return; const h = K.J.holo, B = K.org; som('magia'); if (h) { som('bip'); const D = ms(1050); cena(D, (cx, t) => { const s = Math.min(1, t / ms(160)) * some(t, D, ms(260)); cx.save(); soma(cx); const g = cx.createLinearGradient(0, B.b, 0, B.t - K.U); g.addColorStop(0, `rgba(90,190,255,${.5 * s})`); g.addColorStop(1, 'rgba(90,190,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(B.x - B.W * .3, B.b); cx.lineTo(B.x - B.W * .75, B.t - K.U * .8); cx.lineTo(B.x + B.W * .75, B.t - K.U * .8); cx.lineTo(B.x + B.W * .3, B.b); cx.closePath(); cx.fill(); cx.restore(); }); } fantasma(a, B, { D: 560, sai: 380, filtro: h ? 'hue-rotate(160deg) saturate(.8) brightness(1.3)' : 'none', tam: B.H / a.H }); await espera(ms(540)); if (!h) { mostra('disfarce', ms(760), t => { const u = ei(t / ms(150)); return { x: B.x, y: mix(B.y - B.H * .8, B.y - B.H * .14, u), l: B.W * 1.1, g: .06, a: Math.min(1, t / ms(60)) }; }, 240); await espera(ms(150)); som('quedinha'); } else som('acerto'); await espera(ms(130)); },
    // Carlotinho de Bolso: pula na frente da Paciência com um escudo maior que ele
    semDano: async K => { const B = painel(K.P); if (!B) return; const D = ms(1250), l = K.U * 2.1; som('golpeSolta', 'baque'); cena(D, (cx, t) => { const u = ei((t - ms(60)) / ms(200)), s = some(t, D, ms(280)); if (u <= 0) return; soma(cx); luz(cx, B.x, B.y, l * .9, OURO, .45 * u * s); objeto(cx, arte('escudo'), B.x, mix(B.y - K.U * 2.2, B.y, u), l, 0, Math.min(1, u * 4) * s); }); await espera(ms(270)); mg('barra', .1); treme(5, 200); gotas(B.x, B.y, K.U, 'prata', 8, .7); await espera(ms(200)); },
    // Amora, Sete Vidas: um salto só, do Cemitério para a mesa, e cai de pé
    voltar: async K => { const g = gel(K.P) || K, v = vagas(K.P, 1)[0] || K, V = ms(520), s = v.x > g.x ? 1 : -1; mg('sai'); som('golpeSolta', 'voo'); cena(V + ms(220), (cx, t) => { const u = lim(t / V), e = eio(u), h = Math.sin(Math.PI * u) * K.U * 2.2, a = Math.min(1, u * 8) * (t > V ? 1 - (t - V) / ms(220) : 1), x = mix(g.x, v.x, e), y = mix(g.y, v.y, e); sombra(cx, x, y + K.U * .5, K.U * .7 * (1 - h / (K.U * 4)), a); cx.save(); cx.translate(x, y - h); if (s < 0) cx.scale(-1, 1); objeto(cx, arte('gata'), 0, 0, K.U * 1.8, mix(-.6, .5, u) * (1 - ei(u)), a); cx.restore(); }); await espera(V); som('quedinha'); poeira(v.x, v.y + K.U * .4, K.U * 1.6, undefined, 460); cena(ms(900), (cx, t, u) => { tinta(cx); for (let i = 0; i < 7; i++) { const q = lim((t - i * ms(45)) / ms(160)), a = (i / 6 - .5) * 2.2; solta(cx, 'coracao', i % 3, v.x + Math.sin(a) * K.U * 1.05, v.y - Math.cos(a) * K.U * .95, K.U * .3 * eo(q), a * .4, q * (1 - ei((u - .6) / .4))); } }); await espera(ms(200)); },
    // Dona Bibia Inquisidora: as perguntas de sempre, uma atrás da outra, até a mão dele
    espiarMao: async K => { const m = mao(K.Q); if (!m) return; const F = ['quem é você?', 'veio de onde?', 'e o casamento?'], V = ms(330); som('golpeSolta', 'voo'); F.forEach((s, i) => depois(i * 130, () => { som('marcar'); const pt = curva(K, { x: m.x + (i - 1) * K.U * 1.7, y: lim((m.y + K.s * -K.U * .3) / VH()) * VH() }, (i - 1) * K.U * .8); cena(V + ms(520), (cx, t) => { const u = lim(t / V), p = pt(eio(u)); balao(cx, p[0], p[1], K.U * mix(.8, 1.95, eo(u)), s, Math.min(1, u * 5) * some(t, V + ms(520), ms(200)), Math.sin(u * 5) * .06, i === 1 ? 1 : -1); }); })); await espera(ms(130 * 2 + 330 + 140)); treme(4, 180); },
    // o Guardião do Cofre: o baú abre, e o que tinha saído volta em moeda
    cofrinho: async K => { const l = K.U * 1.7, x = K.x, y = K.y - K.U * .1, D = ms(1050), hb = l * 190 / 280, ht = l * 150 / 280; som('ferro', .4); cena(D, (cx, t) => { const u = eo(t / ms(160)), a = eo((t - ms(170)) / ms(200)), s = some(t, D, ms(220)); objeto(cx, arte('baubase'), x, y + hb * .32, l * (.6 + .4 * u), 0, u * s); if (a > 0) { soma(cx); luz(cx, x, y - hb * .1, K.U * 1.1, OURO, .7 * a * s); } cx.save(); cx.translate(x - l * .42, y - hb * .08); cx.rotate(-a * .8); objeto(cx, arte('bautampa'), l * .42, -ht * .42 - a * l * .06, l * (.6 + .4 * u), 0, u * s); cx.restore(); }); await espera(ms(300)); gotas(x, y - K.U * .2, K.U, 'moeda', 9, .7); await rio({ x, y }, painel(K.P), PAL.divino, { D: 380, w: K.U, peca: 'moeda', n: 14 }); },
    // Heitor, o Fiscal do Portão: sem o nome na lista, entra pela metade
    meiaForca: async K => { const a = K.invocado || K.A[0]; if (!a) return; const D = ms(1000), C = ms(230), l = K.U * 1.25; mg('abre'); cena(D, (cx, t) => { const u = eo(t / C), s = some(t, D, ms(240)); objeto(cx, arte('contalonga'), a.x + a.W * .62, a.y + (1 - u) * K.U, l * .8, .08, u * s); carimbo(cx, 'SÓ METADE', a.x, a.y, K.U * 1.7, lim((t - C - ms(60)) / ms(110)), s, { h: .34 }); }); await espera(C + ms(170)); som('carimbo'); treme(6); cede(a, -5); await espera(ms(220)); },
    // Dona Lucymar: travesseiro, coberta até o queixo, e boa noite
    prender: async K => { const a = K.A[0]; if (!a) return; await tiro(K, a, { obj: 'travesseiro', tam: 1.35, voltas: 1.5, E: 'luz', peca: 'pena', V: 360 }); const D = ms(1500), W = a.W * 1.28, H = a.H * .66; cena(D, (cx, t) => { const u = eio(t / ms(330)), s = some(t, D, ms(320)), y0 = a.b + H * .1, h = H * u; if (h < 2) return; cx.save(); tinta(cx); cx.globalAlpha = s; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(a.x - W / 2, y0); cx.lineTo(a.x - W / 2, y0 - h); for (let i = 0; i <= 8; i++) cx.lineTo(a.x - W / 2 + W * i / 8, y0 - h + (i % 2 ? -1 : 1) * W * .018); cx.lineTo(a.x + W / 2, y0); cx.closePath(); const g = cx.createLinearGradient(0, y0 - h, 0, y0); g.addColorStop(0, '#5a6fc0'); g.addColorStop(1, '#303f86'); cx.fillStyle = g; cx.fill(); cx.save(); cx.clip(); cx.strokeStyle = 'rgba(255,255,255,.16)'; cx.lineWidth = W * .02; for (let i = -3; i < 9; i++) { cx.beginPath(); cx.moveTo(a.x - W / 2 + i * W * .2, y0); cx.lineTo(a.x - W / 2 + (i + 3) * W * .2, y0 - H); cx.moveTo(a.x - W / 2 + (i + 3) * W * .2, y0); cx.lineTo(a.x - W / 2 + i * W * .2, y0 - H); cx.stroke(); } cx.fillStyle = '#f2ead8'; cx.fillRect(a.x - W / 2, y0 - h - W * .02, W, H * .17); cx.restore(); cx.lineWidth = W * .03; cx.strokeStyle = '#171d3f'; cx.stroke(); cx.restore(); }); zzz(a, 200); await espera(ms(430)); },
    // Duda: as estrelas caem no baralho
    comprar: async K => { if (!K.J.estrelas) return comprarAntes(K); const b = baralho(K.P); if (!b) return; const n = 5, V = ms(400), L = lista(n, i => ({ at: i * ms(60), x: b.x + (i - 2) * K.U * .3, dx: K.U * ac(1.4, 2.4), h: K.U * ac(2.6, 3.4) })); som('golpeSolta', 'voo'); cena(V + n * ms(60), (cx, t) => { for (const e of L) { const u = (t - e.at) / V; if (u <= 0 || u >= 1) continue; const q = ei(u) * .5 + u * .5; objeto(cx, arte('estrela'), e.x - e.dx * (1 - q), b.y - e.h * (1 - q), K.U * 1.15, Math.atan2(e.h, e.dx), Math.min(1, u * 6)); } }); await espera(V + ms(120)); som('sino', 988, .35); explosao(b.x, b.y, K.U * .7, 'divino', 0, { peca: 'pena', np: .4, n: .5 }); await espera(ms(110)); },
  });
  if (!HAB.escudar) HAB.escudar = K => CENA.levanta(K);
  if (!HAB.devolver) HAB.devolver = K => CENA.portal(K);
  { const antes = HAB.fichas; HAB.fichas = K => ['clone', 'robozinho'].includes(K.h && K.h.qualFicha) ? CENA.fichas(K) : antes && antes(K); }
  // o laço da cupido: um fio de lã vermelho que cresce de um ao outro
  function corda2(cx, A, B, w, barriga, u, a) { if (u < .02) return; const p = q => [mix(A.x, B.x, q), mix(A.y, B.y, q) + Math.sin(Math.PI * q) * barriga * .5]; cx.save(); tinta(cx); cx.globalAlpha = Math.min(1, a); cx.lineCap = 'round'; cx.lineJoin = 'round'; for (const [l, c] of [[w * 2.1, '#4a0f1c'], [w * 1.2, '#e2506e']]) { cx.lineWidth = l; cx.strokeStyle = c; cx.beginPath(); for (let i = 0; i <= 24 * u; i++) { const q = p(i / 24); i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.stroke(); } cx.restore(); }

  /* ================= o golpe de cada pessoa nova ================= */
  Object.assign(TEC, {
    /* do céu: caem um atrás do outro em cima do alvo ({ o, n, tam, fica = ficam fincadas, p = o que espalham }) */
    chuva: { voo: 430, async solta(K) {
      const G = K.G, w = K.aw, s = K.meu ? 1 : -1, n = Math.round((G.qtd || 6) * [1, 1.4, 1.9][K.nivel]), V = ms(G.v || 270), passo = ms(G.passo || 38), L = w * (G.tam || 1.6), Z = (n - 1) * passo + V, F = lista(n, i => { const u = i === n - 1; return { at: i * passo, x: K.ax + (u ? 0 : ac(-.8, .8) * w), y: K.ay + (u ? 0 : ac(-.5, .55) * w), dx: -s * w * ac(1.1, 1.9), h: w * ac(4.6, 5.6), k: u ? (G.maior || 1.2) : ac(.8, 1), ok: 0 }; }); coice(K); K.som('investida');
      cena(Z + (G.fica ? ms(480) : ms(60)), (cx, t) => { const sai = t > Z + ms(180) ? 1 - (t - Z - ms(180)) / ms(300) : 1; for (const f of F) { const u = (t - f.at) / V; if (u <= 0) continue; if (u >= 1) { if (!f.ok) { f.ok = 1; explosao(f.x, f.y, w * (f.k > 1.1 ? .7 : .42), K.E, 0, { n: .4, np: .35, peca: G.p }); } if (!G.fica) continue; } const v = lim(u), e = ei(v) * .5 + v * .5, g = Math.atan2(f.h, -f.dx), l = L * f.k, x = f.x + f.dx * (1 - e), y = f.y - f.h * (1 - e); if (u < 1) { cx.save(); tinta(cx); cx.globalAlpha = .3 * e; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(f.x, f.y, l * .3 * e, l * .16 * e, 0, 0, TAU); cx.fill(); cx.restore(); } objeto(cx, arte(G.o), x - Math.cos(g) * l * .4, y - Math.sin(g) * l * .4, l, g, Math.min(1, u * 6) * (u >= 1 ? sai : 1)); if (G.miolo && u < 1) objeto(cx, arte(G.miolo), x, y, l * .5, u * 5, Math.min(1, u * 6)); } });
      await espera(Z * .72 + V * .28); K.bate(1.1 + K.nivel * .1); explosao(K.ax, K.ay, w, K.E, K.nivel, { peca: G.p }); if (K.E === 'fogo') labaredas(K.ax, K.ay, w, K.nivel); if (G.racha) K.racha(); await espera(ms(150));
    } },
    /* a onda: a água corre pela mesa, cresce e quebra em cima do alvo */
    onda: { voo: 360, async solta(K) {
      const V = ms(360), w = K.aw, g = Math.atan2(K.uy, K.ux), e = Math.cos(g) < 0, B = lista(26, i => ({ u: i / 26, d: ac(-.6, .6) * w, v: i % 2, t: w * ac(.16, .34), h: ac(.3, 1) })); coice(K); K.som('voo'); som('agua');
      cena(V + ms(420), (cx, t) => { const u = t / V; tinta(cx); for (const b of B) { const q = (t - b.u * V) / ms(420); if (q <= 0 || q >= 1) continue; const p = ponto(K, eio(b.u)); solta(cx, 'bolha', b.v, p[0] - K.uy * b.d, p[1] + K.ux * b.d - Math.sin(Math.PI * q) * w * b.h, b.t, 0, 1 - q); } if (u >= 1) return; const p = ponto(K, eio(u)), l = w * mix(1.4, 3, u); soma(cx); luz(cx, p[0], p[1], l * .5, PAL.gelo.forte, .4); objeto(cx, arte('agua'), p[0] - K.ux * l * .2, p[1] - K.uy * l * .2, l, g + Math.sin(u * 7) * .06, Math.min(1, u * 7), e); });
      await espera(V); K.bate(1.1); cena(ms(560), (cx, t, u) => objeto(cx, arte('respingo'), K.ax, K.ay, w * mix(1.2, 2.9 + K.nivel * .4, eo(u * 2)), 0, 1 - ei((u - .35) / .65))); explosao(K.ax, K.ay, w, 'gelo', K.nivel, { peca: 'bolha', n: .5, np: 1.6 }); gotas(K.ax, K.ay, w, 'bolha', 14 + K.nivel * 6, 1, 900); await espera(ms(140));
    } },
    /* a nevasca: o redemoinho branco atravessa a mesa e o gelo fecha em volta */
    nevasca: { voo: 460, async solta(K) {
      const V = ms(460), w = K.aw, N = lista(40, i => ({ u: ac(0, 1), a: ac(0, TAU), r: ac(.3, 1.3) * w, v: i % 6, t: w * ac(.12, .24) })); coice(K); K.som('carga'); mg('vento', .4); const im = () => arte('nevasca');
      cena(V + ms(300), (cx, t) => { const u = lim(t / V), p = ponto(K, eio(u), Math.sin(u * 7) * w * .5), f = t > V ? 1 - (t - V) / ms(300) : 1, l = w * mix(1, 2, u); tinta(cx); for (const n of N) { const q = (u - n.u * .5) / .5; if (q <= 0) continue; const a = n.a + t / 130; solta(cx, 'neve', n.v, p[0] + Math.cos(a) * n.r, p[1] + Math.sin(a) * n.r * .5 - w * .4, n.t, a, .9 * f * Math.min(1, q * 4)); } objeto(cx, im(), p[0] + Math.sin(t / 42) * w * .1, p[1] - w * .7, l, Math.sin(t / 60) * .07, Math.min(1, u * 6) * f * .95); });
      await espera(V); K.bate(1.2); cena(ms(760), (cx, t, u) => { objeto(cx, arte('geada'), K.ax, K.ay, w * mix(1, 2.4 + K.nivel * .5, eo(u * 2.4)), u * .2, 1 - ei((u - .4) / .6)); const h = w * (2.1 + K.nivel * .4) * eo(u * 3); objeto(cx, arte('estacas'), K.ax, K.ay + w * .55 - alt('estacas', h) * .42, h, 0, 1 - ei((u - .55) / .45)); }); explosao(K.ax, K.ay, w, 'gelo', K.nivel, { np: 1.4 }); vapor(K.ax, K.ay, w * 1.5, '#e2f4ff', ms(1000), { n: 14, a: .5, sobe: .8, abre: 1.6 }); await espera(ms(170));
    } },
    /* o grande cristal: cresce na frente da carta, aponta e atravessa */
    gema: { voo: 230, antes(K, D) { const g = Math.atan2(K.uy, K.ux), x = K.alto[0] + K.ux * K.w * 1.15, y = K.alto[1] + K.uy * K.w * 1.15; K.boca = [x, y]; cena(D + ms(20), (cx, t) => { const u = eo((t - D * .15) / (D * .7)); if (u <= 0) return; soma(cx); luz(cx, x, y, K.w * 1.4 * u, '#35b85a', .5); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + t / 300; objeto(cx, arte('gema'), x + Math.cos(a) * K.w * 1.3 * (1.3 - u), y + Math.sin(a) * K.w * .9 * (1.3 - u), K.w * .5, a + Math.PI, u * (1 - lim((u - .6) * 2.5))); } objeto(cx, arte('gema'), x, y, K.w * 2.1 * u, g + (1 - u) * 5, u); }); },
      async solta(K) { const V = ms(230), w = K.aw, g = Math.atan2(K.uy, K.ux), [bx, by] = K.boca || K.alto, L = K.w * 2.1; coice(K); K.som('investida'); cena(V, (cx, t, u) => { const e = ei(u); for (let j = 4; j >= 0; j--) { const v = Math.max(0, e - j * .06); objeto(cx, arte('gema'), mix(bx, K.ax, v), mix(by, K.ay, v), L, g, j ? .16 : 1); } }); await espera(V); K.bate(1.2); cena(ms(620), (cx, t, u) => objeto(cx, arte('estilhaco'), K.ax, K.ay, w * mix(1.1, 2.7 + K.nivel * .4, eo(u * 2.2)), u * .25, 1 - ei((u - .35) / .65))); explosao(K.ax, K.ay, w, 'vento', K.nivel, { peca: 'folha', np: .6, n: .6 }); await espera(ms(150)); } },
    /* a revoada: borboletas douradas por todos os lados, e todas chegam juntas */
    revoada: { voo: 520, async solta(K) {
      const n = 6 + K.nivel * 3, V = ms(520), w = K.aw, B = lista(n, i => ({ at: i / n * .22, c: (i % 2 ? 1 : -1) * w * ac(.8, 3), t: w * ac(1, 1.55), f: ac(0, 6), x: ac(-.35, .35) * w, y: ac(-.35, .35) * w })); coice(K); K.som('voo');
      cena(V + ms(120), (cx, t) => { const T0 = t / V; for (const b of B) { const u = lim((T0 - b.at) / (1 - b.at)); if (u <= 0 || T0 >= 1.04) continue; const e = eio(u), p = ponto(K, e, b.c), q = ponto(K, Math.min(1, e + .03), b.c), g = Math.atan2(q[1] - p[1], q[0] - p[0]), bate = .55 + .45 * Math.abs(Math.sin(t / 48 + b.f)), im = arte('borboleta'), x = p[0] + b.x * e, y = p[1] + b.y * e + Math.sin(t / 70 + b.f) * w * .1; if (!im) continue; soma(cx); luz(cx, x, y, b.t * .45, OURO, .4); cx.save(); cx.translate(x, y); cx.rotate(g + .45); cx.scale(1, bate); objeto(cx, im, 0, 0, b.t, 0, Math.min(1, u * 6)); cx.restore(); } });
      await espera(V); K.bate(1.2); explosao(K.ax, K.ay, w, 'divino', K.nivel, { np: 1.4 }); explosao(K.ax, K.ay, w * .8, 'luz', 0, { n: .4, np: 1.2 }); await espera(ms(150));
    } },
    /* a rajada: a carta chega perto e bate sem parar */
    rajada: { voo: 520, async solta(K) {
      const n = 5 + K.nivel * 2, w = K.aw, A = ms(130), P0 = ms(78), X = (k, z) => ({ t: 'alvo', x: -K.ux * K.w * k - K.uy * z, y: -K.uy * K.w * k + K.ux * z }); K.som('investida'); await K.move([{ t: 'alto' }, X(1.15, 0)], { duration: A, easing: 'cubic-bezier(.6,0,.9,.6)', fill: 'forwards' });
      for (let i = 0; i < n; i++) { const z = (i % 2 ? 1 : -1) * K.w * .22, u = i === n - 1, px = K.ax + (u ? 0 : ac(-.42, .42) * w), py = K.ay + (u ? 0 : ac(-.42, .42) * w), m = K.move([X(1.15, -z * .6), { ...X(.45, z), offset: .5 }, X(1.15, z * .6)], { duration: P0, easing: 'ease-out', fill: 'forwards' }); setTimeout(() => { if (u) return; som('baque', 1); explosao(px, py, w * .46, K.E, 0, { n: .5, np: .5 }); }, P0 * .5); if (u) await espera(P0 * .5); else await m; }
      K.bate(1.2); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(130));
    } },
    /* a fúria de aço: dois cortes cruzados, com lasca de armadura para todo lado */
    aco: { voo: 190, arte: 'espada', async solta(K) { const b = K.bate, w = K.aw; K.bate = m => { b(m); gotas(K.ax, K.ay, w, 'prata', 14, 1, 760); const s = K.meu ? 1 : -1; setTimeout(() => { som('ferro', .5); cena(ms(400), (cx, t, u) => { soma(cx); marca(cx, K.ax + s * w * 1.05, K.ay - K.ah * .62, K.ax - s * w * 1.05, K.ay + K.ah * .62, -w * .12, w * .2 * (1 - u * .6), K.P, u < .35 ? 1 : 1 - (u - .35) / .65, eo(u * 6)); }); }, ms(110)); }; await TEC.lamina.solta(K); } },
  });
  Object.assign(JEITO, { nevasca: 'congela', gema: 'cacos', onda: 'varre', revoada: 'petalas', rajada: 'desmorona', aco: 'corta' });
  // onde fica o rosto na arte (% da altura): a faixa do golpe final enquadra por aqui
  Object.assign(ROSTO, { histJosineide: 27, histSeuPlacido: 42, histJordelia: 24, histNilo: 31, histCamelia: 40, histDuda: 28, histChiquinho: 17, histKarolyanne: 32, histAnamary: 17, histCarlito: 28, histPlacidoBardo: 21,
    histVirnaCupido: 19, histPedroIsca: 25, histMilenaCarroceira: 17, histCarlosDisfarce: 28, histCarlotinhoBolso: 36, histAmoraVidas: 30, histBibiaInquisidora: 14, histZeneCofre: 18, histHeitorFiscal: 27, histLucymarDormir: 26,
    naveCarlosHolograma: 17, naveVirnaNavegadora: 25, navePedroEscotilha: 31, naveMilenaRe: 28, lhaminha: 31, guardinha: 30, bau: 25, drone: 59 });
  Object.assign(GOLPES, {
    // a gente que chegou (os nomes dos golpes são os do jogo de luta)
    histJosineide: { t: 'gema', e: 'vento', n: 'Grande Cristal' },
    histSeuPlacido: { t: 'aco', e: 'arcano', n: 'Fúria de Aço' },
    histJordelia: { t: 'chuva', o: 'flecha', fica: 1, qtd: 8, passo: 30, e: 'vento', p: 'folha', n: 'Chuva de Flechas' },
    histNilo: { t: 'onda', e: 'gelo', n: 'Onda Revigorante' },
    histCamelia: { t: 'nevasca', e: 'gelo', n: 'Nevasca' },
    histChiquinho: { t: 'rajada', e: 'terra', n: 'Rajada de Golpes' },
    histKarolyanne: { t: 'chuva', o: 'cometa', miolo: 'rochedo', qtd: 3, passo: 110, tam: 2.1, maior: 1.45, racha: 1, e: 'fogo', p: 'pedra', n: 'Meteoros' },
    histDuda: { t: 'chuva', o: 'estrela', qtd: 5, passo: 62, tam: 1.5, e: 'divino', n: 'Estrelas Cadentes' },
    histAnamary: { t: 'revoada', e: 'divino', n: 'Revoada Dourada' },
    histCarlito: { t: 'martelo', e: 'fogo', n: 'Golpe da Forja' },
    histPlacidoBardo: { t: 'musica', e: 'luz', n: 'Acorde Final' },
    // as versões novas de quem já estava
    histVirnaCupido: { t: 'flechas', e: 'luz', n: 'Flechada no Peito' },
    histPedroIsca: { t: 'escudo', e: 'terra', n: 'Pode Bater' },
    histMilenaCarroceira: { t: 'lhama', o: 'lhamabranca', e: 'terra', n: 'Sem Freio' },
    histCarlosDisfarce: { t: 'joga', o: 'disfarce', tam: 1.3, voltas: 1.5, p: 'caco', e: 'trevas', n: 'Ninguém me Reconhece' },
    histCarlotinhoBolso: { t: 'joga', o: 'caneca', tam: .8, voltas: 2, p: 'gota', e: 'terra', n: 'Canequinha' },
    histAmoraVidas: { t: 'gata', e: 'vento', n: 'Sete Unhadas' },
    histBibiaInquisidora: { t: 'perguntas', e: 'fogo', n: 'Interrogatório' },
    histZeneCofre: { t: 'joga', o: 'saco', tam: 1.4, voltas: 1, p: 'moeda', e: 'terra', n: 'Com Recibo' },
    histHeitorFiscal: { t: 'boletos', e: 'terra', n: 'Auto de Infração' },
    histLucymarDormir: { t: 'travesseiro', e: 'luz', n: 'Já para a Cama' },
    naveCarlosHolograma: { t: 'laser', e: 'arcano', n: 'Interferência' },
    naveVirnaNavegadora: { t: 'joga', o: 'gps', tam: 1.3, voltas: 1, p: 'parafuso', e: 'arcano', n: 'Rota de Colisão' },
    navePedroEscotilha: { t: 'escudo', o: 'escotilha', e: 'terra', n: 'Porta na Cara' },
    naveMilenaRe: { t: 'rasante', o: 'navinha', e: 'vento', n: 'De Ré' },
    // as fichas
    lhaminha: { t: 'cuspe', e: 'vento', n: 'Cuspidinha' },
    guardinha: { t: 'corpo', e: 'terra', n: 'Tropeço de Guarda' },
    bau: { t: 'corpo', e: 'terra', n: 'Mordida' },
    drone: { t: 'laser', e: 'gelo', n: 'Zap' },
  });

  /* ================= o que a mesa mostra no meio de uma jogada ================= */
  const F = {
    // a moeda sobe girando, cai no meio da mesa e mostra a face
    async moedaFx(cara, P) {
      const U = unidade(P), c = centro({ P, Q: outro(P) }), f = fila(P, 'monstros') || c, V = ms(1000), D = V + ms(820), l = U * 1.75, N = 11; som('marcar'); mg('brilho');
      cena(D, (cx, t) => { const u = lim(t / V), e = 1 - Math.pow(1 - u, 1.7), z = Math.sin(Math.PI * Math.pow(u, .82)) * U * 3.4, fi = (1 - e) * N * Math.PI, k = Math.cos(fi), lado = (k >= 0) === cara, x = mix(f.x, c.x, eio(u)), y = mix(f.y, c.y, eio(u)), a = Math.min(1, u * 8) * some(t, D, ms(240)), L = l * (1 + .35 * z / (U * 3.4)); sombra(cx, x, y + l * .42, l * .5 * (1 - z / (U * 6)), a); cx.save(); cx.translate(x, y - z); if (Math.abs(k) < .16) { tinta(cx); cx.globalAlpha = a; cx.fillStyle = '#c98a22'; cx.strokeStyle = '#5a3706'; cx.lineWidth = L * .03; cx.beginPath(); cx.roundRect(-L / 2, -L * .08, L, L * .16, L * .06); cx.fill(); cx.stroke(); } else { cx.scale(1, Math.abs(k)); objeto(cx, arte(lado ? 'moedacara' : 'moedacoroa'), 0, 0, L, 0, a); } cx.restore(); const q = eo((t - V) / ms(160)); if (q > 0) escreve(cx, cara ? 'CARA!' : 'COROA!', c.x, c.y + l * .78, U * 4, U * .95 * (.6 + .4 * q), cara ? '#ffe28a' : '#ffb7a6', q * a, cara ? '#6b3d06' : '#5c1410'); });
      await espera(V); som('acerto'); som('ferro', .3); treme(4, 180); poeira(c.x, c.y + l * .4, l * 1.4, undefined, 480); await espera(ms(520));
    },
    // o dado do Mestre: rola pela mesa, quica e para com os pontos para cima
    async dadoFx(r, P) {
      const U = unidade(P), c = centro({ P, Q: outro(P) }), V = ms(820), D = V + ms(1000), l = U * 1.55, X0 = c.x + U * 6.5, Y0 = c.y + (P.id === T.eu() ? 1 : -1) * U * 1.5, pulo = u => Math.abs(Math.cos(Math.PI * 2.5 * Math.pow(u, .75))) * Math.pow(1 - u, 1.4) * U * 1.7; let f = [1 + (r % 6), 3, 5], troca = 0; som('dado', 1); [.32, .58, .8].forEach((q, i) => setTimeout(() => som('dado', .9 - i * .2), V * q));
      const PT = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.22, .22], [.5, .5], [.78, .78]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.23, .23], [.77, .23], [.5, .5], [.23, .77], [.77, .77]], 6: [[.26, .2], [.74, .2], [.26, .5], [.74, .5], [.26, .8], [.74, .8]] };
      // as três faces do cubo desenhado (medidas da própria pintura): canto, eixo u, eixo v
      const FACES = [[[0, -.488], [.434, .242], [-.433, .242]], [[-.433, -.246], [.433, .242], [0, .492]], [[0, -.004], [.434, -.242], [0, .492]]];
      cena(D, (cx, t) => { const u = lim(t / V), e = 1 - Math.pow(1 - u, 2.2), x = mix(X0, c.x, e), y = mix(Y0, c.y, e), g = (1 - e) * TAU * 2.2, a = Math.min(1, u * 9) * some(t, D, ms(240)), z = pulo(u); if (u < 1 && t - troca > 80 + 120 * u) { troca = t; f = lista(3, () => 1 + Math.floor(Math.random() * 6)); } if (u >= 1) f = [r, r === 2 || r === 5 ? 3 : 2, r === 1 || r === 6 ? 4 : 1]; sombra(cx, x, y + l * .48, l * .5 * (1 - z / (U * 4)), a); cx.save(); cx.translate(x, y - z); cx.rotate(g); objeto(cx, arte('dado6'), 0, 0, l, 0, a); tinta(cx); cx.globalAlpha = a; FACES.forEach(([o, p, q], i) => { cx.save(); cx.transform(p[0] * l, p[1] * l, q[0] * l, q[1] * l, o[0] * l, o[1] * l); cx.fillStyle = '#8e1d18'; for (const [m, n] of PT[f[i]]) { cx.beginPath(); cx.arc(m, n, f[i] === 1 ? .17 : .105, 0, TAU); cx.fill(); } cx.restore(); }); cx.restore(); const q = eo((t - V) / ms(170)); if (q > 0) escreve(cx, String(r), c.x + l * 1.05, c.y, U * 3, U * 1.5 * (.6 + .4 * q), r >= 4 ? '#ffe28a' : r === 1 ? '#c9c2b8' : '#ffb7a6', q * a, '#3a1c08'); });
      await espera(V); som('dadoFim', 1); if (r === 6) { explosao(c.x, c.y, U, 'divino', 0, { peca: 'moeda', np: 1 }); treme(5, 200); } await espera(ms(540));
    },
    // a bomba estoura no colo de quem ficou com ela
    async bombaFx(m) {
      const b = cartas([m])[0]; if (!b) return; const nave = naNave(), U = b.w, o = nave ? 'panelapressao' : 'barril', C = ms(420), l = U * (nave ? 1.5 : 1.3); som('ronco', .5); depois(120, () => som('bip')); depois(260, () => som('bip')); cena(C, (cx, t, u) => { const z = Math.sin(t / 9) * (1 + 4 * u), k = 1 + .22 * u * u; soma(cx); luz(cx, b.x, b.y, U * (.7 + 1.1 * u), '#ff6a1c', .7 * u); objeto(cx, arte(o), b.x + z, b.y, l * k, z * .01, Math.min(1, u * 6)); }); await espera(C); som('golpeBate', 'fogo', true); treme(13, 420); marcarFim(m.uid, 'queima', 'fogo', 1); parte(o, b.x, b.y, l * 1.2, { n: 8, forca: 1.5, D: 900 });
      cena(ms(620), (cx, t, u) => objeto(cx, arte('estouro'), b.x, b.y, U * mix(1.2, 3.5, eo(u * 2.6)), u * .15, 1 - ei((u - .3) / .7))); explosao(b.x, b.y, U, 'fogo', 1, { peca: nave ? 'parafuso' : 'pedra', np: 1.3 }); labaredas(b.x, b.y, U, 1); vapor(b.x, b.y, U * 1.5, '#3a332c', ms(1300), { n: 16, a: .6, sobe: 1.4, abre: 1.5 }); await espera(ms(260));
    },
    // cada ataque paga a catraca (ou o ar)
    async taxaFx(L, a) { const e = caixa(T.el(L)), X = dono(a), B = painel(X); if (!e || !B) return; const U = e.w, nave = L.id === 'naveOxigenio', D = ms(720); som(nave ? 'bip' : 'marcar'); mostra(nave ? 'oxigenio' : 'catraca', D, t => { const u = eo(t / ms(140)); return { x: e.x, y: e.y - U * .5, l: U * (nave ? .7 : 1) * (.5 + .5 * u), g: nave ? 0 : Math.sin(t / 60) * .04, a: u }; }, 200); await rio(B, e, PAL.divino, { D: 330, w: U * .9, peca: nave ? 'bolha' : 'moeda', n: 8 }); som('ferro', .45); },
    // quem não caiu: a armadura segurou, ou a capa foi no lugar
    async seguraFx(c, como, capa) {
      const b = cartas([c])[0]; if (!b) return; const U = b.w;
      if (como === 'capa') { const e = capa && caixa(T.el(capa)), g = gel(dono(c)) || b, V = ms(520), pt = curva(b, g, U * (b.x < g.x ? -1.2 : 1.2)); void e; som('golpeSolta', 'virar'); gotas(b.x, b.y, U, 'papel', 0, 1); cena(V, (cx, t, u) => { const p = pt(eio(u)); objeto(cx, arte('capa'), p[0], p[1] - Math.sin(Math.PI * u) * U * .7, U * mix(1.7, .7, u), Math.sin(u * 8) * .5, 1 - ei((u - .7) / .3)); }); tranco(b, 0, 5, 260); await espera(V * .85); return; }
      const D = ms(820); mg('barra', .1); cena(D, (cx, t, u) => { const q = eo(u * 4), s = some(t, D, ms(320)); soma(cx); luz(cx, b.x, b.y, U * 1.5 * q, OURO, .5 * s); objeto(cx, arte('escudo'), b.x, b.y, U * 1.6 * (.6 + .4 * q), 0, q * s * .94); }); gotas(b.x, b.y, U, 'prata', 8, .7); treme(5, 200); await espera(ms(430));
    },
    // a carta que age da mão: sobe, mostra o rosto e entra na jogada
    async daMaoFx(c, P) {
      const m = mao(P), e = P.id === T.eu() ? caixa(T.el(c)) : null, A = e || m, f = fila(P, 'monstros') || m; if (!T.html) return; const d = document.createElement('div'), h = Math.min(VH() * .34, 300), w = h * .69; d.className = 'da-mao-h'; d.innerHTML = T.html(c); d.style.cssText = `position:fixed;left:${f.x - w / 2}px;top:${f.y - h / 2}px;width:${w}px;height:${h}px;--w:${w}px;z-index:338;pointer-events:none`; document.body.append(d);
      if (e) { e.el.style.visibility = 'hidden'; } const dx = A.x - f.x, dy = A.y - f.y, k = Math.max(.2, (e ? e.W : w * .3) / w), Z = ms(1150); som('golpeSolta', 'virar'); acaba(d.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k})`, opacity: e ? 1 : 0, easing: 'cubic-bezier(.2,.7,.25,1)' }, { transform: 'none', opacity: 1, offset: .3 }, { transform: 'none', opacity: 1, offset: .8, easing: 'ease-in' }, { transform: 'scale(.9)', opacity: 0 }], { duration: Z, fill: 'both' }), Z).then(() => d.remove()); await espera(Z * .74);
    },
    // a segunda parte de alguns efeitos, depois que a pessoa escolheu a carta
    async passoFx(nome, d) {
      if (nome === 'meteoro') { const b = cartas([d.alvo])[0], P = d.P; if (!b) return; const U = b.w, V = ms(420), s = P.id === T.eu() ? 1 : -1, h = Math.max(U * 5, b.y + U), dx = -s * U * 3, g = Math.atan2(h, -dx), l = U * 3.4; som('golpeSolta', 'investida'); mg('buraco', .3); marcarFim(d.alvo.uid, 'queima', 'fogo', s); cena(V, (cx, t, u) => { const e = ei(u) * .6 + u * .4, x = b.x + dx * (1 - e), y = b.y - h * (1 - e); cx.save(); tinta(cx); cx.globalAlpha = .4 * e; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(b.x, b.y, U * 1.1 * e, U * .7 * e, 0, 0, TAU); cx.fill(); cx.restore(); objeto(cx, arte('cometa'), x - Math.cos(g) * l * .32, y - Math.sin(g) * l * .32, l, g, Math.min(1, u * 5)); objeto(cx, arte('rochedo'), x, y, l * .5, u * 4, Math.min(1, u * 5)); }); await espera(V); som('golpeBate', 'fogo', true); treme(14, 460); cena(ms(560), (cx, t, u) => objeto(cx, arte('estouro'), b.x, b.y, U * mix(1.2, 3.2, eo(u * 2.6)), 0, 1 - ei((u - .3) / .7))); explosao(b.x, b.y, U, 'fogo', 1, { peca: 'pedra', np: 1.4 }); labaredas(b.x, b.y, U, 1); await espera(ms(130)); return; }
      if (nome === 'presentes') { const A = mao(d.P), B = mao(outro(d.P)), U = unidade(d.P), V = ms(620); if (!A || !B) return; som('golpeSolta', 'voo'); cena(V, (cx, t, u) => { const e = eio(u); for (const [p, q, k] of [[A, B, 1], [B, A, -1]]) { const z = curva(p, q, k * U * 2.2)(e); objeto(cx, arte('presente'), z[0], z[1] - Math.sin(Math.PI * u) * U * .4, U * 1.4 * (1 + .25 * Math.sin(Math.PI * u)), k * u * TAU, Math.min(1, u * 8, (1 - u) * 8)); } }); await espera(V * .94); som('acerto'); for (const p of [A, B]) gotas(p.x, lim(p.y / VH()) * VH(), U, 'petala', 12, .9); mostra('meia', ms(820), t => { const u = eo(t / ms(170)); return { x: A.x, y: lim(A.y / VH()) * VH() - U * 1.3 * u, l: U * .95, g: Math.sin(t / 110) * .2, a: u }; }, 240); await espera(ms(120)); }
    },
  };
  return F;
};
