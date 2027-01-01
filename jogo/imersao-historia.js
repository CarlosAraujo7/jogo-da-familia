/* v161 · Imersão da mesa do Modo História (só no computador, 1x1).
   - Cenário vivo: fogo, brasas, névoa, poeira, folhas e pétalas por cima do cenário do capítulo e por baixo do campo.
     É um canvas em meia resolução, a 30 quadros por segundo; cede a vez aos efeitos e se simplifica se a máquina não aguenta.
   - Retratos em traje no painel de cada um, que mudam de expressão com o que acontece.
   - Falas curtas num balão junto do retrato, por mundo, pessoa, lado e situação (falas-historia.js).
   - Cara a cara: os dois se apresentam antes do duelo.
   - Clímax: com a Paciência no fim, as bordas da mesa escurecem (sem piscar) e a música aperta. */
window.ImersaoHistoria = function (T) {
  const TAU = Math.PI * 2, rnd = Math.random, entre = (a, b) => a + rnd() * (b - a), lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const ligado = k => T.hist() && T.cfg()[k] !== false;
  const som = (n, ...a) => { try { const s = T.som(); if (s && s[n]) s[n](...a); } catch (e) { } };
  const tempo = v => v * Math.sqrt(T.R() / 1.3); // 1 na velocidade normal do Modo História

  /* ================= cenário vivo ================= */
  /* Cada cenário (nome do arquivo em campos/pc): posições em % da imagem 16:9.
     fogo: [x, y da base, largura, altura, tipo] · brasas: [x, y, quantas] · po: [cor, quantos, força]
     nevoa: [cor, quantas, y de, y até, força] · luz: feixes largos e fracos [x, y, largura, altura, inclinação, cor, força]
     cai: [peça, quantas, tamanho] · nuvens: sombras de nuvem que passam pelo chão */
  const LUGARES = {
    'historia-taverna': { fogo: [[32.8, 13.5, 5.2, 12, 'lareira'], [17.7, 82, 1.5, 4.6, 'vela'], [91.9, 44.4, 1.4, 4.4, 'vela'], [72, 18, 1.05, 3.6, 'vela'], [91.6, 3.8, .8, 2.6, 'vela'], [10.8, 4.4, .8, 2.6, 'vela']], brasas: [[32.8, 11, 11]], po: ['255,216,156', 20, .3] },
    'historia-ponte': { fogo: [[32.1, 70, 1.9, 5, 'tocha'], [67.7, 70, 1.9, 5, 'tocha']], brasas: [[32.1, 67, 3], [67.7, 67, 3]], nevoa: ['214,204,226', 7, 34, 66, .13], po: ['255,220,190', 10, .22] },
    'historia-masmorra': { fogo: [[83.7, 29, 2.3, 8, 'tocha'], [16.4, 28.4, 2.3, 8, 'tocha'], [31.6, 36.8, 1.5, 5.4, 'tocha'], [68.2, 36.8, 1.5, 5.4, 'tocha'], [39.6, 40.6, 1, 3.4, 'tocha'], [60.2, 40.6, 1, 3.4, 'tocha']], brasas: [[83.7, 26, 4], [16.4, 25, 4]], nevoa: ['150,166,176', 5, 70, 98, .1], po: ['206,214,210', 12, .2] },
    'historia-covil': { fogo: [[8, 40.4, 2.2, 8, 'tocha'], [92.2, 40.4, 2.2, 8, 'tocha'], [20.8, 17.4, 1.6, 6, 'tocha'], [78.9, 16.6, 1.5, 5.6, 'tocha'], [5.5, 58.6, .9, 3.2, 'vela'], [9.1, 66.2, .9, 3.2, 'vela'], [92.2, 62.6, .9, 3.2, 'vela'], [87.6, 69, .9, 3.2, 'vela'], [71.8, 84.4, .95, 3.4, 'vela'], [68.5, 88.6, .9, 3.2, 'vela'], [24.8, 18.6, .7, 2.6, 'vela'], [73.7, 18.6, .7, 2.6, 'vela']], brasas: [[8, 37, 5], [92.2, 37, 5], [20.8, 14, 3], [78.9, 14, 3]], po: ['255,196,120', 12, .24] },
    'historia-estrada': { nuvens: 3, cai: ['folha', 8, 1.15], po: ['255,250,214', 18, .34], nevoa: ['236,242,248', 3, 18, 34, .1] },
    'historia-torre': { fogo: [[14.7, 14.4, .9, 2.8, 'vela'], [85.2, 14.4, .9, 2.8, 'vela'], [16.8, 61.4, .9, 2.8, 'vela'], [83.2, 61.4, .9, 2.8, 'vela'], [54.7, 42.6, .6, 2, 'vela'], [45.3, 42.6, .6, 2, 'vela'], [31.6, 79, 1.5, 5, 'azul']], luz: [[45, 4, 13, 92, .16, '255,196,120', .13], [60, 4, 13, 88, .34, '255,196,120', .11]], po: ['255,214,150', 24, .36] },
    'historia-torre-sombria': { fogo: [[30.6, 39.4, 1.5, 4.8, 'azul'], [69.3, 39.4, 1.5, 4.8, 'azul'], [21.3, 52.6, 1.3, 4.6, 'azul'], [78.7, 52.6, 1.3, 4.6, 'azul'], [42.5, 32, .9, 3.2, 'azul'], [57.4, 32, .9, 3.2, 'azul'], [34.2, 82.4, 1, 3, 'vela']], nevoa: ['132,164,190', 6, 58, 98, .11], po: ['150,220,240', 16, .3] },
    'historia-trono': { fogo: [[9, 61.4, 1.6, 4, 'vela'], [90.8, 61.4, 1.6, 4, 'vela'], [5.7, 52, .8, 2.6, 'vela'], [94.1, 52, .8, 2.6, 'vela'], [22.6, 42.6, 1.1, 3, 'vela'], [77.4, 42.6, 1.1, 3, 'vela']], luz: [[22, 2, 12, 74, -.2, '196,206,255', .1], [38, 0, 11, 78, -.08, '255,226,180', .11], [62, 0, 11, 78, .08, '255,226,180', .11], [78, 2, 12, 74, .2, '255,196,206', .1]], cai: ['petala', 7, .9], po: ['255,236,200', 20, .34] },
    // v164: a Nave Família e os lugares por onde ela passa
    'espaco-ponte': { po: ['196,218,250', 16, .26], luz: [[30, 0, 10, 60, -.12, '170,205,255', .07], [70, 0, 10, 60, .12, '170,205,255', .07]] },
    'espaco-meteoros': { brasas: [[14.5, 24, 4], [32, 21, 4], [12, 42, 3], [29.7, 64, 4]], cai: ['rocha', 6, .8], po: ['232,214,196', 18, .3] },
    'espaco-camara': { nevoa: ['206,226,240', 5, 68, 98, .12], po: ['206,230,245', 12, .24] },
    'espaco-cantina': { luz: [[30.3, 20, 9, 66, -.06, '255,214,160', .1], [69.9, 20, 9, 66, .06, '255,214,160', .1]], po: ['255,226,180', 16, .28] },
    'espaco-maquinas': { brasas: [[26.7, 10, 6], [22, 46, 6], [23, 85, 5]], nevoa: ['190,176,160', 4, 72, 98, .1], po: ['255,206,150', 12, .26] },
    'espaco-nebulosa': { nevoa: ['222,160,226', 7, 16, 84, .13], po: ['255,214,246', 26, .4] },
    'espaco-comando': { nevoa: ['206,84,74', 4, 60, 98, .09], luz: [[15, 26, 12, 60, .04, '255,120,96', .08], [85, 26, 12, 60, -.04, '255,120,96', .08]], po: ['255,190,170', 12, .24] },
    'espaco-buraco': { nevoa: ['255,176,96', 6, 38, 58, .12], cai: ['rocha', 6, .8], po: ['255,214,160', 24, .38] },
    'espaco-posse': { luz: [[6, 8, 10, 70, -.05, '255,226,180', .11], [18, 14, 10, 70, -.02, '255,226,180', .1], [82, 14, 10, 70, .02, '255,226,180', .1]], cai: ['petala', 6, .85], po: ['255,236,200', 20, .34] },
    // v178: a turnê da banda
    'musica-garagem': { po: ['255,220,170', 16, .28], luz: [[50, 0, 16, 70, 0, '255,214,150', .09]] },
    'musica-passagem': { luz: [[28, 0, 10, 74, -.14, '255,206,140', .1], [72, 0, 10, 74, .14, '190,176,255', .09]], po: ['255,226,190', 18, .28] },
    'musica-van': { po: ['255,232,196', 14, .24], nuvens: 2 },
    'musica-camarim': { luz: [[50, 4, 18, 60, 0, '255,220,170', .1]], po: ['255,226,206', 16, .3] },
    'musica-bar': { luz: [[30, 0, 9, 66, -.05, '255,190,110', .1], [70, 0, 9, 66, .05, '255,190,110', .1]], nevoa: ['220,190,160', 4, 58, 94, .08], po: ['255,214,150', 18, .3] },
    'musica-gravadora': { luz: [[24, 0, 10, 60, -.06, '255,226,180', .08], [76, 0, 10, 60, .06, '255,226,180', .08]], po: ['255,236,206', 14, .24] },
    'musica-palco': { luz: [[20, 0, 11, 84, -.22, '255,196,120', .13], [40, 0, 10, 84, -.08, '226,150,255', .11], [60, 0, 10, 84, .08, '255,150,170', .11], [80, 0, 11, 84, .22, '255,196,120', .13]], nevoa: ['216,196,236', 6, 66, 98, .12], cai: ['papel', 7, .8], po: ['255,230,196', 22, .34] },
    'musica-apagao': { nevoa: ['120,132,170', 5, 60, 98, .1], po: ['200,214,250', 16, .28], luz: [[50, 10, 14, 80, .1, '255,240,190', .1]] },
    'musica-condominio': { po: ['255,226,180', 16, .28], luz: [[18, 0, 10, 70, -.08, '255,216,150', .09], [82, 0, 10, 70, .08, '255,216,150', .09]] },
    // v180: Russópolis
    // v181: a Vila do Cafezinho
    'ninja-casa': { luz: [[30, 0, 12, 66, -.12, '255,226,178', .09]], po: ['255,232,196', 14, .26] }, 'ninVila': { nuvens: 2, cai: ['folha', 6, 1], po: ['255,240,210', 14, .26] }, 'ninTreino': { nuvens: 2, cai: ['folha', 6, 1], po: ['240,232,206', 16, .28] },
    'ninja-bambuzal': { nevoa: ['222,234,224', 7, 30, 88, .14], cai: ['folha', 7, 1] }, 'ninja-ponte': { nuvens: 3, nevoa: ['226,232,238', 6, 54, 96, .13], cai: ['folha', 5, 1] },
    'ninja-mercado': { po: ['255,214,150', 22, .34], luz: [[50, 0, 16, 60, 0, '255,206,140', .08]] }, 'ninja-fonte': { nevoa: ['238,242,240', 7, 40, 92, .16] },
    'ninja-templo': { nuvens: 3, cai: ['folha', 6, 1], po: ['255,240,214', 12, .24] }, 'ninja-cachoeira': { nevoa: ['238,222,204', 7, 34, 84, .14], po: ['255,232,204', 12, .24] }, 'ninja-montanha': { nuvens: 4, nevoa: ['230,236,244', 5, 60, 98, .12] },
    // v182: o Mar de Domingo
    'marPorto': { nuvens: 3, po: ['255,240,206', 14, .26] }, 'marIlha': { nuvens: 3, cai: ['folha', 4, .9], po: ['255,240,206', 16, .28] }, 'mar-calmaria': { nuvens: 2, nevoa: ['226,240,244', 5, 50, 84, .1] },
    'mar-naufragio': { nevoa: ['190,220,220', 7, 40, 94, .15], po: ['206,232,232', 14, .24] }, 'mar-jangadao': { po: ['255,214,150', 18, .3], luz: [[50, 0, 16, 60, 0, '255,210,146', .08]] }, 'mar-recife': { nuvens: 2, nevoa: ['222,206,240', 5, 56, 94, .1], po: ['255,226,236', 18, .3] },
    'mar-farol': { nuvens: 4, nevoa: ['190,206,220', 6, 50, 96, .12] }, 'mar-gruta': { nevoa: ['220,240,250', 6, 50, 96, .14], po: ['236,248,255', 20, .34] }, 'mar-polvo': { nuvens: 3, nevoa: ['214,196,214', 6, 54, 96, .12] },
    // v184: o Oeste do Meio-Dia
    'oesBodega': { po: ['255,226,170', 20, .32], luz: [[28, 0, 12, 66, -.1, '255,226,160', .1], [74, 0, 10, 66, .1, '255,226,160', .08]] }, 'oesCaatinga': { nevoa: ['246,222,176', 6, 52, 92, .12], po: ['255,232,186', 20, .32] },
    'oeste-trem': { nuvens: 2, nevoa: ['236,226,208', 6, 40, 80, .12], po: ['255,232,190', 16, .28] }, 'oeste-rodeio': { nevoa: ['240,214,170', 6, 60, 98, .13], po: ['255,230,180', 22, .34] }, 'oeste-mina': { po: ['255,206,140', 16, .3], luz: [[20, 0, 10, 50, -.05, '255,200,130', .1]] },
    'oeste-fantasma': { nuvens: 2, nevoa: ['226,206,176', 6, 56, 96, .14], po: ['240,222,190', 16, .28] }, 'oeste-juazeiro': { nuvens: 2, cai: ['folha', 6, 1], po: ['255,238,190', 16, .3] }, 'oeste-rua': { nevoa: ['244,216,170', 6, 60, 98, .13], po: ['255,230,180', 18, .3] }, 'oeste-acude': { nuvens: 3, nevoa: ['226,226,220', 5, 58, 96, .1], po: ['240,234,214', 12, .24] },
    // v185: o Inverno de Cem Domingos
    'nevCabana': { po: ['255,214,160', 18, .32], luz: [[50, 0, 16, 60, 0, '255,196,130', .08]] }, 'nevTrilha': { nuvens: 2, cai: ['neve', 14, .9], nevoa: ['232,240,248', 6, 56, 96, .13] }, 'neve-lago': { nuvens: 3, cai: ['neve', 9, .8], nevoa: ['224,238,248', 6, 54, 94, .13] },
    'neve-iglus': { nuvens: 2, cai: ['neve', 11, .85], po: ['255,236,206', 12, .24] }, 'neve-bondinho': { nuvens: 4, cai: ['neve', 9, .8], nevoa: ['230,238,248', 7, 50, 98, .14] }, 'neve-mamute': { nevoa: ['222,232,240', 5, 60, 98, .12], po: ['255,222,180', 16, .28] },
    'neve-pico': { nuvens: 4, cai: ['neve', 10, .85], po: ['255,226,160', 18, .32] }, 'neve-palacio': { nevoa: ['222,240,250', 6, 54, 96, .13], po: ['236,248,255', 20, .34] }, 'neve-aurora': { cai: ['neve', 8, .75], po: ['206,240,226', 20, .32] },
    // v186: a Idade da Segunda-Feira
    'pedCaverna': { po: ['255,216,160', 18, .32], luz: [[46, 0, 16, 62, 0, '255,220,160', .09]] }, 'pedVale': { nuvens: 2, cai: ['folha', 7, 1], nevoa: ['226,238,206', 6, 56, 96, .12] }, 'pedra-piche': { nevoa: ['196,190,176', 7, 54, 98, .15], po: ['236,222,190', 12, .24] },
    'pedra-ninhal': { nuvens: 4, nevoa: ['240,232,216', 6, 54, 96, .13], cai: ['pena', 5, .9] }, 'pedra-roda': { nuvens: 2, po: ['255,230,180', 18, .3] }, 'pedra-ossada': { nevoa: ['238,226,200', 6, 58, 98, .13], po: ['255,242,214', 16, .28] },
    'pedra-vulcao': { nuvens: 2, nevoa: ['120,92,80', 6, 50, 94, .14], po: ['255,170,96', 24, .38] }, 'pedra-circulo': { nuvens: 2, po: ['255,240,190', 18, .32], luz: [[50, 0, 12, 66, .08, '255,236,180', .09]] }, 'pedra-cometa': { nevoa: ['190,190,226', 5, 58, 96, .1], po: ['255,240,200', 22, .34] },
    'oliSalao': { nuvens: 3, po: ['255,240,200', 18, .3], luz: [[50, 0, 14, 62, .06, '255,238,190', .09]] }, 'oliRio': { nevoa: ['222,226,206', 7, 52, 98, .15] }, 'olimpo-labirinto': { po: ['255,236,200', 16, .26], luz: [[48, 0, 12, 60, 0, '255,226,170', .08]] },
    'olimpo-oraculo': { nevoa: ['226,214,236', 8, 46, 98, .17], po: ['255,236,190', 14, .28] }, 'olimpo-corrida': { nuvens: 3, nevoa: ['232,208,168', 6, 60, 98, .13] }, 'olimpo-cavalo': { nuvens: 3, po: ['255,244,214', 14, .24] },
    'olimpo-pia': { nuvens: 2, nevoa: ['236,246,252', 6, 58, 98, .14] }, 'olimpo-tribunal': { nuvens: 3, po: ['255,240,200', 16, .28], luz: [[50, 0, 12, 64, .06, '255,238,190', .09]] }, 'olimpo-hidra': { nevoa: ['196,220,224', 8, 50, 98, .16] },
    'heroi-museu': { luz: [[30, 0, 10, 66, -.1, '214,226,255', .09], [70, 0, 10, 66, .1, '214,226,255', .09]], po: ['226,232,250', 14, .24] },
    'heroi-telhados': { nuvens: 3, cai: ['papel', 5, .8], po: ['214,222,250', 14, .24] },
    'heroi-metro': { luz: [[25, 0, 9, 60, 0, '255,236,196', .09], [75, 0, 9, 60, 0, '255,236,196', .09]], po: ['230,226,214', 12, .22] },
    'heroi-feira': { nuvens: 2, po: ['255,240,206', 18, .32] },
    'heroi-cofre': { luz: [[50, 0, 16, 70, 0, '255,222,150', .1]], po: ['255,226,150', 20, .34] },
    'heroi-arranhaCeu': { nuvens: 4, nevoa: ['176,190,220', 6, 30, 90, .1], po: ['206,218,246', 16, .26] },
    'heroi-represa': { nevoa: ['255,206,130', 6, 44, 80, .1], po: ['255,220,150', 20, .34] },
    'heroi-vulcao': { nevoa: ['216,110,70', 5, 62, 98, .1], brasas: [[24, 70, 6], [50, 78, 6], [76, 70, 6]], po: ['255,190,140', 16, .3] },
  };
  const FOGO = {
    lareira: { n: 11, halo: .3, raio: 3.4, luz: '255,150,56', miolo: '255,214,120', ponta: '255,120,34', vel: .62, forca: .42 },
    tocha: { n: 6, halo: .26, raio: 5.6, luz: '255,160,70', miolo: '255,220,140', ponta: '255,126,40', vel: .8, forca: .46 },
    vela: { n: 3, halo: .24, raio: 7, luz: '255,186,96', miolo: '255,236,176', ponta: '255,176,80', vel: .7, forca: .5 },
    azul: { n: 5, halo: .28, raio: 6, luz: '84,206,255', miolo: '206,246,255', ponta: '70,180,255', vel: .7, forca: .5 },
  };
  const _bola = new Map(), _feixe = new Map();
  function bola(cor) {
    let c = _bola.get(cor); if (c) return c;
    c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${cor},1)`); g.addColorStop(.3, `rgba(${cor},.52)`); g.addColorStop(.65, `rgba(${cor},.13)`); g.addColorStop(1, `rgba(${cor},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); _bola.set(cor, c); return c;
  }
  // um feixe de luz de janela: macio dos lados e sumindo embaixo
  function feixe(cor) {
    let c = _feixe.get(cor); if (c) return c;
    c = document.createElement('canvas'); c.width = 48; c.height = 128; const x = c.getContext('2d'), d = x.createImageData(48, 128), [r, g, b] = cor.split(',').map(Number);
    for (let j = 0; j < 128; j++) for (let i = 0; i < 48; i++) { const k = (j * 48 + i) * 4, l = Math.sin(i / 47 * Math.PI) ** 1.6, v = Math.min(1, j / 12) * Math.pow(1 - j / 127, .8); d.data[k] = r; d.data[k + 1] = g; d.data[k + 2] = b; d.data[k + 3] = 255 * l * v; }
    x.putImageData(d, 0, 0); _feixe.set(cor, c); return c;
  }
  const cv = document.createElement('canvas'); cv.className = 'cenario-vivo'; cv.setAttribute('aria-hidden', 'true');
  const cx = cv.getContext('2d'), Q = .5; // meia resolução: o cenário já é levemente desfocado
  T.campoEl.after(cv);
  let L = null, nome = '', W = 0, H = 0, itens = null, raf = 0, ult = 0, nivel = 2, lento = 0, trocando = 0;
  // da posição na imagem (em %) para o canvas, com o mesmo corte do background-size: cover e o scale(1.02) do cenário
  function px(x, y) { const s = Math.max(W / 16, H / 9), iw = 16 * s, ih = 9 * s; return [W / 2 + (iw * (x / 100 - .5)) * 1.02, H / 2 + (ih * (y / 100 - .5)) * 1.02]; }
  const larg = p => Math.max(W / 16, H / 9) * 16 * p / 100, alt = p => Math.max(W / 16, H / 9) * 9 * p / 100;
  function medir() { W = Math.ceil(T.VW() * Q); H = Math.ceil(T.VH() * Q); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } }
  function nascer() {
    const m = nivel === 2 ? 1 : .5, E = H / 540;
    itens = { po: [], brasas: [], nevoa: [], cai: [], nuvens: [] };
    if (L.po) itens.po = lista(Math.round(L.po[1] * m), () => novoPo({}, true, E));
    if (L.brasas) for (const [x, y, n] of L.brasas) itens.brasas.push(...lista(Math.ceil(n * m), () => novaBrasa({ ox: x, oy: y }, true, E)));
    if (L.nevoa) itens.nevoa = lista(L.nevoa[1], i => ({ x: rnd() * W, y: alt(entre(L.nevoa[2], L.nevoa[3])), w: W * entre(.34, .62), h: H * entre(.1, .2), v: entre(3, 8) * E * (i % 2 ? 1 : -1), a: entre(.6, 1), f: rnd() * TAU }));
    if (L.cai) itens.cai = lista(Math.round(L.cai[1] * m), i => novaPeca({ v: i % 4 }, true, E));
    if (L.nuvens) itens.nuvens = lista(L.nuvens, i => ({ x: W * (i / L.nuvens + rnd() * .2) * 1.4, y: H * entre(.35, .9), w: W * entre(.4, .6), h: H * entre(.2, .32), v: entre(7, 11) * E }));
  }
  const novoPo = (p, inicio, E) => Object.assign(p, { x: rnd() * W, y: rnd() * H, vx: entre(-5, 5) * E, vy: entre(-4, 2.4) * E, r: entre(.8, 2.1) * E, vida: entre(6, 11), t: inicio ? rnd() * 8 : 0, f: rnd() * TAU });
  const novaBrasa = (p, inicio, E) => { const [x, y] = px(p.ox, p.oy); return Object.assign(p, { x: x + entre(-1, 1) * larg(1.1), y, vx: entre(-4, 6) * E, vy: entre(-26, -12) * E, r: entre(.7, 1.6) * E, vida: entre(1.6, 3.6), t: inicio ? rnd() * 3 : 0, f: rnd() * TAU }); };
  const novaPeca = (p, inicio, E) => Object.assign(p, { x: entre(-.1, 1) * W, y: inicio ? rnd() * H : -20 * E, vx: entre(5, 16) * E, vy: entre(10, 20) * E, g: rnd() * TAU, vg: entre(-1.1, 1.1), tam: entre(7, 12) * E * L.cai[2], f: rnd() * TAU });
  function chama([x0, y0, w0, h0, tipo], t, s) {
    const C = FOGO[tipo], [x, y] = px(x0, y0), w = larg(w0), h = alt(h0);
    // a luz em volta respira devagar (varia uns 10%): é fogo, não lâmpada piscando
    const v = 1 + .06 * Math.sin(t * 4.3 + s) + .05 * Math.sin(t * 7.1 + s * 2.3), r = w * C.raio;
    cx.globalAlpha = C.halo * v; cx.drawImage(bola(C.luz), x - r, y - h * .45 - r, r * 2, r * 2);
    for (let j = 0; j < C.n; j++) {
      const f = (t * (C.vel + (j % 3) * .2) + j / C.n + s) % 1, k = 1 - f, lado = C.n > 1 ? (j / (C.n - 1) - .5) : 0;
      const lx = x + lado * w * .8 * k + Math.sin(t * 2.7 + j * 2.2 + s) * w * .14 * f, ly = y - f * h * (.8 + .2 * Math.cos(lado * Math.PI)), ll = w * (.36 * k + .07), aa = h * (.24 * k + .06);
      cx.globalAlpha = C.forca * Math.sin(Math.PI * Math.min(1, f * 1.1 + .1)) * (.65 + .35 * k);
      cx.drawImage(bola(f < .42 ? C.miolo : C.ponta), lx - ll, ly - aa, ll * 2, aa * 2);
    }
  }
  function desenha(t, dt) {
    const E = H / 540;
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, W, H);
    for (const n of itens.nuvens) { n.x += n.v * dt; if (n.x - n.w > W) n.x = -n.w; cx.globalAlpha = .17; cx.drawImage(bola('8,14,20'), n.x - n.w, n.y - n.h, n.w * 2, n.h * 2); }
    for (const n of itens.nevoa) {
      n.x += n.v * dt; if (n.x - n.w > W) n.x = -n.w; if (n.x + n.w < 0) n.x = W + n.w;
      cx.globalAlpha = L.nevoa[4] * n.a * (.85 + .15 * Math.sin(t * .23 + n.f)); cx.drawImage(bola(L.nevoa[0]), n.x - n.w, n.y - n.h + Math.sin(t * .17 + n.f) * 5 * E, n.w * 2, n.h * 2);
    }
    cx.globalCompositeOperation = 'lighter';
    for (const [x0, y0, w0, h0, inc, cor, a] of L.luz || []) { const [x, y] = px(x0, y0), w = larg(w0), h = alt(h0); cx.setTransform(1, 0, inc * 1.2, 1, x - w / 2 + Math.sin(t * .13 + x0) * 3 * E, y); cx.globalAlpha = a; cx.drawImage(feixe(cor), 0, 0, w, h); }
    cx.setTransform(1, 0, 0, 1, 0, 0);
    (L.fogo || []).forEach((f, i) => chama(f, t, i * 1.7));
    for (const p of itens.brasas) {
      p.t += dt; if (p.t > p.vida) novaBrasa(p, false, E);
      const u = p.t / p.vida; p.x += (p.vx + Math.sin(t * 2.2 + p.f) * 7 * E) * dt; p.y += p.vy * dt * (1 - u * .4);
      cx.globalAlpha = Math.sin(Math.PI * Math.min(1, u * 1.05 + .06)) * .85; const r = p.r * (1.7 - u * .8); cx.drawImage(bola(u < .5 ? '255,206,120' : '255,128,52'), p.x - r, p.y - r, r * 2, r * 2);
    }
    for (const p of itens.po) {
      p.t += dt; if (p.t > p.vida) novoPo(p, false, E);
      p.x += (p.vx + Math.sin(t * .5 + p.f) * 3 * E) * dt; p.y += p.vy * dt;
      cx.globalAlpha = L.po[2] * Math.sin(Math.PI * p.t / p.vida); const r = p.r * 1.8; cx.drawImage(bola(L.po[0]), p.x - r, p.y - r, r * 2, r * 2);
    }
    cx.globalCompositeOperation = 'source-over';
    if (T.GH) for (const p of itens.cai) {
      p.x += (p.vx + Math.sin(t * .9 + p.f) * 12 * E) * dt; p.y += (p.vy + Math.cos(t * 1.3 + p.f) * 5 * E) * dt; p.g += p.vg * dt; if (p.y > H + 20 || p.x > W + 30) novaPeca(p, false, E);
      T.GH.solta(cx, L.cai[0], p.v, p.x, p.y, p.tam, p.g, .8, Math.cos(t * 1.1 + p.f)); cx.setTransform(1, 0, 0, 1, 0, 0);
    }
    cx.globalAlpha = 1;
  }
  let soma = 0, quadros = 0, antes = 0;
  function passo(agora) {
    raf = requestAnimationFrame(passo);
    if (antes) { soma += Math.min(200, agora - antes); quadros++; } antes = agora;
    // máquina cheia: metade das partículas; se nem assim, o cenário fica parado
    if (quadros >= 180) { const m = soma / quadros; soma = quadros = 0; lento = m > 27 ? lento + 1 : 0; if (lento >= 2 && nivel > 0) { nivel--; lento = 0; if (nivel) nascer(); else { cx.clearRect(0, 0, W, H); parar(); return; } } }
    if (document.hidden || trocando) return;
    const ocupado = T.PART.itens.length > 0; // os efeitos do duelo têm prioridade
    if (agora - ult < (ocupado || nivel === 1 ? 62 : 32)) return;
    const dt = Math.min(.1, (agora - ult) / 1000); ult = agora;
    desenha(agora / 1000, dt);
  }
  const parar = () => { cancelAnimationFrame(raf); raf = 0; antes = 0; };
  /* liga o cenário vivo do lugar atual (ou desliga, sem lugar conhecido ou com a opção desligada) */
  function ambiente(id) {
    const novo = ligado('cenarioVivo') && nivel > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches ? LUGARES[id] : null, chave = novo ? id : '';
    if (chave === nome) { if (novo && !raf) raf = requestAnimationFrame(passo); return; }
    nome = chave;
    const entrar = () => { L = novo; if (!L) { parar(); cx.clearRect(0, 0, W, H); cv.style.opacity = 0; return; } medir(); nascer(); cv.style.opacity = 1; if (!raf) raf = requestAnimationFrame(passo); };
    if (!L) return entrar();
    cv.style.opacity = 0; clearTimeout(trocando); trocando = setTimeout(() => { trocando = 0; entrar(); }, 420);
  }
  addEventListener('resize', () => { if (L) { medir(); nascer(); } });

  /* ================= retratos em traje ================= */
  const semAcento = s => (s || '').split(/[ ,]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ladoDe = P => P.lado === 'mal' ? 'mal' : 'bem';
  const mundoDe = () => { const h = T.S() && T.S().historia; return (h && h.mundo) || 'fantasia'; }; // o nome dos arquivos da fantasia não leva o mundo
  const inicial = P => { const h = T.S().historia; if (!h) return T.S().pacInicio || 8000; return ((h.regras && h.regras.paciencia) || 8000) + ((h.paciencia || {})[P.lado] || 0); };
  const noFim = P => !!P && !P.fora && P.paciencia > 0 && P.paciencia <= inicial(P) * .25;
  const estado = new Map();
  function arteRosto(P, jeito) {
    const h = T.S() && T.S().historia, m = mundoDe(), a = `${m === 'fantasia' ? '' : m + '-'}${semAcento(P.nome)}-${ladoDe(P)}-${jeito}`;
    if (h && window.ROSTOS && ROSTOS.includes(a)) return `reacoes/rosto-${a}.webp?v=${window.CAMPOS_V || 1}`;
    // outro mundo, ainda sem poses em traje: o rosto da carta do papel, ou o rosto de reação de sempre
    const r = `${semAcento(P.nome)}-${jeito}`;
    if (window.REACOES && REACOES.includes(r)) return `reacoes/${r}.jpg?v=${window.CAMPOS_V || 1}`;
    return h && h.retratos && h.retratos[P.nome] ? T.urlArte(h.retratos[P.nome]) : '';
  }
  const jeitoDe = P => { const e = estado.get(P.id); return e && performance.now() < e.ate ? e.jeito : P.fora || P.paciencia <= 0 ? 'dor' : noFim(P) ? 'susto' : 'calma'; };
  function retrato(P, jeito) { if (!T.hist() || !P || !T.S().historia) return ''; /* v167: fora da história, o retrato pequeno é a foto de sempre */ const u = arteRosto(P, jeito || jeitoDe(P)); return u ? `<img class="rosto-hist" src="${u}" alt="">` : ''; }
  function aplicar(P) {
    const el = T.elJog(P), im = el && el.querySelector('.av img'); if (!im) return;
    const u = (T.S().historia && arteRosto(P, jeitoDe(P))) || T.foto(P); if (u && im.getAttribute('src') !== u) im.src = u;
  }
  function reage(P, jeito, ms = 1900) {
    if (!T.hist() || !P) return;
    const e = estado.get(P.id), agora = performance.now(); if (e && agora < e.ate && e.jeito === 'dor' && jeito !== 'dor') return; // a dor tem prioridade
    estado.set(P.id, { jeito, ate: agora + ms }); aplicar(P); setTimeout(() => aplicar(P), ms + 30);
    if (jeito === 'dor') { const el = T.elJog(P), im = el && el.querySelector('.av'); if (im) im.animate([{ translate: '0 0' }, { translate: '-5px 2px' }, { translate: '4px -2px' }, { translate: '-2px 1px' }, { translate: '0 0' }], { duration: 320 }); }
  }
  let carregados = null;
  function carregar() { const S = T.S(); if (!S || carregados === S) return; carregados = S; for (const P of S.jogadores) for (const j of ['calma', 'dor', 'susto', 'vitoria', 'ataque']) { const u = arteRosto(P, j); if (u) new Image().src = u; } }

  /* ================= falas ================= */
  const voltas = new Map(); let ultima = -1e9;
  function frase(P, sit) {
    const h = T.S().historia, F = window.FALAS_HIST || {}, M = (h ? F[h.mundo] || F.fantasia : 0) || {}; let L = !h ? (F.familia || {})[sit] : ((M[(P.nome || '').split(/[ ,]/)[0]] || {})[ladoDe(P)] || {})[sit];
    if (!L || !L.length) return '';
    if (!h) { const n = T.S().jogadores.filter(x => !x.fora).length; L = L.filter(x => !x.t || n >= x.min).map(x => x.t || x); if (!L.length) return ''; } // v169: frase que só vale com 3 ou mais na mesa
    // passa por todas antes de repetir
    const k = P.id + sit + L.length; let v = voltas.get(k); if (!v || !v.length) { v = lista(L.length, i => i).sort(() => rnd() - .5); voltas.set(k, v); }
    return L[v.pop()];
  }
  /* v179: a fala usa o mesmo desenho das reações (baloes.js): o rosto de quem fala e um balão com a forma do assunto, na margem ao lado do campo.
     Uma fala a cada ~9 s, a não ser as importantes, que esperam a vez da pessoa. */
  const JEITO_FALA = { dor: 'dor', perdeChefe: 'dor', derrota: 'dor', saiu: 'dor', critico: 'susto', anulado: 'susto', susto: 'susto', forte: 'susto', plateiaDireto: 'susto', plateiaSaiu: 'susto' };
  const BALAO_FALA = { dor: 'dor', perdeChefe: 'dor', derrota: 'dor', saiu: 'dor', critico: 'susto', anulado: 'susto', susto: 'susto', forte: 'susto', plateiaDireto: 'susto', plateiaSaiu: 'susto', direto: 'ataque', chefe: 'ataque', ataca: 'ataque', indireta: 'vitoria', vitoria: 'vitoria', sincro: 'vitoria', cura: 'vitoria', vez: 'pensa', plateiaLider: 'pensa' };
  function rostoDe(P, j) {
    if (T.S().historia) return arteRosto(P, j);
    const q = semAcento(P.nome), a = [T.cfg().mundo === 'fantasia' ? '' : `casa-${q}-${j}`, `${q}-${j}`].find(x => x && (window.REACOES || []).includes(x)); return a ? `reacoes/${a}.jpg?v=${window.CAMPOS_V || 1}` : '';
  }
  const rostoFala = (P, sit) => rostoDe(P, T.S().historia && (sit === 'direto' || sit === 'chefe') ? 'ataque' : JEITO_FALA[sit] || 'vitoria');
  function fala(P, sit, { forte = false, chance = 1, espera = 0, texto = '', vezes = 5, plateia = false } = {}) {
    if (!P || !ligado('falasHist') || (chance < 1 && rnd() > chance)) return;
    if (espera) { setTimeout(() => fala(P, sit, { forte, texto, vezes, plateia }), tempo(espera)); return; }
    const S = T.S(), agora = performance.now(); if (!S || S.fim || (P.fora && sit !== 'saiu')) return;
    if (!forte && !plateia && agora - ultima < (S.jogadores.length > 2 ? 6000 : 9000)) return;
    const outraVez = () => { if (forte && vezes > 0) setTimeout(() => fala(P, sit, { forte, texto, vezes: vezes - 1 }), 800); };
    if (T.BAL.ocupado(P.id)) return outraVez();
    const txt = texto || frase(P, sit); if (!txt) return;
    if (T.BAL.reagir(P, { tipo: BALAO_FALA[sit] || 'fala', txt, rosto: rostoFala(P, sit), peso: forte ? 2 : 1 })) ultima = agora; else { texto = txt; outraVez(); }
  }
  // a frase grande das poses de corpo inteiro também sai daqui
  const fraseGrande = (P, jeito) => T.hist() ? frase(P, { ataque: 'direto', confiante: 'vez' }[jeito] || jeito) : '';

  /* ================= cara a cara ================= */
  /* Antes do duelo: os dois entram em traje, cada um do seu lado da mesa, com o papel e uma fala do capítulo. Um clique pula. */
  // por pose: a borda do balão a partir do meio da figura e a altura da base dele, em vh (acima do braço, do cetro ou da gata), e quem já está desenhado olhando para a direita
  const BALAO = { 'carlos-bem': [9.2, 33], 'carlos-mal': [7, 22.6], 'virna-bem': [11.2, 21.4], 'virna-mal': [4.6, 20.6], 'espaco-carlos-bem': [9.8, 25], 'espaco-carlos-mal': [9.8, 25], 'espaco-virna-bem': [11.6, 22.8], 'espaco-virna-mal': [11.6, 22.8], 'musica-carlos-bem': [10, 26], 'musica-carlos-mal': [10, 26], 'musica-virna-bem': [10.6, 24], 'musica-virna-mal': [10.6, 24], 'heroi-carlos-bem': [10, 26], 'heroi-carlos-mal': [10, 26], 'heroi-virna-bem': [10.6, 24], 'heroi-virna-mal': [10.6, 24], 'mar-carlos-bem': [10, 26], 'mar-carlos-mal': [10, 26], 'mar-virna-bem': [10.6, 24], 'mar-virna-mal': [10.6, 24], 'oeste-carlos-bem': [10, 26], 'oeste-carlos-mal': [10, 26], 'oeste-virna-bem': [10.6, 24], 'oeste-virna-mal': [10.6, 24], 'neve-carlos-bem': [10, 26], 'neve-carlos-mal': [10, 26], 'neve-virna-bem': [10.6, 24], 'neve-virna-mal': [10.6, 24], 'pedra-carlos-bem': [10, 26], 'pedra-carlos-mal': [10, 26], 'pedra-virna-bem': [10.6, 24], 'pedra-virna-mal': [10.6, 24], 'olimpo-carlos-bem': [10, 26], 'olimpo-carlos-mal': [10, 26], 'olimpo-virna-bem': [10.6, 24], 'olimpo-virna-mal': [10.6, 24], carta: [27, 44] }, OLHA_DIREITA = new Set(['virna-bem']);
  let apresentado = null;
  async function apresentar(pronto = () => { }) {
    const S = T.S(), h = S && S.historia; if (!h || !ligado('apresentaHist') || apresentado === S) return; apresentado = S;
    const eu = S.jogadores[T.eu()], ele = S.jogadores.find(P => P !== eu), m = mundoDe(), pose = P => `${m === 'fantasia' ? '' : m + '-'}${semAcento(P.nome)}-${ladoDe(P)}`, arte = P => { const a = `corpo-${pose(P)}-ataque`; return window.CORPOS && CORPOS.includes(a) ? `reacoes/${a}.webp?v=${window.CORPOS_V || 1}` : h.retratos && h.retratos[P.nome] ? T.urlArte(h.retratos[P.nome]) : ''; };
    const A = arte(eu), B = arte(ele); if (!A || !B) return;
    const corpo = !/artes\//.test(A), papel = P => { const t = (h.papeis || {})[P.nome] || P.nome, k = t.indexOf(','); return [k < 0 ? t : t.slice(0, k), k < 0 ? '' : t.slice(k + 1).trim()]; };
    const lado = (P, url, onde) => { const [n, p] = papel(P); return `<div class="cc-lado ${onde} ${ladoDe(P)}"><i class="cc-luz"></i><div class="cc-arte${corpo ? '' : ' carta-arte'}${corpo && (onde === 'esq') !== OLHA_DIREITA.has(pose(P)) ? ' espelha' : ''}"><img src="${url}" alt=""></div><div class="cc-nome"><b>${T.esc(n)}</b><span>${T.esc(p)}</span></div></div>`; };
    const d = document.createElement('div'); d.className = 'cara-hist';
    d.innerHTML = `${lado(eu, A, 'esq')}${lado(ele, B, 'dir')}<i class="cc-corte"></i>`;
    await Promise.race([Promise.all([...d.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => { }) : 0)), new Promise(r => setTimeout(r, 700))]);
    document.body.append(d); pronto(); som('golpeFaixa', 'luz');
    let pular; const pulo = new Promise(r => pular = r), tecla = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') pular(); };
    addEventListener('keydown', tecla); d.addEventListener('click', () => pular());
    const espera = ms => Promise.race([new Promise(r => setTimeout(r, tempo(ms))), pulo]);
    let saiu = false; pulo.then(() => { saiu = true; });
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: tempo(240), fill: 'backwards' });
    d.querySelectorAll('.cc-lado').forEach((x, i) => {
      const s = i ? 1 : -1, q = (sel, kf, o) => x.querySelector(sel).animate(kf, { easing: 'cubic-bezier(.15,.8,.25,1)', fill: 'backwards', ...o, duration: tempo(o.duration), delay: tempo(o.delay || 0) });
      q('.cc-arte', [{ transform: `translateX(${s * 46}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 90 });
      q('.cc-luz', [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
      q('.cc-nome', [{ transform: `translateX(${s * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 380 });
    });
    d.querySelector('.cc-corte').animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: tempo(460), delay: tempo(120), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    await espera(900);
    // quem provoca é o lado do mal; o lado do bem responde
    const ordem = [eu, ele].sort((a, b) => (ladoDe(a) === 'mal' ? 0 : 1) - (ladoDe(b) === 'mal' ? 0 : 1));
    for (const P of ordem) {
      const txt = ((h.falas || {})[ladoDe(P)] || '') || frase(P, 'vez'); if (!txt || saiu) break;
      const f = document.createElement('p'), [bx, by] = BALAO[corpo ? pose(P) : 'carta'] || BALAO.carta;
      f.className = `cc-fala ${P === eu ? 'esq' : 'dir'}${txt.length > 52 ? ' longa' : ''}`; f.style.cssText = `--x:${bx}vh;--y:${by}vh`; const b = T.BAL.balao(txt, ladoDe(P) === 'mal' ? 'ataque' : 'fala'); f.append(b); d.append(f); T.BAL.vestir(b, document.documentElement.classList.contains('cel') ? 'cima' : P === eu ? 'esq' : 'dir');
      f.animate([{ opacity: 0, transform: 'translateY(10px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: tempo(220), easing: 'cubic-bezier(.2,.8,.3,1)' });
      await espera(lim(700 + txt.length * 42, 1500, 3400));
    }
    removeEventListener('keydown', tecla);
    d.style.pointerEvents = 'none';
    d.querySelectorAll('.cc-arte').forEach((x, i) => x.animate([{ transform: 'none' }, { transform: `translateX(${(i ? 1 : -1) * 30}%)` }], { duration: tempo(300), easing: 'ease-in', fill: 'forwards' }));
    const sai = d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: tempo(300), fill: 'forwards' });
    await Promise.race([sai.finished.catch(() => { }), new Promise(r => setTimeout(r, 700))]); d.remove();
  }

  /* ================= clímax ================= */
  const borda = document.createElement('div'); borda.className = 'climax-hist'; document.body.append(borda);
  let quemFim = '';
  function climax() {
    const S = T.S(); let q = '';
    if (T.hist() && S && !S.fim) { const eu = S.jogadores[T.eu()], V = S.jogadores.filter(P => P !== eu && !P.fora), ele = V.length === 1 ? V[0] : null; q = noFim(eu) ? (noFim(ele) ? 'dois' : 'eu') : noFim(ele) ? 'ele' : ''; }
    if (q === quemFim) return;
    const antesQ = quemFim; quemFim = q; borda.className = 'climax-hist' + (q ? ' on ' + q : '');
    try { const s = T.som(); if (s && s.musica && s.musica.climax) s.musica.climax(!!q); } catch (e) { }
    if (q && !antesQ) { const S2 = T.S(), eu = S2.jogadores[T.eu()], P = q === 'ele' ? S2.jogadores.find(x => x !== eu && !x.fora) : eu; fala(P, 'critico', { forte: true, espera: 2600 }); }
  }

  /* ================= o que acontece no duelo ================= */
  const outro = (P, alvo) => T.rival(P, alvo);
  /* v169 · a plateia (mesa de 3 ou 4): quem não está na briga comenta. De preferência quem tem laço com quem apanhou
     ("Na minha prima, não!"); senão, qualquer um dos que sobraram. */
  let ultPlateia = -1e9;
  function plateia(sit, fora, { chance = .6, espera = 600, alvo = null } = {}) {
    const S = T.S(), agora = performance.now(); if (!T.hist() || !S || S.jogadores.length < 3 || agora - ultPlateia < 5200) return;
    const V = S.jogadores.filter(x => !x.fora && !fora.includes(x) && !T.BAL.ocupado(x.id)); if (!V.length || rnd() > chance) return;
    const nome = x => (x.nome || '').split(/[ ,]/)[0], L = (window.FALAS_HIST || {}).laco || {}, amigo = alvo && V.find(x => L[nome(x) + '>' + nome(alvo)]);
    const Q = amigo && rnd() < .5 ? amigo : V[Math.floor(rnd() * V.length)], pr = Q === amigo ? L[nome(Q) + '>' + nome(alvo)] : null;
    ultPlateia = agora; fala(Q, sit, { plateia: true, espera, texto: pr ? pr[Math.floor(rnd() * pr.length)] : '' });
    reage(Q, pr ? 'susto' : /forte/.test(sit) ? 'susto' : 'vitoria', 1800);
  }
  const lider = P => { const V = T.S().jogadores.filter(x => !x.fora).sort((a, b) => b.paciencia - a.paciencia); return V.length > 2 && V[0] === P && V[0].paciencia > V[1].paciencia; };
  const ev = {
    chefe: P => { fala(P, 'chefe', { forte: true }); reage(P, 'ataque', 2200); reage(outro(P), 'susto', 2600); },
    sincro: P => { fala(P, 'sincro', { forte: true }); reage(P, 'vitoria', 2200); reage(outro(P), 'susto', 2200); },
    indireta: P => { fala(P, 'indireta', { chance: .8 }); reage(P, 'vitoria', 2000); reage(outro(P), 'susto', 2200); },
    direto: (P, alvo) => { if (T.S().jogadores.length > 2 && alvo) plateia('plateiaDireto', [P, alvo], { alvo, espera: 1200 }); fala(P, 'direto', { chance: .8 }); reage(P, 'ataque', 1900); reage(outro(P, alvo), 'susto', 1200); },
    ataque: (P, alvo) => { reage(P, 'ataque', 1300); if (T.S().jogadores.length < 3 || !alvo) return; fala(P, 'ataca', { chance: .3 }); plateia(lider(alvo) && rnd() < .5 ? 'plateiaLider' : 'plateia', [P, alvo], { alvo, espera: 900 }); },
    // alguém chamou um Personagem forte: quem chamou se gaba ou alguém do outro lado se assusta
    invoca: (P, c) => { if (T.S().jogadores.length < 3 || ((c.nivel || 0) < 5 && (c.atk || 0) < 2300)) return; if (rnd() < .45) fala(P, 'chefe', { espera: 500, plateia: true }); else plateia('forte', [P], { chance: .9, espera: 700 }); },
    saiu: P => { fala(P, 'saiu', { forte: true, vezes: 0 }); plateia('plateiaSaiu', [P], { chance: 1, espera: 1500 }); },
    anulado: P => { fala(P, 'anulado', { chance: .75 }); reage(P, 'susto', 2000); },
    perdeChefe: P => { fala(P, 'perdeChefe', { forte: true, espera: 500 }); reage(P, 'dor', 2600); reage(outro(P), 'vitoria', 2400); },
    vez: P => { const S = T.S(); if (S.turno >= 3) fala(P, noFim(P) ? 'critico' : 'vez', { chance: .34, espera: 700 }); },
    // a Paciência mudou (antes = o valor de antes): o rosto acompanha
    paciencia: (P, antesV) => {
      const d = P.paciencia - antesV; if (!d) return;
      if (d < 0) { reage(P, 'dor', d <= -1000 ? 2800 : 1700); if (d > -1000) fala(P, 'dor', { chance: .3, espera: 500 }); else reage(outro(P), 'vitoria', 2400); }
      else if (d >= 600) { reage(P, 'vitoria', 1500); fala(P, 'cura', { chance: .5, espera: 500 }); }
    },
  };
  return { ambiente, LUGARES, arteRosto, rostoDe, retrato, reage, fala, frase, fraseGrande, apresentar, climax, carregar, noFim, ev, get nivel() { return nivel; }, nivelMax() { nivel = 2; } };
};
