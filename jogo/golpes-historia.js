/* Golpes do Modo História (Carlos x Virna, 1x1, no computador) · v160
   Cada Personagem ataca do jeito dele: um elemento (que vem do atributo ou da carta) e uma técnica com o objeto da piada
   dele (o martelo do Pedro, a vassoura da Tia Rosely, a lhama da Milena, as correntes do grimório proibido...).
   O golpe tem quatro tempos: a carta se ergue e junta energia, solta a técnica, bate, e volta para a casa enquanto o
   estouro ainda se desfaz (como no Master Duel, de onde vieram só os tempos). Tudo é desenhado aqui, no canvas de
   efeitos do jogo.js, com objetos pintados para o jogo (jogo/golpes/*.webp). Sem riscos de luz e sem piscar. */
window.GolpesHistoria = function (T) {
  'use strict';
  const { PART, partCanvas, partRodar, rgba, R, VW, VH, luz } = T;
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;
  const eo = u => 1 - Math.pow(1 - lim(u), 3), ei = u => { u = lim(u); return u * u * u; }, eio = u => { u = lim(u); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
  const ac = (a, b) => a + Math.random() * (b - a), um = L => L[Math.floor(Math.random() * L.length)];
  const lista = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const ritmo = () => Math.sqrt(R() / 1.3), ms = v => v * ritmo(), espera = v => new Promise(r => setTimeout(r, v));

  /* ===== cores de cada elemento: miolo, claro, forte, fundo e a cor do pó ===== */
  const PAL = {
    fogo: { miolo: '#fff1c4', claro: '#ffbe4a', forte: '#ff6a1c', fundo: '#a32a08', po: '#4a3a32' },
    luz: { miolo: '#ffffff', claro: '#ffd6e2', forte: '#ff8db2', fundo: '#a8406b', po: '#e9ccd6' },
    terra: { miolo: '#fff3cf', claro: '#ffd079', forte: '#d9943a', fundo: '#6b451b', po: '#a48b69' },
    arcano: { miolo: '#f2f8ff', claro: '#a6ceff', forte: '#4b88f2', fundo: '#1a3a85', po: '#8398bd' },
    vento: { miolo: '#f7ffe9', claro: '#cbee9c', forte: '#74b84c', fundo: '#2b5a2a', po: '#a6b395' },
    trevas: { miolo: '#f6e4ff', claro: '#c78dff', forte: '#8038da', fundo: '#2e0d55', po: '#241a30' },
    divino: { miolo: '#ffffff', claro: '#fff0bd', forte: '#ffc54a', fundo: '#8a5f14', po: '#e3d2ad' },
    gelo: { miolo: '#ffffff', claro: '#c4eeff', forte: '#58bdf0', fundo: '#1b5a8a', po: '#c3dfec' }, // v164: o ar no mínimo (campanha do espaço)
  };
  const DO_ATTR = { resenha: 'fogo', amor: 'luz', familia: 'terra', estudo: 'arcano', bicho: 'vento' };

  /* ===== o golpe de cada um: t = técnica, e = elemento, n = nome (piada da própria carta), o = objeto próprio,
     n3 = três de uma vez, chefe = ganha a faixa ===== */
  const GOLPES = {
    // os protagonistas
    histCarlosGuardiao: { t: 'feixe', e: 'divino', n: 'Sessenta e Três Caracteres', chefe: 1 },
    histVirnaSantuario: { t: 'coluna', e: 'divino', n: 'Luz do Santuário', chefe: 1 },
    histCarlosProibido: { t: 'grimorio', e: 'trevas', n: 'Capítulo Proibido', chefe: 1 },
    histVirnaCoroa: { t: 'coroa', e: 'trevas', n: 'Cacos da Coroa', chefe: 1 },
    fantCarlosMago: { t: 'orbe', o: 'livro', e: 'arcano', n: 'Nota de Rodapé' },
    fantCarlosArqui: { t: 'orbe', o: 'livro', n3: 1, e: 'arcano', n: 'Bibliografia Completa', chefe: 1 },
    fantCarlosRede: { t: 'corpo', e: 'arcano', n: 'Balanço da Rede' },
    fantVirnaCleriga: { t: 'coluna', e: 'luz', n: 'Bênção com Força' },
    fantVirnaAmora: { t: 'gata', e: 'luz', n: 'Unha e Carne', chefe: 1 },
    // o grupo
    fantPedroPaladino: { t: 'martelo', e: 'fogo', n: 'Série de Tríceps' },
    fantPedroArtifice: { t: 'martelo', e: 'terra', n: 'Ajuste Fino', chefe: 1 },
    histPedroSentinela: { t: 'escudo', e: 'terra', n: 'Quinto Café' },
    fantPedroSono: { t: 'travesseiro', e: 'vento', n: 'Ronco de Combate' },
    histMilenaBatedora: { t: 'lhama', o: 'lhamabranca', e: 'terra', n: 'Atalho pelo Meio' },
    fantMilenaDomadora: { t: 'lhama', e: 'vento', n: 'Assobio de Ataque' },
    fantMilenaLhama: { t: 'lhama', o: 'lhamabranca', n3: 1, e: 'terra', n: 'Carga da Lhama', chefe: 1 },
    histMilenaArqueira: { t: 'flechas', e: 'vento', n: 'Acerta Sem Olhar' },
    fantLhama: { t: 'cuspe', e: 'vento', n: 'Cuspe Certeiro' },
    fantAmora: { t: 'gata', e: 'arcano', n: 'Arranhão Arcano' },
    fantGataMae: { t: 'gata', o: 'gatamae', e: 'vento', n: 'Sete Unhadas' },
    fantCarlotinho: { t: 'corpo', e: 'terra', n: 'Abraço de Golem' },
    // o reino
    fantZeneDragao: { t: 'bafo', e: 'fogo', n: 'Aluguel Atrasado', chefe: 1 },
    fantRosely: { t: 'vassoura', e: 'terra', n: 'Vassourada' },
    fantBibia: { t: 'perguntas', e: 'terra', n: 'E o Namoro?' },
    fantLucymar: { t: 'coluna', e: 'divino', n: 'Vela das Três da Manhã' },
    fantRejane: { t: 'corpo', e: 'terra', n: 'Investida da Torcida' },
    fantHeitor: { t: 'lamina', e: 'trevas', n: 'Sem Pedir Licença' },
    fantPaulo: { t: 'orbe', o: 'livro', e: 'arcano', n: 'Resposta na Hora' },
    fantGoodEnd: { t: 'orbe', n3: 1, e: 'arcano', n: 'Outra Vivência' },
    fantCaique: { t: 'musica', e: 'luz', n: 'Sofrência' },
    fantPlacido: { t: 'musica', e: 'fogo', n: 'Alaúde no Talo' },
    fantVenancio: { t: 'cristais', e: 'vento', n: 'Qual é o de Verdade?' },
    histGuardaCoroa: { t: 'lamina', e: 'terra', n: 'Volto com os Primos' },
    histVenancioCobrador: { t: 'boletos', e: 'terra', n: 'Juros de Lua Cheia' },
    // Sincros
    sincBemDupla: { t: 'dupla', e: 'divino', n: 'Um Acorda o Outro', chefe: 1 },
    sincBemCoral: { t: 'musica', e: 'luz', n: 'Refrão Desafinado', chefe: 1 },
    sincBemTaverna: { t: 'caneca', e: 'fogo', n: 'Rodada da Casa' },
    sincBemSoneca: { t: 'travesseiro', e: 'luz', n: 'Só Cinco Minutinhos' },
    sincMalExercito: { t: 'espadas', e: 'trevas', n: 'Marcha Fora do Passo', chefe: 1 },
    sincMalConselho: { t: 'feixe', e: 'trevas', n: 'Ata de Quarenta Páginas', chefe: 1 },
    sincMalFofoca: { t: 'perguntas', e: 'trevas', n: 'Fiquei Sabendo' },
    sincMalMadrugada: { t: 'escudo', e: 'trevas', n: 'Hora Extra' },
    // v169: Sincros e Fusões da mesa de 3 e 4 pessoas
    sincFamAmigos: { t: 'dupla', e: 'fogo', n: 'Dois Contra Um', chefe: 1 }, sincFamPrimas: { t: 'gata', o: 'gatamae', e: 'luz', n: 'Olhar de Prima', chefe: 1 },
    sincFamXiaomi: { t: 'feixe', e: 'fogo', n: 'Carga Rápida' }, sincFamIphone: { t: 'feixe', e: 'luz', n: 'Flash Ligado' },
    sincFamQuatro: { t: 'perguntas', e: 'terra', n: 'Cadê a Chave?' }, sincFamTurma: { t: 'caneca', e: 'fogo', n: 'Brinde Mal Dado' },
    sincFamCochilo: { t: 'travesseiro', e: 'luz', n: 'Ronco em Coro' },
    sincFantAmigos: { t: 'dupla', e: 'arcano', n: 'Mapa e Martelo', chefe: 1 }, sincFantPrimas: { t: 'lhama', o: 'lhamabranca', e: 'luz', n: 'Lhama Abençoada', chefe: 1 },
    sincMusAmigos: { t: 'musica', e: 'fogo', n: 'Dueto no Talo', chefe: 1 }, sincMusPrimas: { t: 'musica', e: 'luz', n: 'Duas Vozes', chefe: 1 },
    sincMusBis: { t: 'musica', e: 'divino', n: 'Mais Uma!' }, sincMusGrade: { t: 'perguntas', e: 'fogo', n: 'Grito da Grade' },
    sincEspAmigos: { t: 'martelo', e: 'arcano', n: 'Aperto Final', chefe: 1 }, sincEspPrimas: { t: 'feixe', e: 'divino', n: 'Curva Fechada', chefe: 1 },
    copiloto: { t: 'corpo', e: 'fogo', n: 'Sinal Amarelo', chefe: 1 }, guardasChave: { t: 'escudo', e: 'terra', n: 'Porta Trancada', chefe: 1 }, milenaIphone: { t: 'feixe', e: 'luz', n: 'Sorria!' },
  };
  // a altura do rosto na arte de cada um (% de cima para baixo), para a faixa mostrar o rosto e não a barriga
  const ROSTO = { histCarlosGuardiao: 22, histVirnaSantuario: 24, histCarlosProibido: 16, histVirnaCoroa: 27, fantCarlosMago: 15, fantCarlosRede: 46, fantPedroPaladino: 19, fantPedroArtifice: 21, histPedroSentinela: 28, fantPedroSono: 33,
    histMilenaBatedora: 23, fantMilenaLhama: 18, fantLhama: 26, fantGataMae: 20, fantCarlotinho: 31, fantZeneDragao: 32, fantRosely: 23, fantBibia: 35, fantRejane: 37, fantHeitor: 20, fantPaulo: 30, fantGoodEnd: 21, fantPlacido: 18, fantVenancio: 58, histGuardaCoroa: 35,
    histVenancioCobrador: 23, sincBemDupla: 28, sincBemCoral: 21, sincBemTaverna: 29, sincBemSoneca: 36, sincMalExercito: 44, sincMalConselho: 26, sincMalFofoca: 35, sincMalMadrugada: 33,
    cidCarlosCalda: 19, cidVirnaMadame: 21, cidCarlosPlano: 25, cidZeneCofre: 48, cidVenancioDuble: 37, cidAmoraSuspeita: 25, cidCarlosCapitao: 31, cidVirnaGuardia: 17, cidCarlosBicicleta: 25, cidPedroMetro: 34, cidMilenaLhamamovel: 25,
    cidVirnaEtiqueta: 17, cidVirnaRadio: 27, sincCidDupla: 31, sincCidMerenda: 25, sincCidRobozao: 39, sincCidSindicato: 33 };
  // onde a arte precisa ficar numa janela que mostra só uma parte (v) da altura dela, com o rosto no meio
  const rosto = (c, v = .24) => Math.round(lim(((ROSTO[c.id] || 25) / 100 - v / 2) / (1 - v)) * 100);
  Object.assign(GOLPES, window.GOLPES_TEMAS || {}); // v171
  const golpeDe = c => { const g = GOLPES[c.golpeDe || c.id]; return g ? { ...g } : { t: 'corpo', e: DO_ATTR[c.attr] || 'terra', n: '' }; };

  /* ===== objetos pintados (jogo/golpes/<nome>.webp, lista em golpes/lista.js) ===== */
  const ART = {};
  // v161: o que ainda não tem pintura usa o desenho em vetor de golpes/desenhos.js
  const PRONTO = {}, pintada = n => (window.GOLPES_ART || []).includes(n), tem = n => pintada(n) || !!(window.GOLPES_SVG && n in window.GOLPES_SVG);
  function arte(n) {
    if (!tem(n)) return null;
    let i = ART[n];
    if (!i) { i = ART[n] = new Image(); i.decoding = 'async'; i.src = pintada(n) ? `golpes/${n}.webp?v=${window.GOLPES_V || 1}` : window.GOLPES_SVG[n];
      // o desenho em vetor vira imagem pronta uma vez só (redesenhar o vetor a cada quadro travava a cena)
      if (!pintada(n)) i.onload = () => { const v = document.createElement('canvas'); v.width = i.naturalWidth * 2; v.height = i.naturalHeight * 2; v.getContext('2d').drawImage(i, 0, 0, v.width, v.height); v.naturalWidth = v.width; v.naturalHeight = v.height; PRONTO[n] = v; }; }
    return pintada(n) ? (i.complete && i.naturalWidth ? i : null) : PRONTO[n] || null;
  }
  // no começo do duelo: carrega e abre os objetos e pinta as pecinhas aos poucos, para o primeiro golpe não travar
  function aquecer(mundo = 'fantasia') {
    if (mundo !== MUNDO) { MUNDO = mundo; SEL.clear(); }
    const doEspaco = new Set((window.GOLPES_KIT && window.GOLPES_KIT.espaco) || []);
    const fila = [], ocioso = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 900 }) : f => setTimeout(f, 60);
    [...(window.GOLPES_ART || []), ...Object.keys(window.GOLPES_SVG || {})].filter(n => mundo === 'espaco' || !doEspaco.has(n)).forEach(n => fila.push(() => { arte(n); return ART[n].decode().catch(() => { }); }));
    if (mundo !== 'espaco') fila.unshift(() => { if (!ESCUDO.src) ESCUDO.src = 'ui/emblema-escudo.webp'; return ESCUDO.decode().catch(() => { }); });
    const c = document.createElement('canvas').getContext('2d');
    for (const E in PAL) fila.push(() => selo(c, 0, 0, 2, PAL[E].forte, .01), () => { for (let v = 0; v < 4; v++) nuvem(c, 0, 0, 2, PAL[E].po, .01, 0, v); });
    for (const t of ['pedra', 'petala', 'cristal', 'folha', 'caco', 'pena', 'prata', 'papel', 'moeda', 'gota', 'baba', 'elo', 'nota', 'coracao', 'bolha', ...(mundo === 'espaco' ? ['neve', 'parafuso', 'rocha', 'cafe'] : [])]) fila.push(() => { for (let v = 0; v < 6; v++) peca(t, v); });
    const anda = async () => { const f = fila.shift(); if (!f) return; await f(); ocioso(anda); };
    ocioso(anda);
  }
  // desenha o objeto com o centro em (x, y): larg = largura na tela
  function objeto(cx, im, x, y, larg, giro = 0, a = 1, espelho = false) {
    if (!im || !(a > .004)) return;
    const h = larg * im.naturalHeight / im.naturalWidth;
    cx.save(); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(giro); if (espelho) cx.scale(1, -1);
    cx.drawImage(im, -larg / 2, -h / 2, larg, h); cx.restore();
  }

  /* ===== ferramentas de desenho ===== */
  // uma cena no canvas: passo(cx, t, u, dt) por D ms; a promessa resolve no fim (ou um pouco depois, se a aba dormir)
  function cena(D, passo) {
    partCanvas();
    const t0 = performance.now();
    return new Promise(ok => {
      const guarda = setTimeout(ok, D + 400);
      PART.itens.push({ passo(cx, dt, agora) {
        const t = Math.max(0, agora - t0);
        if (t >= D) { clearTimeout(guarda); ok(); return false; }
        cx.save(); try { passo(cx, t, t / D, dt); } finally { cx.restore(); cx.globalAlpha = 1; }
      } });
      partRodar();
    });
  }
  const soma = cx => { cx.globalCompositeOperation = 'lighter'; }, tinta = cx => { cx.globalCompositeOperation = 'source-over'; };
  const sorteio = s => { let n = (s * 16807 + 11) % 2147483647; return () => (n = n * 48271 % 2147483647) / 2147483647; };
  const clarear = (hex, u) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(u >= 0 ? v + (255 - v) * u : v * (1 + u)); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); };
  // nuvem de fumaça ou poeira: borda irregular, mais clara em cima (pintada uma vez por cor, em 4 formatos)
  const NUV = new Map();
  function nuvem(cx, x, y, r, cor, a, giro = 0, v = 0) {
    if (!(a > .004) || !(r > .5)) return;
    const k = cor + (v & 3); let s = NUV.get(k);
    if (!s) {
      s = document.createElement('canvas'); s.width = s.height = 128;
      const c = s.getContext('2d'), al = sorteio(7 + (v & 3) * 31);
      for (let i = 0; i < 18; i++) {
        const an = al() * TAU, d = Math.sqrt(al()) * 32, rr = 13 + al() * 17, px = 64 + Math.cos(an) * d, py = 64 + Math.sin(an) * d;
        const g = c.createRadialGradient(px, py - rr * .35, 0, px, py, rr), cl = clarear(cor, .34 * (1 - py / 128));
        g.addColorStop(0, rgba(cl, .55)); g.addColorStop(.55, rgba(cor, .3)); g.addColorStop(1, rgba(cor, 0));
        c.fillStyle = g; c.fillRect(0, 0, 128, 128);
      }
      NUV.set(k, s);
    }
    cx.save(); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); if (giro) cx.rotate(giro); cx.drawImage(s, -r, -r, r * 2, r * 2); cx.restore();
  }
  // pecinhas que voam no estouro (pintadas uma vez, 64 px)
  const PEC = new Map();
  function peca(tipo, v = 0) {
    const k = tipo + v; let s = PEC.get(k); if (s) return s;
    s = document.createElement('canvas'); s.width = s.height = 64;
    const c = s.getContext('2d'), al = sorteio(3 + v * 17); c.translate(32, 32); c.lineJoin = 'round';
    const poli = P => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
    const D = {
      pedra() { const n = 6 + v % 2, P = lista(n, i => { const a = i / n * TAU + al() * .5, r = 18 + al() * 10; return [Math.cos(a) * r, Math.sin(a) * r * .85]; }), base = ['#8d7352', '#a58a63', '#6f5a41'][v % 3];
        poli(P); c.fillStyle = base; c.fill(); c.save(); c.clip(); c.fillStyle = clarear(base, .3); c.beginPath(); c.moveTo(-32, -32); c.lineTo(32, -32); c.lineTo(20, -8); c.lineTo(-8, 2); c.lineTo(-32, -4); c.fill(); c.fillStyle = 'rgba(30,18,8,.28)'; c.beginPath(); c.moveTo(-32, 32); c.lineTo(32, 32); c.lineTo(32, 6); c.lineTo(4, 14); c.closePath(); c.fill(); c.restore(); poli(P); c.lineWidth = 2.5; c.strokeStyle = '#2b2016'; c.stroke(); },
      petala() { const g = c.createLinearGradient(-22, 0, 24, 0); g.addColorStop(0, '#ff9dbd'); g.addColorStop(1, ['#fff0f5', '#ffd3e0', '#ffe3ec'][v % 3]); c.fillStyle = g; c.beginPath(); c.moveTo(-24, 0); c.bezierCurveTo(-12, -20, 14, -20, 24, -5); c.quadraticCurveTo(17, 0, 24, 5); c.bezierCurveTo(14, 20, -12, 20, -24, 0); c.fill(); },
      folha() { const g = c.createLinearGradient(-26, -10, 26, 10); g.addColorStop(0, ['#4e8a3a', '#6ba547', '#86b64f'][v % 3]); g.addColorStop(1, ['#8cc05c', '#a8d06b', '#d0dc7a'][v % 3]); c.fillStyle = g; c.beginPath(); c.moveTo(-28, 0); c.quadraticCurveTo(-4, -20, 28, 0); c.quadraticCurveTo(-4, 20, -28, 0); c.fill(); c.strokeStyle = 'rgba(30,60,20,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-26, 0); c.lineTo(24, 0); c.stroke(); },
      cristal() { const P = [[-30, 0], [-12, -10], [30, 0], [-12, 10]], g = c.createLinearGradient(0, -12, 0, 12); g.addColorStop(0, '#eaf4ff'); g.addColorStop(.5, '#86b9ff'); g.addColorStop(1, '#2d5fc4'); poli(P); c.fillStyle = g; c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; poli([[-30, 0], [-12, -10], [30, 0], [-12, -2]]); c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#17377c'; poli(P); c.stroke(); },
      caco() { const P = [[-26 + al() * 8, 8], [-2, -20 - al() * 8], [28, 4 + al() * 8]], g = c.createLinearGradient(-20, -20, 20, 20); g.addColorStop(0, '#d9b6ff'); g.addColorStop(.35, '#5b2a8f'); g.addColorStop(1, '#12061f'); poli(P); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = '#c493ff'; c.stroke(); },
      prata() { const P = [[-24, 6], [-6, -14 - al() * 8], [27, 1], [2, 12]], g = c.createLinearGradient(-10, -20, 10, 16); g.addColorStop(0, '#ffffff'); g.addColorStop(.45, '#b9bfcc'); g.addColorStop(1, '#565c6e'); poli(P); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = '#23262f'; c.stroke(); },
      pena() { const g = c.createLinearGradient(-26, 0, 28, 0); g.addColorStop(0, v % 2 ? '#ffe9ad' : '#e8e4da'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.beginPath(); c.moveTo(-28, 2); c.bezierCurveTo(-16, -15, 14, -14, 29, -3); c.bezierCurveTo(16, 7, -10, 13, -28, 2); c.fill(); c.strokeStyle = 'rgba(120,100,70,.5)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-30, 3); c.quadraticCurveTo(0, -3, 26, -3); c.stroke(); },
      papel() { c.rotate(.06); c.fillStyle = '#efe2bd'; c.fillRect(-17, -23, 34, 46); c.strokeStyle = '#4b3a22'; c.lineWidth = 2; c.strokeRect(-17, -23, 34, 46); c.strokeStyle = 'rgba(70,52,30,.7)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-12, -16 + i * 6); c.lineTo(-12 + 12 + al() * 12, -16 + i * 6); c.stroke(); } c.fillStyle = '#b3261e'; c.beginPath(); c.arc(7, 15, 6, 0, TAU); c.fill(); },
      moeda() { const g = c.createLinearGradient(-20, -24, 20, 24); g.addColorStop(0, '#fff2b0'); g.addColorStop(.5, '#f2b93b'); g.addColorStop(1, '#9a640f'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill(); c.lineWidth = 3; c.strokeStyle = '#5b3a0a'; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,246,200,.85)'; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.stroke(); c.fillStyle = '#7b4f0e'; c.beginPath(); c.moveTo(0, -11); c.lineTo(7, 0); c.lineTo(0, 11); c.lineTo(-7, 0); c.fill(); },
      gota() { const g = c.createRadialGradient(-6, -8, 2, 0, 0, 26); g.addColorStop(0, '#fff6d6'); g.addColorStop(.5, '#f0b341'); g.addColorStop(1, 'rgba(190,110,20,.75)'); c.fillStyle = g; c.beginPath(); c.moveTo(26, 0); c.bezierCurveTo(8, -20, -24, -18, -24, 0); c.bezierCurveTo(-24, 18, 8, 20, 26, 0); c.fill(); },
      baba() { const g = c.createRadialGradient(-6, -8, 2, 0, 0, 26); g.addColorStop(0, '#ffffff'); g.addColorStop(.55, 'rgba(214,232,196,.95)'); g.addColorStop(1, 'rgba(140,172,120,.75)'); c.fillStyle = g; c.beginPath(); c.moveTo(26, 0); c.bezierCurveTo(8, -20, -24, -18, -24, 0); c.bezierCurveTo(-24, 18, 8, 20, 26, 0); c.fill(); },
      coracao() { c.beginPath(); c.moveTo(0, 24); c.bezierCurveTo(-34, 2, -28, -24, -12, -23); c.bezierCurveTo(-5, -23, -1, -17, 0, -12); c.bezierCurveTo(1, -17, 5, -23, 12, -23); c.bezierCurveTo(28, -24, 34, 2, 0, 24); const g = c.createLinearGradient(0, -24, 0, 24); g.addColorStop(0, ['#ffd0de', '#ffb3c9', '#ffe1ea'][v % 3]); g.addColorStop(1, ['#e0457c', '#c9315f', '#f0709a'][v % 3]); c.fillStyle = g; c.fill(); c.lineWidth = 2.6; c.strokeStyle = '#6b1236'; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(-11, -11, 6, 2.6, 4.6); c.stroke(); },
      bolha() { const g = c.createRadialGradient(-7, -9, 2, 0, 0, 27); g.addColorStop(0, '#ffffff'); g.addColorStop(.6, v % 2 ? 'rgba(236,247,255,.95)' : 'rgba(214,236,250,.8)'); g.addColorStop(1, 'rgba(140,186,216,.75)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 25, 0, TAU); c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(90,140,176,.8)'; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-9, -10, 5, 0, TAU); c.fill(); },
      elo() { c.lineWidth = 7; c.strokeStyle = '#20232b'; c.beginPath(); c.ellipse(0, 0, 21, 12, 0, 0, TAU); c.stroke(); c.lineWidth = 4; const g = c.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#e6e9f0'); g.addColorStop(1, '#6a7080'); c.strokeStyle = g; c.beginPath(); c.ellipse(0, 0, 21, 12, 0, 0, TAU); c.stroke(); },
      nota() { const cor = ['#fff6dc', '#ffd58a', '#ffe9ef'][v % 3]; c.fillStyle = cor; c.strokeStyle = '#3a2412'; c.lineWidth = 2.5; const cab = (x, y) => { c.beginPath(); c.ellipse(x, y, 8.5, 6.5, -.4, 0, TAU); c.fill(); c.stroke(); };
        if (v % 2) { c.beginPath(); c.moveTo(-9, 14); c.lineTo(-9, -18); c.lineTo(17, -23); c.lineTo(17, 8); c.lineWidth = 5; c.strokeStyle = '#3a2412'; c.stroke(); c.lineWidth = 3; c.strokeStyle = cor; c.stroke(); c.strokeStyle = '#3a2412'; c.lineWidth = 2.5; cab(-15, 15); cab(11, 9); }
        else { c.beginPath(); c.moveTo(6, 14); c.lineTo(6, -22); c.quadraticCurveTo(20, -14, 16, 0); c.lineWidth = 6; c.stroke(); c.lineWidth = 3.4; c.strokeStyle = cor; c.stroke(); c.strokeStyle = '#3a2412'; c.lineWidth = 2.5; cab(-1, 16); } },
      // v164: do espaço
      neve() { c.lineCap = 'round'; for (const [cor, l] of [['#2f6f9e', 7], ['#ffffff', 3.6]]) { c.strokeStyle = cor; c.lineWidth = l; for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * TAU / 6 + v * .2); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -25); c.moveTo(0, -15); c.lineTo(-7, -22); c.moveTo(0, -15); c.lineTo(7, -22); c.stroke(); c.restore(); } } },
      parafuso() { const g = c.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#f0f4fa'); g.addColorStop(.5, '#a9b2c0'); g.addColorStop(1, '#555d6c'); c.fillStyle = g; c.strokeStyle = '#1f232c'; c.lineWidth = 2.4; poli([[-6, -7], [22, -7], [29, 0], [22, 7], [-6, 7]]); c.fill(); c.stroke(); poli([[-24, -14], [-8, -14], [-5, -8], [-5, 8], [-8, 14], [-24, 14], [-28, 8], [-28, -8]]); c.fill(); c.stroke(); c.lineWidth = 2; for (let x = 1; x < 22; x += 5.5) { c.beginPath(); c.moveTo(x, -7); c.lineTo(x + 3, 7); c.stroke(); } },
      rocha() { const n = 7, P = lista(n, i => { const a = i / n * TAU + al() * .5, r = 19 + al() * 9; return [Math.cos(a) * r, Math.sin(a) * r * .88]; }), base = ['#6d6660', '#827a72', '#59534f'][v % 3]; poli(P); c.fillStyle = base; c.fill(); c.save(); c.clip(); c.fillStyle = clarear(base, .28); c.beginPath(); c.arc(-9, -12, 20, 0, TAU); c.fill(); c.fillStyle = 'rgba(20,14,12,.35)'; for (const [x, y, r] of [[7, 5, 6], [-9, 9, 4], [5, -11, 3.5]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } c.restore(); poli(P); c.lineWidth = 2.5; c.strokeStyle = '#1d1816'; c.stroke(); },
      cafe() { const g = c.createRadialGradient(-6, -8, 2, 0, 0, 26); g.addColorStop(0, '#d9a066'); g.addColorStop(.5, '#7a4a22'); g.addColorStop(1, 'rgba(58,30,12,.9)'); c.fillStyle = g; c.beginPath(); c.moveTo(26, 0); c.bezierCurveTo(8, -20, -24, -18, -24, 0); c.bezierCurveTo(-24, 18, 8, 20, 26, 0); c.fill(); },
    };
    D[tipo](); PEC.set(k, s); return s;
  }
  function solta(cx, tipo, v, x, y, tam, giro, a, vira = 1) { // vira: -1..1, a peça girando em torno do próprio eixo
    if (!(a > .004)) return;
    cx.save(); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(giro); cx.scale(Math.abs(vira) < .12 ? .12 : vira, 1); cx.drawImage(peca(tipo, v), -tam / 2, -tam / 2, tam, tam); cx.restore();
  }
  // selo mágico: anéis, estrela de sete pontas e sinais inventados (pintado uma vez por cor)
  const SEL = new Map(); let MUNDO = 'fantasia';
  function orbitas(c, arco) {
    arco(240, 4.5); arco(196, 1.6);
    for (let i = 0; i < 72; i++) { const g = i / 72 * TAU, q = i % 6 ? 230 : 216; c.lineWidth = i % 6 ? 2 : 4; c.beginPath(); c.moveTo(Math.cos(g) * 240, Math.sin(g) * 240); c.lineTo(Math.cos(g) * q, Math.sin(g) * q); c.stroke(); }
    c.lineWidth = 9; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, 196, i * TAU / 3 + .2, i * TAU / 3 + 1.25); c.stroke(); }
    c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * Math.PI / 3 + .3); c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 172, 62, 0, 0, TAU); c.stroke(); c.beginPath(); c.arc(Math.cos(i * 2 + .6) * 172, Math.sin(i * 2 + .6) * 62, 12 - i * 2, 0, TAU); c.fill(); c.restore(); }
    arco(34, 3.5); c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.fill();
  }
  function selo(cx, x, y, r, cor, a, giro = 0, achata = 1) {
    if (!(a > .004) || !(r > 1)) return;
    let s = SEL.get(cor);
    if (!s) {
      const N = 512, f = document.createElement('canvas'); f.width = f.height = N;
      const c = f.getContext('2d'), al = sorteio(97); c.translate(N / 2, N / 2); c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round';
      const arco = (q, l) => { c.lineWidth = l; c.beginPath(); c.arc(0, 0, q, 0, TAU); c.stroke(); };
      if (MUNDO === 'espaco') orbitas(c, arco); else {
      arco(240, 5); arco(228, 2); arco(180, 3.5); arco(88, 2.5); arco(76, 1.5);
      c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 7; i++) { const an = -Math.PI / 2 + i * 3 * TAU / 7; c.lineTo(Math.cos(an) * 180, Math.sin(an) * 180); } c.stroke();
      for (let i = 0; i < 14; i++) { // os sinais entre os anéis
        c.save(); c.rotate(i / 14 * TAU); c.translate(0, -204); c.lineWidth = 3.4; c.beginPath();
        const t = Math.floor(al() * 4);
        if (t === 0) { c.moveTo(-9, 12); c.lineTo(0, -13); c.lineTo(9, 12); c.moveTo(-5, 3); c.lineTo(5, 3); }
        else if (t === 1) { c.arc(0, 0, 9, .6, 5.2); c.moveTo(0, -13); c.lineTo(0, 13); }
        else if (t === 2) { c.moveTo(-8, -12); c.lineTo(8, -4); c.lineTo(-8, 4); c.lineTo(8, 12); }
        else { c.moveTo(0, -13); c.lineTo(0, 13); c.moveTo(-8, -5); c.lineTo(8, -5); c.moveTo(-5, 6); c.lineTo(5, 6); }
        c.stroke(); c.restore();
      }
      for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + i * TAU / 7; c.beginPath(); c.arc(Math.cos(an) * 134, Math.sin(an) * 134, 13, 0, TAU); c.lineWidth = 2.4; c.stroke(); }
      }
      s = document.createElement('canvas'); s.width = s.height = N;
      const d = s.getContext('2d'); d.filter = 'blur(7px)'; d.drawImage(f, 0, 0); d.drawImage(f, 0, 0); d.filter = 'none'; d.globalCompositeOperation = 'source-in'; d.fillStyle = cor; d.fillRect(0, 0, N, N);
      d.globalCompositeOperation = 'source-over'; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = clarear(cor, .72); c.fillRect(0, 0, N, N); d.drawImage(f, 0, 0);
      SEL.set(cor, s);
    }
    cx.save(); cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.scale(1, achata); cx.rotate(giro); cx.drawImage(s, -r, -r, r * 2, r * 2); cx.restore();
  }
  // meia-lua do corte: grossa no meio, fina nas pontas, clara na borda de fora
  function meiaLua(cx, x, y, r, a0, a1, esp, P, al) {
    if (!(al > .004) || Math.abs(a1 - a0) < .02) return;
    const n = 26, F = [], D = [];
    for (let i = 0; i <= n; i++) { const t = i / n, an = a0 + (a1 - a0) * t, e = esp * Math.pow(Math.sin(Math.PI * Math.min(1, t * .92 + .04)), .75), c = Math.cos(an), s = Math.sin(an); F.push([x + c * (r + e * .25), y + s * (r + e * .25)]); D.push([x + c * (r - e * .75), y + s * (r - e * .75)]); }
    const forma = () => { cx.beginPath(); F.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); for (let i = n; i >= 0; i--) cx.lineTo(D[i][0], D[i][1]); cx.closePath(); };
    const g = cx.createRadialGradient(x, y, Math.max(1, r - esp * .75), x, y, r + esp * .25);
    g.addColorStop(0, rgba(P.forte, 0)); g.addColorStop(.45, rgba(P.forte, .5 * al)); g.addColorStop(.8, rgba(P.claro, .85 * al)); g.addColorStop(1, rgba(P.miolo, al));
    forma(); cx.fillStyle = g; cx.fill();
  }
  // marca de corte ou de unha: uma lâmina curva que afina nas pontas (u: quanto já foi riscado)
  function marca(cx, x1, y1, x2, y2, curva, esp, P, al, u = 1) {
    if (!(al > .004) || u <= 0) return;
    const n = 22, dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, A = [], B = [];
    for (let i = 0; i <= n; i++) { const t = i / n * u, c = Math.sin(Math.PI * t) * curva, e = esp * Math.pow(Math.sin(Math.PI * lim(i / n)), .7) / 2, px = x1 + dx * t + nx * c, py = y1 + dy * t + ny * c; A.push([px + nx * e, py + ny * e]); B.push([px - nx * e, py - ny * e]); }
    const forma = k => { cx.beginPath(); A.forEach((p, i) => { const q = B[i], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, X = mx + (p[0] - mx) * k, Y = my + (p[1] - my) * k; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); for (let i = n; i >= 0; i--) { const p = B[i], q = A[i], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; cx.lineTo(mx + (p[0] - mx) * k, my + (p[1] - my) * k); } cx.closePath(); };
    forma(2.6); cx.fillStyle = rgba(P.forte, .28 * al); cx.fill(); forma(1.5); cx.fillStyle = rgba(P.claro, .6 * al); cx.fill(); forma(.8); cx.fillStyle = rgba('#ffffff', al); cx.fill();
  }
  // feixe largo e macio, com a energia correndo por dentro (nada de linha fina)
  function raio(cx, x1, y1, x2, y2, larg, P, a, fase) {
    if (!(a > .004) || larg < 1) return;
    const d = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1);
    cx.save(); soma(cx); cx.translate(x1, y1); cx.rotate(ang);
    const faixa = (l, cores) => { const g = cx.createLinearGradient(0, -l, 0, l); cores.forEach(([p, c]) => g.addColorStop(p, c)); cx.fillStyle = g; cx.fillRect(0, -l, d, l * 2); };
    faixa(larg * 1.7, [[0, rgba(P.forte, 0)], [.5, rgba(P.forte, .42 * a)], [1, rgba(P.forte, 0)]]);
    faixa(larg * .95, [[0, rgba(P.forte, 0)], [.22, rgba(P.forte, .6 * a)], [.5, rgba(P.claro, .95 * a)], [.78, rgba(P.forte, .6 * a)], [1, rgba(P.forte, 0)]]);
    faixa(larg * .5, [[0, rgba(P.miolo, 0)], [.35, rgba(P.miolo, .9 * a)], [.65, rgba(P.miolo, .9 * a)], [1, rgba(P.miolo, 0)]]);
    const n = Math.max(5, Math.round(d / (larg * .8)));
    for (let i = 0; i < n; i++) { const u = (i / n + fase) % 1, b = Math.sin(u * Math.PI); luz(cx, u * d, Math.sin(i * 2.4 + fase * 9) * larg * .4, larg * (.55 + .2 * Math.sin(i * 1.7)), P.claro, .38 * a * b); }
    cx.restore();
    luz(cx, x1, y1, larg * 1.5, P.claro, .8 * a); luz(cx, x2, y2, larg * 1.9, P.claro, .7 * a);
  }
  // anel que abre no chão (a mesa é quase plana: elipse de leve)
  function anel(cx, x, y, r, larg, cor, a, achata = .8) {
    if (!(a > .004) || r < 1) return;
    cx.beginPath(); cx.ellipse(x, y, r, r * achata, 0, 0, TAU);
    for (const [k, al] of [[2.8, .12], [1.7, .22], [1, .7]]) { cx.lineWidth = Math.max(1, larg * k); cx.strokeStyle = rgba(cor, al * a); cx.stroke(); }
  }

  /* ===== o estouro do golpe, com a cara do elemento ===== */
  let barrado = null; // v165: o golpe que está batendo numa defesa que segura (ver anteparo)
  const PECAS = { fogo: null, luz: 'petala', terra: 'pedra', arcano: 'cristal', vento: 'folha', trevas: 'caco', divino: 'pena', gelo: 'cristal' };
  function explosao(x, y, w, E, nivel = 0, op = {}) {
    // v165: contra a defesa que segura, o estouro fica pequeno e do lado de fora do escudo
    if (barrado && Math.hypot(x - barrado.ax, y - barrado.ay) < barrado.aw * 1.3) { const b = barrado; ergue(b); x -= b.ux * b.aw * .8; y -= b.uy * b.aw * .8; nivel = 0; op = { ...op, k: (op.k || 1) * .6, n: (op.n || 1) * .7, np: (op.np || 1) * .7, selo: 0 }; }
    const P = PAL[E], k = [1, 1.4, 1.95][nivel] * (op.k || 1), U = w * k, D = ms([820, 1080, 1450][nivel]);
    const n = Math.round([22, 36, 54][nivel] * (op.n || 1)), sobe = { fogo: .9, luz: .5, terra: .2, arcano: .25, vento: .25, trevas: .35, divino: .6, gelo: .3 }[E];
    const L = lista(n, i => { const a = i / n * TAU + ac(-.3, .3), v = U * ac(.45, 1.25); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v * .75, s: U * sobe * ac(.3, 1.1), r: U * ac(.17, .36), at: ac(0, .1), d: ac(.5, .95) }; });
    const F = lista(Math.round(n * .45), i => { const a = ac(0, TAU), v = U * ac(.5, 1.15); return { x: Math.cos(a) * v, y: Math.sin(a) * v * .7, s: U * ac(.2, .75), r: U * ac(.3, .55), v: i & 3, g: ac(-1, 1), at: ac(.02, .18) }; });
    const tipo = op.peca === undefined ? PECAS[E] : op.peca, leve = /petala|folha|pena|papel/.test(tipo || '');
    const pc = tipo ? lista(Math.round((leve ? 16 : 12) * (1 + nivel * .5) * (op.np || 1)), i => { const a = ac(0, TAU), v = U * ac(.8, leve ? 1.9 : 2.3); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v * .75 - U * ac(.2, 1.1), g: U * (leve ? ac(.35, .9) : ac(1.7, 2.6)), t: w * (leve ? ac(.16, .27) : ac(.12, .26)), gi: ac(0, TAU), vg: ac(-7, 7), v: i % 4, f: ac(0, 6), d: ac(.75, 1) }; }) : [];
    const brasas = E === 'fogo' ? lista(16 + nivel * 10, () => ({ x: ac(-.6, .6) * U, vx: ac(-.5, .5) * U, s: U * ac(.8, 2), r: w * ac(.03, .06), at: ac(0, .3), f: ac(0, 6) })) : [];
    const suga = E === 'trevas' && !op.semSuga ? ms(110) : 0; // as trevas puxam antes de estourar
    if (op.selo || ((E === 'arcano' || E === 'divino') && nivel > 0)) cena(D, (cx, t, u) => { soma(cx); selo(cx, x, y, U * 1.25 * eo(u * 3), P.forte, .8 * (u < .15 ? u / .15 : 1 - ei((u - .15) / .85)), u * 1.6, .82); });
    return cena(D + suga, (cx, t0, u0) => {
      if (t0 < suga) { const u = t0 / suga; tinta(cx); for (const f of F) nuvem(cx, x + f.x * 1.3 * (1 - u), y + f.y * 1.3 * (1 - u), f.r * (.8 - .4 * u), P.fundo, .6 * u, f.g, f.v); soma(cx); luz(cx, x, y, U * .5 * (1 - u * .5), P.forte, .5 * u); return; }
      // o tranco: os primeiros 45 ms passam devagar, para o olho pegar o instante da batida
      const t = t0 - suga, u = lim((t < 45 ? t * .35 : t - 29) / D);
      tinta(cx);
      for (const f of F) { const q = lim((u - f.at) / (1 - f.at)); if (q <= 0) continue; const e = eo(q * 1.3); nuvem(cx, x + f.x * e, y + f.y * e - f.s * q, f.r * (.45 + .75 * e), P.po, (E === 'trevas' ? .8 : .5) * (q < .12 ? q / .12 : Math.pow(1 - q, 1.3)), f.g + q * f.g, f.v); }
      soma(cx);
      // miolo: bola clara que abre e se recolhe
      { const a = u < .06 ? u / .06 : Math.pow(lim(1 - (u - .06) / .5), 1.5); luz(cx, x, y, U * (.7 + .5 * eo(u * 5)), P.claro, .85 * a); luz(cx, x, y, U * .6 * (1 - u * .5), '#ffffff', .8 * a); }
      for (const l of L) { const q = lim((u - l.at) / l.d); if (q <= 0 || q >= 1) continue; const e = 1 - Math.pow(1 - q, 2.6), cor = q < .16 ? P.miolo : q < .42 ? P.claro : q < .74 ? P.forte : P.fundo; luz(cx, x + l.vx * e, y + l.vy * e - l.s * q * q, l.r * (.55 + .7 * e) * (1 - q * .35), cor, .62 * (q < .1 ? q / .1 : Math.pow(1 - q, .9))); }
      // onda no chão
      { const q = lim(u / .42); if (q < 1) anel(cx, x, y, U * (.3 + 1.5 * eo(q)), U * .11 * (1 - q) + 1, P.claro, 1 - q); }
      for (const b of brasas) { const q = lim((u - b.at) / (1 - b.at)); if (q <= 0 || q >= 1) continue; luz(cx, x + b.x + b.vx * q + Math.sin(b.f + q * 9) * w * .08, y - b.s * eo(q), b.r * 2.4 * (1 - q * .5), '#ffb347', 1 - q); }
      if (pc.length) { tinta(cx); for (const p of pc) { const q = u / p.d; if (q >= 1) continue; const e = leve ? eo(q) : q * (2 - q) * .8, bal = leve ? Math.sin(p.f + q * 8) * w * .16 * q : 0; solta(cx, tipo, p.v, x + p.vx * e + bal, y + p.vy * e + p.g * q * q, p.t, p.gi + p.vg * q, q > .7 ? 1 - (q - .7) / .3 : 1, leve ? Math.cos(p.f + q * 9) : 1); } }
    });
  }
  // labaredas altas em cima do alvo (golpe forte de fogo)
  function labaredas(x, y, w, nivel) {
    if (barrado) return Promise.resolve();
    const D = ms(nivel > 1 ? 1500 : 1100), n = 30 + nivel * 16;
    const L = lista(n, () => ({ x: ac(-.6, .6) * w * (1 + nivel * .2), at: ac(0, .5), s: w * ac(1.1, 2.3) * (1 + nivel * .15), r: w * ac(.2, .36), f: ac(0, 6) }));
    return cena(D, (cx, t, u) => { soma(cx); for (const l of L) { const q = (u - l.at) / .5; if (q <= 0 || q >= 1) continue; const cor = q < .2 ? '#ffe9a8' : q < .45 ? '#ffb23a' : q < .75 ? '#ff6a1c' : '#a32a08'; luz(cx, x + l.x * (1 - q * .5) + Math.sin(l.f + q * 6) * w * .09, y + w * .35 - l.s * q, l.r * (1 - q * .55), cor, .6 * (q < .15 ? q / .15 : 1 - (q - .15) / .85)); } });
  }

  /* ===== a carga: a carta se ergue e junta a energia do elemento em volta dela ===== */
  function carga(K, D) {
    const P = K.P, w = K.w, E = K.E, forte = K.nivel > 0, n = forte ? 34 : 20;
    const C = K.alto; // onde a carta fica erguida: [x, y, largura, altura]
    const G = lista(n, i => ({ a: ac(0, TAU), d: w * ac(1.2, 2.2) * (forte ? 1.25 : 1), at: ac(0, .55), dur: ac(.3, .45), r: w * ac(.09, .19), v: i & 3 }));
    const peq = PECAS[E], S = peq ? lista(forte ? 9 : 5, i => ({ a: i / (forte ? 9 : 5) * TAU, r: w * ac(.85, 1.15), t: w * ac(.13, .2), v: i % 4, f: ac(0, 6) })) : [];
    return cena(D + ms(90), (cx, t, u0) => {
      const u = lim(t / D), sai = t > D ? 1 - (t - D) / ms(90) : 1, chega = eo(t / ms(230));
      const X = mix(K.x, C[0], chega), Y = mix(K.y, C[1], chega), cw = mix(K.w, C[2], chega), ch = mix(K.h, C[3], chega);
      if (E === 'trevas') { tinta(cx); for (const g of G) { const q = (u - g.at) / g.dur; if (q <= 0 || q >= 1) continue; const d = g.d * (1 - eio(q)); nuvem(cx, X + Math.cos(g.a + q) * d, Y + Math.sin(g.a + q) * d * .9, g.r * 2.4, P.fundo, .75 * Math.sin(q * Math.PI) * sai, g.a, g.v); } }
      soma(cx);
      if (E === 'arcano' || E === 'divino' || E === 'trevas') selo(cx, X, Y, ch * (.62 + .3 * eo(u * 2)), P.forte, .55 * lim(u * 4) * sai, t / 700 * (E === 'trevas' ? -1 : 1));
      // a energia escorre para dentro da carta
      for (const g of G) { const q = (u - g.at) / g.dur; if (q <= 0 || q >= 1) continue; const d = g.d * (1 - eio(q)), a = g.a + q * (E === 'vento' ? 2.4 : 1.1); luz(cx, X + Math.cos(a) * d, Y + Math.sin(a) * d * .95, g.r * (1.3 - q * .5), q < .6 ? P.forte : P.claro, .8 * Math.sin(q * Math.PI) * sai); }
      // contorno da carta aceso, do elemento
      const a = (.25 + .75 * u) * lim(t / ms(120)) * sai; cx.beginPath(); cx.roundRect(X - cw / 2, Y - ch / 2, cw, ch, 5);
      for (const [l, al] of [[.42, .1], [.26, .16], [.13, .3], [.045, .8]]) { cx.lineWidth = w * l; cx.strokeStyle = rgba(l < .05 ? P.miolo : P.forte, al * a); cx.stroke(); }
      if (E === 'fogo') for (let i = 0; i < 16; i++) { const f = (t / ms(300) + i * .37) % 1, lado = i / 16 * 2 - 1; luz(cx, X + lado * cw * .55, Y + ch * .5 - f * ch * 1.25, w * .2 * (1 - f * .7), f < .35 ? '#ffd27a' : '#ff6a1c', .6 * a * (1 - f)); }
      if (E === 'vento') for (let i = 0; i < 3; i++) { const f = t / ms(420) * TAU + i * TAU / 3; meiaLua(cx, X, Y, ch * .72, f, f + 1.5, w * .12, P, .7 * a); }
      if (S.length) { tinta(cx); for (const s of S) { const an = s.a + t / ms(520), sob = E === 'terra' ? Math.sin(s.f + t / 160) * w * .06 : 0; solta(cx, peq, s.v, X + Math.cos(an) * s.r, Y + Math.sin(an) * s.r * .55 + ch * .28 + sob, s.t * lim(t / ms(200)), an * 1.6, .9 * sai, /petala|folha|pena/.test(peq) ? Math.cos(s.f + t / 130) : 1); } }
    });
  }

  /* ===== as técnicas =====
     K: { a, el, G, E, P, nivel, meu, x, y, w, h (a carta), ax, ay, aw, ah (o alvo), ux, uy, d, alto, move(kf, op), bate() }.
     Cada uma solta o golpe e chama K.bate() no instante da batida; VOO é o tempo até lá (para o som fechar junto). */
  const ponto = (K, u, curva = 0) => { const x = mix(K.alto[0], K.ax, u), y = mix(K.alto[1], K.ay, u), c = Math.sin(Math.PI * u) * curva; return [x - K.uy * c, y + K.ux * c]; };
  const coice = K => K.move([{ t: 'alto' }, { t: 'alto', x: -K.ux * K.w * .22, y: -K.uy * K.w * .22, offset: .25 }, { t: 'alto' }], { duration: ms(300), easing: 'ease-out' });
  const TEC = {
    /* investida: a carta mergulha no alvo com um rastro contínuo do elemento */
    corpo: { voo: 135, async solta(K) {
      const D = ms(135), P = K.P, A = [];
      K.som('investida');
      cena(D + ms(300), (cx, t) => {
        const u = ei(t / D * .98 + .02), p = ponto(K, t < D ? u : 1); if (t < D) A.push([p[0], p[1], t]);
        soma(cx); for (const q of A) { const v = lim((t - q[2]) / ms(290)); luz(cx, q[0], q[1], K.w * .85 * (1 - v * .6), v < .3 ? P.claro : P.forte, .3 * (1 - v)); }
        if (t < D) { luz(cx, p[0] + K.ux * K.w * .5, p[1] + K.uy * K.w * .5, K.w * .9, P.claro, .7); }
      });
      await K.move([{ t: 'alto' }, { t: 'alvo' }], { duration: D, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
      K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); if (K.E === 'fogo' && K.nivel) labaredas(K.ax, K.ay, K.aw, K.nivel);
    } },
    /* lâmina: a espada passa por cima do alvo num arco só */
    lamina: { voo: 190, arte: 'espada', async solta(K) {
      const im = arte('espada'), D = ms(300), lado = K.meu ? 1 : -1, L = K.aw * 3.1, bs = Math.atan2(K.uy, K.ux), px = K.ax - K.ux * L * .62 + K.uy * lado * K.aw * .5, py = K.ay - K.uy * L * .62 - K.ux * lado * K.aw * .5, ang = u => bs + lado * (-1.75 + 2.75 * eio(u));
      K.som('investida');
      K.move([{ t: 'alto' }, { t: 'alto', x: (K.ax - K.alto[0]) * .28, y: (K.ay - K.alto[1]) * .28, offset: .6 }, { t: 'alto', x: (K.ax - K.alto[0]) * .28, y: (K.ay - K.alto[1]) * .28 }], { duration: D, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
      cena(D + ms(260), (cx, t) => {
        const u = lim(t / D), a = t > D ? 1 - (t - D) / ms(260) : 1;
        soma(cx); meiaLua(cx, px, py, L * .86, ang(Math.max(0, u - .55)), ang(u), K.aw * .95, K.P, .95 * a * lim(u * 3));
        for (let g = 4; g >= 0; g--) { const v = u - g * .045; if (v < 0) continue; const an = ang(v), x = px + Math.cos(an) * L * .46, y = py + Math.sin(an) * L * .46; objeto(cx, im, x, y, L, an, (g ? .16 : 1) * a * lim(u * 6), lado < 0); }
      });
      await espera(ms(190)); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { k: .85 });
      cena(ms(420), (cx, t, u) => { soma(cx); marca(cx, K.ax - lado * K.aw * 1.05, K.ay - K.ah * .62, K.ax + lado * K.aw * 1.05, K.ay + K.ah * .62, K.aw * .12, K.aw * .2 * (1 - u * .6), K.P, u < .35 ? 1 : 1 - (u - .35) / .65, eo(u * 6)); });
      await espera(ms(110));
    } },
    /* martelo: desce de cima, perto da câmera, e esmaga (o chão racha) */
    martelo: { voo: 270, arte: 'martelo', async solta(K) {
      const im = arte(K.G.o) || arte('martelo'), D = ms(270), L = K.aw * 3.2, bs = Math.atan2(K.uy, K.ux), lado = K.meu ? 1 : -1, A = [];
      K.move([{ t: 'alto' }, { t: 'alto', x: -K.ux * K.w * .2, y: -K.uy * K.w * .2, offset: .5 }, { t: 'alto', x: K.ux * K.w * .5, y: K.uy * K.w * .5 }], { duration: D, easing: 'ease-in', fill: 'forwards' });
      const pos = u => { const e = ei(u), g = bs + lado * (-1.5 * (1 - e)), k = mix(1.75, 1, e), l = L * k; return { g, l, x: K.ax - Math.cos(g) * l * .36, y: K.ay - Math.sin(g) * l * .36 - K.aw * 1.1 * (1 - e) }; };
      cena(D + ms(420), (cx, t) => {
        const u = lim(t / D), s = (t - D) / ms(420), a = s > .35 ? 1 - (s - .35) / .65 : 1;
        tinta(cx); cx.save(); cx.globalAlpha = .45 * ei(u) * a; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(K.ax, K.ay + K.aw * .1, K.aw * (1.3 - .5 * u), K.aw * (1.1 - .45 * u), 0, 0, TAU); cx.fill(); cx.restore();
        if (t < D) A.push(pos(u)); soma(cx); if (t < D + ms(120)) A.slice(-6).forEach((p, i, L2) => { const m = [p.x + Math.cos(p.g) * p.l * .36, p.y + Math.sin(p.g) * p.l * .36]; luz(cx, m[0], m[1], K.aw * .7, K.P.forte, .1 + .5 * (i / L2.length)); });
        const p = pos(u); objeto(cx, im, p.x, p.y, p.l, p.g, lim(u * 5) * a, lado < 0);
      });
      await espera(D); K.bate(1.4); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); if (K.E === 'fogo') labaredas(K.ax, K.ay, K.aw, K.nivel);
      if (K.E !== 'terra') explosao(K.ax, K.ay, K.aw, 'terra', K.nivel, { k: .8, n: .3 });
      K.racha();
      await espera(ms(130));
    } },
    /* flechas: uma rajada em arco; as que acertam ficam fincadas um instante */
    flechas: { voo: 330, arte: 'flecha', async solta(K) {
      const im = arte('flecha'), n = [6, 9, 14][K.nivel], V = ms(300), passo = ms(34);
      const F = lista(n, i => ({ at: i * passo, c: ac(-1, 1) * K.aw * 1.5, x: K.ax + ac(-.42, .42) * K.aw, y: K.ay + ac(-.45, .45) * K.ah, sx: ac(-.5, .5) * K.w, bate: 0 }));
      coice(K); K.som('investida');
      const total = (n - 1) * passo + V;
      const pos = (f, u) => { const x1 = K.alto[0] + f.sx, y1 = K.alto[1], c = Math.sin(Math.PI * u) * f.c; return [mix(x1, f.x, u) - K.uy * c, mix(y1, f.y, u) + K.ux * c - Math.sin(Math.PI * u) * K.aw * .5]; };
      cena(total + ms(520), (cx, t) => {
        const some = t > total + ms(200) ? 1 - (t - total - ms(200)) / ms(320) : 1;
        for (const f of F) {
          const u = (t - f.at) / V; if (u <= 0) continue; const v = lim(u), p = pos(f, v), q = pos(f, Math.max(0, v - .03)), g = Math.atan2(p[1] - q[1], p[0] - q[0]), L = K.aw * mix(1.95, 1.6, v);
          if (u < 1) { soma(cx); for (let i = 1; i < 6; i++) { const r = pos(f, Math.max(0, v - i * .035)); luz(cx, r[0], r[1], K.aw * .16 * (1 - i / 7), K.P.claro, .35 * (1 - i / 6)); } }
          else if (!f.bate) { f.bate = t; explosao(f.x, f.y, K.aw * .42, K.E, 0, { n: .35, np: .3 }); }
          objeto(cx, im, p[0] - Math.cos(g) * L * .42, p[1] - Math.sin(g) * L * .42, L, g + (f.bate ? Math.sin((t - f.bate) / 14) * .05 * Math.max(0, 1 - (t - f.bate) / 160) : 0), u < 1 ? 1 : some);
        }
      });
      await espera(V + (n - 1) * passo * .55); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel);
      await espera(ms(120));
    } },
    /* orbe: o selo abre na frente da carta, a esfera cresce nele e voa com cauda (três, no golpe grande) */
    orbe: { voo: 290, antes(K, D) {
      const im = arte(K.G.o), f = K.w * (im ? 1.2 : .95), x = K.alto[0] + K.ux * f, y = K.alto[1] + K.uy * f; K.boca = [x, y];
      if (im) cena(D + ms(480), (cx, t) => { const u = lim((t - D * .12) / (D * .45)), s = t > D + ms(300) ? 1 - (t - D - ms(300)) / ms(180) : 1; objeto(cx, im, x, y + Math.sin(t / 190) * K.w * .04, K.w * 1.7 * (.45 + .55 * eo(u)), Math.sin(t / 300) * .04, u * s); });
      cena(D + ms(200), (cx, t) => { const u = lim(t / D), s = t > D ? 1 - (t - D) / ms(200) : 1; if (u < .3) return; const q = eo((u - .3) / .5); soma(cx); selo(cx, x, y, K.w * 1.05 * q, K.P.forte, .95 * s, t / 420); if (t < D) { luz(cx, x, y, K.w * .55 * q, K.P.forte, .9); luz(cx, x, y, K.w * .3 * q, '#ffffff', .95); } });
    }, async solta(K) {
      const n = K.G.n3 ? 3 : 1, V = ms(290), passo = ms(80), [bx, by] = K.boca || K.alto;
      coice(K); K.som('voo');
      for (let i = 0; i < n; i++) {
        const c = n === 1 ? K.aw * .5 * (K.meu ? 1 : -1) : (i - 1) * K.aw * 1.9, ult = i === n - 1;
        const pos = u => { const s = Math.sin(Math.PI * u) * c; return [mix(bx, K.ax, u) - K.uy * s, mix(by, K.ay, u) + K.ux * s]; };
        espera(i * passo).then(() => cena(V, (cx, t, u) => {
          const v = eio(u) * .55 + ei(u) * .45; soma(cx);
          for (let j = 14; j > 0; j--) { const p = pos(Math.max(0, v - j * .028)); luz(cx, p[0], p[1], K.aw * .42 * (1 - j / 16), j < 5 ? K.P.claro : K.P.forte, .5 * (1 - j / 15)); }
          const p = pos(v); luz(cx, p[0], p[1], K.aw * .85, K.P.forte, .7); luz(cx, p[0], p[1], K.aw * .42, '#ffffff', 1); selo(cx, p[0], p[1], K.aw * .5, K.P.claro, .6, t / 90, .6);
        }).then(() => { if (!ult) explosao(K.ax + (i ? .3 : -.3) * K.aw, K.ay, K.aw * .7, K.E, 0); }));
      }
      await espera(V + (n - 1) * passo); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { selo: 1 });
      await espera(ms(110));
    } },
    /* coluna: um círculo de luz se abre embaixo do alvo e a luz desce, larga e macia */
    coluna: { voo: 260, antes(K, D) { cena(D + ms(620), (cx, t) => { const q = lim((t - D * .45) / (D * .5)); if (q <= 0) return; const s = t > D + ms(300) ? 1 - (t - D - ms(300)) / ms(320) : 1; soma(cx); selo(cx, K.ax, K.ay, K.aw * 1.55 * eo(q), K.P.forte, .8 * q * s, t / 800, .82); }); },
      async solta(K) {
        const D = ms(760), P = K.P, larg = K.aw * (1.15 + K.nivel * .35), topo = -30, pt = PECAS[K.E], S = lista(16 + K.nivel * 8, i => ({ a: ac(0, TAU), at: ac(0, .5), s: ac(.7, 1.3), t: K.aw * ac(.13, .22), v: i % 4 }));
        coice(K); K.som('voo');
        cena(D, (cx, t, u) => {
          const desce = eo(t / ms(260)), l = larg * (u < .5 ? 1 : 1 - ei((u - .5) / .5)), a = u < .45 ? 1 : 1 - (u - .45) / .55, fim = mix(topo, K.ay + K.aw * .3, desce);
          soma(cx); const g = cx.createLinearGradient(K.ax - l, 0, K.ax + l, 0); g.addColorStop(0, rgba(P.forte, 0)); g.addColorStop(.25, rgba(P.forte, .3 * a)); g.addColorStop(.5, rgba(P.miolo, .75 * a)); g.addColorStop(.75, rgba(P.forte, .3 * a)); g.addColorStop(1, rgba(P.forte, 0)); cx.fillStyle = g; cx.fillRect(K.ax - l, topo, l * 2, fim - topo);
          luz(cx, K.ax, fim, l * 1.5, P.claro, .8 * a);
          if (pt) { tinta(cx); for (const s of S) { const q = (u - s.at) / .5; if (q <= 0 || q >= 1) continue; const an = s.a + q * 5; solta(cx, pt, s.v, K.ax + Math.cos(an) * larg * .85, K.ay + K.aw * .5 - q * K.aw * 3 * s.s + Math.sin(an) * larg * .3, s.t, an, Math.sin(q * Math.PI), Math.cos(an * 2)); } }
        });
        await espera(ms(260)); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); await espera(ms(150));
      } },
    /* coroa partida: gira em cima do alvo e desaba em cacos de prata */
    coroa: { voo: 430, arte: 'coroa', antes(K, D) { K.cy = K.ay - K.aw * 1.75; const im = arte('coroa'); cena(D + ms(150), (cx, t) => { const u = lim((t - D * .3) / (D * .6)); if (u <= 0) return; tinta(cx); for (let i = 0; i < 6; i++) { const an = t / 300 + i; nuvem(cx, K.ax + Math.cos(an) * K.aw * .8, K.cy + Math.sin(an) * K.aw * .4, K.aw * .7, K.P.fundo, .5 * u, an, i); } soma(cx); luz(cx, K.ax, K.cy, K.aw * 1.6 * eo(u), K.P.forte, .7 * u); objeto(cx, im, K.ax, K.cy + Math.sin(t / 170) * K.aw * .05, K.aw * 1.7 * (.5 + .5 * eo(u)), Math.sin(t / 260) * .08, u); }); },
      async solta(K) {
        const im = arte('coroa'), Q = ms(150), V = ms(250), n = 9 + K.nivel * 4, y0 = K.cy;
        const C = lista(n, i => ({ x: ac(-.8, .8) * K.aw, at: ac(0, ms(150)), g: ac(0, TAU), t: K.aw * ac(.3, .5), v: i % 4, dx: ac(-.3, .3) * K.aw }));
        coice(K);
        cena(Q + V + ms(190), (cx, t) => {
          if (t < Q) { const u = t / Q; soma(cx); luz(cx, K.ax, y0, K.aw * 1.6, K.P.forte, .8); objeto(cx, im, K.ax + Math.sin(t / 9) * K.aw * .04, y0, K.aw * 1.7 * (1 + u * .12), Math.sin(t / 12) * .05, 1); return; }
          soma(cx); luz(cx, K.ax, y0, K.aw * 1.3 * (1 - lim((t - Q) / V)), K.P.claro, .8 * (1 - lim((t - Q) / V)));
          for (const c of C) { const u = (t - Q - c.at) / (V * .8); if (u <= 0 || u >= 1) continue; const e = ei(u) * .7 + u * .3, x = K.ax + mix(c.x, c.dx, e), y = mix(y0, K.ay + c.dx * .3, e); soma(cx); for (let j = 1; j < 5; j++) luz(cx, x, y - j * K.aw * .2 * u, K.aw * .2 * (1 - j / 6), K.P.forte, .4); tinta(cx); solta(cx, 'prata', c.v, x, y, c.t, Math.PI / 2 + (c.g - 3) * .2 * (1 - e), 1); }
        });
        await espera(Q + V + ms(30)); K.bate(1.2); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); explosao(K.ax, K.ay, K.aw * .9, 'trevas', 0, { peca: 'prata', n: .2, semSuga: 1 }); await espera(ms(120));
      } },
    /* grimório: abre na frente da carta e as correntes saem dele, prendem e apertam o alvo */
    grimorio: { voo: 420, arte: 'grimorio', antes(K, D) { const f = K.w * 1.25, x = K.alto[0] + K.ux * f, y = K.alto[1] + K.uy * f, im = arte('grimorio'); K.boca = [x, y]; cena(D + ms(560), (cx, t) => { const u = lim((t - D * .2) / (D * .5)), s = t > D + ms(380) ? 1 - (t - D - ms(380)) / ms(180) : 1; if (u <= 0) return; soma(cx); selo(cx, x, y, K.w * 1.7 * eo(u), K.P.forte, .8 * u * s, -t / 520); luz(cx, x, y, K.w * 1.2, K.P.forte, .6 * u * s); objeto(cx, im, x, y + Math.sin(t / 190) * K.w * .05, K.w * 1.75 * (.4 + .6 * eo(u)), Math.sin(t / 300) * .05, u * s); }); },
      async solta(K) {
        const V = ms(230), AP = ms(190), [bx, by] = K.boca, w = K.aw, n = 4;
        const alvos = lista(n, i => { const a = Math.PI / 4 + i * Math.PI / 2; return [K.ax + Math.cos(a) * w * .62, K.ay + Math.sin(a) * w * .8, ac(-1, 1) * w * .9]; });
        const elo = (cx, x, y, g, par, a) => solta(cx, 'elo', 0, x, y, w * .42, g, a, par ? 1 : .45);
        coice(K); K.som('carga');
        cena(V + AP + ms(40), (cx, t) => {
          const u = eo(t / V), ap = lim((t - V) / AP); tinta(cx);
          alvos.forEach(([x, y, c]) => { const d = Math.hypot(x - bx, y - by), m = Math.ceil(d / (w * .27)); for (let i = 0; i <= m; i++) { const v = i / m; if (v > u) break; const s = Math.sin(Math.PI * v) * c * (1 - ap * .9), dx = x - bx, dy = y - by; elo(cx, bx + dx * v - dy / d * s, by + dy * v + dx / d * s, Math.atan2(dy, dx) + Math.cos(Math.PI * v) * c / d * 2, i % 2, 1); } });
          if (t > V * .8) { const e = lim((t - V * .8) / (AP * .7)); for (const [k, r] of [[-.28, 1.02], [.3, .96]]) { const m = 17; for (let i = 0; i < m * e; i++) { const a = i / m * TAU + t / 500; elo(cx, K.ax + Math.cos(a) * w * r * (1.12 - .22 * ap), K.ay + k * w + Math.sin(a) * w * .34, a + Math.PI / 2, i % 2, 1); } } }
          soma(cx); luz(cx, K.ax, K.ay, w * (1 + ap * .5), K.P.forte, .55 * ap);
        });
        await espera(V + AP); K.bate(1.2); explosao(K.ax, K.ay, w, K.E, K.nivel); explosao(K.ax, K.ay, w, 'trevas', 0, { peca: 'elo', n: .2, semSuga: 1 }); await espera(ms(120));
      } },
    /* lhama: atravessa o campo galopando por cima do alvo e levanta poeira (três, na carga grande) */
    lhama: { voo: 340, arte: 'lhama', async solta(K) {
      const im = arte(K.G.o) || arte('lhama'), n = K.G.n3 ? 3 : 1, D = ms(720), s = K.meu ? 1 : -1, w = K.aw, P = lista(26 * n, i => ({ u: i / (26 * n), l: i % n, x: ac(-.3, .3) * w, y: ac(-.1, .1) * w, r: w * ac(.35, .7), v: i & 3 }));
      const LH = lista(n, i => ({ dy: (i - (n - 1) / 2) * w * .75, at: [0, .1, .05][i] || 0, t: w * (2.7 - Math.abs(i - (n - 1) / 2) * .35) }));
      coice(K); K.som('investida');
      const X = u => K.ax + s * w * mix(-4.6, 5.2, u);
      cena(D + ms(420), (cx, t) => {
        tinta(cx);
        for (const p of P) { const L = LH[p.l], tn = (p.u + L.at) * D, q = (t - tn) / ms(420); if (q <= 0 || q >= 1) continue; nuvem(cx, X(p.u) + p.x - s * w * .5, K.ay + L.dy + w * .85 + p.y - q * w * .5, p.r * (.5 + q), '#b59b78', .6 * (1 - q), p.v, p.v); }
        LH.forEach(L => { const u = t / D - L.at; if (u <= 0 || u >= 1) return; const g = Math.sin(t / 42 + L.dy), y = K.ay + L.dy - Math.abs(g) * w * .3, a = Math.min(1, u * 9, (1 - u) * 9); cx.save(); cx.translate(X(u), y); if (s < 0) cx.scale(-1, 1); objeto(cx, im, 0, 0, L.t, g * .07, a); cx.restore(); });
      });
      await espera(ms(340)); K.bate(n > 1 ? 1.4 : 1.1); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(150));
    } },
    /* gata: um salto na diagonal e as unhas marcam o alvo */
    gata: { voo: 210, arte: 'gata', async solta(K) {
      const im = arte(K.G.o) || arte('gata'), D = ms(430), w = K.aw, s = K.meu ? 1 : -1;
      coice(K); K.som('voo');
      const pos = u => [K.ax + s * w * mix(-3.1, 3.3, u), K.ay + w * mix(1.5, -1.3, u) - Math.sin(Math.PI * u) * w * .9];
      cena(D, (cx, t, u) => { const p = pos(u), a = Math.min(1, u * 8, (1 - u) * 5), g = mix(-.55, .12, u); soma(cx); for (let j = 5; j > 0; j--) { const q = pos(Math.max(0, u - j * .035)); luz(cx, q[0], q[1], w * .8 * (1 - j / 8), K.P.forte, .16 * a); } cx.save(); cx.translate(p[0], p[1]); if (s < 0) cx.scale(-1, 1); objeto(cx, im, 0, 0, w * 2.5, g, a); cx.restore(); });
      await espera(ms(210)); K.bate(); explosao(K.ax, K.ay, w, K.E, K.nivel, { k: .85 });
      const G = lista(K.nivel ? 5 : 3, i => (i - (K.nivel ? 2 : 1)) * w * .34);
      cena(ms(620), (cx, t) => { G.forEach((d, i) => { const q = lim((t - i * ms(28)) / ms(110)), u = lim((t - ms(200)) / ms(420)), a = 1 - u; soma(cx); marca(cx, K.ax + d - s * w * .62, K.ay - K.ah * .62, K.ax + d + s * w * .5, K.ay + K.ah * .62, w * .16 * s, w * .15 * (1 - u * .5), K.P, a, q); }); });
      await espera(ms(130));
    } },
    /* vassoura: varre o alvo de lado, com a poeira junto */
    vassoura: { voo: 210, arte: 'vassoura', async solta(K) {
      const im = arte('vassoura'), D = ms(420), w = K.aw, s = K.meu ? 1 : -1, L = w * 3.6, px = K.ax, py = K.ay - w * 2.5, ang = u => Math.PI / 2 + s * mix(1.25, -1.15, eio(u)), pp = lista(34, i => ({ u: i / 34, r: w * ac(.35, .8), v: i & 3, d: ac(.6, 1.05), s: ac(.2, .8) }));
      coice(K); K.som('investida');
      cena(D + ms(480), (cx, t) => {
        tinta(cx); for (const p of pp) { const q = (t - p.u * D) / ms(500); if (q <= 0 || q >= 1) continue; const an = ang(p.u); nuvem(cx, px + Math.cos(an) * L * .82 * p.d + s * q * w * .9, py + Math.sin(an) * L * .82 * p.d - q * w * p.s, p.r * (.5 + .8 * q), '#b8a182', .65 * (1 - q), p.v, p.v); }
        const u = t / D; if (u < 1) for (let g = 3; g >= 0; g--) { const v = u - g * .04; if (v < 0) continue; const an = ang(v); objeto(cx, im, px + Math.cos(an) * L * .5, py + Math.sin(an) * L * .5, L, an, (g ? .18 : 1) * Math.min(1, u * 8, (1 - u) * 6), s < 0); }
      });
      await espera(ms(210)); K.varre = s; K.bate(); explosao(K.ax, K.ay, w, K.E, K.nivel, { n: .6 }); await espera(ms(140));
    } },
    /* música: o alaúde toca e as ondas de som carregam as notas até o alvo */
    musica: { voo: 330, antes(K, D) { const im = arte(K.G.o || 'alaude'); if (im) cena(D + ms(560), (cx, t) => { const u = lim(t / ms(200)), s = t > D + ms(380) ? 1 - (t - D - ms(380)) / ms(180) : 1; objeto(cx, im, K.alto[0] + K.w * 1.15, K.alto[1] + K.h * .1, K.w * 1.5, -.35 + Math.sin(t / 55) * .06, u * s); }); },
      async solta(K) {
        const V = ms(330), n = 4 + K.nivel, w = K.aw, NT = lista(9 + K.nivel * 5, i => ({ at: ac(0, ms(260)), c: ac(-1.2, 1.2) * w, t: w * ac(.34, .52), v: i % 6, f: ac(0, 6) })), bs = Math.atan2(K.uy, K.ux);
        coice(K);
        cena(V + ms(520), (cx, t) => {
          soma(cx); for (let i = 0; i < n; i++) { const u = (t - i * ms(85)) / V; if (u <= 0 || u >= 1.25) continue; const p = ponto(K, Math.min(1.1, u)), a = Math.sin(Math.PI * lim(u / 1.25)), r = w * (.7 + u * 1.1); meiaLua(cx, p[0] - K.ux * r, p[1] - K.uy * r, r, bs - .85, bs + .85, w * .2, K.P, .85 * a); }
          tinta(cx); for (const k of NT) { const u = (t - k.at) / (V * 1.15); if (u <= 0 || u >= 1) continue; const p = ponto(K, u, k.c); solta(cx, K.G.p || 'nota', k.v, p[0], p[1] + Math.sin(k.f + u * 9) * w * .12, k.t, Math.sin(k.f + u * 7) * .35, Math.min(1, u * 6, (1 - u) * 5)); }
        });
        await espera(V); K.bate(); explosao(K.ax, K.ay, w, K.E, K.nivel, { peca: K.G.p || 'nota', np: .7 }); if (K.E === 'fogo' && K.nivel) labaredas(K.ax, K.ay, w, K.nivel); await espera(ms(130));
      } },
    /* perguntas (ou fofoca): os balões voam e estouram um atrás do outro */
    perguntas: { voo: 380, async solta(K) {
      const V = ms(300), passo = ms(55), n = 5 + K.nivel * 2, w = K.aw, mal = K.E === 'trevas', sinais = mal ? ['...', '!?', '...', '?!', '!!'] : ['?', '?', '?!', '?', '??'], B = lista(n, i => ({ at: i * passo, c: (i % 2 ? 1 : -1) * w * ac(.4, 1.6), x: K.ax + ac(-.4, .4) * w, y: K.ay + ac(-.4, .4) * w, s: sinais[i % 5], t: w * ac(.62, .85), ok: 0 }));
      coice(K); K.som('voo');
      cena(V + n * passo, (cx, t) => { for (const b of B) { const u = (t - b.at) / V; if (u <= 0) continue; if (u >= 1) { if (!b.ok) { b.ok = 1; explosao(b.x, b.y, w * .4, K.E, 0, { n: .3, np: .25 }); } continue; } const p = ponto(K, eio(u), b.c), x = p[0] + (b.x - K.ax) * u, y = p[1] + (b.y - K.ay) * u, k = b.t * (.5 + .5 * eo(u * 3)); tinta(cx); cx.save(); cx.translate(x, y); cx.rotate(Math.sin(u * 6 + b.c) * .12); cx.fillStyle = mal ? '#2a1240' : '#fffaf0'; cx.strokeStyle = mal ? '#c78dff' : '#33261a'; cx.lineWidth = Math.max(1.5, k * .06); cx.beginPath(); cx.ellipse(0, 0, k * .6, k * .46, 0, .75, TAU + .35); cx.lineTo(k * .1, k * .72); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = mal ? '#f0dcff' : '#7a2a16'; cx.font = `900 ${k * .6}px Georgia,serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(b.s, 0, k * .02); cx.restore(); } });
      await espera(V + (n - 1) * passo * .4); K.bate(); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(120));
    } },
    /* boletos: rodeiam o alvo, apertam a roda e o carimbo cai em cima */
    boletos: { voo: 420, arte: 'boleto', async solta(K) {
      const im = arte('boleto'), V = ms(300), C = ms(120), n = 9 + K.nivel * 3, w = K.aw, B = lista(n, i => ({ a: i / n * TAU, f: ac(0, 6), t: w * ac(.5, .7) }));
      coice(K); K.som('voo');
      cena(V + C + ms(40), (cx, t) => { const u = lim(t / V), chega = eo(u * 1.6); for (const b of B) { const an = b.a + t / ms(150), r = w * mix(2.4, 1.05, eio(u)), x0 = K.ax + Math.cos(an) * r, y0 = K.ay + Math.sin(an) * r * .62, x = mix(K.alto[0], x0, chega), y = mix(K.alto[1], y0, chega); tinta(cx); if (im) { cx.save(); cx.translate(x, y); cx.rotate(Math.sin(b.f + t / 90) * .5); cx.scale(Math.max(.15, Math.abs(Math.cos(b.f + t / 130))), 1); objeto(cx, im, 0, 0, b.t, 0, lim(u * 6)); cx.restore(); } else solta(cx, 'papel', 0, x, y, b.t, Math.sin(b.f + t / 90) * .5, lim(u * 6), Math.cos(b.f + t / 130)); } });
      await espera(V);
      cena(C + ms(520), (cx, t) => { const u = lim(t / C), a = t > C + ms(240) ? 1 - (t - C - ms(240)) / ms(280) : lim(u * 3), k = w * mix(1.7, .62, ei(u)); tinta(cx); cx.save(); cx.globalAlpha = a; cx.translate(K.ax, K.ay); cx.rotate(-.2); const g = cx.createRadialGradient(-k * .3, -k * .3, 0, 0, 0, k); g.addColorStop(0, '#e4574a'); g.addColorStop(.7, '#a81f18'); g.addColorStop(1, '#6d0f0c'); cx.fillStyle = g; cx.beginPath(); for (let i = 0; i <= 24; i++) { const an = i / 24 * TAU, r = k * (1 + .06 * Math.sin(i * 2.7)); cx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } cx.fill(); cx.lineWidth = k * .06; cx.strokeStyle = 'rgba(60,6,4,.8)'; cx.stroke(); cx.strokeStyle = 'rgba(255,214,190,.85)'; cx.lineWidth = k * .08; cx.beginPath(); cx.arc(0, 0, k * .68, 0, TAU); cx.stroke(); cx.fillStyle = 'rgba(255,226,206,.95)'; cx.font = `900 ${k * .85}px Georgia,serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('$', 0, k * .04); cx.restore(); });
      await espera(C); K.bate(1.1); explosao(K.ax, K.ay, w, K.E, K.nivel, { peca: 'papel' }); explosao(K.ax, K.ay, w * .8, 'terra', 0, { peca: 'moeda', n: .2 }); await espera(ms(130));
    } },
    /* feixe: a energia vira uma esfera na frente da carta e sai num raio largo */
    feixe: { voo: 130, antes(K, D) { const f = K.w * 1.05, x = K.alto[0] + K.ux * f, y = K.alto[1] + K.uy * f, G = lista(30, () => ({ a: ac(0, TAU), d: K.w * ac(1, 2.6), at: ac(.1, .7), r: K.w * ac(.08, .17) })); K.boca = [x, y]; cena(D, (cx, t, u) => { soma(cx); selo(cx, x, y, K.w * 1.45 * eo(u * 1.4), K.P.forte, .85 * lim(u * 3), t / 380); for (const g of G) { const q = (u - g.at) / .28; if (q <= 0 || q >= 1) continue; const d = g.d * (1 - eio(q)); luz(cx, x + Math.cos(g.a + q * 1.4) * d, y + Math.sin(g.a + q * 1.4) * d, g.r, K.P.claro, Math.sin(q * Math.PI)); } luz(cx, x, y, K.w * .95 * eo(u), K.P.forte, .85 * u); luz(cx, x, y, K.w * .45 * eo(u), '#ffffff', u); }); },
      async solta(K) {
        const D = ms(K.nivel > 1 ? 900 : 640), [bx, by] = K.boca, larg = K.aw * (.42 + K.nivel * .14), d = Math.hypot(K.ax - bx, K.ay - by), ang = Math.atan2(K.uy, K.ux);
        coice(K);
        cena(D, (cx, t, u) => {
          const e = lim(t / ms(120)), l = larg * (u < .14 ? eo(u / .14) : u > .66 ? 1 - ei((u - .66) / .34) : 1 + .05 * Math.sin(t / 40)), a = u > .8 ? 1 - (u - .8) / .2 : 1;
          soma(cx); selo(cx, bx, by, K.w * 1.45 * (1 + u * .15), K.P.forte, .85 * a, t / 200 + 3);
          raio(cx, bx, by, mix(bx, K.ax, eo(e)), mix(by, K.ay, eo(e)), l, K.P, a, t / 520);
          for (let i = 0; i < 3; i++) { const v = (t / ms(300) + i / 3) % 1; if (t < ms(120)) break; cx.save(); cx.translate(bx + (K.ax - bx) * v, by + (K.ay - by) * v); cx.rotate(ang + Math.PI / 2); anel(cx, 0, 0, l * (1.25 + .5 * v), l * .13, K.P.claro, .7 * a * Math.sin(v * Math.PI), .3); cx.restore(); }
        });
        await espera(ms(130)); K.bate(1.3); explosao(K.ax, K.ay, K.aw, K.E, K.nivel);
        await espera(D * .3); explosao(K.ax, K.ay, K.aw * .9, K.E, Math.max(0, K.nivel - 1), { np: .5, semSuga: 1 }); await espera(D * .22);
      } },
    /* bafo de dragão: um jato de fogo que abre até o alvo */
    bafo: { voo: 200, async solta(K) {
      const D = ms(780), w = K.aw, N = 170, L = lista(N, i => ({ at: i / N * .6, a: ac(-1, 1), d: ac(.85, 1.22), r: w * ac(.32, .68), f: ac(0, 6) }));
      coice(K); K.som('investida');
      const bx = K.alto[0] + K.ux * K.w * .7, by = K.alto[1] + K.uy * K.w * .7;
      cena(D * .8, (cx, t, u) => { const a = u < .12 ? u / .12 : u > .7 ? 1 - (u - .7) / .3 : 1; soma(cx); luz(cx, bx, by, K.w * 1.05, '#ff6a1c', .7 * a); luz(cx, bx, by, K.w * .55, '#ffe9a8', .85 * a); });
      cena(D + ms(200), (cx, t) => { const u = t / D; soma(cx); for (const l of L) { const q = (u - l.at) / .38; if (q <= 0 || q >= 1) continue; const e = 1 - Math.pow(1 - q, 1.6), p = ponto(K, e * l.d), ab = l.a * w * (.12 + 1.35 * e), cor = q < .22 ? '#fff0bd' : q < .5 ? '#ffb23a' : q < .8 ? '#ff6a1c' : '#a32a08'; luz(cx, p[0] - K.uy * ab, p[1] + K.ux * ab - q * q * w * .5, l.r * (.4 + 1.2 * e), cor, .62 * Math.min(1, q * 8) * (1 - q)); } });
      await espera(ms(200)); K.bate(1.2); explosao(K.ax, K.ay, w, 'fogo', K.nivel); labaredas(K.ax, K.ay, w, Math.max(1, K.nivel)); await espera(ms(260)); explosao(K.ax, K.ay, w * .8, 'terra', 0, { peca: 'moeda', n: .2 }); await espera(ms(80));
    } },
    /* travesseiro: um arremesso só, e a pluma leva um tempo para baixar */
    travesseiro: { voo: 340, arte: 'travesseiro', async solta(K) { await arremesso(K, 'travesseiro', 1.5, 1.1, 0); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { peca: 'pena', np: 1.8, n: .7 }); await espera(ms(130)); } },
    caneca: { voo: 340, arte: 'caneca', async solta(K) { await arremesso(K, 'caneca', 1.25, 2.2, .35); K.bate(); explosao(K.ax, K.ay, K.aw, K.E, K.nivel, { peca: 'gota', np: 1.8, n: .6 }); espuma(K.ax, K.ay, K.aw); await espera(ms(130)); } },
    /* cuspe da lhama: certeiro */
    cuspe: { voo: 330, async solta(K) {
      const V = ms(300), w = K.aw, im = arte('lhama'), s = K.meu ? 1 : -1; coice(K); K.som('voo');
      if (im) cena(V + ms(160), (cx, t, u) => { const a = Math.min(1, u * 7, (1 - u) * 5); cx.save(); cx.translate(K.alto[0] - s * w * 1.7, K.alto[1]); if (s < 0) cx.scale(-1, 1); objeto(cx, im, 0, 0, w * 2.1, mix(.1, -.25, eo(u * 3)), a); cx.restore(); });
      await cena(V, (cx, t, u) => { const v = eio(u); tinta(cx); for (let j = 7; j >= 0; j--) { const p = ponto(K, Math.max(0, v - j * .04), w * .9 * s); solta(cx, 'baba', 0, p[0], p[1] - Math.sin(Math.PI * v) * w * .4, w * (.72 - j * .075), Math.atan2(K.uy, K.ux), j ? .55 : 1); } });
      K.bate(); explosao(K.ax, K.ay, w, 'vento', K.nivel, { peca: 'baba', np: 1.6, n: .5 }); await espera(ms(130));
    } },
    /* escudo: a carta vai atrás do escudo e empurra o alvo */
    escudo: { voo: 160, arte: 'escudo', antes(K, D) { const im = arte(K.G.o) || arte('escudo'); cena(D, (cx, t, u) => { objeto(cx, im, K.alto[0] + K.ux * K.w * .7, K.alto[1] + K.uy * K.w * .7, K.w * 1.35 * (.5 + .5 * eo(u * 1.8)), (1 - eo(u * 1.8)) * 1.6, lim(u * 4)); }); },
      async solta(K) {
        const im = arte(K.G.o) || arte('escudo'), D = ms(160), P = K.P; K.som('investida');
        cena(D + ms(280), (cx, t) => { const u = ei(t / D), p = ponto(K, lim(u) * .93), a = t > D ? 1 - (t - D) / ms(280) : 1; soma(cx); luz(cx, p[0], p[1], K.w * 1.3, P.claro, .5 * a); objeto(cx, im, p[0] + K.ux * K.w * .55 * (1 - lim(u)), p[1] + K.uy * K.w * .55 * (1 - lim(u)), K.w * (1.35 + .35 * lim(u)), 0, a); });
        await K.move([{ t: 'alto' }, { t: 'alvo', x: -K.ux * K.w * .35, y: -K.uy * K.w * .35 }], { duration: D, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
        K.bate(1.1); explosao(K.ax, K.ay, K.aw, K.E, K.nivel); cena(ms(420), (cx, t, u) => { soma(cx); anel(cx, K.ax, K.ay, K.aw * (.8 + 1.1 * eo(u)), K.aw * .14 * (1 - u), P.miolo, 1 - u, 1); });
      } },
    /* cristais: cinco cópias em volta; todas se fecham no alvo ao mesmo tempo */
    cristais: { voo: 380, async solta(K) {
      const im = arte('cristal'), Q = ms(190), V = ms(190), w = K.aw, n = 5 + K.nivel * 2; coice(K); K.som('voo');
      const VD = { miolo: '#f0fff0', claro: '#9df0a8', forte: '#35b85a', fundo: '#0f5a2a' };
      cena(Q + V, (cx, t) => { const u = lim(t / Q), v = ei((t - Q) / V); for (let i = 0; i < n; i++) { const a = i / n * TAU - Math.PI / 2 + t / 900, r = w * 1.75 * eo(u) * (1 - v), x = K.ax + Math.cos(a) * r, y = K.ay + Math.sin(a) * r * .9; soma(cx); luz(cx, x, y, w * .5, VD.forte, .55 * u); for (let j = 1; j < 5 && v > 0; j++) luz(cx, x + Math.cos(a) * j * w * .16, y + Math.sin(a) * j * w * .14, w * .2, VD.claro, .35 * (1 - j / 5)); if (im) objeto(cx, im, x, y, w * .5, a + Math.PI / 2 + Math.PI, u); else { tinta(cx); solta(cx, 'cristal', 0, x, y, w * .6, a + Math.PI, u); } } });
      await espera(Q + V); K.bate(); explosao(K.ax, K.ay, w, 'vento', K.nivel, { peca: 'cristal' }); await espera(ms(120));
    } },
    /* espadas do exército: caem do alto, uma por soldado, e ficam fincadas */
    espadas: { voo: 420, arte: 'espada', async solta(K) {
      const im = arte('espada'), V = ms(230), passo = ms(45), n = 7 + K.nivel * 2, w = K.aw, E = lista(n, i => ({ at: i * passo, x: K.ax + (i / (n - 1) - .5) * w * 2.3, y: K.ay + ac(-.35, .45) * w, g: Math.PI / 2 + ac(-.14, .14), ok: 0 })).sort(() => Math.random() - .5);
      E.forEach((e, i) => { e.at = i * passo; }); coice(K); K.som('investida'); const tot = V + n * passo;
      cena(tot + ms(460), (cx, t) => { const s = t > tot + ms(160) ? 1 - (t - tot - ms(160)) / ms(300) : 1; for (const e of E) { const u = (t - e.at) / V; if (u <= 0) continue; const v = ei(u) * .75 + lim(u) * .25, y = mix(e.y - w * 5, e.y, v), L = w * 1.75; if (u < 1) { soma(cx); for (let j = 1; j < 6; j++) luz(cx, e.x, y - j * w * .26, w * .26 * (1 - j / 7), K.P.forte, .35); } else if (!e.ok) { e.ok = 1; explosao(e.x, e.y, w * .5, K.E, 0, { n: .3, np: .3, semSuga: 1 }); K.som('quedinha'); } objeto(cx, im, e.x - Math.cos(e.g) * L * .4, y - Math.sin(e.g) * L * .4, L, e.g, Math.min(1, u * 4) * s); } });
      await espera(V + n * passo * .6); K.bate(1.2); explosao(K.ax, K.ay, w, K.E, K.nivel); await espera(ms(200));
    } },
    /* a dupla da estrada: as flechas da Milena abrem, o martelo do Pedro fecha */
    dupla: { voo: 480, arte: 'martelo', async solta(K) {
      const im = arte('flecha'), V = ms(210), w = K.aw, F = lista(5, i => ({ at: i * ms(26), x: K.ax + (i - 2) * w * .24, y: K.ay + ac(-.3, .3) * w, c: (i - 2) * w * .7 }));
      if (im) { K.som('voo'); cena(V + ms(420), (cx, t) => { for (const f of F) { const u = lim((t - f.at) / V); if (u <= 0) continue; const p = ponto(K, u, f.c), q = ponto(K, Math.max(0, u - .04), f.c), g = Math.atan2(p[1] - q[1], p[0] - q[0]); objeto(cx, im, p[0] + (f.x - K.ax) * u, p[1] + (f.y - K.ay) * u, w, u < 1 ? g : f.g || (f.g = g), t > V + ms(260) ? 1 - (t - V - ms(260)) / ms(160) : 1); } }); await espera(V); }
      await TEC.martelo.solta(K);
    } },
  };
  // um objeto arremessado em arco, girando
  async function arremesso(K, nome, tam, voltas, fim) {
    const im = arte(nome), V = ms(340), s = K.meu ? 1 : -1; coice(K); K.som('voo');
    await cena(V, (cx, t, u) => { const v = eio(u) * .5 + u * .5, p = ponto(K, v, K.aw * .8 * s), y = p[1] - Math.sin(Math.PI * v) * K.aw * 1.1, g = s * (voltas * TAU * v + fim), k = K.aw * tam * (1 + .35 * Math.sin(Math.PI * v)); tinta(cx); cx.save(); cx.globalAlpha = .3 * v; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(p[0], p[1] + K.aw * .3, k * .4, k * .2, 0, 0, TAU); cx.fill(); cx.restore(); for (let j = 3; j >= 0; j--) { const q = ponto(K, Math.max(0, v - j * .03), K.aw * .8 * s), yy = q[1] - Math.sin(Math.PI * Math.max(0, v - j * .03)) * K.aw * 1.1; objeto(cx, im, q[0], yy, k, g - j * s * .22, (j ? .16 : 1) * lim(u * 8)); } });
  }
  function espuma(x, y, w) { const B = lista(22, i => ({ a: ac(0, TAU), v: w * ac(.5, 1.5), r: w * ac(.16, .36), v2: i & 3, s: ac(.1, .5) })); return cena(ms(1100), (cx, t, u) => { tinta(cx); const e = eo(u * 2); for (const b of B) nuvem(cx, x + Math.cos(b.a) * b.v * e, y + Math.sin(b.a) * b.v * .6 * e + b.s * w * u * u, b.r * (.6 + .5 * e), '#fff3dc', .9 * (u < .5 ? 1 : 1 - (u - .5) / .5), b.a, b.v2); }); }

  /* ===== a carta destruída some do jeito do golpe que levou =====
     corta: partida ao meio; unhas: em tiras; queima: vira brasa de baixo para cima; petalas e plumas: se desfaz em pétalas ou penas;
     desmorona: cai em blocos; some: é engolida; varre: sai rolando com a poeira. Sem golpe: os cacos de sempre. */
  const JEITO = { lamina: 'corta', espadas: 'corta', gata: 'unhas', vassoura: 'varre', lhama: 'varre', martelo: 'desmorona', escudo: 'desmorona', dupla: 'desmorona', bafo: 'queima', grimorio: 'some', coroa: 'some', travesseiro: 'plumas', caneca: 'varre', cuspe: 'varre', cristais: 'cacos' };
  const JEITO_EL = { fogo: 'queima', luz: 'petalas', divino: 'petalas', terra: 'desmorona', arcano: 'cacos', vento: 'unhas', trevas: 'some', gelo: 'congela' };
  let ultimo = null; // o último golpe: { uid, jeito, E, lado, quando }
  // v161: as magias também dizem como cada carta some (várias de uma vez, no Rugido do Dragão)
  const fins = new Map();
  function marcarFim(uid, jeito, E = 'terra', lado = 1, op = {}) { fins.set(uid, { uid, jeito, E, lado, quando: performance.now(), ...op }); }
  function jeitoDe(c) {
    if (!c) return null;
    const m = fins.get(c.uid); if (m) { fins.delete(c.uid); if (performance.now() - m.quando < 2600) return m; }
    return ultimo && ultimo.uid === c.uid && performance.now() - ultimo.quando < 2600 ? ultimo : null;
  }
  function desfazer(el, c, U) {
    const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    if (!r.width || !w) return false;
    const sx = r.width / w, sy = r.height / h, base = `translate(${r.left}px,${r.top}px) scale(${sx},${sy})`, P = PAL[U.E], X = r.left + r.width / 2, Y = r.top + r.height / 2;
    const copia = clip => { const g = el.cloneNode(true); g.removeAttribute('data-uid'); g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo', 'mirado'); g.classList.add('voo-hist'); if (c && c.dono !== T.eu()) g.classList.add('voo-op'); g.style.cssText = `position:fixed;left:0;top:0;margin:0;--w:${w}px;width:${w}px;height:${h}px;z-index:250;pointer-events:none;transform-origin:0 0;visibility:visible;transform:${base}${clip ? `;clip-path:${clip}` : ''}`; T.camada().append(g); return g; };
    const anda = (g, kf, op) => g.animate(kf, { fill: 'forwards', ...op }).finished.then(() => g.remove(), () => g.remove());
    const em = (dx, dy, giro = 0, k = 1) => `translate(${r.left + dx}px,${r.top + dy}px) scale(${sx * k},${sy * k}) rotate(${giro}deg)`;
    const esconde = () => { el.style.visibility = 'hidden'; };
    const J = U.jeito, lado = U.lado || 1;
    if (J === 'nada') { esconde(); return true; } // a magia já fez a carta sumir na tela
    if (J === 'corta') {
      esconde(); const a = lado > 0 ? [16, 84] : [84, 16];
      const A = copia(`polygon(0 0,100% 0,100% ${a[1]}%,0 ${a[0]}%)`), B = copia(`polygon(0 ${a[0]}%,100% ${a[1]}%,100% 100%,0 100%)`), s = lado;
      anda(A, [{ transform: base }, { transform: em(-s * r.width * .03, -r.height * .02), offset: .22 }, { transform: em(-s * r.width * .34, -r.height * .13, -s * 7), opacity: 1, offset: .7 }, { transform: em(-s * r.width * .42, -r.height * .1, -s * 10), opacity: 0 }], { duration: ms(720), easing: 'cubic-bezier(.4,0,.4,1)' });
      anda(B, [{ transform: base }, { transform: base, offset: .22 }, { transform: em(s * r.width * .2, r.height * .14, s * 6), opacity: 1, offset: .7 }, { transform: em(s * r.width * .26, r.height * .24, s * 9), opacity: 0 }], { duration: ms(720), easing: 'cubic-bezier(.4,0,.4,1)' });
    } else if (J === 'unhas') {
      esconde(); const n = 4, c = lado > 0 ? 22 : -22;
      for (let i = 0; i < n; i++) { const x0 = i / n * 124 - 12, x1 = (i + 1) / n * 124 - 12, g = copia(`polygon(${x0 - c * .5}% 0,${x1 - c * .5}% 0,${x1 + c * .5}% 100%,${x0 + c * .5}% 100%)`), d = (i - 1.5); anda(g, [{ transform: base }, { transform: em(d * r.width * .1, 0), offset: .25 }, { transform: em(d * r.width * .24, r.height * (.12 + .12 * i % .3), d * 7), opacity: 1, offset: .6 }, { transform: em(d * r.width * .32, r.height * .5, d * 14), opacity: 0 }], { duration: ms(640 + i * 40), easing: 'cubic-bezier(.4,0,.6,1)' }); }
    } else if (J === 'queima') {
      esconde(); const g = copia(), n = 12, borda = u => { const y = 112 - 124 * u; return `polygon(0 0,100% 0,${lista(n + 1, i => `${100 - i / n * 100}% ${(y + Math.sin(i * 2.3 + 1) * 5 + (i % 2 ? 4 : -3)).toFixed(1)}%`).join(',')})`; }, D = ms(820);
      anda(g, [{ clipPath: borda(0), filter: 'none' }, { clipPath: borda(.45), filter: 'brightness(.75) sepia(.5) contrast(1.1)', offset: .45 }, { clipPath: borda(1), filter: 'brightness(.35) sepia(.8)' }], { duration: D, easing: 'linear' });
      const B = lista(46, i => ({ u: i / 46, x: ac(-.52, .52), s: r.width * ac(.5, 1.4), t: r.width * ac(.07, .16), f: ac(0, 6) }));
      cena(D + ms(420), (cx, t) => { const u = t / D, y = r.top + r.height * (1.12 - 1.24 * u); soma(cx); if (u < 1) for (let i = 0; i <= 12; i++) luz(cx, r.left + r.width * i / 12, y + Math.sin(i * 2.3 + t / 60) * r.height * .03, r.width * .17, i % 2 ? '#ffb23a' : '#ff6a1c', .75); for (const b of B) { const q = (t - b.u * D) / ms(430); if (q <= 0 || q >= 1) continue; luz(cx, X + b.x * r.width + Math.sin(b.f + q * 7) * r.width * .07, r.top + r.height * (1.12 - 1.24 * b.u) - b.s * q, b.t * (1 - q * .6), q < .4 ? '#ffd27a' : '#ff6a1c', 1 - q); } });
    } else if (J === 'petalas' || J === 'plumas') {
      esconde(); const g = copia(), D = ms(760), tp = U.peca || (J === 'plumas' || U.E === 'divino' ? 'pena' : 'petala');
      anda(g, [{ opacity: 1, filter: 'none', transform: base }, { opacity: .85, filter: 'brightness(1.5) saturate(.5)', transform: em(0, -r.height * .03), offset: .35 }, { opacity: 0, filter: 'brightness(2) saturate(.2)', transform: em(0, -r.height * .1) }], { duration: D * .75, easing: 'ease-in' });
      const B = lista(34, i => ({ x: ac(-.5, .5) * r.width, y: ac(-.5, .5) * r.height, at: ac(0, .35), s: r.height * ac(.5, 1.3), d: ac(-.6, .6) * r.width, t: r.width * ac(.16, .27), v: i % 4, f: ac(0, 6) }));
      cena(D + ms(560), (cx, t, u) => { tinta(cx); for (const b of B) { const q = lim((u - b.at) / (1 - b.at)); if (q <= 0) continue; solta(cx, tp, b.v, X + b.x + b.d * q + Math.sin(b.f + q * 6) * r.width * .12, Y + b.y - b.s * eo(q), b.t, b.f + q * 4, Math.min(1, q * 7) * (1 - ei(q)), Math.cos(b.f + q * 9)); } });
    } else if (J === 'some') {
      esconde(); const g = copia(), D = ms(620); g.style.transformOrigin = '50% 50%';
      const c0 = k => `translate(${X - w / 2}px,${Y - h / 2}px) scale(${sx * k},${sy * k})`;
      anda(g, [{ transform: c0(1), filter: 'none' }, { transform: c0(1.04) + ' rotate(-4deg)', filter: 'brightness(.6)', offset: .25 }, { transform: c0(.05) + ' rotate(150deg)', filter: 'brightness(0)', opacity: 1 }], { duration: D, easing: 'cubic-bezier(.6,0,.9,.5)' });
      const B = lista(18, i => ({ a: ac(0, TAU), d: r.width * ac(1, 1.7), at: ac(0, .35), v: i & 3 }));
      cena(D + ms(200), (cx, t) => { const u = lim(t / D); tinta(cx); for (const b of B) { const q = (u - b.at) / .6; if (q <= 0 || q >= 1) continue; const d = b.d * (1 - eio(q)); nuvem(cx, X + Math.cos(b.a + q * 2.4) * d, Y + Math.sin(b.a + q * 2.4) * d, r.width * .42 * (1 - q * .5), P.fundo, .8 * Math.sin(q * Math.PI), b.a, b.v); } soma(cx); selo(cx, X, Y, r.width * .95 * (t < D ? 1 - u * .5 : .5 - (t - D) / ms(200) * .5), P.forte, .75, -t / 160, .85); });
    } else if (J === 'varre') {
      esconde(); const g = copia(), s = lado; anda(g, [{ transform: base }, { transform: em(s * r.width * 1.3, -r.height * .25, s * 60), opacity: 1, offset: .5 }, { transform: em(s * r.width * 2.7, r.height * .12, s * 150), opacity: 0 }], { duration: ms(560), easing: 'cubic-bezier(.2,.6,.6,1)' });
      const B = lista(16, i => ({ u: i / 16, r: r.width * ac(.3, .6), v: i & 3 })); cena(ms(900), (cx, t) => { tinta(cx); for (const b of B) { const q = (t - b.u * ms(380)) / ms(480); if (q <= 0 || q >= 1) continue; nuvem(cx, X + s * b.u * r.width * 2.4, Y + r.height * .2 - q * r.height * .3, b.r * (.5 + q), '#b8a182', .6 * (1 - q), b.v, b.v); } });
    } else if (J === 'desmorona') {
      esconde(); const cl = 3, ln = 4; for (let i = 0; i < cl; i++) for (let j = 0; j < ln; j++) { const jx = v => v <= 0 || v >= cl ? 0 : ac(-5, 5), x0 = i / cl * 100, x1 = (i + 1) / cl * 100, y0 = j / ln * 100, y1 = (j + 1) / ln * 100, g = copia(`polygon(${x0 + jx(i)}% ${y0}%,${x1 + jx(i + 1)}% ${y0}%,${x1}% ${y1}%,${x0}% ${y1}%)`), dx = (i - 1) * r.width * ac(.12, .3), gi = ac(-26, 26); g.style.transformOrigin = '0 0'; anda(g, [{ transform: base }, { transform: em((i - 1) * r.width * .04, r.height * .01), offset: .2 }, { transform: em(dx, r.height * (.18 + (3 - j) * .05), gi * .5), opacity: 1, offset: .62 }, { transform: em(dx * 1.3, r.height * (.42 + (3 - j) * .06), gi), opacity: 0 }], { duration: ms(600 + (ln - j) * 45), delay: (ln - 1 - j) * ms(38), easing: 'cubic-bezier(.5,0,.8,.6)' }); }
      const B = lista(14, i => ({ x: ac(-.7, .7), r: r.width * ac(.35, .65), v: i & 3, at: ac(0, .3) })); cena(ms(1000), (cx, t, u) => { tinta(cx); for (const b of B) { const q = (u - b.at) / .65; if (q <= 0 || q >= 1) continue; nuvem(cx, X + b.x * r.width * (1 + q * .6), Y + r.height * .45 - q * r.height * .25, b.r * (.6 + q * .8), P.po, .6 * (1 - q), b.v, b.v); } });
    } else if (J === 'congela') { // v164: vira gelo, trinca e se parte em lascas
      esconde(); const D = ms(860), g0 = 'none', g1 = 'brightness(1.3) saturate(.35) sepia(.4) hue-rotate(165deg)', m = [ac(40, 60), ac(42, 58)], pt = [[0, 0], [ac(38, 62), 0], [100, 0], [100, ac(35, 60)], [100, 100], [ac(38, 62), 100], [0, 100], [0, ac(35, 60)]];
      pt.forEach((a, i) => { const b = pt[(i + 1) % pt.length], dx = ((a[0] + b[0] + m[0]) / 3 - 50) / 50 * r.width, dy = ((a[1] + b[1] + m[1]) / 3 - 50) / 50 * r.height, gi = ac(-38, 38); anda(copia(`polygon(${m[0]}% ${m[1]}%,${a[0]}% ${a[1]}%,${b[0]}% ${b[1]}%)`), [{ transform: base, filter: g0 }, { transform: base, filter: g1, offset: .2 }, { transform: em(dx * .03, dy * .02), filter: g1, offset: .36, easing: 'cubic-bezier(.2,.6,.5,1)' }, { transform: em(dx * .55, dy * .34 + r.height * .05, gi * .5), filter: g1, opacity: 1, offset: .7, easing: 'ease-in' }, { transform: em(dx * .72, dy * .4 + r.height * .34, gi), filter: g1, opacity: 0 }], { duration: D, easing: 'linear' }); });
      const B = lista(26, i => ({ a: ac(0, TAU), d: r.width * ac(.5, 1.5), t: r.width * ac(.12, .24), v: i % 4, g: ac(0, 6) })), Q = D * .36;
      cena(D + ms(200), (cx, t) => { const u = lim(t / Q); soma(cx); luz(cx, X, Y, r.width * 1.1, P.forte, .45 * Math.min(1, u * 2) * (1 - lim((t - Q) / ms(500)))); if (t < Q) return; const q = (t - Q) / (D + ms(200) - Q); tinta(cx); for (const b of B) solta(cx, i_(b), b.v, X + Math.cos(b.a) * b.d * eo(q), Y + Math.sin(b.a) * b.d * .7 * eo(q) + r.height * .3 * q * q, b.t, b.g + q * 5, 1 - ei(q)); });
      setTimeout(() => { const s = T.som(); if (s && s.mg) s.mg('barra', .13); }, Q);
    } else return false;
    return true;
  }
  const i_ = b => b.v % 2 ? 'cristal' : 'neve';

  /* ===== v165 · o resultado da batalha se lê na mesa =====
     Defesa que segura: no instante da batida um anteparo se ergue na frente do alvo (na fantasia, o escudo do emblema de
     defesa; no espaço, um campo de força de hexágonos que acende a partir de onde o golpe bateu) e as faíscas voltam para
     quem atacou. Atacou um mais forte: a energia dele volta pelo mesmo caminho e alcança quem atacou, na casa. */
  const ESCUDO = new Image(); ESCUDO.decoding = 'async';
  function ergue(K) { if (!K._ant) { K._ant = true; anteparo(K); } }
  function anteparo(K) {
    const w = K.aw, P = PAL[K.E2] || PAL.terra, campo = MUNDO === 'espaco', fica = ms(430), D = ms(1020);
    if (!campo && !ESCUDO.src) ESCUDO.src = 'ui/emblema-escudo.webp';
    // na frente da carta, puxado para o lado de quem ataca; (px, py) é onde o golpe bate
    const bx = K.ax - K.ux * w * .3, by = K.ay - K.uy * w * .3, px = K.ax - K.ux * w * .85, py = K.ay - K.uy * w * .85, volta = Math.atan2(-K.uy, -K.ux);
    const R = w * 1.32, e = w * .23, H = [];
    if (campo) for (let q = -6; q <= 6; q++) for (let r = -6; r <= 6; r++) { const x = e * 1.5 * q, y = e * Math.sqrt(3) * (r + q / 2), d = Math.hypot(x, y); if (d < R - e * .7) H.push([x, y, Math.hypot(x + K.ux * R * .62, y + K.uy * R * .62), d / R]); }
    const fim = cena(D, (cx, t) => {
      const entra = eo(t / ms(campo ? 160 : 110)), s = lim((t - fica) / (D - fica)), a = entra * Math.pow(1 - s, 1.5), q = lim(t / ms(420));
      const cede = (1 - eo(t / ms(300))) * w * .12 + (t < ms(300) ? Math.sin(t / ms(300) * Math.PI * 4) * (1 - t / ms(300)) * w * .035 : 0), x = bx + K.ux * cede, y = by + K.uy * cede;
      if (campo) {
        soma(cx);
        const g = cx.createRadialGradient(x, y, R * .35, x, y, R); g.addColorStop(0, rgba(P.forte, .05 * a)); g.addColorStop(.8, rgba(P.forte, .26 * a)); g.addColorStop(1, rgba(P.claro, .4 * a));
        cx.fillStyle = g; cx.beginPath(); cx.ellipse(x, y, R, R * .94, 0, 0, TAU); cx.fill();
        const frente = R * 2.5 * eo(t / ms(560));
        for (const h of H) {
          const l = (Math.exp(-Math.pow((h[2] - frente) / (R * .38), 2)) + .16 + .2 * h[3]) * a; if (l < .02) continue;
          cx.beginPath(); for (let i = 0; i < 6; i++) { const an = i * TAU / 6; cx.lineTo(x + h[0] + Math.cos(an) * e * .93, y + (h[1] + Math.sin(an) * e * .93) * .94); } cx.closePath();
          cx.fillStyle = rgba(P.forte, Math.min(.6, .34 * l)); cx.fill(); cx.lineWidth = Math.max(1, w * .016); cx.strokeStyle = rgba(P.claro, Math.min(.95, .8 * l)); cx.stroke();
        }
        cx.beginPath(); cx.ellipse(x, y, R, R * .94, 0, 0, TAU); for (const [l, al] of [[.16, .1], [.08, .2], [.028, .85]]) { cx.lineWidth = w * l; cx.strokeStyle = rgba(P.claro, al * a); cx.stroke(); }
      } else {
        const L = w * 1.62 * (.8 + .2 * entra + .12 * eo(s)), al = L * 512 / 410;
        tinta(cx); cx.globalAlpha = .32 * a; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(x, y + al * .5, L * .42, L * .1, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1;
        soma(cx); luz(cx, x, y, L * .95, P.forte, .34 * a);
        const pronto = ESCUDO.complete && ESCUDO.naturalWidth; if (pronto) { objeto(cx, ESCUDO, x, y, L, 0, .97 * a); if (q < 1) { cx.save(); soma(cx); cx.globalAlpha = .3 * (1 - q) * entra; cx.drawImage(ESCUDO, x - L / 2, y - al / 2, L, al); cx.restore(); } }
      }
      soma(cx);
      if (q < 1) { luz(cx, px, py, w * (.6 + .45 * q), P.claro, .6 * (1 - q)); luz(cx, px, py, w * .38 * (1 - q * .4), '#ffffff', 1 - q); anel(cx, px, py, w * (.22 + 1.05 * eo(q)), w * .08 * (1 - q) + 1, P.claro, 1 - q); }
    });
    { const it = PART.itens.pop(); it.fundo = true; PART.itens.unshift(it); } // embaixo do objeto do golpe, que bate nele
    const F = lista(32, () => { const an = volta + ac(-1.1, 1.1), v = w * ac(.7, 2.4); return { x: Math.cos(an) * v, y: Math.sin(an) * v, g: w * ac(.4, 1.4), r: w * ac(.06, .13), d: ac(.45, 1), at: ac(0, .05) }; });
    cena(ms(720), (cx, t, u) => { soma(cx); for (const f of F) { const q = (u - f.at) / f.d; if (q <= 0 || q >= 1) continue; const v = eo(q * .9); luz(cx, px + f.x * v, py + f.y * v + f.g * q * q, f.r * (1 - q * .5) * 1.9, q < .3 ? '#ffffff' : P.claro, 1 - q); } });
    return fim;
  }
  // o alvo era mais forte: um arco largo do elemento dele volta até a casa de quem atacou
  async function revide(K) {
    const P = PAL[K.E2] || PAL.terra, V = ms(270), an = Math.atan2(K.y - K.ay, K.x - K.ax), w = K.aw, em = u => [mix(K.ax, K.x, u), mix(K.ay, K.y, u)];
    cena(V + ms(130), (cx, t) => {
      const u = lim(t / V), v = .35 * u + .65 * u * u, a = lim(u * 6) * (t > V ? 1 - (t - V) / ms(130) : 1); soma(cx);
      for (let j = 11; j >= 0; j--) { const p = em(Math.max(0, v - j * .04)); luz(cx, p[0], p[1], w * .8 * (1 - j / 14), j < 4 ? P.claro : P.forte, .34 * a * (1 - j / 12)); }
      const p = em(v); meiaLua(cx, p[0] - Math.cos(an) * w * .75, p[1] - Math.sin(an) * w * .75, w * 1.05, an - 1.05, an + 1.05, w * .62, P, .95 * a);
    });
    await espera(V); explosao(K.x, K.y, K.w, K.E2, 0, { k: .9 });
  }

  /* ===== o golpe inteiro =====
     K vem do ataqueHist do jogo.js com a cópia da carta, as medidas e o que fazer na batida. */
  const SOM1 = { fogo: [570, 870], luz: [570, 850], terra: [710, 870], arcano: [570, 870], vento: [620, 900], trevas: [500, 910], divino: [710, 840], gelo: [570, 870] };
  async function golpear(K) {
    const G = K.G; K.E = G.e; K.P = PAL[G.e];
    let tec = TEC[G.t] || TEC.corpo; if (tec.arte && !tem(tec.arte)) { tec = TEC.corpo; }
    const forte = K.nivel > 0, faixaOn = K.faixa, voo = ms(tec.voo);
    // quanto dura a carga: o golpe comum é rápido; o forte segura um pouco; com a faixa do nome, ela dá o tempo
    const D = ms(K.nivel > 1 ? 1150 : faixaOn ? 1000 : K.direto ? 880 : forte ? 640 : 400); // direto: dá tempo de o letreiro sair antes da batida
    ultimo = { uid: K.alvoUid, jeito: tec === TEC.corpo ? JEITO_EL[K.E] : JEITO[G.t] || JEITO_EL[K.E], E: K.E, lado: K.meu ? 1 : -1, quando: performance.now() };
    if (faixaOn) { K.duraFaixa = D - ms(70); T.faixa(K); } else if (G.n) T.nome(K, D + voo + ms(500));
    const s1 = SOM1[K.E][forte ? 1 : 0]; setTimeout(() => K.som('carga1', forte), Math.max(0, D + voo - s1));
    carga(K, D); if (tec.antes) tec.antes(K, D);
    await Promise.all([K.move([{ t: 'casa' }, { t: 'alto' }], { duration: Math.min(D, ms(K.nivel > 1 ? 620 : 300)), easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }), espera(D)]);
    if (ultimo) ultimo.quando = performance.now();
    if (K.res === 'segura') { barrado = K; if (MUNDO !== 'espaco' && !ESCUDO.src) ESCUDO.src = 'ui/emblema-escudo.webp'; }
    try { await tec.solta(K); } finally { if (barrado === K) barrado = null; }
  }
  return { get ultimoE() { return ultimo && performance.now() - ultimo.quando < 6000 ? ultimo.E : ''; }, TAU, lim, mix, eo, ei, eio, ac, lista, ms, espera, soma, tinta, luz, clarear, marcarFim, jeitoEl: E => JEITO_EL[E], ergue, anteparo, revide, golpear, golpeDe, desfazer, jeitoDe, aquecer, explosao, labaredas, cena, nuvem, solta, selo, raio, anel, marca, meiaLua, objeto, arte, tem, rosto, PAL, GOLPES, TEC, ROSTO, JEITO, ponto, coice, arremesso };
};
