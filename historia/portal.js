/* v186 · O PORTAL do fim de cada era (pedido do Carlos, 29/12/2026): no lugar do botão "Seguir", um portal com a cara daquela história, por onde
   já se vê a próxima. Ele gira sozinho, abre quando o mouse (ou o dedo, ou o Tab) chega perto, acompanha o ponteiro e puxa os dois para dentro no clique.
   Quem monta a página e decide para onde ele leva é o historia.js; aqui fica só o desenho.
   Era nova: a moldura entra em ../jogo/ui/portal-<mundo>.webp (artes_jogo.py --portais) e o que voa em volta entra em AR. Sem moldura, vale um aro simples. */
window.PORTAL = (() => {
  // o que cada era solta no ar em volta do portal: a forma, as cores e o quanto a imagem de dentro gira e ondula
  const AR = {
    fantasia: { forma: 'papel', cores: ['#e9d3a1', '#cfae74', '#9a8a78'], giro: 2.2, onda: .010 },
    espaco: { forma: 'estrela', cores: ['#f2ead8', '#d8b070', '#9fb3c4'], giro: 3.2, onda: .004 },
    musica: { forma: 'nota', cores: ['#f0c26a', '#e7ddc9', '#c9634f'], giro: 2.6, onda: .014 },
    heroi: { forma: 'gota', cores: ['#8a4512', '#c47a26', '#f3d28a'], giro: 1.8, onda: .012 },
    ninja: { forma: 'vapor', cores: ['#e8ddcc', '#b79f82', '#6b4426'], giro: 3.0, onda: .012 },
    mar: { forma: 'bolha', cores: ['#d6eef2', '#8fc5cf', '#f1e6cf'], giro: 3.6, onda: .020 },
    oeste: { forma: 'palha', cores: ['#e0b56c', '#c98d4a', '#f0dcae'], giro: 1.8, onda: .008 },
    neve: { forma: 'floco', cores: ['#ffffff', '#dcecf6', '#b7d3e6'], giro: 1.9, onda: .006 },
    pedra: { forma: 'brasa', cores: ['#d9703a', '#f0b25a', '#8a4a30'], giro: 2.0, onda: .010 },
    olimpo: { forma: 'bolha', cores: ['#ffffff', '#cfe4f4', '#f3d98e'], giro: 2.4, onda: .012 },
  };
  const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
  /* a imagem da próxima era torcida num redemoinho: fechado, gira e escurece; aberto, endireita e mostra o lugar */
  const FS = `precision mediump float;varying vec2 v;uniform sampler2D im;uniform float t,ab,giro,onda,prop;uniform vec2 m;
    float n(vec2 p){return sin(p.x*3.+t*.7)*.5+sin(p.x*5.-t*.45+p.y*4.)*.5;}
    void main(){float r=length(v),a=atan(v.y,v.x);float f=1.-ab*.9;
      float R=mix(.88,1.04,ab)+n(vec2(a,1.))*.03*f;
      float g=giro*f*pow(max(0.,1.-r),1.4)+t*.10*f;
      float rr=r+sin(r*22.-t*1.8)*onda*(.35+f);
      vec2 q=vec2(cos(a+g),sin(a+g))*rr;
      q=q*mix(.50,.46,ab)+m*mix(.02,.055,ab)*(1.-r*.5);
      vec3 c=texture2D(im,vec2(.5+q.x/prop,.5+q.y)).rgb;
      float e=.5+.5*sin(a*3.+log(r+.05)*5.+t*.9);
      c*=mix(1.,.62+.38*e,f*.85);
      c*=mix(1.05,1.28,ab)*(1.-smoothstep(.70,1.04,r)*.55);
      float al=1.-smoothstep(R-.05,R,r);
      gl_FragColor=vec4(mix(vec3(.03,.025,.03),c,al),1.);}`;

  function janelaGL(cv, url, cfg, est) {
    const gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return null;
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; }, P = gl.createProgram();
    gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null;
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
    const U = k => gl.getUniformLocation(P, k), u = { t: U('t'), ab: U('ab'), m: U('m') }; let ok = false;
    gl.uniform1f(U('giro'), cfg.giro); gl.uniform1f(U('onda'), cfg.onda);
    const im = new Image(); im.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.uniform1f(U('prop'), im.naturalWidth / im.naturalHeight); ok = true; cv.classList.add('on');
    }; im.src = url;
    return () => { if (!ok) return; const l = Math.min(900, Math.round(cv.clientWidth * Math.min(1.5, devicePixelRatio || 1))); if (l && cv.width !== l) cv.width = cv.height = l; gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(u.t, est.t); gl.uniform1f(u.ab, est.ab); gl.uniform2f(u.m, est.mx, -est.my); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  }

  // cada coisinha que voa: um desenho pequeno, chapado, sem brilho
  function desenha(x, forma, s, cor) {
    x.fillStyle = x.strokeStyle = cor; x.lineWidth = Math.max(1, s * .22); x.lineCap = 'round'; x.beginPath();
    if (forma === 'papel') { x.moveTo(-s, -s * .6); x.lineTo(s * .8, -s * .8); x.lineTo(s, s * .5); x.lineTo(-s * .7, s * .7); x.fill(); }
    else if (forma === 'nota') { x.ellipse(-s * .3, s * .7, s * .55, s * .4, -.4, 0, 7); x.fill(); x.beginPath(); x.moveTo(s * .2, s * .6); x.lineTo(s * .2, -s); x.lineTo(s * .9, -s * .6); x.stroke(); }
    else if (forma === 'gota') { x.moveTo(0, -s); x.quadraticCurveTo(s * .9, s * .3, 0, s * .8); x.quadraticCurveTo(-s * .9, s * .3, 0, -s); x.fill(); }
    else if (forma === 'bolha') { x.arc(0, 0, s * .8, 0, 7); x.stroke(); }
    else if (forma === 'palha') { x.moveTo(-s * 1.3, 0); x.quadraticCurveTo(0, -s * .5, s * 1.3, s * .1); x.stroke(); }
    else if (forma === 'floco') { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; x.moveTo(Math.cos(a) * -s, Math.sin(a) * -s); x.lineTo(Math.cos(a) * s, Math.sin(a) * s); } x.stroke(); }
    else if (forma === 'estrela') { x.arc(0, 0, s * .42, 0, 7); x.fill(); }
    else if (forma === 'vapor') { x.arc(0, 0, s * 1.1, 0, 7); x.globalAlpha *= .4; x.fill(); }
    else { x.moveTo(-s * .6, 0); x.lineTo(0, -s * .7); x.lineTo(s * .7, s * .1); x.lineTo(0, s * .6); x.fill(); }
  }

  /* liga o portal numa página já montada: S = a seção (.pt), url = o cenário da próxima era, ir = o que fazer depois da travessia (null = só olhar) */
  function ligar(S, { mundo, url, ir }) {
    const cfg = AR[mundo] || AR.fantasia, B = S.querySelector('.pt-porta'), G = B.querySelector('canvas'), A = S.querySelector('.pt-ar'), x = A.getContext('2d'), parado = calmo();
    const est = { t: 0, ab: 0, mx: 0, my: 0 }, alvo = { ab: 0, mx: 0, my: 0 }; let perto = 0, foco = false, dentro = false, indo = false, antes = 0, px = -9999, py = -9999;
    const pinta = janelaGL(G, url, cfg, est); if (!pinta) { G.replaceWith(Object.assign(document.createElement('div'), { className: 'pt-sem' })); B.querySelector('.pt-sem').style.backgroundImage = `url("${url}")`; }
    const N = matchMedia('(max-width: 820px)').matches ? 26 : 46, P = Array.from({ length: N }, () => nova({}, true));
    function nova(p, ja) { p.a = Math.random() * 6.283; p.d = ja ? .55 + Math.random() * 1.3 : 1.5 + Math.random() * .5; p.s = 3 + Math.random() * 5.5; p.g = Math.random() * 6.283; p.v = .6 + Math.random() * .8; p.c = cfg.cores[Math.random() * cfg.cores.length | 0]; p.ox = p.oy = 0; p.n = ja ? 1 : 0; return p; }
    S.addEventListener('pointermove', e => {
      const r = B.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), d = Math.hypot(dx, dy); px = e.clientX; py = e.clientY;
      dentro = d < 1; perto = Math.max(0, Math.min(1, (2.3 - d) / 1.3)); const k = Math.max(1, d); alvo.mx = dx / k; alvo.my = dy / k;
    });
    S.addEventListener('pointerleave', () => { dentro = false; perto = 0; alvo.mx = alvo.my = 0; px = -9999; });
    B.addEventListener('focus', () => { foco = B.matches(':focus-visible'); }); B.addEventListener('blur', () => { foco = false; });
    B.addEventListener('click', () => { if (ir && !indo) atravessa(); });
    function passo(agora) {
      if (!S.isConnected) return; requestAnimationFrame(passo); if (document.hidden) return;
      const dt = Math.min(.05, (agora - (antes || agora)) / 1000); antes = agora;
      alvo.ab = indo || dentro || foco ? 1 : perto * .55; const k = 1 - Math.exp(-dt * (indo ? 9 : 5)); for (const q of ['ab', 'mx', 'my']) est[q] += (alvo[q] - est[q]) * k;
      if (!parado) { est.t += dt * (1 + est.ab * .4); B.style.setProperty('--rx', `${(-est.my * 5).toFixed(2)}deg`); B.style.setProperty('--ry', `${(est.mx * 7).toFixed(2)}deg`); }
      if (pinta) pinta();
      const dpr = Math.min(1.5, devicePixelRatio || 1), w = S.clientWidth, h = S.clientHeight; if (A.width !== Math.round(w * dpr) || A.height !== Math.round(h * dpr)) { A.width = Math.round(w * dpr); A.height = Math.round(h * dpr); }
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      const r = B.getBoundingClientRect(), s0 = S.getBoundingClientRect(), z = s0.width / (w || 1) || 1, cx = (r.left - s0.left + r.width / 2) / z, cy = (r.top - s0.top + r.height / 2) / z, R = B.offsetWidth / 2;
      for (const p of P) {
        const v = parado ? 0 : p.v * (.10 + est.ab * .16 + (indo ? 1.6 : 0)); p.a += v * dt * 2.6 / Math.max(.35, p.d); p.d -= v * dt * .5; p.g += v * dt * 3; p.n = Math.min(1, p.n + dt * 1.4); if (p.d < .3) nova(p, false);
        let X = cx + Math.cos(p.a) * p.d * R * 1.12 + p.ox, Y = cy + Math.sin(p.a) * p.d * R + p.oy; const ax = X - (px - s0.left) / z, ay = Y - (py - s0.top) / z, q = Math.hypot(ax, ay); // o ponteiro empurra o que passa perto dele
        if (q < 90 && q > 1 && !parado) { p.ox += ax / q * (90 - q) * dt * 6; p.oy += ay / q * (90 - q) * dt * 6; } p.ox *= 1 - dt * 1.6; p.oy *= 1 - dt * 1.6;
        x.save(); x.translate(X, Y); x.rotate(p.g); x.globalAlpha = (Y < cy - R * 1.02 ? .3 : .85) * p.n * Math.min(1, Math.max(0, (p.d - .3) * 4)); desenha(x, cfg.forma, p.s * (.55 + .45 * Math.min(1, p.d)), p.c); x.restore();
      }
    }
    requestAnimationFrame(passo);
    // o clique: os dois são puxados para o meio, o portal cresce até tomar a tela e a próxima cena começa do escuro
    function atravessa() {
      indo = true; S.classList.add('indo'); const D = parado ? 260 : 1350, r = B.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (!parado) {
        S.querySelectorAll('.corpos .fig').forEach((f, i) => { const b = f.getBoundingClientRect(), dx = cx - b.left - b.width / 2, dy = cy - b.top - b.height / 2, e = getComputedStyle(f).transform, m = e === 'none' ? '' : e; f.animate([{ transform: m || 'none', opacity: 1, easing: 'cubic-bezier(.5,0,.8,.5)' }, { opacity: 1, offset: .75 }, { transform: `translate(${dx}px,${dy}px) rotate(${i ? -200 : 200}deg) scale(.04) ${m}`, opacity: 0 }], { duration: 900, delay: i * 90, fill: 'forwards' }); });
        B.querySelector('.pt-dentro').animate([{ transform: 'scale(1)' }, { transform: 'scale(.97)', offset: .2, easing: 'cubic-bezier(.6,0,.85,.4)' }, { transform: `scale(${(Math.hypot(innerWidth, innerHeight) / r.width * 2.1).toFixed(2)})` }], { duration: D, delay: 250, fill: 'forwards' });
      }
      S.querySelector('.pt-breu').animate([{ opacity: 0 }, { opacity: 0, offset: parado ? 0 : .72 }, { opacity: 1 }], { duration: D + (parado ? 0 : 250), fill: 'forwards' });
      setTimeout(ir, D + (parado ? 20 : 270));
    }
    return { atravessa };
  }
  return { ligar };
})();
