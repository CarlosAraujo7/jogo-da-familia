/* v179 · Balões e reações do duelo (pedido do Carlos em 27/12/2026: reações mais bem posicionadas, balões menores e um balão para cada reação).
   - Um desenho por assunto: fala (liso), dor (espinhos), susto (tremido, em ziguezague), vitoria (dourado, com cantos), ataque (cortado, inclinado) e
     pensa (nuvem com bolinhas). O contorno é feito no tamanho do texto, então o balão nunca sobra nem corta.
   - A reação mora na margem ao lado do campo, colada no painel da pessoa, e nunca por cima das casas. Cada pessoa tem uma por vez.
   Quem decide quando alguém reage é o jogo.js (reacao) e a imersao-historia.js (fala); aqui fica só o desenho e o lugar. */
window.BaloesDuelo = function (T) {
  const NS = 'http://www.w3.org/2000/svg', TAU = Math.PI * 2;
  const COR = {
    fala: ['#fffaf0', '#3a2a1c', '#2a1d17'], dor: ['#ffe5df', '#a8281e', '#4a110c'], susto: ['#eaf2fb', '#2f4c74', '#16263d'],
    vitoria: ['#fff1c2', '#a87417', '#3d2806'], ataque: ['#2b1712', '#d9813c', '#fff0dc'], pensa: ['#f6f3ee', '#6d665c', '#38332c'],
  };
  // o contorno: pontos em volta do retângulo do texto (0,0 a w,h). rabo = para onde a ponta aponta: esq, dir, baixo ou cima
  function contorno(tipo, w, h, rabo) {
    const P = [], f = n => n.toFixed(1), por = (n, fn) => { for (let i = 0; i < n; i++) P.push(fn(i / n * TAU, i)); };
    const ponta = { esq: [-13, h * .72], dir: [w + 13, h * .72], baixo: [w * .2, h + 13], cima: [w * .8, -13] }[rabo] || [-13, h * .72];
    const rx = w / 2, ry = h / 2, quad = (a, p = 5) => { const c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), -1 / p); return [c * k, s * k]; }; // retângulo de cantos macios
    if (tipo === 'dor' || tipo === 'susto') {
      const n = tipo === 'dor' ? Math.max(18, Math.round((w + h) / 13) * 2) : Math.max(26, Math.round((w + h) / 8) * 2), alvo = Math.atan2((ponta[1] - ry) / ry, (ponta[0] - rx) / rx);
      let perto = 0, menor = 9; for (let i = 0; i < n; i += 2) { const d = Math.abs(Math.atan2(Math.sin(i / n * TAU - alvo), Math.cos(i / n * TAU - alvo))); if (d < menor) { menor = d; perto = i; } }
      por(n, (a, i) => { if (i === perto) return ponta; const [x, y] = quad(a, tipo === 'dor' ? 3 : 5), v = Math.sin(i * 12.9) * .5 + .5, k = i % 2 ? -1 : tipo === 'dor' ? 5 + v * 6 : 3 + v * 1.5; return [rx + x * rx + x * k, ry + y * ry + y * k]; });
      return 'M' + P.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
    }
    if (tipo === 'pensa') {
      const n = Math.max(9, Math.round((w + h) / 24)); por(n, a => { const [x, y] = quad(a, 3.4); return [rx + x * (rx + 1), ry + y * (ry + 1)]; });
      return 'M' + f(P[0][0]) + ' ' + f(P[0][1]) + P.map((p, i) => { const q = P[(i + 1) % n], r = Math.hypot(q[0] - p[0], q[1] - p[1]) * .56; return `A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`; }).join('') + 'Z';
    }
    if (tipo === 'ataque') { // cortado, como golpe de lâmina
      const c = 9, base = { esq: [[c * .3, h * .82], ponta, [c * .1, h * .5]], dir: [], baixo: [], cima: [] };
      if (rabo === 'dir') return `M${c} -2L${w + 5} -2L${w} ${f(h * .5)}L${f(ponta[0])} ${f(ponta[1])}L${w - 2} ${f(h * .84)}L${w - c} ${h + 2}L-5 ${h + 2}Z`;
      if (rabo === 'baixo') return `M${c} -2L${w + 5} -2L${w - c} ${h + 2}L${f(w * .34)} ${h + 2}L${f(ponta[0])} ${f(ponta[1])}L${f(w * .18)} ${h + 2}L-5 ${h + 2}Z`;
      if (rabo === 'cima') return `M${c} -2L${f(w * .68)} -2L${f(ponta[0])} ${f(ponta[1])}L${f(w * .84)} -2L${w + 5} -2L${w - c} ${h + 2}L-5 ${h + 2}Z`;
      return `M${c} -2L${w + 5} -2L${w - c} ${h + 2}L-5 ${h + 2}L${f(base.esq[0][0])} ${f(base.esq[0][1])}L${f(ponta[0])} ${f(ponta[1])}L${f(base.esq[2][0] + 3)} ${f(h * .5)}Z`;
    }
    // fala e vitoria: retângulo arredondado com a ponta
    const r = tipo === 'vitoria' ? 5 : Math.min(12, h / 2), y = Math.min(h - r - 2, h * .72), g = { esq: [`L0 ${f(y + 6)}L${f(ponta[0])} ${f(ponta[1])}L0 ${f(y - 6)}`, ''], dir: ['', `L${w} ${f(y - 6)}L${f(ponta[0])} ${f(ponta[1])}L${w} ${f(y + 6)}`] };
    const baixo = rabo === 'baixo' ? `L${f(w * .32)} ${h}L${f(ponta[0])} ${f(ponta[1])}L${f(w * .18)} ${h}` : '', cima = rabo === 'cima' ? `L${f(w * .68)} 0L${f(ponta[0])} ${f(ponta[1])}L${f(w * .82)} 0` : '';
    return `M${r} 0${cima}L${w - r} 0Q${w} 0 ${w} ${r}${rabo === 'dir' ? g.dir[1] : ''}L${w} ${f(h - r)}Q${w} ${h} ${f(w - r)} ${h}${baixo}L${r} ${h}Q0 ${h} 0 ${f(h - r)}${rabo === 'esq' ? g.esq[0] : ''}L0 ${r}Q0 0 ${r} 0Z`;
  }
  /* o balão pronto. Precisa estar na página para medir: chame vestir() depois de pôr na tela */
  function balao(txt, tipo = 'fala', { cls = '' } = {}) {
    if (!COR[tipo]) tipo = 'fala';
    const d = document.createElement('div'); d.className = `bal bal-${tipo} ${cls}`; d.dataset.tipo = tipo; d.style.color = COR[tipo][2];
    const s = document.createElement('span'); s.textContent = txt; d.append(s); return d;
  }
  // o balão encolhe até a linha mais comprida (sem sobra) e ganha o contorno
  function vestir(d, rabo = 'esq') {
    const s = d.firstElementChild, tipo = d.dataset.tipo, r = document.createRange(); r.selectNodeContents(s);
    const esc = s.getBoundingClientRect().width / (s.offsetWidth || 1) || 1, w0 = r.getBoundingClientRect().width / esc; if (w0) s.style.width = Math.ceil(w0 + 1) + 'px';
    const w = d.offsetWidth, h = d.offsetHeight, [fundo, linha] = COR[tipo], sv = document.createElementNS(NS, 'svg'), p = contorno(tipo, w, h, rabo);
    sv.setAttribute('viewBox', `0 0 ${w} ${h}`); sv.setAttribute('width', w); sv.setAttribute('height', h);
    const bolas = tipo === 'pensa' ? { esq: [[-9, h * .82, 5], [-19, h * .98, 3]], dir: [[w + 9, h * .82, 5], [w + 19, h * .98, 3]], baixo: [[w * .22, h + 10, 5], [w * .14, h + 20, 3]], cima: [[w * .78, -10, 5], [w * .86, -20, 3]] }[rabo] : [];
    sv.innerHTML = `<path d="${p}" fill="${fundo}" stroke="${linha}" stroke-width="2.2" stroke-linejoin="${tipo === 'dor' || tipo === 'ataque' ? 'miter' : 'round'}"/>` + bolas.map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${fundo}" stroke="${linha}" stroke-width="2"/>`).join('')
      + (tipo === 'vitoria' ? `<rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="3" fill="none" stroke="${linha}" stroke-opacity=".45" stroke-width="1"/>` : '');
    d.prepend(sv); return d;
  }

  /* ---------- o lugar ---------- */
  const cx = e => e && e.getBoundingClientRect(), vis = r => r && r.width > 1 && r.height > 1;
  /* a margem livre ao lado do campo de quem reage: um retângulo que não toca as casas, as pilhas, o botão da habilidade nem o medalhão */
  function margem(P) {
    const W = T.VW(), H = T.VH(), meu = P.id === T.eu(), M = document.getElementById('mesa'), el = T.elJog(P), g = cx(T.campoDe(P.id)) || { left: W * .3, right: W * .7, top: 0, bottom: H };
    const pn = cx(el && (el.classList.contains('meu-info') ? el : el.querySelector('.op-cab'))) || { left: 12, right: 200, top: 60, bottom: 120 };
    if (T.cel()) { const L = cx(M.querySelector('.meu-grade')) || g; return meu ? { x: 10, y: 0, w: W - 20, h: Math.max(80, pn.top - 8), ancora: 'baixo' } : { x: 10, y: Math.min(pn.bottom + 6, L.top), w: W - 20, h: 90, ancora: 'cima' }; }
    if (T.quatro() && !meu) return { x: Math.max(12, g.left), y: g.bottom + 10, w: Math.min(340, W - 24), h: 100, ancora: 'cima', campo: g };
    const blocos = [...M.querySelectorAll(`.cap-hab.${meu ? 'meu' : 'deles'}, .pilha, .pilha-gel, .medalhao, .cap-ev, .cap-termo, .cap-plat`)].map(cx).filter(vis);
    if (meu) {
      const x = 14, w = g.left - x - 14; let baixo = pn.top - 10, cima = H * .3;
      for (const b of blocos) if (b.left < x + w && b.right > x) { if (b.top > H * .6) baixo = Math.min(baixo, b.top - 10); else if (b.bottom > cima && b.top < H * .6) cima = Math.max(cima, b.bottom + 10); }
      return { x, y: cima, w, h: baixo - cima, ancora: 'baixo' };
    }
    const x = g.right + 14, w = W - 14 - x; let cima = pn.bottom + 10, baixo = H * .56;
    for (const b of blocos) if (b.left < x + w && b.right > x) { if (b.bottom < H * .36) cima = Math.max(cima, b.bottom + 12); else if (b.top < baixo && b.top > H * .3) baixo = Math.min(baixo, b.top - 10); }
    return { x, y: cima, w, h: baixo - cima, ancora: 'cima' };
  }

  /* ---------- a reação ---------- */
  const vivas = new Map(); // id → { el, ate, peso }
  function tirar(id) { const v = vivas.get(id); if (!v) return; vivas.delete(id); v.el.classList.add('sai'); setTimeout(() => v.el.remove(), 220); }
  const limpar = () => { for (const id of [...vivas.keys()]) tirar(id); };
  const ocupado = id => { const v = vivas.get(id); return v && performance.now() < v.ate ? v : null; };
  /* tipo: o desenho do balão · rosto: a imagem (quadrada) ou vazio · corpo: a pose de corpo inteiro, só nos momentos grandes ·
     peso: 1 comum, 2 importante, 3 decisivo. Uma reação mais fraca nunca corta a mais forte. */
  function reagir(P, { tipo = 'fala', txt = '', rosto = '', corpo = '', peso = 1, ms = 0 } = {}) {
    const antes = ocupado(P.id); if (antes && antes.peso >= peso) return false;
    if (document.querySelector('.cena-hist, .cara-hist, .chefe-entra, .sobre.hist-pc, .rsp')) return false; // cena, janela ou pergunta aberta: não disputa a atenção
    const m = margem(P), meu = P.id === T.eu(), cel = T.cel(), grande = !!corpo && !cel && m.w > 200;
    if (antes) tirar(P.id);
    const d = document.createElement('div'); d.className = `reag ${meu ? 'meu' : 'deles'} ${grande ? 'grande' : ''} r-${tipo}`; d.dataset.de = P.id; d.style.setProperty('--cor', T.cor(P));
    const f = document.createElement('div'); f.className = 'rg-fig'; if (grande || rosto) { const i = new Image(); i.alt = ''; i.src = grande ? corpo : rosto; f.append(i); d.append(f); }
    const b = txt ? balao(txt, tipo) : null; if (b) d.append(b);
    document.body.append(d);
    const fig = grande || rosto ? (grande ? Math.max(150, Math.min(250, T.VH() * .33, m.h)) : cel ? 58 : Math.round(Math.min(92, Math.max(66, T.VW() * .058)))) : 0, larg = grande ? fig * .56 : fig;
    f.style.width = larg + 'px'; f.style.height = fig + 'px';
    if (b) { b.style.maxWidth = Math.max(110, Math.min(cel ? 210 : 230, m.w - larg - 30)) + 'px'; vestir(b, meu ? 'esq' : 'dir'); }
    const w = d.offsetWidth, h = d.offsetHeight;
    let x = meu ? m.x : m.x + m.w - w, y = m.ancora === 'baixo' ? m.y + m.h - h : m.y;
    if (m.campo) x = Math.max(12, Math.min(T.VW() - w - 12, (m.campo.left + m.campo.right) / 2 - w / 2));
    const pl = m.campo && cx(document.querySelector('#mesa .hist-turno')); if (pl && x < pl.right + 8 && x + w > pl.left - 8 && y < pl.bottom && y + h > pl.top) x = Math.min(T.VW() - w - 12, pl.right + 12); // a placa de quem joga fica sempre à vista
    if (grande && !meu) y = Math.max(m.y, 8); if (grande && meu) y = Math.max(8, m.y + m.h - h);
    d.style.left = x + 'px'; d.style.top = y + 'px';
    const D = ms || Math.max(1700, Math.min(3400, 1100 + txt.length * 46)), v = { el: d, ate: performance.now() + D, peso };
    vivas.set(P.id, v); void d.offsetWidth; d.classList.add('entra');
    setTimeout(() => { if (vivas.get(P.id) === v) tirar(P.id); }, D);
    return true;
  }
  return { balao, vestir, reagir, limpar, tirar, ocupado, margem };
};
