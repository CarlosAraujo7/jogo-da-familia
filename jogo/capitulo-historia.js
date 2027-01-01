/* O capítulo dentro do duelo (Modo História, Carlos x Virna, 1x1, no computador) · v163
   Três coisas que as regras já têm (motor.js) e que aqui ganham lugar na mesa:
   1. o acontecimento do lugar (S.evento): o selo à esquerda conta quantos turnos faltam; na hora, uma faixa diz o que é e
      a cena acontece na mesa (as canecas batem, a tocha passa, as velas se apagam, os meteoros caem);
   2. a habilidade de duelista (P.duelista): um anel que enche com a Paciência perdida, junto do painel de cada um;
   3. o termostato da campanha do espaço (S.termo): os graus na linha entre os campos, quem está com o controle, e o gelo
      ou o calor chegando pelas bordas da tela.
   Aqui só se desenha e se manda comando: quem muda o jogo é o motor, depois que a cena "acerta". Sem piscar, sem pulsar. */
window.CapituloHistoria = function (T) {
  'use strict';
  const { GH, MH, M, VW, VH, mesa, esc, rgba } = T;
  const { TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, cena, nuvem, solta, anel, objeto, arte, explosao, marcarFim, PAL } = GH;
  const { rio, facho, vapor, poeira, gotas, treme, veu, letra, mostra: mostra_, caixa, campo, fila, painel, mao, baralho, gel, tranco, sombra, redemoinho, CENA, monta } = MH;
  const som = (n, ...a) => { const f = T.som()[n]; if (f) try { f(...a); } catch (er) { console.warn('som', n, er); } }, mg = (n, desde = 0) => som('mg', n, desde);
  const OURO = '#ffcf5e', S = () => T.S(), eu = () => S().jogadores[T.eu()], outro = P => S().jogadores.find(x => x !== P), vivos = () => S().jogadores.filter(P => !P.fora);

  /* ===== desenhos: o objeto de cada acontecimento e de cada habilidade (jogo/golpes) ===== */
  const url = n => (window.GOLPES_ART || []).includes(n) ? `golpes/${n}.webp?v=${window.GOLPES_V || 1}` : (window.GOLPES_SVG || {})[n] || '';
  const icone = x => (window.ICONE_CAP || {})[x] || 'interroga', img = n => `<img src="${url(n)}" alt="" draggable="false">`;
  const deles = P => P.id !== T.eu();

  /* ===== o que fica na mesa ===== */
  const falta = E => { const f = M.faltaEvento(); return f <= 0 ? 'agora' : f === 1 ? 'no próximo turno' : `em ${f} turnos`; };
  function htmlEvento(E) {
    const f = Math.max(0, M.faltaEvento()), pips = Array.from({ length: E.cada }, (_, i) => `<i class="${i < E.cada - f ? 'foi' : ''}"></i>`).join('');
    return `<button class="cap-ev${f <= 1 ? ' perto' : ''}" data-acao="capitulo" aria-label="${esc(E.nome)}, ${falta(E)}. Ver o capítulo"><span class="ce-ic">${img(icone(E.fx))}</span><span class="ce-tx"><b>${esc(E.nome)}</b><small>${falta(E)}<em>${pips}</em></small></span></button>`;
  }
  const estadoHab = P => { const D = P.duelista; return D.usada ? 'Já usou neste duelo' : D.carga >= D.custo ? 'Pronta' : `Carga: ${D.carga} de ${D.custo}`; };
  function htmlHab(P) {
    const D = P.duelista; if (!D) return '';
    const meu = !deles(P), q = D.usada ? 0 : Math.min(1, D.carga / D.custo), pronta = !D.usada && D.carga >= D.custo, pode = meu && !M.podeDuelista(P) && !S().ui.ocupado;
    return `<button class="cap-hab ${meu ? 'meu' : 'deles'}${pronta ? ' pronta' : ''}${pode ? ' pode' : ''}${D.usada ? ' usada' : ''}" data-acao="duelista" data-quem="${P.id}" style="--q:${(q * 100).toFixed(1)}%" aria-label="Habilidade de duelista: ${esc(D.nome)}. ${estadoHab(P)}"><span class="ch-anel"><span class="ch-ic">${img(icone(D.id))}</span></span><span class="ch-tx"><b>${esc(D.nome)}</b><small>${pode ? `Pronta: ${matchMedia('(pointer: coarse)').matches ? 'toque' : 'clique'} para usar` : estadoHab(P)}</small></span></button>`;
  }
  // o que o ar faz com a força de todo mundo, escrito curto
  const contaTermo = n => n === 0 ? 'ATQ e DEF normais' : n > 0 ? `+${200 * n} ATQ, −${200 * n} DEF` : `−${-200 * n} ATQ, +${-200 * n} DEF`;
  function htmlTermo() {
    const K = S().termo; if (!K) return '';
    const D = K.dono == null ? null : S().jogadores[K.dono], minha = D && !deles(D), livre = !S().ui.ocupado;
    const bt = d => { const porque = M.podeTermo(eu(), d), ok = !porque && livre; return `<button data-acao="termo" data-d="${d}"${ok ? '' : ' disabled'} aria-label="${d > 0 ? 'Esquentar' : 'Esfriar'} 1 nível${porque ? ': ' + esc(porque) : ''}" title="${esc(porque || (d > 0 ? 'Esquentar 1 nível' : 'Esfriar 1 nível'))}">${img(d > 0 ? 'chama' : 'floco')}</button>`; };
    return `<div class="cap-termo ${minha ? 'comigo' : D ? 'com-ele' : ''}" data-n="${K.n}">${bt(-1)}<div class="ct-mostra"><b>${M.graus()}<sup>°</sup></b><span class="ct-nivel">${[-2, -1, 0, 1, 2].map(i => `<i${i === K.n ? ' class="on"' : ''}></i>`).join('')}</span><small>${contaTermo(K.n)}</small></div>${bt(1)}<span class="ct-dono">${D ? T.retrato(D) || '' : img('controle')}<small>${D ? 'com o controle' : 'ninguém pegou'}</small></span></div>`;
  }
  // v178, a campanha da Música: a plateia na linha entre os campos. O seu lado é o da esquerda; 3 passos enchem um lado
  const comQuem = n => n === 0 ? 'A plateia está dividida' : n > 0 ? (n >= M.PLATEIA.max ? 'A plateia está toda com você' : `Com você: ${n} de ${M.PLATEIA.max}`) : (-n >= M.PLATEIA.max ? `Toda com ${esc(outro(eu()).nome)}` : `Com ${esc(outro(eu()).nome)}: ${-n} de ${M.PLATEIA.max}`);
  function htmlPlateia() {
    if (!S().plateia) return '';
    const n = M.plateia(eu()), max = M.PLATEIA.max, E = eu(), O = outro(E);
    const passos = Array.from({ length: max * 2 + 1 }, (_, i) => { const k = max - i, on = k > 0 ? n >= k : k < 0 ? n <= k : n === 0; return `<i class="${k > 0 ? 'meu' : k < 0 ? 'dele' : 'meio'}${on ? ' on' : ''}${k === n ? ' aqui' : ''}"></i>`; }).join('');
    return `<button class="cap-plat ${n > 0 ? 'comigo' : n < 0 ? 'com-ele' : ''}" data-acao="capitulo" data-n="${n}" aria-label="${comQuem(n)}. Ver como funciona"><span class="cp-rosto meu">${T.retrato(E) || ''}</span><span class="cp-meio"><span class="cp-trilho">${passos}<span class="cp-gente" style="--p:${(max - n) / (max * 2) * 100}%">${img('plateia')}</span></span><small>${comQuem(n)}</small></span><span class="cp-rosto dele">${T.retrato(O) || ''}</span></button>`;
  }
  function html() {
    const s = S(); if (!s.historia) return '';
    return (s.evento ? htmlEvento(s.evento) : '') + s.jogadores.map(htmlHab).join('') + htmlTermo() + htmlPlateia();
  }
  // depois de cada desenho da mesa: casas na mira, combustível nos painéis, escuro e temperatura
  const TELA = {};
  const fixo = (cls, onde) => { let e = TELA[cls]; if (!e || !e.isConnected) { e = TELA[cls] = document.createElement('div'); e.className = cls; e.setAttribute('aria-hidden', 'true'); (onde || document.body).append(e); } return e; };
  // v180, Russópolis: as 3 luzes do Sinal, no painel de cada um
  const luzes = P => `<span class="cap-sinal ${(P.sinal || 0) >= M.SINAL.max ? 'cheio' : ''}" title="O Sinal no Céu: ${P.sinal || 0} de ${M.SINAL.max} luzes"><small>Sinal</small>${Array.from({ length: M.SINAL.max }, (_, i) => `<i class="${i < (P.sinal || 0) ? 'on' : ''}"></i>`).join('')}</span>`;
  function depois() {
    const s = S(); if (!s || !s.historia) return;
    if (s.sinal) for (const P of s.jogadores) { const pac = mesa.querySelector(`[data-pac="${P.id}"]`), pn = pac && pac.closest('.meu-info, .op-cab'), e = pn && pn.querySelector('.cap-sinal'); if (e) e.outerHTML = luzes(P); else if (pn) pn.insertAdjacentHTML('beforeend', luzes(P)); }
    for (const P of s.jogadores) {
      const L = M.marcadas(P), f = L.length && fila(P, 'monstros');
      if (f) { const C = f.el.querySelectorAll('.slot'); for (const k of L) if (C[k]) { C[k].classList.add('na-mira'); if (M.faltaEvento() <= 1) C[k].classList.add('ja'); C[k].insertAdjacentHTML('beforeend', `<span class="mira-met" aria-hidden="true">${img('meteoro')}</span>`); } }
    }
    fixo('cap-escuro').classList.toggle('on', s.escuro === s.turno && !s.fim);
    if (s.termo) { const b = fixo('clima-borda'); if (b.dataset.n !== String(s.termo.n)) { b.dataset.n = s.termo.n; gelo(b); } }
  }

  /* ===== o gelo que cresce pelas bordas: geada de janela, desenhada uma vez só, com a mesa parada ===== */
  let geada = null, fazendo = false;
  const gelo = b => { if (geada) b.style.setProperty('--geada', geada); else if (!fazendo) { fazendo = true; (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => desenhaGelo(u => { geada = u; document.querySelectorAll('.clima-borda').forEach(gelo); }), { timeout: 1500 }); } };
  function desenhaGelo(pronto) {
    const W = 960, H = 540, c = document.createElement('canvas'); c.width = W; c.height = H; const cx = c.getContext('2d'); cx.lineCap = 'round';
    let sem = 71; const al = (a, z) => a + ((sem = sem * 48271 % 2147483647) / 2147483647) * (z - a);
    // 1. a camada branca colada na borda: desigual, e mais grossa nos cantos
    const w = 240, h = 135, n = document.createElement('canvas'); n.width = w; n.height = h; const nx = n.getContext('2d'), D = nx.createImageData(w, h), G = 19, gr = Array.from({ length: G * G }, () => al(0, 1)), s = t => t * t * (3 - 2 * t);
    const ru = (x, y) => { const X = x * (G - 1), Y = y * (G - 1), i = Math.min(G - 2, X | 0), j = Math.min(G - 2, Y | 0), u = s(X - i), v = s(Y - j), k = j * G + i; return (gr[k] + (gr[k + 1] - gr[k]) * u) * (1 - v) + (gr[k + G] + (gr[k + G + 1] - gr[k + G]) * u) * v; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const d = Math.min(x, y, w - 1 - x, h - 1 - y), canto = Math.min(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)), g = 2 + 9 * ru(x / w, y / h) + 15 * Math.max(0, 1 - canto / 52), a = Math.max(0, 1 - d / g), o = (y * w + x) * 4;
      D.data[o] = 224; D.data[o + 1] = 242; D.data[o + 2] = 255; D.data[o + 3] = 176 * a * a;
    }
    nx.putImageData(D, 0, 0); cx.imageSmoothingQuality = 'high'; cx.drawImage(n, 0, 0, W, H);
    // 2. as plumas: um talo curvo com muitas barbas juntas a uns 55 graus, menores perto da ponta
    cx.strokeStyle = '#f1faff';
    const risco = (x, y, X, Y, a, l) => { cx.globalAlpha = a; cx.lineWidth = l; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(X, Y); cx.stroke(); };
    const pluma = (x, y, a, l, curva) => {
      const N = Math.max(8, Math.round(l / 2.7)), P = [];
      for (let i = 0; i <= N; i++) { P.push([x, y, a]); x += Math.cos(a) * l / N; y += Math.sin(a) * l / N; a += curva / N + al(-.03, .03); }
      for (let i = 1; i < N; i++) { const t = i / N, [px, py, an] = P[i], base = l * .36 * Math.pow(1 - t, .75) * Math.min(1, .35 + t * 4);
        for (const z of [-1, 1]) { const L = base * al(.7, 1.12), b = an + z * al(.88, 1.04), ex = px + Math.cos(b) * L, ey = py + Math.sin(b) * L;
          risco(px, py, ex, ey, .46 - .22 * t, .95 - .4 * t);
          if (L > 10) for (const f of [.35, .6, .82]) for (const q of [-1, 1]) { const m = L * .22 * (1 - f * .7), g = b + q * .95, bx = px + (ex - px) * f, by = py + (ey - py) * f; risco(bx, by, bx + Math.cos(g) * m, by + Math.sin(g) * m, .26, .55); } } }
      cx.globalAlpha = .62; cx.lineWidth = 1.2; cx.beginPath(); P.forEach(([X, Y], i) => i ? cx.lineTo(X, Y) : cx.moveTo(X, Y)); cx.stroke();
    };
    for (let p = al(0, 20); p < 2 * (W + H); p += al(20, 44)) {
      let x, y, a; if (p < W) { x = p; y = -3; a = Math.PI / 2; } else if (p < W + H) { x = W + 3; y = p - W; a = Math.PI; } else if (p < 2 * W + H) { x = p - W - H; y = H + 3; a = -Math.PI / 2; } else { x = -3; y = p - 2 * W - H; a = 0; }
      const canto = Math.min(Math.hypot(x, y), Math.hypot(W - x, y), Math.hypot(x, H - y), Math.hypot(W - x, H - y));
      pluma(x, y, a + al(-.62, .62), al(20, 46) + 74 * Math.pow(Math.max(0, 1 - canto / 230), 1.4), al(-.8, .8));
    }
    c.toBlob(b => b && pronto(`url(${URL.createObjectURL(b)})`), 'image/png');
  }

  /* ===== janelas ===== */
  // quanto falta de cada objetivo: [quanto já fez, quanto precisa] ou o texto de como está agora
  const ANDA = { sincro: (e) => [e.sincros, 1], direto: e => [e.diretos, 2], golpeao: (e, P) => [Math.min(2500, P.maiorGolpe || 0), 2500], chefe: e => [e.setes, 1], habilidade: e => [e.duelista, 1], desvio: e => [e.desvios, 2],
    folga: (e, P) => `agora você tem ${P.paciencia}`, rapido: () => `rodada ${S().volta} de 7`, controle: (e, P) => S().termo && S().termo.dono === P.id ? 'está com você' : 'está com o outro lado', graus23: () => `agora está em ${M.graus()} graus`,
    bis: e => [e.bis, 1], truques: e => [e.truques, 6], plateia: (e, P) => { const n = M.plateia(P); return n > 0 ? 'está do seu lado' : n < 0 ? 'está com o outro lado' : 'está dividida'; },
    reforco: e => [e.reforcos, 2], apagado: () => { const n = outro(eu()).sinal || 0; return n ? `o outro lado tem ${n} de ${M.SINAL.max}` : 'o outro lado está apagado'; } };
  function anda(id) { const P = eu(), f = ANDA[id]; if (!f) return ''; const r = f((S().est || {})[P.id] || {}, P); if (typeof r === 'string') return r; const n = r[0] || 0; return n >= r[1] ? 'feito' : `${n} de ${r[1]}`; }
  function verCapitulo() {
    const s = S(), H = s.historia, E = s.evento, O = H.objetivos || [], I = H.objetivosId || [];
    som('abrir');
    T.abrirCamada(`<div class="fundo-escuro"><div class="painel cap-jan"><h3>${esc(H.titulo || H.capitulo || 'O capítulo')}</h3>
      ${E ? `<section class="cj-ev"><span class="ce-ic">${img(icone(E.fx))}</span><div><h4>${esc(E.nome)}</h4><p>${esc(E.texto)}</p><small>A cada ${E.cada} turnos. Acontece ${falta(E)}.</small></div></section>` : ''}
      ${s.termo ? `<section class="cj-ev"><span class="ce-ic">${img('controle')}</span><div><h4>O ar-condicionado</h4><p>Cada nível de calor dá 200 de ATQ e tira 200 de DEF de todo mundo; no frio é o contrário. Quem está com o controle muda 1 nível por turno, e quem perde Paciência em batalha perde o controle.</p><small>${M.graus()} graus: ${contaTermo(s.termo.n)}</small></div></section>` : ''}
      ${s.plateia ? `<section class="cj-ev"><span class="ce-ic">${img('plateia')}</span><div><h4>A plateia</h4><p>Cada Truque que você usa puxa a plateia 1 passo para o seu lado, e tirar Paciência do outro em batalha também. Se ela estiver toda com você no começo do seu turno, pede bis: 1 Truque do seu Cemitério volta para a mão (ou você compra 1 carta), e ela volta para o meio.</p><small>${comQuem(M.plateia(eu()))}</small></div></section>` : ''}
      ${s.sinal ? `<section class="cj-ev"><span class="ce-ic">${img('holofote')}</span><div><h4>O Sinal no Céu</h4><p>Acende 1 luz quando um Personagem seu é destruído e quando você perde Paciência em batalha. Quem começa o turno com as ${M.SINAL.max} acesas compra 1 carta, e os seus Personagens ganham ${M.SINAL.atk} de ATQ até o fim do turno. Depois as luzes se apagam.</p><small>Você: ${eu().sinal || 0} de ${M.SINAL.max}. ${esc(outro(eu()).nome)}: ${outro(eu()).sinal || 0} de ${M.SINAL.max}.</small></div></section>` : ''}
      ${O.length ? `<section class="cj-est"><h4>Estrelas do capítulo</h4><ul>${O.map((t, i) => { const a = i ? anda(I[i - 1]) : ''; return `<li class="${a === 'feito' ? 'feito' : ''}"><i>★</i><span>${esc(t)}</span><small>${esc(a)}</small></li>`; }).join('')}</ul></section>` : ''}
      <section class="cj-habs">${s.jogadores.filter(P => P.duelista).map(P => `<div class="${deles(P) ? 'deles' : 'meu'}"><span class="ce-ic">${img(icone(P.duelista.id))}</span><div><small>${esc(P.nome)} · ${estadoHab(P)}</small><h4>${esc(P.duelista.nome)}</h4><p>${esc(P.duelista.texto)}</p></div></div>`).join('')}</section></div></div>`);
  }
  function verHab(P) {
    const D = P.duelista, meu = !deles(P), pq = meu ? M.podeDuelista(P) : '', ok = meu && !pq && !S().ui.ocupado;
    som('abrir');
    T.abrirCamada(`<div class="fundo-escuro"><div class="painel cap-jan cj-hab ${meu ? 'meu' : 'deles'}"><span class="ch-anel" style="--q:${D.usada ? 0 : Math.min(100, D.carga / D.custo * 100)}%"><span class="ch-ic">${img(icone(D.id))}</span></span><small>Habilidade de duelista${meu ? '' : ' · ' + esc(P.nome)}</small><h3>${esc(D.nome)}</h3><p>${esc(D.texto)}</p>
      <em>${D.usada ? 'Já usou neste duelo.' : D.carga >= D.custo ? 'Pronta. Vale 1 vez por duelo.' : `Carrega com a Paciência perdida: ${D.carga} de ${D.custo}. Vale 1 vez por duelo.`}</em>
      ${meu ? `<button class="bt forte" data-usar${ok ? '' : ' disabled'}>${ok ? 'Usar agora' : esc(D.usada ? 'Já usou' : D.carga < D.custo ? 'Ainda carregando' : pq || 'Espere a mesa')}</button>` : ''}</div></div>`);
    const b = T.camada().querySelector('.cj-hab [data-usar]'); if (b) b.onclick = usar;
  }
  function usar() {
    const P = eu(), D = P.duelista; if (M.podeDuelista(P)) return;
    T.acao(async () => { const alvo = D.alvo ? await T.escolherAlvo(P, { ...D, uid: 'duelista' }) : undefined; if (alvo === T.CANCELA) return; T.comando({ a: 'duelista', alvo }); });
  }
  // v166: o número do dano que ainda estava no ar sai antes da janela abrir (senão ficava escrito por cima das cartas)
  const tiraNumeros = () => document.querySelectorAll('.num-hist').forEach(d => d.animate([{ opacity: getComputedStyle(d).opacity }, { opacity: 0 }], { duration: 130, fill: 'forwards' }));
  // as cartas que a habilidade mostrou: um clique escolhe. Se outra janela tomar o lugar, esta volta depois dela
  function escolherCarta(L, carta, titulo = 'Escolha 1 carta para a sua mão') {
    return new Promise(res => {
      let d = null, fim = false;
      const abre = () => {
        tiraNumeros();
        T.abrirCamada(`<div class="fundo-escuro"><div class="painel cap-escolha"><small>${esc(carta.nome)}</small><h3>${esc(titulo)}</h3><div class="ce-lista${L.length > 4 ? ' muitas' : ''}" style="--n:${L.length}">${L.map((c, i) => `<button data-i="${i}" aria-label="Escolher ${esc(c.nome)}">${T.htmlCarta(c, { solta: true, cls: 'z-escolha' })}</button>`).join('')}</div></div></div>`, false);
        d = T.camada().lastElementChild;
        d.querySelectorAll('[data-i]').forEach((b, i) => { b.animate([{ opacity: 0, transform: 'translateY(46px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 90 * i, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }); b.onclick = () => pega(i, b); });
      };
      const pega = async (i, b) => {
        if (fim) return; fim = true; clearInterval(vigia); som('marcar');
        d.querySelectorAll('[data-i]').forEach(x => { if (x !== b) x.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(18px)' }], { duration: 200, fill: 'forwards', easing: 'ease-in' }); });
        await b.animate([{ transform: 'none' }, { transform: 'translateY(-14px)' }], { duration: 220, fill: 'forwards', easing: 'ease-out' }).finished.catch(() => { });
        T.fecharCamada(); res(L[i]);
      };
      const vigia = setInterval(() => { if (!fim && d && !d.isConnected && !document.querySelector('.sobre')) abre(); }, 350);
      abre(); mg('abre');
    });
  }
  // v166: escolher o que o efeito faz (o Cardápio da Taverna, a Máquina de Lanches, o Cheque Sem Fundo)
  const ICONE_OP = { prato: 'caneca', caldo: 'panela', viagem: 'marmita', barra: 'pilha', cha: 'pocao', surpresa: 'interroga', paga: 'boleto', perde: 'interroga' };
  function escolherOpcao(ops, carta) {
    return new Promise(res => {
      let d = null, fim = false;
      const abre = () => {
        tiraNumeros();
        T.abrirCamada(`<div class="fundo-escuro"><div class="painel cap-escolha cap-opcoes"><small>${esc(carta.nome)}</small><h3>Escolha 1</h3><div class="co-meio"><div class="co-carta">${T.htmlCarta(carta.fonte || carta, { solta: true, cls: 'z-escolha' })}</div><div class="co-lista">${ops.map((o, i) => `<button data-i="${i}"><span class="ce-ic">${img(ICONE_OP[o.id] || 'pergaminho')}</span><span><b>${esc(o.nome)}</b><em>${esc(o.texto)}</em></span></button>`).join('')}</div></div></div></div>`, false);
        d = T.camada().lastElementChild;
        d.querySelectorAll('[data-i]').forEach((b, i) => { b.animate([{ opacity: 0, transform: 'translateX(34px)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: 80 * i, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }); b.onclick = () => { if (fim) return; fim = true; clearInterval(vigia); som('marcar'); T.fecharCamada(); res(ops[i]); }; });
      };
      const vigia = setInterval(() => { if (!fim && d && !d.isConnected && !document.querySelector('.sobre')) abre(); }, 350);
      abre(); mg('abre');
    });
  }
  function clique(a, ac) {
    if (a === 'capitulo') { verCapitulo(); return true; }
    if (a === 'duelista') { verHab(S().jogadores[+ac.dataset.quem]); return true; }
    if (a === 'termo') { const d = +ac.dataset.d; if (!M.podeTermo(eu(), d) && !S().ui.ocupado) T.acao(async () => T.comando({ a: 'termo', d })); return true; }
    return false;
  }
  // o menu da carta ganha "Desviar" quando ela está na mira dos meteoros: vai para a casa livre mais perto fora da mira
  function desviar(c) {
    const P = eu(), L = M.marcadas(P), k0 = P.monstros.indexOf(c); if (!L.includes(k0)) return null;
    const C = P.monstros.map((x, i) => i).filter(i => P.monstros[i] === null && !L.includes(i)).sort((a, b) => Math.abs(a - k0) - Math.abs(b - k0));
    return { ico: 'baixar', tit: 'Desviar', sub: 'Vai para uma casa fora da mira', cls: 'forte especial', off: M.podeMover(P, c) || (C.length ? '' : 'Não tem casa livre fora da mira'), fn: () => T.acao(async () => T.comando({ a: 'mover', c, k: C[0] })) };
  }

  /* ===== ajudantes das cenas ===== */
  // vira: true espelha o objeto na horizontal (o objeto() espelha na vertical; meia-volta mais isso dá o lado certo)
  const mostra = (n, D, f, sm) => mostra_(n, D, t => { const q = f(t); return q && q.vira ? { ...q, g: (q.g || 0) + Math.PI, e: true } : q; }, sm);
  const linha = () => { const a = campo(eu()), b = campo(outro(eu())), s = fila(eu(), 'fundo').el.querySelector('.slot'); return { x: (a.l + a.r) / 2, y: (a.t + b.b) / 2, l: Math.min(a.l, b.l), r: Math.max(a.r, b.r), t: b.t, b: a.b, U: Math.max(46, s.getBoundingClientRect().height * .72) }; };
  const some = (t, D, s) => t > D - s ? Math.max(0, (D - t) / s) : 1;
  // um objeto que voa em curva de um lugar a outro; a promessa resolve na chegada
  function voa(nome, A, B, { D = 400, l0 = 60, l1 = 40, giro = 0, arco = .16, vira = 1, brilho } = {}) {
    if (!A || !B) return espera(0);
    const V = ms(D), d = Math.hypot(B.x - A.x, B.y - A.y) || 1, nx = -(B.y - A.y) / d, ny = (B.x - A.x) / d;
    cena(V + ms(110), (cx, t) => { const u = eio(lim(t / V)), k = Math.sin(Math.PI * u) * d * arco * vira, x = mix(A.x, B.x, u) + nx * k, y = mix(A.y, B.y, u) + ny * k, l = mix(l0, l1, u); if (brilho) { soma(cx); luz(cx, x, y, l * .85, brilho, .5); } tinta(cx); objeto(cx, arte(nome), x, y, l, giro * (1 - u), t > V ? Math.max(0, 1 - (t - V) / ms(110)) : 1); });
    return espera(V);
  }
  const chuva = (n, D, f) => { const L = lista(n, i => ({ x: ac(-.05, 1.05) * VW(), at: ac(0, .42), v: i % 6, g: ac(0, 6), k: ac(.7, 1.3), w: ac(-1, 1) })); return cena(D, (cx, t, u) => { tinta(cx); for (const b of L) { const q = (u - b.at) / .58; if (q > 0 && q < 1) f(cx, b, q); } }); };
  // ondas de som ou de sinal: arcos largos e macios que abrem e somem
  function arcos(x, y, r, cor, D, { a0 = -Math.PI * .78, a1 = -Math.PI * .22, n = 3, passo = 150 } = {}) { return cena(D, (cx, t) => { soma(cx); cx.lineCap = 'round'; for (let i = 0; i < n; i++) { const q = (t - i * ms(passo)) / (D - n * ms(passo)); if (q <= 0 || q >= 1) continue; cx.beginPath(); cx.arc(x, y, r * (.35 + .9 * eo(q)), a0, a1); for (const [w, a] of [[.2, .12], [.1, .24], [.045, .55]]) { cx.lineWidth = r * w; cx.strokeStyle = rgba(cor, a * Math.sin(Math.PI * Math.sqrt(q))); cx.stroke(); } } }); }
  const casa = (P, k) => { const f = fila(P, 'monstros'), s = f && f.el.querySelectorAll('.slot')[k]; if (!s) return null; const r = s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.min(r.width, r.height), W: r.width, H: r.height }; };
  const cartasDe = P => P.monstros.concat(P.fundo).filter(Boolean).map(c => { const b = caixa(T.el(c)); return b && { ...b, c }; }).filter(Boolean);
  const emBando = (L, passo, f) => { L.forEach((x, i) => setTimeout(() => f(x, i), i * ms(passo))); return espera(L.length * ms(passo)); };

  /* ===== as cenas dos acontecimentos ===== */
  const EV = {
    // A Noite da Taverna: duas canecas escorregam pelo balcão, batem no meio e a rodada sai para os dois
    async rodada() {
      const L = linha(), l = L.U * 1.9, V = ms(560), D = V + ms(820); som('golpeSolta', 'investida');
      for (const s of [-1, 1]) mostra('caneca', D, t => { const u = lim(t / V), e = 1 - Math.pow(1 - u, 2.6), q = t > V ? Math.max(0, 1 - (t - V) / ms(300)) : 0, x = L.x + s * mix(VW() * .6, l * .37, e) + s * q * l * .06; return { x, y: L.y - q * l * .14, l, g: s * (.1 * (1 - e) + q * .2), vira: s < 0, antes: cx => sombra(cx, x, L.y + l * .5, l * .5, 1) }; }, 260);
      await espera(V); som('ferro'); treme(4, 200); gotas(L.x, L.y - l * .5, L.U * 1.1, 'baba', 18, 1.15); cena(ms(420), (cx, t, u) => { soma(cx); luz(cx, L.x, L.y - l * .2, l * (.5 + u), OURO, .5 * (1 - u)); });
      await espera(ms(360)); for (const X of vivos()) rio(L, baralho(X), PAL.divino, { D: 320, w: L.U * .8, peca: 'baba', n: 8 }); await espera(ms(330));
    },
    // A Ponte da Esfinge: a pergunta aparece grande e vai para quem está na frente
    async esfinge() {
      const L = linha(), l = L.U * 1.7, V = vivos().sort((a, b) => b.paciencia - a.paciencia), A = V.length > 1 && V[0].paciencia === V[1].paciencia ? V : V.slice(0, 1); mg('ritual');
      mostra('interroga', ms(760), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(230)), g: Math.sin(t / 150) * .1, antes: cx => { soma(cx); luz(cx, L.x, L.y, l * 1.5, OURO, .42 * Math.min(1, t / ms(200))); } }), 90);
      await espera(ms(720)); som('golpeSolta', 'voo');
      await Promise.all(A.map((P, i) => voa('interroga', L, painel(P), { D: 380, l0: l, l1: L.U * .8, giro: 5, brilho: OURO, vira: i ? -1 : 1 }))); som('golpeBate', 'divino', false); treme(4, 220); A.forEach(P => { const a = painel(P); if (a) explosao(a.x, a.y, L.U * .8, 'divino', 0, { k: .8, n: .6, np: .5 }); });
    },
    // A Masmorra: a tocha do Heitor dá a volta no escuro e mostra quem está escondido
    async ronda() {
      const L = linha(), V = ms(1900), rx = (L.r - L.l) * .47, ry = (L.b - L.t) * .3, passo = [0]; mg('buraco');
      cena(V, (cx, t, u) => {
        const e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, an = Math.PI * (1 + 2 * mix(u, e, .5)), x = L.x + Math.cos(an) * rx, y = L.y + Math.sin(an) * ry, k = Math.min(1, u * 7, (1 - u) * 6), r = L.U * 3.1 * (1 + .03 * Math.sin(t / 60)); passo[0] = x;
        tinta(cx); const g = cx.createRadialGradient(x, y, r * .2, x, y, r * 1.25); g.addColorStop(0, 'rgba(9,7,14,0)'); g.addColorStop(.5, `rgba(9,7,14,${.22 * k})`); g.addColorStop(1, `rgba(9,7,14,${.68 * k})`); cx.fillStyle = g; cx.fillRect(0, 0, VW(), VH());
        soma(cx); luz(cx, x, y - L.U * .5, r * .95, '#ff9a3c', .36 * k); luz(cx, x, y - L.U * .6, L.U * .7, '#ffe2a0', .5 * k); tinta(cx); objeto(cx, arte('tocha'), x, y + L.U * .1, L.U * .78, Math.sin(t / 170) * .08 + .12, k);
      });
      for (let i = 0; i < 5; i++) setTimeout(() => som('ferro'), i * V * .18 + 60 < V * .8 ? i * V * .18 + 60 : 0); await espera(V * .94);
    },
    // O Covil: o ronco sacode a caverna e o teto solta pedra
    async todosPerdem() {
      const L = linha(), l = L.U * 4.2; mg('buraco', .1);
      mostra('ronco', ms(1300), t => { const u = t / ms(1300); return { x: L.x + L.U * 1.2 * u, y: mix(L.y + L.U * .6, L.y - L.U * 1.5, eo(u)), l: l * (.5 + .55 * eo(u * 1.6)), g: Math.sin(t / 190) * .06, a: Math.min(1, u * 6) }; }, 420);
      await espera(ms(240)); treme(11, 760); som('golpeBate', 'terra', true);
      chuva(26, ms(1150), (cx, b, q) => { const y = mix(-40, L.t + (L.b - L.t) * (.2 + .8 * ((b.g * 7) % 1)), q * q), s = L.U * .3 * b.k; solta(cx, 'pedra', b.v, b.x, y, s, b.g + q * 5, Math.min(1, (1 - q) * 7)); });
      await espera(ms(560)); for (let i = 0; i < 4; i++) poeira(mix(L.l, L.r, (i + .5) / 4), L.y + ac(-1, 1) * L.U * 1.6, L.U * 2.2, '#8d7b66', 800); await espera(ms(200));
    },
    // A Estrada: a roda da carroça acha o buraco e a mesa inteira pula
    async solavanco() {
      const L = linha(), V = ms(980), l = L.U * 2.1; som('golpeSolta', 'investida');
      mostra('roda', V, t => { const u = t / V, x = mix(-l, VW() + l, u), h = u > .44 && u < .74 ? Math.sin((u - .44) / .3 * Math.PI) : 0; return { x, y: L.y - h * L.U * 1.4, l, g: x / (l * .5), antes: cx => sombra(cx, x, L.y + l * .48, l * .5 * (1 - h * .4), 1 - h * .5) }; }, 60);
      await espera(V * .44); som('golpeBate', 'terra', true);
      mesa.animate([{ translate: '0 0', rotate: '0deg' }, { translate: '0 -22px', rotate: '-.5deg', offset: .24 }, { translate: '0 9px', rotate: '.3deg', offset: .56 }, { translate: '0 -4px', offset: .78 }, { translate: '0 0', rotate: '0deg' }], { duration: ms(520), easing: 'ease-out' });
      gotas(L.x, L.y + l * .4, L.U * 1.2, 'pedra', 14, 1.2); poeira(L.x, L.y + l * .5, L.U * 5, '#a48b69', 900); for (const P of vivos()) for (const b of cartasDe(P)) tranco(b, ac(-3, 3), -L.U * .22, 420); await espera(V * .4);
    },
    // O Dragão Contratado: chove cobrança e o carimbo desce
    async boleto() {
      const L = linha(), D = ms(1350), l = L.U * 2; mg('sai');
      chuva(18, D, (cx, b, q) => objeto(cx, arte('boleto'), b.x + Math.sin(q * 6 + b.g) * L.U * .6, mix(-L.U, VH() + L.U, q), L.U * .8 * b.k, Math.sin(q * 7 + b.g) * .7, Math.min(1, q * 9)));
      mostra('boleto', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(260)), g: -.05 }), 220); await espera(ms(560));
      const C = ms(700); cena(C, (cx, t) => { const q = lim(t / ms(110)); letra(cx, 'VENCEU', L.x, L.y, L.U * .62 * mix(2.1, 1, ei(q)), -.24, '#d3262c', '#fff3dc', Math.min(1, q * 2) * some(t, C, ms(200)), 'Anton,Impact,sans-serif'); });
      await espera(ms(110)); som('carimbo'); treme(5, 220); await espera(ms(430));
    },
    // A Torre do Sábio: o sinal volta por três segundos
    async roteador() {
      const L = linha(), D = ms(1300), l = L.U * 2.3; mg('brilho'); mostra('roteador', D, t => ({ x: L.x, y: L.y + L.U * .3, l: l * eo(t / ms(240)) }), 220);
      await espera(ms(240)); arcos(L.x, L.y - l * .2, L.U * 2.2, '#9fe4ff', ms(980)); await espera(ms(420));
      await Promise.all(vivos().map(X => rio({ x: L.x, y: L.y }, baralho(X), PAL.arcano, { D: 330, w: L.U * .8 }).then(() => rio(baralho(X), mao(X), PAL.arcano, { D: 330, w: L.U * .8, peca: 'papel', n: 6 }))));
    },
    // A Torre Sombria: as velas se apagam uma a uma, e o escuro fica até o turno acabar
    async escuro() {
      const L = linha(), n = 5, D = ms(1250), l = L.U * .8, X = i => mix(L.l + L.U, L.r - L.U, i / (n - 1)), sopro = i => ms(330 + i * 120);
      cena(D, (cx, t) => { for (let i = 0; i < n; i++) { const a = Math.min(1, t / ms(160)) * some(t, D, ms(260)), viva = t < sopro(i); if (viva) { soma(cx); luz(cx, X(i), L.y - l * .8, L.U * 1.5, '#ffb35a', .42 * a); } tinta(cx); objeto(cx, arte(viva ? 'vela' : 'velaoff'), X(i), L.y, l, 0, a); } });
      for (let i = 0; i < n; i++) setTimeout(() => { vapor(X(i), L.y - l * .95, L.U * .55, '#8f93a8', ms(700), { n: 6, a: .5, sobe: 2.2, abre: .4 }); som('golpeSolta', 'voo'); }, sopro(i)); await espera(sopro(n - 1) + ms(120)); fixo('cap-escuro').classList.add('on'); mg('buraco'); await espera(ms(420));
    },
    // A Coroação: a praça inteira torce para quem está atrás
    async torcida() {
      const L = linha(), V = vivos().sort((a, b) => a.paciencia - b.paciencia), A = V.length > 1 && V[0].paciencia === V[1].paciencia ? V : V.slice(0, 1), l = L.U * 2; som('torcida');
      for (const s of [-1, 1]) { const x = s < 0 ? l * .7 : VW() - l * .7; mostra('megafone', ms(1250), t => ({ x: x + s * l * 1.4 * (1 - eo(t / ms(260))), y: L.y + Math.sin(t / 90) * 3, l, g: s * -.16 + Math.sin(t / 110) * .05, vira: s > 0 }), 240); setTimeout(() => arcos(x - s * l * .4, L.y, L.U * 2, OURO, ms(900), { a0: s < 0 ? -.5 : Math.PI - .5, a1: s < 0 ? .5 : Math.PI + .5 }), ms(240)); }
      const cor = ['petala', 'papel', 'folha', 'moeda']; chuva(46, ms(1700), (cx, b, q) => solta(cx, cor[b.v % 4], b.v % 4, b.x + Math.sin(q * 6 + b.g) * L.U * .5, mix(-30, VH() * .92, q), L.U * .42 * b.k, b.g + q * 4, Math.min(1, q * 8, (1 - q) * 5), Math.cos(b.g + q * 9)));
      await espera(ms(760)); await Promise.all(A.map(P => rio(L, painel(P), PAL.luz, { D: 400, w: L.U, peca: 'coracao', n: 10 })));
    },
    /* ----- campanha 2: o espaço ----- */
    // O Jantar: o pudim desliza para quem não está agarrado no controle
    async sobremesa() {
      const L = linha(), l = L.U * 1.9, V = ms(560), K = S().termo, A = vivos().filter(X => !K || K.dono !== X.id); som('golpeSolta', 'investida');
      mostra('pudim', V + ms(420), t => { const e = 1 - Math.pow(1 - lim(t / V), 2.6), x = mix(-l, L.x, e); return { x, y: L.y, l, g: Math.sin(t / 60) * .07 * (1 - lim((t - V) / ms(400))), antes: cx => sombra(cx, x, L.y + l * .4, l * .5, 1) }; }, 120);
      await espera(V + ms(330)); som('golpeSolta', 'voo'); await Promise.all(A.map((P, i) => voa('pudim', L, mao(P), { D: 420, l0: l, l1: L.U * .9, vira: i ? -1 : 1, brilho: OURO }))); mg('brilho');
    },
    // O Campo de Meteoros: as pedras caem nas casas marcadas
    async meteoros() {
      const L = linha(), A = vivos().flatMap(X => M.marcadas(X).map(k => ({ p: casa(X, k), c: X.monstros[k] }))).filter(a => a.p), V = ms(560); mg('vento');
      await emBando(A, 170, ({ p, c }) => {
        const x0 = p.x + VW() * .34, y0 = p.y - VH() * 1.05, l = L.U * 1.35;
        cena(V, (cx, t, u) => { const e = u * u * .55 + u * .45, x = mix(x0, p.x, e), y = mix(y0, p.y, e); tinta(cx); for (let i = 9; i > 0; i--) { const q = e - i * .035; if (q > 0) nuvem(cx, mix(x0, p.x, q), mix(y0, p.y, q), l * (.5 + i * .05), i > 5 ? '#4a3a34' : '#7d3a18', .34 * (1 - i / 11), i, i & 3); } soma(cx); for (let i = 5; i > 0; i--) { const q = e - i * .02; if (q > 0) luz(cx, mix(x0, p.x, q), mix(y0, p.y, q), l * (.75 - i * .06), i > 2 ? '#ff6a1c' : '#ffc46a', .55); } tinta(cx); sombra(cx, p.x, p.y + p.H * .2, p.w * .6 * e, e); objeto(cx, arte('meteoro'), x, y, l, t / 160, 1); });
        setTimeout(() => { if (c) marcarFim(c.uid, 'queima', 'fogo', 1); som('golpeBate', 'fogo', true); treme(8, 260); explosao(p.x, p.y, L.U * 1.25, 'fogo', c ? 1 : 0, { peca: 'pedra' }); poeira(p.x, p.y + p.H * .25, p.W * 1.5, '#8d7b6e', 800); }, V);
      });
      await espera(V + ms(80));
    },
    // A Câmara de Descompressão: a porta abre e puxa o ar todo
    async porta() {
      const L = linha(), l = L.U * 2.2, x = Math.min(VW() - l * .6, L.r + l * .75), D = ms(1500); mg('vento');
      mostra('escotilha', D, t => ({ x, y: L.y, l: l * eo(t / ms(220)), g: 4.6 * eio(lim((t - ms(120)) / ms(420))), depois: cx => { const k = eo((t - ms(520)) / ms(260)) * some(t, D, ms(260)); if (k > 0) { tinta(cx); const g = cx.createRadialGradient(x, L.y, 0, x, L.y, l * .33); g.addColorStop(0, `rgba(2,4,12,${k})`); g.addColorStop(.8, `rgba(8,14,34,${k})`); g.addColorStop(1, 'rgba(8,14,34,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, L.y, l * .33, 0, TAU); cx.fill(); } } }), 260);
      await espera(ms(520)); som('ferro');
      const B = lista(34, i => ({ x: ac(-.05, .8) * VW(), y: ac(.05, .95) * VH(), at: ac(0, .45), v: i % 4, r: ac(.35, .8), g: ac(0, 6), p: i % 3 })); cena(ms(980), (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .55; if (q <= 0 || q >= 1) continue; const e = ei(q), X = mix(b.x, x, e), Y = mix(b.y, L.y, e); if (b.p) nuvem(cx, X, Y, L.U * b.r * (1 - e * .6), '#dbe8f4', .3 * Math.sin(Math.PI * q), b.g, b.v); else solta(cx, 'papel', b.v, X, Y, L.U * .34 * (1 - e * .5), b.g + q * 7, Math.min(1, q * 6, (1 - q) * 5)); } });
      for (const P of vivos()) for (const b of cartasDe(P)) tranco(b, L.U * .3, 0, 760); await espera(ms(620));
    },
    // A Cantina: a gravidade some, tudo flutua, e volta de uma vez
    async gravidade() {
      const L = linha(), D = ms(1250), l = L.U * 1.7; mg('troca');
      for (const P of vivos()) for (const b of cartasDe(P)) { const e = b.el.querySelector('.pos') || b.el, g = ac(-9, 9); e.animate([{ transform: 'none' }, { transform: `translateY(${-L.U * .42}px) rotate(${g}deg)`, offset: .45, easing: 'ease-in-out' }, { transform: `translateY(${-L.U * .46}px) rotate(${g * 1.3}deg)`, offset: .76, easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: 'none' }], { duration: D, easing: 'cubic-bezier(.3,0,.4,1)', composite: 'add' }); }
      mostra('cadeira', D, t => { const u = t / D, q = u < .76 ? eo(u / .5) : 1 - ei((u - .76) / .24); return { x: L.x, y: L.y + L.U * .8 - q * L.U * 1.5, l, g: Math.PI * eio(lim(u / .74)) }; }, 60);
      const B = lista(20, i => ({ x: ac(0, 1), y: ac(0, 1), r: ac(.1, .22), v: i % 4, g: ac(0, 6), p: i % 2 ? 'gota' : 'moeda' })); cena(D, (cx, t, u) => { tinta(cx); const q = u < .76 ? eo(u / .6) : 1 - ei((u - .76) / .24); for (const b of B) solta(cx, b.p, b.v, mix(L.l, L.r, b.x), mix(L.t, L.b, b.y) - q * L.U * 1.3, L.U * b.r * 1.4, b.g + t / 400, Math.min(1, u * 8, (1 - u) * 9)); });
      await espera(D * .97); som('golpeBate', 'terra', true); treme(8, 300); poeira(L.x, L.y + L.U * .9, L.U * 6, '#9aa4b4', 700);
    },
    // A Casa de Máquinas: o reator bombeia para os dois lados
    async reator() {
      const L = linha(), D = ms(1050), l = L.U * 1.2; som('golpeCarga', 'vento', false);
      mostra('tubo', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(220)), antes: cx => { soma(cx); luz(cx, L.x, L.y, L.U * 2.2, '#5dffa6', .4 * Math.min(1, t / ms(300)) * some(t, D, ms(260))); } }), 200);
      await espera(ms(480)); await Promise.all(vivos().map(X => rio(L, painel(X), PAL.vento, { D: 400, w: L.U, peca: 'bolha', n: 9 }))); mg('forca');
    },
    // A Nebulosa da Gata Mãe: ela passa andando, deixa as pegadas e escolhe um colo
    async colo() {
      const L = linha(), D = ms(1500), n = 9, l = L.U * 2.1; som('golpeSolta', 'voo');
      cena(D, (cx, t, u) => { tinta(cx); for (let i = 0; i < n; i++) { const q = lim(u * 1.7 - i / n), a = Math.min(1, q * 9) * some(t, D, ms(420)); if (a > 0) objeto(cx, arte('pata'), mix(L.l + L.U * .5, L.r - L.U * .5, i / (n - 1)), L.y + (i % 2 ? 1 : -1) * L.U * .26, L.U * .42, Math.PI / 2 + (i % 2 ? .16 : -.16), a * .9); } });
      mostra('gatamae', ms(1050), t => { const u = t / ms(1050); return { x: mix(-l * .5, VW() + l * .5, u), y: L.y - Math.abs(Math.sin(u * 15)) * L.U * .12, l }; }, 40);
      await espera(ms(980)); for (const X of vivos()) { const b = X.monstros.some(m => m && !m.moita && m.attr === 'bicho'), a = painel(X); if (b) rio(L, baralho(X), PAL.luz, { D: 340, w: L.U * .8, peca: 'coracao', n: 8 }); else if (a) setTimeout(() => { som('golpeBate', 'vento', false); mostra('pata', ms(520), t => ({ x: a.x, y: a.y, l: L.U * 1.3 * mix(1.8, 1, eo(t / ms(120))), g: -.3 }), 200); }, ms(240)); } await espera(ms(360));
    },
    // A Ponte de Comando: "Confirma?"
    async computador() {
      const L = linha(), D = ms(1250), l = L.U * 2.6; som('bip');
      mostra('tela', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(220)), antes: cx => { soma(cx); luz(cx, L.x, L.y, l * .9, '#58b8ff', .38 * Math.min(1, t / ms(240)) * some(t, D, ms(220))); } }), 200);
      const C = ms(760); await espera(ms(300)); cena(C, (cx, t, u) => { const n = Math.min(9, Math.floor(u * 22)); letra(cx, 'CONFIRMA?'.slice(0, n), L.x, L.y - l * .5, L.U * .44, 0, '#d9f3ff', '#12355e', some(t, C, ms(160)), 'Anton,Impact,sans-serif'); }); await espera(ms(560)); som('bip'); await espera(ms(220));
    },
    // À Beira do Buraco Negro: ele abre no meio da mesa e puxa quem está solto
    async puxao() {
      const L = linha(), D = ms(1500), r = L.U * 1.9; mg('buraco');
      cena(D, (cx, t, u) => { const k = eo(u * 4) * some(t, D, ms(300)); redemoinho(cx, L.x, L.y, r * 1.5 * k, -t / 210, .85 * k, 'rgba(20,6,30,0)', '#b3541a', '#ffd9a0', .52); tinta(cx); const g = cx.createRadialGradient(L.x, L.y, 0, L.x, L.y, r * .62 * k + 1); g.addColorStop(0, '#000004'); g.addColorStop(.82, '#05030c'); g.addColorStop(1, 'rgba(5,3,12,0)'); cx.save(); cx.translate(0, L.y); cx.scale(1, .82); cx.translate(0, -L.y); cx.fillStyle = g; cx.beginPath(); cx.arc(L.x, L.y, r * .62 * k + 1, 0, TAU); cx.fill(); cx.restore(); });
      const B = lista(26, i => ({ a: ac(0, TAU), d: ac(3, 8) * L.U, at: ac(0, .5), v: i % 6, s: ac(.14, .3) })); cena(D, (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .45; if (q <= 0 || q >= 1) continue; const e = 1 - ei(q), an = b.a + q * 2.6; solta(cx, 'pedra', b.v, L.x + Math.cos(an) * b.d * e, L.y + Math.sin(an) * b.d * .6 * e, L.U * b.s * (.4 + e), an, Math.min(1, q * 6)); } });
      for (const P of vivos()) for (const b of cartasDe(P)) { const d = Math.hypot(L.x - b.x, L.y - b.y) || 1; tranco(b, (L.x - b.x) / d * L.U * .22, (L.y - b.y) / d * L.U * .22, 900); } await espera(ms(980));
    },
    // A Posse: as trombetas tocam o hino e todo mundo fica de pé
    async hino() {
      const L = linha(), l = L.U * 2.7, D = ms(1500); som('sino');
      for (const s of [-1, 1]) mostra('trombeta', D, t => ({ x: L.x + s * mix(VW() * .6, l * .62, eo(t / ms(300))), y: L.y - L.U * .1 + Math.sin(t / 120) * 3, l, g: s * -.14, vira: s > 0 }), 240);
      setTimeout(() => { for (const s of [-1, 1]) arcos(L.x + s * l * .1, L.y, L.U * 2, OURO, ms(900), { a0: s < 0 ? -2.2 : -.95, a1: s < 0 ? -1.75 : -1.4, n: 3 }); }, ms(280));
      const B = lista(16, i => ({ x: ac(-3, 3) * L.U, at: ac(.15, .55), v: i % 4, s: ac(.3, .5) })); cena(D, (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .42; if (q > 0 && q < 1) solta(cx, 'nota', b.v, L.x + b.x + Math.sin(q * 5 + b.at * 9) * L.U * .2, L.y - q * L.U * 2.6, L.U * b.s, Math.sin(q * 5) * .3, Math.min(1, q * 6, (1 - q) * 4)); } });
      await espera(ms(420)); som('sino'); await espera(ms(620));
    },
  };

  /* ===== a faixa que anuncia ===== */
  // clicar ou apertar uma tecla passa; na primeira vez fica o tempo de ler, depois é curta
  function segura(d, D) { return new Promise(res => { let ok = false; const fim = () => { if (ok) return; ok = true; clearTimeout(t); removeEventListener('pointerdown', fim, true); removeEventListener('keydown', fim, true); res(); }, t = setTimeout(fim, D); setTimeout(() => { if (!ok) { addEventListener('pointerdown', fim, true); addEventListener('keydown', fim, true); } }, 260); }); }
  async function faixaEvento(E) {
    const d = document.createElement('div'), prima = !E.vezes; d.className = 'cap-faixa'; d.dataset.lugar = mesa.dataset.lugar || '';
    d.innerHTML = `<i></i><span class="cf-obj">${img(icone(E.fx))}</span><div class="cf-tx"><small>${esc(S().historia.titulo || 'O capítulo')}</small><b>${esc(E.nome)}</b><p>${esc(E.texto)}</p></div>`; document.body.append(d); som('golpeFaixa', 'divino');
    const f = d.querySelector('i'), o = d.querySelector('.cf-obj'), x = d.querySelector('.cf-tx'), curva = 'cubic-bezier(.2,.8,.3,1)';
    f.animate([{ clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 240, easing: curva, fill: 'both' });
    o.animate([{ opacity: 0, transform: 'translateX(-90px) rotate(-16deg) scale(.8)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60, easing: curva, fill: 'both' }); x.animate([{ opacity: 0, transform: 'translateX(60px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 100, easing: curva, fill: 'both' });
    await segura(d, prima ? 1100 + E.texto.split(/\s+/).length * 150 : 1250);
    await d.animate([{ opacity: 1, clipPath: 'inset(0 0 0 0)' }, { opacity: .5, clipPath: 'inset(50% 0 50% 0)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => { }); d.remove();
  }
  async function eventoFx(E, q, P) {
    if (!T.hist() || T.auto() || q === 'depois') return;
    await T.livre(); await faixaEvento(E);
    try { if (EV[E.fx]) await EV[E.fx](E, P); } catch (er) { console.warn('acontecimento', E.fx, er); }
  }

  /* ===== a habilidade de duelista ===== */
  // o corte: a pessoa inteira entra na frente da faixa, com o nome da habilidade e a frase dela
  // olha: para que lado a arte está virada (−1 esquerda, 1 direita); quem entra olha sempre para o texto
  async function corte(P, D) {
    const d = document.createElement('div'), meu = !deles(P), corpo = T.corpo(P, 'ataque'), s = meu ? -1 : 1, olha = /carlos-(bem|mal)|virna-mal/.test(corpo) && !/(espaco|musica|heroi|ninja|mar|oeste|neve|pedra|olimpo)-/.test(corpo) ? -1 : /espaco-carlos/.test(corpo) ? 0 : /espaco-virna|musica-|heroi-|ninja-|mar-|oeste-|neve-|pedra-|olimpo-/.test(corpo) ? -1 : 1; d.className = `cap-corte ${meu ? 'meu' : 'deles'} ${P.lado}`;
    d.innerHTML = `<i></i>${corpo ? `<img class="cc-corpo" src="${corpo}" alt=""${olha === s ? ' style="scale: -1 1"' : ''}>` : ''}<div class="cc-tx"><small>Habilidade de duelista</small><b>${esc(D.nome)}</b><em>${esc(D.fala)}</em></div>`; document.body.append(d); som('golpeFaixa', P.lado === 'mal' ? 'trevas' : 'luz');
    const curva = 'cubic-bezier(.15,.8,.25,1)', f = d.querySelector('i'), c = d.querySelector('.cc-corpo'), x = d.querySelector('.cc-tx');
    f.animate([{ clipPath: meu ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 300, easing: curva, fill: 'both' });
    if (c) c.animate([{ opacity: 0, transform: `translateX(${s * 60}%)`, easing: curva }, { opacity: 1, transform: 'none', offset: .18 }, { opacity: 1, transform: `translateX(${-s * 1.8}%)` }], { duration: 2300, fill: 'both' });
    x.animate([{ opacity: 0, transform: `translateX(${-s * 24}%)`, easing: curva }, { opacity: 1, transform: 'none', offset: .2 }, { opacity: 1, transform: `translateX(${s * 1.2}%)` }], { duration: 2300, fill: 'both' });
    await segura(d, 2000);
    await d.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-s * 8}%)` }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => { }); d.remove();
  }
  const HB = {
    async pesquisar(P) { const b = baralho(P), L = linha(), l = L.U * 1.7; mg('abre'); mostra('lupa', ms(900), t => { const u = t / ms(900), a = u * TAU * 1.1; return { x: b.x + Math.cos(a) * L.U * .5, y: b.y + Math.sin(a) * L.U * .35, l: l * eo(t / ms(200)), g: Math.sin(a) * .12, antes: cx => { soma(cx); luz(cx, b.x, b.y, L.U * 1.6, '#a9e2ff', .4); } }; }); await espera(ms(560)); await rio(b, L, PAL.arcano, { D: 360, w: L.U, peca: 'papel', n: 9 }); },
    async abraco(P, D) { const K = monta({ ...D, uid: 'duelista' }, P); if (K && CENA.abraco) await CENA.abraco(K); },
    async pagina(P) { const Q = outro(P), a = mao(Q), b = painel(P), L = linha(), l = L.U * 1.6; som('golpeCarga', 'trevas', false); mostra('grimorio', ms(1100), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(220)), g: Math.sin(t / 130) * .06, antes: cx => { soma(cx); luz(cx, L.x, L.y, l * 1.1, '#a06bff', .42); } }), 220); await espera(ms(380)); mg('some'); await rio(a, L, PAL.trevas, { D: 420, w: L.U, peca: 'papel', n: 12 }); if (b) gotas(L.x, L.y, L.U, 'papel', 7, .7); },
    async ordem(P, D, alvo) { const a = alvo && caixa(T.el(alvo)); if (!a) return; const V = ms(420), l = a.w * 1.3; mg('ritual'); mostra('coroa', V + ms(520), t => { const u = ei(lim(t / V)), y = mix(a.y - a.h * 2.1, a.y - a.h * .2, u); return { x: a.x, y, l, g: Math.sin(t / 90) * .05 * (1 - u), antes: cx => { soma(cx); luz(cx, a.x, y, l * .9, '#d8a0ff', .5); } }; }, 260); facho(a.x, a.y + a.h * .4, a.w * 1.3, PAL.trevas, V + ms(420), { peca: 'cristal', n: 8 }); await espera(V); som('golpeBate', 'trevas', true); treme(7, 260); tranco(a, 0, a.h * .1, 380); explosao(a.x, a.y, a.w * .9, 'trevas', 0, { k: .8, n: .7 }); await espera(ms(200)); },
    async hipotese(P) { const L = linha(), l = L.U * 1.5, a = painel(P); mg('ritual'); mostra('frasco', ms(1000), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 60) * .12 }), 200); vapor(L.x, L.y - l * .7, L.U, '#7dffb4', ms(900), { n: 12, a: .5 }); await espera(ms(560)); await rio(L, a, PAL.vento, { D: 380, w: L.U, peca: 'bolha', n: 10 }); mg('forca'); },
    async bordo(P) { const L = linha(), l = L.U * 1.9, a = painel(P), s = deles(P) ? 1 : -1, x = L.x + s * L.U * 3.4, y = campo(P).y; som('sino'); mostra('megafone', ms(1000), t => ({ x, y, l: l * eo(t / ms(180)), g: Math.sin(t / 70) * .06, vira: s > 0 }), 200); setTimeout(() => arcos(x - s * l * .4, y, L.U * 2.4, OURO, ms(800), { a0: s < 0 ? -.5 : Math.PI - .5, a1: s < 0 ? .5 : Math.PI + .5 }), ms(160)); await espera(ms(420)); await emBando(P.monstros.filter(m => m && !m.moita).map(m => caixa(T.el(m))).filter(Boolean), 90, b => { tranco(b, 0, -L.U * .16, 360); }); if (a) await espera(ms(200)); },
    async calor(P) { const Q = outro(P), f = campo(Q), a = painel(Q), L = linha(); som('golpeCarga', 'fogo', true); veu(f, '#ff6a1c', ms(1300), .5); for (let i = 0; i < 5; i++) setTimeout(() => vapor(mix(f.l, f.r, (i + .5) / 5), f.b, L.U * 1.3, '#ffb070', ms(900), { n: 8, a: .34, sobe: 2.4 }), i * ms(70)); await espera(ms(520)); await rio(L, a, PAL.fogo, { D: 360, w: L.U * 1.3 }); som('golpeBate', 'fogo', true); if (a) explosao(a.x, a.y, L.U, 'fogo', 0, { k: .9 }); },
    async nevasca(P) { const Q = outro(P), f = campo(Q), L = linha(); mg('vento'); veu(f, '#cfeaff', ms(1500), .55); const B = lista(44, i => ({ y: ac(-.1, 1.1), at: ac(0, .5), v: i % 6, s: ac(.14, .34), g: ac(0, 6), p: i % 4 })); const s = deles(P) ? 1 : -1; cena(ms(1500), (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .5; if (q <= 0 || q >= 1) continue; const x = mix(s < 0 ? f.l - L.U * 2 : f.r + L.U * 2, s < 0 ? f.r + L.U * 2 : f.l - L.U * 2, q), y = mix(f.t, f.b, b.y) + Math.sin(q * 5 + b.g) * L.U * .4, a = Math.min(1, q * 6, (1 - q) * 6); if (b.p) nuvem(cx, x, y, L.U * b.s * 2.4, '#eef8ff', .32 * a, b.g, b.v & 3); else objeto(cx, arte('floco'), x, y, L.U * b.s * 1.6, b.g + q * 4, a); } }); await espera(ms(1050)); },
  };
  async function duelistaFx(P, D, alvo) {
    if (!T.hist() || T.auto()) return;
    await T.livre(); await corte(P, D);
    try { if (HB[D.id]) await HB[D.id](P, D, alvo); } catch (er) { console.warn('habilidade', D.id, er); }
  }
  // o anel fechou: um brilho firme passa uma vez e fica a borda dourada
  function duelistaPronto(P) {
    if (!T.hist() || T.auto()) return;
    setTimeout(() => { const e = mesa.querySelector(`.cap-hab[data-quem="${P.id}"] .ch-anel`); if (!e) return; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; mg('brilho'); cena(ms(900), (cx, t, u) => { soma(cx); luz(cx, x, y, r.width * (.7 + .7 * eo(u)), OURO, .6 * (1 - u)); }); }, ms(700));
  }

  /* ===== o termostato ===== */
  async function termoFx(antes, n, P) {
    if (!T.hist() || T.auto()) return;
    const e = mesa.querySelector('.cap-termo'), sobe = n > antes; if (!e) return; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, D = ms(900), R0 = Math.hypot(VW(), VH()) * .62; som('bip');
    // uma onda larga e macia de calor ou de frio sai do aparelho e cobre a mesa
    cena(D, (cx, t, u) => { const q = eo(u), rr = R0 * q; if (rr < 8) return; soma(cx); const a = .34 * Math.sin(Math.PI * Math.min(1, u * 1.05)), g = cx.createRadialGradient(x, y, rr * .45, x, y, rr), c = sobe ? '#ff7a2a' : '#7cc8ff'; g.addColorStop(0, rgba(c, 0)); g.addColorStop(.62, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); cx.fillStyle = g; cx.fillRect(0, 0, VW(), VH()); });
    const U = linha().U, B = lista(18, i => ({ a: ac(0, TAU), d: ac(2, 7) * U, v: i % 4, s: ac(.16, .3), g: ac(0, 6) })); cena(D, (cx, t, u) => { tinta(cx); for (const b of B) { const q = eo(u), X = x + Math.cos(b.a) * b.d * q, Y = y + Math.sin(b.a) * b.d * .7 * q - (sobe ? U * u : -U * u * .4), a = Math.min(1, u * 8, (1 - u) * 3); if (sobe) { nuvem(cx, X, Y, U * b.s * 2, '#ffb27a', .3 * a, b.g, b.v); } else objeto(cx, arte('floco'), X, Y, U * b.s * 1.6, b.g + u * 3, a); } });
    if (sobe) som('golpeCarga', 'fogo', false); else mg('vento'); await espera(ms(420));
  }
  async function controleFx(P, de) {
    if (!T.hist() || T.auto()) return;
    const U = linha().U, e = mesa.querySelector('.cap-termo .ct-dono'), r = e && e.getBoundingClientRect(), c = r && { x: r.left + r.width / 2, y: r.top + r.height / 2 }, A = de ? painel(de) : c, B = painel(P); if (!A || !B) return;
    som('golpeSolta', 'voo'); await voa('controle', A, B, { D: 460, l0: U * .5, l1: U * .5, giro: 7, arco: .2, brilho: OURO }); som('bip'); const a = B; cena(ms(420), (cx, t, u) => { soma(cx); luz(cx, a.x, a.y, U * (.6 + u), OURO, .45 * (1 - u)); });
  }
  /* ===== a plateia (campanha da Música) ===== */
  const ondePlateia = () => { const e = mesa.querySelector('.cap-plat .cp-gente'), r = e && e.getBoundingClientRect(); return r && { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, el: e }; };
  // anda até a casa nova, com quem puxou torcendo
  async function plateiaFx(antes, n, P) {
    if (!T.hist() || T.auto()) return;
    const a = ondePlateia(); if (!a) return;
    const k = P0 => (P0.id === 0 ? 1 : -1), max = M.PLATEIA.max, pos = v => (max - v * k(eu())) / (max * 2) * 100, m = M.plateia(P), U = linha().U;
    som(m >= max ? 'torcida' : 'marcar');
    a.el.animate([{ left: pos(antes) + '%' }, { left: pos(n) + '%' }], { duration: ms(420), easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' }); await espera(ms(260));
    const b = ondePlateia(); if (b) gotas(b.x, b.y - U * .2, U * .7, 'nota', m >= max ? 12 : 4, .7); await espera(ms(m >= max ? 420 : 120));
  }
  // "Mais um! Mais um!": a plateia inteira pula e o bis chega na mão
  async function bisFx(P) {
    if (!T.hist() || T.auto()) return;
    await T.livre(); const L = linha(), l = L.U * 3.2, D = ms(1500); som('torcida');
    mostra('plateia', D, t => ({ x: L.x, y: L.y + L.U * .7 - Math.abs(Math.sin(t / ms(150))) * L.U * .34, l: l * eo(t / ms(220)), antes: cx => { soma(cx); luz(cx, L.x, L.y, l * .8, OURO, .4 * some(t, D, ms(260))); } }), 220);
    cena(D, (cx, t) => letra(cx, 'MAIS UM!', L.x, L.y - L.U * 1.15, L.U * .72 * mix(1.5, 1, eo(t / ms(200))), -.03, '#ffe27a', '#4a1430', Math.min(1, t / ms(120)) * some(t, D, ms(240)), 'Anton,Impact,sans-serif'));
    await espera(ms(780)); const a = mao(P); if (a) await rio(L, a, PAL.divino, { D: 400, w: L.U, peca: 'nota', n: 10 }); await espera(ms(200));
  }
  /* ===== o Sinal no Céu (campanha de Russópolis) ===== */
  async function sinalFx(P, antes, n) {
    if (!T.hist() || T.auto()) return;
    depois(); const L = [...mesa.querySelectorAll(`[data-pac="${P.id}"]`)].map(x => x.closest('.meu-info, .op-cab')).filter(Boolean).map(x => x.querySelector('.cap-sinal'))[0]; if (!L) return;
    som(n >= M.SINAL.max ? 'sino' : 'clique');
    [...L.querySelectorAll('i')].slice(antes, n).forEach(i => i.animate([{ scale: .4, opacity: .3 }, { scale: 1.7, opacity: 1, offset: .4 }, { scale: 1, opacity: 1 }], { duration: ms(460), easing: 'ease-out' }));
    await espera(ms(n >= M.SINAL.max ? 420 : 200));
  }
  // as 3 luzes juntas: o holofote desenha o molde de pudim no alto, e a ajuda chega
  async function reforcoFx(P) {
    if (!T.hist() || T.auto()) return;
    await T.livre(); const L = linha(), D = ms(1650), r = L.U * 1.35, b = painel(P) || L, x = L.x, y = L.y - L.U * .3; som('sino'); mg('ritual');
    mostra('holofote', D, t => ({ x: mix(b.x, L.x, .45), y: mix(b.y, L.y, .55), l: L.U * 1.3 * eo(t / ms(200)), vira: b.x > L.x }), 220);
    cena(D, (cx, t) => { const a = lim((t - ms(200)) / ms(220)) * some(t, D, ms(300)); if (a <= 0) return; soma(cx); luz(cx, x, y, r * 1.8, '#ffe2a0', .42 * a); tinta(cx); cx.globalAlpha = .85 * a; cx.fillStyle = '#ffeebf'; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); cx.globalAlpha = 1; objeto(cx, arte('pudim'), x, y, r * 1.2, 0, a); letra(cx, 'REFORÇO!', x, y + r * 1.35, L.U * .72, -.03, '#ffe27a', '#4a2410', a, 'Bangers,Anton,Impact,sans-serif'); });
    await espera(ms(1050)); const a = mao(P); if (a) await rio({ x, y }, a, PAL.divino, { D: 380, w: L.U, peca: 'papel', n: 10 }); await espera(ms(160));
  }
  // fora do duelo (voltou ao menu ou recomeçou): tira o que ficou preso na tela
  const limpar = () => { for (const k in TELA) { TELA[k].remove(); delete TELA[k]; } };

  return { img, html, depois, clique, desviar, verCapitulo, verHab, escolherCarta, escolherOpcao, eventoFx, duelistaFx, duelistaPronto, termoFx, controleFx, plateiaFx, bisFx, sinalFx, reforcoFx, limpar, EV, HB, kit: { mostra, linha, some, voa, chuva, arcos, casa, cartasDe, emBando, vivos, outro, som, mg }, icone: D => img(icone(D.id)) };
};
