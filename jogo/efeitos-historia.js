/* Efeitos grandes do Modo História (Carlos x Virna, 1x1, no computador): a Sincro em tela cheia e os golpes com
   elemento e técnica própria. Tudo é desenhado aqui, no canvas de efeitos do jogo.js; do Master Duel vieram só tempos,
   tamanhos e curvas (nenhuma imagem nem textura do jogo). O jogo.js entrega as ferramentas dele em EfeitosHistoria({...}). */
window.EfeitosHistoria = function (T) {
  'use strict';
  const { PART, partCanvas, partRodar, rgba, R, VW, VH, htmlCarta } = T;
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const eo = u => 1 - Math.pow(1 - lim(u), 3), ei = u => { u = lim(u); return u * u * u; }, eio = u => { u = lim(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const mix = (a, b, u) => a + (b - a) * u, ac = (a, b) => a + Math.random() * (b - a);

  /* ===== ferramentas de desenho ===== */
  // bola de luz macia, pintada uma vez por cor e só copiada depois (bem mais leve que um degradê novo por partícula)
  const SPR = new Map();
  function luz(cx, x, y, r, cor, a) {
    if (!(a > .004) || !(r > .4)) return;
    let s = SPR.get(cor);
    if (!s) {
      s = document.createElement('canvas'); s.width = s.height = 128;
      const c = s.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.16, rgba(cor, .92)); g.addColorStop(.45, rgba(cor, .34)); g.addColorStop(.75, rgba(cor, .08)); g.addColorStop(1, rgba(cor, 0));
      c.fillStyle = g; c.fillRect(0, 0, 128, 128); SPR.set(cor, s);
    }
    cx.globalAlpha = Math.min(1, a); cx.drawImage(s, x - r, y - r, r * 2, r * 2); cx.globalAlpha = 1;
  }
  // estrela de nível (dourada, com relevo), pintada uma vez
  let estrelaSpr = null;
  function estrela(cx, x, y, r, giro, a) {
    if (!(a > .004)) return;
    if (!estrelaSpr) {
      const s = estrelaSpr = document.createElement('canvas'); s.width = s.height = 160;
      const c = s.getContext('2d'), P = rr => { c.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? rr * .46 : rr; c.lineTo(80 + Math.cos(an) * q, 80 + Math.sin(an) * q); } c.closePath(); };
      const h = c.createRadialGradient(80, 80, 10, 80, 80, 80); h.addColorStop(0, 'rgba(255,214,110,.55)'); h.addColorStop(1, 'rgba(255,190,70,0)'); c.fillStyle = h; c.fillRect(0, 0, 160, 160);
      P(50); const g = c.createLinearGradient(0, 30, 0, 130); g.addColorStop(0, '#fff8d8'); g.addColorStop(.45, '#ffd257'); g.addColorStop(1, '#e08a14'); c.fillStyle = g; c.fill();
      c.lineWidth = 4; c.strokeStyle = '#fff4c4'; c.lineJoin = 'round'; c.stroke();
      for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * TAU / 5, b = an + Math.PI / 5; c.beginPath(); c.moveTo(80, 80); c.lineTo(80 + Math.cos(an) * 50, 80 + Math.sin(an) * 50); c.lineTo(80 + Math.cos(b) * 23, 80 + Math.sin(b) * 23); c.closePath(); c.fillStyle = 'rgba(255,255,255,.28)'; c.fill(); }
    }
    cx.save(); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(giro); const k = r / 50 * 80; cx.drawImage(estrelaSpr, -k, -k, k * 2, k * 2); cx.restore();
  }
  /* anel em 3D: raio, giro próprio (ax, ay), lugar na profundidade (z), giro do conjunto em X (tx) e inclinação na tela
     (rolo). Devolve os pontos já projetados: [x, y, escala] (escala maior = mais perto da câmera) */
  function anel3d(X, Y, raio, ax, ay, z, tx, rolo, n = 72) {
    const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay), ct = Math.cos(tx), st = Math.sin(tx), cr = Math.cos(rolo), sr = Math.sin(rolo), F = VH() * 1.15, P = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n * TAU, x0 = Math.cos(f) * raio, y0 = Math.sin(f) * raio;
      const y1 = y0 * ca, z1 = y0 * sa, x2 = x0 * cb + z1 * sb, z2 = -x0 * sb + z1 * cb + z;
      const y3 = y1 * ct - z2 * st, z3 = y1 * st + z2 * ct, s = F / Math.max(30, F + z3), px = x2 * s, py = y3 * s;
      P.push([X + px * cr - py * sr, Y + px * sr + py * cr, s]);
    }
    return P;
  }
  // risca o anel com brilho (três passadas, sem sombra borrada) e a metade da frente mais grossa
  function tracar(cx, P, larg, cor, claro, a, tracos) {
    if (!(a > .004)) return;
    let med = 0; for (const p of P) med += p[2]; med /= P.length;
    const passa = (w, c) => { cx.lineWidth = w; cx.strokeStyle = c; cx.beginPath(); P.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); };
    const w = larg * Math.min(3.2, med);
    cx.lineJoin = 'round'; cx.lineCap = 'round';
    passa(w * 5.5, rgba(cor, .11 * a)); passa(w * 2.5, rgba(cor, .32 * a)); passa(w, rgba(claro, .92 * a));
    if (tracos) { cx.setLineDash(tracos.d); cx.lineDashOffset = tracos.o; passa(w * 2.1, rgba(claro, .5 * a)); cx.setLineDash([]); }
    // a parte mais perto da câmera
    cx.lineWidth = w * 1.9; cx.strokeStyle = rgba(claro, .55 * a); cx.beginPath();
    let dentro = false; for (const p of P) { if (p[2] > med * 1.02) { dentro ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); dentro = true; } else dentro = false; }
    cx.stroke();
  }

  /* ===== Sincro em tela cheia =====
     v160: o Carlos achou a Sincro fraca e atrasada (medido: 1,2 s quase sem nada na tela, a carta no campo só aos 4,5 s e
     mais 1,5 s de espera). Agora ela começa no primeiro quadro e segue a versão curta do Master Duel (anéis de frente aos
     1,33 s, saindo um a um até 2,35 s, estouro aos 2,75 s, carta para o campo aos 3,48 s), mais enxuta:
       0,00  as duas cartas saem das casas e crescem dos dois lados do meio da tela
       0,30  a primeira vira os anéis (um por estrela); a segunda solta as estrelas dela
       1,12  o túnel de anéis fica de frente para você
       1,06  os anéis passam pela câmera um a um, e as estrelas mergulham por eles até o meio
       1,66  estouro de luz: a Sincro nasce, com três anéis se abrindo em volta
       2,44  a mesa volta e a carta vai para a casa num voo só (o mesmo pouso das outras)
     Clicar adianta. Devolve o retângulo da carta grande, de onde o voo começa. */
  async function sincro(mats, els, F, meu, mal) {
    partCanvas();
    PART.itens = []; // sobras do pouso anterior apareceriam por cima do fundo escuro
    const q = Math.sqrt(R() / 1.3), ms = v => v * q, W = VW(), H = VH(), X = W / 2, Y = H * .45, som = T.som();
    const VERDE = '#38e884', CLARO = '#d6ffe6', FUNDO2 = mal ? '#a06bff' : '#38e884';
    const junta = mats.length > 2 || !!(F && F.juntos); // v170: a Sincro dos quatro: um anel e uma estrela para cada pessoa
    const nA = junta ? 4 : lim(mats[0].nivel || 4, 1, 8), nB = junta ? 4 : lim((mats[1] && mats[1].nivel) || nA, 1, 8);
    const ANEIS = ms(300), FRENTE = ms(1120), SAI = ms(1060), NASCE = ms(1660), VAI = ms(2440), FIM = VAI + ms(700);
    const fundo = document.createElement('div');
    fundo.className = 'sincro-escuro' + (mal ? ' mal' : '');
    document.body.append(fundo);
    fundo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms(240), easing: 'ease-out', fill: 'forwards' });
    const grande = (c, w, cls = '') => {
      const d = document.createElement('div');
      d.className = 'sincro-carta ' + cls;
      d.innerHTML = htmlCarta(c, { solta: true, inteira: true }); // v170: com a arte inteira (antes ia a miniatura esticada)
      d.style.cssText = `left:${X - w / 2}px;top:${Y - w * .7}px;width:${w}px;height:${w * 1.4}px;--w:${w}px`;
      document.body.append(d);
      return d;
    };
    // os dois materiais saem das casas, crescem dos dois lados do meio e se desfazem em luz
    const metade = Math.ceil(els.length / 2), fora = els.length > 2 ? 1.2 : 1, wM = H * (els.length > 2 ? .3 : .36) / 1.4, afasta0 = Math.min(W * .17, H * .36);
    const cartas = els.map((el, i) => {
      const r = el.getBoundingClientRect(), s = i < metade ? -1 : 1, q = i < metade ? metade - 1 - i : i - metade, afasta = afasta0 + q * wM * fora, d = grande(mats[i], wM), k = Math.max(r.width, 1) / wM;
      const P = 'perspective(1400px) ';
      d.animate([
        { transform: P + `translate(${r.left + r.width / 2 - X}px,${r.top + r.height / 2 - Y}px) scale(${k}) rotateY(0deg)`, filter: 'brightness(1)', opacity: 1, easing: 'cubic-bezier(.2,.75,.25,1)' },
        { transform: P + `translate(${s * afasta}px,0px) scale(1) rotateY(${-s * 24}deg)`, filter: 'brightness(1.12)', opacity: 1, offset: .47, easing: 'cubic-bezier(.45,0,.8,.6)' },
        { transform: P + `translate(${s * afasta * .9}px,${-H * .012}px) scale(1.03) rotateY(${-s * 34}deg)`, filter: 'brightness(1.5)', opacity: 1, offset: .66, easing: 'cubic-bezier(.4,0,.9,.6)' },
        { transform: P + `translate(${s * afasta * .55}px,${-H * .02}px) scale(.86) rotateY(${-s * 86}deg)`, filter: 'brightness(3)', opacity: 0 }], { duration: ms(640), fill: 'forwards' });
      el.style.visibility = 'hidden';
      return d;
    });
    if (som.sincroAneis) som.sincroAneis(SAI / 1000);
    let acabou = false; // com a aba escondida os quadros param e o duelo segue: na volta, a carta não pode nascer depois da limpeza
    let nova = null, nome = null, nasceu = false, vai = false, sorte = false;
    const t0 = { v: performance.now() };
    // pontos de luz que passam por você (o fundo anda para a frente; acelera quando os anéis saem)
    const poeira = Array.from({ length: 120 }, () => ({ a: ac(0, TAU), r: ac(.1, 1), d: ac(.06, 1), t: ac(.7, 2) }));
    const soltas = Array.from({ length: 58 }, () => ({ a: ac(0, TAU), v: ac(.12, .62), t: ac(2.5, 8), vida: ac(650, 1300), sobe: ac(.02, .12) }));
    const dz = H * .19, passo = ms(400) / nA;
    const aneis = Array.from({ length: nA }, (_, i) => ({ z: (i - (nA - 1) / 2) * dz, raio: H * .235, i }));
    const soltos = [{ raio: H * .325, ax: 2.6, ay: -1.9, l: 1.5 }, { raio: H * .13, ax: -3.4, ay: 2.4, l: 1.3 }];
    const X1 = X - afasta0 * .55, X2 = X + afasta0 * .55;
    const nascer = () => {
      nasceu = true;
      cartas.forEach(c => c.remove());
      if (som.sincroNasce && !sorte) som.sincroNasce();
      if (!F) return;
      const wF = H * .54 / 1.4;
      nova = grande(F, wF, 'nova');
      nova.animate([
        { transform: 'perspective(1500px) translateY(9vh) rotateX(-66deg) rotateZ(-7deg) scale(.42)', opacity: 0, filter: 'brightness(3.4)' },
        { opacity: 1, offset: .16, filter: 'brightness(2.6)' },
        { transform: 'perspective(1500px) translateY(0) rotateX(0deg) rotateZ(0deg) scale(1)', opacity: 1, filter: 'brightness(1)' }], { duration: ms(430), easing: 'cubic-bezier(.16,.8,.28,1)', fill: 'forwards' })
        .finished.then(() => { if (nova && !vai) nova.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.035)' }], { duration: ms(900), easing: 'linear', fill: 'forwards' }); }, () => { });
      nome = document.createElement('div');
      nome.className = 'sincro-nome' + (mal ? ' mal' : '');
      nome.innerHTML = `<i>${'★'.repeat(Math.max(1, F.nivel || 1))}</i><b></b><span>Sincro</span>`;
      nome.querySelector('b').textContent = F.nome;
      document.body.append(nome);
      nome.animate([{ opacity: 0, transform: 'translate(-50%,18px)', letterSpacing: '.12em' }, { opacity: 1, transform: 'translate(-50%,0)', letterSpacing: '.01em' }], { duration: ms(360), delay: ms(150), easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' });
    };
    let acaba;
    const fim = new Promise(res => { acaba = res; });
    // clicar adianta: a primeira vez vai para o estouro; a segunda, direto para o campo
    const pular = () => { const t = performance.now() - t0.v; if (t < NASCE) t0.v -= NASCE - t; else if (t < VAI) t0.v -= VAI - t; };
    addEventListener('pointerdown', pular, true);
    const segura = setTimeout(() => acaba(), VAI + 1500);
    try {
      PART.itens.push({ passo(cx, dt, agora) {
        if (acabou && !nasceu) return false;
        const t = agora - t0.v;
        if (t >= NASCE - ms(330) && !sorte && som.sincroNasce) { sorte = true; som.sincroNasce(); }
        if (t >= NASCE && !nasceu) nascer();
        if (t >= VAI && !vai) { vai = true; acaba(); }
        if (t > FIM) return false;
        const some = t > VAI ? Math.max(0, 1 - (t - VAI) / ms(260)) : 1, entra = lim(t / ms(260));
        // o fundo que anda
        const vel = t < SAI ? .16 : t < NASCE ? mix(.16, 1.15, ei((t - SAI) / (NASCE - SAI))) : .1;
        cx.fillStyle = rgba(CLARO, 1);
        for (const P of poeira) {
          P.d -= vel * dt; if (P.d < .05) { P.d = 1; P.a = ac(0, TAU); P.r = ac(.1, 1); }
          const k = H * .34 / P.d, x = X + Math.cos(P.a) * P.r * k * 1.5, y = Y + Math.sin(P.a) * P.r * k;
          if (x < -9 || x > W + 9 || y < -9 || y > H + 9) continue;
          cx.globalAlpha = lim((1 - P.d) * 1.5) * .6 * entra * some; cx.beginPath(); cx.arc(x, y, Math.min(4.5, P.t * .55 / P.d), 0, TAU); cx.fill();
        }
        cx.globalAlpha = 1;
        if (t > ms(120) && t < NASCE + ms(60)) {
          // névoa de luz atrás de tudo
          luz(cx, X, Y, H * .7, FUNDO2, .2 * lim((t - ms(120)) / ms(500)));
          // o conjunto dos anéis: começa como uma coluna vista de lado (junto da 1ª carta) e vira de frente para a câmera
          const g = eio((t - ANEIS) / (FRENTE - ANEIS)), tx = mix(98, 0, g) * RAD, rolo = mix(-22, 0, g) * RAD, xs = mix(X1, X, eio((t - ANEIS) / ms(460)));
          const F3 = H * 1.15;
          for (const A of aneis) {
            const u = lim((t - ANEIS - A.i * ms(55)) / ms(380)); if (u <= 0) continue;
            const s = (t - SAI - A.i * passo) / ms(360); if (s >= 1) continue;
            const z0 = A.z - H * .16 * eio((t - ANEIS - ms(300)) / (NASCE - ANEIS - ms(300))), z = s > 0 ? mix(z0, -F3 * .965, Math.pow(s, 1.75)) : z0, a = s > 0 ? 1 - Math.pow(s, 3) : 1;
            const treme = (1 - g) * .5, P = anel3d(xs, Y, A.raio * eo(u), Math.sin(A.i * 1.7 + t / ms(210)) * treme, Math.cos(A.i * 2.3 + t / ms(260)) * treme, z, tx, rolo);
            tracar(cx, P, H * .0052, VERDE, CLARO, a * lim(u * 1.6), { d: [H * .03, H * .05], o: -t * .09 * (A.i % 2 ? 1 : -1) });
          }
          // dois anéis finos girando como um giroscópio em volta (alinham junto com o túnel)
          soltos.forEach((S, i) => {
            const u = lim((t - ANEIS - ms(90) * i) / ms(420)); if (u <= 0) return;
            const s = (t - SAI - ms(300) - i * ms(70)) / ms(280); if (s >= 1) return;
            const v = 1 - eio((t - ANEIS) / (FRENTE - ANEIS));
            tracar(cx, anel3d(xs, Y, S.raio * eo(u) * (s > 0 ? 1 + ei(s) * 5 : 1), S.ax * v, S.ay * v, 0, tx * .6, rolo), H * .0021 * S.l, i ? VERDE : FUNDO2, CLARO, .8 * u * (s > 0 ? 1 - s : 1));
          });
          // as estrelas da 2ª carta: saem dela, formam uma roda na frente do túnel e mergulham uma por anel até o meio
          let chegaram = 0;
          for (let i = 0; i < nB; i++) {
            const u = lim((t - ms(380) - i * ms(50)) / ms(520)); if (u <= 0) continue;
            const m = (t - SAI - i * ms(400) / nB) / ms(300), f = i / nB * TAU - Math.PI / 2 + t / ms(900), rr = nB > 1 ? H * .085 : 0;
            const ax = X + Math.cos(f) * rr, ay = Y + Math.sin(f) * rr, e = eio(u);
            let x = mix(X2 + (i - (nB - 1) / 2) * H * .05, ax, e), y = mix(Y - H * .03, ay, e) - Math.sin(u * Math.PI) * H * .09, r = H * .036 * mix(.6, 1.25, e), a = lim(u * 3);
            if (m > 0) { const d = ei(m); x = mix(x, X, d); y = mix(y, Y, d); r *= mix(1, .14, eo(m)); if (m >= 1) { chegaram++; continue; } }
            luz(cx, x, y, r * 2.6, '#ffcf5e', .5 * a); estrela(cx, x, y, r, t / ms(700) * (i % 2 ? 1 : -1) * .6, a);
          }
          // o miolo de luz, que cresce a cada estrela que chega
          const cheio = chegaram / nB, foco = lim((t - ms(700)) / ms(500));
          if (foco > 0) { luz(cx, X, Y, H * (.05 + .1 * foco + .16 * cheio), CLARO, .55 * foco + .4 * cheio); luz(cx, X, Y, H * (.16 + .22 * cheio), VERDE, .45 * foco + .35 * cheio); }
        }
        if (t >= NASCE) {
          const u = (t - NASCE);
          // o estouro: uma luz só, que abre e se apaga (sem piscar)
          { const k = u / ms(620); if (k < 1) { luz(cx, X, Y, H * (.3 + .75 * eo(k)), CLARO, Math.pow(1 - k, 1.5)); luz(cx, X, Y, H * (.4 + 1.1 * eo(k)), VERDE, .6 * (1 - k)); } }
          // três anéis grandes que se abrem em volta da carta, cada um numa inclinação
          [[74, -24, 0], [70, 34, 90], [80, 88, 190]].forEach(([inc, rl, at], i) => {
            const k = (u - ms(at)) / ms(950); if (k <= 0 || k >= 1) return;
            tracar(cx, anel3d(X, Y, H * mix(.16, .66 + i * .07, eo(k)), 0, 0, 0, inc * RAD, (rl + k * 26 * (i % 2 ? -1 : 1)) * RAD), H * .0052 * (1.15 - k * .8), i === 1 ? FUNDO2 : VERDE, CLARO, Math.pow(1 - k, 1.1) * some);
          });
          // pontos de luz soltos pelo estouro, que perdem força e sobem devagar
          for (const S of soltas) { const k = u / ms(S.vida); if (k >= 1) continue; const d = H * S.v * eo(k * 1.15) + H * .1; luz(cx, X + Math.cos(S.a) * d * 1.25, Y + Math.sin(S.a) * d - H * S.sobe * k, S.t * (1.5 - k * .7), k < .35 ? CLARO : VERDE, (1 - k) * .95); }
          // luz firme atrás da carta enquanto ela aparece
          luz(cx, X, Y, H * .5, FUNDO2, .5 * lim(u / ms(300)) * some); luz(cx, X, Y, H * .36, VERDE, .42 * lim(u / ms(300)) * some);
        }
      } });
      partRodar();
      await fim;
    } finally {
      acabou = true;
      clearTimeout(segura);
      removeEventListener('pointerdown', pular, true);
      cartas.forEach(c => c.remove());
      const dNova = nova, dNome = nome;
      if (dNome) dNome.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(160), fill: 'forwards' }).finished.then(() => dNome.remove(), () => dNome.remove());
      fundo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(320), easing: 'ease-in-out', fill: 'forwards' }).finished.then(() => fundo.remove(), () => fundo.remove());
      setTimeout(() => { fundo.remove(); if (dNome) dNome.remove(); }, 1200);
      // a cópia grande só sai dois quadros depois, quando a carta de verdade já está voando por cima dela
      if (dNova) requestAnimationFrame(() => requestAnimationFrame(() => dNova.remove()));
    }
    const cr = nova && nova.querySelector('.carta');
    return cr ? cr.getBoundingClientRect() : null;
  }

  return { sincro, luz, estrela, anel3d, tracar };
};
