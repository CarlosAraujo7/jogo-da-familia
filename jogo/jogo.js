/* Duelo em Família · mesa de teste.
   Um celular, você contra a família (os outros jogam sozinhos).
   Serve para testar a tela, o fluxo do turno, as respostas fora da vez e as animações.
   As cartas e as regras ainda são de teste. */
(() => {
  'use strict';
  // as regras ficam no motor.js; aqui só a tela (desenho, animações, sons e toques)
  const { combosExtra, podeExtra, extraPronto, AUTO, CANCELA, FimDeJogo, J, N, NOMES, adversarios, alvosDeAtaque, alvosPossiveis, apanhou, atacar, ativavel, atk, baixar, casamentos, casar, chamaNomes, coroa, dano, def, descEvento, destruir, efsLugar, espaco, eu, habAtivar, fonteRapida, habs, invocar, jogar, local, log, materiais, nEsp, nTrib, noCampo, nomeCurto, novaCarta, novoJogo, outros, pacInicial, partida, perguntar, podeAtacar, podeAtivarDaMao, podeAtivarNoCampo, podeBaixar, podeCasar, podeChamar, podeInvocar, podeJogarDaMao, podeMudar, podeUsarEfeito, prontoM, protegido, quemChama, rodar, semAtaque, travaBatalha, serve, sorte, tirar, turno, vivos } = window.Motor;
  const tela = {};

  const COR = { Carlos: '#4a8fe0', Virna: '#e0557f', Pedro: '#3fb26f', Milena: '#a36be0' };
  const PADRAO = {
    eu: 'Carlos', adversarios: 3, paciencia: 8000, baralho: 40, maoInicial: 5, compra: 1, limiteMao: 6,
    jogadas: 4, espacos: 8, invocacoes: 1, tempo: 15, ritmo: 'normal', chegada: true, dado: true, fimBaralho: 'reembaralhar', tema: 'escuro',
    tabuleiro: 'auto', som: true, musica: true, telaCheia: true, tela: 'pe', layoutOps: 'faixas', apanhei: true, vitimismo: true, pacGrupo: true, versao: 6,
    mundo: 'familia', mundoRobos: 'familia',
  };
  const RITMO = { calmo: 1.5, normal: 1, rapido: 0.55 };
  const SUB = { normal: 'Normal', rapida: 'Rápido', lugar: 'Lugar', resposta: 'Resposta', equip: 'de Equipamento', continua: 'Contínuo' };
  const NORMAL = 'rotate(0deg) translateY(0px) scale(1)';
  // defesa: a carta deita do mesmo tamanho que tem em pé (a casa dela alarga e a fileira abre espaço)
  const DEFESA = 'rotate(90deg) translateY(0px) scale(1)';

  const ICONES = {
    expandir: '<path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/>',
    recolher: '<path d="M4 14h6v6M20 10h-6V4M14 10l6.5-6.5M10 14l-6.5 6.5"/>',
    armadilha: '<path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.2M12 16.8v.2"/>',
    pino: '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    engrenagem: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/><circle cx="12" cy="12" r="6.6"/>',
    lista: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5h6v2.5H9zM8.5 10h7M8.5 13.5h7M8.5 17h4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.2v.1"/>',
    pessoa: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5"/>',
    magia: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="m12 8 1.1 2.4 2.6.3-1.9 1.8.5 2.6L12 13.8l-2.3 1.3.5-2.6-1.9-1.8 2.6-.3z"/>',
    espada: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/>',
    olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    cemiterio: '<path d="M6 21V9a6 6 0 0 1 12 0v12Z"/><path d="M3 21h18M12 9v6M9.5 11.5h5"/>',
    coroa: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5Z"/>',
    raio: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    caveira: '<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3Z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 21v-2M14 21v-2"/>',
    som: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    girar: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 14a9 9 0 0 0 6 6.5M21 10a9 9 0 0 0-6-6.5"/><path d="M3 11v3h3M21 13v-3h-3"/>',
    'som-off': '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lua: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    play: '<path d="M7 4.5v15l12-7.5Z"/>',
    refazer: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    ajustes: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    livro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    trofeu: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    fim: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    invocar: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M5 19l3.5-3.5M15.5 8.5 19 5"/>',
    moita: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9l6-6M5 15 17 3M7 21 19 9M13 21l6-6"/>',
    baixar: '<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M12 2v6M9 5.5 12 8.5l3-3"/><path d="M8 16h8"/>',
    sacrificio: '<path d="M12 22c4 0 7-2.7 7-6.6 0-3.1-2-5.3-3.6-7.2-.4 2-1.5 3.2-2.9 3.6.4-3.3-1-6.4-3.5-8.8C9.2 6.3 5 9.4 5 15.4 5 19.3 8 22 12 22Z"/><path d="M12 22c-1.7 0-3-1.2-3-2.9 0-1.8 1.5-3 3-4.6 1.5 1.6 3 2.8 3 4.6 0 1.7-1.3 2.9-3 2.9Z"/>',
    estrela: '<path d="m12 2.5 2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8Z"/>',
    equipar: '<path d="M14.5 3.5 20.5 9.5 11 19l-6-6 9.5-9.5Z"/><path d="M4 20l3-3M14 6l4 4"/>',
    telacheia: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    baixar: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    // v166: o que está valendo numa carta do campo (Modo História)
    cadeado: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.5v2.5"/>',
    bomba: '<circle cx="9.6" cy="14.6" r="6.6" fill="currentColor"/><path d="M13.6 10.4l2.2-2.2" stroke-width="4"/><path d="M16.2 7.6c.8-2.4 2.6-2.9 4-2"/><path d="M21.4 1.8v1.7M22.9 8.2l-.9-1.3M17.6 2.6l1 1.1" stroke-width="1.8"/>',
    ampulheta: '<path d="M6 3h12M6 21h12M7.5 3c0 5 4.5 6 4.5 9s-4.5 4-4.5 9M16.5 3c0 5-4.5 6-4.5 9s4.5 4 4.5 9"/>',
    alvo: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.6"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
    metade: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 7h5.5M12 11h8M12 15h7M12 18.5h3.5"/>',
    vazio: '<path d="M8.6 9a3.5 3.5 0 1 1 5.3 3c-1.3.8-1.9 1.4-1.9 2.9M12 18.6v.1"/>',
    dobro: '<path d="M5 12l6-6 0 12zM13 12l6-6 0 12z" transform="matrix(-1 0 0 1 24 0)"/>',
    pulo: '<path d="M3 17c2-9 13-11 17-3M20 8v6h-6"/>',
    faixas: '<rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/>',
    colunas: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/>',
    escudo: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    // atributos dos Personagens (no lugar dos emojis)
    resenha: '<path d="M6 8h9v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"/><path d="M15 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2"/><path d="M6 8c0-2 1.5-3.5 3.5-3 .7-1.3 2.8-1.6 4-.6 1.6-.3 2.5 1.3 1.5 3.6"/>',
    amor: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>',
    familia: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    estudo: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/><path d="M22 9v6"/>',
    bicho: '<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6" r="1.8"/><circle cx="16" cy="7" r="1.8"/><circle cx="19" cy="11.5" r="1.8"/><path d="M8.5 18c-1.5-3 1-6 4-6s5 2.5 4 5c-.6 1.6-2.6 1.6-4 1.2-1.5-.4-3 .9-4-.2Z"/>',
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n]}</svg>`;
  const $ = (s, r = document) => r.querySelector(s);
  const inicio = $('#inicio'), mesa = $('#mesa'), camada = $('#camada');
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  // v140: no Modo História, a velocidade das animações vem do menu de configurações (Calma, Normal, Rápida)
  const ANIM_HIST = { calmo: 1.25, normal: 1, rapido: .75 };
  // v167: na mesa de 3 ou 4, a vez dos robôs é mais curta (são duas ou três seguidas até voltar para você)
  const R = () => (RITMO[cfg.ritmo] || 1) * (lento() ? 1.3 * (ANIM_HIST[cfg.animHist] || 1) : 1) * (quatro() && S.vez !== EU ? .7 : 1);
  // v140: volumes do Modo História (0 a 100; 100 é o nível de sempre), numa curva que soa por igual
  const volHist = k => { if (!lento()) return 1; const v = cfg[k] ?? 100; return Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.8); };
  // no Modo História do computador tudo anda 1,3x mais devagar (era 1,5x; o Carlos pediu 15% mais rápido em 20/12)
  function lento() { try { return hist(); } catch (e) { return false; } }
  /* enquadramento: em que altura da arte (0 = topo, 1 = pé) fica quem importa. Na carta com texto,
     essa parte sobe para a faixa que aparece entre o nome e a caixa de texto. */
  const FOCO = { 'carta-marmita': .58, 'carta-milimovel': .5, '134': .72, '135': .52, '132': .66, '28': .5, '30': .52, '34': .46, '66': .46, '79': .46, '109': .52, '125': .62, '9': .5, '10': .5, '31': .5, '33': .5, '64': .5, '88': .5, '124': .48 };
  const espera = ms => new Promise(r => setTimeout(r, ms * R())).then(livre);
  /* enquanto você lê uma carta ampliada (ou o cemitério, o menu…), o jogo dos outros espera você fechar */
  function lendo() { return !!(document.getElementById('camada') && document.getElementById('camada').querySelector('.sobre .z-zoom, .sobre .painel, .sobre .campo-zoom')) || !!document.querySelector('.ver-arte'); }
  async function livre() { while (lendo()) await new Promise(r => setTimeout(r, 150)); }
  const DUR = () => Math.round(430 * Math.sqrt(R()));
  /* Espera a animação acabar, mas nunca trava o jogo: se o navegador parar de desenhar
     (aba em segundo plano), segue mesmo assim depois do tempo dela. */
  const acabou = an => new Promise(res => {
    // animação que termina sumindo: fica sumida até o elemento sair (senão ele pisca de volta por um quadro)
    try { const kf = an.effect.getKeyframes(), u = kf[kf.length - 1]; if (u && String(u.opacity) === '0') an.effect.updateTiming({ fill: 'forwards' }); } catch (e) {}
    const t = an.effect && an.effect.getComputedTiming ? an.effect.getComputedTiming().endTime || 0 : 0;
    const id = setTimeout(res, t + 80);
    an.finished.then(() => { clearTimeout(id); res(); }, () => { clearTimeout(id); res(); });
  });

  let cfg = carregarCfg();
  tela.mesaNova = () => pc(); // v167: no computador, a mesa de 3 ou 4 usa o duelo do Modo História
  tela.escudoQuebra = c => escudoQuebra(c); // v171
  Motor.ligar(tela, cfg);
  let S = null;
  if (location.hostname === "localhost") { window.__duelo = () => S; window.__fim = () => fimDeJogo(); window.__html = (c, o) => htmlCarta(c, o); window.__render = () => render(); window.__som = () => som; window.__cfg = () => cfg; window.__carta = (id, dono) => novaCarta(id, dono); window.__destruir = c => destruir(c); window.__dano = (id, n) => dano(S.jogadores[id], n); window.__fx = () => ({ faixa, letreiro, mirar, revelarCompra, AZUL, VERMELHO, pousoMD, sincroFx, elDe, elJog, animarAtaque, FXH, GH, MH, vemDe, R }); } // só para testes locais

  function carregarCfg() {
    try {
      const salvo = JSON.parse(localStorage.getItem('duelo-cfg') || '{}');
      // versão 2: o padrão passou a ser 8 espaços e 5 jogadas por turno
      if ((salvo.versao || 1) < 2) { delete salvo.jogadas; delete salvo.espacos; salvo.versao = 2; }
      // versão 3 (18/12/2026): 8000 de vida, mão de 4, compra 2, limite 6, 4 jogadas, dado para a ordem
      if (salvo.versao < 3) { for (const k of ['paciencia', 'maoInicial', 'compra', 'limiteMao', 'jogadas', 'invocacoes', 'maoVazia', 'palpiteiro', 'tarde', 'chegada', 'apanhei', 'vitimismo']) delete salvo[k]; salvo.versao = 3; }
      // versão 4 (18/12/2026): baralho padrão de 40 cartas
      if (salvo.versao < 4) { delete salvo.baralho; salvo.versao = 4; }
      if (salvo.versao < 5) { if (salvo.tempo === 12) salvo.tempo = 15; salvo.versao = 5; } // o tempo para responder passou a 15 s
      if (salvo.versao < 6) { if (salvo.maoInicial === 4) salvo.maoInicial = 5; if (salvo.compra === 2) salvo.compra = 1; salvo.versao = 6; } // padrão novo: começa com 5 e compra 1 por rodada
      delete salvo.maoVazia; delete salvo.palpiteiro; delete salvo.tarde;
      if (salvo.tela !== 'pe' && salvo.tela !== 'deitado') delete salvo.tela; // não existe mais "automático"
      return { ...PADRAO, ...salvo };
    } catch { return { ...PADRAO }; }
  }
  // no duelo online, as regras do anfitrião não ficam guardadas no seu celular
  function salvarCfg() {
    const H = globalThis.HISTORIA_DUELO; // no Modo História as regras do capítulo não ficam guardadas
    localStorage.setItem('duelo-cfg', JSON.stringify(REDE.on && REDE.cfgAntes ? { ...cfg, ...REDE.cfgAntes } : H && H.cfgAntes ? { ...cfg, ...H.cfgAntes } : cfg));
  }
  const OPCOES = {
    eu: ['Quem é você?', NOMES.map(n => [n, n])],
    adversarios: ['Contra quantos?', [[1, '1', 'X1'], [2, '2', 'trio'], [3, '3', 'os quatro']]],
    paciencia: ['Paciência (vida)', [[4000, '4000'], [6000, '6000'], [8000, '8000']]],
    espacos: ['Espaços no campo', [[6, '6', '3 + 3'], [8, '8', '4 + 4'], [10, '10', '5 + 5']]],
    jogadas: ['Jogadas por turno', [[3, '3'], [4, '4'], [5, '5'], [6, '6'], [0, '∞', 'sem limite']]],
    invocacoes: ['Invocações por turno', [[1, '1'], [2, '2'], [0, '∞', 'sem limite']]],
    maoInicial: ['Mão no começo', [[4, '4'], [5, '5'], [6, '6'], [7, '7']]],
    compra: ['Compra por turno', [[1, '1'], [2, '2'], [3, '3']]],
    limiteMao: ['Limite da mão', [[6, '6'], [7, '7'], [8, '8'], [0, '∞', 'sem limite']]],
    baralho: ['Tamanho do baralho', [[30, '30'], [40, '40'], [50, '50']]],
    mundo: ['Seu baralho', [['familia', 'Família'], ['fantasia', 'Fantasia'], ...(prontoM('musica') ? [['musica', 'Música']] : []), ...(prontoM('espaco') ? [['espaco', 'Espaço']] : []), ['surpresa', 'Surpresa']], 'Família: as cartas reais, sorteadas. Fantasia: a família nos Reinos de Fantasia.' + (prontoM('musica') ? ' Música: a família em turnê com a banda.' : '') + (prontoM('espaco') ? ' Espaço: a nave da família.' : '') + ' Surpresa: sorteia um mundo.'],
    mundoRobos: ['Baralho dos robôs', [['familia', 'Família'], ['fantasia', 'Fantasia'], ...(prontoM('musica') ? [['musica', 'Música']] : []), ...(prontoM('espaco') ? [['espaco', 'Espaço']] : []), ['surpresa', 'Surpresa']], 'Surpresa: cada robô sorteia o seu mundo.'],
    fimBaralho: ['Quando o baralho acaba', [['reembaralhar', 'Reembaralha'], ['perde', 'Perde']]],
    chegada: ['Rodada de chegada', [[true, 'Sim'], [false, 'Não']], 'Ninguém ataca na 1ª rodada. No 1x1, só quem começa não ataca.'],
    dado: ['Dado para a ordem', [[true, 'Sim'], [false, 'Não']], 'Antes do duelo, cada um rola um dado: quem tirar mais começa.'],
    apanhei: ['"Já apanhei hoje"', [[true, 'Sim'], [false, 'Não']], 'Com 3 ou mais: quem já apanhou de 2 jogadores diferentes fica protegido até a vez dele. Quem está sem Personagens no campo fica protegido depois de apanhar de 1.'],
    pacGrupo: ['Paciência no grupo', [[true, 'Menor'], [false, 'Igual']], 'Com 3 jogadores, cada um começa com 500 a menos; com 4, com 1000 a menos. A partida fica mais curta.'],
    vitimismo: ['Vitimismo', [[true, 'Sim'], [false, 'Não']], 'Quem tem a menor Paciência (até metade da Coroa) compra 1 a mais.'],
    tempo: ['Tempo para responder', [[8, '8 s'], [15, '15 s'], [20, '20 s'], [0, '∞', 'sem limite']]],
    ritmo: ['Velocidade dos robôs', [['calmo', 'Calma'], ['normal', 'Normal'], ['rapido', 'Rápida']]],
    tema: ['Tema', [['escuro', 'Escuro'], ['claro', 'Claro']]],
    som: ['Sons', [[true, 'Ligados'], [false, 'Desligados']]],
    telaCheia: ['Tela cheia ao abrir', [[true, 'Sim'], [false, 'Não']], 'No computador, o jogo ocupa a tela toda no primeiro clique.'],
    musica: ['Música de fundo', [[true, 'Ligada'], [false, 'Desligada']], 'Bem baixinha, com o clima do seu baralho.'],
    tela: ['Celular', [['pe', 'Em pé'], ['deitado', 'Deitado']], 'A mesa fica do jeito escolhido, mesmo que o celular esteja na outra posição.'],
    layoutOps: ['Adversários na tela', [['faixas', 'Faixas'], ['grade', 'Lado a lado']]],
  };
  const GRUPOS = [
    ['A mesa', ['paciencia', 'espacos', 'jogadas', 'invocacoes'], 'Cada carta jogada ou baixada gasta 1 jogada. Ativar carta que já está no campo não gasta.'],
    ['As cartas', ['maoInicial', 'compra', 'limiteMao', 'baralho', 'fimBaralho']],
    ['Tela e ritmo', ['tempo', 'ritmo', 'tema', 'som', 'tela', 'layoutOps']],
  ];
  const rotulo = (k, v = cfg[k]) => { const o = OPCOES[k][1].find(x => String(x[0]) === String(v)) || OPCOES[k][1][0]; return o; };

  // v170: na mesa de 3 e 4 no computador todos começam com a Paciência inteira, então a regra de Paciência menor some das opções
  const semLimite = () => ehComputador() && cfg.modo !== 'online' && cfg.adversarios > 1; // v169: a mesa de 3 e 4 no computador
  function htmlPasso(k) {
    if (k === 'jogadas' && semLimite()) return '';
    const [rot, ops] = OPCOES[k], o = rotulo(k);
    return `<div class="passo"><small>${rot}</small><div class="passo-ctl">
      <button data-passo="${k}" data-d="-1" aria-label="Menos">‹</button><b>${esc(o[1])}${o[2] ? `<i>${esc(o[2])}</i>` : ''}</b><button data-passo="${k}" data-d="1" aria-label="Mais">›</button>
    </div></div>`;
  }
  // escolha do mundo do baralho (Família, Fantasia ou Surpresa)
  // v171: os temas novos só aparecem no computador, com 3 ou 4 na mesa
  const mundosDe = k => { const L = OPCOES[k][1]; if (!ehComputador() || cfg.adversarios < 2 || cfg.modo === 'online' || !window.MUNDOS_PC) return L; const curto = { ninja: 'Ninja', heroi: 'Heroínas' }; return [['mistura', 'Mistura'], ...L.slice(0, -1), ...Object.keys(MUNDOS_PC).filter(prontoM).map(m => [m, curto[m]]), L[L.length - 1]]; };
  const mundoAtual = k => { const L = mundosDe(k); return L.some(([v]) => v === cfg[k]) ? cfg[k] : 'familia'; }; // tema que não existe nesta mesa: joga com a Família
  const nomeMundo = k => (mundosDe(k).find(([v]) => v === mundoAtual(k)) || ['', ''])[1];
  const htmlMundo = k => `<div class="seg grande mundos${mundosDe(k).length > 5 ? ' muitos' : ''}">${mundosDe(k).map(([v, r]) => `<button class="${mundoAtual(k) === v ? 'on' : ''}" data-k="${k}" data-v='${JSON.stringify(v)}'>${r}<small>${v === 'mistura' ? 'todas as cartas' : v === 'familia' ? 'cartas reais' : v === 'fantasia' ? (ehComputador() ? 'reino e dragão' : 'Reinos de Fantasia') : v === 'musica' ? 'turnê da banda' : v === 'espaco' ? 'a nave' : v === 'ninja' ? 'a vila oculta' : v === 'heroi' ? 'capa e café' : 'sorteia'}</small></button>`).join('')}</div>`;
  function htmlChave(k) {
    const [rot, ops, nota] = OPCOES[k];
    const binario = ops.length === 2 && ops[0][0] === true;
    const ctl = binario
      ? `<button class="chave ${cfg[k] ? 'on' : ''}" data-k="${k}" data-v="${esc(JSON.stringify(!cfg[k]))}" aria-label="${esc(rot)}"><i></i></button>`
      : `<div class="seg">${ops.map(([v, r]) => `<button class="${String(cfg[k]) === String(v) ? 'on' : ''}" data-k="${k}" data-v="${esc(JSON.stringify(v))}">${r}</button>`).join('')}</div>`;
    return `<div class="regra ${binario && !cfg[k] ? 'desligada' : ''}"><div><b>${rot}</b><small>${nota || ''}</small></div>${ctl}</div>`;
  }

  // tabuleiros para escolher: os feitos para isso primeiro, depois os cenários dos Lugares
  const TABULEIROS = { auto: 'Automático', mesa: 'Crochê, de noite', 'mesa-dia': 'Crochê, de dia', chita: 'Chita', feltro: 'Feltro verde', varanda: 'Varanda' };
  const nomeTabuleiro = id => TABULEIROS[id || 'auto'] || (CARTAS[id] ? CARTAS[id].nome : id);
  const ordemTabuleiros = () => [...Object.keys(TABULEIROS).filter(id => CAMPOS.has(id)), ...[...CAMPOS].filter(id => !TABULEIROS[id] && (pc() || !/^(nin|her)[A-Z]/.test(id))).sort((a, b) => nomeTabuleiro(a).localeCompare(nomeTabuleiro(b)))];

  /* Tela inicial: o essencial na frente (quem joga, contra quantos, começar). Regras e tela ficam recolhidas. */
  const abertos = new Set();
  function telaInicio() {
    try { som.musica.esquecer(); } catch (e) { } // na primeira abertura o som ainda nem existe
    mesa.hidden = true; inicio.hidden = false;
    if (REDE.host && REDE.sala) mandarSala(); // regras mudadas por quem criou a sala chegam a todos
    aplicarGiro();
    aplicarTema();
    atualizarCampo();
    // no computador, Regras já começa aberta na coluna da direita (tem espaço de sobra)
    if (ehComputador() && !abertos.pc) { abertos.pc = 1; abertos.add('regras'); }
    else inicio.querySelectorAll('details[data-sec]').forEach(d => d.open ? abertos.add(d.dataset.sec) : abertos.delete(d.dataset.sec));
    const ops = NOMES.filter(n => n !== cfg.eu).slice(0, cfg.adversarios);
    const resumo = [`baralho ${nomeMundo('mundo')}`, `${pacInicial(cfg.adversarios + 1)} de Paciência`, `mão de ${cfg.maoInicial}`, `compra ${cfg.compra}`, `${!semLimite() && cfg.jogadas || 'sem limite de'} jogadas`].join(' · ');
    const sec = (id, titulo, sub, corpo) => `<details class="ini-sec" data-sec="${id}"${abertos.has(id) ? ' open' : ''}><summary><span><b>${titulo}</b><small>${esc(sub)}</small></span>${ic('fim', 'seta-sec')}</summary><div class="ini-corpo">${corpo}</div></details>`;
    const online = cfg.modo === 'online', s = REDE.sala, convidado = online && s && !REDE.host;
    const modos = `<div class="modos">${[['robos', 'Contra robôs', ehComputador() ? 'neste computador' : 'neste celular'], ['online', 'Online', 'cada um no seu']].map(([v, r, s2]) =>
      `<button class="${(cfg.modo || 'robos') === v ? 'on' : ''}" data-modo="${v}"${REDE.sala && v === 'robos' ? ' disabled' : ''}><b>${r}</b><small>${s2}</small></button>`).join('')}</div>`;
    if (ehComputador()) {
      // v172: na mesa de 3 e 4 o baralho de saída é a Mistura; a troca é feita uma vez só, depois vale o que a pessoa escolher
      if (!cfg.misto && !online && cfg.adversarios > 1) { cfg.misto = 1; cfg.mundo = cfg.mundoRobos = 'mistura'; salvarCfg(); return telaInicio(); }
      // v170: na mesma aba, a tela fica parada (sem a entrada de novo e no mesmo ponto da rolagem)
      const antes = inicio.querySelector('.pcm-palco'), aba0 = antes && antes.dataset.aba, rola = antes ? antes.scrollTop : 0;
      inicio.innerHTML = htmlInicioPc(ops, resumo, online, convidado, s);
      const palco = inicio.querySelector('.pcm-palco');
      if (palco.dataset.aba === aba0) palco.scrollTop = rola; else palco.classList.add('entra');
      return;
    }
    inicio.innerHTML = `
      <header class="ini-topo"><img src="icones/icone-192.png?v=5" alt=""><div><small>${online ? 'Duelo online' : 'Mesa de teste'}</small><h1>Duelo</h1></div></header>${matchMedia('(min-width: 1000px) and (pointer: fine)').matches ? `<button class="ini-linha" data-aba="historia" style="width:100%;margin-bottom:14px">${ic('livro')}<span><b>Modo História</b><small>Carlos x Virna: fantasia e espaço</small></span>${ic('fim', 'seta-sec')}</button>` : ''}
      ${modos}
      ${online ? htmlOnline() : `<section class="ini-quem">
        <h2>Quem é você?</h2>
        <div class="quem">${NOMES.map(n => `<button class="pessoa ${cfg.eu === n ? 'on' : ops.includes(n) ? 'robo' : 'fora'}" data-k="eu" data-v="${esc(JSON.stringify(n))}" style="--cor:${COR[n]}"><span class="av">${av(n)}</span><b>${n}</b><small>${cfg.eu === n ? 'você' : ops.includes(n) ? 'robô' : 'fora'}</small></button>`).join('')}</div>
        <h2>Contra quantos?</h2>
        <div class="seg grande">${OPCOES.adversarios[1].map(([v, r, s2]) => `<button class="${cfg.adversarios === v ? 'on' : ''}" data-k="adversarios" data-v="${v}">${r}<small>${s2}</small></button>`).join('')}</div>
        <h2>Seu baralho</h2>
        ${htmlMundo('mundo')}
        <h2>Baralho dos robôs</h2>
        ${htmlMundo('mundoRobos')}
      </section>
      <div class="comecar"><button class="btn-grande" data-acao="comecar">${ic('play')} Começar duelo</button><p>${esc(resumo)}</p></div>`}
      <nav class="ini-mais">
        ${convidado ? `<div class="ini-sec regras-sala"><div><b>Regras de quem criou a sala</b><small>${esc(resumoRegras(s.regras))}</small></div></div>` : sec('regras', 'Regras', resumo, `
          ${online ? `<h2 class="ini-h2">Baralho das pessoas</h2>${htmlMundo('mundo')}<h2 class="ini-h2">Baralho dos robôs</h2>${htmlMundo('mundoRobos')}` : ''}
          <div class="passos">${['paciencia', 'jogadas', 'invocacoes', ...(ehComputador() && !online ? [] : ['espacos']), 'maoInicial', 'compra', 'limiteMao', 'baralho'].map(htmlPasso).join('')}</div>
          <p class="nota">${semLimite() ? '' : 'Cada carta jogada ou baixada gasta 1 jogada. '}A Invocação Normal é 1 por turno; o Chamado (Invocação Especial) não conta nela. Com mais cartas que o limite no fim do turno, você descarta.</p>
          ${['chegada', 'dado', 'apanhei', 'pacGrupo', 'vitimismo'].map(htmlChave).join('')}
          ${htmlChave('fimBaralho')}`)}
        ${sec('tela', ehComputador() ? 'Som e ritmo' : 'Tela e ritmo', `${ehComputador() ? (cfg.som === false ? 'Sem som' : 'Sons ligados') : temaClaro() ? 'Claro' : 'Escuro'} · robôs ${rotulo('ritmo')[1].toLowerCase()}`, `<div class="passos">${(ehComputador() ? ['tempo', 'ritmo', 'som', 'musica'] : ['tempo', 'ritmo', 'tema', 'som', 'tela', 'layoutOps']).map(htmlPasso).join('')}</div>`)}
        ${sec('tabuleiro', 'Tabuleiro', nomeTabuleiro(cfg.tabuleiro), `<p class="ini-nota">Um Lugar com cenário próprio troca o tabuleiro durante o duelo.</p><div class="tab-esc">${['auto', ...ordemTabuleiros()].map(id =>
          `<button class="${String(cfg.tabuleiro || 'auto') === id ? 'on' : ''}" data-k="tabuleiro" data-v='${JSON.stringify(id)}'><i style="background-image:url('${urlMini(id === 'auto' ? (temaClaro() && CAMPOS.has('mesa-dia') ? 'mesa-dia' : 'mesa') : id)}')"></i><small>${esc(nomeTabuleiro(id))}</small></button>`).join('')}</div>`)}
        ${sec('fotos', 'Fotos de perfil', 'Uma foto para cada jogador, guardada neste celular', `<div class="fotos-perfil">${NOMES.map(n => `<button class="foto-p" data-foto="${esc(n)}" style="--cor:${COR[n]}"><span class="av">${av(n)}</span><small>${FOTOS[n] ? 'trocar' : 'pôr a sua'}</small></button>`).join('')}</div>`)}
        <button class="ini-linha" data-acao="galeria">${ic('olho')}<span><b>Ver todas as cartas</b><small>${Object.values(CARTAS).filter(c => !c.mundo).length} da família, ${Object.values(CARTAS).filter(c => c.mundo === 'fantasia').length} da Fantasia e ${Object.keys(window.FUSOES || {}).length} fusões</small></span>${ic('fim', 'seta-sec')}</button>
      </nav>
      ${htmlInstalar()}
      <a class="link" href="../coletanea/">Voltar para a Coletânea</a>`;
  }
  /* Computador: menu de jogo em tela cheia. Uma coluna à esquerda com as seções (como o menu de um jogo)
     e o palco à direita com o que a seção escolhida mostra. O celular continua com a tela de sempre. */
  let abaPc = 'duelo';
  function htmlInicioPc(ops, resumo, online, convidado, s) {
    const nav = [
      ['duelo', 'play', 'Duelar', 'contra robôs, neste computador'],
      ['online', 'familia', 'Duelo online', 'cada um no seu aparelho'],
      ['historia', 'livro', 'Modo História', 'Carlos x Virna: fantasia e espaço'],
      ['cartas', 'olho', 'Cartas', 'ver todas as cartas'],
      ['regras', 'lista', 'Regras', 'Paciência, jogadas, mão…'],
      ['som', 'som', 'Som e ritmo', cfg.som === false ? 'sem som' : 'sons e músicas'],
      ['tabuleiro', 'pino', 'Tabuleiro', nomeTabuleiro(cfg.tabuleiro)],
      ['fotos', 'pessoa', 'Fotos de perfil', 'uma para cada jogador'],
    ];
    const aba = online && abaPc === 'duelo' ? 'online' : !online && abaPc === 'online' ? 'duelo' : abaPc;
    const bloco = (titulo, corpo, cls = '') => `<div class="pcm-bloco ${cls}"><h2>${titulo}</h2>${corpo}</div>`;
    let palco = '';
    if (aba === 'duelo') palco = `
      <div class="pcm-cab"><small>Duelo contra robôs</small><h1>Quem vai duelar?</h1></div>
      <div class="pcm-duelo">
        ${bloco('Quem é você?', `<div class="pcm-quem">${NOMES.map(n => `<button class="pessoa ${cfg.eu === n ? 'on' : ops.includes(n) ? 'robo' : 'fora'}" data-k="eu" data-v="${esc(JSON.stringify(n))}" style="--cor:${COR[n]}"><span class="av">${av(n)}</span><b>${n}</b><small>${cfg.eu === n ? 'você' : ops.includes(n) ? 'robô' : 'fora'}</small></button>`).join('')}</div>`, 'quem')}
        <div class="pcm-col">
          ${bloco('Contra quantos?', `<div class="seg grande">${OPCOES.adversarios[1].map(([v, r, s2]) => `<button class="${cfg.adversarios === v ? 'on' : ''}" data-k="adversarios" data-v="${v}">${r}<small>${s2}</small></button>`).join('')}</div>`)}
          ${bloco('Seu baralho', htmlMundo('mundo'))}
          ${bloco('Baralho dos robôs', htmlMundo('mundoRobos'))}
          <div class="pcm-comecar"><button class="btn-grande" data-acao="comecar">${ic('play')} Começar duelo</button><p>${esc(resumo)}</p></div>
        </div>
      </div>`;
    else if (aba === 'online') palco = `<div class="pcm-cab"><small>Online</small><h1>Duelo online</h1></div><div class="pcm-online">${htmlOnline()}</div>`;
    else if (aba === 'regras') palco = `<div class="pcm-cab"><small>Regras</small><h1>Como a mesa funciona</h1><p>${esc(resumo)}</p></div>
      ${convidado ? `<p class="ini-nota">Quem criou a sala escolhe as regras: ${esc(resumoRegras(s.regras))}</p>` : `
      <div class="pcm-passos">${['paciencia', 'jogadas', 'invocacoes', 'maoInicial', 'compra', 'limiteMao', 'baralho'].map(htmlPasso).join('')}</div>
      <p class="nota">${semLimite() ? '' : 'Cada carta jogada ou baixada gasta 1 jogada. '}A Invocação Normal é 1 por turno; o Chamado (Invocação Especial) não conta nela. Com mais cartas que o limite no fim do turno, você descarta.</p>
      <div class="pcm-vel"><h2>Velocidade das cartas</h2>${[1, 2, 3].map(v => `<p><b>${v}</b><span><strong>${VELOCIDADE[v][0][0].toUpperCase() + VELOCIDADE[v][0].slice(1)}.</strong> ${VELOCIDADE[v][1]}</span></p>`).join('')}</div>
      <div class="pcm-chaves">${['chegada', 'dado', 'apanhei', ...(semLimite() ? [] : ['pacGrupo']), 'vitimismo', 'fimBaralho'].map(htmlChave).join('')}</div>`}`;
    else if (aba === 'som') palco = `<div class="pcm-cab"><small>Som e ritmo</small><h1>Som e ritmo</h1></div><div class="pcm-passos">${['tempo', 'ritmo', 'som', 'musica'].map(htmlPasso).join('')}</div>
      <div class="pcm-chaves">${htmlChave('telaCheia')}</div>`;
    else if (aba === 'tabuleiro') palco = `<div class="pcm-cab"><small>Tabuleiro</small><h1>Onde a mesa fica</h1><p>Um Lugar com cenário próprio troca o tabuleiro durante o duelo.</p></div>
      <div class="tab-esc pcm-tabs">${['auto', ...ordemTabuleiros()].map(id => { const im = id === 'auto' ? (temaClaro() && CAMPOS.has('mesa-dia') ? 'mesa-dia' : 'mesa') : id;
        return `<button class="${String(cfg.tabuleiro || 'auto') === id ? 'on' : ''}" data-k="tabuleiro" data-v='${JSON.stringify(id)}'><i style="background-image:url('${CAMPOS_PC.has(im) ? urlCampo(im) : urlMini(im)}')"></i><small>${esc(nomeTabuleiro(id))}</small></button>`; }).join('')}</div>`;
    else if (aba === 'fotos') palco = `<div class="pcm-cab"><small>Fotos de perfil</small><h1>Uma foto para cada um</h1><p>Fica guardada só neste computador.</p></div>
      <div class="fotos-perfil pcm-fotos">${NOMES.map(n => `<button class="foto-p" data-foto="${esc(n)}" style="--cor:${COR[n]}"><span class="av">${av(n)}</span><b>${n}</b><small>${FOTOS[n] ? 'trocar' : 'pôr a sua'}</small></button>`).join('')}</div>`;
    return `<div class="pcm">
      <aside class="pcm-lado">
        <header class="pcm-marca"><small>${online ? 'Duelo online' : 'Mesa de teste'}</small><h1>Duelo</h1></header>
        <nav class="pcm-nav">${nav.map(([id, i, t, sub]) => `<button class="${aba === id ? 'on' : ''}" data-aba="${id}"${REDE.sala && id === 'duelo' ? ' disabled' : ''}>${ic(i)}<span><b>${t}</b><small>${esc(sub)}</small></span></button>`).join('')}</nav>
        <footer class="pcm-pe">${pedidoInstalar && !noApp() ? `<button class="pcm-tc pcm-instalar" data-acao="instalar">${ic('baixar')} Instalar o jogo no computador</button>` : ''}${document.documentElement.requestFullscreen ? `<button class="pcm-tc" data-acao="telacheia">${ic('telacheia')} ${document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia'}</button>` : ''}<a class="link" href="../coletanea/">Voltar para a Coletânea</a></footer>
      </aside>
      <section class="pcm-palco" data-aba="${aba}">${palco}</section>
    </div>`;
  }
  /* Online: sem sala, criar ou entrar com o código; na sala, cada um toca no seu nome e quem criou começa. */
  function htmlOnline() {
    const s = REDE.sala, erro = REDE.erro ? `<p class="sala-erro">${esc(REDE.erro)}</p>` : '';
    if (!s) {
      const ocupado = REDE.estado === 'abrindo' || REDE.estado === 'entrando';
      return `<section class="ini-quem sala">
        <p class="sala-nota">Cada um no seu celular, sem precisar estar na mesma rede. Um cria a sala e passa o código para os outros.</p>
        <button class="btn-grande" data-acao="criar-sala" ${ocupado ? 'disabled' : ''}>${REDE.estado === 'abrindo' ? 'Abrindo a sala…' : `${ic('play')} Criar sala`}</button>
        <h2>Ou entre numa sala</h2>
        <div class="sala-entrar"><input id="cod-sala" maxlength="4" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(REDE.codigo || '')}">
          <button class="bt forte" data-acao="entrar-sala" ${ocupado ? 'disabled' : ''}>${REDE.estado === 'entrando' ? 'Entrando…' : 'Entrar'}</button></div>
        ${erro}
      </section>`;
    }
    const nomes = salaJogadores(s), livres = NOMES.filter(n => !s.assentos[n]);
    const lugar = n => {
      const d = s.assentos[n], meu = d === REDE.eu, robo = !d && nomes.includes(n);
      return `<button class="pessoa ${meu ? 'on' : d ? 'ocupado' : robo ? 'robo' : 'livre'}" data-assento="${n}" style="--cor:${COR[n]}" ${d && !meu ? 'disabled' : ''}><span class="av">${av(n)}</span><b>${n}</b><small>${meu ? 'você' : d ? 'chegou' : robo ? 'robô' : 'livre'}</small></button>`;
    };
    const falta = nomes.length < 2 ? 'Precisa de pelo menos 2 jogadores' : s.semLugar ? `Falta ${s.semLugar > 1 ? s.semLugar + ' pessoas escolherem' : 'alguém escolher'} o lugar` : '';
    return `<section class="ini-quem sala">
      <div class="sala-cod"><div><small>Código da sala</small><b>${esc(s.codigo)}</b></div><button class="bt" data-acao="convidar">${REDE.aviso || 'Convidar'}</button></div>
      <h2>Toque no seu nome</h2>
      <div class="quem">${NOMES.map(lugar).join('')}</div>
      <p class="sala-nota">${s.pessoas} ${s.pessoas > 1 ? 'pessoas' : 'pessoa'} na sala${s.jogando ? ' · o duelo está rolando' : ''}</p>
      ${REDE.host && livres.length ? `<h2>Robôs nos lugares livres</h2><div class="seg grande">${Array.from({ length: livres.length + 1 }, (_, k) => `<button class="${(s.robos || 0) === k ? 'on' : ''}" data-robos="${k}">${k}</button>`).join('')}</div>` : ''}
      ${erro}
    </section>
    <div class="comecar">${REDE.host
      ? `<button class="btn-grande" data-acao="comecar-sala" ${falta || s.jogando ? 'disabled' : ''}>${ic('play')} Começar duelo</button><p>${esc(falta || `${nomes.length} jogadores · ${resumoRegras(cfg, nomes.length)}`)}</p>`
      : `<div class="sala-espera">${s.jogando ? 'O duelo já começou sem você.' : 'Esperando quem criou a sala começar…'}</div>`}
      <button class="link sair-sala" data-acao="sair-sala">Sair da sala</button></div>`;
  }
  inicio.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'cod-sala') entrarSala(ev.target.value); });
  inicio.addEventListener('click', ev => {
    const ab = ev.target.closest('[data-aba]');
    if (ab && ab.tagName === 'BUTTON') {
      const id = ab.dataset.aba;
      if (id === 'historia') { irPara('../historia/'); return; }
      if (id === 'cartas') { location.hash = 'cartas'; return; }
      if (id === 'duelo' || id === 'online') { cfg.modo = id === 'online' ? 'online' : 'robos'; REDE.erro = ''; salvarCfg(); }
      abaPc = id; telaInicio(); return;
    }
    if (ev.target.closest('[data-acao="telacheia"]')) { if (document.fullscreenElement) { telaCheiaAuto = false; document.exitFullscreen().catch(() => {}); } else telaCheia(true); setTimeout(telaInicio, 300); return; }
    const md = ev.target.closest('[data-modo]');
    if (md) { if (!md.disabled) { cfg.modo = md.dataset.modo; REDE.erro = ''; salvarCfg(); telaInicio(); } return; }
    const ac0 = ev.target.closest('[data-acao]'), a0 = ac0 && ac0.dataset.acao;
    if (a0 === 'criar-sala') { criarSala(); return; }
    if (a0 === 'entrar-sala') { entrarSala(($('#cod-sala') || {}).value); return; }
    if (a0 === 'sair-sala') { sairSala(); REDE.erro = ''; telaInicio(); return; }
    if (a0 === 'convidar') { convidar(); return; }
    if (a0 === 'comecar-sala') { comecarSala(); return; }
    const as = ev.target.closest('[data-assento]');
    if (as && REDE.sala) {
      const n = as.dataset.assento;
      cfg.eu = n; salvarCfg();
      if (REDE.host) { pegarAssento(REDE.eu, n); mandarSala(); telaInicio(); } else mandar({ t: 'assento', nome: n });
      return;
    }
    const rb = ev.target.closest('[data-robos]');
    if (rb && REDE.host) { REDE.sala.robos = +rb.dataset.robos; mandarSala(); telaInicio(); return; }
    const p = ev.target.closest('[data-passo]');
    if (p) {
      const k = p.dataset.passo, L = OPCOES[k][1], i = L.findIndex(x => String(x[0]) === String(cfg[k]));
      cfg[k] = L[(Math.max(0, i) + +p.dataset.d + L.length) % L.length][0];
      salvarCfg(); aplicarTema(); telaInicio(); return;
    }
    const chip = ev.target.closest('[data-k]');
    if (chip) { cfg[chip.dataset.k] = JSON.parse(chip.dataset.v); salvarCfg(); aplicarTema(); telaInicio(); return; }
    if (ev.target.closest('[data-acao="galeria"]')) { location.hash = 'cartas'; return; }
    if (ev.target.closest('[data-acao="voltar"]')) { location.hash = ''; return; }
    const fp = ev.target.closest('[data-foto]');
    if (fp) { escolherFoto(fp.dataset.foto); return; }
    const gf = ev.target.closest('[data-filtro]');
    if (gf) { filtroGal = gf.dataset.filtro; galeria(); return; }
    const gc = ev.target.closest('[data-gal]');
    if (gc) { verCartaGal(gc.dataset.gal); return; }
    if (ev.target.closest('[data-acao="artes"]')) { $('#arquivo-artes').click(); return; }
    if (ev.target.closest('[data-acao="limpar-artes"]')) { limparArtes().then(telaInicio); return; }
    if (ev.target.closest('[data-acao="instalar"]') && pedidoInstalar) { pedidoInstalar.prompt(); pedidoInstalar.userChoice.finally(() => { pedidoInstalar = null; telaInicio(); }); return; }
    if (ev.target.closest('[data-acao="comecar"]')) { telaCheia(); novoJogo(); }
  });

  /* ================= artes das cartas =================
     As artes vêm com o site, em jogo/artes/ (lista em artes/lista.js, feita por ferramentas/artes_jogo.py).
     Dá também para escolher imagens no aparelho (para testar uma arte nova antes de subir): essas ficam
     guardadas só ali (IndexedDB) e têm prioridade sobre as do site.
     O nome do arquivo liga a arte à carta: 44.jpeg vai para a carta com foto: '44'. */
  const ARTES = new Map();
  const SITE = new Set(window.ARTES_SITE || []);
  const VERSAO = (document.currentScript && document.currentScript.src.split('?v=')[1]) || '';
  const temArte = f => ARTES.has(f) || SITE.has(f);
  // grande: a carta aberta (760 px). Na mesa vai a mini (280 px, reduzida com cuidado pelo artes_jogo.py):
  // encolher a grande 15 vezes numa carta girada ou animada deixava a arte serrilhada.
  const urlArte = (f, grande = true) => ARTES.get(f) || `artes/${grande ? '' : 'mini/'}${f}.jpg?v=${window.ARTES_V || VERSAO}`;
  // v171: a arte de quem ocupa a tela inteira (chefes e Sincros), feita do original pelo artes_jogo.py
  const GRANDES = new Set(window.ARTES_GRANDES || []);
  const urlTela = f => GRANDES.has(f) && !ARTES.has(f) ? `artes/grande/${f}.webp?v=${window.ARTES_V || VERSAO}` : urlArte(f);
  // foto pode ser uma lista: vale a primeira arte que existir (ex.: a arte própria da carta, depois a da foto)
  const fotosDe = c => [].concat(c.foto || []).map(f => String(f).toLowerCase());
  // v151: a cópia marcada pelo motor (Modo História) usa a segunda versão da arte, quando ela já existe
  /* v170 · arte no tamanho certo da casa. No campo inclinado o navegador encolhe a imagem sem suavizar, e a arte ficava serrilhada
     (com a versão grande, pior). Aqui a arte grande é reduzida com cuidado para 1,7x o tamanho em que aparece, uma vez só por tamanho. */
  const NITIDAS = new Map(), nitUlt = new Map(), nitFila = [];
  let nitAtivas = 0;
  function nitFazer() {
    while (nitAtivas < 3 && nitFila.length) {
      const [k, f, w] = nitFila.shift(); nitAtivas++;
      (async () => {
        const bmp = await createImageBitmap(await (await fetch(urlArte(f))).blob(), { resizeWidth: w, resizeQuality: 'high' });
        const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height; cv.getContext('2d').drawImage(bmp, 0, 0); bmp.close();
        const url = URL.createObjectURL(await new Promise(r => cv.toBlob(r, 'image/webp', .93))), im = new Image();
        im.src = url; await im.decode();
        NITIDAS.set(k, { url, im });
        if (!nitUlt.has(f) || nitUlt.get(f).w <= w) nitUlt.set(f, { w, url });
        document.querySelectorAll(`img[data-nit="${k}"]`).forEach(e => { e.src = url; });
      })().catch(() => { }).finally(() => { nitAtivas--; nitFazer(); });
    }
  }
  function nitidez() {
    if (!hist() || AUTO && !/[?&]assistir\b/.test(location.search)) return;
    const L = [...mesa.querySelectorAll('.carta:not(.mini) .c-arte.foto img[data-f]'), ...camada.querySelectorAll('.sobre .carta:not(.z-zoom) .c-arte.foto img[data-f]')].map(e => [e, e.offsetWidth]);
    for (const [e, larg] of L) {
      if (!larg || e.closest('.leitor')) continue;
      const w = Math.min(760, Math.ceil(larg * 1.7 * (devicePixelRatio || 1) / 16) * 16), f = e.dataset.f, k = `${f}@${w}`, N = NITIDAS.get(k);
      e.dataset.nit = k;
      if (N) { if (N.im && e.getAttribute('src') !== N.url) e.src = N.url; }
      else { NITIDAS.set(k, {}); nitFila.push([k, f, w]); }
    }
    nitFazer();
  }
  // a cópia que voa grande (Sincro, por exemplo) usa a arte inteira
  /* v172: trocar o src recarregava a imagem e a carta ficava em branco por alguns quadros bem na hora do voo (a piscada da Sincro).
     Agora a arte inteira entra já decodificada, no lugar da outra: se foi preparada antes, na mesma hora; senão, quando ficar pronta. */
  const artesProntas = new Map();
  function prepararArte(f) {
    const u = f && urlArte(f); if (!u || artesProntas.has(u)) return;
    const p = { im: new Image(), ok: false }; p.im.decoding = 'sync'; p.im.src = u; artesProntas.set(u, p);
    p.im.decode().then(() => { p.ok = true; }, () => artesProntas.delete(u));
    if (artesProntas.size > 8) artesProntas.delete(artesProntas.keys().next().value);
  }
  function arteInteira(g) {
    g.querySelectorAll('.c-arte img[data-f]').forEach(e => {
      const u = urlArte(e.dataset.f), p = artesProntas.get(u), igual = e.getAttribute('src') === u; if (igual && !(p && p.ok)) return; // mesmo com a mesma imagem, a cópia nasce em branco: a preparada entra no lugar
      const troca = n => { for (const a of e.attributes) if (a.name !== 'src' && a.name !== 'data-nit') n.setAttribute(a.name, a.value); e.replaceWith(n); };
      if (p && p.ok) { artesProntas.delete(u); troca(p.im); return; }
      const n = new Image(); n.src = u; n.decode().then(() => { if (e.isConnected) troca(n); }, () => { });
    });
  }
  window.ArteInteira = arteInteira; // os golpes e as cenas também fazem cópias grandes das cartas
  const arteDe = c => (c.arteB && c.fotoB && temArte(String(c.fotoB).toLowerCase()) ? String(c.fotoB).toLowerCase() : null) || (c.fotoH && S && S.historia && temArte(c.fotoH) ? c.fotoH : null) || fotosDe(c).find(temArte) || null;
  let importando = '';
  const bancoArtes = () => new Promise((res, rej) => {
    const q = indexedDB.open('duelo-artes', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('artes');
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
  });
  async function lerArtes() {
    try {
      const db = await bancoArtes();
      await new Promise(res => {
        const st = db.transaction('artes').objectStore('artes'), cur = st.openCursor();
        cur.onsuccess = () => { const c = cur.result; if (!c) return res(); ARTES.set(c.key, URL.createObjectURL(c.value)); c.continue(); };
        cur.onerror = () => res();
      });
    } catch { /* sem IndexedDB: segue com os emojis */ }
  }
  async function reduzir(arq) {
    const bmp = await createImageBitmap(arq), larg = Math.min(420, bmp.width);
    const cv = document.createElement('canvas'); cv.width = larg; cv.height = Math.round(bmp.height * larg / bmp.width);
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    return new Promise(res => cv.toBlob(res, 'image/jpeg', .84));
  }
  async function importarArtes(arqs) {
    const db = await bancoArtes();
    let k = 0;
    for (const a of arqs) {
      k++; importando = `Preparando ${k} de ${arqs.length}…`; if (!inicio.hidden) telaInicio();
      const nome = a.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/^0+(\d)/, '$1');
      try {
        const b = await reduzir(a);
        await new Promise((res, rej) => { const t = db.transaction('artes', 'readwrite'); t.objectStore('artes').put(b, nome); t.oncomplete = res; t.onerror = () => rej(t.error); });
        if (ARTES.has(nome)) URL.revokeObjectURL(ARTES.get(nome));
        ARTES.set(nome, URL.createObjectURL(b));
      } catch (e) { console.warn('arte', a.name, e); }
    }
    importando = '';
  }
  async function limparArtes() {
    if (!confirm('Tirar as artes deste aparelho? As imagens originais continuam onde estavam.')) return;
    const db = await bancoArtes();
    await new Promise(res => { const t = db.transaction('artes', 'readwrite'); t.objectStore('artes').clear(); t.oncomplete = res; t.onerror = res; });
    ARTES.forEach(u => URL.revokeObjectURL(u)); ARTES.clear();
  }
  function htmlArtes() {
    const ids = Object.values(CARTAS), com = ids.filter(arteDe).length;
    return `<h2>Artes das cartas</h2>
      <p class="nota">${importando || `${com} de ${ids.length} cartas com arte.${ARTES.size ? ` ${ARTES.size} imagens escolhidas neste aparelho.` : ''}`}</p>
      <p class="nota">As artes já vêm com o jogo. Para testar uma arte nova antes de subir, escolha a imagem aqui (nome como <b>44.jpeg</b> ou <b>carta-tapuru.jpeg</b>).</p>
      <div class="bts-artes"><button class="bt forte" data-acao="artes">${ic('baixar')} Testar imagens</button>${ARTES.size ? '<button class="bt" data-acao="limpar-artes">Tirar daqui</button>' : ''}</div>`;
  }
  const arquivoArtes = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', multiple: true, id: 'arquivo-artes', hidden: true });
  document.body.append(arquivoArtes);
  arquivoArtes.addEventListener('change', async () => {
    const L = [...arquivoArtes.files]; arquivoArtes.value = '';
    if (L.length) { await importarArtes(L); telaInicio(); }
  });

  /* ================= galeria: todas as cartas, para revisar ================= */
  let filtroGal = 'todas';
  const FILTROS = [
    ['todas', 'Todas', () => true],
    ['parente', 'Personagens', c => c.tipo === 'parente' && !c.fusao],
    ['fusao', 'Fusões', c => c.fusao],
    ['familia', 'Mundo Família', c => !c.mundo && !c.fusao],
    ['fantasia', 'Mundo Fantasia', c => c.mundo === 'fantasia'],
    ['musica', 'Mundo Música', c => c.mundo === 'musica'],
    ['espaco', 'Mundo Espaço', c => c.mundo === 'espaco'],
    ...(ehComputador() ? [['ninja', 'Tema Ninja', c => c.mundo === 'ninja'], ['heroi', 'Tema Heroínas', c => c.mundo === 'heroi']] : []),
    ['truque', 'Truques', c => c.tipo === 'truque' && c.sub !== 'lugar'],
    ['lugar', 'Lugares', c => c.sub === 'lugar'],
    ['equip', 'Equipamentos', c => c.sub === 'equip'],
    ['tema', 'Truques de atributo', c => c.fx === 'buffAttr'],
    ['indireta', 'Indiretas', c => c.tipo === 'indireta'],
    ['semarte', 'Sem arte', c => !arteDe(c)],
    ['efeito', 'Com efeito', c => !!c.hab],
    ['foto', 'Precisa foto', c => c.precisaFoto],
    ...Object.entries(ATRIBUTOS).map(([k, r]) => [k, r, c => c.attr === k || c.alvoAttr === k]),
  ];
  // a galeria mostra as cartas do baralho e também as fusões (que ficam no Cartório, fora do baralho)
  const catalogo = () => ({ ...(ehComputador() ? CARTAS : Object.fromEntries(Object.entries(CARTAS).filter(([, c]) => !(window.MUNDOS_PC || {})[c.mundo]))), ...Object.fromEntries(Object.entries(window.FUSOES || {}).map(([k, v]) => [k, { ...v, fusao: true }])) });
  const cartaGal = id => ({ uid: 'g-' + id, id, ...catalogo()[id], dono: 0, buffAtk: 0 });
  function galeria() {
    mesa.hidden = true; inicio.hidden = false;
    const CARTAS = catalogo();
    const f = (FILTROS.find(x => x[0] === filtroGal) || FILTROS[0])[2];
    const ids = Object.keys(CARTAS).filter(id => f(CARTAS[id]));
    inicio.innerHTML = `
      <div class="gal-topo"><button class="bt" data-acao="voltar">‹ Voltar</button><h1><small>Mesa de teste</small>Todas as cartas</h1></div>
      <div class="gal-filtros">${FILTROS.map(([k, r, fn]) => `<button class="${filtroGal === k ? 'on' : ''}" data-filtro="${k}">${r} <i>${Object.values(CARTAS).filter(fn).length}</i></button>`).join('')}</div>
      <p class="nota">${ids.length} carta${ids.length === 1 ? '' : 's'}. Toque numa carta para ver o texto inteiro.</p>
      <div class="galeria">${ids.map(id => { const c = CARTAS[id]; return `<div class="gal-item" data-gal="${id}">${htmlCarta(cartaGal(id), { solta: true })}
        <small>${c.precisaFoto ? '<b class="sel-foto">precisa foto</b>' : ''}${!arteDe(c) ? '<b class="sel-arte">sem arte</b>' : ''}<span>${esc(arteDe(c) || fotosDe(c)[0] || '—')}</span></small></div>`; }).join('')}</div>`;
    scrollTo(0, 0);
  }
  function verCartaGal(id) {
    const c = catalogo()[id];
    abrirCamada(`<div class="fundo-escuro">${htmlCarta(cartaGal(id), { cls: 'z-zoom', solta: true })}
      <div class="gal-info">Código <b>${esc(id)}</b> · arte ${fotosDe(c).length ? fotosDe(c).map(f => `<b>${esc(f)}</b>${temArte(f) ? ' ✓' : ''}`).join(' ou ') : '<b>nenhuma ainda</b>'}${c.precisaFoto ? ' · precisa de uma foto da história' : ''}</div>
</div>`);
  }
  addEventListener('hashchange', () => {
    const link = /^#sala-([A-Za-z]{4})$/.exec(location.hash);
    if (location.hash === '#cartas') galeria();
    else if (link && mesa.hidden && !REDE.sala) { cfg.modo = 'online'; entrarSala(link[1]); }
    else if (mesa.hidden) telaInicio();
  });

  /* ================= estado ================= */
  // quem está neste celular: 0 na mesa de teste; no duelo online, o lugar desta pessoa na ordem da mesa
  let EU = 0;
  // no computador (fora do online) o campo é o do Master Duel: 5 casas em cima e 5 embaixo; o duelo guarda o número
  const nEspNovo = () => ehComputador() && !(typeof REDE !== 'undefined' && REDE.on) ? 5 : Math.max(3, Math.round((cfg.espacos || 8) / 2));
  function tipoClasse(c) { return c.fusao ? 'fusao' : c.sincro ? 'sincro' : c.sub === 'lugar' ? 'lugar' : c.sub === 'equip' ? 'equip' : c.tipo; }

  function tipoDe(c) {
    return c.ficha ? `Ficha · ${ATRIBUTOS[c.attr] || ''}` : c.fusao ? `Fusão · ${ATRIBUTOS[c.attr] || ''} · ${c.papel}` : c.sincro ? `Sincro · ${ATRIBUTOS[c.attr] || ''} · ${c.juntos ? c.pede.join(' + ') : `${c.pede ? c.pede.join(' + ') : '2'} de ${c.nivel} estrela${c.nivel > 1 ? 's' : ''}`}` : c.tipo === 'parente' ? `${c.especial ? '★ ' : ''}Personagem${c.especial ? ' Especial' : habs(c).length ? ' de Efeito' : ''} · ${ATRIBUTOS[c.attr] || ''} · ${c.papel}` : c.sub === 'lugar' ? `Lugar · ${ATRIBUTOS[c.alvoAttr] || 'todos'}` : c.sub === 'equip' ? 'Truque de Equipamento' : `${c.tipo === 'truque' ? 'Truque' : 'Indireta'} ${c.sub === 'continua' && c.tipo === 'indireta' ? 'Contínua' : SUB[c.sub]}`;
  }
  function textoDe(c) {
    const chama = chamaNomes(c);
    // v166: quem tem até 4 estrelas já entra sem sacrifício; para ele, o que a Invocação Especial poupa é a invocação do turno
    const regraChamado = chama.length ? `<b class="c-chamado">Invocação Especial: com ${esc(chama[0])} no seu campo, ${(c.nivel || 0) >= 5 ? 'entra da mão sem sacrifício e' : 'pode entrar da mão'} sem gastar a invocação do turno.</b> ` : '';
    const regraFusao = c.fusao ? `<b class="c-chamado">${c.uniao ? 'Fusão' : 'Casamento'}: ${c.materiais.map(L => esc(L[0])).join(' + ')}. Não ataca no turno em que entra.</b> ` : '';
    if (S && hist() && window.textoHtml && (c.efeito || c.resumo || habs(c).length)) return regraFusao + regraChamado + textoHtml(c, habs(c)) + (c.sabor ? `<i>${esc(c.sabor)}</i>` : ''); // v171: quando, o que faz e a graça, separados
    const texto = regraFusao + regraChamado + (c.efeito ? esc(c.efeito) : habs(c).length ? habs(c).map(h => esc(h.texto)).join(' ') : c.ficha ? '<b>Ficha.</b> Serve de sacrifício e some quando sai do campo. Não entra em Sincro.' : c.esqueceu ? '<b>Sem efeito.</b>' : '<b>Personagem Normal.</b>') + (c.gatilho ? '' : '') + (c.sabor ? `<i>${esc(c.sabor)}</i>` : '');
    return texto;
  }
  /* computador: a ficha da carta no painel da esquerda, organizada como a do Master Duel:
     nome e atributo em cima; a carta pequena com nível, ATQ e DEF ao lado; a faixa do tipo; o texto */
  // v172: o que quer dizer cada velocidade (no painel da carta e em Regras)
  const VELOCIDADE = { 1: ['só na sua vez', 'Truque normal, Lugar e Equipamento. Você usa na sua vez, e ela não serve para responder a outra carta.'], 2: ['pode responder', 'Truque Rápido e Indireta. Entra no meio da jogada dos outros, em resposta a uma carta de velocidade 1 ou 2.'], 3: ['anula uma carta', 'Indireta que anula uma ativação. Responde a qualquer carta, e só outra de velocidade 3 responde a ela.'] };
  function fichaPc(c) {
    const p = c.tipo === 'parente';
    const st = p ? `<div class="fm-st"><span class="fm-niv">${ic('estrela')}<b>${c.nivel || 0}</b></span><span>${ic('espada')}<b>${atk(c)}</b></span><span>${ic('escudo')}<b>${def(c)}</b></span></div>`
      : `<div class="fm-st"><span class="fm-sub">${ic(c.tipo === 'indireta' ? 'armadilha' : c.sub === 'lugar' ? 'pino' : c.sub === 'equip' ? 'escudo' : c.sub === 'rapida' ? 'raio' : 'magia')}<b>${c.tipo === 'indireta' ? 'Indireta' : 'Truque'}</b></span></div>`;
    return `<div class="ficha-md tp-${tipoClasse(c)}">
      <div class="fm-topo"><b>${esc(c.nome)}</b>${c.attr && ICONES[c.attr] ? `<em class="c-attr at-${c.attr}">${ic(c.attr)}</em>` : ''}</div>
      <div class="fm-meio"><div class="fm-mini">${htmlCarta(c, { cls: 'fm-carta', solta: true })}</div>${st}</div>
      <div class="fm-tipo">[${esc(tipoDe(c)).replace(/ · /g, '/')}]${hist() && !p ? (v => `<span class="fm-vel" title="${VELOCIDADE[v][1]}">Velocidade ${v}: ${VELOCIDADE[v][0]}</span>`)(c.tipo === 'indireta' ? (c.gatilho === 'ativacao' ? 3 : 2) : c.sub === 'rapida' ? 2 : 1) : ''}</div>
      ${marcasDe(c).length ? `<div class="fm-marcas">${marcasDe(c).map(m => `<span class="${m.mau ? 'mau' : ''}">${ic(m.i)}${esc(m.x)}</span>`).join('')}</div>` : ''}<div class="fm-texto">${textoDe(c)}${forcaDe(c)}${citadas(c)}</div>
    </div>`;
  }
  // v171: de onde vem o ATQ que mudou (quem está dando o bônus)
  function forcaDe(c) {
    if (!S || !hist() || c.tipo !== 'parente' || !noCampo(c) || c.moita) return '';
    const L = [['atk', 'ATQ'], ['def', 'DEF']].flatMap(([k, r]) => Motor.partesDe(c, k).map(([de, n]) => `<span class="${n > 0 ? 'mais' : 'menos'}"><b>${n > 0 ? '+' : '−'}${Math.abs(n)} ${r}</b> ${esc(de)}</span>`));
    return L.length ? `<div class="fm-forca"><small>O que mudou nela agora</small>${L.join('')}</div>` : '';
  }
  // v171: as cartas que o texto cita, com miniatura e onde estão. Só nas suas: do adversário seria contar o baralho dele
  function citadas(c) {
    if (!S || !hist() || !window.Baralhos || c.dono !== EU) return '';
    const vistas = new Map();
    for (const p of Baralhos.pede(c.id, { mesa: !S.historia })) if (p.cita) for (const x of S.todas.values()) if (x.dono === EU && x !== c && !x.ficha && CARTAS[x.id] && p.q(CARTAS[x.id])) { if (!vistas.has(x.id)) vistas.set(x.id, []); if (!vistas.get(x.id).includes(x)) vistas.get(x.id).push(x); }
    if (!vistas.size) return '';
    const P = J(EU), onde = x => P.mao.includes(x) ? 'na mão' : P.monstros.includes(x) || P.fundo.includes(x) ? 'no campo' : P.cemiterio.includes(x) ? 'no Cemitério' : P.baralho.includes(x) ? 'no baralho' : 'fora';
    const L = [...vistas.values()].slice(0, 6).map(G => { const n = {}; for (const x of G) n[onde(x)] = (n[onde(x)] || 0) + 1; const a = arteDe(G[0]); return `<div>${a ? `<img src="${urlArte(a, false)}" alt="">` : ''}<span><b>${esc(G[0].nome)}</b>${Object.entries(n).map(([o, k]) => `${k} ${o}`).join(', ')}</span></div>`; });
    return `<div class="fm-cita"><small>Cartas que ela cita</small>${L.join('')}</div>`;
  }
  /* v166 · o que está valendo agora numa carta do campo (presa, com pavio aceso, com hora para sair...): medalhinhas na casa
     dela e, no painel da esquerda, a explicação de cada uma */
  function marcasDe(c) {
    if (!S || !S.nova || !c || c.moita || !(noCampo(c) || J(c.dono).fundo.includes(c))) return [];
    const L = [], t = S.turno, dono = J(c.dono), dele = c.dono === EU ? 'seu próximo turno' : `próximo turno de ${dono.nome}`, mostra = (i, x, mau, n) => L.push({ i, x, mau, n });
    if (c.tipo !== 'parente') { if (c.resta) mostra('ampulheta', `Sai do campo daqui a ${c.resta} turno${c.resta > 1 ? 's' : ''} do adversário.`, false, c.resta); return L; }
    if (c.escudo) mostra('escudo', 'Com escudo: o próximo ataque contra ela para, e o escudo se desfaz.', false);
    if (c.preso >= t) mostra('cadeado', `Presa até o fim do ${c.preso > t + 1 || (c.preso > t && S.vez === c.dono) ? dele : 'turno'}: não ataca, não muda de posição e não usa efeito.`, true);
    if (c.bomba) mostra('bomba', `${S.historia && S.historia.mundo === 'espaco' ? 'Panela no colo' : 'Pavio aceso'}: vai para o Cemitério no fim ${c.bomba.em <= t ? 'deste turno' : `do ${dele}`}, e ${c.dono === EU ? 'você perde' : dono.nome + ' perde'} ${c.bomba.n}.`, true);
    if (c.quebraFim >= t) mostra('ampulheta', `Vai para o Cemitério no fim ${c.quebraFim > t ? 'do próximo turno' : 'deste turno'}.`, true);
    if (c.isca === t || habs(c).some(h => h.quando === 'sempre' && h.fx === 'provoca')) mostra('alvo', 'Chama a briga: o adversário só pode atacar esta carta.', false);
    if (c.meia) mostra('metade', 'Entrou com metade do ATQ e da DEF.', true);
    if (c.esqueceu) mostra('vazio', 'Esqueceu: fica sem efeito enquanto estiver no campo.', true);
    if (c.vinculo && S.todas.get(c.vinculo) && noCampo(S.todas.get(c.vinculo))) mostra('amor', `Amarrada a ${S.todas.get(c.vinculo).nome}: se uma cair, a outra cai junto.`, true);
    if (c.duasTurno === t && !(c.atacou && c.duas)) mostra('dobro', 'Pode atacar duas vezes neste turno.', false);
    if (c.diretoAte === t) mostra('pulo', 'Pode atacar direto neste turno, com metade do ATQ.', false);
    return L;
  }
  const marcasHist = c => { const L = marcasDe(c); return L.length ? `<span class="marcas-h">${L.slice(0, 3).map(m => `<i class="${m.mau ? 'mau' : ''}" title="${esc(m.x)}">${ic(m.i)}${m.n ? `<b>${m.n}</b>` : ''}</i>`).join('')}</span>` : ''; };
  /* v162 · o texto inteiro dentro da carta (computador): mede uma vez, fora da tela, quanto a letra do nome, do tipo e do efeito
     precisa encolher para caber no espaço dela, e guarda. A carta é toda em cqw, então a medida vale em qualquer tamanho.
     No celular nada muda: lá o texto da carta aberta rola com o dedo. */
  let AJUSTES = new Map(), regua = null;
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { AJUSTES = new Map(); });
  function ajusteTexto(c, tipo, texto, grande) {
    const k = (grande ? 'G|' : 'p|') + c.nome + '|' + tipo + '|' + texto; let v = AJUSTES.get(k); if (v) return v;
    if (!regua) { regua = document.createElement('div'); regua.className = 'regua-carta'; regua.setAttribute('aria-hidden', 'true'); }
    if (!regua.isConnected) document.body.append(regua);
    regua.innerHTML = `<div class="carta tp-${tipoClasse(c)}${grande ? ' z-zoom' : ''}" style="--w:400px"><div class="pos"><div class="in"><div class="face frente"><div class="c-topo"><div class="c-nome">${esc(c.nome)}</div></div><div class="c-base"><div class="c-tipo">${tipo}</div><div class="c-texto">${texto}</div></div></div></div></div></div>`;
    const menor = (sel, nome, min, passa) => { const el = regua.querySelector(sel); let f = 1; while (f > min && passa(el)) { f = Math.max(min, f - .04); el.style.setProperty(nome, f.toFixed(2)); } return f < 1 ? ` style="${nome}:${f.toFixed(2)}"` : ''; };
    const alto = el => el.scrollHeight > el.clientHeight + 1;
    v = { n: menor('.c-nome', '--fn', .74, el => el.scrollHeight - el.clientHeight > parseFloat(getComputedStyle(el).lineHeight) * .5), // só quando falta uma linha inteira
       t: menor('.c-tipo', '--fp', .7, el => el.scrollWidth > el.clientWidth), x: menor('.c-texto', '--ft', grande ? .7 : .6, alto) };
    regua.textContent = ''; AJUSTES.set(k, v); return v;
  }
  const SEM_AJUSTE = { n: '', t: '', x: '' };
  function frente(c, grande = false, medida = grande) { // grande: a arte na versão maior; medida: o espaço do texto (o da carta aberta ou o da pequena)
    const tipo = tipoDe(c);
    let nums;
    if (c.tipo === 'parente') {
      const a = atk(c), d = def(c);
      nums = `<div class="c-num"><b class="a ${a > c.atk ? 'up' : a < c.atk ? 'down' : ''}"><small>ATQ</small>${a}</b><i>/</i><b class="d ${d > c.def ? 'up' : d < c.def ? 'down' : ''}"><small>DEF</small>${d}</b></div>`;
    } else {
      nums = `<div class="c-icone">${c.tipo === 'indireta' ? 'Indireta' : c.sub === 'lugar' ? 'Lugar' : c.sub === 'equip' ? 'Equip.' : c.sub === 'rapida' ? 'Rápido' : 'Truque'}</div>`;
    }
    const texto = textoDe(c), aj = S && !mesa.hidden && pc() ? ajusteTexto(c, tipo, texto, medida) : SEM_AJUSTE;
    return `<div class="c-arte ${arteDe(c) ? 'foto' : ''}">${arteDe(c) ? `<img src="${!grande && hist() && nitUlt.has(arteDe(c)) ? nitUlt.get(arteDe(c)).url : urlArte(arteDe(c), grande || hist())}" alt="" draggable="false"${hist() ? ` data-f="${arteDe(c)}"` : ''} decoding="${hist() ? 'sync' : 'async'}"${grande || FOCO[arteDe(c)] ? ` style="${grande ? `background:50% 22%/cover url('${urlArte(arteDe(c), false)}');` : ''}${FOCO[arteDe(c)] ? `--fo:${FOCO[arteDe(c)] * 100}%;--fy:${(0.36 - FOCO[arteDe(c)]) * 100}%` : ''}"` : ''}>` : `<span class="sem-arte">${ic(c.tipo === 'parente' ? 'pessoa' : c.tipo === 'indireta' ? 'armadilha' : c.sub === 'lugar' ? 'pino' : 'magia')}</span>`}${c.attr && ICONES[c.attr] ? `<em class="c-attr at-${c.attr}" title="${ATRIBUTOS[c.attr]}">${ic(c.attr)}</em>` : ''}${c.tipo !== 'parente' ? `<b class="c-selo">${ic(c.tipo === 'indireta' ? 'armadilha' : c.sub === 'lugar' ? 'pino' : c.sub === 'equip' ? 'escudo' : c.sub === 'rapida' ? 'raio' : 'magia')}</b>` : ''}</div>
      <div class="c-topo"><div class="c-nome"${aj.n}>${esc(c.nome)}</div>${c.tipo === 'parente' ? `<div class="c-nivel">${'<i></i>'.repeat(c.nivel)}</div>` : ''}</div>
      <div class="c-base"><div class="c-tipo"${aj.t}>${tipo}</div><div class="c-texto"${aj.x}>${texto}</div>${nums}</div>`;
  }

  function htmlCarta(c, o = {}) {
    const virada = !!o.virada;
    const cls = ['carta', 'tp-' + tipoClasse(c)];
    if (o.cls) cls.push(o.cls);
    if (c.especial) cls.push('especial');
    if (c.fusao) cls.push('fusao');
    if (c.defesa && !o.semPos) cls.push('defesa');
    const ui = S ? S.ui : {};
    if (!o.solta) {
      if (ui.escolha && ui.escolha.uids && ui.escolha.uids.has(c.uid)) cls.push('alvo');
      if (ui.sel === c.uid) cls.push('sel');
      if (ui.descarte && ui.descarte.sel.has(c.uid)) cls.push('marcada');
      if (ui.mira && ui.mira.a === c.uid) cls.push('mirando');
      if (ui.mira && ui.mira.alvo === c.uid) cls.push('mirado');
      if (ui.resposta && ui.resposta.cand.includes(c)) cls.push('responde');
      if (o.pode) cls.push('pode');
      if (o.ativavel) cls.push('ativavel');
      // computador (como no Master Duel): dourado = dá para ativar; azul forte = dá para invocar ou agir;
      // azul fraco = Truque/Equipamento/Lugar que só dá para baixar; sem ação = sem borda
      else if (o.pode && pc()) cls.push(c.tipo !== 'parente' && local(c) === 'mao' ? 'aro-azul-fraco' : 'aro-azul');
    }
    if (virada && o.espiar) cls.push('espiavel');
    // computador: a carta sob o mouse continua levantada quando a mesa se redesenha (antes ela caía e subia de novo)
    let estilo = o.estilo || '';
    if (!o.solta && hovUid === c.uid && pc()) { cls.push('hov'); estilo += hovVars; }
    if (pc() && !o.solta) cls.push(c.dono === EU ? 'aliada' : 'inimiga');
    return `<div class="${cls.join(' ')}" ${o.solta ? '' : `data-uid="${c.uid}"`} data-dono="${c.dono}" data-virada="${virada ? 1 : 0}" ${estilo ? `style="${estilo}"` : ''}>
      <div class="pos" style="transform:${o.pos || NORMAL}"><div class="in" style="transform:${virada ? 'rotateY(180deg)' : 'none'}">
        <div class="face frente">${!virada ? frente(c, /z-zoom/.test(o.cls || '') || (hist() && (o.inteira || /fm-carta/.test(o.cls || ''))), /z-zoom/.test(o.cls || '')) : ''}</div>
        <div class="face verso"></div>
      </div></div></div>`;
  }

  let hovUid = null, hovVars = '';
  // ícone de "carta virada": o verso das cartas (moldura e a estrela), desenhado no mesmo traço dos outros ícones
  const VERSO_IC = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="2.5" width="13" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.2l1.15 3.65L16.8 12l-3.65 1.15L12 16.8l-1.15-3.65L7.2 12l3.65-1.15z" fill="currentColor"/></svg>';
  const rot = i => pc() ? '' : `<i class="rot" title="${i === 'pessoa' ? 'Personagens' : 'Truques, Indiretas, Lugares e Equipamentos'}">${ic(i)}</i>`;
  function slot(c, dono, o = {}) {
    if (!c) { const f = S.ui.filtro, esc_ = f && dono === EU && o.k === f.k && o.fila === f.fila; return `<div class="slot${esc_ ? ' escolhida' : ''}"${o.k != null ? ` data-k="${o.k}"` : ''}${o.fila ? ` data-fila="${o.fila}"` : ''}></div>`; }
    const meu = dono === EU;
    let marca = '';
    if (!c.moita && c.sub === 'lugar' && c.lugar) marca = efsLugar(c).some(h => h.fx === 'combustivel') ? `<em class="cont">${J(c.dono).combustivel || 0} comb.</em>` : `<em class="cont">${(c.contador || 0) % cadaDe(c) || 0}/${cadaDe(c)}</em>`;
    // Equipamento e quem o usa: um elo nos dois (e uma linha entre eles, desenhada em elos())
    if (!c.moita && c.sub === 'equip' && c.equipado && S.todas.get(c.equipado)) marca = `<em class="cont elo" title="Equipado em ${esc(S.todas.get(c.equipado).nome)}">${ELO_IC}</em>`;
    if (c.tipo === 'parente' && !c.moita && J(c.dono).fundo.some(L => L && L.sub === 'equip' && L.equipado === c.uid)) marca += `<em class="cont elo">${ELO_IC}</em>`;
    // na batalha (Atacar ou um ataque acontecendo), cada Personagem mostra um balão com a força que conta agora
    if (pc() && c.tipo === 'parente' && !c.moita) {
      // computador: a força fica sempre embaixo da carta, grande, como os "1000/850" do Master Duel
      const a = atk(c), d = def(c), ca = a > c.atk ? 'up' : a < c.atk ? 'down' : '', cd = d > c.def ? 'up' : d < c.def ? 'down' : '';
      marca += `<em class="forca-md ${c.defesa ? 'def' : 'atq'}"><b class="${ca}">${a}</b><i>/</i><b class="${cd}">${d}</b></em>`;
    } else if (c.tipo === 'parente' && (S.batalha && S.vez === EU || S.ui.mira)) {
      // carta virada não mostra força: ninguém sabe o que tem ali até ela virar
      if (!c.moita) marca += `<em class="balao ${meu ? 'meu' : 'deles'} ${c.defesa ? 'def' : 'atq'}"><small>${c.defesa ? 'DEF' : 'ATQ'}</small>${c.defesa ? def(c) : atk(c)}</em>`;
    }
    if (hist()) marca += marcasHist(c);
    if (hist() && c.escudo && !c.moita) marca += `<span class="escudo-h${escVistos.has(c.uid) ? '' : ' nasce'}" data-esc="${c.uid}"></span>`; // v171: fica até o ataque
    // a casa deita junto com o Personagem em defesa (e levanta quando ele volta ao ataque ou sai)
    const emDef = c.tipo === 'parente' && c.defesa;
    if (emDef) defAgora.add(c.uid);
    const casa = emDef ? `<i class="casa deitada${defAntes.has(c.uid) ? '' : ' mexeu'}"></i>` : defAntes.has(c.uid) ? '<i class="casa mexeu"></i>' : '';
    return `<div class="slot${casa ? ' com-casa' : ''}${emDef ? ' def' : ''}">${casa}${htmlCarta(c, { virada: c.moita, espiar: meu && c.moita, pos: c.defesa ? DEFESA : NORMAL, pode: o.pode && o.pode(c), ativavel: meu && ativavel(c) })}${marca}</div>`;
  }
  const cadaDe = c => Math.min(...efsLugar(c).map(h => h.cada || 1));
  function htmlPac(P) {
    const v = pacVis.has(P.id) ? pacVis.get(P.id) : P.paciencia, pct = pctPac(v);
    return `<div class="pac ${pct <= 30 ? 'baixa' : ''}" data-pac="${P.id}"><b class="trilho"><i style="width:${pct}%"></i></b><span>${Math.max(0, v)}</span></div>`;
  }
  const pctPac = v => Math.max(0, Math.min(100, v / (S.pacInicio || cfg.paciencia) * 100));
  // v161, Modo História: o painel segura o valor antigo até a contagem começar (antes mostrava o valor final, voltava e contava)
  const pacVis = new Map();
  const contando = new Map(); // quem está com o número rodando agora (cada contagem nova assume o lugar da anterior)
  function segurarPac(P, antes) { if (hist() && !contando.has(P.id)) pacVis.set(P.id, antes); }

  function htmlGel(P) {
    const topo = P.cemiterio[P.cemiterio.length - 1];
    // computador: o Cemitério é só uma pilha com o número; as cartas aparecem ao clicar
    if (pc()) return `<div class="gel pilha-gel${P.cemiterio.length ? '' : ' vazia'}" data-acao="cemiterio" data-jog="${P.id}" title="Cemitério">${P.cemiterio.length ? '<i class="pilha-verso gel-verso"></i>' : ''}${ic('cemiterio')}<b>${P.cemiterio.length}</b></div>`;
    return `<div class="gel" data-acao="cemiterio" data-jog="${P.id}">${topo ? htmlCarta(topo, { semPos: true }) : ic('cemiterio')}${P.cemiterio.length ? `<em>${P.cemiterio.length}</em>` : ''}</div>`;
  }
  // Modo História: o campo de cada um vai se desgastando (escurece e racha) conforme ele perde Paciência
  const pacMax = {};
  function desgaste(P) {
    return ''; // v128: tirado a pedido do Carlos (o campo rachando com a perda de Paciência ficou horrível)
    if (!hist()) return '';
    pacMax[P.id] = Math.max(pacMax[P.id] || 0, P.paciencia);
    const d = Math.max(0, Math.min(1, 1 - P.paciencia / (pacMax[P.id] || 1)));
    return ` style="--desg:${d.toFixed(3)}" data-desg="${d >= .7 ? 3 : d >= .45 ? 2 : d >= .2 ? 1 : 0}"`;
  }
  // Modo História: o baralho extra (Sincros e Fusões que ainda não saíram) fica no canto esquerdo, como no Master Duel
  function htmlExtra(P) {
    if (!hist()) return '';
    const n = (P.extra || []).length + (P.cartorio || []).length;
    // v171: acende em dourado quando dá para fazer uma Sincro ou Fusão (pedido do Carlos: saiu do menu da carta do campo)
    const L = P.id === EU && !S.ui.ocupado && !S.fim ? extraPronto(P) : [];
    return `<div class="pilha pilha-extra ${n ? '' : 'vazia'}${L.length ? ' pronta' : ''}" data-acao="extra" data-jog="${P.id}" title="${L.length ? 'Dá para fazer: ' + esc(L.map(F => F.nome).join(', ')) : 'Baralho extra'}">${n ? '<i class="pilha-verso"></i>' : ''}<b>${n}</b><small>Extra</small></div>`;
  }
  function htmlBaralho(P) {
    return `<div class="pilha ${P.baralho.length ? '' : 'vazia'}" data-baralho="${P.id}">${P.baralho.length ? '<i class="pilha-verso"></i>' : ''}<b>${P.baralho.length}</b></div>`;
  }

  const escVistos = new Set();
  // v171: o golpe bateu no escudo do Personagem: ele se parte e some
  function escudoQuebra(c) {
    escVistos.delete(c.uid); const e = mesa.querySelector(`[data-esc="${c.uid}"]`); if (!e) return;
    const r = e.getBoundingClientRect(), k = e.cloneNode(true); k.classList.remove('nasce'); k.classList.add('parte');
    k.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;inset:auto;left:${r.left}px;top:${r.top}px;z-index:296`;
    document.body.append(k); som.mg('barra');
    k.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'scale(1.06)', offset: .25, easing: 'ease-out' }, { opacity: 0, transform: 'scale(1.32)' }], { duration: 620, fill: 'forwards' }).finished.then(() => k.remove(), () => k.remove());
  }
  /* v170 · selos da mesa de 3 ou 4: quantas vezes já apanhou nesta rodada e quem está na frente (a coroa sozinha não dizia nada) */
  function selosMesa(P) {
    if (!quatro() || P.fora || S.fim) return '';
    const n = cfg.apanhei && vivos().length > 2 ? P.atacadoPor.size : 0, prot = n && apanhou(P);
    const quem = n ? [...P.atacadoPor].map(id => id === EU ? 'você' : J(id).nome.split(/[ ,]/)[0]).join(' e ') : '';
    const h = (coroa() === P ? `<span class="selo lider" title="Está na frente: tem a maior Paciência da mesa agora">${ic('coroa')}Na frente</span>` : '')
      + (n ? `<span class="selo apanhou${prot ? ' prot' : ''}" title="${prot ? `Já apanhou de ${esc(quem)}: ninguém mais ataca ${P.id === EU ? 'você' : 'aqui'} até a próxima vez ${P.id === EU ? 'sua' : 'de ' + esc(P.nome.split(/[ ,]/)[0])}` : `Apanhou de ${esc(quem)}. Quem apanha de 2 pessoas diferentes fica protegido até a própria vez`}">${ic('escudo')}${prot && n < 2 ? 'Protegido' : `${prot ? 'Protegido' : 'Apanhou'} ${Math.min(2, n)}/2`}</span>` : '');
    return h && `<span class="selos">${h}</span>`;
  }
  const colsOps = () => deitado() ? S.jogadores.length - 1 : Math.min(2, S.jogadores.length - 1);
  const emFaixas = () => S.jogadores.length > 2 && cfg.layoutOps !== 'grade' && !deitado();
  function htmlOp(P) {
    const ui = S.ui, c = coroa();
    const cls = ['op'];
    if (P.fora) cls.push('fora');
    if (S.vez === P.id) cls.push('davez');
    if (ui.escolha && ui.escolha.jogs && ui.escolha.jogs.has(P.id)) cls.push('alvo');
    return `<div class="${cls.join(' ')}" data-jog="${P.id}" style="--cor:${COR[P.nome]}">
      <div class="op-info"><div class="op-cab"><span class="av">${IM && IM.retrato(P) || (P.fora && !quatro() ? ic('caveira') : av(P.nome))}${c === P && !quatro() ? ic('coroa', 'coroa-av') : ''}</span>
        <div class="op-nome"><b>${esc(P.nome)}${quatro() ? selosMesa(P) : !P.fora && apanhou(P) && vivos().length > 2 ? `<span class="selo">${ic('escudo')}Já apanhou</span>` : ''}${P.fora && cfg.palpiteiro ? '<span class="selo">Palpiteiro</span>' : ''}</b>${htmlPac(P)}</div><button class="op-exp" data-acao="expandir" data-jog="${P.id}" aria-label="Ampliar o campo de ${esc(P.nome)}">${ic('expandir')}</button></div>
      <div class="op-pilhas">
        <div class="op-mao">${P.mao.map(x => htmlCarta(x, { virada: true, cls: 'mini' })).join('')}</div>
        ${pc() ? '' : htmlBaralho(P) + htmlGel(P)}
      </div></div>
      ${quatro() ? `<div class="op-campo pc-campo m4c"><div class="lado lado-gel">${htmlGel(P)}</div><div class="linha l-f">${P.fundo.map(x => slot(x, P.id)).join('')}</div><div class="lado lado-bar">${htmlBaralho(P)}</div><div class="linha l-m">${P.monstros.map(x => slot(x, P.id)).join('')}</div></div>`
        : pc() && outros().length === 1 ? `<div class="op-campo pc-campo md"${desgaste(P)}><div class="lado lado-bar">${htmlBaralho(P)}</div><div class="linha l-f">${P.fundo.map(x => slot(x, P.id)).join('')}</div><div class="lado ${hist() ? 'lado-extra' : 'vazio'}">${htmlExtra(P)}</div><div class="lado lado-gel">${htmlGel(P)}</div><div class="linha l-m">${P.monstros.map(x => slot(x, P.id)).join('')}</div><div class="lado vazio"></div></div>`
        : pc() ? `<div class="op-campo pc-campo"><div class="lado lado-gel">${htmlGel(P)}</div><div class="linha l-f">${P.fundo.map(x => slot(x, P.id)).join('')}</div><div class="lado">${htmlBaralho(P)}</div><div class="linha l-m">${P.monstros.map(x => slot(x, P.id)).join('')}</div></div>`
        : `<div class="op-campo"><div class="linha l-f">${rot('magia')}${P.fundo.map(x => slot(x, P.id)).join('')}</div><div class="linha l-m">${rot('pessoa')}${P.monstros.map(x => slot(x, P.id)).join('')}</div></div>`}
    </div>`;
  }

  function nomeFase() {
    return { compra: 'Comprando', principal: 'Jogando', fim: 'Fim do turno' }[S.fase] || '';
  }

  // computador: o medalhão da vez, como o "Turno 6 · Princ. 1" do Master Duel (azul na sua vez, vermelho na dos outros)
  let medalhaoAntes = '', medalhaoAberto = false;
  function htmlMedalhao(P) {
    const fase = hist() && S.faseHist && !S.fim ? NOME_CURTO[S.faseHist] : S.fim ? 'Fim' : P.id !== EU ? esc(P.nome.split(/[ ,]/)[0]) : S.fase === 'compra' ? 'Compra' : S.fase === 'fim' ? 'Fim' : S.batalha ? 'Batalha' : 'Jogadas';
    const chave = S.volta + fase + P.id, novo = chave !== medalhaoAntes; medalhaoAntes = chave;
    return `<div class="medalhao ${P.id === EU ? 'meu' : 'deles'}${P.id === EU && S.fase === 'principal' && !S.fim ? ' clica' : ''}" data-acao="medalhao"><i class="med-in ${P.id === EU ? 'meu' : 'deles'}${S.batalha && P.id === EU ? ' batalha' : ''}${novo ? ' novo' : ''}" style="--cor:${COR[P.nome]}"><small>Rodada ${S.volta}</small><b>${fase}</b></i></div>`;
  }
  function htmlCentro() {
    const P = J(S.vez);
    if (pc()) {
      // como no Master Duel: os botões do turno saem do medalhão quando você clica nele
      const meu = P.id === EU && S.fase === 'principal' && !S.fim, oc = S.ui.ocupado ? 'disabled' : '';
      if (!meu) medalhaoAberto = false;
      let menu = '';
      if (meu && medalhaoAberto) {
        const atacantes = P.monstros.filter(m => m && !m.moita && !m.defesa && !m.atacou).length;
        const semAtq = semAtaque() ? 'Rodada de chegada' : travaBatalha(P) || (!atacantes ? 'Ninguém pode atacar' : '');
        menu = `<div class="med-menu">${S.batalha
          ? `<button class="med-op" data-acao="jogadas" ${oc}>${ic('magia')}${hist() ? '<span class="mo-txt"><b>Fase principal 2</b><small>Voltar a jogar cartas</small></span>' : '<b>Fase principal</b>'}</button>`
          : `<button class="med-op bat" data-acao="batalha" ${oc || (semAtq ? 'disabled' : '')}>${ic('espada')}<b>Batalha</b>${semAtq ? `<small>${semAtq}</small>` : ''}</button>`}
          <button class="med-op fim" data-acao="encerrar" ${oc}>${ic('fim')}<b>Fim do turno</b></button></div>`;
      }
      return `<div class="med-lugar">${htmlMedalhao(P)}${menu}</div><div class="ativando">${S.centro.map(c => htmlCarta(c)).join('')}</div>`;
    }
    return htmlCentroBase(P);
  }
  function htmlCentroBase(P) {
    // na sua vez, os botões do turno ficam aqui no meio (como no Master Duel): Atacar e Passar a vez
    if (P.id === EU && S.fase === 'principal' && !S.fim) {
      const oc = S.ui.ocupado ? 'disabled' : '';
      const atacantes = P.monstros.filter(m => m && !m.moita && !m.defesa && !m.atacou).length;
      const semAtq = semAtaque() ? 'Rodada de chegada' : travaBatalha(P) || (!atacantes ? 'Ninguém pode atacar' : '');
      return `
      <div class="turno-bts">
        ${S.batalha
          ? `<button class="bt-turno" data-acao="jogadas" ${oc}>${ic('magia')}<small>Jogadas</small></button><div class="vezinfo"><b class="batalha">${ic('espada')} Batalha</b><span>Arraste até o alvo</span></div>`
          : `<button class="bt-turno" data-acao="batalha" ${oc || (semAtq ? 'disabled' : '')} title="${semAtq}">${ic('espada')}<small>Atacar</small></button>${semAtq ? `<span class="sem-atq">${semAtq}</span>` : ''}`}
        <button class="bt-turno" data-acao="encerrar" ${oc}>${ic('fim')}<small>Passar a vez</small></button>
      </div>
      <div class="ativando">${S.centro.map(c => htmlCarta(c)).join('')}</div>`;
    }
    return `
      <div class="vezinfo"><b style="color:${COR[P.nome]}">${P.id === EU ? 'Sua vez' : 'Vez de ' + esc(P.nome)}</b><span>${P.id === EU ? nomeFase() : esc(P.nome) + ' está jogando…'}${semAtaque() ? ' · chegada' : ''}</span>${S.assistindo && eu().fora ? `<button class="bt-placar" data-acao="placar">Ver o placar</button>` : ''}</div>
      <div class="ativando">${S.centro.map(c => htmlCarta(c)).join('')}</div>`;
  }

  function podeAgir(c) {
    if (S.vez !== EU || S.ui.ocupado) return false;
    return S.fase === 'principal' && noCampo(c) && c.dono === EU && !podeAtacar(eu(), c);
  }

  function htmlMeu() {
    const P = eu(), c = coroa();
    const pips = cfg.jogadas && !S.nova ? '<i></i>'.repeat(Math.max(0, cfg.jogadas - S.jogadas)) + '<i class="usada"></i>'.repeat(Math.min(cfg.jogadas, S.jogadas)) : 'sem limite';
    const ui = S.ui;
    return `
      <div class="meu-info ${ui.escolha && ui.escolha.jogs && ui.escolha.jogs.has(EU) ? 'alvo' : ''}" data-jog="${EU}" style="--cor:${COR[P.nome]}">
        <span class="av">${IM && IM.retrato(P) || (P.fora && !quatro() ? ic('caveira') : av(P.nome))}${c === P && !quatro() ? ic('coroa', 'coroa-av') : ''}</span><b>${esc(P.nome)}${quatro() ? selosMesa(P) : !P.fora && apanhou(P) && vivos().length > 2 ? `<span class="selo">${ic('escudo')}Já apanhei</span>` : ''}</b>${htmlPac(P)}
        ${S.vez === EU && !S.nova ? `<span class="pips">Jogadas ${pips}</span>` : ''}
      </div>
      ${pc() ? `<div class="meu-grade md"${desgaste(P)}>
        <div class="lado vazio"></div>
        <div class="linha l-monstros">${P.monstros.map((x, k) => slot(x, EU, { pode: podeAgir, k, fila: 'monstros' })).join('')}</div>
        <div class="lado lado-gel">${htmlGel(P)}</div>
        <div class="lado ${hist() ? 'lado-extra' : 'vazio'}">${htmlExtra(P)}</div>
        <div class="linha l-fundo">${P.fundo.map((x, k) => slot(x, EU, { pode: c => !!(ui.resposta && ui.resposta.cand.includes(c)), k, fila: 'fundo' })).join('')}</div>
        <div class="lado lado-bar">${htmlBaralho(P)}</div>
      </div>` : `<div class="meu-grade">
        <div class="linha l-monstros">${rot('pessoa')}${P.monstros.map((x, k) => slot(x, EU, { pode: podeAgir, k, fila: 'monstros' })).join('')}</div>
        <div class="lado">${pc() ? htmlGel(P) : htmlBaralho(P)}</div>
        <div class="linha l-fundo">${rot('magia')}${P.fundo.map((x, k) => slot(x, EU, { pode: c => !!(ui.resposta && ui.resposta.cand.includes(c)), k, fila: 'fundo' })).join('')}</div>
        <div class="lado">${pc() ? htmlBaralho(P) : htmlGel(P)}</div>
      </div>`}`;
  }

  function htmlMao() {
    const P = eu(), n = P.mao.length - (S.ui.solta ? 1 : 0);
    const mw = parseFloat(mesa.style.getPropertyValue('--mw')) || 80;
    const disp = larguraCol() - 20;
    const passo = n > 1 ? Math.min(mw + 4, (disp - mw) / (n - 1)) : 0;
    const rot = Math.min(5, 28 / Math.max(n, 1));
    const meio = (n - 1) / 2;
    if (pc()) {
      // computador: em fila embaixo, uma sobre a outra, como no Master Duel; o mouse levanta a carta
      const passoH = n > 1 ? Math.min(mw * .9, (larguraCol() - 40 - mw) / (n - 1)) : 0;
      return P.mao.filter(c => c.uid !== S.ui.solta).map((c, k) => {
        const sel = S.ui.sel === c.uid;
        // arco leve: as das pontas giram um pouco e ficam mais baixas, como uma mão de verdade
        const d = k - (n - 1) / 2, giro = Math.max(-12, Math.min(12, d * Math.min(3, 16 / Math.max(n, 1)))), baixa = Math.abs(d) * Math.abs(d) * Math.min(4, mw * .025);
        const pos = `rotate(${giro.toFixed(2)}deg) translateY(${baixa.toFixed(1)}px) translateX(0px) scale(1)`;
        const estilo = `margin-left:${k ? (passoH - mw).toFixed(1) : 0}px;z-index:${sel ? 30 : k + 1}`;
        const pode = S.vez === EU && !S.ui.ocupado && !S.batalha && podeJogarDaMao(c);
        const f = S.ui.filtro, serve = f && pode && (f.fila === 'monstros' ? c.tipo === 'parente' : c.tipo !== 'parente');
        return htmlCarta(c, { pos, estilo, pode: pode && !f, ativavel: pode && !f && ativavel(c), cls: f ? (serve ? 'serve' : 'nao-serve') : '' });
      }).join('');
    }
    if (deitado()) {
      const mh = mw * 1.4, passoV = n > 1 ? Math.min(mh + 4, (VH() - 30 - 12 - mh) / (n - 1)) : 0;
      return P.mao.filter(c => c.uid !== S.ui.solta).map((c, k) => {
        const sel = S.ui.sel === c.uid;
        const pos = `rotate(0deg) translateY(0px) translateX(${sel ? -22 : 0}px) scale(1)`;
        const estilo = `margin-top:${k ? (passoV - mh).toFixed(1) : 0}px;z-index:${sel ? 30 : k + 1}`;
        const pode = S.vez === EU && !S.ui.ocupado && !S.batalha && podeJogarDaMao(c);
        const f = S.ui.filtro, serve = f && pode && (f.fila === 'monstros' ? c.tipo === 'parente' : c.tipo !== 'parente');
        return htmlCarta(c, { pos, estilo, pode: pode && !f, ativavel: pode && !f && ativavel(c), cls: f ? (serve ? 'serve' : 'nao-serve') : '' });
      }).join('');
    }
    return P.mao.filter(c => c.uid !== S.ui.solta).map((c, k, L) => {
      const d = k - (L.length - 1) / 2;
      const lift = S.ui.sel === c.uid ? -22 : 0;
      const pos = `rotate(${(d * rot).toFixed(2)}deg) translateY(${(Math.abs(d) * Math.abs(d) * 1.1 + lift).toFixed(1)}px) scale(1)`;
      const estilo = `margin-left:${k ? (passo - mw).toFixed(1) : 0}px;z-index:${S.ui.sel === c.uid ? 30 : k + 1}`;
      const pode = S.vez === EU && !S.ui.ocupado && !S.batalha && podeJogarDaMao(c);
      const f = S.ui.filtro, serve = f && pode && (f.fila === 'monstros' ? c.tipo === 'parente' : c.tipo !== 'parente');
      return htmlCarta(c, { pos, estilo, pode: pode && !f, ativavel: pode && !f && ativavel(c), cls: f ? (serve ? 'serve' : 'nao-serve') : '' });
    }).join('');
  }

  function htmlBarra() {
    if (S.vez !== EU) {
      const P = J(S.vez);
      return `<div class="aguarde"><span class="av" style="--cor:${COR[P.nome]}">${perfil(P)}</span>${esc(P.nome)} está jogando…</div>`;
    }
    const oc = S.ui.ocupado ? 'disabled' : '';
    let bts = '';
    if (S.fase === 'principal') bts = `<button class="bt forte" data-acao="encerrar" ${oc}><span class="l">Passar a vez ${ic('fim')}</span></button>`;
    const dica = S.fase !== 'principal' ? '' : semAtaque() ? 'Rodada de chegada: sem ataques' : 'Arraste cartas para jogar; toque em Atacar para a Batalha';
    return `<div class="fase"><b>${S.fase === 'principal' ? 'Sua jogada' : nomeFase()}</b>${dica}</div>${bts}`;
  }

  function botao(rot, fn, o = {}) {
    S.ui.botoes.push({ fn, off: o.off });
    return `<button class="bt ${o.cls || ''}" data-btn="${S.ui.botoes.length - 1}" ${o.off ? 'disabled' : ''}><span class="l">${rot}</span>${o.off ? `<span class="motivo">${esc(o.off)}</span>` : ''}</button>`;
  }

  function htmlFolhas() {
    const ui = S.ui;
    let h = '';
    // duelo online: esperando outra pessoa decidir (responder, escolher um alvo, descartar)
    if (ui.esperaRede != null && !S.fim) { const X = J(ui.esperaRede); h += `<div class="espera-rede" style="--cor:${COR[X.nome]}"><span class="av">${av(X.nome)}</span>${esc(X.nome)} está decidindo…</div>`; }
    if (ui.filtro && !ui.escolha && !ui.solta) {
      const n = eu().mao.filter(c => podeJogarDaMao(c) && (ui.filtro.fila === 'monstros' ? c.tipo === 'parente' : c.tipo !== 'parente')).length;
      h += `<div class="dica">${n ? `${n} carta${n > 1 ? 's' : ''} da mão cabe${n > 1 ? 'm' : ''} aqui: toque numa para jogar` : `Nenhuma carta da mão pode ir para ${ui.filtro.fila === 'monstros' ? 'os Personagens' : 'o fundo'} agora`}<button data-acao="cancelar-filtro">Ok</button></div>`;
    }
    if (ui.escolha) {
      // aviso de escolha: a carta que pediu (toque nela para reler), o que fazer e o Cancelar
      const ec = ui.escolha.carta && (ui.escolha.carta.fonte || ui.escolha.carta), ea = ec && arteDe(ec);
      const H = hist(), v = H ? 'Clique' : 'Toque', como = ui.escolha.jogs.size ? `${v} no ${H ? 'painel dele' : 'nome dele na mesa'}` : `${v} na carta que brilha`;
      const tit = H ? ui.escolha.titulo.replace(/ de um adversário/, ' do adversário') : ui.escolha.titulo, des = H && ec && !ea && CH ? CH.icone(ec) : ''; // v163: a habilidade de duelista não é carta, mostra o desenho dela
      h += `<div class="dica escolha">${ec ? `<span class="dica-carta" data-reler="${ec.uid}">${ea ? `<img src="${urlArte(ea, false)}" alt="">` : des}</span>` : ''}<span class="dica-tx"><b>${esc(tit)}</b><small>${ec ? esc(ec.nome) + ' · ' : ''}${como}</small></span>${ui.escolha.cancelavel !== false ? '<button data-acao="cancelar">Cancelar</button>' : ''}</div>`;
    }
    if (ui.resposta && !ui.escolha) {
      const r = ui.resposta, rest = r.ms ? Math.max(0, r.ms - (Date.now() - r.t0)) : 0;
      // a carta que provocou a pergunta, o que está acontecendo, e as suas cartas que podem responder
      const ori = r.origem, um = r.cand.length === 1;
      h += `<div class="folha resposta">
        <div class="r-topo"><span class="r-icone">${ic('raio')}</span><div><b>Quer responder?</b><small>${r.cand.length} carta${um ? '' : 's'} sua${um ? '' : 's'} pode${um ? '' : 'm'} entrar agora</small></div></div>
        ${r.ms ? `<div class="tempo"><i style="animation-duration:${rest}ms"></i></div>` : ''}
        <div class="r-evento">${ori ? `<div class="r-ori">${htmlCarta(ori, { solta: true, virada: false })}</div>` : ''}<p>${esc(r.texto)}</p></div>
        <div class="r-cands">${r.cand.map(c => `<div class="r-cand">${htmlCarta(c, { solta: true })}<div class="txt"><b>${esc(c.nome)}</b><span>${esc(c.tipo === 'parente' ? fonteRapida(c).efeito : c.efeito)}</span></div>${botao(ic('raio') + ' Ativar', () => r.ativar(c), { cls: 'forte especial' })}</div>`).join('')}</div>
        <div class="r-bts">${botao('Deixar passar', () => r.passar(), { cls: 'forte' })}${botao('Não perguntar neste turno', () => r.silenciar(), { cls: 'fino' })}</div>
      </div>`;
    } else if (ui.descarte) {
      const d = ui.descarte;
      const pontos = Array.from({ length: d.n }, (_, i) => `<i class="${i < d.sel.size ? 'on' : ''}"></i>`).join('');
      h += `<div class="folha descarte"><h3>${ic('cemiterio')} Mão cheia</h3><p>Escolha ${d.n} carta${d.n > 1 ? 's' : ''} para o Cemitério. ${hist() ? 'Clique' : 'Toque'} de novo para desmarcar.</p>
        <div class="desc-linha"><span class="desc-pontos">${pontos}<b>${d.sel.size}/${d.n}</b></span>${botao(d.sel.size === d.n ? 'Descartar' : 'Escolha ' + (d.n - d.sel.size), () => d.ok(), { cls: 'perigo', off: d.sel.size !== d.n ? ' ' : '' })}</div></div>`;
    } else if (ui.solta) {
      const c = S.todas.get(ui.solta), P = eu();
      const op = (icone, titulo, sub, fn, off, cls = '') => {
        S.ui.botoes.push({ fn: () => { S.ui.solta = null; fn(); }, off });
        return `<button class="op-solta ${cls}" data-btn="${S.ui.botoes.length - 1}" ${off ? 'disabled' : ''}>${icone === 'baixar' ? '<i class="mini-verso"></i>' : ic(icone)}<b>${titulo}</b><small>${esc(off || sub)}</small></button>`;
      };
      let ops = '';
      if (c.tipo === 'parente') {
        const m = podeInvocar(P, c), t = nTrib(c);
        ops = (chamaNomes(c).length && !podeChamar(P, c) ? op('estrela', 'Invocação Especial', `${quemChama(P, c).nome.split(/[ ,]/)[0]} chama · não gasta a invocação do turno`, () => humanoChamar(c), '', 'forte ativa') : '')
          + op(t ? 'sacrificio' : 'invocar', 'Invocar', t ? `Em ataque · ${t} sacrifício${t > 1 ? 's' : ''}` : 'Em ataque, para cima', () => humanoInvocar(c, false), m, chamaNomes(c).length && !podeChamar(P, c) ? '' : 'forte')
          + op('baixar', 'Baixar', 'Virado, em defesa', () => humanoInvocar(c, true), m);
      } else if (c.tipo === 'indireta') {
        // Indireta não se ativa direto: fica virada esperando a hora de responder
        ops = op('baixar', 'Baixar', 'Fica virada; aparece quando der para responder', () => humanoBaixar(c), podeBaixar(P), 'forte');
      } else {
        ops = op(c.sub === 'equip' ? 'equipar' : 'raio', c.sub === 'lugar' ? 'Jogar Lugar' : c.sub === 'equip' ? 'Equipar' : 'Ativar', c.sub === 'equip' ? 'Num Personagem seu' : 'Usa o efeito agora', () => humanoAtivarMao(c), podeAtivarDaMao(P, c), 'forte ativa')
          + (c.sub === 'equip' ? '' : op('baixar', 'Baixar', c.sub === 'rapida' ? 'Dá para usar até na vez dos outros' : 'Para usar depois', () => humanoBaixar(c), podeBaixar(P)));
      }
      h += `<div class="fundo-solta" data-acao="cancelar-solta"></div><div class="folha solta">
        <div class="solta-carta">${htmlCarta(c)}</div>
        <div class="solta-lado"><h3>${esc(c.nome)}</h3><p>${esc(c.efeito || `ATQ ${atk(c)} / DEF ${def(c)}`)}</p>
        <div class="solta-ops">${ops}</div>
        <button class="bt fino" data-acao="cancelar-solta">Voltar para a mão</button></div></div>`;
    } else if (ui.sel && !ui.escolha) {
      // tocar numa carta só destaca; no campo, aparecem só os botões do que dá para fazer agora
      const c = S.todas.get(ui.sel);
      if (c && c.dono === EU && local(c) !== 'mao') {
        const L = acoesHumano(c).filter(a => !a.off);
        if (L.length) h += `<div class="folha acoes curtas no-alto"><div class="bts">${L.map(a => botao(a.rot || ic(a.ico) + ' ' + a.tit, a.fn, { cls: a.cls })).join('')}</div><small>Toque de novo na carta para ler</small></div>`;
      }
    }
    return h;
  }
  /* fotos de perfil: guardadas neste aparelho (localStorage), uma por jogador */
  let FOTOS = {};
  try { FOTOS = JSON.parse(localStorage.getItem('duelo-fotos') || '{}'); } catch (e) { FOTOS = {}; }
  // foto padrão de cada um: o rosto recortado de uma arte do jogo (jogo/perfis/). Uma foto posta no celular tem preferência.
  const PERFIS = { Carlos: 'perfis/carlos.jpg?v=2', Virna: 'perfis/virna.jpg?v=2', Pedro: 'perfis/pedro.jpg?v=2', Milena: 'perfis/milena.jpg?v=2' };
  const fotoDe = nome => FOTOS[nome] || PERFIS[nome];
  // v162: no Modo História, o retrato é sempre o do personagem (em traje); fora dele, a foto de perfil
  const perfil = (P, jeito) => (IM && IM.retrato(P, jeito)) || av(P.nome);
  const av = (nome, extra = '') => fotoDe(nome) ? `<img src="${fotoDe(nome)}" alt="">` : extra || esc(nome[0]);
  function escolherFoto(nome) {
    const inp = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' });
    inp.onchange = () => {
      const f = inp.files[0]; if (!f) return;
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas'), s = Math.min(img.width, img.height);
        cv.width = cv.height = 128;
        cv.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 128, 128);
        FOTOS[nome] = cv.toDataURL('image/jpeg', .85);
        try { localStorage.setItem('duelo-fotos', JSON.stringify(FOTOS)); } catch (e) {}
        URL.revokeObjectURL(img.src);
        if (S && !mesa.hidden) desenhar(); else telaInicio();
      };
      img.src = URL.createObjectURL(f);
    };
    inp.click();
  }
  const visivelPraMim = c => c.dono === EU || !(c.moita || local(c) === 'mao');

  // celular deitado: adversários à esquerda, o seu lado e a mão à direita
  // mesa deitada: automático (celular deitado), ou fixa pelo menu (Em pé / Deitado; no computador, Deitado vale com a janela larga)
  /* Em pé ou deitado: a mesa obedece ao que você escolheu, na hora, sem depender da rotação do celular.
     Se o celular está numa posição e você escolheu a outra, o jogo gira a página inteira por conta própria (GIRO = ±90°).
     Aí, para o resto do código, a tela "virtual" tem largura e altura trocadas: VW()/VH() e as caixas das peças já vêm nesse sistema. */
  let GIRO = 0;
  const toque_ = matchMedia('(pointer: coarse)');
  const VW = () => GIRO ? innerHeight : innerWidth, VH = () => GIRO ? innerWidth : innerHeight;
  /* Computador: mouse e janela larga. A mesa usa a tela inteira (adversários lado a lado, a mão à direita)
     e ganha um leitor à esquerda, que mostra grande a carta que está sob o mouse. No menu dá para voltar ao jeito do celular. */
  const mouse_ = matchMedia('(pointer: fine)');
  const pc = () => !GIRO && ehComputador();
  // Lei de 20/12/2026: daqui em diante só se mexe no Modo História (Carlos x Virna, 1x1, computador). Tudo novo fica atrás de hist().
  // v167 (26/12/2026): o Carlos pediu a mesa de 3 e 4 pessoas igual ao duelo do Modo História. hist() vale para as duas;
  // quatro() é só a mesa de 3 ou 4, e o que é do capítulo (cenas, selo, habilidades) continua dependendo de S.historia.
  const quatro = () => pc() && !!S && !!S.nova && !S.historia;
  const hist = () => pc() && !!S && (S.historia ? S.jogadores.length === 2 : !!S.nova);
  const campoDe = id => id === EU ? mesa.querySelector('.meu-grade') : mesa.querySelector(`.op[data-jog="${id}"] .op-campo`);
  // de quem a cena fala do outro lado: quem é alvo, quem atacou ou ativou; sem ninguém, você ou quem está na frente
  const rival = (P, ...pistas) => {
    if (S.jogadores.length === 2) return S.jogadores.find(x => x !== P);
    for (const x of pistas) { const D = x && (x.paciencia != null ? x : x.dono != null ? J(x.dono) : null); if (D && D !== P) return D; }
    const M = S.ui && S.ui.mira && S.ui.mira.alvo && S.todas.get(S.ui.mira.alvo); if (M && J(M.dono) !== P) return J(M.dono);
    if (P.id !== EU && !eu().fora) return eu();
    return S.jogadores.filter(x => x !== P && !x.fora).sort((a, b) => b.paciencia - a.paciencia)[0] || S.jogadores.find(x => x !== P);
  };
  const deitado = () => pc() || (cfg.tela === 'deitado' && !document.documentElement.classList.contains('largo') ? (GIRO ? true : innerWidth > innerHeight) : false);
  function aplicarGiro() {
    const jogando = S && !mesa.hidden, telaDeitada = innerWidth > innerHeight;
    // no computador não gira nada: só no celular (toque)
    const g = jogando && toque_.matches && (cfg.tela === 'deitado') !== telaDeitada ? (cfg.tela === 'deitado' ? 90 : -90) : 0;
    const raiz = document.documentElement;
    raiz.style.setProperty('--vw', VW() / 100 + 'px'); raiz.style.setProperty('--vh', VH() / 100 + 'px');
    if (g === GIRO) return;
    GIRO = g;
    if (g) raiz.dataset.giro = g; else delete raiz.dataset.giro;
    raiz.style.setProperty('--vw', VW() / 100 + 'px'); raiz.style.setProperty('--vh', VH() / 100 + 'px');
  }
  // com a página girada, as caixas e os toques vêm no sistema da mesa (não no da tela do celular)
  const caixaReal = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    const r = caixaReal.call(this);
    if (!GIRO) return r;
    return GIRO === 90 ? new DOMRect(r.top, innerWidth - r.right, r.height, r.width) : new DOMRect(innerHeight - r.bottom, r.left, r.height, r.width);
  };
  const ponto = ev => !GIRO ? [ev.clientX, ev.clientY] : GIRO === 90 ? [ev.clientY, innerWidth - ev.clientX] : [innerHeight - ev.clientY, ev.clientX];
  function girarTela() {
    if (S && !mesa.hidden) desenhar();
  }
  // deitado: placar e botões à esquerda (HUD), os campos no meio, a mão empilhada à direita
  /* computador (como no Master Duel): o leitor da carta à esquerda, os botões do turno à direita,
     o campo no meio e a mão embaixo, saindo da borda da tela */
  const HUD = () => pc() ? Math.round(Math.min(300, Math.max(230, VW() * .15))) : 168;
  const DIR = () => pc() ? HUD() : Math.round(Math.min(200, Math.max(150, VW() * .1)));
  const maoCol = () => Math.min(130, Math.max(96, VW() * .14));
  const larguraCol = () => pc() ? VW() - HUD() - DIR() - 32 - 44 : deitado() ? Math.min(VW() - HUD() - maoCol() - 36, 640) : Math.min(VW(), 520, VW() > VH() * .6 ? VH() * .45 : 520);
  const MAO_VIS = .62; // quanto da carta da mão aparece acima da borda de baixo
  // a mão do computador não depende do campo: fica do tamanho de ler, como no Master Duel
  const tres3d = () => document.documentElement.classList.contains('tres');
  const maoPc = () => Math.min(146, Math.max(100, VH() * .13));
  function tamanhos() {
    aplicarGiro();
    const W = larguraCol(), H = VH();
    const era = mesa.classList.contains('deitado'), agora = deitado();
    mesa.classList.toggle('deitado', agora);
    mesa.classList.toggle('pc', pc());
    mesa.classList.toggle('hist', hist());
    mesa.classList.toggle('m4', quatro()); document.body.classList.toggle('mesa-m4', quatro());
    mesa.classList.toggle('tem-sel', hist() && !!S.ui.sel);
    campoEl.classList.toggle('pc', pc());
    document.documentElement.classList.toggle('pc', pc());
    // virou o celular (ou mudou no menu): a mesa entra girando, com um "vush"
    if (era !== agora && mesa.dataset.ja) {
      mesa.animate([{ transform: `rotate(${agora ? 90 : -90}deg) scale(.5)`, opacity: 0, filter: 'blur(8px)' }, { transform: `rotate(${agora ? -6 : 6}deg) scale(1.02)`, opacity: 1, filter: 'blur(0)', offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)' });
      som.voo();
    }
    mesa.dataset.ja = 1;
    const nOps = S.jogadores.length - 1, N = nEsp();
    const faixas = emFaixas();
    // Cada tamanho começa no máximo que cabe na largura; depois tudo encolhe junto até caber na altura.
    // A mão encolhe mais devagar (precisa dar para ler); as fileiras de trás são menores que as da frente.
    // largura do seu campo: ícone da fileira + N casas com 8 px entre elas + a coluna do baralho (70%) + bordas da mesa
    // carta em defesa deita do mesmo tamanho: a casa dela fica 40% mais larga, e a fileira encolhe um pouco para caber
    const deit = P => P.monstros.filter(m => m && m.defesa).length * .4;
    const dMeu = deit(eu()), dOps = Math.max(0, ...outros().map(deit)), No = N + dOps;
    // no computador o seu campo para de crescer antes de espremer o leitor (a carta grande à esquerda, com pelo menos 240 px)
    let fw = Math.min(pc() ? Math.min(tres3d() ? 160 : 132, VH() * (tres3d() ? .13 : .112)) : 76, (W - 36 - N * 8) / (N + 0.7 + dMeu));
    let mw = Math.min(118, W / 3.4);
    // computador com 2 ou 3 adversários: os campos deles usam a largura inteira da tela (em cima dos três blocos)
    const Wo = pc() && nOps > 1 ? VW() - 40 : W;
    mesa.classList.toggle('ops-largo', pc() && nOps > 1);
    let ow = deitado() ? Math.min(pc() ? (nOps === 1 ? 140 : 118) : nOps === 1 ? 62 : 56, ((Wo - (nOps - 1) * (pc() ? 16 : 6)) / nOps - 26 - (pc() ? .8 * 56 : 0) - (N - 1) * (nOps === 1 ? 10 : 4)) / (No + (pc() ? .8 : 0)))
      : nOps === 1 ? Math.min(60, (W - 20 - 12 - (N - 1) * 10) / No)
      : faixas ? Math.min(66, (W - 12 - 12 - 80 - 6 - 12 - (N - 1) * 4) / No)
      : Math.min(52, ((W - 12 - (colsOps() - 1) * 6) / colsOps() - 8 - 12 - (N - 1) * 4) / No);
    const altCampo = () => ow * 1.4 * (pc() ? 2 : 1.62) + 4; // a fileira de trás dos adversários é menor (62%)
    const linOps = Math.ceil(nOps / colsOps());
    const altOps = () => pc() ? altCampo() + 66 : deitado() ? altCampo() + 30 + 10 : faixas ? nOps * (altCampo() + 12) + (nOps - 1) * 5 : linOps * (altCampo() + ow * .55 * 1.4 + 48) + (linOps - 1) * 6;
    for (let k = 0; k < 60; k++) {
      // Modo História: os dois campos do mesmo tamanho (como no Master Duel) e uma linha de 50 px entre eles
      if (hist() && !quatro()) { ow = fw; const tot = 40 + 66 + 2 * (fw * 1.4 * 2 + 16) + 50 + maoPc() * 1.4 * MAO_VIS + 10; if (tot <= H) break; fw *= .97; continue; }
      if (deitado()) {
        // altura: topo + adversários + o seu campo (Personagens e fundo); a mão fica na coluna da direita
        // no computador ainda entra a faixa dos botões do turno, entre os adversários e o seu campo
        // no computador a mão fica embaixo do seu campo; aparece só a parte de cima das cartas (MAO_VIS)
        // com a mesa 3D, a fileira de perto aparece maior (perspectiva): conta um pouco a mais de altura
        const tot = pc() ? 40 + 30 + (altOps() + (fw * 1.4 * 2 + 16)) * (tres3d() ? 1.02 : 1) + maoPc(fw) * 1.4 * MAO_VIS + 4 : 30 + altOps() + 10 + (fw * 1.4 * 1.7 + 16) + 6;
        if (tot <= H) break;
        // no computador o seu campo fica maior que o dos adversários (como no Master Duel): encolhe primeiro o deles
        if (pc() && ow > fw * .78) ow *= .97; else if (fw > ow * 1.15) fw *= .97; else { fw *= .97; ow *= .975; }
        continue;
      }
      const tot = 34 + altOps() + (fw * .62 * 1.4 + 12) + (fw * 1.4 * 1.7 + 58) + (mw * 1.4 + 30) + 8;
      if (tot <= H) break;
      fw *= .97; ow *= .975; mw *= .985;
    }
    if (pc()) {
      // como no Master Duel: o campo do adversário um pouco menor que o seu (fica "mais longe")
      // (com a mesa 3D a perspectiva já deixa o de longe menor)
      // v136: no Modo História as casas ficam 10% menores, para sobrar distância entre os campos e até a mão (como no MD)
      // v141: o Carlos ainda achou o tabuleiro com muito zoom: as casas ficam 20% menores que o que cabe
      if (quatro()) {
        // v167: três campos inteiros em cima (casas 8 cartas de largura mais a coluna das pilhas) e o seu embaixo, do tamanho do Master Duel
        const alt = VH() - 92 - maoPc() * .78, larg = (VW() - 32 - (nOps - 1) * 20) / nOps;
        ow = Math.min((larg - 58) / 8, // v172: casas mais estreitas e cartas ~20% maiores nos campos deles
           alt * .118, VH() * .086);
        fw = Math.min(VH() * .0986, (alt - ow * 3.2 - 84) / 3.2, (VW() - 420) / 9.2);
        mesa.classList.toggle('m4-2', nOps === 2);
      }
      else if (hist()) {
        // v142: carta do tamanho da do Master Duel em tela cheia (71 px de largura em 720 px de altura), sem passar da tela:
        // os dois campos ocupam ~8,9 cartas de altura; a mão pode cobrir um pouco a fileira de trás (como no MD)
        const caber = (VH() * .9 - maoPc() * 1.4 * MAO_VIS) / 8.54;
        fw = Math.min(VH() * .0986, caber, (VH() * .92 - 163 - maoPc() * .7) / 6.4, (VW() - 420) / 9.2); ow = fw; // v162: em janela baixa, pelo menos metade da carta da mão aparece
      }
      else if (nOps === 1) ow = Math.min(ow, fw * (tres3d() ? 1 : .86));
      mw = maoPc(fw);
      mesa.style.setProperty('--hud', HUD() + 'px');
      mesa.style.setProperty('--dir', DIR() + 'px');
      // o leitor: o maior que couber na coluna, acima do seu placar e deixando um pouco de histórico embaixo
      // a carta grande (só ao clicar): no canto de cima à esquerda, por cima da mesa, sem cobrir a sua Paciência
      mesa.style.setProperty('--lw', Math.max(200, Math.min(380, VW() * .22, (H - 52 - 150) / 1.4)).toFixed(0) + 'px');
    } else if (deitado()) mw = maoCol() - 14;
    mesa.style.setProperty('--fw', fw.toFixed(1) + 'px');
    mesa.style.setProperty('--mw', mw.toFixed(1) + 'px');
    mesa.style.setProperty('--ow', ow.toFixed(1) + 'px');
  }

  /* ---------- leitor (computador): a carta sob o mouse aparece grande, com o texto inteiro ---------- */
  let leitorUid = null;
  function lerCarta(uid, de) {
    const L = mesa.querySelector(':scope > .leitor > .leitor-c');
    if (!L) return;
    const c = uid && S.todas.get(uid);
    if (!c || !visivelPraMim(c)) {
      L.parentElement.classList.remove('aberto');
      // computador: a carta some deslizando (o conteúdo fica até o fim da saída)
      if (pc()) { L.dataset.uid = ''; return; }
      if (L.dataset.uid === '') return;
      L.dataset.uid = '';
      L.innerHTML = `<div class="leitor-vazio">${ic('olho')}<b>Passe o mouse numa carta</b><span>Ela aparece aqui, grande, com o texto inteiro. Clique para jogar.</span></div>`;
      return;
    }
    if (L.dataset.uid === uid && L.dataset.v === String(S.log.length)) return;
    const troca = L.dataset.uid !== uid, ficha = pc() ? fichaPc(c) : '';
    L.dataset.uid = uid; L.dataset.v = S.log.length;
    if (hist() && !troca && L.ficha === ficha) return; // v169: nada mudou na carta
    L.ficha = ficha;
    L.innerHTML = pc() ? ficha : htmlCarta(c, { cls: 'z-zoom leitor-carta', solta: true });
    posLeitor(); caberFicha(L);
    const abriu = !L.parentElement.classList.contains('aberto');
    L.parentElement.classList.add('aberto');
    if (!troca) return;
    const novo = L.firstElementChild, r = novo.getBoundingClientRect();
    if (de && de.width && pc()) {
      // computador: a carta grande sai de onde você clicou e cresce até o lugar dela
      const dx = de.left - r.left, dy = de.top - r.top, k = de.width / r.width;
      novo.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k})`, transformOrigin: '0 0', opacity: .4 }, { transform: 'none', transformOrigin: '0 0', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.85,.25,1)' });
    } else novo.animate([{ opacity: 0, transform: abriu ? 'translateX(-24px) scale(.96)' : 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)' });
  }
  // v162: a letra do painel diminui aos poucos até o texto inteiro caber (só rola se nem na menor letra couber)
  function caberFicha(L) {
    const t = L.querySelector('.fm-texto'); if (!t) return;
    t.style.fontSize = ''; let f = parseFloat(getComputedStyle(t).fontSize) || 16;
    while (f > 12.5 && t.scrollHeight > t.clientHeight + 1) { f -= .5; t.style.fontSize = f + 'px'; }
    const n = L.querySelector('.fm-topo b'); if (n) { n.style.fontSize = ''; let g = parseFloat(getComputedStyle(n).fontSize) || 20; while (g > 14 && n.scrollWidth > n.clientWidth + 1) { g -= 1; n.style.fontSize = g + 'px'; } }
  }
  // computador: a carta grande fica no espaço livre à esquerda do seu campo, entre os adversários e a sua Paciência
  function posLeitor() {
    const lt = mesa.querySelector(':scope > .leitor');
    if (!lt || !pc()) return;
    const ops = mesa.querySelector(':scope > .ops'), meu = mesa.querySelector('.meu-grade'), info = mesa.querySelector('.meu-info');
    if (!ops || !meu || !info) return;
    const ro = ops.getBoundingClientRect(), rm = meu.getBoundingClientRect(), ri = info.getBoundingClientRect();
    const topo = ro.bottom + 14, base = ri.top - 14, livre = rm.left - 40;
    // painel do Master Duel: encostado à esquerda, alto, do topo até perto da sua Paciência
    const topoPc = S.jogadores.length === 2 ? 76 : topo; // 1x1: logo abaixo do menu, como no Master Duel; com mais gente, abaixo dos adversários
    // v137: no Modo História o painel é mais largo (o Carlos pediu), como o do Master Duel, que passa por cima da beira do campo
    const w = hist() ? Math.max(264, Math.min(350, innerWidth * .2)) /* v169: ele achou 430 largo demais */ : Math.max(240, Math.min(400, livre, innerWidth * .21)), h = Math.max(320, base - topoPc);
    lt.style.setProperty('--lw', w.toFixed(0) + 'px');
    lt.style.setProperty('--lh', h.toFixed(0) + 'px');
    lt.style.left = '16px';
    lt.style.top = topoPc + 'px';
  }
  mesa.addEventListener('pointerover', ev => {
    if (!S || !pc() || true) return; // como no Master Duel: a carta grande só aparece ao clicar
    const el = ev.target.closest('.carta[data-uid]');
    if (!el || el.closest('.leitor')) return;
    const c = S.todas.get(el.dataset.uid);
    if (!c || !visivelPraMim(c)) return;
    leitorUid = c.uid;
    lerCarta(c.uid);
  });

  let defAntes = new Set(), defAgora = new Set();
  function desenhar() {
    S.ui.botoes = [];
    defAgora = new Set();
    tamanhos();
    const ops = outros();
    const tinha = new Set([...mesa.querySelectorAll(':scope > .folha, :scope > .dica')].map(e => e.className));
    const tinhaBalao = !!mesa.querySelector('.balao');
    const ltFica = hist() && mesa.querySelector(':scope > .leitor'); // v169: o painel da carta não é refeito a cada desenho (ele piscava)
    if (S.ui.sel && hist() && local(S.todas.get(S.ui.sel) || {}) !== 'mao') S.ui.sel = null;
    mesa.innerHTML = `
      ${pc() ? `<button class="md-engr" data-acao="menu" aria-label="Menu">${ic('engrenagem')}</button>
      <nav class="md-dock"><button data-acao="log" aria-label="Histórico do duelo">${ic('lista')}</button></nav>` : ''}
      <header class="j-topo"><button class="j-menu" data-acao="menu" aria-label="Menu">${ic('menu')}</button>${pc() ? '' : `<button class="j-tema" data-acao="tema" aria-label="Tema">${ic(cfg.tema === 'claro' ? 'lua' : 'sol')}</button>`}
        <div class="j-log" data-acao="log">${esc(S.log[S.log.length - 1] || '')}</div><div class="j-volta">Rodada ${S.volta}</div></header>
      <section class="ops n${ops.length} ${emFaixas() ? 'faixas' : ''}">${ops.map(htmlOp).join('')}</section>
      <section class="centro">${htmlCentro()}</section>
      <section class="meu${S.vez === EU && !S.fim ? ' davez' : ''}">${htmlMeu()}</section>
      <section class="mao">${htmlMao()}</section>
      ${pc() ? `<section class="leitor${leitorUid ? ' aberto' : ''}"><div class="leitor-c"></div></section>` : ''}
      ${hist() ? `<div class="hist-turno ${S.vez === EU ? 'meu' : 'deles'}" style="--cor:${COR[J(S.vez).nome]}">${quatro() ? `<i class="ht-av">${perfil(J(S.vez))}</i>` : ''}<small>Turno</small><b>${S.volta}</b><span>${S.vez === EU ? 'Sua vez' : (quatro() ? 'Vez de ' : '') + esc(J(S.vez).nome.split(/[ ,]/)[0])}</span></div>${CH ? CH.html() : ''}` : ''}
      ${quatro() && S.assistindo && eu().fora ? '<button class="bt-placar" data-acao="placar">Ver o placar</button>' : ''}
      ${htmlFolhas()}`;
    if (ltFica) { const n = mesa.querySelector(':scope > .leitor'); if (n) { n.replaceWith(ltFica); ltFica.classList.toggle('aberto', !!leitorUid); } }
    mesa.querySelectorAll(':scope > .folha, :scope > .dica').forEach(e => { if (tinha.has(e.className)) e.classList.add('ja'); });
    mesa.classList.toggle('balao-ja', tinhaBalao);
    defAntes = defAgora;
    mesa.classList.toggle('escolhendo', !!(S.ui.escolha && S.ui.escolha.uids && S.ui.escolha.uids.size));
    aproveitarSobra();
    atualizarCampo();
    elos();
    lerCarta(leitorUid);
    if (hist()) manterFlut(); else if (pc()) posFlut();
    if (hist()) { for (const c of S.todas.values()) c.escudo ? escVistos.add(c.uid) : escVistos.delete(c.uid); linhaHist(); nitidez(); rachasHist(); if (CH) CH.depois(); }
    // o aviso de escolha fica na faixa do meio (Atacar / Passar a vez): em cima ele cobria a barra do adversário
    const dq = mesa.querySelector('.dica.escolha'), ce = mesa.querySelector('.centro');
    if (dq && ce && !mesa.classList.contains('deitado')) { const r = ce.getBoundingClientRect(), m = mesa.getBoundingClientRect(); dq.style.top = (r.top + r.height / 2 - (getComputedStyle(mesa).transform !== 'none' ? m.top : 0)) + 'px'; dq.classList.add('no-meio'); }
  }

  /* ---------- o campo: a mesa da sala de jantar; um Lugar para cima troca o cenário (como Campo no Master Duel) ---------- */
  const campoEl = document.createElement('div');
  campoEl.className = 'campo-bg';
  document.body.prepend(campoEl);
  const CAMPOS = new Set(window.CAMPOS_SITE || ['mesa']);
  // no computador, a versão larga (16:9) do cenário quando existe: a de celular em pé fica borrada esticada na tela larga
  const CAMPOS_PC = new Set(window.CAMPOS_PC || []);
  const urlCampo = id => `campos/${pc() && CAMPOS_PC.has(id) ? 'pc/' : ''}${id}.jpg?v=${window.CAMPOS_V || VERSAO}`;
  const urlMini = id => `campos/mini/${id}.jpg?v=${window.CAMPOS_V || VERSAO}`;
  // sem Lugar: o tabuleiro escolhido no menu; no automático, a mesa da sala (de dia no tema claro)
  const CASA_TEMA = { ninja: 'ninVila', heroi: 'herCidade' }; // v171: os temas novos começam no lugar deles
  const campoPadrao = () => S && quatro() && (!cfg.tabuleiro || cfg.tabuleiro === 'auto') && CAMPOS.has(CASA_TEMA[cfg.mundo]) ? urlCampo(CASA_TEMA[cfg.mundo]) : urlCampo(cfg.tabuleiro && cfg.tabuleiro !== 'auto' && CAMPOS.has(cfg.tabuleiro) ? cfg.tabuleiro
    : temaClaro() && CAMPOS.has('mesa-dia') ? 'mesa-dia' : 'mesa');
  let campoAtual = null, IM = null; // IM: imersão do Modo História (imersao-historia.js), ligada mais abaixo
  function trocarCampo(url, lugar) {
    if (url === campoAtual) return;
    const primeiro = !campoAtual;
    campoAtual = url;
    if (!primeiro && S && hist()) { // v169: o cenário novo só entra depois de carregado, por cima do velho (que sumia na hora e a tela piscava)
      const im = new Image(); im.src = url;
      (im.decode ? im.decode() : Promise.resolve()).catch(() => { }).then(() => {
        if (campoAtual !== url) return;
        const n = document.createElement('i'), velhas = [...campoEl.children];
        n.className = 'campo-img' + (lugar ? ' cenario' : ''); n.style.backgroundImage = `url("${url}")`;
        velhas.forEach(v => v.classList.add('troca'));
        campoEl.append(n);
        n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: 'ease-in-out' }).finished.then(() => { velhas.forEach(v => v.remove()); campoEl.style.setProperty('--fundo', `url("${url}")`); }, () => { });
      });
      return;
    }
    const nova = document.createElement('i');
    nova.className = 'campo-img' + (lugar ? ' cenario' : '');
    nova.style.backgroundImage = `url("${url}")`;
    campoEl.style.setProperty('--fundo', `url("${url}")`);
    campoEl.append(nova);
    if (primeiro) return;
    nova.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'ease-out' })
      .finished.then(() => { while (campoEl.children.length > 1) campoEl.firstElementChild.remove(); }, () => {});
  }
  const CENARIO_LUGAR = { fantTaverna: 'historia-taverna', fantMasmorra: 'historia-masmorra', espPonte: 'espaco-ponte', espEstacao: 'espaco-cantina' };
  function atualizarCampo() {
    if (!S || mesa.hidden) { trocarCampo(campoPadrao(), null); if (IM) IM.ambiente(''); return; }
    // v161, Modo História: o Lugar da história também troca o cenário (a Taverna leva o duelo para a taverna)
    const idCampo = c => hist() && CENARIO_LUGAR[c.id] || c.id;
    const vivos = S.jogadores.flatMap(P => P.fundo.filter(c => c && c.sub === 'lugar' && !c.moita && CAMPOS.has(idCampo(c))));
    S.lugaresVistos = S.lugaresVistos || new Set();
    const novo = vivos.find(c => !S.lugaresVistos.has(c.uid));
    vivos.forEach(c => S.lugaresVistos.add(c.uid));
    const L = novo || vivos.find(c => c.uid === S.campoUid) || vivos[vivos.length - 1] || null;
    S.campoUid = L ? L.uid : null;
    // só Lugar com cenário próprio (jogo/campos/<código>.jpg) troca o tabuleiro
    // Modo História: sem Lugar no campo, o tabuleiro é o cenário do capítulo
    const hc0 = S.historia && S.historia.cenario, hc = hc0 && (hc0.includes('/') ? hc0 : urlCampo(hc0));
    trocarCampo(L ? urlCampo(idCampo(L)) : hc || campoPadrao(), L || hc ? 'cenario' : null);
    if (IM && hist()) { const id = L ? idCampo(L) : hc0 || ''; const muda = () => { mesa.dataset.lugar = id; IM.ambiente(id); }; if (mesa.dataset.lugar == null || mesa.dataset.lugar === id) muda(); else { clearTimeout(atualizarCampo.t); atualizarCampo.t = setTimeout(() => { if (S && S.campoUid === (L ? L.uid : null)) muda(); }, 700); } IM.carregar(); IM.climax(); }
    if (novo && !(hist() && MH)) setTimeout(() => faixa(`Campo: ${L.nome}`, `${J(L.dono).nome} mudou o lugar do duelo`, COR[J(L.dono).nome]), 50);
  }

  /* A conta de tamanhos() é aproximada: o espaço que sobrar no meio vai para os campos dos adversários. */
  function aproveitarSobra() {
    const ce = mesa.querySelector('.centro'), nOps = S.jogadores.length - 1;
    if (!ce || !nOps || deitado()) return;
    const fw = parseFloat(mesa.style.getPropertyValue('--fw')), ow = parseFloat(mesa.style.getPropertyValue('--ow'));
    const sobra = ce.getBoundingClientRect().height - (fw * .62 * 1.4 + 12) - 6;
    if (sobra < 6) return;
    const porOw = emFaixas() ? nOps * 1.4 * 1.62 : Math.ceil(nOps / colsOps()) * 1.4 * (1.62 + .55);
    const W = larguraCol(), N = nEsp(), No = N + Math.max(0, ...outros().map(P => P.monstros.filter(m => m && m.defesa).length * .4));
    const teto = nOps === 1 ? (W - 32 - (N - 1) * 10) / No : emFaixas() ? (W - 122 - (N - 1) * 4) / No : ((W - 12 - (colsOps() - 1) * 6) / colsOps() - 20 - (N - 1) * 4) / No;
    // folga: só muda o tamanho quando a diferença passa de 8% (a sobra varia a cada desenho com o texto do meio)
    let novo = Math.min(teto, ow + sobra / porOw);
    if (owFixo && novo <= teto + .5 && Math.abs(novo - owFixo) / owFixo < .08) novo = Math.min(owFixo, teto);
    owFixo = novo;
    mesa.style.setProperty('--ow', novo.toFixed(1) + 'px');
  }
  let owFixo = null;

  /* ---------- animação FLIP: cada carta voa de onde estava para onde foi ---------- */
  /* ================= sons: feitos na hora pelo Web Audio (sem arquivos para baixar) ================= */
  const irPara = url => (window.irPara ? window.irPara(url) : (location.href = url));
  const som = (() => {
    let ctx = null, ruido = null;
    const pronto = () => cfg.som === false ? null : abrirCtx();
    const abrirCtx = () => {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
      if (ctx.state === 'suspended') ctx.resume();
      if (!ruido) { ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      return ctx;
    };
    /* celular: o áudio só destrava dentro de um toque (no iPhone, no fim do toque), e o modo silencioso do iPhone
       corta o Web Audio se a página não disser que toca "mídia". Tenta em todo toque até destravar de vez. */
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    const destravar = () => {
      const c = abrirCtx();
      if (!c) return;
      if (cfg.som !== false && cfg.adversarios > 1 && ehComputador()) carregarAmostras(c); // v173: adianta os sons já no menu
      if (c.state !== 'running') { c.resume().then(() => { if (musicaQuer) musica.tocar(musicaQuer); }).catch(() => { }); }
      // um som mudo bem curto, tocado dentro do toque, é o que o Safari pede para liberar
      try { const b = c.createBufferSource(); b.buffer = c.createBuffer(1, 1, 22050); b.connect(c.destination); b.start(0); } catch (e) { }
      if (c.state === 'running') { ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => removeEventListener(ev, destravar, true)); if (musicaQuer) musica.tocar(musicaQuer); }
    };
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, destravar, true));

    /* ---------- música de fundo: gerada na hora, bem baixinha, com o clima de cada mundo ---------- */
    let musicaQuer = null;
    const NOTA = n => 440 * Math.pow(2, (n - 69) / 12);
    // escala (MIDI), acordes (graus da escala), andamento, timbre do sino e do fundo
    const TEMAS = {
      familia:  { esc: [60, 62, 64, 65, 67, 69, 71], acordes: [0, 5, 3, 4], bpm: 68, sino: 'triangle', pad: 'sine', luz: 1500 },   // caixinha de música, Dó maior
      fantasia: { esc: [62, 64, 65, 67, 69, 71, 72], acordes: [0, 6, 5, 6], bpm: 62, sino: 'triangle', pad: 'triangle', luz: 1100, harpa: true }, // Ré dórico, harpa
      musica:   { esc: [65, 67, 69, 70, 72, 74, 76], acordes: [0, 2, 1, 4], bpm: 74, sino: 'sine', pad: 'sine', luz: 1800, setima: true }, // Fá maior com sétimas, piano elétrico
      espaco:   { esc: [57, 60, 62, 64, 67, 69, 72], acordes: [0, 3, 1, 4], bpm: 52, sino: 'sine', pad: 'sine', luz: 900, longe: true },  // Lá menor pentatônico, flutuando
    };
    let mus = null;
    const musica = {
      tocar(mundo) {
        musicaQuer = mundo;
        const c = abrirCtx();
        if (!c || cfg.musica === false || c.state !== 'running') return;
        if (mus && mus.mundo === mundo) return;
        musica.parar(true);
        if (pc()) { trilhaPc(c, mundo); return; }
        const T = TEMAS[mundo] || TEMAS.familia;
        const mestre = c.createGain(); mestre.gain.setValueAtTime(0.0001, c.currentTime); mestre.gain.exponentialRampToValueAtTime(Math.max(.0002, .055 * volHist('volMusica')), c.currentTime + 3);
        const filtro = c.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = T.luz;
        // eco suave (dá o "espaço" sem pesar)
        const eco = c.createDelay(1.5), volta = c.createGain(), molhado = c.createGain();
        eco.delayTime.value = 60 / T.bpm * .75; volta.gain.value = T.longe ? .45 : .3; molhado.gain.value = .35;
        filtro.connect(mestre); filtro.connect(eco); eco.connect(volta).connect(eco); eco.connect(molhado).connect(mestre); mestre.connect(c.destination);
        const nota = (t, n, dur, vol, tipo, ataque) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = tipo; o.frequency.value = NOTA(n);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          o.connect(g).connect(filtro); o.start(t); o.stop(t + dur + .05);
        };
        const grau = (k, oit = 0) => T.esc[((k % 7) + 7) % 7] + 12 * (oit + Math.floor(k / 7));
        const beat = 60 / T.bpm;
        let prox = c.currentTime + .3, compasso = 0, ultima = 2;
        const agendar = () => {
          while (prox < c.currentTime + 1.2) {
            const r = T.acordes[compasso % T.acordes.length], bar = beat * 4;
            // fundo: o acorde segurado, entrando devagar
            [0, 2, 4].concat(T.setima ? [6] : []).forEach(k => nota(prox, grau(r + k, -1), bar + 1.2, T.longe ? .05 : .035, T.pad, T.longe ? 1.6 : .9));
            nota(prox, grau(r, -2), bar + .6, .05, 'sine', .4); // o baixo
            // melodia: poucas notas, andando perto da anterior, sempre do acorde ou vizinha
            for (let b = 0; b < (T.harpa ? 8 : 4); b++) {
              const passo = T.harpa ? beat / 2 : beat;
              if (Math.random() > (T.harpa ? .5 : T.longe ? .35 : .55)) continue;
              ultima = Math.max(0, Math.min(9, ultima + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
              const k = T.harpa ? r + [0, 2, 4, 7, 4, 2, 0, 4][b] : r + [0, 2, 4, 7, 9, 2, 4, 5, 7, 11][ultima] ;
              nota(prox + b * passo, grau(k, 1), T.longe ? 3 : 1.6, .045, T.sino, .01);
            }
            prox += bar; compasso++;
          }
        };
        agendar();
        mus = { mundo, mestre, base: .055, timer: setInterval(agendar, 300) };
      },
      parar(rapido) {
        if (!mus) return;
        const m = mus; mus = null; clearInterval(m.timer);
        try { const t = ctx.currentTime; m.mestre.gain.cancelScheduledValues(t); m.mestre.gain.setValueAtTime(m.mestre.gain.value, t); m.mestre.gain.exponentialRampToValueAtTime(0.0001, t + (rapido ? .4 : 2)); setTimeout(() => m.mestre.disconnect(), rapido ? 600 : 2200); } catch (e) { }
      },
      esquecer() { musicaQuer = null; musica.parar(); },
      climax(v) { climaxQuer = !!v; },
      estado: () => ({ quer: musicaQuer, tocando: mus && mus.mundo, ctx: ctx && ctx.state }),
    };
    /* ---------- computador: trilha de duelo (bateria leve, baixo, acordes, arpejo e uma melodia que volta) ----------
       Tudo gerado aqui, sem arquivo de áudio. Cada mundo muda a tonalidade, o andamento e os timbres. */
    const TRILHAS = {
      familia:  { tom: 57, modo: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 2, 6], bpm: 92, arp: 'triangle', lead: 'square', corte: 1400 },  // Lá menor, aconchegante
      fantasia: { tom: 50, modo: [0, 2, 3, 5, 7, 9, 10], prog: [0, 6, 5, 4], bpm: 84, arp: 'triangle', lead: 'triangle', corte: 1100 }, // Ré dórico, épico
      musica:   { tom: 53, modo: [0, 2, 4, 5, 7, 9, 10], prog: [0, 3, 5, 4], bpm: 104, arp: 'sawtooth', lead: 'square', corte: 1800 },  // Fá mixolídio, turnê
      espaco:   { tom: 52, modo: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 3, 6], bpm: 80, arp: 'sine', lead: 'sine', corte: 900, longe: true }, // Mi menor, flutuando
    };
    /* v115: várias músicas. Cada mundo toca uma sequência de "canções" (andamento, progressão, levada e tema
       diferentes); a cada 24 compassos passa para a próxima, sem parar a trilha. */
    const CANCOES = [
      { nome: 'Abertura', transp: 0 },
      { nome: 'Marcha do duelo', transp: -2, prog: [0, 3, 4, 4], bpm: 112, levada: 'marcha', tema: [[0, .5], [0, .5], [4, 1], [3, .5], [2, .5], [3, 1], [1, 1], [0, 2], [null, 2]] },
      { nome: 'Balada da sala', transp: 3, prog: [0, 4, 5, 3], bpm: 72, levada: 'balada', arp: 'sine', tema: [[2, 1.5], [1, .5], [0, 2], [4, 1.5], [5, .5], [4, 2], [null, 1]] },
      { nome: 'Galope', transp: 5, prog: [0, 6, 5, 6], bpm: 132, levada: 'galope', lead: 'sawtooth', tema: [[0, .5], [2, .5], [4, .5], [7, .5], [6, 1], [4, 1], [5, .5], [4, .5], [2, 1], [null, 2]] },
      { nome: 'Suspense', transp: -5, prog: [0, 1, 0, 6], bpm: 88, levada: 'suspense', arp: 'square', tema: [[0, 2], [1, 2], [0, 1], [6, 1], [null, 2]] },
      { nome: 'Festa', transp: 7, prog: [0, 4, 3, 4], bpm: 120, levada: 'festa', tema: [[4, .5], [4, .5], [5, .5], [7, 1], [5, .5], [4, 1], [2, .5], [0, 1.5], [null, 2]] },
    ];
    let cancaoAtual = 0, climaxQuer = false;
    // v161, Modo História: com a Paciência no fim, a trilha passa para a Decisão (mais rápida, com o baixo martelando) e volta quando alguém se recupera
    const DECISAO = { nome: 'Decisão', transp: 0, prog: [0, 0, 5, 6], bpm: 126, levada: 'decisao', arp: 'triangle', lead: 'sawtooth', tema: [[0, .5], [0, .25], [0, .25], [4, 1], [3, .5], [2, .5], [3, .5], [4, .5], [5, 1], [4, 1], [null, 2]] };
    function trilhaPc(c, mundo) {
      const B = TRILHAS[mundo] || TRILHAS.familia, t0 = c.currentTime;
      let T = B;
      const escolher = i => { const C = CANCOES[i % CANCOES.length]; T = { ...B, ...C, tom: B.tom + (C.transp || 0), bpm: Math.round((C.bpm || B.bpm) * (B.longe ? .85 : 1)) }; };
      escolher(cancaoAtual);
      const mestre = c.createGain(); mestre.gain.setValueAtTime(0.0001, t0); mestre.gain.exponentialRampToValueAtTime(Math.max(.0002, (hist() ? .52 : .34) * volHist('volMusica')), t0 + 4); // Modo História: música mais alta (estava baixa)
      // eco no tempo da música e um "salão" curto: dá corpo sem embolar
      const eco = c.createDelay(2), volta = c.createGain(), molhado = c.createGain();
      eco.delayTime.value = 60 / T.bpm * .75; volta.gain.value = T.longe ? .42 : .28; molhado.gain.value = .3;
      eco.connect(volta).connect(eco); eco.connect(molhado).connect(mestre);
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; mestre.connect(comp).connect(c.destination);
      const bus = (corte, envia = 0) => { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = corte; f.connect(mestre); if (envia) { const e = c.createGain(); e.gain.value = envia; f.connect(e).connect(eco); } return f; };
      const bPad = bus(T.corte * .7, .5), bArp = bus(T.corte * 1.6, .6), bLead = bus(T.corte * 2.2, .7), bBaixo = bus(420), bBat = bus(9000);
      const F = n => 440 * Math.pow(2, (n - 69) / 12);
      const grau = (k, oit = 0) => T.tom + T.modo[((k % 7) + 7) % 7] + 12 * (oit + Math.floor(k / 7));
      const osc = (t, n, dur, vol, tipo, saida, ataque = .01, det = 0) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = tipo; o.frequency.value = F(n); o.detune.value = det;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.setValueAtTime(vol, t + Math.max(ataque, dur * .6)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(saida); o.start(t); o.stop(t + dur + .05);
      };
      const bumbo = (t, v) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .18); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .32); o.connect(g).connect(bBat); o.start(t); o.stop(t + .35); };
      const ruidoEm = (t, dur, tipo, freq, v) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = ruido; f.type = tipo; f.frequency.value = freq; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(g).connect(bBat); s.start(t, Math.random() * .5); s.stop(t + dur + .02); };
      let beat = 60 / T.bpm, bar = beat * 4;
      // um tema curto que volta (o "gancho"), em graus da escala; null = pausa
      const TEMA = [[4, 1], [3, .5], [2, .5], [0, 1], [null, .5], [2, .5], [3, 1], [4, .5], [5, .5], [4, 2], [null, 2]];
      let prox = t0 + .2, compasso = 0, noClimax = false;
      const agendar = () => {
        while (prox < c.currentTime + 1.5) {
          if (climaxQuer !== noClimax) {
            noClimax = climaxQuer; compasso = 0;
            if (noClimax) T = { ...B, ...DECISAO, tom: B.tom, bpm: Math.round(DECISAO.bpm * (B.longe ? .9 : 1)) }; else escolher(cancaoAtual);
            beat = 60 / T.bpm; bar = beat * 4; prateEm(prox);
          } else if (!noClimax && compasso > 0 && compasso % 24 === 0) { cancaoAtual++; escolher(cancaoAtual); beat = 60 / T.bpm; bar = beat * 4; prateEm(prox); }
          const cc = compasso % 24;
          const r = T.prog[cc % T.prog.length], parte = noClimax ? (compasso < 1 ? 1 : compasso < 4 ? 2 : 3) : Math.min(3, Math.floor(cc / 4)); // 4 compassos calmos, depois a bateria entra, depois o tema
          const lev = T.levada || 'normal';
          const acorde = [0, 2, 4].map(k => grau(r + k, 0));
          // acordes segurados (dois osciladores levemente desafinados = pad largo)
          acorde.forEach(n => { osc(prox, n, bar + .3, .022, 'sawtooth', bPad, .6, -7); osc(prox, n, bar + .3, .022, 'sawtooth', bPad, .6, 7); });
          // baixo: cada levada tem o seu desenho
          if (lev === 'balada') { osc(prox, grau(r, -2), beat * 2 * .95, .08, 'triangle', bBaixo, .01); osc(prox + beat * 2, grau(r + 4, -2), beat * 2 * .95, .06, 'triangle', bBaixo, .01); }
          else if (lev === 'galope') for (let i = 0; i < 12; i++) osc(prox + i * bar / 12, grau(r, -2) + (i % 3 === 2 ? 7 : 0), bar / 12 * .85, i % 3 ? .045 : .075, 'triangle', bBaixo, .004);
          else if (lev === 'decisao') for (let i = 0; i < 16; i++) osc(prox + i * beat / 4, grau(r, -2) + (i % 8 === 6 ? 12 : i % 8 === 3 ? 7 : 0), beat / 4 * .82, i % 4 ? .05 : .085, 'triangle', bBaixo, .004);
          else if (lev === 'suspense') for (let i = 0; i < 4; i++) osc(prox + i * beat, grau(r, -2), beat * .5, .07, 'sawtooth', bBaixo, .004);
          else for (let i = 0; i < 8; i++) osc(prox + i * beat / 2, grau(r, -2) + (i === 7 ? 7 : lev === 'festa' && i % 2 ? 12 : 0), beat / 2 * .9, i % 2 ? .05 : .075, 'triangle', bBaixo, .005);
          // arpejo
          if (parte > 0) {
            const n = lev === 'balada' ? 8 : lev === 'galope' ? 12 : 16, passo = bar / n;
            for (let i = 0; i < n; i++) { const k = [0, 1, 2, 3, 2, 1, 0, 1][i % 8]; osc(prox + i * passo, k === 3 ? acorde[0] + 12 : acorde[k] + 12, passo * (lev === 'balada' ? 1.6 : .8), lev === 'suspense' ? .014 : .02, T.arp, bArp, .004); }
          }
          // bateria
          if (parte > 0) for (let i = 0; i < 4; i++) {
            const t = prox + i * beat;
            if (lev === 'marcha') { bumbo(t, .3); if (i % 2) ruidoEm(t, .14, 'bandpass', 2000, .13); ruidoEm(t + beat * .75, .08, 'bandpass', 2200, .05); }
            else if (lev === 'balada') { if (i === 0) bumbo(t, .28); if (i === 2) ruidoEm(t, .3, 'bandpass', 1400, .09); ruidoEm(t, .05, 'highpass', 8000, .02); }
            else if (lev === 'galope') { bumbo(t, i % 2 ? .14 : .3); ruidoEm(t + beat / 3, .03, 'highpass', 9000, .03); ruidoEm(t + beat * 2 / 3, .03, 'highpass', 9000, .03); if (i % 2) ruidoEm(t, .12, 'bandpass', 1800, .1); }
            else if (lev === 'decisao') { bumbo(t, i % 2 ? .24 : .36); if (i % 2) { ruidoEm(t, .15, 'bandpass', 1900, .14); ruidoEm(t, .09, 'highpass', 3200, .05); } else bumbo(t + beat * .75, .2); ruidoEm(t + beat / 2, .04, 'highpass', 8500, .035); if (cc % 4 === 3 && i === 3) for (let q = 0; q < 4; q++) ruidoEm(t + q * beat / 4, .08, 'bandpass', 1500 + q * 260, .08 + q * .02); }
            else if (lev === 'suspense') { if (i === 0) bumbo(t, .34); ruidoEm(t + beat / 2, .02, 'highpass', 10000, .02); }
            else if (lev === 'festa') { bumbo(t, .3); ruidoEm(t + beat / 2, .06, 'highpass', 7000, .05); if (i % 2) { ruidoEm(t, .12, 'bandpass', 1900, .12); ruidoEm(t, .1, 'highpass', 3000, .05); } }
            else { if (i % 2 === 0) bumbo(t, .32); else { ruidoEm(t, .16, 'bandpass', 1800, .12); bumbo(t, .06); } ruidoEm(t, .04, 'highpass', 8000, .035); ruidoEm(t + beat / 2, .03, 'highpass', 9000, .02); }
          }
          // o tema de cada canção: entra na terceira e na quarta parte
          if (parte >= 2 && compasso % 2 === 0) { let tt = prox; (T.tema || TEMA).forEach(([k, d]) => { if (k != null) osc(tt, grau(r + k, 1), d * beat * .95, .035, T.lead, bLead, .02); tt += d * beat; }); }
          prox += bar; compasso++;
        }
      };
      // virada de canção: um prato que sobe e explode (anuncia a música nova)
      function prateEm(t) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = ruido; s.loop = true; f.type = 'highpass'; f.frequency.setValueAtTime(3000, t - bar / 2); f.frequency.exponentialRampToValueAtTime(9000, t); g.gain.setValueAtTime(0.0001, t - bar / 2); g.gain.exponentialRampToValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6); s.connect(f).connect(g).connect(bBat); s.start(Math.max(c.currentTime, t - bar / 2)); s.stop(t + 1.7); }
      agendar();
      mus = { mundo, mestre, base: hist() ? .52 : .34, timer: setInterval(agendar, 400) };
    }
    // aba escondida: a música para; voltou, continua
    document.addEventListener('visibilitychange', () => { if (document.hidden) musica.parar(true); else if (musicaQuer) musica.tocar(musicaQuer); });
    /* saída dos efeitos: um realce nos agudos e na presença (os sons soavam abafados) e um compressor leve,
       que segura as pancadas fortes sem estourar */
    let mixer = null, mixVol = null;
    function saida(c) {
      if (mixer) return mixer;
      if (pc()) {
        const grave = c.createBiquadFilter(); grave.type = 'highpass'; grave.frequency.value = 70;
        const macio = c.createBiquadFilter(); macio.type = 'lowpass'; macio.frequency.value = 6500;
        const comp = c.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .25;
        const vol = c.createGain(); vol.gain.value = .75 * volHist('volSom'); mixVol = [vol, .75];
        // salão curto (um eco que some em ~1 s): o som deixa de ser um clique seco
        const sala = c.createConvolver(), n = Math.floor(c.sampleRate * 1.1), ir = c.createBuffer(2, n, c.sampleRate);
        for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
        sala.buffer = ir; const molhado = c.createGain(); molhado.gain.value = .32;
        grave.connect(macio).connect(comp).connect(vol).connect(c.destination);
        macio.connect(sala).connect(molhado).connect(vol);
        return (mixer = grave);
      }
      const brilho = c.createBiquadFilter(); brilho.type = 'highshelf'; brilho.frequency.value = 3200; brilho.gain.value = 6;
      const presenca = c.createBiquadFilter(); presenca.type = 'peaking'; presenca.frequency.value = 1800; presenca.Q.value = .8; presenca.gain.value = 3;
      const grave = c.createBiquadFilter(); grave.type = 'highpass'; grave.frequency.value = 55;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 8; comp.ratio.value = 3.5; comp.attack.value = .003; comp.release.value = .18;
      const vol = c.createGain(); vol.gain.value = 1.15;
      grave.connect(presenca).connect(brilho).connect(comp).connect(vol).connect(c.destination);
      return (mixer = grave);
    }
    // um sopro de ruído filtrado (o "fush")
    function sopro(c, t, dur, f0, f1, vol, q = 1.2) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = ruido; f.type = 'bandpass'; f.Q.value = q;
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f).connect(g).connect(saida(c)); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
    }
    function tom(c, t, dur, f0, f1, vol, tipo = 'sine') {
      const o = c.createOscillator(), g = c.createGain();
      o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(saida(c)); o.start(t); o.stop(t + dur + .02);
    }
    // estalo seco: ruído que começa no volume máximo e some rápido (o "tac" de uma batida)
    function estalo(c, t, dur, tipo, freq, vol) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = ruido; f.type = tipo; f.frequency.value = tipo === 'lowpass' ? Math.min(freq * 1.9, 16000) : freq; f.Q.value = .7;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f).connect(g).connect(saida(c)); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
    }
    const toca = fn => (...a) => { const c = pronto(); if (c) fn(c, c.currentTime + .005, ...a); };
    const ultimo = {};
    const outro = (q, n) => { let i = Math.floor(Math.random() * n); if (n > 1 && i === ultimo[q]) i = (i + 1 + Math.floor(Math.random() * (n - 1))) % n; return (ultimo[q] = i); };
    /* Modo História: sons gravados de verdade (pacotes CC0 do Kenney e do OpenGameArt, em jogo/sons/; créditos
       em jogo/sons/CREDITOS.txt). Os do Master Duel são da Konami e não podem ir para um repositório público.
       Cada som tem algumas variações, sorteadas sem repetir a anterior; enquanto não carregou, toca o sintetizado. */
    const AMOSTRAS = { pouso: 4, voo: 4, compra: 5, virar: 2, chacoalho: 2, choque: 5, quebra: 5, estrondo: 2, carga: 3, acerto: 2, golpe: 3, hit: 3, cacos: 3,
      batalha: 1, magia: 2, chamado: 2, armadilha: 1, cemiterio: 1, cura: 1, sacrificio: 1, marcar: 1, vez: 1, clique: 1, fechar: 1, abrir: 1, investida: 2, posicao: 1, dado: 4, menu: 2, ler: 2, elo: 1 };
    const BUF = {};
    let carregando = false;
    /* v127: no computador do Carlos, os sons do próprio Master Duel (tirados do jogo instalado para jogo/sons-md/,
       fora do Git: o repositório é público). Sem essa pasta (no site), ficam os sons de sempre. */
    const MD_SONS = {
      pouso: ['SE_LAND_NORMAL', 'SE_LAND_NORMAL_MIDDLE'], pousoForte: ['SE_LAND_NORMAL_HIGH'], baixada: ['SE_LAND_MT_SET'],
      voo: ['SE_CARD_MOVE_01', 'SE_CARD_MOVE_02', 'SE_CARD_MOVE_03', 'SE_CARD_MOVE_04'],
      compra: ['SE_CARD_DRAW_01', 'SE_CARD_DRAW_02', 'SE_CARD_DRAW_03', 'SE_CARD_DRAW_04'],
      virar: ['SE_CARD_CE_IN'], chacoalho: ['SE_CARD_DECK_CHECK'],
      choque: ['SE_ATTACK_A_EARTH_DEFAULT_02', 'SE_ATTACK_A_LIGHT_DEFAULT_02', 'SE_ATTACK_A_DARK_DEFAULT_02', 'SE_ATTACK_A_FIRE_DEFAULT_02', 'SE_ATTACK_A_WIND_DEFAULT_02'],
      quebra: ['SE_CARDBREAK_01', 'SE_CARDBREAK_02'], estrondo: ['SE_CARD_FINISH_BREAK_01', 'SE_CARD_FINISH_BREAK_02', 'SE_CARD_FINISH_BREAK_03'],
      carga: ['SE_DUEL_CHAIN_NUMEFF_01', 'SE_DUEL_CHAIN_NUMEFF_02', 'SE_DUEL_CHAIN_NUMEFF_03'],
      acerto: ['SE_ATTACK_A_EARTH_SPECIAL_02', 'SE_ATTACK_A_LIGHT_SPECIAL_02'], golpe: ['SE_COST_DAMAGE'], hit: ['SE_ATTACK_GUARD'],
      cacos: ['SE_CARD_ST_BREAK'], batalha: ['SE_PHASE_BATTLE'], magia: ['SE_DUEL_ACTIVE_POSSIBLE'], chamado: ['SE_SMN_CMN_CARD_01', 'SE_SMN_CMN_CARD_02'],
      armadilha: ['SE_DUELCHAIN_STACK01'], cemiterio: ['SE_CEMETERY_CARD'], cura: ['SE_LP_RECOVERY_PLAYER'], sacrificio: ['SE_CARD_RELEASE'],
      marcar: ['SE_DUEL_SELECT'], vez: ['SE_NEXT_TURN_PLAYER'], vezDeles: ['SE_NEXT_TURN_RIVAL'], clique: ['SE_DUEL_DECIDE'], fechar: ['SE_CARDEXPAND_CLOSE'],
      abrir: ['SE_CARDEXPAND_DISPLAY'], investida: ['SE_DISP_ATTACK'], direto: ['SE_DIRECT_ATTACK_PLAYER'], diretoDeles: ['SE_DIRECT_ATTACK_RIVAL'],
      posicao: ['SE_DISP_DEFENS'], dado: ['SE_DICE_ROLL'], dadoFim: ['SE_DICE_DECIDE'], menu: ['SE_MENU_SELECT_01'], ler: ['SE_CARDVIEW_01'],
      elo: ['SE_DUELCHAIN_STACK01'], resolve: ['SE_DUELCHAIN_RESOLVE01'], contar: ['SE_LP_COUNT'], sincroMat: ['SE_SUMMON_SYNC_MATERIAL'], sincroAneis: ['SE_SMN_SYNCHRO_01_04'], sincroNasce: ['SE_SMN_SYNCHRO_05'], pousoSincro: ['SE_LAND_SYNCHRO_MIDDLE'], pousoSincroForte: ['SE_LAND_SYNCHRO_HIGH'], fusao: ['SE_SMN_FUSION_02'],
      fase_compra: ['SE_PHASE_DRAW'], fase_apoio: ['SE_PHASE_STANDBY'], fase_principal1: ['SE_PHASE_MAIN1'], fase_batalha: ['SE_PHASE_BATTLE'], fase_principal2: ['SE_PHASE_MAIN2'], fase_fim: ['SE_PHASE_END'],
      faseDeles_compra: ['SE_PHASE_OPP_DRAW'], faseDeles_apoio: ['SE_PHASE_OPP_STANDBY'], faseDeles_principal1: ['SE_PHASE_OPP_MAIN1'], faseDeles_batalha: ['SE_PHASE_OPP_BATTLE'], faseDeles_principal2: ['SE_PHASE_OPP_MAIN2'], faseDeles_fim: ['SE_PHASE_OPP_END'],
      ...Object.fromEntries(Object.entries({ fogo: 'FIRE', luz: 'LIGHT', terra: 'EARTH', arcano: 'WATER', vento: 'WIND', trevas: 'DARK', divino: 'DIVINE', gelo: 'WATER' }).flatMap(([e, E]) => [[`atk_${e}_1`, [`SE_ATTACK_A_${E}_DEFAULT_01`]], [`atk_${e}_2`, [`SE_ATTACK_A_${E}_DEFAULT_02`]], [`atkF_${e}_1`, [`SE_ATTACK_A_${E}_SPECIAL_01`]], [`atkF_${e}_2`, [`SE_ATTACK_A_${E}_SPECIAL_02`]], [`faixa_${e}`, [`SE_MONSTER_CUTIN_${E}`]]])),
      vitoria: ['SE_DUEL_WIN'], derrota: ['SE_DUEL_LOSE'], inicio: ['SE_DUEL_START'],
      // v161: as magias (magias-historia.js): ATQ que sobe e desce, vento, buraco, lâminas, volta do Cemitério, anulação...
      mg_forca: ['SE_BUFF_ATTACK'], mg_fraco: ['SE_DEBUFF_ATTACK'], mg_troca: ['SE_BUFF_CHANGE'], mg_buraco: ['SE_EV_BLACKHOLE'], mg_vento: ['SE_EV_CYCLONE'], mg_facas: ['SE_EV_THOUSANDKNIVES'], mg_espadas: ['SE_EV_GOFUKEN'], mg_volta: ['SE_EV_MONSTER_REBORN'],
      mg_anula: ['SE_EFFECT_INVALID'], mg_barra: ['SE_ATTACK_GUARD'], mg_some: ['SE_CARD_EXCLUSION'], mg_sai: ['SE_CEMETARY_GOOUT'], mg_muro: ['SE_LAND_ADVANCE_HIGH'], mg_ritual: ['SE_SMN_RITUAL_03'], mg_abre: ['SE_STRUCTURE_CARD_OPEN'], mg_brilho: ['SE_SYS_VERIFY_KIRAKIRA_01'],
    };
    let SONS_MD = false;
    // v136: cada som do Master Duel é medido ao carregar (volume médio da parte mais alta, em 300 ms, e o pico),
    // para tocar todos nivelados (os arquivos do MD vêm com volumes muito diferentes: o pouso saía ~19 dB acima do menu)
    const MEDIDA = new WeakMap();
    function medir(buf) {
      const n = buf.length, ch = buf.numberOfChannels, d = new Float32Array(n);
      for (let k = 0; k < ch; k++) { const x = buf.getChannelData(k); for (let i = 0; i < n; i++) d[i] += x[i] / ch; }
      let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
      const jan = Math.min(n, Math.round(buf.sampleRate * .3)); let soma = 0, mx = 0;
      for (let i = 0; i < n; i++) { soma += d[i] * d[i]; if (i >= jan) soma -= d[i - jan] * d[i - jan]; if (i >= jan - 1) mx = Math.max(mx, soma / jan); }
      MEDIDA.set(buf, { rms: 10 * Math.log10(mx + 1e-12), pk: 20 * Math.log10(pk + 1e-9) });
    }
    // a posição de cada arquivo é fixa (a ordem de chegada variava), e cada ação toca sempre o primeiro: um som só por ação
    const carregar = (c, url, nome, i = 0) => fetch(url).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => c.decodeAudioData(b)).then(buf => { medir(buf); (BUF[nome] = BUF[nome] || [])[i] = buf; return true; });
    // devolve a promessa de tudo carregado (v173: na mesa de 3 e 4 não há abertura, e o duelo começava com os sons sintetizados)
    function carregarAmostras(c) {
      return carregando = carregando || carregar(c, 'sons-md/SE_LAND_NORMAL.ogg', 'pouso').then(() => {
        SONS_MD = true;
        return Promise.all(Object.entries(MD_SONS).map(([nome, L]) => nome === 'pouso' ? 0 : carregar(c, 'sons-md/' + L[0] + '.ogg', nome, 0).catch(() => { })));
      }, () => antigas(c));
    }
    function antigas(c) {
      return Promise.all(Object.entries(AMOSTRAS).flatMap(([nome, n]) => Array.from({ length: n }, (_, i) => {
        const arq = nome + '-' + (['choque', 'quebra', 'estrondo', 'carga', 'acerto'].includes(nome) ? i : i + 1);
        return fetch('sons/' + arq + '.ogg?v=2').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => c.decodeAudioData(b)).then(buf => { (BUF[nome] = BUF[nome] || []).push(buf); }).catch(() => { });
      })));
    }
    // toca uma variação gravada; devolve false se ainda não tem (aí quem chamou toca o sintetizado)
    // v128: os sons do Master Duel já vêm mixados (com o eco deles): saem limpos, sem filtro, sem eco a mais,
    // sem mudar o tom, só com um limitador que segura os picos quando vários tocam juntos (era isso que estourava)
    let limpa = null;
    function saidaLimpa(c) {
      if (limpa) return limpa;
      // v136: com os sons já nivelados, o limitador só segura um pico raro (antes ele apertava tudo e soava estourado)
      const g = c.createGain(); g.gain.value = 1;
      const lim = c.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 6; lim.ratio.value = 4; lim.attack.value = .003; lim.release.value = .2;
      g.gain.value = volHist('volSom');
      g.connect(lim).connect(c.destination);
      return (limpa = g);
    }
    // v136: volume de cada ação (em dB, já nivelado): interface baixinha, mesa no meio, golpes acima. Nada passa de -3 dB no pico.
    const NIVEL = { menu: -37, clique: -36, marcar: -36, abrir: -36, fechar: -38, ler: -36, compra: -34, voo: -35, chacoalho: -34,
      baixada: -31, pouso: -29, pousoForte: -26, virar: -31, posicao: -31, cemiterio: -32, sacrificio: -30, cura: -31, contar: -34,
      magia: -29, armadilha: -29, chamado: -29, elo: -30, resolve: -30, carga: -30, sincroMat: -31, sincroAneis: -28, sincroNasce: -25, pousoSincro: -27, pousoSincroForte: -25, fusao: -26,
      investida: -27, choque: -25, acerto: -26, golpe: -26, hit: -27, quebra: -26, cacos: -28, estrondo: -23, direto: -25, diretoDeles: -25,
      batalha: -30, vez: -30, vezDeles: -30, dado: -30, dadoFim: -31, vitoria: -24, derrota: -24, inicio: -28,
      mg_forca: -31, mg_fraco: -31, mg_troca: -31, mg_buraco: -28, mg_vento: -28, mg_facas: -28, mg_espadas: -28, mg_volta: -28, mg_anula: -28, mg_barra: -27, mg_some: -30, mg_sai: -31, mg_muro: -27, mg_ritual: -29, mg_abre: -32, mg_brilho: -33 };
    const tocouEm = {};
    function amostra(c, t, nome, vol = .8, ritmo = 1, desde = 0, ate = 0) { // desde: começa no meio do som (s), entrando macio; ate: some até esse tempo (s)
      const L = BUF[nome]; if (!L || !L.length) return false;
      // v173: o mesmo som repetido quase junto (dano nos três adversários, a mão inicial dos quatro) toca uma vez só: somado, ele estourava
      if (t - (tocouEm[nome] ?? -9) < (nome === 'golpe' || nome === 'cura' ? .3 : .06) && t >= tocouEm[nome]) return true;
      tocouEm[nome] = t;
      const s = c.createBufferSource(), g = c.createGain();
      if (SONS_MD) {
        const buf = L.find(Boolean); if (!buf) return false;
        const m = MEDIDA.get(buf) || { rms: -20, pk: -3 }, alvo = NIVEL[nome] ?? (/^atkF.*2$/.test(nome) ? -23 : /^atk.*2$/.test(nome) ? -25 : /^fase/.test(nome) ? -31 : -30);
        s.buffer = buf; s.playbackRate.value = 1;
        g.gain.value = Math.min(Math.pow(10, (alvo - m.rms) / 20), Math.pow(10, (-3 - m.pk) / 20));
      } else {
        s.buffer = L[outro('a-' + nome, L.length)]; s.playbackRate.value = ritmo * (.96 + Math.random() * .08); g.gain.value = vol;
      }
      const v = g.gain.value;
      if (desde > 0) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .05); }
      s.connect(g).connect(SONS_MD ? saidaLimpa(c) : saida(c)); s.start(t, desde);
      if (ate > .5) { g.gain.setValueAtTime(v, t + ate - .4); g.gain.linearRampToValueAtTime(0, t + ate); s.stop(t + ate + .05); }
      return true;
    }
    // no Modo História, troca o som sintetizado pelo gravado (fn decide o que tocar; se não tocou nada, vai o sintetizado)
    const gravado = (fn, sint) => (...a) => {
      const c = pronto(); if (!c) return;
      if (hist()) { carregarAmostras(c); if (fn(c, c.currentTime + .005, ...a) !== false) return; }
      if (sint) sint(...a);
    };
    const VOOS = [[.32, 350, 1800, 1.2], [.26, 500, 2600, 1.6], [.38, 260, 1300, 1], [.3, 420, 2200, 2.2]];
    const BAQUES = [[2500, 900, 300, 0], [3200, 1150, 360, .045], [2100, 760, 250, 0], [2800, 1000, 330, .06]];
    // v140: aplica na hora os volumes do menu de configurações (efeitos e música)
    function volumes() {
      const c = ctx; if (!c) return;
      const t = c.currentTime;
      if (limpa) limpa.gain.setTargetAtTime(volHist('volSom'), t, .05);
      if (mixVol) mixVol[0].gain.setTargetAtTime(mixVol[1] * volHist('volSom'), t, .05);
      if (mus && mus.mestre && mus.base) { mus.mestre.gain.cancelScheduledValues(t); mus.mestre.gain.setTargetAtTime(Math.max(.0002, mus.base * volHist('volMusica')), t, .15); }
    }
    const SONS = {
      musica, volumes,
      abrir: toca((c, t) => sopro(c, t, .26, 500, 2600, .22)),
      fechar: toca((c, t) => sopro(c, t, .2, 2200, 600, .12)),
      compra: toca((c, t) => sopro(c, t, .14, 1800, 3800, .08, 2)),
      // 4 jeitos de voar e de bater na mesa, sorteados sem repetir o anterior (o mesmo som seguido cansava)
      voo: toca((c, t) => { const v = VOOS[outro('voo', VOOS.length)]; sopro(c, t, v[0], v[1], v[2], .25, v[3]); }),
      baque: toca((c, t, peso = 1) => {
        const k = [.6, .8, 1, 1.15][peso] || 1, v = BAQUES[outro('baque', BAQUES.length)];
        estalo(c, t, .03, 'highpass', v[0], .6 * k);                    // o tac da carta na mesa
        estalo(c, t, .08 + peso * .03, 'bandpass', v[1], .8 * k);       // a pancada
        estalo(c, t, .1 + peso * .05, 'lowpass', v[2], .8 * k);         // o peso, de ruído (sem tom oco)
        if (v[3]) estalo(c, t + v[3], .025, 'bandpass', v[1] * 1.6, .25 * k); // um segundo toque (a carta quica)
        if (peso >= 3) for (let i = 0; i < 9; i++) estalo(c, t + .05 + Math.random() * .35, .03 + Math.random() * .04, 'bandpass', 900 + Math.random() * 2200, .12 + Math.random() * .12);
      }),
      // o tremor depois da pancada forte: um ronco grave de ruído e cascalho caindo
      estrondo: toca((c, t) => { estalo(c, t + .02, .7, 'lowpass', 140, 1); estalo(c, t, .25, 'lowpass', 420, .7); for (let i = 0; i < 14; i++) estalo(c, t + .12 + Math.random() * .7, .02 + Math.random() * .03, 'bandpass', 1200 + Math.random() * 2600, .06 + Math.random() * .1); }),
      acerto: toca((c, t) => { estalo(c, t, .02, 'highpass', 3000, .4); sopro(c, t, .25, 2400, 500, .14, 1.2); estalo(c, t + .01, .09, 'bandpass', 1100, .35); }),
      desfaz: toca((c, t) => { sopro(c, t, .55, 900, 5200, .1, 1.1); for (let i = 0; i < 8; i++) estalo(c, t + .05 + Math.random() * .4, .015, 'highpass', 4000 + Math.random() * 2500, .07); }),
      golpe: toca((c, t, forte) => { estalo(c, t, .03, 'highpass', 1800, .7); estalo(c, t, .1, 'bandpass', 700, .9); estalo(c, t, forte ? .3 : .18, 'lowpass', 260, forte ? 1 : .7); }),
      // jogadas
      marcar: toca((c, t) => { tom(c, t, .05, 1200, 900, .1, 'triangle'); estalo(c, t, .02, 'highpass', 3500, .15); }),
      cemiterio: toca((c, t, n = 1) => { for (let i = 0; i < Math.min(n, 4); i++) { sopro(c, t + i * .08, .22, 1600, 300, .16, .9); estalo(c, t + i * .08 + .18, .05, 'lowpass', 900, .25); } }),
      virar: toca((c, t) => { sopro(c, t, .1, 900, 2400, .16, 1.5); estalo(c, t + .08, .03, 'highpass', 2800, .3); }),
      // Modo História: a Paciência descendo (tique-tique eletrônico que cai e para seco)
      contagem: toca((c, t) => { for (let i = 0; i < 10; i++) tom(c, t + i * .045, .03, 1500 - i * 70, 1400 - i * 70, .045, 'square'); tom(c, t + .47, .07, 320, 180, .12, 'triangle'); }),
      posicao: toca((c, t) => { sopro(c, t, .16, 700, 1500, .14, 1.2); estalo(c, t + .14, .04, 'lowpass', 1100, .2); }),
      magia: toca((c, t) => { [660, 880, 1320, 1760].forEach((f, i) => tom(c, t + i * .05, .45, f, f * 1.01, .07, 'sine')); sopro(c, t, .5, 3000, 6000, .06, 3); }),
      armadilha: toca((c, t) => { tom(c, t, .12, 300, 300, .14, 'square'); tom(c, t + .1, .25, 420, 210, .16, 'square'); estalo(c, t, .04, 'highpass', 2500, .3); }),
      chamado: toca((c, t) => { tom(c, t, .5, 220, 880, .14, 'triangle'); sopro(c, t, .5, 400, 3000, .12, 2); }),
      batalha: toca((c, t) => { tom(c, t, .35, 98, 98, .22, 'sawtooth'); tom(c, t + .02, .35, 147, 147, .12, 'sawtooth'); estalo(c, t, .15, 'lowpass', 600, .5); }),
      fora: toca((c, t) => { [392, 330, 262, 196].forEach((f, i) => tom(c, t + i * .14, .3, f, f * .97, .14, 'triangle')); }),
      vitoria: toca((c, t) => { [523, 659, 784, 1047].forEach((f, i) => tom(c, t + i * .12, i === 3 ? .8 : .25, f, f, .15, 'triangle')); }),
      derrota: toca((c, t) => { [392, 370, 349, 262].forEach((f, i) => tom(c, t + i * .22, i === 3 ? .9 : .3, f, f * .98, .14, 'triangle')); }),
      // batalha
      carga: toca((c, t, forca = 1) => { tom(c, t, .5 + forca * .28, 60, 140 + forca * 40, .3, 'sawtooth'); sopro(c, t, .5 + forca * .28, 200, 1400, .18, 2); }),
      investida: toca((c, t) => { sopro(c, t, .16, 1800, 500, .22, .6); }),
      // "pá": estalo largo e seco, sem tom (o que soava oco eram os tons)
      choque: toca((c, t, forte) => {
        estalo(c, t, .025, 'highpass', 1500, .9);
        estalo(c, t, .07, 'bandpass', 1100, .9);
        estalo(c, t, forte ? .22 : .14, 'lowpass', 500, forte ? 1 : .8);
        if (forte) estalo(c, t + .03, .35, 'lowpass', 180, .7);
      }),
      // destruição: explosão curta que abafa + cacos
      quebra: toca((c, t) => {
        estalo(c, t, .03, 'highpass', 2000, .8);
        const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = ruido; f.type = 'lowpass'; f.frequency.setValueAtTime(9000, t); f.frequency.exponentialRampToValueAtTime(400, t + .5);
        g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .55);
        s.connect(f).connect(g).connect(saida(c)); s.start(t, Math.random() * .3); s.stop(t + .6);
        for (let i = 0; i < 14; i++) estalo(c, t + .04 + Math.random() * .35, .02 + Math.random() * .04, 'bandpass', 3000 + Math.random() * 4000, .06 + Math.random() * .1);
      }),
      sacrificio: toca((c, t) => { sopro(c, t, .9, 300, 4000, .16, 1.4); [523, 784, 1047].forEach((f, i) => tom(c, t + .2 + i * .12, .6, f, f, .05)); }),
      bloqueio: toca((c, t) => { estalo(c, t, .02, 'highpass', 2200, .5); estalo(c, t, .09, 'bandpass', 600, .9); estalo(c, t, .12, 'lowpass', 400, .6); }),
      cura: toca((c, t) => { tom(c, t, .35, 660, 660, .18); tom(c, t + .09, .45, 990, 990, .14); }),
      vez: toca((c, t) => { tom(c, t, .16, 440, 440, .12, 'triangle'); tom(c, t + .11, .3, 660, 660, .12, 'triangle'); }),
      // dado de plástico: estalo seco e curto na mesa (sem tom), um chacoalhar na mão e o rolar perdendo força
      dado: toca((c, t, f = 1) => { estalo(c, t, .012, 'highpass', 3200, .5 * f); estalo(c, t, .025, 'bandpass', 1900, .45 * f); estalo(c, t + .004, .04, 'bandpass', 650, .3 * f); }),
      chacoalho: toca((c, t, n = 1) => { const v = Math.min(1, .55 + n * .15); for (let i = 0; i < 9; i++) { const tt = t + i * .032 + Math.random() * .02; estalo(c, tt, .01, 'highpass', 2600 + Math.random() * 1500, .22 * v); estalo(c, tt, .02, 'bandpass', 1500 + Math.random() * 800, .14 * v); } }),
      rolar: toca((c, t, dur = .5) => { let tt = 0, g = .06; for (let i = 0; tt < dur && i < 14; i++) { const v = .32 * Math.pow(.8, i); estalo(c, t + tt, .012, 'highpass', 3000 + Math.random() * 1200, v); estalo(c, t + tt, .02, 'bandpass', 1700 + Math.random() * 600, v * .8); tt += g; g *= 1.18; } }),
    };
    // o que cada som do Modo História toca (as camadas sintetizadas que ficam dão o peso que a gravação não tem)
    const SINT = { ...SONS };
    const G = (k, fn) => { SONS[k] = gravado(fn, SINT[k]); };
    // cada coisa com o seu som (20/12): abrir/ler carta = um toque curto de carta; menu e botões = cliques de interface
    G('abrir', (c, t) => amostra(c, t, 'ler', .55));
    G('menu', (c, t) => amostra(c, t, 'menu', .5));
    G('elo', (c, t) => amostra(c, t, 'elo', .6));
    G('fechar', (c, t) => amostra(c, t, 'fechar', .35));
    G('compra', (c, t) => amostra(c, t, 'compra', SONS_MD ? 1.8 : .8)); // v128: a compra do Master Duel é baixinha: sobe para dar para ouvir
    G('voo', (c, t) => amostra(c, t, 'voo', .6));
    G('baque', (c, t, peso = 1) => amostra(c, t, 'pouso', .7 + peso * .1)); // cada som já vem em camadas (estalo + grave + eco), sem somar outro
    G('estrondo', (c, t) => amostra(c, t, 'estrondo', .9));
    G('acerto', (c, t) => amostra(c, t, 'acerto', .7));
    G('golpe', (c, t, forte) => amostra(c, t, 'golpe', forte ? .85 : .65));
    G('marcar', (c, t) => amostra(c, t, 'marcar', .6));
    G('cemiterio', (c, t, n = 1) => { for (let i = 0; i < Math.min(n, 3); i++) if (!amostra(c, t + i * .1, 'cemiterio', .5)) return false; });
    G('virar', (c, t) => amostra(c, t, 'virar', .65));
    G('posicao', (c, t) => amostra(c, t, 'posicao', .7, .9));
    G('magia', (c, t) => amostra(c, t, 'magia', .7));
    G('armadilha', (c, t) => amostra(c, t, 'armadilha', .75));
    G('chamado', (c, t) => amostra(c, t, 'chamado', .75));
    G('batalha', (c, t) => amostra(c, t, 'batalha', .55));
    G('carga', (c, t, forca = 1) => amostra(c, t, 'carga', .55 + forca * .1, 1.05 - forca * .05));
    G('investida', (c, t) => amostra(c, t, 'investida', .8));
    G('choque', (c, t, forte) => amostra(c, t, 'choque', forte ? .95 : .8));
    G('quebra', (c, t) => amostra(c, t, 'quebra', .85));
    G('bloqueio', (c, t) => amostra(c, t, 'choque', .65, 1.15));
    G('cura', (c, t) => amostra(c, t, 'cura', .6));
    G('vez', (c, t) => amostra(c, t, 'vez', .55));
    G('chacoalho', (c, t) => amostra(c, t, 'chacoalho', .7));
    G('sacrificio', (c, t) => amostra(c, t, 'sacrificio', .6));
    G('desfaz', (c, t) => amostra(c, t, 'cacos', .55));
    G('clique', (c, t) => amostra(c, t, 'clique', .5));
    // dados: a primeira batida na mesa toca um dado de verdade rolando (as batidas menores e o rolar já estão nele)
    // v127: com os sons do Master Duel, cada momento toca o som dele (o pouso forte, a vez de cada um, a fase)
    const M = (nome, vol = .8) => (c, t) => SONS_MD ? amostra(c, t, nome, vol) : false;
    // v136: carta virada, Truque e Indireta baixam com o som de baixar do MD (baixinho); Personagem pousa sempre com o
    // mesmo som; só o muito forte (nível 7 ou mais, ou ATQ 2800 ou mais) usa o pouso pesado
    G('baque', (c, t, peso = 1) => SONS_MD ? amostra(c, t, peso === 0 && BUF.baixada ? 'baixada' : peso >= 3 && BUF.pousoForte ? 'pousoForte' : 'pouso') : amostra(c, t, 'pouso', .7 + peso * .1));
    G('abrir', (c, t) => amostra(c, t, SONS_MD ? 'abrir' : 'ler', .55));
    // v173: no site (sem os sons do MD) a vez dos robôs e as fases ficavam mudas
    SONS.faseMD = gravado((c, t, k, meu) => SONS_MD ? amostra(c, t, (meu ? 'fase_' : 'faseDeles_') + k, .75) : amostra(c, t, k === 'batalha' ? 'batalha' : 'posicao', k === 'batalha' ? .55 : .35), null);
    SONS.vezMD = gravado((c, t, meu) => SONS_MD ? amostra(c, t, meu ? 'vez' : 'vezDeles', .75) : amostra(c, t, 'vez', meu ? .55 : .35), null);
    // quem sai do duelo e o Casamento ainda usavam os sons da mesa antiga
    G('fora', (c, t) => amostra(c, t, 'estrondo', .8));
    SONS.fusao = gravado((c, t) => SONS_MD ? amostra(c, t, 'fusao') : amostra(c, t, 'magia', .75), () => SINT.magia());
    let contou = -9;
    G('contagem', (c, t) => { if (t - contou < .4) return true; contou = t; return false; }); // vários perdendo Paciência juntos: uma contagem só
    SONS.preparar = () => { const c = pronto(); return c && hist() ? Promise.race([carregarAmostras(c), new Promise(r => setTimeout(r, 2500))]) : null; };
    
    SONS.md = gravado((c, t, nome, vol = .8) => amostra(c, t, nome, vol), null);
    // v157: início do duelo (SE_DUEL_START no MD); sem os sons do MD, um estrondo e o choque juntos
    SONS.inicio = gravado((c, t) => SONS_MD ? amostra(c, t, 'inicio', .9) : (amostra(c, t, 'estrondo', .8), amostra(c, t, 'choque', .9)), () => SINT.choque(true));
    // v160: a Sincro com os sons dela no tempo certo. O som dos anéis tem o auge 1,6 s depois do começo: ele entra já
    // adiantado para o auge cair quando o primeiro anel sai; o do estouro tem o auge em 0,4 s e toca um pouco antes
    SONS.sincroAneis = gravado((c, t, auge = 1.18) => SONS_MD ? (amostra(c, t, 'sincroMat'), amostra(c, t, 'sincroAneis', .8, 1, Math.max(0, 1.6 - auge))) : (amostra(c, t, 'magia', .6), amostra(c, t + Math.max(0, auge - .5), 'carga', .5)), () => SINT.chamado());
    SONS.sincroNasce = gravado((c, t) => SONS_MD ? amostra(c, t, 'sincroNasce') : amostra(c, t + .3, 'estrondo', .7), () => SINT.magia());
    // v160: golpes por elemento: a carga (sobe até a batida) e a batida; o golpe forte usa a versão pesada; a faixa, o som dela
    SONS.golpeCarga = gravado((c, t, e, forte) => SONS_MD ? amostra(c, t, `atk${forte ? 'F' : ''}_${e}_1`) : amostra(c, t, 'carga', forte ? .5 : .35), () => SINT.carga(.2));
    SONS.golpeSolta = gravado((c, t, nome) => SONS_MD ? true : amostra(c, t, nome === 'baque' ? 'pouso' : nome, .6), nome => SINT[nome] && SINT[nome]()); // no MD a carga já emenda na batida
    SONS.golpeBate = gravado((c, t, e, forte) => SONS_MD ? amostra(c, t, `atk${forte ? 'F' : ''}_${e}_2`) : amostra(c, t, forte ? 'estrondo' : 'choque', forte ? .9 : .85), (e, forte) => SINT.choque(forte));
    SONS.golpeFaixa = gravado((c, t, e) => SONS_MD ? amostra(c, t, 'faixa_' + e) : amostra(c, t, 'investida', .7), () => SINT.investida());
    SONS.pousoSincro = gravado((c, t, forte) => SONS_MD ? amostra(c, t, forte ? 'pousoSincroForte' : 'pousoSincro') : amostra(c, t, 'pouso', 1), () => SINT.baque(3));
    // v161: sons das magias. Sem os do Master Duel (no site), o som de sempre mais parecido. Os muito longos somem antes do fim.
    const MG_ATE = { buraco: 1.9, vento: 1.7, volta: 2.6, facas: 1.5, ritual: 1.9, forca: 1.6, fraco: 1.6, troca: 1.7 };
    const MG_CC = { forca: ['cura', .45], fraco: ['fechar', .5], troca: ['posicao', .6], buraco: ['carga', .6], vento: ['investida', .7], facas: ['investida', .6], espadas: ['choque', .6], volta: ['chamado', .65], anula: ['cacos', .65], barra: ['hit', .75], some: ['voo', .55], sai: ['chamado', .45], muro: ['estrondo', .7], ritual: ['carga', .6], abre: ['ler', .55], brilho: ['cura', .35] };
    SONS.mg = gravado((c, t, nome, desde = 0) => SONS_MD ? amostra(c, t, 'mg_' + nome, .8, 1, desde, MG_ATE[nome] || 0) : MG_CC[nome] ? amostra(c, t, ...MG_CC[nome]) : false, () => SINT.magia());
    SONS.dadoFim = gravado((c, t) => SONS_MD ? amostra(c, t, 'dadoFim', .8, 1, .33) : amostra(c, t, 'marcar', .6), () => SINT.marcar());
    // os que ninguém gravou são feitos aqui: sino de bronze, ferro batendo, água, carimbo e mordida (volume medido junto dos gravados: -23 a -28 dB)
    SONS.sino = toca((c, t, f = 392, v = 1) => { v *= .56; [[.5, .034, 2.4], [1, .05, 1.9], [1.19, .034, 1.3], [1.5, .022, .9], [2, .034, 1], [2.74, .016, .5], [3.76, .011, .3]].forEach(([k, a, d]) => tom(c, t, d, f * k, f * k * .999, a * v)); estalo(c, t, .03, 'bandpass', f * 6, .1 * v); });
    SONS.ferro = toca((c, t, v = 1) => { v *= .72; [[430, .06, .5], [631, .05, .42], [902, .045, .34], [1187, .035, .26], [1720, .025, .2], [2467, .016, .14]].forEach(([f, a, d]) => tom(c, t, d, f, f * .994, a * v, 'triangle')); estalo(c, t, .05, 'bandpass', 2300, .3 * v); estalo(c, t, .16, 'lowpass', 240, .5 * v); });
    SONS.agua = toca((c, t) => { sopro(c, t, .5, 420, 1500, .2, .7); sopro(c, t + .05, .8, 2600, 700, .1, .6); for (let i = 0; i < 12; i++) { const f = 380 + Math.random() * 900; tom(c, t + .1 + Math.random() * .7, .06 + Math.random() * .05, f, f * 1.8, .03); } });
    // v163: a praça torcendo (vozes misturadas) e o bip do controle do ar-condicionado
    SONS.torcida = toca((c, t) => { for (let i = 0; i < 9; i++) sopro(c, t + i * .1 + Math.random() * .05, .45 + Math.random() * .25, 480 + Math.random() * 420, 820 + Math.random() * 760, .085, 2.4); for (const f of [330, 392, 494, 587]) tom(c, t + .1 + Math.random() * .06, .85, f * .97, f * 1.05, .012, 'sawtooth'); });
    SONS.bip = toca((c, t) => { tom(c, t, .075, 2050, 2050, .035, 'triangle'); tom(c, t + .12, .1, 2050, 2050, .035, 'triangle'); });
    SONS.carimbo = toca((c, t) => { estalo(c, t, .1, 'lowpass', 190, .8); estalo(c, t, .035, 'bandpass', 800, .35); estalo(c, t + .012, .02, 'highpass', 2600, .1); });
    // v166: coisa pequena que cai na mesa (saquinho, carta, lhaminha pulando) e um ronco baixo (barril rolando, gente correndo, pedra cedendo)
    SONS.quedinha = toca((c, t, v = 1) => { estalo(c, t, .07, 'lowpass', 230, .2 * v); estalo(c, t, .02, 'bandpass', 1150, .08 * v); estalo(c, t + .055, .03, 'bandpass', 640, .04 * v); });
    SONS.ronco = toca((c, t, v = .5) => { estalo(c, t, .75, 'lowpass', 120, .7 * v); for (let i = 0; i < 9; i++) estalo(c, t + .04 + i * .07 + Math.random() * .03, .09, 'lowpass', 170 + Math.random() * 120, (.36 - i * .026) * v); });
    SONS.mordida = toca((c, t) => { estalo(c, t, .12, 'lowpass', 260, .7); for (let i = 0; i < 6; i++) estalo(c, t + .015 + i * .024 + Math.random() * .012, .03, 'bandpass', 900 + Math.random() * 1700, .3 - i * .035); estalo(c, t + .02, .05, 'bandpass', 420, .4); });
    G('dado', (c, t, f = 1) => { if (!BUF.dado) return false; if (f >= 1) amostra(c, t, 'dado', .85); });
    G('rolar', () => { if (!BUF.dado) return false; });
    return SONS;
  })();

  function capturar() {
    const cartas = new Map(), baralhos = {}, pacs = {};
    mesa.querySelectorAll('.carta[data-uid]').forEach(el => {
      cartas.set(el.dataset.uid, { r: el.getBoundingClientRect(), rp: el.querySelector('.pos').getBoundingClientRect(), pos: el.querySelector('.pos').style.transform, virada: el.dataset.virada, casa: !!el.closest('.slot') });
    });
    mesa.querySelectorAll('[data-baralho]').forEach(el => { baralhos[el.dataset.baralho] = el.getBoundingClientRect(); });
    mesa.querySelectorAll('[data-pac]').forEach(el => { pacs[el.dataset.pac] = el.querySelector('i').style.width; });
    return { cartas, baralhos, pacs };
  }

  function animar(antes) {
    const dur = DUR(), ease = pc() ? 'cubic-bezier(.22,.9,.28,1)' : 'cubic-bezier(.2,.8,.2,1)';
    let maior = 0;
    const novosPorDono = {};
    mesa.querySelectorAll('.carta[data-uid]').forEach(el => {
      const a = antes.cartas.get(el.dataset.uid);
      const r = el.getBoundingClientRect();
      const pos = el.querySelector('.pos'), inn = el.querySelector('.in');
      const virada = el.dataset.virada;
      // v149: a carta que ainda está voando (cópia na #camada) fica escondida mesmo se a mesa se redesenhar no meio do voo
      // (antes a carta de verdade aparecia na casa, translúcida e girando, antes da cópia chegar)
      const fimVoo = voando.get(el.dataset.uid);
      if (fimVoo && fimVoo > performance.now()) { el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: fimVoo - performance.now() }); return; }
      if (a && semVoo.has(el.dataset.uid)) { semVoo.delete(el.dataset.uid); el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 500 }); return; }
      if (a) {
        let dx = a.r.left - r.left, dy = a.r.top - r.top, sx = a.r.width / r.width, sy = a.r.height / r.height;
        // ajuste pequeno de leiaute na mesma casa (o quadro mudou uns poucos %): não anima, só fica no lugar novo.
        // Antes isso fazia as cartas do adversário "tremerem" de um lado para o outro a cada desenho.
        const mesmaCasa = a.casa && !!el.closest('.slot');
        const mexeu = mesmaCasa ? Math.abs(dx) + Math.abs(dy) > 14 || Math.abs(sx - 1) > .12 : Math.abs(dx) + Math.abs(dy) > 1 || Math.abs(sx - 1) > .02;
        // da mão (ou do meio) para uma casa do campo: sai da mão subindo, viaja reta e cai pesada, sem girar
        const pousa = mexeu && !a.casa && !!el.closest('.slot');
        if (pousa && hist()) {
          // Modo História: a carta sai da mão já como vai ficar (virada ou não, de pé ou deitada), sem girar,
          // num caminho reto e longo como no Master Duel: sobe da mão, passa acima da casa e desce nela
          // duração pela distância (especificação: curta 250–350, média 350–500, longa 450–650 ms), já no ritmo do Modo História
          const ra = a.rp && a.rp.width ? a.rp : a.r, dd = ra ? Math.hypot(ra.left - r.left, ra.top - r.top) : 400;
          const voo = Math.round((500 + Math.min(60, dd * .06)) * (el.dataset.dono === String(EU) ? 1 : 1.1)); // v142: ~0,5 s, como no Master Duel (470 ms medidos)
          voarHist(el, a.r, voo, a.rp);
          pousar(el, voo);
          // o efeito só aparece depois que a carta assentou e o encaixe terminou
          maior = Math.max(maior, voo + 600); // v149: espera o emblema da posição aparecer antes do efeito
        } else if (pousa && pc()) {
          // computador: a carta desliza da mão até a casa numa curva só, cresce um pouco no meio e assenta macia
          // (a do adversário sai pequena da mão dele: voa um pouco mais devagar para dar para acompanhar)
          const voo = dur * (el.dataset.dono === String(EU) ? 1.35 : 1.7), cx = r.width / 2, cy = r.height / 2;
          // a mão do adversário é uma fileira de miniaturas: a carta sai dali já com metade do tamanho, para dar para ver
          if (sx < .45) { const k = .45, mx = a.r.left + a.r.width / 2, my = a.r.top + a.r.height / 2; dx = mx - r.width * k / 2 - r.left; dy = my - r.height * k / 2 - r.top; sx = sy = k; }
          // v116: um movimento só, contínuo, da mão até a casa (sem subir e depois bater: parecia andar duas vezes)
          el.animate([
            { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0', zIndex: 60, filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.4))' },
            { transform: 'none', transformOrigin: '0 0', zIndex: 60, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.5))' }], { duration: voo, easing: 'cubic-bezier(.22,.75,.25,1)' });
          // a carta vira no ar (a do adversário sai virada da mão dele; a baixada vira de costas) em vez de trocar de repente
          // a baixada ainda não tem a frente desenhada (fica virada): põe a frente só durante o voo, senão aparece um retângulo vazio
          const cf = S.todas.get(el.dataset.uid), fr = el.querySelector('.face.frente');
          if (a.virada === '0' && virada === '1' && cf && fr && !fr.innerHTML.trim()) { fr.innerHTML = frente(cf); setTimeout(() => { if (el.isConnected && el.dataset.virada === '1') fr.innerHTML = ''; }, voo + 50); }
          // durante o voo a carta passa por cima da mão e das outras fileiras
          const sec = el.closest('.mesa > section');
          if (sec) { sec.style.zIndex = 70; setTimeout(() => { sec.style.zIndex = ''; }, voo + 30); }
          if (a.virada !== virada) inn.animate([{ transform: `rotateY(${a.virada === '1' ? 180 : 0}deg)` }, { transform: `rotateY(${a.virada === '1' ? 180 : 0}deg)`, offset: .2 }, { transform: `rotateY(${virada === '1' ? 180 : 0}deg)`, offset: .75 }, { transform: `rotateY(${virada === '1' ? 180 : 0}deg)` }], { duration: voo, easing: 'ease-in-out' });
          pousar(el, voo * .92);
          maior = Math.max(maior, voo + 200);
        } else if (pousa) {
          const voo = dur * 1.5, cx = r.width / 2, cy = r.height / 2;
          const alto = Math.max(sx, 1) * 1.28;
          el.animate([
            { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0', zIndex: 60, filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.4))' },
            { transform: `translate(${dx - cx * (alto - sx)}px,${dy - 34 - cy * (alto - sy)}px) scale(${alto})`, transformOrigin: '0 0', zIndex: 60, offset: .25, filter: 'drop-shadow(0 22px 16px rgba(0,0,0,.5))', easing: 'ease-in-out' },
            { transform: `translate(${-cx * .3}px,${-cy * .3 - 26}px) scale(1.3)`, transformOrigin: '0 0', zIndex: 60, offset: .78, filter: 'drop-shadow(0 26px 18px rgba(0,0,0,.5))', easing: 'cubic-bezier(.6,0,1,.6)' },
            { transform: 'none', transformOrigin: '0 0', zIndex: 60, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.5))' }], { duration: voo });
          pousar(el, voo);
          maior = Math.max(maior, voo + 300);
        } else if (mexeu) {
          el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0', zIndex: 60 }, { transform: 'none', transformOrigin: '0 0', zIndex: 60 }], { duration: dur, easing: ease });
        }
        if (!pousa && a.pos && a.pos !== pos.style.transform && !el.closest('.slot')) {
          // na mão, o leque só se reacomoda (a inclinação muda quando entra ou sai carta): desliza, sem o giro da defesa
          pos.animate([{ transform: a.pos }, { transform: pos.style.transform }], { duration: dur, easing: ease });
        } else if (!pousa && a.pos && a.pos !== pos.style.transform) {
          // defesa em pé: a carta dá um girinho (encolhe, vira um pouco e assenta); deitada: gira até deitar e quica
          // gira até a posição nova, levanta um pouco no meio do giro e assenta com um quique
          const para = pos.style.transform, deita = para === DEFESA;
          pos.animate([{ transform: a.pos }, { transform: `rotate(${deita ? 50 : 40}deg) translateY(0px) scale(1.12)`, offset: .45 }, { transform: `rotate(${deita ? 95 : -5}deg) translateY(0px) scale(1.02)`, offset: .8 }, { transform: para }],
            { duration: dur * 1.3, easing: 'cubic-bezier(.3,.7,.3,1)' });
        }
        if (!pousa && a.virada !== virada) {
          const dv = hist() ? 560 : dur * 1.2;
          const de = a.virada === '1' ? 180 : 0, para = virada === '1' ? 180 : 0;
          // v157: no Modo História a carta baixada (Indireta ativada, Personagem revelado) se ergue um pouco, vira de lado
          // devagar e assenta (antes virava em 150 ms, de uma vez)
          if (hist()) inn.animate([
            { transform: `rotateY(${de}deg)`, scale: 1, filter: 'none' },
            { transform: `rotateY(${de}deg)`, scale: 1.08, filter: 'brightness(1.1)', offset: .22, easing: 'cubic-bezier(.45,0,.55,1)' },
            { transform: `rotateY(${(de + para) / 2}deg)`, scale: 1.12, filter: 'brightness(1.5)', offset: .55, easing: 'cubic-bezier(.3,.7,.4,1)' },
            { transform: `rotateY(${para}deg)`, scale: 1.04, filter: 'brightness(1.15)', offset: .82 },
            { transform: `rotateY(${para}deg)`, scale: 1, filter: 'none' }], { duration: dv });
          else inn.animate([{ transform: `rotateY(${de}deg)` }, { transform: `rotateY(${para}deg)` }], { duration: dv, easing: 'ease-in-out' });
          maior = Math.max(maior, dv);
        }
        if (mexeu) maior = Math.max(maior, dur);
      } else {
        const cf = S.todas.get(el.dataset.uid);
        if (cf && cf.fusao && el.closest('.slot')) {
          // a fusão nasce do centro do redemoinho (o "puf"), cresce no ar e voa até a casa dela
          const c0 = centroFusao; centroFusao = null;
          const ox = c0 ? c0[0] - (r.left + r.width / 2) : 0, oy = c0 ? c0[1] - (r.top + r.height / 2) : 0;
          el.animate([{ opacity: 0, transform: `translate(${ox}px,${oy}px) scale(.2) rotate(-200deg)`, filter: 'brightness(3)', zIndex: 60 },
            { opacity: 1, transform: `translate(${ox}px,${oy - 30}px) scale(1.5) rotate(0deg)`, filter: 'brightness(1.8) drop-shadow(0 0 18px #ffd27a)', offset: .45, zIndex: 60, easing: 'ease-in-out' },
            { opacity: 1, transform: `translate(${ox * .3}px,${oy * .3 - 30}px) scale(1.35)`, filter: 'brightness(1.4) drop-shadow(0 20px 16px rgba(0,0,0,.5))', offset: .75, zIndex: 60, easing: 'cubic-bezier(.6,0,1,.6)' },
            { opacity: 1, transform: 'none', filter: 'none', zIndex: 60 }], { duration: dur * 2.2, easing: 'linear' });
          pousar(el, dur * 2.2);
          maior = Math.max(maior, dur * 2.2 + 300);
          return;
        }
        const vd = vemDe.get(el.dataset.uid);
        if (vd) {
          // veio do meio da tela (a compra revelada): voa de lá direto para a mão
          vemDe.delete(el.dataset.uid);
          // v160: a Sincro vai do meio da tela para a casa num voo só, com o mesmo pouso das outras cartas
          if (hist() && el.closest('.slot')) {
            const voo = Math.round(720 * Math.sqrt(R() / 1.3));
            voarHist(el, vd, voo, null, { sobre: true, vira: el.dataset.dono !== String(EU) });
            pousar(el, voo);
            maior = Math.max(maior, voo + 350);
            return;
          }
          const dx = vd.left - r.left, dy = vd.top - r.top, sx = vd.width / r.width, sy = vd.height / r.height;
          el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0', zIndex: 60 }, { transform: 'none', transformOrigin: '0 0', zIndex: 60 }], { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)' });
          maior = Math.max(maior, dur);
          return;
        }
        const b = antes.baralhos[el.dataset.dono];
        const k = novosPorDono[el.dataset.dono] = (novosPorDono[el.dataset.dono] || 0) + 1;
        const atraso = (k - 1) * 110;
        if (b && b.width) {
          const dx = b.left - r.left, dy = b.top - r.top, sx = b.width / r.width, sy = b.height / r.height;
          el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0', zIndex: 60 }, { transform: 'none', transformOrigin: '0 0', zIndex: 60 }], { duration: dur, delay: atraso, easing: ease, fill: 'backwards' });
          if (virada === '0' && !el.closest('.slot')) inn.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(180deg)', offset: .35 }, { transform: 'rotateY(0deg)' }], { duration: dur * 1.3, delay: atraso, easing: 'ease-in-out', fill: 'backwards' });
          if (el.closest('.slot')) pousar(el, dur + atraso);
          else if (el.dataset.dono === String(EU) || hist()) setTimeout(som.compra, atraso); // v128: a compra do adversário também tem som
        } else {
          el.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: dur, delay: atraso, fill: 'backwards' });
        }
        maior = Math.max(maior, dur * 1.3 + atraso);
      }
    });
    mesa.querySelectorAll('[data-pac]').forEach(el => {
      const w0 = antes.pacs[el.dataset.pac], i = el.querySelector('i');
      if (w0 && w0 !== i.style.width) i.animate([{ width: w0 }, { width: i.style.width }], { duration: 600, easing: 'ease-out' });
    });
    return new Promise(r => setTimeout(r, maior));
  }

  // força do pouso: Personagem forte racha o chão; cartas viradas e de trás pousam leve
  function pesoDe(el) {
    const c = S && S.todas.get(el.dataset.uid);
    if (!c || c.tipo !== 'parente' || el.dataset.virada === '1') return 0;
    const n = c.nivel || 0, a = atk(c);
    return n >= 7 || a >= 2800 ? 3 : n >= 5 || a >= 2000 ? 2 : 1;
  }
  // chão rachado: rachaduras tortas que correm do centro para fora, com galhos, um afundado no meio e lascas.
  // Fica um tempo no tabuleiro e some devagar.
  function rachadura(x, y, tam) {
    const d = document.createElement('div');
    d.className = 'fx racha';
    const seg = [], R = () => Math.random();
    const galho = (px, py, ang, comp, larg, atraso, nivel) => {
      for (let s = 0, n = 3 + Math.floor(R() * 3); s < n && comp > 2; s++) {
        ang += (R() - .5) * .9;
        const L = comp / n * (.7 + R() * .6), qx = px + Math.cos(ang) * L, qy = py + Math.sin(ang) * L * .78;
        seg.push({ d: `M${px.toFixed(1)} ${py.toFixed(1)} L${qx.toFixed(1)} ${qy.toFixed(1)}`, w: larg, t: atraso });
        if (nivel < 2 && R() < .3) galho(qx, qy, ang + (R() < .5 ? -1 : 1) * (.5 + R() * .6), comp * .45, larg * .6, atraso + 40, nivel + 1);
        px = qx; py = qy; larg *= .72; atraso += 26 + R() * 22;
      }
    };
    for (let k = 0, n = 6 + Math.floor(R() * 3); k < n; k++) galho(50 + (R() - .5) * 4, 50 + (R() - .5) * 4, (k / n) * Math.PI * 2 + R() * .6, 28 + R() * 22, 2.6 + R() * 1.2, R() * 30, 0);
    const linhas = cls => seg.map(s => `<path pathLength="1" class="${cls}" style="stroke-width:${s.w.toFixed(2)};animation-delay:${s.t | 0}ms" d="${s.d}"/>`).join('');
    const lascas = Array.from({ length: 7 }, () => { const a = R() * Math.PI * 2, r = 4 + R() * 9; return `<rect x="${(50 + Math.cos(a) * r).toFixed(1)}" y="${(50 + Math.sin(a) * r * .8).toFixed(1)}" width="${(1 + R() * 1.6).toFixed(1)}" height="${(.8 + R()).toFixed(1)}" transform="rotate(${R() * 90 | 0} 50 50)"/>`; }).join('');
    d.innerHTML = `<svg viewBox="0 0 100 100"><ellipse class="r-buraco" cx="50" cy="50" rx="14" ry="11"/><g class="r-sombra">${linhas('')}</g><g class="r-luz">${linhas('')}</g><g class="r-lasca">${lascas}</g></svg>`;
    d.style.cssText = `width:${tam}px;height:${tam}px;transform:translate(${x - tam / 2}px,${y - tam / 2}px)`;
    campoEl.after(d); // no chão: fica por baixo das cartas
    sumir(d, d.animate([{ opacity: 1 }, { opacity: 1, offset: .78 }, { opacity: 0 }], { duration: 4200, easing: 'ease-in', fill: 'forwards' }));
  }
  // a pancada no tabuleiro: as outras cartas pulam com a onda (as mais perto pulam mais e antes)
  function sacudirCampo(x, y, fonte, forca) {
    mesa.querySelectorAll('.slot .carta').forEach(el => {
      if (el === fonte) return;
      const [cx, cy] = meio(el), dist = Math.hypot(cx - x, cy - y), meu = !!el.closest('.meu');
      const k = Math.max(meu ? .35 : .12, 1 - dist / 520) * forca * (meu ? 1 : .55);
      el.animate([{ transform: 'none' }, { transform: `translateY(${-14 * k}px) rotate(${(Math.random() - .5) * 8 * k}deg)`, offset: .3, easing: 'ease-in' },
        { transform: `translateY(${2 * k}px) rotate(${(Math.random() - .5) * 2 * k}deg)`, offset: .62 }, { transform: `translateY(${-3 * k}px)`, offset: .8 }, { transform: 'none' }],
        { duration: 420, delay: dist * .4, easing: 'ease-out' });
    });
  }
  // carta baixada no campo: no fim do voo, bate na mesa com peso (anel, poeira, "tum"); as fortes racham o chão e tremem a mesa
  // a hora exata em que cada carta bate na mesa: quem invoca espera isto (e não o fim da animação) para soltar som e efeito
  const pousos = new Map();
  const pouso = c => (c && pousos.get(c.uid)) || Promise.resolve();
  // a ligação entre cada Equipamento e o Personagem que o usa
  function elos() {
    let svg = mesa.querySelector('svg.elos');
    const pares = [];
    for (const P of S.jogadores) for (const L of P.fundo) if (L && L.sub === 'equip' && !L.moita && L.equipado) {
      const m = S.todas.get(L.equipado), a = elDe(L), b = m && noCampo(m) && elDe(m);
      if (a && b) pares.push([a, b, L.uid, m.uid]);
    }
    if (!pares.length) { if (svg) svg.remove(); return; }
    if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'elos'); mesa.append(svg); }
    const m0 = mesa.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${m0.width} ${m0.height}`);
    // no computador a ligação só aparece com o mouse em cima do Personagem ou do Equipamento
    svg.classList.toggle('so-hov', pc());
    svg.innerHTML = pares.map(([a, b, ua, ub]) => {
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const x1 = ra.left + ra.width / 2 - m0.left, y1 = ra.top + ra.height / 2 - m0.top, x2 = rb.left + rb.width / 2 - m0.left, y2 = rb.top + rb.height / 2 - m0.top;
      const cx = (x1 + x2) / 2 + (y2 - y1) * .25, cy = (y1 + y2) / 2 - (x2 - x1) * .25;
      const on = hovUid === ua || hovUid === ub ? 'on' : '', d = `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
      // v169: no duelo novo, um cordão firme (contorno escuro e miolo dourado), sem pontilhado e sem correr
      return (hist() ? `<path data-a="${ua}" data-b="${ub}" class="fora ${on}" d="${d}"/>` : '') + `<path data-a="${ua}" data-b="${ub}" class="${on}" d="${d}"/>`;
    }).join('');
  }
  const elosHov = () => mesa.querySelectorAll('svg.elos path').forEach(p => p.classList.toggle('on', !!hovUid && (p.dataset.a === hovUid || p.dataset.b === hovUid)));
  let jeitoPouso = 0;
  function pousar(el, atraso) {
    let chegou;
    if (el.dataset.uid) pousos.set(el.dataset.uid, new Promise(r => { chegou = r; }));
    setTimeout(som.voo, Math.max(0, atraso * .2));
    setTimeout(() => {
      if (chegou) chegou();
      if (!el.isConnected) return;
      const peso = pesoDe(el), casa = el.closest('.slot') || el;
      const cSinc = hist() && el.dataset.uid && S.todas.get(el.dataset.uid);
      if (cSinc && cSinc.sincro && som.pousoSincro) som.pousoSincro(peso >= 3); else som.baque(peso);
      if (hist()) { impactoHist(el, casa, peso); return; }
      const inn = el.querySelector('.in'), base = inn ? getComputedStyle(inn).transform : 'none', b = base === 'none' ? '' : base + ' ';
      if (inn) inn.animate([{ transform: b + 'scale(1.06,.9)' }, { transform: b + 'scale(.98,1.03)', offset: .5 }, { transform: base }], { duration: 200, easing: 'ease-out' });
      const [x, y] = meio(casa), w = casa.getBoundingClientRect().width;
      const k = [0.8, 1, 1.35, 1.9][peso];
      // 4 jeitos de assentar, sorteados sem repetir o anterior: anel e poeira, moldura que se abre,
      // estrelinhas que espirram pelos cantos e um sopro de vento que varre para os lados
      const jeito = el.dataset.virada === '1' ? 0 : (jeitoPouso = (jeitoPouso + 1 + Math.floor(Math.random() * 3)) % 4);
      const er = (el.querySelector('.pos') || el).getBoundingClientRect(), cw = er.width, ch = er.height; // .pos: em defesa a carta está deitada
      // computador: só um encaixe discreto (um aro fino que fecha na carta), sem riscos de luz nem poeira
      if (pc()) {
        fx('encaixe', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1.08)`, opacity: 0 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1)`, opacity: .8, offset: .5 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1)`, opacity: 0 }], { duration: 420, easing: 'ease-out' }, `width:${cw + 4}px;height:${ch + 4}px`);
        return;
      }
      if (jeito === 0) {
        fx('pouso', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.4)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(${1.9 * k})`, opacity: 0 }], { duration: 480 + peso * 80, easing: 'cubic-bezier(.1,.7,.3,1)' });
        for (let i = 0, n = [6, 10, 16, 26][peso]; i < n; i++) {
          const ang = Math.random() * Math.PI * 2, d = (22 + Math.random() * 30) * k;
          fx('poeira', [{ transform: `translate(${x}px,${y}px) scale(${k})`, opacity: .85 }, { transform: `translate(${x + Math.cos(ang) * d}px,${y + Math.sin(ang) * d * .6}px) scale(.3)`, opacity: 0 }], { duration: 420 + Math.random() * 250 + peso * 60, easing: 'ease-out' });
        }
      } else if (jeito === 1) {
        for (let i = 0; i < 2; i++) fx('moldura-pouso', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(${1.35 + i * .3 + peso * .1})`, opacity: 0 }], { duration: 420 + i * 140, delay: i * 70, easing: 'cubic-bezier(.1,.7,.3,1)' }, `width:${cw}px;height:${ch}px`);
      } else if (jeito === 2) {
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let i = 0; i < 2 + peso; i++) {
          const x0 = x + sx * cw / 2, y0 = y + sy * ch / 2, d = (14 + Math.random() * 22) * k, ang = Math.atan2(sy, sx) + (Math.random() - .5) * .9;
          fx('faisca', [{ transform: `translate(${x0}px,${y0}px) rotate(45deg) scale(1.2)`, opacity: 1 }, { transform: `translate(${x0 + Math.cos(ang) * d}px,${y0 + Math.sin(ang) * d}px) rotate(225deg) scale(.2)`, opacity: 0 }], { duration: 380 + Math.random() * 220, easing: 'ease-out' });
        }
      } else {
        for (let i = 0, n = [5, 7, 10, 14][peso]; i < n; i++) {
          const lado = i % 2 ? 1 : -1, yy = y + (Math.random() - .5) * ch * .8, d = (40 + Math.random() * 40) * k;
          fx('vento', [{ transform: `translate(${x + lado * cw * .3}px,${yy}px) translate(-50%,-50%) scaleX(.3)`, opacity: .8 }, { transform: `translate(${x + lado * (cw * .5 + d)}px,${yy}px) translate(-50%,-50%) scaleX(1)`, opacity: 0 }], { duration: 360 + Math.random() * 200, easing: 'ease-out' });
        }
      }
      if (peso >= 3) {
        // pancada de verdade: racha o chão, uma onda corre pela mesa, as outras cartas pulam e a mesa sacode forte
        rachadura(x, y, w * 3.2);
        som.estrondo();
        fx('onda', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.3)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(7)`, opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.1,.7,.3,1)' });
        if (!hist()) fx('clarao', [{ opacity: .55 }, { opacity: 0 }], { duration: 260, easing: 'ease-out' });
        sacudirCampo(x, y, el, 1);
        mesa.animate([{ transform: 'none' }, { transform: 'translate(-9px,11px) rotate(-.4deg)' }, { transform: 'translate(8px,-7px) rotate(.35deg)' }, { transform: 'translate(-6px,5px)' }, { transform: 'translate(4px,-3px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
        if (navigator.vibrate) navigator.vibrate([60, 30, 90, 20, 40]);
      } else if (peso >= 2) {
        sacudirCampo(x, y, el, .35);
        mesa.animate([{ transform: 'none' }, { transform: 'translate(-3px,3px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'translate(-1px,1px)' }, { transform: 'none' }], { duration: 240 });
        if (navigator.vibrate) navigator.vibrate(18);
      }
    }, atraso);
  }

  // a música de fundo segue o seu baralho (quem joga por você, no ?robo, também ouve)
  const mundoDaMusica = () => S && S.jogadores[EU] && S.jogadores[EU].mundo || null;
  function render() {
    if (!S) return Promise.resolve();
    if (!S.fim && cfg.musica !== false) { const q = mundoDaMusica(); if (q) som.musica.tocar(q); }
    const antes = capturar();
    document.body.classList.toggle('hist-on', hist());
    if (hist()) document.body.dataset.mundoH = S.historia ? S.historia.mundo || 'fantasia' : 'familia'; else delete document.body.dataset.mundoH; // v165: letra e metal de cada mundo
    try { if (!corr.selos.size && document.querySelector('.corrente-escuro')) tirarEscuro(); } catch (e) { }
    pousos.clear();
    document.documentElement.style.setProperty('--fase', -Math.round(performance.now() % 2400) + 'ms');
    desenhar();
    return animar(antes);
  }

  const elDe = c => c && mesa.querySelector(`.carta[data-uid="${c.uid}"]`);
  const elJog = P => mesa.querySelector(P.id === EU ? '.meu-info' : `.op[data-jog="${P.id}"]`);

  // tira o efeito da tela no fim da animação, sem voltar ao estado sem animação (era isso que fazia o texto piscar)
  function sumir(d, an) { const fora = () => d.remove(); an.finished.then(fora, fora); return an; }
  function flutuar(el, texto, tipo = 'info') {
    if (!el) return;
    if (hist() && texto === 'Efeito!' && el.classList.contains('carta')) { efeitoMonstroHist(el); return; } // a cena do efeito já conta o resto
    if (hist() && GH && el.classList.contains('carta')) { // v165
      if (/^(Segurou|Empate)!$/.test(texto)) return; // o golpe já mostrou, no instante da batida
      if (texto === 'Anulado!') { avisoHist(el, texto, '#ff9ec4'); return; }
      if (texto === 'Protegido!') { const r = el.getBoundingClientRect(), meu = el.dataset.dono === String(EU); GH.anteparo({ ax: r.left + r.width / 2, ay: r.top + r.height / 2, aw: Math.min(r.width, r.height), ux: 0, uy: meu ? 1 : -1, E2: 'divino' }); avisoHist(el, texto, '#ffe08a'); return; }
    }
    const r = el.getBoundingClientRect();
    const d = document.createElement('div');
    d.className = 'flut ' + tipo; d.textContent = texto;
    d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.top + r.height / 2) + 'px';
    // v161: o texto sobre alguém fica junto do painel dele, sem cobrir o nome (em cima do seu, embaixo do adversário)
    if (quatro() && el.classList.contains('op')) { const b = (el.querySelector('.op-cab') || el).getBoundingClientRect(); d.style.left = (b.left + b.right) / 2 + 'px'; d.style.top = b.bottom + 46 + 'px'; } // v167: logo abaixo do painel de quem é
    else if (hist() && !el.classList.contains('carta')) { const pn = el.querySelector('[data-pac]') ? el : null; if (pn) d.style.left = (el.classList.contains('meu-info') ? r.right + 52 : (el.querySelector('.op-cab') || el).getBoundingClientRect().left - 52) + 'px'; } // v163: ao lado do painel (em cima dele agora fica a habilidade)
    camada.append(d);
    // ganhou ou perdeu ATQ: a carta acende (dourada) ou apaga (vermelha) por um instante
    if (MH && hist() && /ATQ/.test(texto) && el.classList.contains('carta')) MH.forca(el, tipo !== 'dano'); // v161: setas pintadas subindo ou descendo na carta
    else if (/ATQ/.test(texto) && el.classList.contains('carta')) {
      const cor = tipo === 'dano' ? '#ff4a3a' : '#ffd24a';
      fx('aura-forca', [{ opacity: 0, transform: `translate(${r.left}px,${r.top}px) scale(1.12)` }, { opacity: 1, transform: `translate(${r.left}px,${r.top}px) scale(1)`, offset: .25 }, { opacity: 0, transform: `translate(${r.left}px,${r.top}px) scale(1)` }],
        { duration: 800, easing: 'ease-out' }, `width:${r.width}px;height:${r.height}px;--cor:${cor}`);
      if (tipo !== 'dano') for (let k = 0; k < 6; k++) {
        const x = r.left + r.width * (.15 + .7 * Math.random()), y = r.top + r.height * (.5 + .4 * Math.random());
        fx('faisca', [{ transform: `translate(${x}px,${y}px)`, opacity: 1 }, { transform: `translate(${x}px,${y - 40 - Math.random() * 30}px) scale(.4)`, opacity: 0 }], { duration: 600 + Math.random() * 300, delay: k * 40, easing: 'ease-out', fill: 'backwards' });
      }
    }
    sumir(d, d.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-90%) scale(1.15)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-200%) scale(1)', opacity: 0 }], { duration: hist() ? 2200 : 1300, easing: 'ease-out', fill: 'forwards' }));
  }
  function tremer(el, forte) {
    if (forte && window.Mesa3D && window.Mesa3D.tremer) window.Mesa3D.tremer(1);
    if (!el) return;
    const x = forte ? 7 : 4;
    el.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${x}px)` }, { transform: `translateX(${x}px)` }, { transform: `translateX(-${x / 2}px)` }, { transform: 'translateX(0)' }], { duration: 320 });
  }

  /* faixa de fase (como no Master Duel): a fita corre da direita pela mesa, o texto inclinado entra com um rastro,
     segura um instante e sai pela esquerda. Azul na sua vez, vermelha na vez dos outros; "grande" na troca de vez */
  const AZUL = '#2f7bff', VERMELHO = '#e2304a';
  const corDaVez = P => P && P.id === EU ? AZUL : VERMELHO;
  async function faixa(txt, sub = '', cor = '', o = {}) {
    await livre();
    const d = document.createElement('div');
    d.className = 'faixa' + (o.grande ? ' grande' : o.pequena ? ' pequena' : '');
    d.style.setProperty('--cor', cor || '#c98a2b');
    d.innerHTML = `<i class="fx-fita"></i><i class="fx-brilho"></i><b>${esc(txt)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}`;
    camada.append(d);
    if (hist() && o.grande) som.vezMD(S.vez === EU); else if (!(hist() && o.pequena)) som.vez(); // v173: "Fulano começa" tocava o som da SUA vez, e a faixa da vez vem logo depois com o som certo
    const k = Math.sqrt(R()), fita = d.querySelector('.fx-fita'), brilho = d.querySelector('.fx-brilho'), tx = [...d.querySelectorAll('b, span')];
    fita.animate([{ transform: 'scaleX(0)', transformOrigin: '100% 50%', opacity: .4 }, { transform: 'scaleX(1)', transformOrigin: '100% 50%', opacity: 1 }], { duration: 240 * k, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    brilho.animate([{ transform: 'translateX(110vw) skewX(-24deg)', opacity: 0 }, { transform: 'translateX(40vw) skewX(-24deg)', opacity: 1, offset: .4 }, { transform: 'translateX(-30vw) skewX(-24deg)', opacity: 0 }], { duration: 620 * k, easing: 'ease-out', fill: 'both' });
    const ent = tx.map((t, i) => t.animate([{ transform: 'translateX(90px) skewX(-14deg)', opacity: 0, filter: 'blur(6px)' }, { transform: 'translateX(-4px) skewX(-8deg)', opacity: 1, filter: 'blur(0)', offset: .75 }, { transform: 'skewX(-8deg)', opacity: 1, filter: 'blur(0)' }], { duration: 300 * k, delay: (60 + i * 50) * k, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }));
    await acabou(ent[0]);
    await espera(o.grande ? 720 : o.pequena ? 420 : 560);
    tx.forEach((t, i) => t.animate([{ transform: 'skewX(-8deg)', opacity: 1, filter: 'blur(0)' }, { transform: 'translateX(-110px) skewX(-14deg)', opacity: 0, filter: 'blur(6px)' }], { duration: 220 * k, delay: i * 30 * k, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' }));
    await acabou(fita.animate([{ transform: 'scaleX(1)', transformOrigin: '0 50%', opacity: 1 }, { transform: 'scaleX(0)', transformOrigin: '0 50%', opacity: 0 }], { duration: 260 * k, delay: 60 * k, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' }));
    d.remove();
  }

  /* letreiro grande (DUELO!, VITÓRIA!, ATAQUE DIRETO): as letras chegam espalhadas e grandes, se juntam com
     um tranco e um brilho, seguram e saem. "passa": o texto atravessa a tela da direita para a esquerda */
  async function letreiro(txt, tipo = 'junta', cor = '#ffffff', mudo = false) {
    // v146: no Modo História a faixa ATAQUE DIRETO entra junto com o golpe (ataqueHist), como no Master Duel; a do motor,
    // que vinha antes e esperava, sairia repetida
    if (hist() && tipo === 'passa' && txt === 'Ataque direto') return;
    await livre();
    const k = Math.sqrt(R());
    const d = document.createElement('div');
    d.className = 'letreiro ' + tipo;
    d.style.setProperty('--cor', cor);
    d.innerHTML = `<i class="lt-luz"></i><b>${[...txt].map(ch => ch === ' ' ? '<span class="esp"> </span>' : `<span>${esc(ch)}</span>`).join('')}</b>`;
    camada.append(d);
    const luz = d.querySelector('.lt-luz'), b = d.querySelector('b'), letras = [...b.querySelectorAll('span:not(.esp)')];
    if (tipo === 'passa') {
      som.investida && som.investida();
      luz.animate([{ opacity: 0, transform: 'scaleY(.2)' }, { opacity: 1, transform: 'scaleY(1)', offset: .2 }, { opacity: 1, offset: .75 }, { opacity: 0, transform: 'scaleY(.6)' }], { duration: 900 * k, fill: 'both' });
      await acabou(b.animate([
        { transform: 'translateX(70vw) skewX(-16deg)', opacity: 0, filter: 'blur(10px)' },
        { transform: 'translateX(2vw) skewX(-10deg)', opacity: 1, filter: 'blur(0)', offset: .28 },
        { transform: 'translateX(-2vw) skewX(-10deg)', opacity: 1, filter: 'blur(0)', offset: .72 },
        { transform: 'translateX(-70vw) skewX(-16deg)', opacity: 0, filter: 'blur(10px)' }], { duration: 900 * k, easing: 'cubic-bezier(.3,.7,.6,.3)', fill: 'both' }));
      d.remove();
      return;
    }
    // v157: o DUELO! do começo tem o som de início do próprio duelo (o choque de golpe quase não se ouvia por cima da música)
    if (!mudo) { if (hist() && /^duel/i.test(txt) && som.inicio) som.inicio(); else som.choque(true); }
    const corrLt = hist() && /corr/.test(tipo); // v161: CORRENTE e RESOLVE entram e saem ligeiros (RESOLVE levava 1,6 s)
    const rap = /rapido/.test(tipo), LD = rap ? 200 : corrLt ? 250 : 460, LA = rap ? 12 : corrLt ? 18 : 45; // v146: 'rapido' = a faixa do ataque direto, que precisa sumir antes do golpe
    letras.forEach((l, i) => {
      const dx = (Math.random() - .5) * 260, dy = (Math.random() - .5) * 180, rot = (Math.random() - .5) * 50, s = 2 + Math.random() * 1.4;
      l.animate([
        { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${s})`, opacity: 0, filter: 'blur(8px)' },
        { transform: 'translate(0,0) rotate(0) scale(.92)', opacity: 1, filter: 'blur(0)', offset: .75 },
        { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: LD * k, delay: i * LA * k, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'both' });
    });
    const junta = (LD + letras.length * LA) * k;
    luz.animate([{ opacity: 0, transform: 'scaleX(.1)' }, { opacity: 0, transform: 'scaleX(.1)', offset: .55 }, { opacity: 1, transform: 'scaleX(1.05)', offset: .7 }, { opacity: .8, transform: 'scaleX(1)' }], { duration: junta + 200 * k, fill: 'both' });
    await espera(junta / R());
    b.animate([{ transform: 'scale(1.08)', filter: 'brightness(2)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 260 * k, easing: 'ease-out' });
    await espera(rap ? 120 : corrLt ? 210 : 760);
    luz.animate([{ opacity: .8 }, { opacity: 0 }], { duration: 320 * k, fill: 'forwards' });
    await acabou(b.animate([{ transform: 'scale(1)', opacity: 1, letterSpacing: '0em', filter: 'blur(0)' }, { transform: 'scale(1.25)', opacity: 0, letterSpacing: '.12em', filter: 'blur(6px)' }], { duration: (rap ? 180 : corrLt ? 210 : 340) * k, easing: 'ease-in', fill: 'forwards' }));
    d.remove();
  }

  /* a mira do ataque: um feixe sai do atacante até o alvo e um anel trava em cima dele (antes da investida) */
  async function mirar(el, alvoEl) {
    if (!el || !alvoEl) return;
    // Modo História: sem linha nem círculo de mira. O alvo escolhido sobe um pouco e trava com o contorno dourado
    // firme; a energia do efeito (ou o golpe) é que vai até ele depois
    if (hist()) {
      som.marcar && som.marcar();
      const pe = alvoEl.querySelector('.pos') || alvoEl;
      pe.animate([{ translate: '0 0', filter: 'none' }, { translate: '0 -8px', filter: 'brightness(1.12) drop-shadow(0 0 0 #ffd77a) drop-shadow(0 0 12px #ffc04a)', offset: .35 }, { translate: '0 -8px', filter: 'brightness(1.12) drop-shadow(0 0 0 #ffd77a) drop-shadow(0 0 12px #ffc04a)', offset: .8 }, { translate: '0 0', filter: 'none' }], { duration: 700, easing: 'ease-out' });
      await new Promise(r_ => setTimeout(r_, 320));
      return;
    }
    const k = Math.sqrt(R());
    const [x1, y1] = meio(el), [x2, y2] = meio(alvoEl);
    const dist = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const feixe = fx('mira-feixe', [
      { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(0)`, opacity: 1 },
      { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: .35 },
      { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: .8 },
      { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(1)`, opacity: 0 }], { duration: 620 * k, easing: 'cubic-bezier(.2,.8,.3,1)' }, `width:${dist}px`);
    const r = alvoEl.getBoundingClientRect(), tam = Math.max(60, Math.min(r.width, r.height) * 1.15);
    fx('mira-anel', [
      { transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(2.2) rotate(-60deg)`, opacity: 0 },
      { transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(1) rotate(0deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(1.06) rotate(0deg)`, opacity: 1, offset: .8 },
      { transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(.9) rotate(0deg)`, opacity: 0 }], { duration: 620 * k, delay: 120 * k, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }, `width:${tam}px;height:${tam}px`);
    som.marcar && som.marcar();
    await new Promise(r_ => setTimeout(r_, 430 * k));
    return feixe;
  }

  /* a carta comprada na sua vez: sai do baralho virada, vem para o meio, vira com um anel dourado e vai para a mão */
  const vemDe = new Map(); // carta nova que aparece vindo de um lugar da tela (e não do baralho)
  // Modo História, como pediu o Carlos: o baralho vai para o meio da tela, a carta é puxada de cima dele
  // (a sua vira para você; a do adversário fica de costas), o baralho volta para o lugar e a carta vai para a mão
  async function compraHist(c) {
    await livre();
    const meu = c.dono === EU;
    const b = mesa.querySelector(`[data-baralho="${c.dono}"]`), rb = b && b.getBoundingClientRect();
    if (!rb || !rb.width) return;
    const cx = VW() / 2, cy = VH() * .47;
    const w = Math.min(230, Math.max(140, VH() * .24)), h = w * 1.4;
    const d = document.createElement('div');
    d.className = 'compra-hist';
    // o baralho: algumas cartas de costas empilhadas, do tamanho da carta que vai sair
    d.innerHTML = `<div class="ch-pilha" style="width:${w}px;height:${h}px">${'<i class="pilha-verso ch-verso"></i>'.repeat(5)}</div>${htmlCarta(c, { cls: 'compra-carta', solta: true, virada: true })}`;
    camada.append(d);
    const pilha = d.querySelector('.ch-pilha'), el = d.querySelector('.carta'), inn = el.querySelector('.in');
    el.style.cssText = `position:fixed;left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;--w:${w}px;margin:0`;
    pilha.style.cssText += `;position:fixed;left:${cx - w / 2}px;top:${cy - h / 2}px`;
    const ox = rb.left + rb.width / 2 - cx, oy = rb.top + rb.height / 2 - cy, s0 = rb.width / w;
    const ida = [{ transform: `translate(${ox}px,${oy}px) scale(${s0})${meu ? '' : ' rotate(180deg)'}` }, { transform: 'none' }];
    // 1) o baralho (com a carta por cima) vem para o meio
    som.compra && som.compra();
    pilha.animate(ida, { duration: 452, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
    await acabou(el.animate(ida, { duration: 452, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' }));
    await espera(120);
    // 2) a carta é puxada: desliza para cima, inclina e sai do baralho
    const puxa = `translate(${meu ? 18 : -18}px,${-h * .58}px) rotate(${meu ? 6 : -6}deg) scale(1.06)`;
    await acabou(el.animate([{ transform: 'none' }, { transform: `translateY(${-h * .12}px)`, offset: .25 }, { transform: puxa }], { duration: 365, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }));
    som.virar && som.virar();
    // 3) o baralho volta para o lugar dele
    pilha.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${ox}px,${oy}px) scale(${s0})${meu ? '' : ' rotate(180deg)'}`, opacity: .9 }], { duration: 400, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
    // 4) a sua vira para você e brilha de leve; a do adversário continua de costas
    if (meu) {
      // a frente é montada antes de virar (antes ela ficava vazia durante o giro e aparecia errada no fim)
      const fr = el.querySelector('.face.frente'); if (fr && !fr.innerHTML.trim()) fr.innerHTML = frente(c);
      el.dataset.virada = '0';
      await acabou(inn.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], { duration: 296, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }));
      el.animate([{ filter: 'drop-shadow(0 0 0 #ffd77a)' }, { filter: 'drop-shadow(0 0 16px #ffd77a)', offset: .3 }, { filter: 'drop-shadow(0 18px 24px rgba(0,0,0,.6))' }], { duration: 609 });
      await espera(520);
    } else await espera(160);
    vemDe.set(c.uid, el.getBoundingClientRect());
    d.remove();
  }
  async function revelarCompra(c) {
    // a do adversário não vem ao meio (o baralho indo e voltando com a carta parecia que ele comprava duas)
    if (hist()) return c.dono === EU ? compraHist(c) : undefined;
    await livre();
    const b = mesa.querySelector(`[data-baralho="${EU}"]`), rb = b && b.getBoundingClientRect();
    if (!rb || !rb.width) return;
    const k = Math.sqrt(R());
    const w = Math.min(260, Math.max(150, VH() * .26));
    const d = document.createElement('div');
    d.className = 'compra-fx';
    d.style.setProperty('--w', w + 'px');
    d.innerHTML = htmlCarta(c, { cls: 'compra-carta', solta: true });
    camada.append(d);
    const el = d.firstElementChild, inn = el.querySelector('.in');
    const cx = VW() / 2, cy = VH() * .5, r = el.getBoundingClientRect();
    const ox = rb.left + rb.width / 2 - (r.left + r.width / 2), oy = rb.top + rb.height / 2 - (r.top + r.height / 2), s0 = rb.width / r.width;
    som.compra && som.compra();
    inn.style.transform = 'rotateY(180deg)';
    await acabou(el.animate([
      { transform: `translate(${ox}px,${oy}px) scale(${s0}) rotate(-8deg)` },
      { transform: `translate(${ox * .35}px,${oy * .35 - 40}px) scale(${(s0 + 1) / 2}) rotate(-3deg)`, offset: .55 },
      { transform: 'none' }], { duration: 380 * k, easing: 'cubic-bezier(.3,.6,.25,1)' }));
    await acabou(inn.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], { duration: 300 * k, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }));
    inn.style.transform = 'none';
    som.virar && som.virar();
    fx('anel-compra', [{ transform: `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(.4)`, opacity: 1 }, { transform: `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(1.5)`, opacity: 0 }], { duration: 700 * k, easing: 'cubic-bezier(.2,.8,.3,1)' }, `width:${w * 1.6}px;height:${w * 1.6}px`);
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, dd = w * (.5 + Math.random() * .5);
      fx('faisca', [{ transform: `translate(${cx}px,${cy}px)`, opacity: 1 }, { transform: `translate(${cx + Math.cos(a) * dd}px,${cy + Math.sin(a) * dd * 1.2}px) scale(.3)`, opacity: 0 }], { duration: 600 + Math.random() * 300, delay: i * 20, easing: 'ease-out', fill: 'backwards' });
    }
    el.animate([{ filter: 'brightness(1.7)' }, { filter: 'none' }], { duration: 420 * k });
    await espera(520);
    vemDe.set(c.uid, el.getBoundingClientRect());
    d.remove();
  }

  // Modo História: a ativação do adversário como no Master Duel. A carta sai da casa dela e fica grande à esquerda
  // do meio, um pouco inclinada; ao lado, um quadro com quem ativou, o tipo, o nome e o texto do efeito.
  // Clicar na carta abre a carta inteira; clicar em outro lugar segue o jogo.
  async function destaqueHist(c, quem, extra, acao, elo) {
    // v157: a Sincro já nasce grande no meio da tela (sincroHist); mostrar a carta grande de novo depois do pouso
    // deixava a invocação fora do tempo (o efeito ao entrar só vinha ~2 s depois)
    if (acao === 'fez uma Sincro') return;
    await livre();
    const el = elDe(c), r = el && el.getBoundingClientRect();
    const cor = corDe(c), eu = quem.id === EU;
    const d = document.createElement('div');
    d.className = 'destaque dq-hist';
    d.style.setProperty('--cor', cor);
    d.innerHTML = `<div class="dq-fundo"></div>
      <div class="dqh-carta">${htmlCarta(c, { cls: 'z-zoom', solta: true })}${elo ? `<b class="dqh-elo"><small>Corrente</small>${elo}</b>` : ''}</div>
      <div class="dqh-quadro">
        <div class="dqh-quem" style="--corq:${COR[quem.nome] || '#555'}">${eu ? 'Você ' + esc(acao) : esc(quem.nome.split(/[ ,]/)[0]) + ' ' + esc(acao)}</div>
        <div class="dqh-tipo">${esc(tipoDe(c))}</div>
        <div class="dqh-nome">${esc(c.nome)}</div>
        <div class="dqh-texto">${textoDe(c)}</div>
        ${extra ? `<div class="dqh-extra">${esc(extra)}</div>` : ''}
        <div class="dqh-dica">Clique na carta para ler inteira</div>
      </div>`;
    camada.append(d);
    const caixa = d.querySelector('.dqh-carta'), carta = caixa.querySelector('.carta'), quadro = d.querySelector('.dqh-quadro');
    const b = carta.getBoundingClientRect();
    d.querySelector('.dq-fundo').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 261, fill: 'backwards' });
    const de = r && r.width ? `translate(${r.left + r.width / 2 - (b.left + b.width / 2)}px,${r.top + r.height / 2 - (b.top + b.height / 2)}px) scale(${r.width / b.width})${eu ? '' : ' rotate(180deg)'}` : 'translateY(40px) scale(.6)';
    // v128: a carta do adversário não gira para o seu lado: só aparece grande, de frente, e pronto
    if (eu) caixa.animate([{ transform: de, opacity: r && r.width ? 1 : 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' });
    else caixa.animate([{ transform: 'scale(.92)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' });
    quadro.animate([{ transform: 'translateX(-30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 365, delay: 331, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
    if (elo) d.querySelector('.dqh-elo').animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, delay: 170, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
    else som.abrir && som.abrir();
    let clicou = false;
    // tempo para ler: cresce com o tamanho do texto (entre 2,6 s e 5 s)
    // v144: o Carlos achou a ativação travada. No Master Duel a carta da corrente fica grande ~1,2 s; aqui fica entre 1,1 e 2 s
    // (o texto continua no painel da carta à esquerda, e o clique abre a carta inteira)
    const ler = Math.min(2000, 1100 + quadro.querySelector('.dqh-texto').textContent.length * 4);
    await Promise.race([new Promise(r_ => setTimeout(r_, ler)), new Promise(res => d.addEventListener('click', ev => { clicou = !!ev.target.closest('.dqh-carta'); res(); }, { once: true }))]);
    const rr = el && el.isConnected && el.getBoundingClientRect(), b2 = caixa.getBoundingClientRect();
    const para = rr && rr.width ? `translate(${rr.left + rr.width / 2 - (b2.left + b2.width / 2)}px,${rr.top + rr.height / 2 - (b2.top + b2.height / 2)}px) scale(${rr.width / b2.width})${eu ? '' : ' rotate(180deg)'}` : 'scale(.6)';
    quadro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 174, fill: 'forwards' });
    d.querySelector('.dq-fundo').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 331, fill: 'forwards' });
    const sai = eu && rr && rr.width ? caixa.animate([{ transform: 'none', opacity: 1 }, { transform: para, opacity: 1 }], { duration: 331, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' })
      : caixa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' });
    // v144: o efeito na mesa começa enquanto a carta grande ainda sai (antes esperava ela sumir de todo)
    sai.finished.then(() => d.remove(), () => d.remove());
    await espera(120);
    if (clicou) cartaCheia(c);
  }
  async function destaque(c, quem, extra, acao = 'ativou') {
    if (hist()) return destaqueHist(c, quem, extra, acao);
    await livre();
    const el = elDe(c), r = el && el.getBoundingClientRect();
    const d = document.createElement('div');
    d.className = 'destaque';
    d.innerHTML = `<div class="dq-fundo"></div><div class="dq-box"><div class="dq-quem" style="--cor:${COR[quem.nome]}">${quem.id === EU ? 'Você ' + acao : esc(quem.nome) + ' ' + acao}</div>${htmlCarta(c, { cls: 'z-zoom', solta: true })}${extra ? `<div class="dq-extra">${esc(extra)}</div>` : ''}</div>`;
    camada.append(d);
    const box = d.querySelector('.dq-box'), carta = box.querySelector('.carta');
    const b = carta.getBoundingClientRect();
    d.querySelector('.dq-fundo').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    if (r && r.width) {
      carta.animate([{ transform: `translate(${r.left + r.width / 2 - (b.left + b.width / 2)}px,${r.top + r.height / 2 - (b.top + b.height / 2)}px) scale(${r.width / b.width})` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
    } else {
      carta.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
    }
    if (navigator.vibrate) navigator.vibrate(25);
    let clicou = false;
    await Promise.race([espera(1150), new Promise(res => d.addEventListener('click', () => { clicou = true; res(); }, { once: true }))]);
    await acabou(d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }));
    d.remove();
    // Modo História: clicar na carta que o adversário ativou abre a carta inteira para ler (não só a arte)
    if (clicou && hist()) cartaCheia(c);
  }
  // a carta inteira, grande, no meio da tela (clicar na arte dela mostra só a arte; clicar fora fecha)
  function cartaCheia(c) {
    if (!c) return;
    abrirCamada(`<div class="fundo-escuro">${htmlCarta(c, { cls: 'z-zoom', solta: true })}</div>`);
    som.abrir();
  }

  /* ================= ações do jogo (valem para você e para os outros) ================= */
  // número de dano/cura: fonte de impacto, com contorno, sobe e some
  function numero(el, txt, tipo, grande) {
    if (!el) return;
    // v130: no golpe de batalha o número dourado do impacto já voou até o painel (como no Master Duel): não repete
    if (hist() && tipo === 'dano' && performance.now() - ultimoImpacto < 3000) return;
    if (hist() && tipo === 'dano') return numeroHist(el, txt);
    // na sua barra, o número fica logo acima dela: o contador da Paciência continua visível rodando
    let [x, y0] = meio(el), y = el.classList.contains('meu-info') ? el.getBoundingClientRect().top - 26 : y0;
    if (quatro() && el.classList.contains('op')) { const b = (el.querySelector('.op-cab') || el).getBoundingClientRect(); x = (b.left + b.right) / 2; y = b.bottom + 46; } // v167: logo abaixo do painel de quem é
    else if (hist() && !el.classList.contains('carta')) { const pn = el.querySelector('.op-cab') || el, r = pn.getBoundingClientRect(); x = el.classList.contains('meu-info') ? r.right + 56 : r.left - 56; y = r.top + r.height * .62; } // v163: ao lado do painel
    const d = document.createElement('div');
    d.className = `num ${tipo}${grande ? ' grande' : ''}`; d.textContent = txt;
    d.style.left = x + 'px'; d.style.top = y + 'px';
    camada.append(d);
    // o número conta de 0 até o valor enquanto entra (dá a sensação do golpe "somando")
    const m = /^([+\-−]?)(\d+)(.*)$/.exec(txt);
    if (m) {
      const alvo = +m[2], t0 = performance.now(), dc = 320;
      const passo = now => { const t = Math.min(1, (now - t0) / dc), v = Math.round(alvo * (1 - Math.pow(1 - t, 3))); d.textContent = m[1] + v + m[3]; if (t < 1 && d.isConnected) requestAnimationFrame(passo); };
      d.textContent = m[1] + '0' + m[3]; requestAnimationFrame(passo);
    }
    const T = 'translate(-50%,-50%)';
    if (tipo === 'dano') {
      // risco vermelho atrás, chegada inclinada com tranco, e saída deslizando de lado
      const lado = Math.random() < .5 ? -1 : 1;
      fx('risco-dano', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${-12 * lado}deg) scaleX(0)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${-12 * lado}deg) scaleX(1)`, opacity: .9, offset: .4 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${-12 * lado}deg) scaleX(1.1)`, opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' });
      sumir(d, d.animate([
        { transform: `${T} translateX(${-40 * lado}px) rotate(${-14 * lado}deg) scale(1.6)`, opacity: 0, filter: 'blur(3px)' },
        { transform: `${T} rotate(${-6 * lado}deg) scale(.9)`, opacity: 1, filter: 'blur(0)', offset: .12 },
        { transform: `${T} translate(${3 * lado}px,-2px) rotate(${-4 * lado}deg) scale(1.08)`, offset: .18 },
        { transform: `${T} translate(${-2 * lado}px,1px) rotate(${-5 * lado}deg) scale(1)`, offset: .24 },
        { transform: `${T} rotate(${-5 * lado}deg) scale(1)`, opacity: 1, filter: 'blur(0)', offset: .78 },
        { transform: `${T} translate(${26 * lado}px,6px) rotate(${-2 * lado}deg) scale(.85)`, opacity: 0, filter: 'blur(2px)' }
      ], { duration: 1350, easing: 'ease-out', fill: 'forwards' }));
    } else {
      fx('anel-cura', [{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.3)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1.6)`, opacity: 0 }], { duration: 650, easing: 'ease-out' });
      sumir(d, d.animate([
        { transform: `${T} translateY(10px) scale(.6)`, opacity: 0 },
        { transform: `${T} translateY(-2px) scale(1.08)`, opacity: 1, offset: .16 },
        { transform: `${T} scale(1)`, opacity: 1, offset: .26 },
        { transform: `${T} translateY(-16px) scale(1)`, opacity: 1, offset: .8 },
        { transform: `${T} translateY(-28px) scale(.92)`, opacity: 0 }
      ], { duration: 1400, easing: 'ease-out', fill: 'forwards' }));
    }
  }

  // palavra de impacto (estilo gibi): "Pancada!", "Chamado!"…
  function golpe(el, txt, tipo = 'dano') {
    if (!el) return;
    if (hist() && txt === 'Sincro!') return; // v160: o nome da Sincro já aparece grande quando ela nasce
    if (hist() && /^(Toma|Pancada|Chinelada|Voadora)!$/.test(txt)) return; // v163: o golpe próprio, a pose e a fala já fazem isso
    let [x, y] = meio(el);
    // v161: o grito ("Toma!", "Chinelada!") sai junto do painel de quem apanhou, e não em cima do número do dano
    const pn = hist() && !el.classList.contains('carta') && (tipo === 'dano' || tipo === 'forte') && el.querySelector('[data-pac]');
    if (hist() && tipo === 'chamado' && el.classList.contains('carta')) y = el.getBoundingClientRect().top + 12; // acima da arte, sem cobrir a carta
    if (pn) { const rp = pn.getBoundingClientRect(), eu = el.classList.contains('meu-info'); x = Math.max(110, Math.min(innerWidth - 120, rp.left + rp.width / 2)); y = eu ? rp.top - 62 : rp.bottom + 92; }
    const d = document.createElement('div');
    d.className = 'golpe ' + tipo; d.textContent = txt;
    d.style.left = x + 'px'; d.style.top = (y - 26) + 'px';
    camada.append(d);
    sumir(d, d.animate([{ transform: 'translate(-50%,-50%) scale(2.6) rotate(-14deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.92) rotate(-7deg)', opacity: 1, offset: .1 }, { transform: 'translate(-50%,-50%) scale(1.06) rotate(-7deg)', opacity: 1, offset: .17 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-7deg)', opacity: 1, offset: .24 }, { transform: 'translate(-50%,-54%) scale(1) rotate(-7deg)', opacity: 1, offset: .78 }, { transform: 'translate(-50%,-54%) scale(.6) rotate(-7deg)', opacity: 0 }], { duration: hist() ? (tipo === 'chamado' ? 1300 : 2000) : 1250, easing: 'ease-out', fill: 'forwards' }));
  }
  // o número da Paciência roda até o valor novo
  function contar(P, de) {
    if (hist()) return contarHist(P, de);
    const el = mesa.querySelector(`[data-pac="${P.id}"] span`);
    if (!el) return;
    const para = Math.max(0, P.paciencia), t0 = performance.now(), ms = 650;
    el.classList.add('contando');
    const passo = t => {
      const k = Math.min(1, (t - t0) / ms), v = Math.round(de + (para - de) * (1 - Math.pow(1 - k, 3)));
      el.textContent = Math.max(0, v);
      if (k < 1 && el.isConnected) requestAnimationFrame(passo); else el.classList.remove('contando');
    };
    requestAnimationFrame(passo);
  }

  function querAssistir() {
    return new Promise(res => {
      abrirCamada(`<div class="fundo-escuro assistir"><div class="assistir-box">
        <h2>Você perdeu a paciência!</h2><p>Ainda tem ${vivos().length} na mesa. Quer ver quem ganha?</p>
        <div class="zoom-bts"><button class="bt forte" data-assistir="1">${ic('olho')} Continuar assistindo</button><button class="bt" data-assistir="0">Ver o placar</button></div>
      </div></div>`, false);
      const sob = camada.querySelector('.sobre:last-child');
      sob.addEventListener('click', ev => {
        const b = ev.target.closest('[data-assistir]');
        if (!b) return;
        ev.stopPropagation();
        fecharCamada();
        res(b.dataset.assistir === '1');
      });
    });
  }
  // assistindo: o botão "Ver o placar" encerra na hora (a mesa para onde está)
  function pararDeAssistir() {
    if (!S || S.fim) return;
    S.fim = true;
    fimDeJogo();
  }
  const corDe = c => ({ parente: '#e8c48a', truque: '#5fc894', equip: '#ee9a5c', lugar: '#6ab2ee', indireta: '#d8609a', fusao: '#b48cf0' })[tipoClasse(c)] || '#5fb894';
  async function seloFx(c) {
    const el = elDe(c);
    if (!el || !el.getBoundingClientRect().width) return;
    if (hist()) return ativacaoHist(c, el);
    const cor = corDe(c), [x, y] = meio(el.closest('.slot') || el), w = el.getBoundingClientRect().width;
    const T = s => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;
    fx('selo', [{ transform: T(.2), opacity: 0 }, { transform: T(1), opacity: 1, offset: .35 }, { transform: T(1.25), opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.2,.8,.3,1)' }, `--cor:${cor};width:${w * 1.9}px;height:${w * 1.9}px`);
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * 360 + Math.random() * 12;
      fx('raio-luz', [{ transform: `translate(${x}px,${y}px) rotate(${a}deg) translateX(${w * .3}px) scaleX(.2)`, opacity: 0 }, { transform: `translate(${x}px,${y}px) rotate(${a}deg) translateX(${w * .55}px) scaleX(1)`, opacity: 1, offset: .3 }, { transform: `translate(${x}px,${y}px) rotate(${a}deg) translateX(${w * 1.1}px) scaleX(.4)`, opacity: 0 }],
        { duration: 560, delay: 60, easing: 'ease-out', fill: 'backwards' }, `--cor:${cor};width:${w * .5}px`);
    }
    await acabou(el.animate([{ filter: 'none', transform: 'none' }, { filter: `brightness(1.5) drop-shadow(0 0 12px ${cor}) drop-shadow(0 0 4px ${cor})`, transform: 'scale(1.1)', offset: .3 }, { filter: 'none', transform: 'none' }], { duration: 620, easing: 'ease-out' }));
  }
  // carta baixada virada: desliza para a casa, assenta com um sopro e um selo discreto (cinza-azulado) se fecha sobre ela
  async function baixadaFx(c) {
    const el = elDe(c);
    if (!el || !el.getBoundingClientRect().width) return;
    if (hist()) return; // Modo História: a carta baixada só assenta (o impacto do pouso já basta)
    // splash do centro da carta para fora: anel que se abre, onda suave e pontinhos que espirram em volta.
    // O centro é o da casa (parada) e o tamanho, o da carta como ela está (de pé ou deitada).
    const casa = el.closest('.slot') || el, [x, y] = meio(casa), r = (el.querySelector('.pos') || el).getBoundingClientRect();
    const w = Math.max(r.width, r.height), cor = '#9fb4d0';
    const T = s => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;
    som.virar();
    fx('selo', [{ transform: T(.15), opacity: .95 }, { transform: T(.9), opacity: .7, offset: .45 }, { transform: T(1.35), opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.15,.8,.3,1)' }, `--cor:${cor};width:${w * 1.3}px;height:${w * 1.3}px`);
    fx('pouso', [{ transform: T(.3), opacity: .8 }, { transform: T(1.6), opacity: 0 }], { duration: 520, delay: 60, easing: 'cubic-bezier(.1,.7,.3,1)' });
    for (let i = 0; i < 10; i++) {
      const ang = i / 10 * Math.PI * 2 + Math.random() * .3, d = w * (.55 + Math.random() * .3);
      fx('poeira', [{ transform: `translate(${x}px,${y}px) scale(.8)`, opacity: .9 }, { transform: `translate(${x + Math.cos(ang) * d}px,${y + Math.sin(ang) * d}px) scale(.2)`, opacity: 0 }], { duration: 420 + Math.random() * 160, easing: 'ease-out' });
    }
    await acabou(el.animate([{ filter: 'none' }, { filter: 'brightness(1.25)', offset: .3 }, { filter: 'none' }], { duration: 420, easing: 'ease-out' }));
  }

  // a luz sai da carta e acerta o alvo (carta ou jogador)
  /* ===== Modo História: efeitos em canvas (partículas com brilho somado, cauda contínua, ondas) ===== */
  const PART = { cv: null, cx: null, itens: [], rodando: false };
  function partCanvas() {
    if (!PART.cv) {
      PART.cv = document.createElement('canvas');
      PART.cv.className = 'fx-canvas';
      PART.cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:335';
      document.body.append(PART.cv);
      PART.cx = PART.cv.getContext('2d');
    }
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr);
    if (PART.cv.width !== W || PART.cv.height !== H) { PART.cv.width = W; PART.cv.height = H; }
    PART.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return PART.cx;
  }
  function partRodar() {
    if (PART.rodando) return;
    PART.rodando = true;
    let ult = performance.now();
    const passo = agora => {
      const cx = partCanvas(), dt = Math.min(50, agora - ult) / 1000; ult = agora;
      cx.clearRect(0, 0, innerWidth, innerHeight);
      cx.globalCompositeOperation = 'lighter';
      const anda = p => { try { return p.passo(cx, dt, agora) !== false; } catch (e) { if (location.hostname === 'localhost') console.warn('efeito', e); return false; } };
      if (hist()) { // v165: o efeito que nasce no meio de outro (a flecha que estoura ao chegar) se perdia na troca da lista
        const antes = PART.itens; PART.itens = []; const vivos = antes.filter(anda), novos = PART.itens;
        PART.itens = novos.length ? [...novos.filter(p => p.fundo), ...vivos, ...novos.filter(p => !p.fundo)] : vivos;
      } else PART.itens = PART.itens.filter(anda);
      cx.globalCompositeOperation = 'source-over';
      if (PART.itens.length) requestAnimationFrame(passo); else { PART.rodando = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
    };
    requestAnimationFrame(passo);
  }
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  function brilho(cx, x, y, r, cor, a) {
    const g = cx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.25, rgba(cor, a * .9)); g.addColorStop(1, rgba(cor, 0));
    cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill();
  }
  // cauda do efeito: uma faixa só, contínua, que afina até sumir (nada de pontinhos)
  function fita(cx, pts, larg, cor) {
    const n = pts.length, esq = [], dir = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const w = larg * Math.pow(i / (n - 1), 1.3) / 2;
      esq.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); dir.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    }
    const g = cx.createLinearGradient(pts[0][0], pts[0][1], pts[n - 1][0], pts[n - 1][1]);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, cor);
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(esq[0][0], esq[0][1]);
    for (const p of esq) cx.lineTo(p[0], p[1]);
    for (const p of dir.reverse()) cx.lineTo(p[0], p[1]);
    cx.closePath(); cx.fill();
  }
  function faiscas(x, y, cor, n, forca = 1) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (120 + Math.random() * 380) * forca, vida = .45 + Math.random() * .5;
      let px = x, py = y, vx = Math.cos(a) * v, vy = Math.sin(a) * v, t = 0;
      const r = 3 + Math.random() * 6;
      PART.itens.push({ passo(cx, dt) { t += dt; if (t > vida) return false; vx *= .9; vy = vy * .9 + 260 * dt; px += vx * dt; py += vy * dt; brilho(cx, px, py, r * (1 - t / vida * .6), cor, 1 - t / vida); } });
    }
    partRodar();
  }
  function ondaCanvas(x, y, cor, raio, dur, largura = 10) {
    const t0 = performance.now();
    PART.itens.push({ passo(cx, dt, agora) {
      const k = (agora - t0) / dur; if (k >= 1) return false;
      const e = 1 - Math.pow(1 - k, 3), r = 8 + raio * e;
      cx.strokeStyle = rgba(cor, (1 - k) * .9); cx.lineWidth = largura * (1 - k) + 1;
      cx.beginPath(); cx.ellipse(x, y, r, r * .72, 0, 0, Math.PI * 2); cx.stroke();
    } });
    partRodar();
  }
  // o efeito sai da carta e acerta o alvo: carrega energia na carta, uma esfera com cauda contínua voa em arco
  // até o alvo e explode nele (faíscas, duas ondas, tranco e brilho da cor do efeito no alvo)
  async function raioHist(c, el, alvoEl) {
    const cor = corDe(c), [x1, y1] = meio(el), [x2, y2] = meio(alvoEl);
    partCanvas(); partRodar();
    // 1) carga: partículas puxadas para a carta e a esfera crescendo
    const tc = performance.now(), carga = 340; // v144: era 520
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 90, atr = Math.random() * .5;
      PART.itens.push({ passo(cx, dt, agora) { const k = ((agora - tc) / carga - atr) / (1 - atr); if (k >= 1) return false; if (k < 0) return; const e = k * k; brilho(cx, x1 + Math.cos(a) * d * (1 - e), y1 + Math.sin(a) * d * (1 - e), 7 + 5 * k, cor, .9 * k + .1); } });
    }
    PART.itens.push({ passo(cx, dt, agora) { const k = (agora - tc) / carga; if (k >= 1) return false; brilho(cx, x1, y1, 24 + 50 * k, cor, .5 + .5 * k); } });
    el.animate([{ filter: 'none' }, { filter: `drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 14px ${cor})` }], { duration: carga, fill: 'forwards' }).finished.then(a => a.cancel(), () => {});
    som.carga && som.carga(0);
    await espera(carga / R());
    // 2) voo em arco, com a cauda contínua (um traço só, que afina e some)
    const dist = Math.hypot(x2 - x1, y2 - y1), voo = Math.min(600, 300 + dist * .42); // v144: era até 780
    const nx = -(y2 - y1) / (dist || 1), ny = (x2 - x1) / (dist || 1), curva = Math.min(140, dist * .32) * (x2 >= x1 ? 1 : -1);
    const mx = (x1 + x2) / 2 + nx * curva, my = (y1 + y2) / 2 + ny * curva - 40;
    const ponto = k => { const u = 1 - k; return [u * u * x1 + 2 * u * k * mx + k * k * x2, u * u * y1 + 2 * u * k * my + k * k * y2]; };
    const tv = performance.now(), cauda = [];
    som.investida && som.investida();
    await new Promise(res => {
      setTimeout(res, voo + 250); // se o navegador parar de desenhar (aba escondida), segue mesmo assim
      PART.itens.push({ passo(cx, dt, agora) {
        const k = Math.min(1, (agora - tv) / voo), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, [x, y] = ponto(e);
        cauda.push([x, y]); if (cauda.length > 18) cauda.shift();
        if (cauda.length > 2) { fita(cx, cauda, 46, rgba(cor, .7)); fita(cx, cauda, 14, 'rgba(255,255,255,.85)'); }
        brilho(cx, x, y, 70, cor, 1); brilho(cx, x, y, 26, '#ffffff', 1);
        if (k >= 1) { res(); return false; }
      } });
    });
    // 3) impacto no alvo
    som.acerto();
    faiscas(x2, y2, cor, 60, 1.25);
    ondaCanvas(x2, y2, cor, 190, 680, 18);
    ondaCanvas(x2, y2, '#ffffff', 95, 420, 6);
    const tb = performance.now();
    PART.itens.push({ passo(cx, dt, agora) { const k = (agora - tb) / 380; if (k >= 1) return false; brilho(cx, x2, y2, 90 * (1 - k * .4), cor, 1 - k); } });
    const alvo = alvoEl.querySelector('.pos') || alvoEl;
    alvo.animate([{ transform: 'none', filter: 'none' }, { transform: 'translateY(-6px) scale(1.08)', filter: `brightness(1.5) drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 16px ${cor})`, offset: .18 }, { transform: 'translateX(-5px)', offset: .34 }, { transform: 'translateX(4px)', offset: .5 }, { transform: 'none', filter: `drop-shadow(0 0 10px ${cor})`, offset: .7 }, { transform: 'none', filter: 'none' }], { duration: 783, easing: 'ease-out', composite: 'add' });
    mesa.animate([{ translate: '0 0' }, { translate: '0 5px' }, { translate: '-3px -2px' }, { translate: '2px 1px' }, { translate: '0 0' }], { duration: 226 });
    await espera(280);
  }
  async function raioFx(c, alvoEl) {
    const el = elDe(c);
    if (!el || !alvoEl || !el.getBoundingClientRect().width || !alvoEl.getBoundingClientRect().width) return;
    if (hist()) return raioHist(c, el, alvoEl);
    const cor = corDe(c), [x1, y1] = meio(el), [x2, y2] = meio(alvoEl);
    const dur = Math.min(420, 180 + Math.hypot(x2 - x1, y2 - y1) * .5);
    for (let k = 0; k < 7; k++) fx('bala', [{ transform: `translate(${x1}px,${y1}px) scale(${1 - k * .11})`, opacity: 0 }, { transform: `translate(${x1}px,${y1}px) scale(${1 - k * .11})`, opacity: 1, offset: .05 }, { transform: `translate(${x2}px,${y2}px) scale(${1 - k * .11})`, opacity: 1 }],
      { duration: dur, delay: k * 18, easing: 'cubic-bezier(.5,0,.8,.6)' }, `--cor:${cor}`);
    await espera(dur);
    som.acerto();
    fx('pouso', [{ transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(.3)`, opacity: 1 }, { transform: `translate(${x2}px,${y2}px) translate(-50%,-50%) scale(2.2)`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.1,.7,.3,1)' }, `border-color:${cor};box-shadow:0 0 18px ${cor}`);
    for (let k = 0; k < 12; k++) { const a = Math.random() * Math.PI * 2, d = 20 + Math.random() * 34; fx('brasa', [{ transform: `translate(${x2}px,${y2}px)`, opacity: 1 }, { transform: `translate(${x2 + Math.cos(a) * d}px,${y2 + Math.sin(a) * d}px) scale(.3)`, opacity: 0 }], { duration: 380 + Math.random() * 200, easing: 'ease-out' }, `background:#fff;box-shadow:0 0 6px 2px ${cor}`); }
    alvoEl.animate([{ filter: 'none' }, { filter: `brightness(1.8) drop-shadow(0 0 10px ${cor})`, offset: .2 }, { filter: 'none' }], { duration: 480 });
    await espera(160);
  }
  // a carta usada se desfaz em faíscas da cor dela antes de ir para o Cemitério
  async function desfazerFx(c) {
    const el = elDe(c);
    if (!el || !el.getBoundingClientRect().width) return;
    const cor = corDe(c), r = el.getBoundingClientRect();
    if (MH && hist()) { // v161: sai macio, sem clarão branco, e a luz dela vai para o Cemitério (como no Master Duel)
      el.style.zIndex = 50; almaHist(r, c, 150);
      await acabou((el.querySelector('.pos') || el).animate([{ opacity: 1, filter: 'none' }, { opacity: 1, filter: `drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 10px ${cor})`, offset: .3 }, { opacity: 0, filter: `drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 4px ${cor}) blur(2px)` }], { duration: 330, easing: 'ease-in', fill: 'forwards' }));
      return;
    }
    som.desfaz();
    for (let k = 0; k < 18; k++) {
      const x = r.left + Math.random() * r.width, y = r.top + Math.random() * r.height, a = Math.random() * Math.PI * 2, d = 18 + Math.random() * 40;
      fx('brasa', [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: .2 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d - 20}px) scale(.3)`, opacity: 0 }],
        { duration: 600 + Math.random() * 300, delay: Math.random() * 220, easing: 'ease-out', fill: 'backwards' }, `background:#fff;box-shadow:0 0 6px 2px ${cor}`);
    }
    el.style.zIndex = 50;
    await acabou(el.animate([{ filter: 'none', transform: 'none', opacity: 1 }, { filter: `brightness(2) saturate(.5) drop-shadow(0 0 12px ${cor})`, transform: 'scale(1.05)', opacity: 1, offset: .35 }, { filter: `brightness(2.6) saturate(0) blur(3px)`, transform: 'scale(.9)', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'forwards' }));
  }
  const elAlvo = e => {
    const a = e.alvo || (e.evento && (e.evento.atacante || e.evento.carta || (e.evento.elo && e.evento.elo.carta)));
    if (!a) return null;
    if (a.uid) return noCampo(a) ? elDe(a) : null;
    return a.id != null ? elJog(a) : null;
  };
  /* v169 · o sacrifício no duelo novo: um selo se desenha na casa onde o Personagem forte vai entrar, os sacrificados se
     desfazem em brasas que voam em curva para dentro dele, e a casa guarda o calor até a carta pousar. (Era uma barra de luz.) */
  async function sacrificioHist(tribs) {
    const L = tribs.map(c => ({ c, el: elDe(c) })).filter(x => x.el); if (!L.length) return;
    const { ms, cena, soma, tinta, luz, nuvem, selo, lista, ac, lim, eo, eio } = GH;
    const r0 = L[0].el.getBoundingClientRect(), X = r0.left + r0.width / 2, Y = r0.top + r0.height / 2, w = Math.min(r0.width, r0.height), D = ms(1500), n = Math.round(76 / Math.sqrt(L.length));
    const borda = (u, f) => { const y = -14 + 128 * u; return `polygon(${lista(13, i => `${(i / 12 * 100).toFixed(1)}% ${(y + Math.sin(i * 2.1 + f) * 5 + (i % 2 ? 3 : -3)).toFixed(1)}%`).join(',')},100% 116%,0 116%)`; };
    const B = [];
    L.forEach((x, k) => {
      const r = x.el.getBoundingClientRect(), at = .16 + k * .07, f = k * 1.7, op = { duration: D, fill: 'forwards' };
      semVoo.add(x.c.uid); // já se desfez: não voa para o Cemitério
      const placa = x.el.parentElement && x.el.parentElement.querySelector('.forca-md'); if (placa) placa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
      const alvo = x.el.querySelector('.in') || x.el;
      x.el.animate([{ translate: '0 0', easing: 'ease-out' }, { translate: '0 -7px', offset: at }, { translate: '0 -7px' }], op);
      alvo.animate([{ clipPath: borda(0, f), filter: 'none' }, { clipPath: borda(0, f), filter: 'brightness(1.12) sepia(.25)', offset: at }, { clipPath: borda(1, f), filter: 'brightness(1.2) sepia(.55)', offset: at + .42 }, { clipPath: borda(1, f), filter: 'brightness(1.2) sepia(.55)' }], op);
      const deCosta = x.c.dono !== EU; // a carta do adversário está virada para ele: a borda que queima sobe em vez de descer
      for (let i = 0; i < n; i++) { const q = i / n, y = deCosta ? r.bottom - r.height * q : r.top + r.height * q, bx = r.left + r.width * Math.random(); B.push({ x: bx, y, at: at + .42 * q, d: ac(.2, .3), lado: (i % 2 ? 1 : -1) * ac(.3, 1), t: w * ac(.045, .1), sobe: w * ac(.35, .95), f: ac(0, 6), quente: Math.random() < .35 }); }
    });
    const F = lista(9, i => ({ a: i / 9 * 6.28, r: w * ac(.5, .8), v: i & 3 }));
    // o selo no chão: abre, enche e continua aceso (o jogo segue) até a carta pousar em cima dele
    cena(ms(2500), (cx, t) => {
      const u = t / D, ab = eo(lim(u / .3)), fe = lim((t - ms(2050)) / ms(450)), cheio = lim((u - .3) / .5);
      tinta(cx);
      for (const p of F) nuvem(cx, X + Math.cos(p.a + u * 1.6) * p.r * ab, Y + Math.sin(p.a + u * 1.6) * p.r * .8 * ab, w * .34, '#3a2414', .34 * ab * (1 - fe), p.a, p.v);
      selo(cx, X, Y, w * 1.02 * (.55 + .45 * ab) * (1 - .3 * eio(fe)), '#d99a3e', .8 * ab * (1 - fe), u * 1.5, .92);
      soma(cx);
      luz(cx, X, Y, w * (.55 + .5 * cheio), '#e8862e', .5 * cheio * (1 - fe * .6)); luz(cx, X, Y, w * .4 * (.4 + cheio), '#ffd79a', .5 * cheio * (1 - fe * .6));
      for (const b of B) {
        const q = (u - b.at) / b.d; if (q <= 0 || q >= 1) continue;
        const k = eio(q), dx = X - b.x, dy = Y - b.y, dist = Math.hypot(dx, dy) || 1, arco = Math.sin(Math.PI * k) * (dist * .22 + w * .3) * b.lado, a = Math.min(1, q * 6) * (1 - q * q * .7);
        const px = b.x + dx * k - dy / dist * arco, py = b.y + dy * k + dx / dist * arco * .6 - Math.sin(Math.PI * k) * b.sobe;
        luz(cx, px, py, b.t * 2.1 * (1 - q * .4), '#e8701e', .5 * a); luz(cx, px, py, b.t * (1 - q * .4), b.quente ? '#fff0c8' : '#ffc060', a);
      }
    });
    await new Promise(k => setTimeout(k, D * .9));
  }
  async function sacrificioFx(tribs) {
    som.sacrificio();
    if (hist() && GH) return sacrificioHist(tribs);
    await Promise.all(tribs.map(async (c, i) => {
      const el = elDe(c);
      if (!el) return;
      await espera(i * 160);
      const r = el.getBoundingClientRect();
      for (let k = 0; k < 22; k++) {
        const x = r.left + Math.random() * r.width, y = r.top + r.height * (.3 + Math.random() * .7), sobe = 50 + Math.random() * 90;
        fx('brasa', [{ transform: `translate(${x}px,${y}px) scale(1)`, opacity: 0 }, { transform: `translate(${x}px,${y - sobe * .3}px) scale(1)`, opacity: 1, offset: .25 }, { transform: `translate(${x + (Math.random() * 30 - 15)}px,${y - sobe}px) scale(.3)`, opacity: 0 }],
          { duration: 700 + Math.random() * 500, delay: 150 + Math.random() * 450, easing: 'ease-out', fill: 'backwards' });
      }
      el.style.zIndex = 50;
      await acabou(el.animate([
        { filter: 'none', transform: 'none', opacity: 1 },
        { filter: 'brightness(1.8) saturate(.4) drop-shadow(0 0 10px #fff1d6)', transform: 'translateY(-6px) scale(1.04)', opacity: 1, offset: .35 },
        { filter: 'brightness(2.6) saturate(0) blur(3px) drop-shadow(0 0 16px #fff1d6)', transform: 'translateY(-24px) scale(.94)', opacity: 0 }], { duration: 900, easing: 'ease-in', fill: 'forwards' }));
    }));
  }
  /* Casamento: os noivos se levantam, entram num redemoinho (espiral que fecha e acelera, com vento e faíscas
     girando junto) e somem num "puf" de luz e fumaça; a fusão cai logo depois, no lugar do primeiro */
  const ELO_IC = '<svg class="elo-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  let centroFusao = null; // onde foi o puf do último Casamento (a fusão nasce dali)
  const semVoo = new Set(); // cartas que sumiram no "puf": não voam para o Cemitério no próximo desenho
  // Sincro no Modo História (v160): a sequência em tela cheia fica em efeitos-historia.js; daqui saem as cartas e a volta à mesa
  const FXH = window.EfeitosHistoria ? window.EfeitosHistoria({ PART, partCanvas, partRodar, rgba, R, VW, VH, htmlCarta, som: () => som }) : null;
  async function sincroHist(mats, els, F) {
    const dono = mats[0].dono;
    let r = null;
    try { r = await FXH.sincro(mats, els, F, dono === EU, (J(dono) || {}).lado === 'mal'); }
    finally {
      // a carta de verdade sai do meio da tela, onde a Sincro apareceu; os materiais já se desfizeram: não voam para o Cemitério
      if (F && r && r.width) vemDe.set(F.uid, r);
      for (const m of mats) semVoo.add(m.uid);
      if (IM && J(dono)) setTimeout(() => IM.ev.sincro(J(dono)), 700);
    }
  }
  async function sincroFx(mats, F) {
    if (hist()) prepararArte(arteDe(F));
    const els = mats.map(elDe).filter(Boolean);
    if (!els.length) return;
    if (hist() && FXH) return sincroHist(mats, els, F);
    const k = Math.sqrt(R());
    som.chamado();
    const [cx, cy] = meio(els[0]), w = els[0].getBoundingClientRect().width;
    await Promise.all(els.map(el => { el.style.zIndex = 60; return acabou(el.animate([{ transform: 'none' }, { transform: 'translateY(-26px) scale(1.06)' }], { duration: 380 * k, easing: 'ease-out', fill: 'forwards' })); }));
    for (let i = 0; i < 3; i++) fx('anel-sincro', [{ transform: `translate(${cx}px,${cy - 120}px) translate(-50%,-50%) scale(1.5)`, opacity: 0 }, { transform: `translate(${cx}px,${cy - 40}px) translate(-50%,-50%) scale(1.1)`, opacity: .9, offset: .35 }, { transform: `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(.5)`, opacity: 0 }], { duration: 1100 * k, delay: i * 160 * k, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'backwards' }, `width:${w * 1.6}px;height:${w * .7}px`);
    await Promise.all(els.map(el => { const [x, y] = meio(el); return acabou(el.animate([{ transform: 'translateY(-26px) scale(1.06)', opacity: 1 }, { transform: `translate(${cx - x}px,${cy - y - 30}px) scale(.35)`, opacity: 0 }], { duration: 620 * k, delay: 260 * k, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' })); }));
    fx('nucleo-sincro', [{ transform: `translate(${cx}px,${cy - 30}px) translate(-50%,-50%) scale(.3)`, opacity: 0 }, { transform: `translate(${cx}px,${cy - 30}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: .4 }, { transform: `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(.6)`, opacity: 0 }], { duration: 700 * k, easing: 'ease-out' }, `width:${w * .7}px;height:${w * .7}px`);
    await espera(380);
    els.forEach(el => { el.style.zIndex = ''; });
  }
  async function casarFx(mats) {
    const els = mats.map(elDe).filter(Boolean);
    if (!els.length) return;
    const k = Math.sqrt(R());
    som.chamado();
    const pts = els.map(meio);
    // o centro do redemoinho: onde estão os noivos do campo (os da mão vêm voando até lá)
    const doCampo = els.filter(el => el.closest('.slot')).map(meio), base = doCampo.length ? doCampo : pts;
    let cx = base.reduce((s, p) => s + p[0], 0) / base.length, cy = base.reduce((s, p) => s + p[1], 0) / base.length;
    // as cartas da mão são maiores: todas entram no redemoinho do tamanho das do campo
    const campoEl = els.find(el => el.closest('.slot')) || els[0];
    const w = campoEl.getBoundingClientRect().width, esc0 = els.map(el => w / (el.getBoundingClientRect().width || w));
    let giro;
    if (pc()) { const f = furacaoPc(els, pts, cx, cy, w, esc0, k); giro = f.anims; cx = f.cx; cy = f.cy + 14; }
    else {
      // 1) levantam e acendem
      await Promise.all(els.map((el, i) => { el.style.zIndex = 60; return acabou(el.animate([{ transform: 'none', filter: 'none' }, { transform: `translateY(-14px) scale(${1.12 * esc0[i]})`, filter: 'brightness(1.35) drop-shadow(0 0 10px #ffd27a)' }], { duration: 260 * k, easing: 'ease-out', fill: 'forwards' })); }));
      // 2) o redemoinho: cada carta gira em volta do centro, o raio fecha e a volta acelera
      som.desfaz();
      // voltas completas que aceleram até um giro bem rápido; aí o tufão sobe um pouco e cai de uma pancada só.
      // Muitos quadros (no celular, com poucos, o giro rápido "pulava" e não parecia girar) e sem drop-shadow (pesava).
      const dur = 1450 * k, passos = 100, voltas = 5, FIM_GIRO = .78, TOPO = .89;
      const r0 = Math.max(w * 1.1, Math.min(w * 1.8, Math.max(...pts.map(([x, y]) => Math.hypot(x - cx, y - cy)))));
      giro = els.map((el, i) => {
        const [x, y] = pts[i], a0 = Math.atan2(y - cy, x - cx) || (i / els.length) * Math.PI * 2;
        const d0 = Math.hypot(x - cx, y - cy), kf = [];
        for (let j = 0; j <= passos; j++) {
          const t = j / passos;
          const e = Math.pow(Math.min(t / FIM_GIRO, 1), 1.6);          // a volta acelera (logo no começo) até o fim do giro
          const extra = t > FIM_GIRO ? (t - FIM_GIRO) / (1 - FIM_GIRO) : 0; // depois continua girando rapidíssimo
          const ang = a0 + (e * voltas + extra * 2.2) * Math.PI * 2;
          const rr = j === 0 ? d0 : Math.max(w * .12, (1 - e) * r0 * (t < .1 ? .75 + t * 2.5 : 1));
          // sobe até o topo e cai de uma vez (pancada)
          const sobe = t <= FIM_GIRO ? 0 : t <= TOPO ? (t - FIM_GIRO) / (TOPO - FIM_GIRO) : 1 - Math.pow((t - TOPO) / (1 - TOPO), 2);
          const alt = -14 - sobe * w * 1.1;
          const px = j === 0 ? 0 : cx + Math.cos(ang) * rr - x, py = j === 0 ? -14 : cy + Math.sin(ang) * rr * .5 - y + alt;
          const esc = (1.12 - e * .62 - (t > TOPO ? (t - TOPO) / (1 - TOPO) * .2 : 0)) * esc0[i];
          kf.push({ transform: `translate(${px}px,${py}px) rotate(${(e * voltas + extra * 2.2) * 200}deg) scale(${esc})`, filter: `brightness(${1.3 + e * 1.6})`, opacity: t > .97 ? 0 : 1 });
        }
        return acabou(el.animate(kf, { duration: dur, easing: 'linear', fill: 'forwards' }));
      });
      // vento: riscos de luz girando em volta e faíscas sendo sugadas para o centro
      for (let j = 0; j < 14; j++) {
        const a = Math.random() * 360, r = r0 * (.6 + Math.random() * .7), t0 = j * dur / 18;
        fx('risco', [{ transform: `translate(${cx}px,${cy}px) rotate(${a}deg) translateX(${r}px) scaleY(.55) scaleX(.3)`, opacity: 0 },
          { transform: `translate(${cx}px,${cy}px) rotate(${a + 120}deg) translateX(${r * .7}px) scaleY(.55) scaleX(.8)`, opacity: .9, offset: .4 },
          { transform: `translate(${cx}px,${cy}px) rotate(${a + 300}deg) translateX(${r * .15}px) scaleY(.55) scaleX(.2)`, opacity: 0 }],
          { duration: 700 * k, delay: t0, easing: 'ease-in', fill: 'backwards' }, `width:${w * .9}px;transform-origin:0 50%;z-index:59`);
      }
      for (let j = 0; j < 22; j++) {
        const a = Math.random() * Math.PI * 2, r = r0 * (.8 + Math.random() * .8), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .55;
        fx('faisca', [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: .2 }, { transform: `translate(${cx}px,${cy - 14}px) scale(.3)`, opacity: 0 }],
          { duration: 600 * k, delay: Math.random() * dur * .8, easing: 'ease-in', fill: 'backwards' }, 'z-index:61');
      }
    }
    await Promise.all(giro);
    els.forEach(el => { el.style.visibility = 'hidden'; if (el.dataset.uid) semVoo.add(el.dataset.uid); });
    // 3) puf: clarão, anel dourado, raios e uma nuvem de fumaça que se abre
    if (hist()) som.fusao(); else { som.baque(3); som.magia(); }
    if (navigator.vibrate) navigator.vibrate([50, 20, 30]);
    mesa.animate([{ transform: 'none' }, { transform: 'translate(-5px,7px)' }, { transform: 'translate(4px,-4px)' }, { transform: 'translate(-2px,2px)' }, { transform: 'none' }], { duration: 300 });
    const T = s => `translate(${cx}px,${cy - 14}px) translate(-50%,-50%) scale(${s})`;
    fx('selo', [{ transform: T(.2), opacity: 0 }, { transform: T(1), opacity: 1, offset: .3 }, { transform: T(1.6), opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.2,.8,.3,1)' }, `--cor:#ffd27a;width:${w * 2.4}px;height:${w * 2.4}px`);
    if (!hist()) for (let j = 0; j < 16; j++) { // v172: na mesa nova, sem raios nem clarão na tela inteira (parecia piscada)
      const a = j / 16 * 360;
      fx('raio-luz', [{ transform: `translate(${cx}px,${cy - 14}px) rotate(${a}deg) translateX(${w * .2}px) scaleX(.2)`, opacity: 0 }, { transform: `translate(${cx}px,${cy - 14}px) rotate(${a}deg) translateX(${w * .6}px) scaleX(1)`, opacity: 1, offset: .3 }, { transform: `translate(${cx}px,${cy - 14}px) rotate(${a}deg) translateX(${w * 1.3}px) scaleX(.4)`, opacity: 0 }],
        { duration: 560, easing: 'ease-out' }, `--cor:#ffd27a;width:${w * .6}px`);
    }
    for (let j = 0; j < 18; j++) {
      const a = Math.random() * Math.PI * 2, d = w * (.5 + Math.random() * .9), s = 3 + Math.random() * 5;
      fx('poeira', [{ transform: `translate(${cx}px,${cy - 14}px) scale(${s * .4})`, opacity: .9 }, { transform: `translate(${cx + Math.cos(a) * d}px,${cy - 14 + Math.sin(a) * d * .7}px) scale(${s})`, opacity: 0 }],
        { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.1,.8,.3,1)' }, 'z-index:62');
    }
    if (!hist()) fx('clarao', [{ opacity: .95 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
    centroFusao = [cx, cy - 14];
    await espera(60);
  }
  /* Computador: a fusão é um furacão de verdade. As cartas sobem para o meio da mesa, entram num funil
     que gira cada vez mais rápido (sem balançar: cada carta acompanha a volta, girando no próprio eixo),
     as de trás ficam menores e escuras, o funil sobe e tudo é sugado para o centro. */
  function furacaoPc(els, pts, cx0, cy0, w, esc0, k) {
    const M = mesa.getBoundingClientRect(), cx = (cx0 + (M.left + M.width / 2)) / 2, cy = Math.min(cy0, M.top + M.height * .5) - w * .2;
    const dur = 2100 * k, passos = 140, voltas = 9, R = w * 1.7, n = els.length;
    som.desfaz();
    // o funil de vento: anéis de luz que giram, do chão até o alto
    for (let j = 0; j < 7; j++) {
      const t = j / 6, rr = R * (1.25 - t * .75), yy = cy + w * .9 - t * w * 1.9;
      fx('tufao-anel', [{ transform: `translate(${cx}px,${yy}px) translate(-50%,-50%) scale(.3) rotate(0deg)`, opacity: 0 },
        { transform: `translate(${cx}px,${yy}px) translate(-50%,-50%) scale(1) rotate(${360 + j * 40}deg)`, opacity: .85, offset: .35 },
        { transform: `translate(${cx}px,${yy - w * .6}px) translate(-50%,-50%) scale(.35) rotate(${1500 + j * 90}deg)`, opacity: 0 }],
        { duration: dur, delay: j * 40, easing: 'cubic-bezier(.4,0,.6,1)' }, `width:${rr * 2}px;height:${rr * .62}px;z-index:58`);
    }
    for (let j = 0; j < 26; j++) {
      const a = Math.random() * 360, r = R * (.5 + Math.random() * .8), t0 = Math.random() * dur * .75, y = cy + (Math.random() - .3) * w;
      fx('risco', [{ transform: `translate(${cx}px,${y}px) rotate(${a}deg) translateX(${r}px) scaleY(.35) scaleX(.3)`, opacity: 0 },
        { transform: `translate(${cx}px,${y}px) rotate(${a + 160}deg) translateX(${r * .7}px) scaleY(.35) scaleX(1)`, opacity: .9, offset: .45 },
        { transform: `translate(${cx}px,${y - w * .5}px) rotate(${a + 380}deg) translateX(${r * .1}px) scaleY(.35) scaleX(.2)`, opacity: 0 }],
        { duration: 620 * k, delay: t0, easing: 'ease-in', fill: 'backwards' }, `width:${w}px;transform-origin:0 50%;z-index:59`);
    }
    for (let j = 0; j < 30; j++) {
      const a = Math.random() * Math.PI * 2, r = R * (1 + Math.random() * .9), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .4 + w * .4;
      fx('faisca', [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: .2 }, { transform: `translate(${cx}px,${cy - w * .5}px) scale(.3)`, opacity: 0 }],
        { duration: 700 * k, delay: Math.random() * dur * .85, easing: 'ease-in', fill: 'backwards' }, 'z-index:61');
    }
    const anims = els.map((el, i) => {
      const [x, y] = pts[i], a0 = (i / n) * Math.PI * 2 - Math.PI / 2, kf = [];
      el.style.zIndex = 60;
      for (let j = 0; j <= passos; j++) {
        const t = j / passos;
        // entrada (vai para o funil), giro que acelera, sucção final
        const ent = Math.min(1, t / .14), eEnt = 1 - Math.pow(1 - ent, 3);
        const g = Math.pow(Math.max(0, (t - .08) / .92), 2.1);
        const ang = a0 + g * voltas * Math.PI * 2;
        const rr = R * (1 - g * .9) * (t > .9 ? 1 - (t - .9) / .1 : 1);
        const prof = Math.sin(ang);                       // -1 atrás, +1 na frente
        const ox = cx + Math.cos(ang) * rr, oy = cy + prof * rr * .32 - g * w * 1.1;
        const px = (ox - x) * eEnt, py = (oy - y) * eEnt - (1 - eEnt) * 20 * ent;
        const esc = (1 - g * .55) * (1 + prof * .22 * eEnt) * esc0[i];
        const giroY = g * voltas * 540;                   // cada carta gira no próprio eixo (de frente e de costas)
        kf.push({ transform: `translate(${px}px,${py}px) perspective(600px) rotateY(${giroY}deg) rotateZ(${Math.cos(ang) * 8 * eEnt}deg) scale(${esc})`,
          filter: `brightness(${(1.1 + g * 1.8) * (1 + prof * .25)})`, opacity: t > .97 ? 0 : 1, zIndex: Math.round(60 + prof * 10) });
      }
      return acabou(el.animate(kf, { duration: dur, easing: 'linear', fill: 'forwards' }));
    });
    return { anims, cx, cy: cy - w * 1.1 };
  }
  const meio = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function fx(cls, kf, op, estilo) {
    const d = document.createElement('div');
    d.className = 'fx ' + cls;
    if (estilo) d.style.cssText = estilo;
    camada.append(d);
    sumir(d, d.animate(kf, { fill: 'forwards', ...op }));
    return d;
  }
  /* a carta que chama "puxa" a outra: um fio de luz entre as duas e o nome do Chamado */
  async function chamadoFx(de, c) {
    som.chamado();
    const a = elDe(de), b = elDe(c);
    if (!b) return;
    if (a) {
      const [x1, y1] = meio(a), [x2, y2] = meio(b);
      const L = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      fx('elo', [{ transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(0)`, opacity: 1 }, { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(${L / 100})`, opacity: 1, offset: .45 }, { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scaleX(${L / 100})`, opacity: 0 }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    golpe(b, 'Invocação Especial!', 'chamado');
    await acabou(b.animate([{ transform: 'translateY(-40px) scale(1.3)', opacity: 0, filter: 'brightness(2)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.9,.3,1.2)' }));
    await seloFx(c); // o mesmo selo de luz de quando se ativa um efeito, em dourado
  }


  /* ================= Modo História (computador, 1x1): a especificação de 20/12/2026 =================
     Tudo aqui só roda com hist(). Nada de raios de luz se espalhando ao pôr carta no campo (o Carlos odeia). */
  // linha do meio entre os dois campos: o medalhão da fase fica à direita dela e o turno à esquerda
  /* v137: o Carlos agora quer o campo rachando com a perda de Paciência, mas como parede rachada em casas
     sorteadas (e não o campo todo escurecendo, como na v126). Cada lado sorteia uma ordem de casas no começo do duelo;
     quanto mais Paciência perdida, mais casas racham, e as que já racharam ficam piores. A rachadura fica na placa,
     embaixo da carta. */
  const ordemRacha = {};
  let rachaDe = null;
  function rachasHist() {
    if (rachaDe !== S) { rachaDe = S; for (const k in ordemRacha) delete ordemRacha[k]; for (const k in pacMax) delete pacMax[k]; } // duelo novo, campo novo
    for (const P of S.jogadores) {
      pacMax[P.id] = Math.max(pacMax[P.id] || 0, P.paciencia, S.pacInicio || 0);
      const d = Math.max(0, Math.min(1, 1 - P.paciencia / (pacMax[P.id] || 1)));
      const g = campoDe(P.id);
      if (!g) continue;
      const casas = [...g.querySelectorAll('.linha .slot')];
      if (!ordemRacha[P.id] || ordemRacha[P.id].length !== casas.length) {
        // v170: espalhadas por igual. Cada nova rachadura cai na casa mais longe das que já racharam, e não num lado só
        const col = Math.max(1, Math.round(casas.length / 2)), dist = (a, b) => Math.hypot(a % col - b % col, (Math.floor(a / col) - Math.floor(b / col)) * 1.3);
        const o = [Math.floor(Math.random() * casas.length)];
        while (o.length < casas.length) {
          const faltam = casas.map((_, i) => i).filter(i => !o.includes(i)).map(i => [i, Math.min(...o.map(x => dist(x, i))) + Math.random() * .2]);
          o.push(faltam.sort((a, b) => b[1] - a[1])[0][0]);
        }
        ordemRacha[P.id] = o.map(i => ({ i, v: Math.floor(Math.random() * 3), giro: Math.random() < .5 }));
      }
      // o desgaste sobe por igual: todas as casas chegam à rachadura leve antes de alguma passar para a média, e assim por diante
      const n = Math.round(d * casas.length * 2.4);
      casas.forEach(el => { el.removeAttribute('data-racha'); el.removeAttribute('data-rv'); el.classList.remove('racha-giro'); });
      ordemRacha[P.id].forEach((R, k) => {
        const el = casas[R.i], forca = Math.min(3, Math.floor(n / casas.length) + (k < n % casas.length ? 1 : 0)); if (!el || !forca) return;
        el.dataset.racha = forca; el.dataset.rv = R.v; if (R.giro) el.classList.add('racha-giro');
      });
    }
  }
  function linhaHist() {
    const oc = mesa.querySelector('.op-campo'), mg = mesa.querySelector('.meu-grade'), m4 = quatro();
    if (!oc || !mg) return;
    const a = oc.getBoundingClientRect(), b = mg.getBoundingClientRect();
    mesa.style.setProperty('--linha-y', ((a.bottom + b.top) / 2).toFixed(0) + 'px');
    mesa.style.setProperty('--cor-eu', COR[eu().nome]); mesa.style.setProperty('--campo-esq', (m4 ? b.left : Math.min(a.left, b.left)).toFixed(0) + 'px');
    mesa.style.setProperty('--campo-dir', (m4 ? b.right : Math.max(a.right, b.right)).toFixed(0) + 'px');
  }
  /* v127: faixa de cada fase, como no vídeo do Master Duel: uma fita fina na linha entre os campos (azul na sua vez,
     vermelha na do adversário) que abre da esquerda para a direita revelando o texto, segura ~0,7 s e se fecha. */
  const FASES_HIST = { compra: 'Fase de Compra', apoio: 'Fase de Apoio', principal1: 'Fase Principal 1', batalha: 'Fase de Batalha', principal2: 'Fase Principal 2', fim: 'Fase Final' };
  const NOME_CURTO = { compra: 'Compra', apoio: 'Apoio', principal1: 'Princ. 1', batalha: 'Batalha', principal2: 'Princ. 2', fim: 'Final' };
  async function faixaFase(k, P) {
    if (!hist()) return;
    if (k !== 'batalha') await soltarCena();
    if (k !== 'vez') S.faseHist = k;
    if (AUTO && !/[?&]assistir\b/.test(location.search)) { render(); return true; } // ?robo&assistir: o robô joga por você, mas mostra tudo como numa partida de verdade (para gravar e conferir)
    // v167: com 2 ou 3 adversários, na vez deles só entram a troca de vez e a Batalha (as outras seis faixas por rodada cansavam)
    if (quatro() && P.id !== EU && k !== 'vez' && k !== 'batalha') { render(); return true; }
    await livre();
    linhaHist();
    render(); // v130: como no Master Duel, o medalhão já muda para a fase nova antes da faixa entrar
    const vez = k === 'vez', meu = P.id === EU;
    if (vez && IM) IM.ev.vez(P);
    const d = document.createElement('div');
    d.className = 'faixa-fase ' + (meu ? 'meu' : 'deles') + (vez ? ' vez' : '');
    d.innerHTML = `<b>${esc(vez ? (meu ? 'Sua vez' : `Vez de ${P.nome.split(/[ ,]/)[0]}`) : FASES_HIST[k])}</b>`;
    mesa.append(d);
    try { vez ? som.vezMD(meu) : som.faseMD(k, meu); } catch (e) { }
    /* v130, medido quadro a quadro no vídeo do Master Duel (30 q/s):
       TURN CHANGE entra em 270 ms revelando o texto da esquerda para a direita, segura 470 ms e sai em 130 ms;
       cada fase entra em 130 ms, segura 670 ms e sai em 100 ms; entre uma faixa e a próxima, ~200 ms de mesa limpa. */
    // v157: o Carlos achou as faixas lentas: ~35% mais rápidas (a troca de vez segura 340 ms; cada fase, 420 ms)
    const [ent, seg, sai] = vez ? [220, 340, 110] : [110, 420, 90];
    /* v137: o Carlos achou a faixa "seca". Agora ela abre do meio para fora (altura), o texto chega deslizando e
       desacelera, segue andando devagar enquanto a faixa está parada (como no MD) e sai pelo outro lado enquanto a faixa fecha. */
    const tx = d.querySelector('b'), tot = ent + seg + sai + 160;
    tx.animate([{ transform: 'translateX(-90px)', opacity: 0, letterSpacing: '.32em' }, { transform: 'translateX(-8px)', opacity: 1, letterSpacing: '.14em', offset: (ent + 120) / tot },
      { transform: 'translateX(10px)', opacity: 1, letterSpacing: '.12em', offset: (ent + seg + 60) / tot }, { transform: 'translateX(110px)', opacity: 0, letterSpacing: '.12em' }],
      { duration: tot, easing: 'linear', fill: 'both' });
    await acabou(d.animate([{ clipPath: 'inset(50% 0 50% 0)', opacity: .6 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: ent + 60, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'both' }));
    await new Promise(r => setTimeout(r, seg));
    await acabou(d.animate([{ clipPath: 'inset(0 0 0 0)', opacity: 1 }, { clipPath: 'inset(50% 0 50% 0)', opacity: .4 }], { duration: sai + 100, easing: 'cubic-bezier(.6,0,.8,.5)', fill: 'forwards' }));
    d.remove();
    await new Promise(r => setTimeout(r, 120));
    return true;
  }
  /* v141: o Carlos viu a carta pousar "pela bunda" (a cópia voava reta na tela e só no fim achatava para a
     inclinação do campo, então a parte de baixo encostava antes) e com um zoom estranho (a cópia esticava
     diferente na largura e na altura). Agora a cópia voa dentro de uma caixa com a MESMA inclinação do campo:
     sai da mão de pé, vai deitando no caminho até ficar paralela à mesa, um pouco acima da casa, e desce reta,
     encostando inteira de uma vez, do tamanho exato da carta na casa. */
  const voando = new Map();
  function voarHist(el, r0, voo, rp, op = {}) { // op.sobre: por cima de tudo, saindo do tamanho exato de r0; op.vira: sai de pé e vira para o dono no caminho
    emblemas();
    if (el.dataset.uid) voando.set(el.dataset.uid, performance.now() + voo);
    const w = el.offsetWidth, h = el.offsetHeight, plano = el.closest('.op-campo, .meu-grade');
    if (!w || !r0 || !r0.width || !plano) return voarHistTela(el, r0, voo, rp);
    const meu = el.dataset.dono === String(EU);
    const daMao = meu && rp && rp.width;
    if (daMao) r0 = rp;
    // a posição da casa no campo sem a inclinação (só para medir; volta na mesma hora, sem aparecer)
    const tr = plano.style.transform; plano.style.transform = 'none';
    const pr = plano.getBoundingClientRect(), er = el.getBoundingClientRect();
    plano.style.transform = tr;
    const cs = getComputedStyle(plano);
    if (!cs.transform || cs.transform === 'none') return voarHistTela(el, r0, voo, rp);
    const [ox, oy] = cs.transformOrigin.split(' ').map(parseFloat);
    const F = new DOMMatrix().translate(pr.left + ox, pr.top + oy).multiply(new DOMMatrix(cs.transform)).translate(-ox, -oy);
    const proj = (X, Y) => { const p = F.transformPoint(new DOMPoint(X, Y, 0, 1)); return [p.x / p.w, p.y / p.w]; };
    // ponto da tela → ponto no chão do campo (para a carta sair exatamente de onde está a da mão)
    const noChao = (x, y) => {
      const a1 = F.m11 - x * F.m14, b1 = F.m21 - x * F.m24, c1 = x * F.m44 - F.m41;
      const a2 = F.m12 - y * F.m14, b2 = F.m22 - y * F.m24, c2 = y * F.m44 - F.m42, det = a1 * b2 - a2 * b1;
      if (Math.abs(det) < 1e-9) return null;
      const X = (c1 * b2 - c2 * b1) / det, Y = (a1 * c2 - a2 * c1) / det;
      return F.transformPoint(new DOMPoint(X, Y, 0, 1)).w > .2 ? [X, Y] : null;
    };
    const L0 = er.left - pr.left, T0 = er.top - pr.top, Xs = L0 + w / 2, Ys = T0 + h / 2;
    const ini = noChao(r0.left + r0.width / 2, r0.top + r0.height / 2);
    if (!ini) return voarHistTela(el, r0, voo, rp);
    const [Xh, Yh] = ini;
    // tamanho de saída: o da carta na mão (a sua, levantada; a do adversário, a miniatura, com pelo menos 45%)
    const ws = daMao || op.sobre ? r0.width : meu ? r0.width * 1.2 : Math.max(.45 * w, r0.width);
    const pw = proj(Xh + w / 2, Yh)[0] - proj(Xh - w / 2, Yh)[0];
    const s0 = pw > 1 ? ws / pw : 1;
    const incl = parseFloat(cs.getPropertyValue('--incl-hist')) || 8;
    const caixa = document.createElement('div');
    caixa.className = 'voo-plano';
    caixa.style.cssText = `position:fixed;left:${pr.left}px;top:${pr.top}px;width:${pr.width}px;height:${pr.height}px;margin:0;pointer-events:none;z-index:300;transform-style:preserve-3d;transform-origin:${cs.transformOrigin};transform:${cs.transform}`;
    const g = el.cloneNode(true);
    g.removeAttribute('data-uid');
    g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo');
    g.classList.add('voo-hist');
    if (!meu) g.classList.add('voo-op', ...(op.sobre ? ['voo-sobre'] : []));
    const KL = op.sobre ? Math.max(1, Math.min(4, Math.round(r0.width / w))) : 1; // cópia grande: desenhada maior e reduzida, para não sair borrada
    g.style.cssText = `position:absolute;left:${L0 - w * (KL - 1) / 2}px;top:${T0 - h * (KL - 1) / 2}px;margin:0;--w:${w * KL}px;width:${w * KL}px;height:${h * KL}px;transform-origin:50% 50%`;
    // a sombra fica no chão do campo, embaixo da casa, e se define enquanto a carta desce
    const sb = document.createElement('div');
    sb.className = 'sombra-voo plano';
    sb.style.cssText = `position:absolute;left:${L0}px;top:${T0}px;width:${w}px;height:${h}px`;
    caixa.append(sb, g);
    arteInteira(g); // v172: a cópia que voa leva sempre a arte inteira
    if (op.sobre) { caixa.style.zIndex = 340; document.body.append(caixa); } else camada.append(caixa);
    // v142: como no Master Duel (medido quadro a quadro no vídeo do Carlos, 190 s): sobe rápido da mão até um pouco
    // acima da casa, mais perto da câmera (~13% maior) e com a sombra já na casa (43%); fica no alto descendo bem
    // devagar (até 84%) e só então cai rápido e encaixa (a queda do MD dura uns 70 ms)
    const T = (x, y, z, rx, k) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) scale(${(k / KL).toFixed(4)})`;
    /* v145: o Carlos viu que a carta não ia direto para o lugar certo. Nos quadros, a cópia terminava maior e mais baixa
       que a carta de verdade, e pulava para o lugar na troca. Agora o destino é MEDIDO: a cópia é posta no fim do voo,
       comparada com a carta real na tela, e corrigida (posição e tamanho) antes de voar. */
    const meioR = q => [q.left + q.width / 2, q.top + q.height / 2];
    g.style.transform = T(0, 0, 0, 0, 1);
    let dX = 0, dY = 0, k1 = 1;
    for (let i = 0; i < 2; i++) {
      const rg = g.getBoundingClientRect(), re = el.getBoundingClientRect();
      const a1 = noChao(...meioR(rg)), a2 = noChao(...meioR(re));
      if (!a1 || !a2 || !rg.width) break;
      dX += a2[0] - a1[0]; dY += a2[1] - a1[1]; k1 *= re.width / rg.width;
      g.style.transform = T(dX, dY, 0, 0, k1);
    }
    g.style.transform = '';
    sb.style.transform = 'translateZ(-3px)'; sb.style.left = (L0 + dX) + 'px'; sb.style.top = (T0 + dY) + 'px'; sb.style.width = w * k1 + 'px'; sb.style.height = h * k1 + 'px';
    sb.style.marginLeft = (w - w * k1) / 2 + 'px'; sb.style.marginTop = (h - h * k1) / 2 + 'px';
    /* v149, medido de novo quadro a quadro no vídeo do MD (24,95 a 26,3 s), porque o Carlos achou o pouso sem destaque:
       1) 0–42%: a carta vai da mão até ACIMA da casa, erguida para a câmera (bem mais alta e ~12% maior), com a sombra
          já na casa; 2) 42–66%: segura no alto; 3) 66–100%: cai reta e acelerando na casa medida (sem passar dela e
          sem voltar). Ao tocar, uma luz branca sobe pelas bordas e o emblema da posição aparece (impactoHist). */
    const P0x = Xh - Xs, P0y = Yh - Ys, sobeY = -h * .4, sobeZ = 110;
    const eo = t => 1 - Math.pow(1 - t, 3), ei = t => t * t;
    const kf = [];
    const tA = op.sobre ? .6 : .42, tB = op.sobre ? .7 : .66, sai = op.sobre ? u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2 : eo;
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      let x, y, L, k, rx;
      if (t <= tA) { const u = sai(t / tA); x = P0x + (dX - P0x) * u; y = P0y + (dY - P0y) * u; L = u; k = s0 + (k1 - s0) * u; rx = -incl * (1 - u); }
      else if (t <= tB) { const u = (t - tA) / (tB - tA); x = dX; y = dY; L = 1 - .08 * u; k = k1; rx = 0; }
      else { const u = ei((t - tB) / (1 - tB)); x = dX; y = dY; L = .92 * (1 - u); k = k1; rx = 0; }
      kf.push({ transform: T(x, y + sobeY * L, sobeZ * L, rx, k * (1 + .12 * L)) + (op.vira ? ` rotateZ(${(180 * (1 - sai(Math.min(1, t / tA)))).toFixed(1)}deg)` : ''), offset: t });
    }
    const vg = g.animate(kf, { duration: voo, fill: 'forwards', easing: 'linear' });
    sb.animate([{ opacity: 0, filter: 'blur(14px)' }, { opacity: .42, filter: 'blur(10px)', offset: tA }, { opacity: .48, filter: 'blur(9px)', offset: tB },
      { opacity: .8, filter: 'blur(2px)', offset: .98 }, { opacity: 0, filter: 'blur(2px)' }], { duration: voo, fill: 'forwards' });
    vg.finished.then(() => caixa.remove(), () => caixa.remove());
    el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: voo });
    // a força (ATQ/DEF) só aparece quando a carta encosta na casa (antes ficava lá esperando a carta chegar)
    const fo = el.parentElement && el.parentElement.querySelector('.forca-md');
    if (fo) fo.animate([{ opacity: 0 }, { opacity: 0 }], { duration: voo });
  }
  // o voo antigo, reto na tela (fica para quando não dá para medir o campo)
  function voarHistTela(el, r0, voo, rp) {
    const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !r0 || !r0.width || !r.width) return;
    const g = el.cloneNode(true);
    g.removeAttribute('data-uid');
    g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo');
    g.classList.add('voo-hist');
    if (el.dataset.dono !== String(EU)) g.classList.add('voo-op');
    g.style.cssText = `position:fixed;left:0;top:0;margin:0;--w:${w}px;width:${w}px;height:${h}px;z-index:300;pointer-events:none;transform-origin:0 0`;
    // v128: fora da mesa (a mesa é redesenhada no meio do voo e a cópia sumia, a carta pulava para a casa)
    camada.append(g);
    const meu = el.dataset.dono === String(EU);
    // a sua sai do tamanho da carta levantada (1,2x); a do adversário sai da miniatura dele, já com metade do tamanho
    // (a sua sai exatamente de onde está na tela: levantada e maior, se estava escolhida)
    const daMao = meu && rp && rp.width;
    if (daMao) r0 = rp;
    const s0 = daMao ? Math.min(r0.width / w, r0.height / h * 1.4 / 1.4) : meu ? r0.width * 1.2 / w : Math.max(.45, r0.width / w), s1x = r.width / w, s1y = r.height / h;
    const x0 = r0.left + r0.width / 2 - w * s0 / 2, y0 = r0.top + r0.height / 2 - h * s0 / 2;
    const x1 = r.left, y1 = r.top;
    // v128: como no Master Duel (medido quadro a quadro no vídeo do Carlos, 30 quadros por segundo):
    //  1) a carta sai da mão subindo reta e rápida, EM PÉ (de frente para quem joga, sem inclinar com a mesa),
    //     até ficar um pouco acima da casa, um pouco maior que a carta na casa (~20% do tempo);
    //  2) fica parada no ar sobre a casa, descendo bem pouco, com a sombra na mesa embaixo (~55%);
    //  3) desce e se deita na mesa: só no fim ela achata para a inclinação do campo (~25%).
    const sx1 = s1x, sy1 = s1y;
    const T = (x, y, sx, sy) => `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    const P0 = [x0 + w * s0 / 2, y0 + h * s0 / 2], P3 = [x1 + w * sx1 / 2, y1 + h * sy1 / 2];
    const sUp = Math.max(sx1, sy1 * w / h * h / w) * 1.12; // em pé, sem achatar
    const alto = h * sUp * .42 * (meu ? 1 : -.55);       // a sua fica acima da casa; a dele, um pouco abaixo (vem do lado dele)
    const H1 = [P3[0], P3[1] - alto], H2 = [P3[0], P3[1] - alto * .82];
    const kf = [], pos = (cx, cy, sx, sy, o, e) => kf.push({ transform: T(cx - w * sx / 2, cy - h * sy / 2, sx, sy), offset: o, easing: e });
    // v136: o Carlos achou que a carta saía da mão num flash e ficava lenta no alto. Agora é um movimento contínuo:
    // sai acelerando aos poucos e desacelera até um pouco acima da casa (60%), e desce direto para deitar, sem parar no ar
    pos(P0[0], P0[1], s0, s0, 0, 'cubic-bezier(.42,0,.38,1)');
    pos(H1[0], H1[1], sUp, sUp, .6, 'cubic-bezier(.5,0,.75,.6)');
    kf.push({ transform: T(P3[0] - w * sx1 / 2, P3[1] - h * sy1 / 2, sx1, sy1), offset: 1 });
    g.animate(kf, { duration: voo, fill: 'forwards' }).finished.then(() => g.remove(), () => g.remove());
    // a sombra na mesa, embaixo da casa: aparece quando a carta chega no alto e fica definida quando ela deita
    const sb = document.createElement('div');
    sb.className = 'sombra-voo';
    sb.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    camada.append(sb);
    sb.animate([{ opacity: 0, transform: 'scale(.9)', filter: 'blur(12px)' }, { opacity: .32, transform: 'scale(.95)', filter: 'blur(9px)', offset: .45 }, { opacity: .38, transform: 'scale(.97)', filter: 'blur(8px)', offset: .62 }, { opacity: .6, transform: 'scale(1)', filter: 'blur(3px)', offset: .98 }, { opacity: 0, transform: 'scale(1)', filter: 'blur(3px)' }], { duration: voo, fill: 'forwards' }).finished.then(() => sb.remove(), () => sb.remove());
    el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: voo });
  }
  // a carta encosta na casa: tremor de 3 px por 120 ms, uma onda azulada na casa e a força (ATQ/DEF) acende embaixo
  // v153: espadas largas como as do MD (lâminas cheias em X, guarda e cabo embaixo), dentro da carta
  const SVG_ESPADAS = '<svg viewBox="0 0 100 140" preserveAspectRatio="none"><g fill="#fff" stroke="rgba(110,110,110,.6)" stroke-width="1.4" stroke-linejoin="round"><path d="M6 4 L30 6 L76 96 L62 104 Z"/><path d="M94 4 L70 6 L24 96 L38 104 Z"/><path d="M54 96 L84 84 L90 94 L60 106 Z"/><path d="M46 96 L16 84 L10 94 L40 106 Z"/><path d="M70 104 L80 122 L72 127 L62 109 Z"/><path d="M30 104 L20 122 L28 127 L38 109 Z"/></g></svg>';
  const SVG_ESCUDO = '<svg viewBox="0 0 100 140" preserveAspectRatio="none"><path fill="#fff" stroke="rgba(120,120,120,.55)" stroke-width="1.2" d="M50 18 L86 32 Q86 92 50 124 Q14 92 14 32 Z"/><path fill="none" stroke="rgba(150,170,200,.8)" stroke-width="4" d="M50 32 L74 41 Q73 84 50 106 Q27 84 26 41 Z"/></svg>';
  /* v153 (vídeo do MD, 25,6 s): o emblema fica do tamanho exato da carta, por cima da arte embranquecida, e some de uma
     vez depois de ~0,75 s. Antes ele saía 15% maior que a carta, com brilho azul, e parecia solto da carta. */
  // carregadas na primeira carta que voa no Modo História (o celular nunca baixa)
  const EMBLEMAS = {}, emblemas = () => { if (!EMBLEMAS.espadas) for (const k of ['espadas', 'escudo']) { const im = new Image(); im.src = `ui/emblema-${k}.webp?v=1`; EMBLEMAS[k] = im; } };
  function emblemaHist(r, defesa) {
    /* v157: o Carlos achou as espadas sólidas demais. Agora o emblema é luz: translúcido (somado à carta, sem tampar a
       arte), um pouco borrado, cresce devagar e se desfaz no ar (fica maior e mais borrado enquanto some). */
    const d = document.createElement('div');
    d.className = 'emblema-hist';
    d.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:310;pointer-events:none`;
    const arte = EMBLEMAS[defesa ? 'escudo' : 'espadas'];
    d.innerHTML = `<i style="position:absolute;inset:0;border-radius:4px;background:radial-gradient(ellipse at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,.12) 70%,rgba(255,255,255,0))"></i><i class="em-luz" style="position:absolute;inset:${defesa ? '8% 10%' : '6% 8%'};display:block;mix-blend-mode:screen">${arte && arte.complete && arte.naturalWidth ? `<img src="${arte.src}" style="width:100%;height:100%;object-fit:contain;display:block" alt="">` : (defesa ? SVG_ESCUDO : SVG_ESPADAS)}</i>`;
    const luz = d.querySelector('.em-luz');
    if (r.width > r.height) luz.style.inset = '8% 22%'; // em defesa a carta está deitada
    camada.append(d);
    const dur = Math.round(1000 * Math.sqrt(R()));
    d.firstChild.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 0, offset: .6 }, { opacity: 0 }], { duration: dur, easing: 'ease-out', fill: 'forwards' });
    luz.animate([
      { opacity: 0, transform: 'scale(.9)', filter: 'blur(3px) brightness(1.4) drop-shadow(0 0 6px rgba(255,255,255,.9))' },
      { opacity: .78, transform: 'scale(1)', filter: 'blur(.6px) brightness(1.25) drop-shadow(0 0 8px rgba(255,255,255,.8))', offset: .16 },
      { opacity: .7, transform: 'scale(1.04)', filter: 'blur(.8px) brightness(1.25) drop-shadow(0 0 10px rgba(255,255,255,.7))', offset: .45 },
      { opacity: 0, transform: 'scale(1.2)', filter: 'blur(7px) brightness(1.5) drop-shadow(0 0 16px rgba(255,255,255,0))' }], { duration: dur, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'forwards' })
      .finished.then(() => d.remove(), () => d.remove());
  }
  function bordaLuzHist(r) {
    const d = document.createElement('div');
    d.className = 'borda-luz-hist';
    d.style.cssText = `position:fixed;left:${r.left - 6}px;top:${r.top - r.height * .35}px;width:${r.width + 12}px;height:${r.height * 1.35}px;z-index:305;pointer-events:none;transform-origin:50% 100%`;
    camada.append(d);
    d.animate([{ opacity: 0, transform: 'scaleY(.2)' }, { opacity: 1, transform: 'scaleY(1)', offset: .4 }, { opacity: 0, transform: 'scaleY(1.05)' }], { duration: 300, easing: 'ease-out', fill: 'forwards' })
      .finished.then(() => d.remove(), () => d.remove());
  }
  /* v150 · pouso com a receita do próprio Master Duel (tirada dos efeitos do jogo instalado: fxp_somldg_Hand_001,
     fxp_somldg_Special_S1/S2_001, fxp_OverFrame_Landing; só os tempos, tamanhos e curvas, desenhados aqui no canvas).
     Todo Personagem em pé: parede de luz quente subindo das bordas da carta (alfa 0 → 1 em 15% → 0 em 1 s) e um clarão
     na carta. Forte (peso 2): anel no chão (41% → 82% em 14% do tempo → 100%, 1 s), sombra em volta, coroa de luz dourada
     de 0,3 s, moldura de pontas (64% → 100%, 0,6 s), faíscas e poeira que se abre por 1,8 s. Muito forte (peso 3): tudo
     1,5x maior, o contorno da moldura em cores de arco-íris (entra aos 0,6 s, 57% → 100%) e brilhos que ficam flutuando. */
  function pousoMD(er, peso, frio = false) {
    partCanvas();
    const t0 = performance.now(), cxm = er.left + er.width / 2, cym = er.top + er.height / 2, w = er.width, h = er.height, U = Math.max(w, h);
    const V = Math.sqrt(R()), K = peso >= 3 ? 1.5 : 1, forte = peso >= 2, QUENTE = '#ffd27a', COR = frio ? '#cfe6ff' : QUENTE;
    const ease3 = (u, a, b, c) => u < .14 ? a + (b - a) * (u / .14) : b + (c - b) * ((u - .14) / .86); // curvas do MD: sobe rápido até 14%, depois devagar
    const fade = (u, ate) => u < ate ? 1 : Math.max(0, 1 - (u - ate) / (1 - ate));
    const rr = (cx, x, y, ww, hh, r) => { cx.beginPath(); cx.roundRect(x - ww / 2, y - hh / 2, ww, hh, r); };
    const fais = forte ? Array.from({ length: 10 }, (_, i) => ({ a: Math.random() * Math.PI * 2, v: U * K * (i < 5 ? 2.3 + Math.random() * .3 : .8 + Math.random() * .8), vida: 300 + Math.random() * 700, t: U * (.025 + Math.random() * .03) })) : [];
    const po = Array.from({ length: forte ? 16 : 9 }, () => ({ a: Math.random() * Math.PI * 2, d: .8 + Math.random() * .4, r: .18 + Math.random() * .14 }));
    const flut = peso >= 3 ? Array.from({ length: 6 }, () => ({ x: (Math.random() - .5) * U * 1.6, y: (Math.random() - .3) * U, v: U * (.25 + Math.random() * .3), vida: 1000 + Math.random() * 2000, f: Math.random() * 6 })) : [];
    const pontas = forte ? Array.from({ length: 90 }, () => ({ q: Math.random(), L: Math.pow(Math.random(), 1.8), a: .35 + Math.random() * .65, b: .006 + Math.random() * .014 })).sort((p, q) => p.q - q.q) : [];
    const D = (peso >= 3 ? 3000 : forte ? 1900 : 1000) * V;
    PART.itens.push({ passo(cx, dt, agora) {
      const t = agora - t0; if (t > D) return false;
      cx.save();
      // sombra em volta da casa (BK do MD): escurece o chão em volta, sem escurecer a carta
      if (forte && t < 1000 * V) {
        const u = t / (1000 * V), raio = U * .8 * K * (u < .44 ? .4 + .32 * u / .44 : .72 - .09 * (u - .44) / .56), a = .38 * fade(u, .2);
        cx.globalCompositeOperation = 'source-over';
        cx.save(); cx.beginPath(); cx.rect(0, 0, innerWidth, innerHeight); cx.roundRect(er.left, er.top, w, h, 4); cx.clip('evenodd');
        const g = cx.createRadialGradient(cxm, cym, U * .3, cxm, cym, raio * 1.6);
        g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = g; cx.beginPath(); cx.ellipse(cxm, cym, raio * 1.6, raio * 1.45, 0, 0, Math.PI * 2); cx.fill(); cx.restore();
      }
      // poeira (FOG): baforadas que se abrem em volta da casa por 1,8 s
      { const dur = (forte ? 1800 : 1100) * V, u = t / dur;
        if (u < 1) { cx.globalCompositeOperation = 'source-over';
          cx.save(); cx.beginPath(); cx.rect(0, 0, innerWidth, innerHeight); cx.roundRect(er.left + w * .1, er.top + h * .1, w * .8, h * .8, 4); cx.clip('evenodd');
          const abre = ease3(u, .16, .48, 1), a = (forte ? .34 : .22) * fade(u, .2);
          for (const P of po) {
            const d = U * (.5 + .75 * abre * K) * P.d, px = cxm + Math.cos(P.a) * d, py = cym + Math.sin(P.a) * d * .9, r = U * P.r * K * (.6 + abre * .8);
            const g = cx.createRadialGradient(px, py, 0, px, py, r);
            g.addColorStop(0, `rgba(214,198,170,${a})`); g.addColorStop(1, 'rgba(214,198,170,0)');
            cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, r, 0, Math.PI * 2); cx.fill();
          }
          cx.restore(); } }
      cx.globalCompositeOperation = 'lighter';
      // luz das bordas (fxl_card_edge). v153: colada no contorno da carta, sem as faixas retas que subiam acima dela
      // (no campo inclinado elas pareciam dois pilares dourados na casa de cima)
      { const dur = 900 * V, u = t / dur;
        if (u < 1) {
          const a = (u < .15 ? u / .15 : 1 - (u - .15) / .85) * (forte ? 1 : .85);
          rr(cx, cxm, cym, w + 2, h + 2, 4);
          for (const [lg, al] of [[.3 * K, .09], [.19 * K, .14], [.1 * K, .26], [.035, .8]]) { cx.lineWidth = Math.max(2, U * lg); cx.strokeStyle = rgba(COR, al * a); cx.stroke(); }
          cx.lineWidth = 2; cx.strokeStyle = `rgba(255,250,235,${.95 * a})`; rr(cx, cxm, cym, w, h, 4); cx.stroke();
        } }
      // clarão na carta (cardFlash00)
      if (t < 240 * V) { const a = .5 * (1 - t / (240 * V)); cx.fillStyle = `rgba(255,255,255,${a})`; rr(cx, cxm, cym, w, h, 4); cx.fill(); }
      if (forte) {
        // anel no chão (RING): abre rápido e some
        { const u = t / (1000 * V); if (u < 1) { const raio = U * 1.15 * K * ease3(u, .41, .82, 1), a = fade(u, .2);
          cx.lineWidth = Math.max(2, U * .09 * K * (1 - u * .7)); cx.strokeStyle = `rgba(255,244,214,${.75 * a})`;
          cx.beginPath(); cx.ellipse(cxm, cym, raio, raio * .9, 0, 0, Math.PI * 2); cx.stroke();
          cx.lineWidth = Math.max(1, U * .03 * K); cx.strokeStyle = rgba(QUENTE, .5 * a); cx.beginPath(); cx.ellipse(cxm, cym, raio * .9, raio * .81, 0, 0, Math.PI * 2); cx.stroke(); } }
        // coroa de luz dourada (impact_01..04): 0,3 s, cresce 33% → 74% → 100% e só some no fim
        { const u = t / (300 * V); if (u < 1) { const s = 1 + ease3(u, .33, .74, 1) * .1 * K, a = fade(u, .5);
          rr(cx, cxm, cym, w * s, h * s, 8);
          for (const [lg, al] of [[.42, .1], [.26, .17], [.13, .3]]) { cx.lineWidth = U * lg; cx.strokeStyle = `rgba(255,206,60,${al * a})`; cx.stroke(); }
          cx.lineWidth = U * .05; cx.strokeStyle = `rgba(255,226,120,${.85 * a})`; cx.stroke(); } }
        // moldura de pontas (card_impact, fxt_imp_006): pontas finas e irregulares, mais densas, em volta da carta, 64% → 100%, 0,6 s
        { const u = t / (600 * V); if (u < 1) { const s = (.9 + .14 * u) * (peso >= 3 ? 1.12 : 1.04), a = .8 * fade(u, .52), W2 = w * s / 2, H2 = h * s / 2, per = 4 * (W2 + H2);
          // v153: sem sombra borrada e sem um degradê por ponta (pesava e travava no Personagem forte); a ponta afina até sumir
          cx.fillStyle = '#fff';
          for (const P of pontas) { const q = P.q * per; let x, y, nx, ny;
            if (q < W2 * 2) { x = cxm - W2 + q; y = cym - H2; nx = 0; ny = -1; } else if (q < W2 * 2 + H2 * 2) { x = cxm + W2; y = cym - H2 + (q - W2 * 2); nx = 1; ny = 0; }
            else if (q < W2 * 4 + H2 * 2) { x = cxm + W2 - (q - W2 * 2 - H2 * 2); y = cym + H2; nx = 0; ny = 1; } else { x = cxm - W2; y = cym + H2 - (q - W2 * 4 - H2 * 2); nx = -1; ny = 0; }
            const len = U * (.03 + .2 * P.L) * K, b = U * P.b, x0 = x - nx * len * .25, y0 = y - ny * len * .25;
            cx.globalAlpha = a * P.a * .8; cx.beginPath(); cx.moveTo(x0 - ny * b, y0 + nx * b); cx.lineTo(x + nx * len, y + ny * len); cx.lineTo(x0 + ny * b, y0 - nx * b); cx.closePath(); cx.fill(); }
          cx.globalAlpha = 1;
          cx.lineWidth = U * .025; cx.strokeStyle = `rgba(255,255,255,${.45 * a})`; rr(cx, cxm, cym, W2 * 2, H2 * 2, 3); cx.stroke(); } }
        // faíscas (Particle_01/02): pontos claros que saem para fora e somem depois da metade da vida
        for (const F of fais) { const u = t / (F.vida * V); if (u >= 1) continue; const d = U * .45 + F.v * (F.vida / 1000) * (1 - Math.pow(1 - u, 2)) * .6;
          brilho(cx, cxm + Math.cos(F.a) * d, cym + Math.sin(F.a) * d * .9, F.t * 2.4, QUENTE, .95 * fade(u, .53)); }
      }
      if (peso >= 3) {
        // contorno da moldura em arco-íris (OverFrame): entra aos 0,6 s e cresce de 57% a 100% em 0,8 s
        { const u = (t - 600 * V) / (800 * V); if (u > 0 && u < 1) { const s = ease3(u, .57, .81, 1) * 1.75, a = u < .1 ? u / .1 : 1 - (u - .1) / .9;
          const g = cx.createLinearGradient(cxm, cym - h * s / 2, cxm, cym + h * s / 2);
          ['#ffb3d9', '#fff3a8', '#a8f0ff', '#c6b8ff', '#ffb3d9'].forEach((c, i) => g.addColorStop(i / 4, rgba(c, .9 * a)));
          cx.lineWidth = Math.max(2, U * .035); cx.strokeStyle = g; rr(cx, cxm, cym, w * s, h * s, 6); cx.stroke();
          cx.lineWidth = 1.5; cx.strokeStyle = `rgba(255,255,255,${.8 * a})`; rr(cx, cxm, cym, w * s * .93, h * s * .93, 5); cx.stroke(); } }
        // brilhos que ficam flutuando (afterglow)
        for (const P of flut) { const u = (t - 100) / (P.vida * V); if (u <= 0 || u >= 1) continue;
          brilho(cx, cxm + P.x + Math.sin(P.f + u * 6) * U * .05, cym + P.y - P.v * u * P.vida / 1000, U * .05, QUENTE, .8 * fade(u, .2)); }
      }
      cx.restore();
    } });
    partRodar();
  }
  function impactoHist(el, casa, peso) {
    const [x, y] = meio(casa), er = (el.querySelector('.pos') || el).getBoundingClientRect(), w = Math.max(er.width, er.height);
    // v123 (especificação): encaixe sutil, que dá peso sem quicar: 100% → 97% → 102% → 100% em 190 ms.
    // Só os Personagens fortes (peso 2 e 3) ainda fazem a mesa tremer um pouco.
    // v144: sem o encaixe 97% → 102% → 100% (parecia que a carta quicava). A carta para firme na casa.
    // Personagem forte (peso 2 e 3): a mesa afunda um pouco de uma vez e volta devagar, sem sacudir para os lados
    if (peso >= 2) { const am = peso >= 3 ? 8 : 3; mesa.animate([{ translate: '0 0' }, { translate: `0 ${am}px`, offset: .18 }, { translate: '0 0' }], { duration: peso >= 3 ? 420 : 300, easing: 'cubic-bezier(.2,.7,.3,1)' }); }
    // v145 (pedido de 18/12): Personagem muito forte (7 estrelas ou mais, ou ATQ 2800+) racha o chão da casa ao pousar
    // (arte do Gemini, a mesma das rachaduras do tabuleiro) e levanta poeira; a rachadura some devagar
    if (peso >= 3) {
      const rc = document.createElement('i');
      rc.className = 'racha-pouso';
      rc.style.backgroundImage = `url(ui/racha-3-${Math.floor(Math.random() * 3)}.webp)`;
      casa.append(rc);
      rc.animate([{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, transform: 'scale(1)', offset: .05 }, { opacity: 1, transform: 'scale(1)', offset: .7 }, { opacity: 0, transform: 'scale(1)' }], { duration: 2600, easing: 'ease-out', fill: 'forwards' }).finished.then(() => rc.remove(), () => rc.remove());
    }
    // v149: como no MD, ao tocar a casa uma luz branca sobe pelas bordas da carta e o emblema da posição aparece grande
    // por cima (espadas cruzadas em ataque, escudo em defesa) por ~0,7 s; carta virada e Truque não têm emblema
    const cc = el.dataset.uid && S.todas.get(el.dataset.uid);
    // v150: a luz das bordas agora segue a receita do MD (pousoMD); o emblema entra ~0,11 s depois do toque, como no vídeo
    if (cc && el.dataset.virada !== '1') { if (cc.tipo === 'parente' && !cc.moita) pousoMD(er, peso); else bordaLuzHist(er); }
    else if (cc) pousoMD(er, 1, true); // v153: carta virada também tem destaque ao deitar (luz fria nas bordas e poeira), sem emblema
    if (cc && cc.tipo === 'parente' && !cc.moita && el.dataset.virada !== '1') setTimeout(() => emblemaHist(er, !!cc.defesa), 110 * Math.sqrt(R()));
    // v128: no Master Duel, ao deitar a carta acende um contorno de luz branca que se apaga em ~0,3 s (sem onda)
    const fc = el.querySelector('.face');
    if (fc) fc.animate([{ boxShadow: '0 0 0 1px rgba(255,255,255,.95), 0 0 18px 6px rgba(255,255,255,.75)' }, { boxShadow: '0 0 0 1px rgba(255,255,255,.4), 0 0 10px 3px rgba(255,255,255,.25)', offset: .45 }, { boxShadow: '0 2px 6px rgba(0,0,0,.45)' }], { duration: 380, easing: 'ease-out' });
    const f = casa.querySelector('.forca-md');
    if (f && el.dataset.virada !== '1') f.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none', filter: 'drop-shadow(0 0 6px #7fe6ff)', offset: .5 }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 700, easing: 'ease-out' });
  }
  // energia de ativação (v123): um anel no chão que se abre devagar, um brilho firme atrás da carta (entra,
  // fica e sai, sem pulsar) e partículas da cor do efeito subindo devagar da carta. Nada piscando.
  function energiaHist(el, cor, dur = 1000, anel = true) {
    const r = (el.querySelector('.pos') || el).getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    partCanvas();
    const t0 = performance.now(), mot = Array.from({ length: 34 }, () => ({ x: x + (Math.random() - .5) * r.width * 1.05, y: y + (Math.random() - .1) * r.height * .55, v: 40 + Math.random() * 70, a0: Math.random() * dur * .45, tam: 3 + Math.random() * 4, osc: Math.random() * 6 }));
    PART.itens.push({ passo(cx, dt, agora) {
      const t = agora - t0; if (t > dur) return false;
      const e = Math.min(1, t / (dur * .25)), sai = t > dur * .7 ? (dur - t) / (dur * .3) : 1, a = e * sai;
      brilho(cx, x, y, Math.max(r.width, r.height) * .85, cor, .38 * a);
      // anel no chão, embaixo da carta
      const k = Math.min(1, t / (dur * .8)), rr = r.width * (.6 + .5 * (1 - Math.pow(1 - k, 3)));
      if (anel) { cx.lineWidth = 3; cx.strokeStyle = rgba(cor, .7 * sai * (1 - k * .5)); cx.beginPath(); cx.ellipse(x, r.bottom - r.height * .08, rr, rr * .32, 0, 0, Math.PI * 2); cx.stroke(); }
      for (const m of mot) {
        const u = t - m.a0; if (u < 0) continue;
        const vida = dur - m.a0, f = u / vida, py = m.y - m.v * u / 1000 * 1.6, px = m.x + Math.sin(m.osc + u / 220) * 6;
        brilho(cx, px, py, m.tam * 2.4, cor, (1 - f) * .9);
      }
    } });
    partRodar();
  }
  // Truque (verde esmeralda) ou Indireta (magenta): pulso de energia em volta e o selo do tipo no meio por 0,4 s
  async function ativacaoHist(c, el) {
    if (c.tipo === 'parente') return; // Personagem que entra: o impacto do pouso já basta
    const casa = el.closest('.slot') || el, [x, y] = meio(casa), w = el.getBoundingClientRect().width;
    const cor = c.tipo === 'indireta' ? '#ff3fb4' : '#2ee59d';
    const T = s => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;
    const icone = c.tipo === 'indireta' ? 'armadilha' : c.sub === 'lugar' ? 'pino' : c.sub === 'equip' ? 'escudo' : c.sub === 'rapida' ? 'raio' : 'magia';
    const rot = c.tipo === 'indireta' ? 'Indireta' : c.sub === 'lugar' ? 'Lugar' : c.sub === 'equip' ? 'Equipamento' : c.sub === 'rapida' ? 'Rápido' : 'Truque';
    // v128: sem o selo gigante do tipo em cima da carta (o Carlos não quer); fica só a carta acesa na cor do tipo

    el.style.zIndex = 40;
    if (!MH) energiaHist(el, cor, 1150, c.tipo !== 'indireta'); // v161: as bolinhas de energia saíram: a cena da carta vem logo em seguida
    // v144: a carta fica firme na casa (subir 8 px e crescer logo depois do pouso parecia uma quicada); só acende na cor do tipo
    const acende = el.animate([{ filter: 'none' }, { filter: `drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 9px ${cor})`, offset: .25 }, { filter: `drop-shadow(0 0 0 ${cor}) drop-shadow(0 0 9px ${cor})`, offset: .75 }, { filter: 'none' }], { duration: 957, easing: 'ease-in-out' });
    acende.finished.then(() => { el.style.zIndex = ''; }, () => { el.style.zIndex = ''; });
    await espera(MH ? 230 : 380); // v144: o efeito começa com a carta ainda acesa (antes esperava o brilho inteiro, ~1 s)
  }
  // efeito de Personagem: pulinho (1,15x), aura dourada pulsando e um holograma da arte por cima da casa por 0,5 s
  function efeitoMonstroHist(el) {
    const r = el.getBoundingClientRect(), im = el.querySelector('.c-arte img');
    // v123: a carta sobe um pouco e fica com o contorno dourado firme (sem pulinho nem aura pulsando),
    // com a energia dourada subindo dela
    el.style.zIndex = 40;
    el.animate([{ filter: 'none' }, { filter: 'drop-shadow(0 0 0 #ffd77a) drop-shadow(0 0 9px #ffd77a)', offset: .25 }, { filter: 'drop-shadow(0 0 0 #ffd77a) drop-shadow(0 0 9px #ffd77a)', offset: .75 }, { filter: 'none' }], { duration: 900, easing: 'ease-in-out' }) // v144: firme na casa, sem subir
      .finished.then(() => { el.style.zIndex = ''; }, () => { el.style.zIndex = ''; });
    if (!MH) energiaHist(el, '#ffd77a', 1000);
    if (im) {
      const g = fx('holo-hist', [{ opacity: 0, transform: `translate(${r.left}px,${r.top - r.height * .15}px) scale(.9)` }, { opacity: .7, transform: `translate(${r.left}px,${r.top - r.height * .35}px) scale(1.05)`, offset: .4 }, { opacity: 0, transform: `translate(${r.left}px,${r.top - r.height * .55}px) scale(1.1)` }], { duration: 500, easing: 'ease-out' }, `width:${r.width}px;height:${r.width * .8}px;background-image:url("${im.src}")`);
      g.setAttribute('aria-hidden', 'true');
    }
  }
  /* v160 · o golpe do Modo História: cada Personagem ataca com o elemento e a técnica dele (golpes-historia.js). Aqui ficam
     a cópia da carta que voa por cima da mesa, o que acontece na batida (tranco, tremor, trinca, número) e a volta para casa. */
  const GH = FXH && window.GolpesHistoria ? window.GolpesHistoria({ PART, partCanvas, partRodar, rgba, R, VW, VH, luz: FXH.luz, camada: () => camada, eu: () => EU, som: () => som, faixa: faixaGolpe, nome: nomeGolpe }) : null;
  /* v161 · as cenas das ativações (magias-historia.js): cada Truque, Indireta e efeito de Personagem com a cena dele */
  const MH = GH && window.MagiasHistoria ? window.MagiasHistoria({ rival, GH, PART, partCanvas, partRodar, rgba, R, VW, VH, camada: () => camada, eu: () => EU, S: () => S, el: elDe, mesa, som: () => som, arteDe: c => { const f = arteDe(c); return f ? urlArte(f) : ''; },
    // a carta de verdade fica escondida enquanto a cópia dela age na cena (mesmo se a mesa se redesenhar no meio) e reaparece na hora em que a cópia sai
    voando: { add: (uid, dura = 1600) => voando.set(String(uid), performance.now() + dura), delete: uid => { voando.delete(String(uid)); const e = elDe({ uid }); if (e) e.getAnimations().forEach(a => { const k = a.effect.getKeyframes(); if (k.length && k.every(q => q.opacity === '0')) a.cancel(); }); } } }) : null;
  // v161 · imersão: cenário vivo, retratos em traje, falas, apresentação cara a cara e clímax
  IM = GH && window.ImersaoHistoria ? window.ImersaoHistoria({ rival, foto: P => fotoDe(P.nome), GH, PART, R, hist, esc, elJog, campoEl, cfg: () => cfg, S: () => S, eu: () => EU, som: () => som, urlArte: f => urlArte(f, true) }) : null;
  /* v163 · o capítulo na mesa (capitulo-historia.js): o acontecimento do lugar, a habilidade de duelista e o termostato */
  const CH = MH && window.CapituloHistoria ? window.CapituloHistoria({ GH, MH, M: Motor, PART, rgba, R, VW, VH, mesa, esc, S: () => S, eu: () => EU, cfg: () => cfg, som: () => som, el: elDe, elJog, hist, livre, camada: () => camada, abrirCamada, fecharCamada, acao, comando, escolherAlvo, CANCELA, htmlCarta,
    auto: () => AUTO && !/[?&]assistir\b/.test(location.search), retrato: P => IM && IM.retrato(P),
    corpo: (P, jeito) => { const m = (S.historia && S.historia.mundo) || 'fantasia', a = `corpo-${m === 'fantasia' ? '' : m + '-'}${P.nome.toLowerCase()}-${P.lado === 'mal' ? 'mal' : 'bem'}-${jeito}`; return (window.CORPOS || []).includes(a) ? `reacoes/${a}.webp?v=${window.CORPOS_V || 1}` : ''; } }) : null;
  if (location.hostname === 'localhost') { window.__CH = CH; window.__IM = IM; } // só para testes locais
  // v164 · a campanha do espaço: golpes, cenas e lugares dela entram nas mesmas tabelas
  if (MH && window.EspacoHistoria) window.EspacoHistoria({ GH, MH, IM, rgba, VW, VH, S: () => S, mesa, el: elDe, voando, som: () => som });
  // v166 · as cartas novas: a cena de cada uma, o golpe de cada pessoa nova e o que a mesa mostra no meio da jogada (moeda, dado, bomba, taxa...)
  if (MH && window.CenasNovas) { const N = window.CenasNovas({ rival, GH, MH, rgba, VW, VH, S: () => S, eu: () => EU, mesa, el: elDe, voando, som: () => som, html: htmlCarta }); for (const k in N) tela[k] = async (...a) => hist() ? N[k](...a) : undefined; }
  if (CH) for (const k of ['eventoFx', 'duelistaFx', 'duelistaPronto', 'termoFx', 'controleFx']) tela[k] = CH[k];
  if (CH) tela.escolherCarta = (L, c, titulo) => hist() ? CH.escolherCarta(L, c, titulo) : L[0];
  if (CH) tela.escolherOpcao = (ops, c) => hist() ? CH.escolherOpcao(ops, c) : ops[0];
  async function magiaFx(e) { if (!hist() || !MH) return false; await livre(); if (IM && e.carta.tipo === 'indireta') IM.ev.indireta(e.jogador); return MH.magia(e); }
  async function habFx(c, h, P, alvo, ev) { return hist() && MH ? MH.hab(c, h, P, alvo, ev) : false; }
  async function d20Fx(r, P) { if (hist() && MH) await MH.d20(r, P); }
  /* A entrada dos chefes: na primeira vez que Carlos ou Virna de nível 7 entram no duelo, a arte toma a tela com o nome e a
     frase dela, e só depois a carta desce na mesa. Um clique pula. */
  const chefesVistos = new WeakMap();
  // título grande e complemento menor: "Carlos, o Almirante" → Carlos / o Almirante; "Pedro e o Reator no Braço" → Pedro / e o Reator no Braço; "A Frota dos Gatos" → A Frota / dos Gatos
  const partirNome = n => { if (n.includes(',')) return [n.split(',')[0], n.split(',').slice(1).join(',').trim()]; const m = n.match(/^((?:[AO]s? )?\S+) ((?:e|n[ao]s?|d[aeo]s?) .+)$/); return m ? [m[1], m[2]] : [n, '']; };
  async function chefeFx(c, P) {
    if (!hist() || !GH || cfg.faixaGolpes === false || !GH.golpeDe(c).chefe) return;
    if (!chefesVistos.has(S)) chefesVistos.set(S, new Set());
    const V = chefesVistos.get(S), f = arteDe(c); if (V.has(c.id) || !f) return; V.add(c.id);
    await livre();
    const E = GH.golpeDe(c).e, X = GH.PAL[E], meu = P.id === EU, d = document.createElement('div'), url = urlTela(f), sabor = String(c.sabor || '').replace(/^"|"$/g, ''), [forte, resto] = partirNome(c.nome);
    d.className = 'chefe-entra' + (meu ? '' : ' deles'); d.style.cssText = `--gf:${X.forte};--gf-claro:${X.claro};--gf-fundo:${X.fundo}`;
    d.innerHTML = `<i class="ce-fundo" style="background-image:url('${url}')"></i><i class="ce-cor"></i><div class="ce-arte"><img src="${url}" alt=""></div><i class="ce-corte"></i><div class="ce-txt"><small>${esc(c.papel || '')}</small><b>${esc(forte)}</b>${resto ? `<em>${esc(resto)}</em>` : ''}${sabor ? `<p>${esc(sabor)}</p>` : ''}</div>`;
    // v172: a imagem carrega antes de a cena aparecer (a tela ficava preta esperando, sumia e voltava: era a piscada), e a entrada dura sempre o bastante para ler
    { const pre = new Image(); pre.src = url; await Promise.race([pre.decode().catch(() => { }), new Promise(r => setTimeout(r, 1500))]); }
    if (S.fim) return;
    d.style.opacity = 0; document.body.append(d); som.golpeFaixa(E);
    const s = meu ? 1 : -1, D = Math.round(2500 * Math.max(.88, Math.sqrt(R() / 1.3))), a = d.querySelector('.ce-arte'), im = a.querySelector('img'), tx = [...d.querySelectorAll('.ce-txt > *')];
    if (im.decode) await Promise.race([im.decode().catch(() => { }), new Promise(r => setTimeout(r, 400))]);
    d.animate([{ opacity: 0 }, { opacity: 1, offset: .09 }, { opacity: 1, offset: .88 }, { opacity: 0 }], { duration: D, fill: 'both' });
    [a, d.querySelector('.ce-corte')].forEach(x => x.animate([{ transform: `translateX(${-s * 34}%)`, opacity: 0, easing: 'cubic-bezier(.15,.8,.25,1)' }, { transform: 'none', opacity: 1, offset: .17 }, { transform: `translateX(${s * 1.6}%)`, opacity: 1 }], { duration: D, fill: 'both' }));
    d.querySelector('.ce-fundo').animate([{ transform: `scale(1.5) translateX(${s * 5}%)` }, { transform: `scale(1.62) translateX(${-s * 3}%)` }], { duration: D, easing: 'linear', fill: 'both' });
    im.animate([{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: D, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' });
    tx.forEach((t, i) => t.animate([{ transform: `translateX(${s * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: 190 + i * 90, easing: 'cubic-bezier(.15,.8,.3,1)', fill: 'backwards' }));
    const peca = { arcano: 'papel', divino: 'pena', luz: 'petala', trevas: 'caco', fogo: 'pedra', vento: 'folha', terra: 'folha', gelo: 'neve' }[E], B = GH.lista(26, i => ({ x: Math.random(), at: Math.random() * .5, v: i % 4, t: 16 + Math.random() * 26, f: Math.random() * 6, z: .5 + Math.random() }));
    const W = VW(), H = VH(), cv = (partCanvas(), PART.cv); cv.style.zIndex = 338; setTimeout(() => { cv.style.zIndex = 335; }, D); // as peças do elemento passam na frente da arte
    GH.cena(D, (cx, t, u) => { GH.tinta(cx); for (const b of B) { const q = (u - b.at) / .6; if (q <= 0 || q >= 1) continue; GH.solta(cx, peca, b.v, (b.x + s * q * .16 * b.z) * W, H * (1.05 - q * 1.1 * b.z), b.t, b.f + q * 4, Math.min(1, q * 5, (1 - q) * 4) * .9, Math.cos(b.f + q * 7)); } });
    await Promise.race([new Promise(r => setTimeout(r, D * .9)), new Promise(r => d.addEventListener('click', r, { once: true }))]);
    d.style.pointerEvents = 'none'; d.animate([{ opacity: getComputedStyle(d).opacity }, { opacity: 0 }], { duration: 170, fill: 'forwards' }).finished.then(() => d.remove(), () => d.remove()); setTimeout(() => d.remove(), 500);
    if (IM) setTimeout(() => IM.ev.chefe(P), 900);
  }
  const faixasVistas = new WeakMap(); // por duelo: quem já entrou com a faixa do golpe (depois, só o nome pequeno)
  // a faixa atravessa a tela com a arte de quem ataca e o nome do golpe, enquanto a carta junta energia
  function faixaGolpe(K) {
    const c = K.a, f = arteDe(c), meu = c.dono === EU, P = GH.PAL[K.G.e], d = document.createElement('div');
    d.className = 'golpe-faixa' + (meu ? '' : ' deles'); d.style.cssText = `--gf:${P.forte};--gf-claro:${P.claro};--gf-fundo:${P.fundo}`;
    const url = f ? urlTela(f) : ''; // v172: a faixa passa de 1000 px de largura; a arte de 760 saía borrada
    d.innerHTML = `<i class="gf-fundo" style="background-image:url('${url}')"></i><i class="gf-cor"></i>${f ? `<img class="gf-arte" src="${url}" alt="" style="object-position:50% ${GH.rosto(c)}%">` : ''}<div class="gf-txt"><small>${K.direto ? 'Ataque direto · ' : ''}${esc(c.nome)}</small><b>${esc(K.G.n || 'Golpe final')}</b></div>`;
    document.body.append(d);
    const D = K.duraFaixa, s = meu ? 1 : -1, e1 = 170 / D, e2 = 1 - 170 / D;
    d.animate([{ clipPath: 'inset(50% 0 50% 0)', easing: 'cubic-bezier(.2,.8,.3,1)' }, { clipPath: 'inset(0 0 0 0)', offset: e1 }, { clipPath: 'inset(0 0 0 0)', offset: e2, easing: 'ease-in' }, { clipPath: 'inset(50% 0 50% 0)' }], { duration: D, fill: 'both' }).finished.then(() => d.remove(), () => d.remove());
    const im = d.querySelector('.gf-arte'), tx = d.querySelector('.gf-txt');
    if (im) im.animate([{ transform: `translateX(${-s * 22}%)`, opacity: 0, easing: 'cubic-bezier(.15,.8,.3,1)' }, { transform: 'translateX(0)', opacity: 1, offset: Math.min(.4, e1 * 1.5) }, { transform: `translateX(${s * 2}%)`, opacity: 1 }], { duration: D, fill: 'both' });
    tx.animate([{ transform: `translateX(${s * 26}%)`, opacity: 0, easing: 'cubic-bezier(.15,.8,.3,1)' }, { transform: 'translateX(0)', opacity: 1, offset: Math.min(.45, e1 * 1.7) }, { transform: `translateX(${-s * 1.4}%)`, opacity: 1 }], { duration: D, fill: 'both' });
    som.golpeFaixa(K.G.e);
  }
  // golpe comum: só o nome, pequeno, junto da carta que ataca
  function nomeGolpe(K, dur) {
    const d = document.createElement('div'), P = GH.PAL[K.G.e];
    d.className = 'golpe-nome'; d.textContent = K.G.n; d.style.cssText = `--gf:${P.claro};left:${Math.max(120, Math.min(innerWidth - 120, K.alto[0]))}px;top:${Math.max(24, Math.min(innerHeight - 34, K.alto[1] + K.alto[3] * .5 + 16))}px`;
    document.body.append(d);
    d.animate([{ opacity: 0, clipPath: 'inset(0 50% 0 50%)', easing: 'ease-out' }, { opacity: 1, clipPath: 'inset(0 0 0 0)', offset: .14 }, { opacity: 1, clipPath: 'inset(0 0 0 0)', offset: .84 }, { opacity: 0, clipPath: 'inset(0 0 0 0)' }], { duration: dur, fill: 'both' }).finished.then(() => d.remove(), () => d.remove());
  }
  async function ataqueHist(el, alvoEl, a, dx, dy, forca) {
    // ataque direto: o alvo é o campo do jogador e o tranco vai no retrato (mexer na área inteira tirava a Paciência do lugar)
    const direto = !alvoEl.classList.contains('carta'), [x1, y1] = meio(el);
    if (IM) IM.ev[direto ? 'direto' : 'ataque'](J(a.dono), direto ? J(alvoEl.classList.contains('meu-info') ? EU : +alvoEl.dataset.jog) : alvoEl.dataset.dono != null ? J(+alvoEl.dataset.dono) : null);
    let alvoFx = alvoEl, ra = (alvoEl.querySelector('.pos') || alvoEl).getBoundingClientRect(), donoAlvo = alvoEl.dataset.dono != null ? +alvoEl.dataset.dono : S.jogadores.find(P => P.id !== a.dono).id;
    if (direto) {
      const eu = alvoEl.classList.contains('meu-info');
      donoAlvo = eu ? EU : alvoEl.dataset.jog != null ? +alvoEl.dataset.jog : donoAlvo;
      alvoFx = eu ? alvoEl : alvoEl.querySelector('.op-cab') || alvoEl;
      const [x2, y2] = meio((eu ? mesa.querySelector('.meu-grade .l-monstros') : alvoEl.querySelector('.op-campo .l-m')) || alvoEl);
      dx = x2 - x1; dy = y2 - y1;
    }
    const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, X = x1 + dx, Y = y1 + dy;
    /* o golpe anima uma cópia por cima de tudo (na #camada, como o voo da mão): dentro do campo inclinado, a carta
       passava por baixo da placa do adversário. A cópia começa exatamente como a carta aparece na tela. */
    const orig = el, rr = orig.getBoundingClientRect(), ww = orig.offsetWidth || rr.width, hh = orig.offsetHeight || rr.height, sx0 = rr.width / ww, sy0 = rr.height / hh, k0 = Math.max(sx0, sy0);
    el = orig.cloneNode(true);
    el.removeAttribute('data-uid');
    el.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo', 'mira');
    el.classList.add('voo-hist');
    if (orig.dataset.dono !== String(EU)) el.classList.add('voo-op');
    const NIT = 1.6;
    el.style.cssText = `position:fixed;left:${rr.left + rr.width / 2 - ww * NIT / 2}px;top:${rr.top + rr.height / 2 - hh * NIT / 2}px;margin:0;--w:${ww * NIT}px;width:${ww * NIT}px;height:${hh * NIT}px;z-index:300;pointer-events:none;transform:scale(${sx0 / NIT},${sy0 / NIT})`;
    camada.append(el); arteInteira(el);
    orig.style.visibility = 'hidden';
    try {
      // golpe final (o que zera a Paciência): mais devagar, como se pegasse impulso, e o impacto segura mais
      const alvoJ = J(donoAlvo), alvoC = !direto && alvoEl.dataset && alvoEl.dataset.uid && S.todas.get(alvoEl.dataset.uid);
      // v166: quem perde Paciência e quanto já vem pronto do motor (atravessar a defesa, ataque direto pela metade, turno sem dano)
      const danoPrev = S.golpe ? (S.golpe.quem === donoAlvo ? S.golpe.n : 0) : direto ? atk(a) : (alvoC && alvoC.tipo === 'parente' && !alvoC.defesa ? Math.max(0, atk(a) - atk(alvoC)) : 0);
      const letal = !!alvoJ && danoPrev > 0 && danoPrev >= alvoJ.paciencia, pesado = letal || (direto && atk(a) >= 2000);
      // v165: o golpe já conta o que vai acontecer (a defesa segura, o mais forte revida, ou os dois caem)
      const fAlvo = alvoC && alvoC.tipo === 'parente' ? (alvoC.defesa ? def(alvoC) : atk(alvoC)) : null, res = S.golpe && S.golpe.escudo ? 'segura' : fAlvo == null ? '' : alvoC.defesa ? (atk(a) <= fAlvo ? 'segura' : '') : atk(a) === fAlvo ? 'empate' : atk(a) < fAlvo ? 'revida' : '', segura = res === 'segura';
      if (letal) ataqueHist.letal = true;
      const G = GH.golpeDe(a), nivel = letal ? 2 : atk(a) >= 2400 || G.chefe ? 1 : 0;
      if (!faixasVistas.has(S)) faixasVistas.set(S, new Set());
      const vistas = faixasVistas.get(S), faixaOn = cfg.faixaGolpes !== false && !!G.n && (letal || (G.chefe && !vistas.has(a.uid)));
      if (faixaOn) vistas.add(a.uid);
      // como no Master Duel (DIRECT ATTACK enquanto a carta sobe): entra junto, sem atrasar o golpe; com a faixa, vai escrito nela
      if (direto && !faixaOn) letreiro('ATAQUE DIRETO', 'junta rapido', '#ffffff', true).catch(() => {});
      // as três poses da carta: em casa, erguida (inclinada para trás, tomando impulso) e no alvo (de ponta)
      const incl = uy < 0 ? 1 : -1, sobe = (1.3 + forca * .06 + (letal ? .3 : 0)) * k0, alto = [-ux * 10, -uy * 10 - (letal ? 60 : 26)];
      const POSE = { casa: [0, 0, 0, sx0, sy0], alto: [alto[0], alto[1], -13 * incl, sobe, sobe], alvo: [dx * .92, dy * .92, 19 * incl, 1.08 * k0, 1.08 * k0] };
      const SOMBRA = { casa: 'drop-shadow(0 2px 3px rgba(0,0,0,.4))', alto: 'drop-shadow(0 34px 22px rgba(0,0,0,.5))', alvo: 'drop-shadow(0 6px 6px rgba(0,0,0,.5))' };
      const quadro = q => { const p = POSE[q.t], r = { transform: `translate(${p[0] + (q.x || 0)}px,${p[1] + (q.y || 0)}px) perspective(${Math.round(ww * 9)}px) rotateX(${p[2]}deg) scale(${p[3] / NIT},${p[4] / NIT})`, filter: SOMBRA[q.t] }; if (q.offset != null) r.offset = q.offset; return r; };
      const move = (kf, op) => acabou(el.animate(kf.map(quadro), op));
      const w = rr.width, aw = direto ? w * 1.35 : Math.max(30, Math.min(ra.width, ra.height)), ah = direto ? aw * 1.3 : ra.height;
      const cor = GH.PAL[G.e].claro, E2 = res ? GH.golpeDe(alvoC).e : '';
      let bateu = false;
      const bate = (mult = 1) => {
        if (segura) { if (!bateu) som.mg('barra'); GH.ergue(K); } else som.golpeBate(G.e, nivel > 0);
        if (segura && !bateu) avisoHist(alvoEl, S.golpe && S.golpe.escudo ? 'O escudo segurou!' : atk(a) === fAlvo ? 'Empate!' : 'Segurou!', GH.PAL[E2].claro);
        if (res === 'empate' && !bateu) avisoHist([x1 + dx / 2, y1 + dy / 2], 'Empate!', '#ffe2a0');
        bateu = true;
        if (atk(a) >= 2500 && !segura) impulsoHist(X, Y, aw, atk(a) >= 4000, cor);
        if (direto) { const rc = alvoFx.getBoundingClientRect(); cupulaHist(rc.left + rc.width / 2, rc.top + rc.height / 2, Math.min(170, Math.max(rc.height * 1.6, 110)), GH.PAL[G.e].forte, letal); golpeDiretoHist(alvoEl, alvoFx, ux, uy, forca); if (pesado) rachaTela(rc.left + rc.width / 2, rc.top + rc.height / 2, letal); }
        else alvoEl.animate([{ transform: 'none' }, { transform: `translate(${ux * (segura ? 7 : 22) * mult}px,${uy * (segura ? 7 : 22) * mult}px) rotate(${ux * (segura ? 1 : 6)}deg)`, offset: .3 }, { transform: 'none' }], { duration: 487, easing: 'cubic-bezier(.2,.8,.3,1)' });
        // tremor do tamanho da diferença de força (o atacante contra o alvo ou contra o ataque direto)
        const dif = Math.abs(atk(a) - (alvoC && alvoC.tipo === 'parente' ? (alvoC.defesa ? def(alvoC) : atk(alvoC)) : 0));
        const am = (direto ? Math.min(22, 12 + dif / 400) : Math.min(14, 4 + dif / 300)) * (letal ? 1.6 : pesado ? 1.3 : segura ? .7 : 1) * mult;
        mesa.animate([{ translate: '0 0' }, { translate: `${-ux * am}px ${-uy * am}px`, offset: .1 }, { translate: `${ux * am * .8}px ${uy * am * .7}px`, offset: .25 }, { translate: `${-ux * am * .5}px ${-uy * am * .5 + am * .25}px`, offset: .45 },
          { translate: `${ux * am * .28}px ${uy * am * .28}px`, offset: .65 }, { translate: `${-ux * am * .1}px ${-uy * am * .1}px`, offset: .83 }, { translate: '0 0' }], { duration: letal ? 900 : pesado ? 620 : 380, easing: 'ease-out' });
        numeroImpacto(a, alvoC, direto ? alvoFx : alvoEl, direto, direto ? donoAlvo : null, direto ? [X, Y] : null, res === 'revida' ? 330 : 0);
      };
      // o martelo racha o chão da casa do alvo (a mesma rachadura do pouso pesado)
      const racha = () => { const casa = !direto && !segura && alvoEl.closest('.slot'); if (!casa) return; const rc = document.createElement('i'); rc.className = 'racha-pouso'; rc.style.backgroundImage = `url(ui/racha-3-${Math.floor(Math.random() * 3)}.webp)`; casa.append(rc); rc.animate([{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, transform: 'scale(1)', offset: .05 }, { opacity: 1, transform: 'scale(1)', offset: .7 }, { opacity: 0, transform: 'scale(1)' }], { duration: 2600, easing: 'ease-out', fill: 'forwards' }).finished.then(() => rc.remove(), () => rc.remove()); };
      const K = { a, el, G, nivel, direto, letal, meu: a.dono === EU, x: x1, y: y1, w, h: rr.height, ax: X, ay: Y, aw, ah, ux, uy, d, alto: [x1 + alto[0], y1 + alto[1], ww * sobe, hh * sobe], alvoUid: alvoC ? alvoC.uid : null, faixa: faixaOn, move, bate, racha, res, E2,
        som: (n, forte) => n === 'carga1' ? som.golpeCarga(G.e, forte) : som.golpeSolta(n) };
      await GH.golpear(K);
      // no golpe final a carta fica um tempo no impacto; nos outros ela já volta enquanto o estouro se desfaz
      if (letal) await new Promise(r => setTimeout(r, 700));
      if (res === 'revida' || res === 'empate') GH.marcarFim(a.uid, GH.jeitoEl(E2), E2, K.meu ? -1 : 1);
      if (res === 'revida') { K.som('voo'); alvoEl.animate([{ transform: 'none' }, { transform: `translate(${-ux * 20}px,${-uy * 20}px) scale(1.07)`, offset: .35 }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' }); }
      await Promise.all([acabou(el.animate(segura ? [quadro({ t: 'casa', x: -ux * w * .5, y: -uy * w * .5, offset: .45 }), quadro({ t: 'casa' })] : [quadro({ t: 'casa' })], { duration: segura ? 440 : 330, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'forwards' })),
        res === 'revida' ? GH.revide(K) : null]);
      if (res === 'empate') GH.explosao(x1, y1, w, E2, 0, { k: .85 });
    } finally { el.remove(); orig.style.visibility = ''; }
  }
  /* v130: o dano aparece grande e dourado no ponto do golpe, em cima de quem leva (no Master Duel o "200" nasce no
     impacto, fica ~0,8 s e só depois vai para a Paciência). Em defesa sem dano, nada aparece. */
  function impulsoHist(x, y, w, feixe, cor = '#ffc26b') {
    partCanvas();
    const t0 = performance.now(), D = feixe ? 1300 : 1000, QUENTE = cor;
    PART.itens.push({ passo(cx, dt, agora) {
      const t = agora - t0; if (t > D) return false;
      if (feixe && t < 520) {
        // feixe: uma coluna larga que desce do alto até o alvo e se dissolve (sem linhas finas)
        const desce = Math.min(1, t / 180), sai = t < 260 ? 1 : 1 - (t - 260) / 260, topo = -20, fundo = topo + (y - topo) * (1 - Math.pow(1 - desce, 3));
        const g = cx.createLinearGradient(0, topo, 0, fundo);
        g.addColorStop(0, rgba(QUENTE, 0)); g.addColorStop(.7, rgba(QUENTE, .3 * sai)); g.addColorStop(1, `rgba(255,244,215,${.6 * sai})`);
        const lw = w * (1.1 - desce * .3);
        cx.fillStyle = g; cx.fillRect(x - lw / 2, topo, lw, fundo - topo);
      }
      // ondas no chão: duas elipses deitadas (a mesa é inclinada), que abrem e somem devagar
      [0, 170].forEach(atraso => {
        const u = (t - atraso - (feixe ? 140 : 0)) / (D - 300); if (u <= 0 || u >= 1) return;
        const e = 1 - Math.pow(1 - u, 3), R = w * (.7 + e * (feixe ? 3.4 : 2.4)), a = (1 - u) * .55;
        cx.lineWidth = Math.max(1.5, w * .09 * (1 - u)); cx.strokeStyle = rgba(QUENTE, a);
        cx.beginPath(); cx.ellipse(x, y, R, R * .38, 0, 0, Math.PI * 2); cx.stroke();
      });
    } });
    partRodar();
  }
  // ataque direto: uma cúpula de luz em volta de quem apanhou (no MD, uma bolha clara que estoura em volta do número)
  function cupulaHist(x, y, w, cor, letal) {
    partCanvas();
    const t0 = performance.now(), D = letal ? 1100 : 800, R = w * (letal ? 1.5 : 1.15);
    PART.itens.push({ passo(cx, dt, agora) {
      const t = agora - t0; if (t > D) return false;
      const u = t / D, e = 1 - Math.pow(1 - Math.min(1, t / 260), 3), a = u < .4 ? 1 : 1 - (u - .4) / .6, r = R * (.4 + .6 * e);
      cx.save(); cx.globalCompositeOperation = 'lighter';
      const g = cx.createRadialGradient(x, y, r * .2, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${.12 * a})`); g.addColorStop(.75, `rgba(255,225,235,${.28 * a})`); g.addColorStop(.95, rgba(cor, .55 * a)); g.addColorStop(1, rgba(cor, 0));
      cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill();
      cx.restore();
    } });
    partRodar();
  }
  let ultimoImpacto = -1e9;
  function numeroImpacto(a, alvoC, ondeEl, direto, alvoDono, ponto, atraso = 0) {
    const A = atk(a);
    let n = 0, onde = ondeEl, quem = direto ? alvoDono : null;
    if (S.golpe) { n = S.golpe.n; quem = S.golpe.quem; if (!direto && quem === a.dono) onde = elDe(a) || ondeEl; }
    else if (direto) n = A;
    else if (alvoC && alvoC.tipo === 'parente') {
      const D = alvoC.defesa ? def(alvoC) : atk(alvoC);
      if (!alvoC.defesa && A > D) { n = A - D; quem = alvoC.dono; }
      else if (A < D) { n = D - A; onde = elDe(a) || ondeEl; quem = a.dono; }
    }
    if (!n || !onde) return;
    ultimoImpacto = performance.now();
    const [x, y] = ponto || meio(onde), d = document.createElement('div');
    d.className = 'num-impacto'; d.textContent = n; d.style.left = x + 'px'; d.style.top = y + 'px';
    document.body.append(d); // v160: fora da #camada, para o número aparecer por cima do estouro
    /* v130, como no vídeo do Master Duel (35,4 a 37,4 s): o número nasce grande em cima de quem levou o golpe,
       segura, voa em ~150 ms até o painel de Paciência de quem perdeu e fica ali, menor, enquanto a vida desce */
    const pac = quem != null && mesa.querySelector(`[data-pac="${quem}"]`), rp = pac && pac.getBoundingClientRect();
    // v161: o painel é medido no meio do tremor da mesa; o número não pode parar fora da tela
    const fim = rp && rp.width ? [Math.min(rp.right + 34, innerWidth - 70) - x, Math.max(38, Math.min(innerHeight - 44, rp.top + rp.height / 2)) - y] : [0, -60];
    sumir(d, d.animate([
      { transform: 'translate(-50%,-50%) scale(1.9)', opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .08 },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .25, easing: 'cubic-bezier(.45,0,.3,1)' },
      { transform: `translate(calc(-50% + ${fim[0]}px),calc(-50% + ${fim[1]}px)) scale(.55)`, opacity: 1, offset: .38 },
      { transform: `translate(calc(-50% + ${fim[0]}px),calc(-50% + ${fim[1]}px)) scale(.55)`, opacity: 1, offset: .84, easing: 'ease-in' },
      { transform: `translate(calc(-50% + ${fim[0]}px),calc(-50% + ${fim[1] - 10}px)) scale(.5)`, opacity: 0 }], { duration: 1350, delay: (170 + atraso) * Math.sqrt(R() / 1.3), fill: 'both' }));
  }
  // v165: o resultado da batalha em letras que dão para ler, embaixo da carta (ou num ponto da mesa)
  function avisoHist(onde, texto, cor = '#ffd98a') {
    let x, y;
    if (Array.isArray(onde)) [x, y] = onde; else { const r = onde.getBoundingClientRect(); x = r.left + r.width / 2; y = r.bottom + 6; }
    const d = document.createElement('div'); d.className = 'golpe-nome aviso'; d.textContent = texto;
    d.style.cssText = `--gf:${cor};left:${Math.max(110, Math.min(innerWidth - 110, x))}px;top:${Math.max(30, Math.min(innerHeight - 40, y))}px`;
    document.body.append(d);
    d.animate([{ opacity: 0, clipPath: 'inset(0 50% 0 50%)', scale: '1.25', easing: 'cubic-bezier(.2,.8,.3,1)' }, { opacity: 1, clipPath: 'inset(0 -4% 0 -4%)', scale: '1', offset: .14 }, { opacity: 1, clipPath: 'inset(0 -4% 0 -4%)', scale: '1', offset: .8, easing: 'ease-in' }, { opacity: 0, clipPath: 'inset(0 -4% 0 -4%)', scale: '1' }],
      { duration: 1250 * Math.sqrt(R() / 1.3), fill: 'both' }).finished.then(() => d.remove(), () => d.remove());
  }
  // ataque direto: onda de choque no meio do campo do jogador, o retrato dele leva o tranco (sem sair do lugar)
  // e a metade da mesa dele fica vermelha por um instante
  /* v137: ataque direto forte: o vidro da tela trinca onde o golpe caiu (linhas escuras e finas saindo do ponto),
     fica um instante e some devagar. Sem piscar e sem luz. */
  function rachaTela(x, y, forte) {
    const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg');
    sv.setAttribute('class', 'racha-tela'); sv.setAttribute('width', innerWidth); sv.setAttribute('height', innerHeight);
    const n = forte ? 11 : 7, R = Math.min(innerWidth, innerHeight) * (forte ? .34 : .22);
    let d = '';
    for (let i = 0; i < n; i++) {
      let a = i / n * Math.PI * 2 + Math.random() * .4, px = x, py = y; d += `M${x} ${y}`;
      const passos = 5 + Math.floor(Math.random() * 3);
      for (let k = 0; k < passos; k++) { a += (Math.random() - .5) * .5; const l = R / passos * (.6 + Math.random() * .8); px += Math.cos(a) * l; py += Math.sin(a) * l; d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; }
    }
    for (let k = 1; k <= 2; k++) { const r = R * .18 * k; let first = true; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, rr = r * (.8 + Math.random() * .4); d += `${first ? 'M' : 'L'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; first = false; } }
    sv.innerHTML = `<path d="${d}" fill="none" stroke="rgba(0,0,0,.7)" stroke-width="3" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-linejoin="round" transform="translate(1 1)"/>`;
    document.body.append(sv);
    sv.animate([{ opacity: 0, clipPath: `circle(0px at ${x}px ${y}px)` }, { opacity: 1, clipPath: `circle(${R * 1.3}px at ${x}px ${y}px)`, offset: .12 }, { opacity: 1, offset: .6 }, { opacity: 0 }],
      { duration: forte ? 2200 : 1500, easing: 'ease-out', fill: 'forwards' }).finished.then(() => sv.remove(), () => sv.remove());
  }
  function golpeDiretoHist(area, cab, ux, uy, forca) {
    if (cab) {
      cab.animate([{ translate: '0 0', scale: '1' }, { translate: `${ux * 14}px ${uy * 14}px`, scale: '1.08', offset: .2 }, { translate: `${-ux * 8}px ${-uy * 6}px`, offset: .45 }, { translate: `${ux * 4}px ${uy * 3}px`, offset: .7 }, { translate: '0 0', scale: '1' }], { duration: 539, easing: 'ease-out', composite: 'add' });
      const rc = cab.getBoundingClientRect();
      fx('golpe-retrato', [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 0 }], { duration: 609 }, `left:${rc.left}px;top:${rc.top}px;width:${rc.width}px;height:${rc.height}px`);
    }
    const meu = area.classList.contains('meu-info') || !!area.closest('.meu');
    const v = document.createElement('div');
    v.className = 'vinheta-dano ' + (meu ? 'em-baixo' : 'em-cima');
    document.body.append(v);
    v.animate([{ opacity: 0 }, { opacity: .9 - (2 - forca) * .1, offset: .12 }, { opacity: 0 }], { duration: 957, easing: 'ease-out' }).finished.then(() => v.remove(), () => v.remove());
  }
  // carta destruída: racha com linhas de luz laranja, se parte em cacos que somem e uma luz voa em arco até o Cemitério
  // (v160: se foi um golpe, ela some do jeito dele: cortada, queimada, arranhada, em pétalas... golpes-historia.js)
  function estilhacarHist(el, c) {
    const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    if (!r.width || !w) return;
    if (IM && c && GH.golpeDe(c).chefe && !S.fim) IM.ev.perdeChefe(J(c.dono));
    const jeito = GH && (GH.jeitoDe(c) || { jeito: 'queima', E: 'fogo', lado: 1 }), placa = el.parentElement && el.parentElement.querySelector('.forca-md');
    if (placa) placa.style.visibility = 'hidden';
    if (jeito && GH.desfazer(el, c, jeito)) { almaHist(r, c, jeito.jeito === 'nada' ? 0 : 480); return jeito.jeito; }
    const cx = .4 + Math.random() * .2, cy = .4 + Math.random() * .2;
    // rachaduras
    const borda = [[0, 0], [.35, 0], [.7, 0], [1, 0], [1, .35], [1, .7], [1, 1], [.65, 1], [.3, 1], [0, 1], [0, .65], [0, .3]].map(([a, b]) => [Math.min(1, Math.max(0, a + (Math.random() - .5) * .12)), Math.min(1, Math.max(0, b + (Math.random() - .5) * .12))]);
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('class', 'fx racha-hist'); sv.setAttribute('viewBox', '0 0 100 140'); sv.setAttribute('preserveAspectRatio', 'none');
    sv.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    sv.innerHTML = borda.filter((_, i) => i % 2 === 0).map(([a, b]) => { const mx = (cx + a) / 2 * 100 + (Math.random() - .5) * 10, my = (cy + b) / 2 * 140 + (Math.random() - .5) * 12; return `<path d="M${cx * 100} ${cy * 140} L${mx.toFixed(1)} ${my.toFixed(1)} L${a * 100} ${b * 140}" pathLength="1"/>`; }).join('');
    camada.append(sv);
    sv.animate([{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 452 }).finished.then(() => sv.remove(), () => sv.remove());
    // cacos (triângulos do centro até a borda)
    setTimeout(() => {
      el.style.visibility = 'hidden';
      for (let i = 0; i < borda.length; i++) {
        const p = borda[i], q = borda[(i + 1) % borda.length];
        const g = el.cloneNode(true);
        g.removeAttribute('data-uid'); g.classList.remove('hov', 'sel', 'ativavel', 'aro-azul', 'aro-azul-fraco', 'pode', 'alvo', 'mirado');
        g.style.cssText = `position:fixed;left:0;top:0;margin:0;--w:${w}px;width:${w}px;height:${h}px;z-index:250;pointer-events:none;transform-origin:0 0;visibility:visible;clip-path:polygon(${cx * 100}% ${cy * 100}%,${p[0] * 100}% ${p[1] * 100}%,${q[0] * 100}% ${q[1] * 100}%)`;
        mesa.append(g);
        const mx = ((p[0] + q[0]) / 2 - cx), my = ((p[1] + q[1]) / 2 - cy), dist = 40 + Math.random() * 40, rot = (Math.random() - .5) * 70;
        const sx = r.width / w, sy = r.height / h;
        g.animate([{ transform: `translate(${r.left}px,${r.top}px) scale(${sx},${sy})`, opacity: 1, filter: 'brightness(1.3)' },
          { transform: `translate(${r.left + mx * dist * 2}px,${r.top + my * dist * 2 + 40}px) scale(${sx},${sy}) rotate(${rot}deg)`, opacity: 0, filter: 'brightness(.8)' }],
        { duration: 418 + Math.random() * 160, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' }).finished.then(() => g.remove(), () => g.remove());
      }
    }, 230);
    almaHist(r, c, 420);
  }
  // a alma: uma luz que sobe e cai em arco até o Cemitério do dono
  function almaHist(r, c, atraso) {
    if (c && c.ficha) return; // v166: ficha não vai para o Cemitério, ela some
    setTimeout(() => {
      const gy = mesa.querySelector(`[data-acao="cemiterio"][data-jog="${c ? c.dono : -1}"]`);
      const [x0, y0] = [r.left + r.width / 2, r.top + r.height / 2], [x1, y1] = gy ? meio(gy) : [x0, y0 + 60];
      const kf = [];
      for (let i = 0; i <= 10; i++) { const t = i / 10, u = 1 - t, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 80; kf.push({ transform: `translate(${u * u * x0 + 2 * u * t * mx + t * t * x1}px,${u * u * y0 + 2 * u * t * my + t * t * y1}px) translate(-50%,-50%) scale(${1 - t * .5})`, opacity: t > .9 ? 0 : 1 }); }
      fx('alma-hist', kf, { duration: 539, easing: 'cubic-bezier(.4,0,.6,1)' });
    }, atraso);
  }
  // número do dano: vermelho com contorno escuro, no meio do lado de quem levou; salta, sobe 40 px e some em 1 s
  function numeroHist(el, txt) {
    const lado = el.classList.contains('meu-info') ? mesa.querySelector('.meu-grade') : (el.closest('.op') || mesa).querySelector('.op-campo');
    const [x, y] = meio(lado || el);
    const d = document.createElement('div');
    d.className = 'num-hist'; d.textContent = txt;
    d.style.left = x + 'px'; d.style.top = y + 'px';
    camada.append(d);
    const T = 'translate(-50%,-50%)';
    sumir(d, d.animate([
      { transform: `${T} scale(.5)`, opacity: 0 },
      { transform: `${T} translateY(-6px) scale(1.18)`, opacity: 1, offset: .14 },
      { transform: `${T} scale(.96)`, offset: .24 },
      { transform: `${T} translateY(-4px) scale(1.03)`, offset: .32 },
      { transform: `${T} translateY(-28px) scale(1)`, opacity: 1, offset: .8 },
      { transform: `${T} translateY(-40px) scale(1)`, opacity: 0 }], { duration: 1479, easing: 'ease-out', fill: 'forwards' }));
  }
  // Paciência: o visor pisca vermelho, treme e os dígitos rolam até o valor novo em 500 ms; no zero, a tela escurece com um impacto
  // v161: a contagem procura o painel a cada quadro (a mesa se redesenha no meio e o número pulava direto para o fim)
  function contarHist(P, de) {
    const id = P.id, vez = {};
    if (contando.has(id) && pacVis.has(id)) de = pacVis.get(id);
    const para = Math.max(0, P.paciencia), t0 = performance.now(), ms = 800, desce = para < de, painel = () => mesa.querySelector(`[data-pac="${id}"]`), cl = desce ? 'pv-cai' : 'pv-sobe';
    if (para === de) { pacVis.delete(id); contando.delete(id); return; }
    if (IM) IM.ev.paciencia(P, de);
    contando.set(id, vez); pacVis.set(id, de);
    const caixa = painel();
    if (desce && caixa) caixa.animate([{ translate: '0 0' }, { translate: '-4px 0' }, { translate: '4px 0' }, { translate: '-2px 0' }, { translate: '0 0' }], { duration: 300 });
    if (desce) som.contagem && som.contagem();
    const passo = t => {
      if (contando.get(id) !== vez) return;
      const k = Math.max(0, Math.min(1, (t - t0) / ms)), v = Math.round(de + (para - de) * k), p = painel(), n = p && p.querySelector('span'), barra = p && p.querySelector('.trilho i');
      pacVis.set(id, v);
      if (n) { n.textContent = Math.max(0, v); n.classList.remove('pv-cai', 'pv-sobe'); n.classList.add('contando', cl); }
      if (barra) { barra.getAnimations().forEach(x => x.cancel()); barra.style.transition = 'none'; barra.style.width = pctPac(v) + '%'; }
      if (k < 1) return void requestAnimationFrame(passo);
      contando.delete(id); pacVis.delete(id);
      if (n) { n.classList.remove('contando'); setTimeout(() => n.classList.remove(cl), 700); }
      if (para <= 0) { fx('fim-hist', [{ opacity: 0 }, { opacity: .85, offset: .15 }, { opacity: .5 }], { duration: 1200 }); mesa.animate([{ translate: '0 0' }, { translate: '10px -6px' }, { translate: '-10px 6px' }, { translate: '6px 0' }, { translate: '0 0' }], { duration: 380 }); som.choque && som.choque(true); }
    };
    requestAnimationFrame(passo);
  }

  /* v116: reações dos personagens (computador). Um rosto entra pelo lado de quem reage, com um balão:
     dor ao levar um golpe forte, vitória de quem bateu, susto quando o adversário invoca algo forte. */
  const FALAS = {
    dor: ['Ai! Essa doeu!', 'Aiii, minha paciência!', 'Assim não, gente!', 'Ui! Pegou em cheio!'],
    vitoria: ['Toma essa!', 'Hahaha! Gostou?', 'É assim que se joga!', 'Mais uma pra conta!'],
    susto: ['Eita!', 'O quê?! Isso aí não!', 'Ih... ferrou.', 'Calma, calma...'],
  };
  FALAS.ataque = ['Vai! Pode ir!', 'Ataca agora!', 'Segura essa!', 'Lá vai!'];
  FALAS.confiante = ['Pode vir.', 'Hoje é meu.', 'Vamos ver quem manda.', 'Prepara o lenço.'];
  let reacaoAte = 0, reacaoUlt = '';
  /* v126, Modo História: o Carlos e a Virna de corpo inteiro (jogo/reacoes/corpo-<quem>-<bem|mal>-<jeito>.webp,
     lista em reacoes/corpos.js), grandes, entrando pelo lado de quem reage, cada jeito com o seu movimento. */
  function reacaoCorpo(P, jeito, quem, fica) {
    const lado = P.lado === 'mal' ? 'mal' : 'bem';
    const mundo = (S.historia && S.historia.mundo) || 'fantasia', arte = `corpo-${mundo === 'fantasia' ? '' : mundo + '-'}${quem}-${lado}-${jeito}`; // cada história tem as suas roupas
    if (!window.CORPOS || !CORPOS.includes(arte)) return false;
    document.querySelectorAll('.reacao-pc,.reacao-corpo').forEach(e => e.remove());
    const meu = P.id === EU, lista = FALAS[jeito], fala = IM && IM.fraseGrande(P, jeito) || lista[Math.floor(Math.random() * lista.length)];
    const d = document.createElement('div');
    d.className = `reacao-corpo ${meu ? 'meu' : 'deles'} r-${jeito}`;
    d.innerHTML = `<img class="rc-corpo" src="reacoes/${arte}.webp?v=${window.CORPOS_V || 1}" alt=""><div class="rc-fala"><b>${esc(P.nome.split(/[ ,]/)[0])}</b>${esc(fala)}</div>`;
    document.body.append(d); if (IM && IM.justa) IM.justa(d.querySelector('.rc-fala'));
    const fora = meu ? '-115%' : '115%', s = meu ? 1 : -1; // s: para o meio da tela
    const img = d.querySelector('.rc-corpo'), bal = d.querySelector('.rc-fala');
    // a curva vai em cada trecho: nas opções ela vale para a animação inteira, e a pose começava a sair antes da metade do tempo
    const curva = 'cubic-bezier(.2,.8,.3,1)', entra = jeito === 'vitoria' ? [{ transform: 'translateY(110%)', opacity: 0, easing: curva }, { transform: 'translateY(-3%)', opacity: 1, offset: .1, easing: 'ease-out' }, { transform: 'none', opacity: 1, offset: .15 }]
      : [{ transform: `translateX(${fora})`, opacity: 0, easing: curva }, { transform: `translateX(${s * 2}%)`, opacity: 1, offset: jeito === 'dor' ? .07 : .1, easing: 'ease-out' }, { transform: 'none', opacity: 1, offset: .15 }];
    d.animate([...entra, { transform: 'none', opacity: 1, offset: 1 - 280 / fica, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: `translateX(${fora})`, opacity: 0 }], { duration: fica }).finished.then(() => d.remove(), () => d.remove());
    const t0 = fica * .1;
    if (jeito === 'dor') img.animate([{ transform: 'none' }, { transform: `translateX(${-s * 7}%) rotate(${-s * 7}deg)`, offset: .25 }, { transform: `translateX(${-s * 4}%) rotate(${-s * 3}deg)`, offset: .45 }, { transform: `translateX(${-s * 6}%) rotate(${-s * 5}deg)`, offset: .6 }, { transform: 'none' }], { duration: 700, delay: t0, easing: 'ease-out' });
    if (jeito === 'vitoria') img.animate([{ transform: 'none' }, { transform: 'translateY(-7%)', offset: .3 }, { transform: 'none', offset: .55 }, { transform: 'translateY(-4%)', offset: .75 }, { transform: 'none' }], { duration: 900, delay: t0 + 120, easing: 'ease-in-out' });
    if (jeito === 'susto') img.animate([{ transform: 'none' }, { transform: `translate(${-s * 9}%, -5%) scale(.96)`, offset: .3 }, { transform: `translateX(${-s * 6}%)`, offset: .6 }, { transform: `translateX(${-s * 7}%) rotate(${s}deg)`, offset: .75 }, { transform: 'none' }], { duration: 800, delay: t0, easing: 'ease-out' });
    if (jeito === 'ataque') img.animate([{ transform: 'none' }, { transform: `translateX(${-s * 4}%)`, offset: .3 }, { transform: `translateX(${s * 10}%) scale(1.04)`, offset: .55 }, { transform: 'none' }], { duration: 750, delay: t0, easing: 'cubic-bezier(.3,0,.2,1)' });
    bal.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.05)', offset: .6 }, { opacity: 1, transform: 'none' }], { duration: 320, delay: t0 + 150, fill: 'backwards', easing: 'ease-out' });
    return true;
  }
  function reacao(P, jeito) {
    if (!pc() || !P) return;
    const quem = (P.nome || '').split(/[ ,]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (hist()) {
      const agora = performance.now();
      if (!quatro() && agora < reacaoAte && reacaoUlt !== 'dor' && jeito !== 'dor') return;
      if (S.historia && reacaoCorpo(P, jeito, quem, 3100)) { reacaoAte = agora + 3200; reacaoUlt = jeito; return; }
    }
    if (!window.REACOES || !FALAS[jeito] || jeito === 'ataque' || jeito === 'confiante') return;
    let arte = `${quem}-${jeito}`;
    if (!REACOES.includes(arte)) arte = jeito === 'susto' && REACOES.includes(`${quem}-dor`) ? `${quem}-dor` : '';
    // v164: na história, o rosto do quadro é o do papel de cada um naquele mundo (a capitã, e não a rainha da fantasia)
    // v168: na mesa de 3 ou 4, a roupa é a de todo dia (casa-<quem>-<jeito>); no mundo da fantasia fica a fantasia
    if (quatro() && cfg.mundo !== 'fantasia' && REACOES.includes(`casa-${quem}-${jeito}`)) arte = `casa-${quem}-${jeito}`;
    const src = hist() && S.historia && IM && IM.arteRosto(P, jeito) || (arte ? `reacoes/${arte}.jpg?v=${window.CAMPOS_V || 1}` : '');
    if (!src) return;
    const agora = performance.now();
    // v169: na mesa de 3 ou 4 cada pessoa tem o seu quadro, num canto só dela: o de um não corta o do outro, e ninguém recomeça no meio
    if (quatro()) { if (document.querySelector(`.reacao-pc[data-de="${P.id}"]`) || document.querySelectorAll('.reacao-pc').length > 1) return; }
    else if (agora < reacaoAte && reacaoUlt !== 'dor' && jeito !== 'dor') return; // uma de cada vez; a dor fura a fila
    const fica = hist() ? 3100 : 2500; // Modo História: o rosto e a fala ficam mais tempo, para dar para ver
    reacaoAte = agora + fica + 100; reacaoUlt = jeito;
    if (!quatro()) document.querySelectorAll('.reacao-pc').forEach(e => e.remove());
    const meu = P.id === EU, lista = FALAS[jeito], fala = IM && IM.fraseGrande(P, jeito) || lista[Math.floor(Math.random() * lista.length)];
    const d = document.createElement('div');
    d.className = `reacao-pc ${meu ? 'meu' : 'deles'} r-${jeito}${quatro() ? ' m4' : ''}`;
    d.dataset.de = P.id;
    d.innerHTML = `<div class="rp-rosto"><img src="${src}" alt=""></div><div class="rp-fala"><b>${esc(P.nome.split(/[ ,]/)[0])}</b>${esc(fala)}</div>`;
    document.body.append(d);
    let de = meu ? '-120%' : '120%';
    // v167: na mesa de 3 ou 4 o quadro sai de baixo do campo de quem reagiu (à direita ele parecia sempre da mesma pessoa)
    const c4 = !meu && quatro() && campoDe(P.id);
    if (c4) { const b = c4.getBoundingClientRect(); d.style.right = 'auto'; d.style.bottom = 'auto'; d.style.left = Math.max(12, Math.min(innerWidth - d.offsetWidth - 12, (b.left + b.right) / 2 - d.offsetWidth / 2)) + 'px'; d.style.top = b.bottom + 14 + 'px'; de = '0'; }
    d.animate(hist() ? [{ transform: `translateX(${de}) scale(.9)`, opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: 'none', opacity: 1, offset: .12 }, { transform: 'none', opacity: 1, offset: 1 - 280 / fica, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: `translateX(${de})`, opacity: 0 }]
      : [{ transform: `translateX(${de}) scale(.9)`, opacity: 0 }, { transform: 'translateX(0) scale(1.04)', opacity: 1, offset: .12 }, { transform: 'none', opacity: 1, offset: .2 }, { transform: 'none', opacity: 1, offset: .85 }, { transform: `translateX(${de})`, opacity: 0 }], { duration: fica, easing: hist() ? 'linear' : 'cubic-bezier(.2,.8,.3,1)' }).finished.then(() => d.remove(), () => d.remove());
    if (jeito === 'dor') d.querySelector('.rp-rosto').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px) rotate(-3deg)' }, { transform: 'translateX(5px) rotate(2deg)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 420, delay: 260 });
  }

  async function entradaEpica(c) {
    const el = elDe(c);
    if (!el) return;
    if (hist()) { const o = rival(J(c.dono)); if (o && !o.fora) reacao(o, 'susto'); return; }
    impacto(el, true);
    flutuar(el, c.especial ? '★ Carta especial!' : 'Chegou com tudo!', 'cura');
    if (S && S.jogadores) { const o = S.jogadores.find(P => P.id !== c.dono && !P.fora); if (o) reacao(o, 'susto'); }
    await acabou(el.animate([{ transform: 'scale(1.6)', filter: 'brightness(2.4)' }, { transform: 'scale(1)', filter: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,.9,.3,1)' }));
  }

  async function estrondo(el, forca, valor) {
    // v130: no Modo História só o tranco (o número é o do impacto, que voa até o painel)
    if (hist()) { for (let k = 0; k < forca; k++) { await espera(80); impacto(el, true); } return; }
    const d = document.createElement('div');
    d.className = 'estrondo f' + forca;
    d.innerHTML = `<b>${valor}</b>`;
    camada.append(d);
    for (let k = 0; k < forca + 1; k++) { await espera(110); impacto(el, true); }
    mesa.animate([{ transform: 'none' }, { transform: 'translate(-12px,8px) rotate(-.6deg)' }, { transform: 'translate(10px,-9px) rotate(.6deg)' }, { transform: 'translate(-7px,5px)' }, { transform: 'translate(4px,-3px)' }, { transform: 'none' }], { duration: 520 + forca * 180 });
    if (navigator.vibrate) navigator.vibrate(forca === 2 ? [80, 40, 120] : [70]);
    await acabou(d.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: 900 + forca * 300 }));
    d.remove();
  }

  function impacto(el, forte = true) {
    if (!el) return;
    const [x, y] = meio(el), t = (dx, dy) => `translate(${x + dx}px,${y + dy}px)`;
    // Modo História: sem riscos de luz nem faíscas espalhadas; só uma onda azulada que se abre (e um tremor nos fortes)
    if (hist()) {
      const w = el.getBoundingClientRect().width || 80, T = k => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${k})`;
      fx('onda-hist', [{ transform: T(.5), opacity: .95 }, { transform: T(2.6), opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.1,.7,.3,1)' }, `width:${w}px;height:${w * .8}px`);
      if (forte) mesa.animate([{ translate: '0 0' }, { translate: '6px -4px' }, { translate: '-6px 4px' }, { translate: '3px 0' }, { translate: '0 0' }], { duration: 160 });
      return;
    }
    fx('flash', [{ transform: t(-5, -5) + ' scale(1)', opacity: 1 }, { transform: t(-5, -5) + ` scale(${forte ? 24 : 14})`, opacity: 0 }], { duration: 430, easing: 'cubic-bezier(.1,.7,.3,1)' });
    fx('anel', [{ transform: t(-5, -5) + ' scale(1)', opacity: 1 }, { transform: t(-5, -5) + ' scale(17)', opacity: 0 }], { duration: 540, easing: 'cubic-bezier(.1,.6,.3,1)' });
    for (let k = 0; k < 3; k++) {
      const ang = -40 + k * 40 + (Math.random() * 24 - 12);
      fx('risco', [
        { transform: t(-70, -2) + ` rotate(${ang}deg) scaleX(0)`, opacity: 1 },
        { transform: t(-70, -2) + ` rotate(${ang}deg) scaleX(1.25)`, opacity: 1, offset: .35 },
        { transform: t(-70, -2) + ` rotate(${ang}deg) scaleX(1.6)`, opacity: 0 },
      ], { duration: 380, delay: k * 45, fill: 'backwards' });
    }
    for (let k = 0; k < 16; k++) {
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
      fx('faisca', [{ transform: t(-2, -2) + ' scale(1.2)', opacity: 1 }, { transform: t(Math.cos(a) * d, Math.sin(a) * d) + ' scale(.2)', opacity: 0 }], { duration: 420 + Math.random() * 300, easing: 'cubic-bezier(.1,.8,.3,1)' });
    }
    tremer(el, true);
    mesa.animate([{ transform: 'none' }, { transform: 'translate(-5px,3px)' }, { transform: 'translate(4px,-3px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'none' }], { duration: 280 });
    if (navigator.vibrate) navigator.vibrate(forte ? 45 : 25);
  }
  // carta destruída: em vez de cacos quadrados, ela se dissolve em pó e fagulhas que sobem e se espalham devagar,
  // de baixo para cima (o pó sai primeiro de onde a carta já sumiu)
  function estilhacar(el, c) {
    if (hist()) return estilhacarHist(el, c);
    const r = el.getBoundingClientRect();
    const cor = { parente: '#e0b25a', truque: '#4fc38c', equip: '#e88a4a', lugar: '#5aa6e8', indireta: '#d0538f', fusao: '#a67ae6' }[tipoClasse(c)] || '#e0b25a';
    for (let k = 0; k < 42; k++) {
      const fy = Math.random(), px = r.left + Math.random() * r.width, py = r.top + (1 - fy) * r.height;
      const s = 2 + Math.random() * 5, faisca = k % 4 === 0;
      const sobe = 40 + Math.random() * 70, lado = (Math.random() - .5) * 70, curva = (Math.random() - .5) * 40;
      fx('po', [
        { transform: `translate(${px}px,${py}px) scale(1)`, opacity: 0 },
        { transform: `translate(${px + curva * .3}px,${py - sobe * .2}px) scale(1)`, opacity: faisca ? 1 : .85, offset: .15 },
        { transform: `translate(${px + lado * .6 + curva}px,${py - sobe * .65}px) scale(.8)`, opacity: faisca ? .8 : .5, offset: .6 },
        { transform: `translate(${px + lado}px,${py - sobe}px) scale(.3)`, opacity: 0 },
      ], { duration: 800 + Math.random() * 500, delay: fy * 260, easing: 'cubic-bezier(.25,.6,.35,1)', fill: 'backwards' },
      `width:${s}px;height:${s}px;background:${faisca ? '#fff6dc' : cor};box-shadow:0 0 ${faisca ? 8 : 4}px ${faisca ? cor : 'transparent'};filter:blur(${faisca ? 0 : .6}px)`);
    }
  }
  function rastro(el, n, passo) {
    for (let k = 0; k < n; k++) {
      setTimeout(() => {
        const r = el.getBoundingClientRect();
        if (!r.width) return;
        const g = el.cloneNode(true);
        g.removeAttribute('data-uid');
        g.classList.add('fx');
        g.style.cssText = `width:${r.width}px;height:${r.height}px;--w:${r.width}px;margin:0;z-index:55;opacity:.35`;
        camada.append(g);
        sumir(g, g.animate([{ transform: `translate(${r.left}px,${r.top}px)`, opacity: .4 }, { transform: `translate(${r.left}px,${r.top}px) scale(.96)`, opacity: 0 }], { duration: 260, fill: 'forwards' }));
      }, k * passo);
    }
  }

  /* ---------- ataque: prepara, dispara com rastro, bate e volta ---------- */
  /* computador: o golpe pesa. O alvo é empurrado para trás, espirram faíscas, uma onda corre pela mesa e a mesa treme */
  function golpePc(alvoEl, dx, dy, forca) {
    const [x, y] = meio(alvoEl), d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, k = 1 + forca * .35;
    const T = (a, b) => `translate(${x + a}px,${y + b}px) translate(-50%,-50%)`;
    fx('clarao-pc', [{ opacity: .55 }, { opacity: 0 }], { duration: 260 + forca * 120, easing: 'ease-out' });
    fx('onda-pc', [{ transform: T(0, 0) + ' scale(.2)', opacity: .9 }, { transform: T(0, 0) + ` scale(${3.2 * k})`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.1,.7,.3,1)' });
    fx('onda-pc fina', [{ transform: T(0, 0) + ' scale(.2)', opacity: .8 }, { transform: T(0, 0) + ` scale(${4.4 * k})`, opacity: 0 }], { duration: 820, delay: 70, easing: 'cubic-bezier(.1,.7,.3,1)' });
    for (let i = 0, n = 14 + forca * 8; i < n; i++) {
      // as faíscas saem mais para o lado do golpe (continuam o movimento do atacante)
      const ang = Math.atan2(uy, ux) + (Math.random() - .5) * 2.4, dist = (70 + Math.random() * 110) * k;
      fx('faisca-pc', [{ transform: T(0, 0) + ` rotate(${ang}rad) scaleX(.4)`, opacity: 1 }, { transform: T(Math.cos(ang) * dist, Math.sin(ang) * dist) + ` rotate(${ang}rad) scaleX(1)`, opacity: 0 }], { duration: 380 + Math.random() * 320, easing: 'cubic-bezier(.1,.8,.3,1)' });
    }
    // o alvo recua na direção do golpe, gira um pouco e volta
    const empurra = 26 * k;
    alvoEl.animate([{ transform: 'none' }, { transform: `translate(${ux * empurra}px,${uy * empurra}px) rotate(${ux * 6}deg) scale(.94)`, offset: .25 }, { transform: `translate(${-ux * 4}px,${-uy * 4}px)`, offset: .6 }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.3,1)' });
    const am = forca ? 11 : 6;
    mesa.animate([{ transform: 'none' }, { transform: `translate(${-ux * am}px,${-uy * am}px)` }, { transform: `translate(${ux * am * .6}px,${uy * am * .6}px)` }, { transform: `translate(${-ux * am * .3}px,${-uy * am * .3}px)` }, { transform: 'none' }], { duration: 340 });
  }
  async function animarAtaque(a, alvoEl) {
    const el = elDe(a);
    if (!el || !alvoEl) return;
    const k = Math.sqrt(R());
    const [x1, y1] = meio(el), [x2, y2] = meio(alvoEl);
    const dx = x2 - x1, dy = y2 - y1, giro = Math.max(-12, Math.min(12, dx / 18));
    // Personagem muito forte: preparação mais longa, brilho e um estrondo na tela inteira
    const forca = atk(a) >= 4000 ? 2 : atk(a) >= 3000 ? 1 : 0;
    if (hist() && GH) { await mirar(el, alvoEl); return ataqueHist(el, alvoEl, a, dx, dy, forca); }
    if (forca) {
      el.classList.add('carregando');
      flutuar(el, forca === 2 ? 'ATAQUE DEVASTADOR!' : 'Ataque pesado!', 'dano');
      if (navigator.vibrate) navigator.vibrate(forca === 2 ? [30, 40, 30, 40, 60] : [30, 50, 30]);
      som.carga(forca);
      await acabou(el.animate([{ transform: 'none', filter: 'none' }, { transform: `scale(${1.2 + forca * .1})`, filter: 'brightness(1.6) drop-shadow(0 0 12px #ffd24a)' }], { duration: 520 + forca * 280, easing: 'ease-in', fill: 'forwards' }));
      el.classList.remove('carregando');
    }
    await mirar(el, alvoEl);
    const prep = `translate(${-dx * .1}px,${-dy * .1}px) scale(${1.15 + forca * .15}) rotate(${-giro}deg)`;
    const bate = `translate(${dx * .84}px,${dy * .84}px) scale(1.06) rotate(${giro}deg)`;
    el.style.zIndex = 60;
    const sobe = pc() ? ' translateY(-14px)' : '', sombra = pc() ? 'drop-shadow(0 26px 22px rgba(0,0,0,.55)) brightness(1.12)' : 'none';
    const a1 = el.animate([{ transform: 'none', filter: 'none' }, { transform: prep + sobe, filter: sombra }], { duration: (pc() ? 340 : 260) * k, easing: 'cubic-bezier(.3,0,.4,1)', fill: 'forwards' });
    await acabou(a1);
    const a2 = el.animate([{ transform: prep + sobe, filter: sombra }, { transform: bate, filter: sombra }], { duration: 150 * k, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
    rastro(el, 4, 35 * k);
    som.investida();
    await acabou(a2);
    som.choque(forca >= 1);
    impacto(alvoEl, true);
    if (pc()) golpePc(alvoEl, dx, dy, forca);
    if (forca >= 1) await estrondo(alvoEl, forca, atk(a));
    const a3 = el.animate([{ transform: bate }, { transform: `translate(${dx * .68}px,${dy * .68}px) scale(1.02)`, offset: .3 }, { transform: 'none' }], { duration: 430 * k, easing: 'cubic-bezier(.2,.8,.2,1)' });
    a1.cancel(); a2.cancel();
    await acabou(a3);
    el.style.zIndex = '';
  }

  /* confronto: as duas forças aparecem grandes em cima das cartas e se medem;
     a maior cresce dourada, a menor treme e cai vermelha (no empate, as duas tremem) */
  async function confronto(a, b, A, D, emDef) {
    const ea = elDe(a), eb = elDe(b);
    if (!ea || !eb) return;
    const k = Math.sqrt(R()), T = 'translate(-50%,-50%)';
    const ganha = A > D ? 'a' : A < D ? 'b' : '';
    const pino = (el, txt, lado, sub) => {
      const [x, y] = meio(el), d = document.createElement('div');
      d.className = 'num forca ' + (ganha === lado ? 'ganha' : ganha ? 'perde' : 'empata');
      d.innerHTML = `${sub ? `<small>${sub}</small>` : ''}${txt}`;
      d.style.left = x + 'px'; d.style.top = y + 'px';
      camada.append(d);
      d.animate([{ transform: `${T} scale(2.4)`, opacity: 0 }, { transform: `${T} scale(.9)`, opacity: 1, offset: .6 }, { transform: `${T} scale(1)`, opacity: 1 }], { duration: 260 * k, easing: 'ease-out', fill: 'forwards' });
      return d;
    };
    const da = pino(ea, A, 'a', 'ATQ'), db = pino(eb, D, 'b', emDef ? 'DEF' : 'ATQ');
    som.virar();
    await espera(420 * k);
    const fim = (d, lado) => {
      const kf = ganha === lado
        ? [{ transform: `${T} scale(1)`, opacity: 1 }, { transform: `${T} scale(1.45)`, opacity: 1, offset: .35 }, { transform: `${T} translateY(-18px) scale(1.25)`, opacity: 0 }]
        : ganha
          ? [{ transform: `${T} scale(1)`, opacity: 1 }, { transform: `${T} translateX(-6px) rotate(-6deg)`, offset: .15 }, { transform: `${T} translateX(6px) rotate(5deg)`, offset: .3 }, { transform: `${T} translateY(34px) rotate(14deg) scale(.7)`, opacity: 0 }]
          : [{ transform: `${T} scale(1)`, opacity: 1 }, { transform: `${T} translateX(-5px)`, offset: .2 }, { transform: `${T} translateX(5px)`, offset: .4 }, { transform: `${T} scale(.8)`, opacity: 0 }];
      return sumir(d, d.animate(kf, { duration: 520 * k, easing: 'ease-in', fill: 'forwards' }));
    };
    if (ganha) som.choque(false);
    fim(da, 'a'); fim(db, 'b');
    await espera(260 * k);
  }
  /* Na sua vez, o jogo espera um comando seu (S.esperaCmd). acao() roda a parte de escolher na tela
     (sacrifício, alvo…) e termina mandando o comando com comando(); quem executa é o turno (rodar). */
  function acao(fn) {
    if (S.ui.ocupado || S.fim || !S.esperaCmd) return;
    S.ui.ocupado = true; S.ui.sel = null; querFlut = null;
    fecharCamada();
    Promise.resolve().then(fn).catch(erro).finally(() => {
      // se mandou um comando, o turno é quem libera a tela quando ele acabar
      // se mandou um comando, o turno é quem libera a tela e redesenha (redesenhar aqui junto cortava a animação dele)
      S.ui.ocupado = !S.esperaCmd;
      if (!S.fim && S.esperaCmd) render();
    });
  }
  function comando(cmd) {
    const res = S.esperaCmd;
    if (!res) return;
    S.esperaCmd = null;
    S.ui.ocupado = true; S.ui.sel = null; querFlut = null; S.ui.solta = null; S.ui.filtro = null;
    if (cmd.k === undefined) cmd.k = S.ui.slotPref == null ? null : S.ui.slotPref;
    S.ui.slotPref = null;
    fecharCamada();
    res(cmd);
  }
  function erro(e) {
    if (e instanceof FimDeJogo) return;
    console.error(e);
    mostrarErro(e);
  }

  // v161: escolheu, o aviso sai e a mesa acende na hora (antes ficavam na tela até o efeito acabar)
  function fecharEscolha() {
    mesa.classList.remove('escolhendo');
    mesa.querySelectorAll('.dica.escolha').forEach(d => { d.style.pointerEvents = 'none'; d.animate([{ opacity: 1 }, { opacity: 0, translate: '0 -8px' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }).finished.then(() => d.remove(), () => d.remove()); });
    mesa.querySelectorAll('.carta.alvo').forEach(c => c.classList.remove('alvo'));
  }
  function escolher(titulo, { uids, jogs, cancelavel = true, carta = null } = {}) {
    return new Promise(res => {
      S.ui.escolha = { titulo, uids: uids || new Set(), jogs: jogs || new Set(), cancelavel, carta, res: v => { S.ui.escolha = null; if (hist()) fecharEscolha(); res(v); } };
      render();
    });
  }

  async function escolherAlvo(P, c) {
    if (!c.alvo) return undefined;
    const L = alvosPossiveis(P, c.alvo, c);
    if (c.alvo === 'jogadorAdv') {
      if (L.length === 1) return L[0];
      const v = await escolher('Escolha um adversário', { jogs: new Set(L.map(x => x.id)), carta: c });
      return v ? J(v.jog) : CANCELA;
    }
    const v = await escolher(c.alvo === 'parenteMeu' ? 'Escolha um Personagem seu' : c.alvo === 'parenteQualquer' ? 'Escolha um Personagem' : 'Escolha um Personagem de um adversário', { uids: new Set(L.map(x => x.uid)), carta: c });
    return v ? S.todas.get(v.uid) : CANCELA;
  }

  function humanoInvocar(c, moita) {
    acao(async () => {
      const P = eu(), n = nTrib(c), tribs = [];
      for (let k = 0; k < n; k++) {
        const L = P.monstros.filter(x => x && !tribs.includes(x));
        const v = await escolher(`Sacrifique ${n - k} Personagem${n - k > 1 ? 's' : ''} seu${n - k > 1 ? 's' : ''}`, { uids: new Set(L.map(x => x.uid)) });
        if (!v) return;
        tribs.push(S.todas.get(v.uid));
      }
      comando({ a: 'invocar', c, moita, tribs });
    });
  }
  const humanoChamar = c => acao(() => comando({ a: 'invocar', c, moita: false, tribs: [], esp: true }));
  const humanoBaixar = c => acao(() => comando({ a: 'baixar', c }));
  function humanoAtivarMao(c) {
    acao(async () => {
      const alvo = await escolherAlvo(eu(), c);
      if (alvo === CANCELA) return;
      comando({ a: 'ativarMao', c, alvo });
    });
  }
  function humanoAtivarCampo(c) {
    acao(async () => {
      const alvo = await escolherAlvo(eu(), c);
      if (alvo === CANCELA) return;
      comando({ a: 'ativarCampo', c, alvo });
    });
  }
  function humanoAtacar(c, pronto) {
    acao(async () => {
      const P = eu(), a = alvosDeAtaque(P, c);
      let v = pronto;
      if (v && v.escolher) v = await escolher(`Atacar qual Personagem de ${v.nome}?`, { uids: v.escolher });
      else if (v) { /* veio do arrastar */ }
      else if (a.uids.size + a.jogs.size === 1) v = a.uids.size ? { uid: [...a.uids][0] } : { jog: [...a.jogs][0] };
      else v = await escolher(`Atacar quem com ${c.nome}?`, a);
      if (!v) return;
      if (v.uid) { const t = S.todas.get(v.uid); comando({ a: 'atacar', c, alvoJ: J(t.dono), alvoC: t }); }
      else comando({ a: 'atacar', c, alvoJ: J(v.jog), alvoC: null });
    });
  }

  function acoesHumano(c) {
    const P = eu(), L = [], lc = local(c);
    const minhaVez = S.vez === EU && !S.ui.ocupado;
    const principal = minhaVez && S.fase === 'principal';
    if (c.dono !== EU) return L;
    if (lc === 'mao') {
      if (!principal) { L.push({ rot: 'Jogar', fn: () => {}, off: minhaVez ? 'Espere a compra' : 'Espere a sua vez' }); return L; }
      if (S.batalha) { L.push({ rot: 'Jogar', fn: () => {}, off: 'Na Batalha: volte para as Jogadas' }); return L; }
      if (c.tipo === 'parente') {
        const m = podeInvocar(P, c);
        const t = nTrib(c);
        if (chamaNomes(c).length) L.push({ ico: 'estrela', tit: 'Invocação Especial', sub: `${quemChama(P, c) ? quemChama(P, c).nome.split(/[ ,]/)[0] + ' chama' : 'Chamado'} · ${(c.nivel || 0) >= 5 ? 'sem sacrifício' : 'não gasta a invocação do turno'}`, fn: () => humanoChamar(c), off: podeChamar(P, c), cls: 'forte especial' });
        L.push({ ico: t ? 'sacrificio' : 'invocar', tit: 'Invocar', sub: t ? `${t} sacrifício${t > 1 ? 's' : ''}` : 'Em ataque', fn: () => humanoInvocar(c, false), off: m, cls: 'forte' });
        L.push({ ico: 'baixar', tit: 'Baixar', sub: 'Virado, em defesa', fn: () => humanoInvocar(c, true), off: m });
      } else if (c.tipo === 'truque') {
        L.push({ ico: c.sub === 'equip' ? 'equipar' : 'raio', tit: c.sub === 'lugar' ? 'Jogar Lugar' : c.sub === 'equip' ? 'Equipar' : 'Ativar', sub: c.sub === 'equip' ? 'Num Personagem seu' : 'Usa o efeito agora', fn: () => humanoAtivarMao(c), off: podeAtivarDaMao(P, c), cls: 'forte especial' });
        if (c.sub !== 'equip') L.push({ ico: 'baixar', tit: 'Baixar', sub: c.sub === 'rapida' ? 'Dá para usar na vez dos outros' : 'Virado, para usar depois', fn: () => humanoBaixar(c), off: podeBaixar(P) });
      } else {
        L.push({ ico: 'baixar', tit: 'Baixar', sub: 'Aparece quando der para responder', fn: () => humanoBaixar(c), off: podeBaixar(P), cls: 'forte' });
      }
    } else if (lc === 'monstros') {
      if (principal && !c.defesa) L.push({ rot: ic('espada') + '<small>Atacar</small>', fn: () => humanoAtacar(c), off: podeAtacar(P, c), cls: 'bt-turno' });
      if (principal && !hist() && !S.batalha && !c.moita && !c.fusao) for (const F of casamentos(P, c)) { // no Modo História e na mesa de 3 e 4, pelo baralho extra
        const outros_ = materiais(P, F, c).filter(m => m !== c);
        L.push({ ico: 'amor', tit: F.uniao ? 'Juntar' : 'Casar', qual: F.nome, sub: `com ${outros_.map(nomeCurto).join(', ')} → ${F.nome}`, fn: () => acao(() => comando({ a: 'casar', c: F, mats: materiais(P, F, c) })), off: podeCasar(P, F), cls: 'forte especial casar' });
      }
      if (principal && CH && hist()) { const d = CH.desviar(c); if (d) L.push(d); } // na mira dos meteoros
      if (principal && habAtivar(c)) L.push({ rot: ic('raio') + ' Usar efeito', fn: () => acao(() => comando({ a: 'efeito', c })), off: podeUsarEfeito(c), cls: 'forte especial' });
      if (principal) L.push({ rot: ic(c.moita ? 'olho' : c.defesa ? 'espada' : 'escudo') + `<small>${c.moita ? 'Virar para cima' : c.defesa ? 'Pôr em ataque' : 'Pôr em defesa'}</small>`, cls: 'bt-turno', fn: () => acao(() => comando({ a: 'posicao', c })), off: podeMudar(c) });
    } else if (lc === 'fundo' && c.moita) {
      if (minhaVez) L.push({ rot: ic('raio') + ' Ativar', fn: () => humanoAtivarCampo(c), off: podeAtivarNoCampo(P, c), cls: 'forte especial' });
      else L.push({ rot: 'Ativar', fn: () => {}, off: c.tipo === 'indireta' ? 'Vai aparecer quando der para usar' : 'Espere a sua vez' });
    }
    return L;
  }

  function perguntarHumano(P, ev, cand) {
    return new Promise(res => {
      const ms = cfg.tempo * 1000;
      const r = { texto: descEvento(ev), cand, ms, t0: Date.now(), origem: ev.atacante || ev.carta || (ev.elo && ev.elo.carta) || (ev.cartas && ev.cartas[0]) || null };
      let timer = null;
      const liga = resto => { clearTimeout(timer); if (ms) timer = setTimeout(() => fim(null), resto); };
      function fim(v) { clearTimeout(timer); S.ui.resposta = null; render(); res(v); }
      r.passar = () => fim(null);
      r.silenciar = () => fim({ silenciar: true });
      r.ativar = async c => {
        clearTimeout(timer);
        const alvo = await escolherAlvo(P, fonteRapida(c)); // v147: no efeito rápido de Personagem, o alvo é o do efeito
        if (alvo === CANCELA) { r.t0 = Date.now(); r.ms = ms ? Math.max(4000, ms / 2) : 0; liga(r.ms); render(); return; }
        fim({ carta: c, jogador: P, alvo });
      };
      S.ui.resposta = r;
      S.ui.sel = null;
      liga(ms);
      if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
      som.armadilha();
      render();
    });
  }

  /* ================= os outros jogadores (robôs simples) ================= */

  /* A vez de uma pessoa: um comando de cada vez (seu, pela tela; de outra pessoa, pela rede), até "Passar a vez".
     Se a pessoa saiu da sala no meio do duelo, ela só passa a vez. */
  async function turnoHumano(P) {
    for (;;) {
      if (P.fora || S.fim) break;
      if (P.id === EU) { S.ui.ocupado = false; await render(); }
      const cmd = await decidir(P, 'cmd', () => new Promise(res => { S.esperaCmd = res; }), () => ({ a: 'encerrar' }));
      S.esperaCmd = null;
      if (!cmd || cmd.a === 'encerrar') break;
      await rodar(P, cmd);
    }
  }

  /* ================= duelo online =================
     Todo celular roda o mesmo jogo, com a mesma semente. Só as decisões das pessoas viajam pela rede,
     numeradas na ordem em que acontecem (S.nDec): quem decide manda; os outros esperam aquele número chegar.
     As cartas viajam pelo uid e os jogadores pelo id. Transporte: PeerJS, no broker público;
     o anfitrião (id "duelofamilia-" + código) repassa tudo para todos (estrela). */
  const REDE = { on: false, host: false, jogo: false, peer: null, conns: new Map(), conn: null, eu: '', codigo: '', sala: null, buf: new Map(), saiu: new Set(), esperando: null, pendente: null, erro: '', estado: '', dessinc: 0, cfgAntes: null };
  if (location.hostname === 'localhost') window.__rede = REDE; // só para testes locais
  const PREFIXO = 'duelofamilia-';
  const REGRAS = ['mundo', 'mundoRobos', 'paciencia', 'espacos', 'jogadas', 'invocacoes', 'maoInicial', 'compra', 'limiteMao', 'baralho', 'fimBaralho', 'chegada', 'dado', 'apanhei', 'pacGrupo', 'vitimismo', 'tempo'];
  const regrasDe = o => Object.fromEntries(REGRAS.map(k => [k, o[k]]));
  const resumoRegras = (o, n) => [`${n ? pacInicial(n, o) : o.paciencia} de Paciência`, `mão de ${o.maoInicial}`, `compra ${o.compra}`, `${o.jogadas || 'sem limite de'} jogadas`].join(' · ');
  function ser(v) {
    if (v === undefined || v === null) return null;
    if (v === CANCELA) return { $x: 1 };
    if (typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(ser);
    if (typeof v.uid === 'string' && S.todas.get(v.uid) === v) return { $c: v.uid };
    if (S.jogadores.includes(v)) return { $j: v.id };
    const o = {};
    for (const k of Object.keys(v)) if (typeof v[k] !== 'function') o[k] = ser(v[k]);
    return o;
  }
  function des(v) {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(des);
    if (v.$x) return CANCELA;
    if (v.$c) return S.todas.get(v.$c) || null;
    if (v.$j != null) return J(v.$j);
    const o = {};
    for (const k of Object.keys(v)) o[k] = des(v[k]);
    return o;
  }
  // um retrato curto do jogo: se dois celulares chegam à mesma decisão com retratos diferentes, eles se desencontraram
  const assinatura = () => S.jogadores.map(P => `${P.paciencia}.${P.mao.length}.${P.baralho.length}.${P.cemiterio.length}.${P.monstros.filter(Boolean).length}`).join('|') + '|' + Motor.seq;

  /* Toda decisão de uma pessoa passa por aqui. Sua: roda a tela (ou o robô, no modo ?robo) e manda.
     De outra pessoa: espera chegar. Se a pessoa saiu da sala, o robô decide (igual em todo celular). */
  async function decidir(P, tipo, fnLocal, fnRobo) {
    const n = S.nDec++, h = assinatura();
    if (P.id === EU) {
      const v = await (AUTO || !fnLocal ? fnRobo : fnLocal)();
      if (REDE.on) mandar({ t: 'd', n, de: P.id, tipo, v: ser(v), h });
      return v;
    }
    const aviso = setTimeout(() => { if (S && !S.fim && tipo !== 'cmd') { S.ui.esperaRede = P.id; render(); } }, 450);
    const m = await receber(n, P.id);
    clearTimeout(aviso);
    if (S.ui.esperaRede != null) { S.ui.esperaRede = null; render(); }
    if (m.saiu) return fnRobo();
    if (m.de !== P.id || m.tipo !== tipo || m.h !== h) {
      REDE.dessinc++;
      console.warn('duelo online: celulares desencontrados', { n, esperava: { de: P.id, tipo, h }, chegou: m });
      if (REDE.dessinc === 1) log('Atenção: este celular se desencontrou dos outros. Se algo ficar estranho, recomecem o duelo.');
    }
    return des(m.v);
  }
  function receber(n, id) {
    return new Promise(res => {
      if (REDE.buf.has(n)) { const m = REDE.buf.get(n); REDE.buf.delete(n); res(m); return; }
      if (REDE.saiu.has(id)) { res({ saiu: true }); return; }
      REDE.esperando = { n, id, res };
    });
  }
  // mensagens do jogo (já repassadas pelo anfitrião)
  function chegouJogo(m) {
    if (REDE.pendente) { REDE.pendente.fila.push(m); return; }
    if (!REDE.on) return;
    const e = REDE.esperando;
    if (m.t === 'd') {
      if (e && e.n === m.n) { REDE.esperando = null; e.res(m); } else REDE.buf.set(m.n, m);
    } else if (m.t === 'saiu') {
      REDE.saiu.add(m.id);
      const P = S && S.jogadores[m.id];
      if (P) { log(`${P.nome} saiu da sala: daqui para a frente, só passa a vez.`); if (!S.fim) faixa(`${P.nome} saiu da sala`, 'Daqui para a frente, só passa a vez', COR[P.nome]); }
      if (e && e.id === m.id && !REDE.buf.has(e.n)) { REDE.esperando = null; e.res({ saiu: true }); }
    }
  }
  function mandar(m) {
    if (REDE.host) { for (const c of REDE.conns.values()) if (c.open) c.send(m); }
    else if (REDE.conn && REDE.conn.open) REDE.conn.send(m);
  }

  const carregarPeer = () => window.Peer ? Promise.resolve() : new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
    s.onload = res; s.onerror = () => rej(new Error('Não deu para abrir a sala. Confira a internet.'));
    document.head.append(s);
  });
  const abrirPeer = id => new Promise((res, rej) => {
    const p = id ? new window.Peer(id) : new window.Peer();
    const t = setTimeout(() => rej(new Error('O servidor das salas não respondeu. Tente de novo.')), 15000);
    p.once('open', () => { clearTimeout(t); res(p); });
    p.once('error', e => { clearTimeout(t); p.destroy(); rej(e); });
  });
  function vigiarPeer(p) {
    p.on('error', e => console.warn('rede', e.type, e));
    // perder o servidor das salas não derruba quem já está conectado; só tenta voltar
    p.on('disconnected', () => { if (!p.destroyed) try { p.reconnect(); } catch (e) {} });
  }
  const msgErro = e => ({ 'peer-unavailable': 'Sala não encontrada. Confira o código.', 'browser-incompatible': 'Este navegador não faz duelo online.', network: 'Sem conexão com o servidor das salas.', 'server-error': 'O servidor das salas falhou. Tente de novo.', 'socket-error': 'Sem conexão com o servidor das salas.' }[e && e.type] || (e && e.message) || 'Algo deu errado.');
  const novoCodigo = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
  const salaJogadores = s => { const robos = NOMES.filter(n => !s.assentos[n]).slice(0, s.robos || 0); return NOMES.filter(n => s.assentos[n] || robos.includes(n)); };

  async function criarSala() {
    REDE.erro = ''; REDE.estado = 'abrindo'; telaInicio();
    try {
      await carregarPeer();
      let p = null, cod = '';
      for (let k = 0; k < 6 && !p; k++) {
        cod = novoCodigo();
        try { p = await abrirPeer(PREFIXO + cod); } catch (e) { if (e.type !== 'unavailable-id') throw e; }
      }
      if (!p) throw new Error('Não deu para criar a sala. Tente de novo.');
      vigiarPeer(p);
      Object.assign(REDE, { host: true, peer: p, eu: p.id, codigo: cod, estado: 'sala' });
      REDE.sala = { codigo: cod, assentos: { [cfg.eu]: p.id }, robos: 0, pessoas: 1, semLugar: 0, regras: regrasDe(cfg), jogando: false };
      p.on('connection', conn => {
        conn.on('open', () => { REDE.conns.set(conn.peer, conn); mandarSala(); telaInicioSeSala(); });
        conn.on('data', m => hostRecebe(conn, m));
        conn.on('close', () => hostPerdeu(conn));
        conn.on('error', () => hostPerdeu(conn));
      });
    } catch (e) { REDE.estado = ''; REDE.erro = msgErro(e); }
    telaInicio();
  }
  function mandarSala() {
    const s = REDE.sala;
    if (!REDE.host || !s) return;
    const comLugar = new Set(Object.values(s.assentos));
    s.pessoas = REDE.conns.size + 1;
    s.semLugar = [...REDE.conns.keys()].filter(id => !comLugar.has(id)).length;
    s.robos = Math.min(s.robos || 0, NOMES.filter(n => !s.assentos[n]).length);
    s.regras = regrasDe(cfg);
    s.jogando = REDE.jogo && S && !S.fim;
    for (const c of REDE.conns.values()) if (c.open) c.send({ t: 'sala', sala: s });
  }
  function pegarAssento(dono, nome) {
    const s = REDE.sala;
    if (!s || (REDE.jogo && S && !S.fim)) return;
    if (nome && s.assentos[nome] && s.assentos[nome] !== dono) return; // ocupado
    for (const n of NOMES) if (s.assentos[n] === dono) delete s.assentos[n];
    if (nome) s.assentos[nome] = dono;
  }
  function hostRecebe(conn, m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'assento') { pegarAssento(conn.peer, NOMES.includes(m.nome) ? m.nome : null); mandarSala(); telaInicioSeSala(); return; }
    if (m.t === 'd') { for (const c of REDE.conns.values()) if (c !== conn && c.open) c.send(m); chegouJogo(m); }
  }
  function hostPerdeu(conn) {
    if (!REDE.conns.has(conn.peer)) return;
    REDE.conns.delete(conn.peer);
    const nome = NOMES.find(n => REDE.sala && REDE.sala.assentos[n] === conn.peer);
    if (nome) delete REDE.sala.assentos[nome];
    if (REDE.on && S && !S.fim && nome) {
      const P = S.jogadores.find(x => x.nome === nome);
      if (P && S.humanos.has(P.id)) { const m = { t: 'saiu', id: P.id }; mandar(m); chegouJogo(m); }
    }
    mandarSala(); telaInicioSeSala();
  }
  const telaInicioSeSala = () => { if (mesa.hidden && location.hash !== '#cartas') telaInicio(); };

  async function entrarSala(cod) {
    cod = String(cod || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    REDE.erro = '';
    if (cod.length !== 4) { REDE.erro = 'O código tem 4 letras.'; telaInicio(); return; }
    REDE.estado = 'entrando'; telaInicio();
    let p = null;
    try {
      await carregarPeer();
      p = await abrirPeer();
      const conn = p.connect(PREFIXO + cod, { reliable: true });
      await new Promise((res, rej) => {
        const t = setTimeout(() => rej(new Error('A sala não respondeu. Confira o código.')), 15000);
        conn.on('open', () => { clearTimeout(t); res(); });
        p.once('error', e => { clearTimeout(t); rej(e); });
      });
      vigiarPeer(p);
      Object.assign(REDE, { host: false, peer: p, conn, eu: p.id, codigo: cod, estado: 'sala' });
      conn.on('data', convidadoRecebe);
      conn.on('close', caiuSala);
      conn.send({ t: 'assento', nome: cfg.eu }); // já tenta o seu lugar de costume
    } catch (e) { if (p) p.destroy(); REDE.estado = ''; REDE.erro = msgErro(e); }
    telaInicio();
  }
  function convidadoRecebe(m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'sala') { REDE.sala = m.sala; telaInicioSeSala(); }
    else if (m.t === 'comecar') comecarOnline(m);
    else if (m.t === 'fechou') caiuSala();
    else chegouJogo(m);
  }
  function caiuSala() {
    if (!REDE.peer) return;
    const jogando = REDE.on && S && !S.fim && !mesa.hidden;
    sairSala();
    if (jogando) {
      abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>A sala caiu</h3><p style="color:var(--txt2);font-size:13px">Quem criou a sala saiu ou perdeu a conexão. O duelo parou aqui.</p>
        <button class="bt forte" data-c="opcoes">Voltar para o começo</button></div></div>`, false);
    } else { REDE.erro = 'A sala fechou.'; telaInicioSeSala(); }
  }
  function sairSala() {
    try { if (REDE.host) mandar({ t: 'fechou' }); } catch (e) {}
    try { if (REDE.conn) REDE.conn.close(); } catch (e) {}
    try { if (REDE.peer) REDE.peer.destroy(); } catch (e) {}
    Object.assign(REDE, { on: false, host: false, jogo: false, peer: null, conn: null, eu: '', codigo: '', sala: null, esperando: null, pendente: null, estado: '' });
    REDE.conns.clear(); REDE.buf.clear(); REDE.saiu.clear();
    if (/^#sala-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  }
  addEventListener('pagehide', () => { if (REDE.peer) sairSala(); });

  // o anfitrião começa: todos recebem a mesma semente, as regras dele e quem senta onde
  function comecarSala() {
    const s = REDE.sala;
    if (!REDE.host || !s) return;
    const nomes = salaJogadores(s);
    if (nomes.length < 2 || s.semLugar) return;
    const m = { t: 'comecar', semente: (Math.random() * 2 ** 32) >>> 0, regras: regrasDe(cfg), nomes, humanos: nomes.filter(n => s.assentos[n]), donos: { ...s.assentos } };
    mandar(m);
    comecarOnline(m);
  }
  function comecarOnline(m) {
    const meu = Object.keys(m.donos).find(n => m.donos[n] === REDE.eu);
    if (!meu || !m.nomes.includes(meu)) { REDE.erro = 'O duelo começou sem você (escolha um lugar antes).'; telaInicioSeSala(); return; }
    // ainda terminando o duelo anterior: começa a revanche quando ele acabar
    if (REDE.jogo && S && !S.fim) { if (!REDE.pendente) REDE.pendente = { m, fila: [] }; return; }
    const fila = REDE.pendente ? REDE.pendente.fila : [];
    REDE.pendente = null;
    Object.assign(REDE, { on: true, jogo: true, esperando: null, dessinc: 0 });
    REDE.buf.clear(); REDE.saiu.clear();
    fecharCamada();
    telaCheia();
    novoJogo({ semente: m.semente, regras: m.regras, nomes: m.nomes, humanos: m.humanos, eu: meu });
    fila.forEach(chegouJogo);
    if (REDE.host) mandarSala();
  }
  async function convidar() {
    const url = location.origin + location.pathname + '#sala-' + REDE.codigo;
    try {
      if (navigator.share) { await navigator.share({ title: 'Duelo em Família', text: `Entra no duelo! Código da sala: ${REDE.codigo}`, url }); return; }
      await navigator.clipboard.writeText(url);
      REDE.aviso = 'Link copiado'; telaInicio(); setTimeout(() => { REDE.aviso = ''; telaInicioSeSala(); }, 1800);
    } catch (e) {}
  }

  // baixa e decodifica antes as artes de todas as cartas da partida (a sua mão primeiro), para não aparecerem só depois do toque
  const guardadas = [];
  function preCarregar() {
    const fila = [...new Set([eu().mao, eu().baralho, ...outros().map(P => P.baralho)].flat().map(arteDe).filter(Boolean))];
    let i = 0;
    // primeiro as minis (as da mesa), depois as grandes (as da carta aberta)
    const urls = [...fila.map(f => urlArte(f, false)), ...(hist() ? S.jogadores.flatMap(P => [...(P.extra || []), ...(P.cartorio || [])]).map(arteDe).filter(Boolean) : []).map(f => urlArte(f)), ...fila.map(f => urlArte(f))];
    const prox = () => { if (i >= urls.length) return; const im = new Image(); im.decoding = 'async'; im.onload = im.onerror = prox; im.src = urls[i++]; guardadas.push(im); };
    for (let k = 0; k < 4; k++) prox();
  }
  const PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  // dado de verdade: um cubo 3D com as 6 faces; gira no ar, cai, quica e para mostrando o número
  const FACE_DADO = { 1: 'rotateY(0deg)', 6: 'rotateY(180deg)', 2: 'rotateY(90deg)', 5: 'rotateY(-90deg)', 3: 'rotateX(90deg)', 4: 'rotateX(-90deg)' };
  const MOSTRA = { 1: [0, 0], 6: [0, 180], 2: [0, -90], 5: [0, 90], 3: [-90, 0], 4: [90, 0] }; // [rotX, rotY] do cubo para a face ficar de frente
  const pips = v => [...Array(9)].map((_, i) => `<i${PIPS[v].includes(i) ? ' class="p"' : ''}></i>`).join('');
  const faceDado = (el, v) => {
    if (!el.querySelector('.cubo')) el.innerHTML = `<div class="cubo">${[1, 2, 3, 4, 5, 6].map(n => `<div class="fd" style="transform:${FACE_DADO[n]} translateZ(var(--meio))">${pips(n)}</div>`).join('')}</div>`;
    const [x, y] = MOSTRA[v];
    el.querySelector('.cubo').style.transform = `rotateX(${x - 18}deg) rotateY(${y + 22}deg)`;
    el.dataset.v = v;
  };
  async function rolarUm(el, forca) {
    const fim = forca || 1 + Math.floor(sorte() * 6), dur = (1300 + Math.random() * 500) * Math.sqrt(R());
    el.parentElement.classList.remove('ganhou', 'perdeu');
    const cubo = el.querySelector('.cubo'), [x, y] = MOSTRA[fim];
    const voltas = () => 360 * (2 + Math.floor(Math.random() * 2)) * (Math.random() < .5 ? -1 : 1);
    const ini = getComputedStyle(cubo).transform;
    const fimT = `rotateX(${x - 18}deg) rotateY(${y + 22}deg)`;
    const meio = `rotateX(${x - 18 + voltas()}deg) rotateY(${y + 22 + voltas()}deg)`;
    cubo.style.transform = fimT;
    const giro = cubo.animate([{ transform: ini === 'none' ? 'none' : ini }, { transform: meio, offset: .1 }, { transform: fimT }], { duration: dur, easing: 'cubic-bezier(.15,.55,.25,1)' });
    // o pulo: sobe, cai, quica duas vezes e assenta (com a sombra acompanhando)
    const salto = el.animate([
      { transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-46px) scale(1.18)', offset: .28, easing: 'ease-in' },
      { transform: 'translateY(0) scale(1)', offset: .56, easing: 'ease-out' }, { transform: 'translateY(-12px) scale(1.04)', offset: .7, easing: 'ease-in' },
      { transform: 'translateY(0) scale(1)', offset: .82, easing: 'ease-out' }, { transform: 'translateY(-3px)', offset: .9 }, { transform: 'translateY(0)' }], { duration: dur });
    // o som acompanha o pulo: bate na mesa ao cair, quica, rola e assenta
    setTimeout(() => { som.dado(1); if (navigator.vibrate) navigator.vibrate(12); }, dur * .56);
    setTimeout(() => som.dado(.6), dur * .82);
    setTimeout(() => som.rolar(dur * .1 / 1000 + .12), dur * .86);
    await Promise.all([acabou(giro), acabou(salto)]);
    el.dataset.v = fim;
    if (navigator.vibrate) navigator.vibrate(15);
    return fim;
  }
  /* v126, Modo História: cenas grandes da história no meio do duelo (antes, durante e depois).
     cena: imagem 16:9 de jogo/cenas (CENAS, de cenas/lista.js) ou o corpo inteiro de quem está na cena. */
  const cenasVistas = new Set();
  // segura: no fim, o fundo escuro fica até a tela seguinte cobrir a mesa (sem isso, ela aparecia clara por um instante)
  function cenaHist({ img, monta = null, corpos = [], titulo = '', texto = '', ms = 4200, legendas = [], segura = false }) {
    if (!hist()) return Promise.resolve();
    document.querySelectorAll('.cena-hist').forEach(e => e.remove());
    // a reação que ainda estava na tela sai (senão a mesma pessoa aparecia repetida, apagada, atrás da cena)
    document.querySelectorAll('.reacao-corpo,.reacao-pc,.fala-hist').forEach(e => { const x = () => e.remove(); e.animate({ opacity: 0 }, { duration: 160, fill: 'forwards' }).finished.then(x, x); });
    const d = document.createElement('div');
    d.className = 'cena-hist' + (img || monta ? ' com-img' : '');
    const src = img ? `cenas/${img}.jpg?v=${window.CENAS_V || 1}` : monta ? urlCampo(monta.cenario) : '';
    d.innerHTML = `<i class="ch-faixa"></i><i class="ch-faixa baixo"></i>${img ? `<div class="ch-fundo" style="background-image:url('${src}')"></div><div class="ch-quadro"><img src="${src}" alt=""></div>` : monta ? `<div class="ch-fundo" style="background-image:url('${src}')"></div><div class="ch-quadro montada"><img src="${src}" alt="">${monta.corpos.map((a, i) => a ? `<img class="${i ? 'v' : 'h'}" src="reacoes/${a}.webp?v=${window.CORPOS_V || 1}" alt="">` : '').join('')}</div>` : ''}<div class="ch-corpos">${corpos.map(c => c.busto ? `<div class="ch-corpo busto ${c.lado}"><img src="reacoes/${c.busto}.webp?v=${window.CAMPOS_V || 1}" alt=""></div>` : `<img class="ch-corpo ${c.lado}" src="reacoes/${c.arte}.webp?v=${window.CORPOS_V || 1}" alt="">`).join('')}</div><div class="ch-texto">${titulo ? `<b>${esc(titulo)}</b>` : ''}${texto ? `<span>${esc(texto)}</span>` : ''}</div>`;
    document.body.append(d);
    const R_ = R();
    const dur = ms * Math.min(R_, 1.2);
    d.animate([{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .9 }, { opacity: segura ? 1 : 0 }], { duration: dur, fill: 'forwards' });
    d.querySelectorAll('.ch-faixa').forEach((f, i) => f.animate([{ transform: `scaleY(0)` }, { transform: 'none', offset: .1 }, { transform: 'none', offset: .9 }, { transform: 'scaleY(0)' }], { duration: dur, fill: 'forwards', easing: 'ease-in-out' }));
    // v128: sem zoom na imagem (ampliar a cena de 1344 px deixava borrado); ela entra parada e nítida
    const q = d.querySelector('.ch-quadro'); if (q) q.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
    // a história contada em legendas, uma frase por vez, por baixo da imagem
    /* v137: o Carlos clicava na abertura narrada e ela sumia sem explicar. Agora o clique só passa para a próxima
       frase (na última, fecha), e um aviso embaixo diz isso; Esc pula a abertura inteira. */
    let proxFrase = null;
    if (legendas.length) {
      const lg = document.createElement('div'); lg.className = 'ch-legenda'; d.append(lg);
      const av = document.createElement('div'); av.className = 'ch-aviso'; av.textContent = 'Clique para continuar · Esc para pular'; d.append(av);
      const cada = (dur - 900) / legendas.length;
      let i = -1, tm = null;
      proxFrase = () => {
        if (!d.isConnected) return false;
        i++; if (i >= legendas.length) return false;
        clearTimeout(tm);
        lg.innerHTML = legendas[i];
        lg.getAnimations().forEach(x => x.cancel());
        lg.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none', offset: .12 }, { opacity: 1, offset: .9 }, { opacity: 0 }], { duration: cada, fill: 'both' });
        tm = setTimeout(() => { if (i < legendas.length - 1) proxFrase(); }, cada);
        return true;
      };
      setTimeout(proxFrase, 500);
    }
    d.querySelectorAll('.ch-corpo').forEach((c, i) => c.animate([{ transform: `translateX(${c.classList.contains('dir') ? 40 : -40}%)`, opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: 'none', opacity: 1, offset: .14 }, { transform: 'none', opacity: 1, offset: .92 }, { transform: 'none', opacity: segura ? 1 : 0 }], { duration: dur, delay: i * 140, fill: 'both' }));
    const tx = d.querySelector('.ch-texto'); tx.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none', offset: .16 }, { opacity: 1, transform: 'none', offset: .92 }, { opacity: segura ? 1 : 0, transform: 'none' }], { duration: dur, fill: 'both' });
    try { som.vez(); } catch (e) { }
    return new Promise(res => {
      let t = null;
      const fim = () => {
        clearTimeout(t); removeEventListener('keydown', tecla);
        if (segura) { d.style.pointerEvents = 'none'; d.querySelectorAll('.ch-corpos, .ch-texto').forEach(x => x.animate({ opacity: 0 }, { duration: 140, fill: 'forwards' })); d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 140, fill: 'both' }); setTimeout(() => d.remove(), 460); } else d.remove();
        res();
      };
      const tecla = e => { if (e.key === 'Escape') fim(); };
      addEventListener('keydown', tecla);
      t = setTimeout(fim, dur);
      d.addEventListener('click', () => {
        if (proxFrase && proxFrase()) {
          // a cena fica até a última frase ser lida
          clearTimeout(t); d.getAnimations({ subtree: true }).forEach(x => { const g = x.effect && x.effect.target; if (g && !g.classList.contains('ch-legenda') && x.currentTime > 400) x.pause(); }); t = setTimeout(fim, Math.max(3500, dur / Math.max(1, legendas.length)));
          return;
        }
        fim();
      }); // sem frases (ou na última): um clique fecha
    });
  }
  const quemE = P => (P.nome || '').split(/[ ,]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const corpoDe = (P, jeito) => { const quem = quemE(P); const m = (S.historia && S.historia.mundo) || 'fantasia', a = `corpo-${m === 'fantasia' ? '' : m + '-'}${quem}-${P.lado === 'mal' ? 'mal' : 'bem'}-${jeito}`; return window.CORPOS && CORPOS.includes(a) ? a : null; };
  // quem aparece nas cenas do meio e do fim do duelo: a pose de corpo inteiro ou, enquanto ela não existe, o quadro grande com a mesma expressão
  const naCena = (P, jeito) => {
    const lado = P.id === EU ? 'esq' : 'dir', arte = corpoDe(P, jeito); if (arte) return { arte, lado };
    const m = (S.historia && S.historia.mundo) || 'fantasia', busto = `busto-${m}-${quemE(P)}-${P.lado === 'mal' ? 'mal' : 'bem'}-${jeito}`;
    return (window.BUSTOS || []).includes(busto) ? { busto, lado } : null;
  };
  async function cenaAbertura() {
    if (hist() && GH && !GH.quente) { GH.quente = true; GH.aquecer(S.historia && S.historia.mundo || 'fantasia'); }
    if (!hist() || !S.historia || cenasVistas.has('abertura')) return;
    cenasVistas.add('abertura');
    const H = S.historia, heroi = S.jogadores.find(P => P.lado === 'bem');
    const id = `cena-${H.cap}-${heroi && /^carlos/i.test(heroi.nome) ? 'c' : 'v'}`;
    // v164: enquanto a cena pintada não existe, a abertura usa o cenário do capítulo com os dois de corpo inteiro
    const img = window.CENAS && CENAS.includes(id) ? id : null, vilao = S.jogadores.find(P => P !== heroi), monta = !img && H.cenario && heroi && vilao && CAMPOS_PC.has(H.cenario) ? { cenario: H.cenario, corpos: [corpoDe(heroi, 'ataque'), corpoDe(vilao, 'ataque')] } : null;
    if (!img && !monta) return;
    const leg = (H.abertura || []).filter(Boolean);
    // cada frase fica o tempo de ser lida (cerca de 14 letras por segundo, entre 3,5 e 7 s)
    const ms = Math.max(5200, leg.reduce((t, f) => t + Math.max(3500, Math.min(7000, f.length * 70)), 1200));
    if (cfg.aberturaHist !== false) await cenaHist({ img, monta, titulo: H.titulo || '', texto: H.capitulo || '', ms, legendas: leg });
  }
  // a Paciência passou da metade ou ficou por um fio: a cena do momento, com quem está sofrendo de corpo inteiro
  let cenaPendente = null;
  async function soltarCena() { const f = cenaPendente; cenaPendente = null; if (f) await f(); }
  function cenaPaciencia(P, antes) {
    if (!S.historia) return;
    if (!hist() || !P) return;
    const H = S.historia || {}, ini = ((H.regras && H.regras.paciencia) || 8000) + ((H.paciencia && H.paciencia[P.lado]) || 0);
    const marcos = [[ini / 2, 'metade', 'Paciência pela metade!'], [1500, 'fio', 'Por um fio!']];
    for (const [m, k, tit] of marcos) {
      const chave = k + P.id;
      if (antes > m && P.paciencia <= m && P.paciencia > 0 && !cenasVistas.has(chave)) {
        cenasVistas.add(chave);
        const a = naCena(P, 'dor'); if (!a) return;
        const outro = S.jogadores.find(Q => Q !== P), corpos = [a, outro && naCena(outro, 'vitoria')].filter(Boolean);
        const mostrar = () => { if (S.fim || P.paciencia <= 0 || cfg.cenasHist === false) return Promise.resolve(); return cenaHist({ corpos, titulo: tit, texto: `${P.nome.split(/[ ,]/)[0]} está com ${P.paciencia} de Paciência.`, ms: 2900 }); };
        if (S.faseHist === 'batalha') cenaPendente = mostrar; // v130: na batalha, a cena espera a batalha acabar
        else setTimeout(mostrar, 900);
        return;
      }
    }
  }
  /* v130: fim do duelo no Modo História, medido no vídeo do Master Duel (346 a 355 s): um respiro depois do golpe final,
     as letras de VITÓRIA ou DERROTA se juntam em cima da mesa (sem tela preta), uma faixa com o motivo, os dois
     duelistas com a coroa no vencedor e, por fim, o placar com os números do duelo e os botões */
  const t0Duelo = performance.now();
  /* v137: no Modo História, quem perde tem o campo desfeito e as cartas da mão quebradas uma a uma (o motor chama
     antes de mandar tudo ao Cemitério); só então vêm a faixa, a cena e a VITÓRIA */
  /* v169: quem perde vê o campo e a mão se desfazerem juntos, numa onda só, do jeito do golpe que acabou com o duelo
     (queima, congela, vira pétalas, some na sombra, desmorona). Antes cada carta trincava e se partia em triângulos, uma por uma. */
  async function quebraFinal(perd) {
    if (!hist() || !perd) return;
    const g = campoDe(perd.id), campo = g ? [...g.querySelectorAll('.linha .carta')] : [];
    const mao = [...mesa.querySelectorAll(perd.id === EU ? '.mao .carta' : `.op[data-jog="${perd.id}"] .op-mao .carta`)];
    const els = [...campo, ...mao].filter(e => e.getBoundingClientRect().width);
    if (!els.length) return;
    const E = GH && GH.ultimoE || 'fogo', jeito = { gelo: 'congela', trevas: 'some', luz: 'petalas', divino: 'petalas', terra: 'desmorona', arcano: 'some', vento: 'varre' }[E] || 'queima';
    fecharFlut();
    try { som.quebra && som.quebra(); } catch (e) { }
    // a onda sai do meio do campo e termina na mão
    const c0 = g ? g.getBoundingClientRect() : { left: innerWidth / 2, width: 0 }, X = c0.left + c0.width / 2, passo = campo.length ? 260 : 0;
    els.forEach(el => { if (el.dataset.uid) { semVoo.add(el.dataset.uid); setTimeout(() => semVoo.delete(el.dataset.uid), 4000); } }); // já se desfizeram: não voam para o Cemitério
    els.forEach(el => {
      const r = el.getBoundingClientRect(), naMao = mao.includes(el), at = (naMao ? passo : 0) + Math.min(1, Math.abs(r.left + r.width / 2 - X) / (innerWidth * .3)) * 260 + Math.random() * 60;
      setTimeout(() => {
        if (!el.isConnected) return;
        const placa = el.parentElement && el.parentElement.querySelector('.forca-md'); if (placa) placa.style.visibility = 'hidden';
        try { if (!GH.desfazer(el, S.todas.get(el.dataset.uid), { jeito, E, lado: r.left + r.width / 2 < X ? -1 : 1 })) el.style.visibility = 'hidden'; } catch (e) { el.style.visibility = 'hidden'; }
      }, at);
    });
    await new Promise(k => setTimeout(k, passo + 320 + 900 * Math.max(.7, R())));
  }
  async function fimHist(V, venci) {
    if (IM) IM.climax(); // o duelo acabou: as bordas clareiam e a música volta
    await new Promise(r => setTimeout(r, 700));
    /* v137: depois do golpe final o campo de quem perdeu é desfeito e as cartas da mão dele se quebram uma a uma;
       só então vêm a cena e a VITÓRIA */
    ataqueHist.letal = false;
    await cenaFimHist(V);
    const P2 = S.jogadores, perdedor = V && P2.find(Q => Q !== V);
    const titulo = venci ? 'VITÓRIA' : V ? 'DERROTA' : 'FIM DE JOGO';
    const cor = venci ? '#ffd45a' : '#ff6b78';
    const motivo = perdedor ? `Paciência de ${esc(perdedor.nome.split(/[ ,]/)[0])} reduzida a 0` : 'O duelo acabou';
    const e = id => (S.est && S.est[id]) || {};
    const min = Math.max(1, Math.round((performance.now() - t0Duelo) / 60000));
    const linhas = [['Dano causado', P => e(P.id).causado || 0], ['Maior golpe', P => P.maiorGolpe || 0], ['Personagens invocados', P => e(P.id).invocou || 0],
      ['Sincros', P => e(P.id).sincros || 0], ['Cartas ativadas', P => e(P.id).ativou || 0], ['Ataques', P => e(P.id).ataques || 0], ['Personagens no Cemitério', P => e(P.id).perdidos || 0]];
    const lado = P => `<div class="fm-j${P === V ? ' venceu' : ''}" style="--cor:${COR[P.nome]}"><span class="av">${perfil(P, P === V ? 'vitoria' : 'dor')}</span><b>${esc(P.nome.split(/[ ,]/)[0])}</b>${P === V ? `<i class="fm-coroa">${ic('coroa')}</i>` : ''}</div>`; // v137: sem a tabela de números e sem a Paciência que sobrou
    const [A, B] = [P2.find(P => P.id === EU) || P2[0], P2.find(P => P.id !== EU) || P2[1]];
    abrirCamada(`<div class="fim-md${venci ? ' venci' : ''}" style="--cor:${cor}">
      <h2 class="fm-titulo">${[...titulo].map(ch => ch === ' ' ? '<span class="esp"> </span>' : `<span>${ch}</span>`).join('')}</h2>
      <div class="fm-faixa"><p>${motivo}</p><div class="fm-jogs">${lado(A)}<em>×</em>${lado(B)}</div></div>
      <p class="fm-rodape">${S.volta} rodada${S.volta > 1 ? 's' : ''} · ${min} min · ${esc(S.historia.titulo || '')}</p>
      <div class="fm-bts"><button class="bt forte" data-c="historia">Continuar a história</button><button class="bt" data-c="denovo">Duelar de novo</button></div>
    </div>`, false);
    const f = document.querySelector('.fim-md');
    if (!f) return;
    f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    som.choque && som.choque(true);
    f.querySelectorAll('.fm-titulo span:not(.esp)').forEach((l, i) => {
      const dx = (Math.random() - .5) * 300, dy = (Math.random() - .5) * 200, rot = (Math.random() - .5) * 50;
      l.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(2.4)`, opacity: 0, filter: 'blur(8px)' },
        { transform: 'scale(.94)', opacity: 1, filter: 'blur(0)', offset: .75 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: i * 55, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' });
    });
    const depois = 520 + titulo.length * 55;
    f.querySelector('.fm-faixa').animate([{ clipPath: 'inset(0 50% 0 50%)', opacity: 0 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: 380, delay: depois, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
    f.querySelectorAll('.fm-placar tr').forEach((tr, i) => tr.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: depois + 500 + i * 70, easing: 'ease-out', fill: 'backwards' }));
    f.querySelectorAll('.fm-rodape, .fm-bts').forEach(x => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: depois + 1100, fill: 'backwards' }));
  }
  /* v170: o fim da mesa de 3 ou 4 (refeito): à esquerda, o retrato na parede de quem ganhou; à direita, a palavra grande, a ordem
     de chegada com quem tirou cada um, e três destaques da partida (sem tabela de números) */
  function destaques4() {
    const L = S.jogadores, est = P => (S.est || {})[P.id] || {}, meu = P => P.id === EU, curto = P => P.nome.split(/[ ,]/)[0], alvo = P => meu(P) ? 'você' : curto(P);
    const maior = f => { const M = L.map(P => [P, f(P)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); return M.length && (M.length < 2 || M[0][1] > M[1][1]) ? M[0] : null; };
    const tirou = P => (S.saidas || []).filter(s => s.por === P.id).length, cand = [];
    let m;
    if ((m = maior(P => tirou(P) > 1 ? tirou(P) : 0))) cand.push(['O fim da paciência', m[0], `tirou ${m[1]} pessoas do jogo`]);
    if ((m = maior(P => (P.golpeMax || {}).n || 0))) cand.push(['Mão mais pesada', m[0], `tirou ${m[1]} de ${alvo(J(m[0].golpeMax.em))} num golpe só`]);
    if ((m = maior(P => est(P).sofrido || 0))) cand.push(['Saco de pancada', m[0], `perdeu ${m[1]} de Paciência no total`]);
    if ((m = maior(P => (est(P).sincros || 0) > 1 ? est(P).sincros : 0))) cand.push(['Melhor em dupla', m[0], `fez ${m[1]} Sincros`]);
    if ((m = maior(P => (est(P).invocou || 0) > 2 ? est(P).invocou : 0))) cand.push(['Casa cheia', m[0], `chamou ${m[1]} Personagens`]);
    if ((m = maior(P => (est(P).ativou || 0) > 2 ? est(P).ativou : 0))) cand.push(['Cheio de truques', m[0], `ativou ${m[1]} cartas`]);
    // três no máximo, e de preferência uma pessoa diferente em cada
    const sai = []; for (const c of cand) if (sai.length < 3 && !sai.some(x => x[1] === c[1])) sai.push(c);
    for (const c of cand) if (sai.length < 3 && !sai.includes(c)) sai.push(c);
    return sai;
  }
  const quadro4 = (P, jeito) => { const q = semAcento4(P.nome), a = [cfg.mundo === 'fantasia' ? `${q}-${jeito}` : `casa-${q}-${jeito}`, `${q}-${jeito}`].find(x => (window.REACOES || []).includes(x)); return a ? `<img src="reacoes/${a}.jpg?v=${window.CAMPOS_V || 1}" alt="">` : perfil(P, jeito); };
  const semAcento4 = n => n.split(/[ ,]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  async function fim4(V, venci, ordem, saidas) {
    if (IM) IM.climax();
    ataqueHist.letal = false;
    await new Promise(r => setTimeout(r, 700));
    const H = V || ordem[0], titulo = venci ? 'VITÓRIA' : V || eu().fora ? 'DERROTA' : 'FIM DE JOGO', cor = venci ? '#ffd45a' : V || eu().fora ? '#ff7a6b' : '#f3e0b2', min = Math.max(1, Math.round((performance.now() - t0Duelo) / 60000));
    const curto = P => esc(P.nome.split(/[ ,]/)[0]), nome = P => P.id === EU ? 'Você' : curto(P);
    const como = P => {
      const x = saidas.find(y => y.id === P.id);
      if (!x) return P === V ? 'aguentou até o fim' : `parou com ${Math.max(0, P.paciencia)} de Paciência`;
      return `saiu na rodada ${x.volta}${x.por != null ? `, ${x.por === EU ? 'no seu golpe' : 'no golpe de ' + curto(J(x.por))}` : ''}`;
    };
    const um = (P, i) => `<li class="${P === V ? 'venceu' : ''}${P.id === EU ? ' eu' : ''}" style="--cor:${COR[P.nome]}"><em>${i + 1}º</em><span class="av">${quadro4(P, P === V || !P.fora ? 'vitoria' : 'dor')}</span><div><b>${nome(P)}</b><small>${como(P)}</small></div>${P === V ? ic('coroa', 'f4-coroa') : ''}</li>`;
    const D = destaques4();
    abrirCamada(`<div class="fim-md fim-4${venci ? ' venci' : ''}" style="--cor:${cor};--dono:${COR[H.nome]}">
      <div class="f4">
        <figure class="f4-quadro"><div class="f4-foto">${quadro4(H, 'vitoria')}</div><figcaption><small>${V ? 'Quem mais aguentou' : 'Terminou na frente'}</small><b>${curto(H)}</b></figcaption></figure>
        <div class="f4-lado">
          <h2 class="fm-titulo">${[...titulo].map(ch => ch === ' ' ? '<span class="esp"> </span>' : `<span>${ch}</span>`).join('')}</h2>
          <p class="f4-frase">${venci ? 'A família toda perdeu a paciência antes de você.' : V ? `${curto(V)} foi quem mais aguentou.` : 'O duelo acabou.'}</p>
          <ol class="f4-ordem">${ordem.map(um).join('')}</ol>
        </div>
        ${D.length ? `<div class="f4-dest">${D.map(([t, P, x]) => `<div style="--cor:${COR[P.nome]}"><span class="av">${perfil(P)}</span><p><small>${t}</small><b>${nome(P)}</b><i>${esc(x)}</i></p></div>`).join('')}</div>` : ''}
        <footer class="f4-pe"><p class="fm-rodape">${S.volta} rodada${S.volta > 1 ? 's' : ''} em ${min} min</p>
          <div class="fm-bts"><button class="bt forte" data-c="denovo">Jogar de novo</button><button class="bt" data-c="opcoes">Mudar as opções</button></div></footer>
      </div></div>`, false);
    const f = document.querySelector('.fim-md'); if (!f) return;
    const entra = (q, quadros, op) => f.querySelectorAll(q).forEach((x, i) => x.animate(quadros, { duration: 420, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards', ...op, delay: (op.delay || 0) + i * (op.passo || 0) }));
    f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); som.choque && som.choque(true);
    entra('.f4-quadro', [{ opacity: 0, transform: 'translateX(-60px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 120 });
    entra('.fm-titulo span:not(.esp)', [{ opacity: 0, transform: 'scale(1.7)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 380, passo: 45 });
    const d = 480 + titulo.length * 45;
    entra('.f4-frase', [{ opacity: 0 }, { opacity: 1 }], { delay: d });
    entra('.f4-ordem li', [{ opacity: 0, transform: 'translateX(46px)' }, { opacity: 1, transform: 'none' }], { delay: d + 120, passo: 110 });
    entra('.f4-dest > div', [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { delay: d + 700, passo: 120 });
    entra('.f4-pe', [{ opacity: 0 }, { opacity: 1 }], { delay: d + 1000 });
  }
  async function cenaFimHist(V) {
    if (!V) return;
    const P = S.jogadores.find(Q => Q !== V), corpos = [naCena(V, 'vitoria'), P && naCena(P, 'dor')].filter(Boolean);
    if (corpos.length) await cenaHist({ corpos, titulo: `${V.nome.split(/[ ,]/)[0]} venceu!`, texto: S.historia && S.historia.titulo || '', ms: 3300, segura: true });
  }
  function cenaFim(V) {
    return; // a cena do fim é só do capítulo (cenaFimHist)
    if (!hist() || !V || S.historia) return;
    const P = S.jogadores.find(Q => Q !== V);
    const a = corpoDe(V, 'vitoria'), b = P && corpoDe(P, 'dor');
    const corpos = []; if (a) corpos.push({ arte: a, lado: V.id === EU ? 'esq' : 'dir' }); if (b) corpos.push({ arte: b, lado: V.id === EU ? 'dir' : 'esq' });
    if (corpos.length) cenaHist({ corpos, titulo: `${V.nome.split(/[ ,]/)[0]} venceu!`, texto: S.historia && S.historia.titulo || '', ms: 4200 });
  }
  async function rolarDados() {
    await cenaAbertura();
    if (hist() && IM) await IM.apresentar();
    const d = document.createElement('div');
    d.className = 'dados';
    if (hist()) { d.classList.add('dd-hist'); const e = getComputedStyle(mesa); for (const v of ['--pl-a', '--pl-b', '--pl-c', '--pl-fio']) d.style.setProperty(v, e.getPropertyValue(v)); } // v162: a caixa dos dados na moldura da mesa
    d.innerHTML = `<div class="dd-caixa"><h2>Quem começa?</h2><p>Cada um rola um dado. Quem tirar mais começa.</p>
      <div class="dd-lista">${S.jogadores.map(P => `<div class="dd-j" data-j="${P.id}" style="--cor:${COR[P.nome]}"><span class="av">${IM && IM.retrato(P) || av(P.nome)}</span><b>${P.id === EU ? 'Você' : esc(P.nome)}</b><div class="dado"></div></div>`).join('')}</div>
      <button class="btn-grande" data-rolar>Rolar o dado</button></div>`;
    d.querySelectorAll('.dado').forEach(el => faceDado(el, 1 + Math.floor(Math.random() * 6)));
    camada.append(d);
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    const bt = d.querySelector('[data-rolar]'), txt = d.querySelector('p');
    await new Promise(res => { bt.onclick = res; setTimeout(res, 9000); });
    bt.disabled = true; bt.style.visibility = 'hidden';
    let quem = [...S.jogadores];
    const linha = P => d.querySelector(`.dd-j[data-j="${P.id}"]`);
    for (;;) {
      som.chacoalho(quem.length);
      // no Modo História (1x1) os dois dados nunca saem iguais: sem a rolada de desempate logo no começo
      let fs = [];
      if (S.historia && quem.length === 2) { const a = 1 + Math.floor(sorte() * 6); let b = 1 + Math.floor(sorte() * 5); if (b >= a) b++; fs = [a, b]; }
      const v = await Promise.all(quem.map((P, i) => rolarUm(linha(P).querySelector('.dado'), fs[i])));
      const max = Math.max(...v), top = quem.filter((P, i) => v[i] === max);
      quem.forEach((P, i) => linha(P).classList.add(v[i] === max ? 'ganhou' : 'perdeu'));
      if (top.length === 1) { quem = top; break; }
      txt.textContent = `Empate no ${max}! ${top.map(P => P.id === EU ? 'Você' : P.nome).join(' e ')} rolam de novo.`;
      await new Promise(r => setTimeout(r, 1100));
      quem = top;
    }
    const V = quem[0];
    txt.innerHTML = `<b>${V.id === EU ? 'Você começa!' : esc(V.nome) + ' começa!'}</b>`;
    S.inicio = S.vez = V.id;
    log(`Dado: ${V.nome} tirou mais e começa.`);
    await new Promise(r => setTimeout(r, 1400 * Math.sqrt(R())));
    await acabou(d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 }));
    d.remove();
  }

  /* fim de partida: o campeão no meio, com a foto, confete nas cores da família e a classificação de quem saiu quando */
  function fimDeJogo() {
    S.fim = true;
    som.musica.esquecer();
    S.ui = { botoes: [] };
    if (REDE.host) mandarSala();
    // a revanche chegou enquanto este celular ainda terminava o duelo: começa logo depois do placar
    if (REDE.pendente) { const p = REDE.pendente; setTimeout(() => { REDE.pendente = null; comecarOnline(p.m); p.fila.forEach(chegouJogo); }, 2500); }
    render();
    const v = vivos(), V = v.length === 1 ? v[0] : null;
    const venci = V && V.id === EU;
    cenaFim(V);
    if (S.historia && V) sessionStorage.setItem('duelo-historia-resultado', JSON.stringify({ cap: S.historia.cap, venceu: V.nome, lado: V.lado, quando: S.historia.quando, campanha: S.historia.campanha,
      r: { paciencia: eu().paciencia, rodadas: S.volta, est: { ...((S.est || {})[EU] || {}) }, golpe: eu().maiorGolpe || 0, termo: S.termo ? S.termo.n : null, controle: !!S.termo && S.termo.dono === EU } })); // v163: o resumo conta as estrelas do capítulo
    (venci ? som.vitoria : som.derrota)();
    const saidas = S.saidas || [];
    const ordem = [...(V ? [V] : [...v].sort((a, b) => b.paciencia - a.paciencia)), ...saidas.slice().reverse().map(s => J(s.id))].filter((x, i, a) => x && a.indexOf(x) === i);
    const nome = P => P.id === EU ? 'Você' : esc(P.nome);
    const linha = (P, i) => {
      const s = saidas.find(x => x.id === P.id);
      return `<li style="--cor:${COR[P.nome]};--i:${i}"><em>${i + 1}º</em><span class="av">${av(P.nome)}</span><b>${nome(P)}</b><small>${s ? `saiu na rodada ${s.volta}` : `${Math.max(0, P.paciencia)} de Paciência`}</small></li>`;
    };
    const titulo = venci ? 'Você venceu!' : V ? `${esc(V.nome)} venceu!` : 'Fim de jogo';
    const sub = S.historia && V ? (V.lado === 'bem' ? 'O lado do bem venceu. A história segue o caminho dos heróis.' : 'O lado do mal venceu. A história toma o caminho sombrio.')
      : venci ? 'A família toda perdeu a paciência antes de você.' : eu().fora ? 'Você perdeu a paciência.' : '';
    const md = S.maiorDano;
    if (hist() && S.historia) return fimHist(V, venci);
    if (quatro()) return fim4(V, venci, ordem, saidas);
    // como no Master Duel: primeiro o letreiro grande (VITÓRIA! / DERROTA) em cima da mesa, depois o placar
    const painel = () => {
    abrirCamada(`<div class="fundo-escuro fim${venci ? ' venci' : ''}">
      <div class="fim-luz" style="--cor:${V ? COR[V.nome] : '#888'}"></div>
      ${V ? `<div class="fim-campeao" style="--cor:${COR[V.nome]}"><i class="fim-coroa">${ic('coroa')}</i><span class="av">${av(V.nome)}</span></div>` : ''}
      <h2>${titulo}</h2>${sub ? `<p>${sub}</p>` : ''}
      <ol class="fim-lista">${ordem.map(linha).join('')}</ol>
      <p class="fim-numeros">${S.volta} rodada${S.volta > 1 ? 's' : ''}${md ? ` · maior pancada: −${md.n} em ${md.id === EU ? 'você' : esc(md.nome)}` : ''}</p>
      <div class="zoom-bts">${S.historia ? '<button class="bt forte" data-c="historia">Continuar a história</button><button class="bt" data-c="denovo">Duelar de novo</button>'
        : !REDE.on ? '<button class="bt forte" data-c="denovo">Jogar de novo</button><button class="bt" data-c="opcoes">Mudar as opções</button>'
        : REDE.host ? '<button class="bt forte" data-c="revanche">Revanche</button><button class="bt" data-c="opcoes">Sair da sala</button>'
        : '<p class="fim-espera">Quem criou a sala pode pedir revanche.</p><button class="bt" data-c="opcoes">Sair da sala</button>'}</div>
    </div>`, false);
    const f = document.querySelector('.fim');
    if (!f) return;
    const camp = f.querySelector('.fim-campeao');
    if (camp) camp.animate([{ transform: 'scale(.2) translateY(60px)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: .6 }, { transform: 'scale(1)' }], { duration: 700, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
    f.querySelector('h2').animate([{ transform: 'scale(1.8)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, delay: 380, easing: 'cubic-bezier(.2,.9,.3,1.3)', fill: 'backwards' });
    // confete só quando você ganha (perder já dói)
    if (venci) {
      const cores = Object.values(COR).concat('#f3e9da', '#e6c48a');
      for (let k = 0; k < 90; k++) {
        const x = Math.random() * VW(), d = 1800 + Math.random() * 1800, w = 5 + Math.random() * 6, dx = (Math.random() - .5) * 160, gira = (Math.random() - .5) * 900;
        fx('confete', [{ transform: `translate(${x}px,-20px) rotate(0deg)`, opacity: 1 }, { transform: `translate(${x + dx}px,${VH() + 30}px) rotate(${gira}deg)`, opacity: .9 }],
          { duration: d, delay: 300 + Math.random() * 1200, easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'backwards' }, `width:${w}px;height:${w * .45}px;background:${cores[k % cores.length]}`);
      }
    }
    };
    letreiro(venci ? 'Vitória!' : V || eu().fora ? 'Derrota' : 'Fim de jogo', 'junta', venci ? '#ffd45a' : V || eu().fora ? '#ff5d6c' : '#ffffff', true).then(painel, painel);
  }

  function mostrarErro(e) {
    abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>Ops, deu um erro</h3><p style="color:var(--txt2);font-size:13px">${esc(e && e.message || e)}</p>
      ${REDE.on ? '' : '<button class="bt forte" data-c="denovo">Recomeçar</button>'}<button class="bt" data-c="opcoes">${REDE.on ? 'Sair da sala' : 'Opções'}</button></div></div>`, false);
  }

  /* ================= sobreposições ================= */
  // de onde veio o toque: a carta ampliada sai dali voando e volta para lá ao fechar
  let toque = { el: null, t: 0 };
  addEventListener('pointerdown', e => { toque = { el: e.target.closest('.carta, [data-gal], [data-ver]'), t: Date.now() }; }, true);
  const origemDoToque = () => toque.el && toque.el.isConnected && Date.now() - toque.t < 1500 ? toque.el : null;
  // onde a carta está de verdade: centro, largura sem o giro e o ângulo (as cartas da mão ficam inclinadas no leque)
  function rectOrigem(o) {
    const k = o.matches('.carta') ? o : o.querySelector('.carta') || o, c = k.querySelector('.in') || k;
    const b = c.getBoundingClientRect();
    let ang = 0, w = c.offsetWidth, h = c.offsetHeight, e = c, esc = 1;
    for (; e && e !== document.body; e = e.parentElement) {
      const tf = getComputedStyle(e).transform;
      if (tf && tf !== 'none') { const m = new DOMMatrix(tf); if (!m.is2D) continue; ang += Math.atan2(m.b, m.a); esc *= Math.hypot(m.a, m.b); }
    }
    ang = Math.atan2(Math.sin(ang), Math.cos(ang)); // entre -180° e 180°: nunca dá a volta inteira
    w = w * esc || b.width; h = h * esc || b.height;
    return { left: b.left + b.width / 2 - w / 2, top: b.top + b.height / 2 - h / 2, width: w, height: h, ang: ang * 180 / Math.PI };
  }
  function deOndeVem(z, r0) {
    const r = z.getBoundingClientRect();
    return `translate(${r0.left + r0.width / 2 - (r.left + r.width / 2)}px,${r0.top + r0.height / 2 - (r.top + r.height / 2)}px) rotate(${(r0.ang || 0).toFixed(2)}deg) scale(${r0.width / r.width})`;
  }
  let origemFixa = null; // a carta ampliada da mesa: de onde saiu e qual é (para escondê-la enquanto está no meio)
  function abrirCamada(html, fechaFora = true) {
    const fixa = origemFixa; origemFixa = null;
    const veioDe = fixa ? null : origemDoToque(), r0 = fixa ? fixa.r : veioDe && rectOrigem(veioDe);
    fecharCamada();
    const d = document.createElement('div');
    d.className = 'sobre';
    if (S && hist()) { d.classList.add('hist-pc'); d.dataset.lugar = mesa.dataset.lugar || ''; } // v161: as janelas do duelo usam a moldura da mesa
    d.innerHTML = html;
    d.dataset.fecha = fechaFora ? '1' : '';
    if (S && hist()) requestAnimationFrame(nitidez); // v171: Cemitério, baralho extra e escolhas com a arte nítida
    { const pn = fechaFora && d.classList.contains('hist-pc') && d.querySelector('.fundo-escuro > .painel'); if (pn) { const x = document.createElement('button'); x.className = 'x-hist'; x.dataset.c = 'fechar'; x.setAttribute('aria-label', 'Fechar'); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'; pn.prepend(x); } }
    camada.append(d);
    const fundo = d.firstElementChild, z = d.querySelector('.z-zoom');
    if (!z) { fundo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); return; }
    som.abrir();
    // a carta "sai" da mesa: a original fica escondida até a ampliada voltar para o lugar
    const fonte = fixa ? elDe(S.todas.get(fixa.uid)) : veioDe;
    if (fonte && fonte.closest('.mesa')) { fonte.style.visibility = 'hidden'; d.fonte = fixa ? fixa.uid : null; d.fonteEl = fonte; }
    // o fundo escurece devagar enquanto a carta cresce (a carta não esmaece: ela vem inteira)
    fundo.style.background = 'transparent';
    const escuro = d.ownerDocument.createElement('div');
    escuro.className = 'z-escuro';
    fundo.prepend(escuro);
    // escurece a tela inteira logo no começo (devagar, as laterais claras da toalha ficavam aparecendo enquanto a carta crescia)
    escuro.animate([{ opacity: 0 }, { opacity: .85, offset: .5 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    // a carta sai de onde você tocou e para grande no meio (com um leve "quique")
    const de = r0 && r0.width ? deOndeVem(z, r0) : 'translateY(40px) scale(.6)';
    d.origem = r0 && r0.width ? r0 : null;
    z.animate([
      { transform: de, opacity: r0 ? 1 : 0 },
      { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.3,.65,.25,1)' });
    d.querySelectorAll('.zoom-acoes, .zoom-bts, .gal-info').forEach((b, k) => b.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 200, delay: 120 + k * 40, easing: 'ease-out', fill: 'backwards' }));
  }
  // fechar a carta ampliada: ela volta voando para o lugar de onde veio
  // o botão afunda e volta antes da ação acontecer (senão ele some antes de dar para ver o toque)
  function apertar(el, fn) {
    if (el.dataset.apertando) return;
    el.dataset.apertando = '1';
    som.clique && som.clique();
    el.classList.add('apertado');
    setTimeout(fn, 120);
  }
  function fecharZoom() {
    // carta aberta a partir do Cemitério ou do campo ampliado: tocar fora volta para lá (sem botão "Voltar")
    const fe = camada.querySelector('.fundo-escuro[data-volta]');
    if (fe && S) { const P = J(+fe.dataset.jog); if (fe.dataset.volta === 'campo') verCampo(P); else verCemiterio(P); return; }
    const d = camada.querySelector('.sobre'), z = d && d.querySelector('.z-zoom');
    if (!z || d.saindo) { fecharCamada(); return; }
    d.saindo = true;
    som.fechar();
    // a carta da mão desce de volta para o lugar normal (não fica levantada); a ampliada voa direto para lá
    if (S && d.fonte && S.ui.sel === d.fonte) {
      S.ui.sel = null; render();
      const nova = elDe(S.todas.get(d.fonte));
      if (nova) { nova.getAnimations({ subtree: true }).forEach(x => x.cancel()); nova.style.visibility = 'hidden'; }
    }
    const alvo = d.fonte && S ? elDe(S.todas.get(d.fonte)) : d.fonteEl;
    const rAlvo = alvo && alvo.isConnected ? rectOrigem(alvo) : d.origem;
    const para = rAlvo && rAlvo.width ? deOndeVem(z, rAlvo) : 'translateY(30px) scale(.7)';
    d.querySelectorAll('.zoom-acoes, .zoom-bts, .gal-info').forEach(b => b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }));
    const fim = () => { if (alvo) alvo.style.visibility = ''; if (d.fonteEl) d.fonteEl.style.visibility = ''; d.remove(); };
    const escuro = d.querySelector('.z-escuro');
    if (escuro) escuro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
    z.animate([{ transform: 'none' }, { transform: para, opacity: rAlvo ? 1 : 0, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.4))' }], { duration: 420, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' })
      .finished.then(fim, fim);
  }
  // tocar na arte da carta grande: mostra a imagem inteira, sem cortes
  function verArte(src) {
    const d = document.createElement('div');
    d.className = 'ver-arte';
    d.innerHTML = `<img src="${src}" alt=""><small>Toque para voltar</small>`;
    d.addEventListener('click', ev => { ev.stopPropagation(); d.remove(); });
    document.body.append(d);
  }
  function fecharCamada() {
    camada.querySelectorAll('.sobre').forEach(x => { if (x.fonteEl) x.fonteEl.style.visibility = ''; x.remove(); });
    mesa.querySelectorAll('.carta[style*="visibility: hidden"]').forEach(e => { e.style.visibility = ''; });
  }

  function zoom(c, volta) {
    const daMao = c.dono === EU && local(c) === 'mao';
    const o = origemDoToque() || elDe(c), r0 = o && rectOrigem(o);
    if (pc() && volta == null && !lendo()) {
      S.ui.sel = daMao ? c.uid : null;
      mesa.querySelectorAll('.mao .carta.sel').forEach(e => e.classList.remove('sel'));
      if (daMao && o && o.closest) { const e = o.closest('.carta'); if (e) e.classList.add('sel'); }
      mesa.classList.toggle('tem-sel', hist() && !!S.ui.sel);
    } else if (S.ui.sel !== (daMao ? c.uid : null)) { S.ui.sel = daMao ? c.uid : null; render(); }
    origemFixa = { r: r0, uid: c.uid };
    const L = c.dono === EU && S.vez === EU && !S.ui.ocupado && !S.fim && !S.ui.solta && ['monstros', 'fundo', 'mao'].includes(local(c)) ? acoesHumano(c).filter(a => !a.off) : [];
    S.ui.zoomBts = L.map(a => a.fn);
    // computador: como no Master Duel, os botões aparecem em cima da carta (a carta grande já está no leitor)
    if (pc() && volta == null && !lendo()) {
      origemFixa = null;
      leitorUid = c.uid; querFlut = c.uid; lerCarta(c.uid, r0);
      som.abrir();
      if (L.length) acoesFlut(c, L, true); else fecharCamada();
      return;
    }
    abrirCamada(`<div class="fundo-escuro"${volta != null ? ` data-volta="campo" data-jog="${volta}"` : ''}>${htmlCarta(c, { cls: 'z-zoom', solta: true })}
      ${L.length ? `<div class="zoom-acoes">${L.map((a, i) => a.tit ? `<button class="bt z-op ${a.cls || ''}" data-zb="${i}"><span class="z-ic">${a.ico === 'baixar' ? '<i class="mini-verso"></i>' : ic(a.ico)}</span><span class="z-tx"><b>${a.tit}</b><small>${esc(a.sub || '')}</small></span></button>` : `<button class="bt ${a.cls || ''}" data-zb="${i}">${a.rot}</button>`).join('')}</div>` : ''}</div>`);
  }
  function acoesFlut(c, L, mudo = false, parado = false) {
    fecharCamada();
    const el = elDe(c);
    if (!el) return;
    const daMao = local(c) === 'mao';
    const d = document.createElement('div');
    d.className = 'sobre flut';
    d.dataset.uid = c.uid;
    d.jeito = c.uid + L.map(a => (a.tit || a.rot) + (a.qual || '') + (a.cls || '')).join('|');
    d.innerHTML = `<div class="acoes-flut">${L.map((a, i) => {
      const ico = a.ico ? (a.ico === 'baixar' ? VERSO_IC : ic(a.ico)) : '';
      const svg = !a.tit && (/<svg[\s\S]*?<\/svg>/.exec(a.rot) || [ic('raio')])[0];
      const rot = a.tit ? `<span class="af-ic">${ico}</span><b>${esc(a.tit)}${a.qual && hist() ? `<small>${esc(a.qual.split(',')[0])}</small>` : ''}</b>` : `<span class="af-ic">${svg}</span><b>${a.rot.replace(/<svg[\s\S]*?<\/svg>/, '').replace(/<[^>]+>/g, '').trim()}</b>`;
      return `<button class="af ${a.cls && /especial|casar/.test(a.cls) ? 'especial' : ''}" data-zb="${i}" title="${esc(a.sub || '')}">${rot}</button>`;
    }).join('')}</div>`;
    camada.append(d);
    posFlut();
    if (!mudo) (hist() ? som.menu : som.abrir)();
    if (!parado) d.querySelectorAll('.af').forEach((b, k) => b.animate([{ opacity: 0, transform: 'translateY(12px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: k * 45, easing: 'cubic-bezier(.2,.9,.3,1.3)', fill: 'backwards' }));
  }
  // fecha os botões em cima da carta e a carta grande do leitor (computador)
  // os botões ficam em cima da carta (a da mão, já levantada); refeito a cada desenho da mesa
  function posFlut() {
    const f = camada.querySelector('.sobre.flut'), b = f && f.firstElementChild;
    if (!b || !S) return;
    const el = elDe(S.todas.get(f.dataset.uid));
    if (!el) { f.remove(); return; }
    const r = el.getBoundingClientRect(), daMao = !!el.closest('.mao'), mw = parseFloat(mesa.style.getPropertyValue('--mw')) || 120;
    const topo = daMao ? (hist() ? r.top - mw * .74 - r.height * .1 - 2 : r.top - mw * .42 - r.height * .04) : r.top;
    b.style.left = (r.left + r.width / 2).toFixed(1) + 'px';
    b.style.top = (topo - 12).toFixed(1) + 'px';
    if (hist()) { // v171: com muitas opções, o menu quebra em linhas e não cobre o painel da carta
      const lt = mesa.querySelector(':scope > .leitor.aberto'), esq = lt ? Math.max(12, lt.getBoundingClientRect().right + 14) : 12, larg = Math.min(b.childElementCount * 132, VW() - esq - 12, 660);
      b.style.width = b.childElementCount > 3 ? larg + 'px' : ''; b.classList.toggle('quebra', b.childElementCount > 3);
      const w = b.offsetWidth, cx = r.left + r.width / 2; b.style.left = Math.max(esq + w / 2, Math.min(VW() - 12 - w / 2, cx)).toFixed(1) + 'px';
    }
  }
  /* v169: o menu em cima da carta continua de pé enquanto a mesa se redesenha (jogada dos outros, efeito terminando). Se a
     carta foi escolhida na hora em que não dava para agir, ele aparece assim que der; só some se a ação deixar de existir */
  let querFlut = null;
  const acoesAgora = c => c && c.dono === EU && S.vez === EU && !S.ui.ocupado && !S.fim && !S.ui.solta && !S.ui.escolha && !S.ui.resposta && !S.ui.descarte && ['monstros', 'fundo', 'mao'].includes(local(c)) ? acoesHumano(c).filter(a => !a.off) : [];
  function manterFlut() {
    const f = camada.querySelector('.sobre.flut'), c = querFlut && S.todas.get(querFlut);
    if (!c) { if (f) f.remove(); return; }
    const L = acoesAgora(c), jeito = c.uid + L.map(a => (a.tit || a.rot) + (a.qual || '') + (a.cls || '')).join('|');
    if (!L.length) { if (f) f.remove(); return; }
    if (!f && camada.querySelector('.sobre')) return; // tem uma janela aberta por cima
    S.ui.zoomBts = L.map(a => a.fn);
    if (f && f.jeito === jeito) { posFlut(); return; }
    acoesFlut(c, L, true, !!f);
  }
  const fecharFlut = () => {
    querFlut = null;
    const f = camada.querySelector('.sobre.flut'), lt = leitorUid;
    if (!f && !lt) return false;
    if (f) f.remove();
    if (lt) { leitorUid = null; lerCarta(null); }
    if (S && S.ui.sel) { S.ui.sel = null; mesa.querySelectorAll('.mao .carta.sel').forEach(e => e.classList.remove('sel')); }
    mesa.classList.remove('tem-sel');
    return true;
  };
  addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    // v162: no computador, Esc fecha a arte, a carta aberta ou a janela que estiver por cima; sem nenhuma delas, solta a carta escolhida
    const arte = document.querySelector('.ver-arte'); if (arte && pc()) { arte.remove(); return; }
    if (pc() && camada.querySelector('.sobre[data-fecha="1"]:not(.flut)')) { fecharZoom(); return; }
    if (quatro() && S.ui && S.ui.escolha && mesa.querySelector('.dica.escolha [data-acao="cancelar"]')) { S.ui.escolha.res(null); return; } // v167
    fecharFlut();
  });

  // o Cartório: as fusões que você pode fazer (as que estão no campo aparecem como "casados")
  function verCartorio(P) {
    const todas = [...S.todas.values()].filter(c => c.fusao && c.casa === P.id);
    abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>${ic('amor')} Cartório</h3>
      <p class="dica-pq">Na sua vez, com os noivos para cima no campo, toque num deles e em Casar. A fusão entra no lugar dele, não ataca no turno em que entra e, quando sai, volta para cá.</p>
      <div class="grade-cartas">${todas.map(c => `<div data-ver="${c.uid}">${htmlCarta(c, { solta: true })}<small class="cart-mat">${local(c) === 'cartorio' ? c.materiais.map(L => esc(L.join(' ou '))).join(' + ') : 'Casados: no campo'}</small></div>`).join('')}</div></div></div>`);
  }
  // o baralho extra do Modo História: as Sincros que você pode fazer
  function verExtra(P) {
    if (P.id !== EU) { flutuar(mesa.querySelector(`[data-acao="extra"][data-jog="${P.id}"]`), `${(P.extra || []).length + (P.cartorio || []).length} no baralho extra`, 'info'); return; }
    const todas = [...S.todas.values()].filter(c => (c.sincro || c.fusao) && ((P.extra || []).includes(c) || (P.cartorio || []).includes(c) || (c.casa || c.dono) === P.id));
    const disp = c => (P.extra || []).includes(c) || (P.cartorio || []).includes(c), livre = S.vez === EU && !S.ui.ocupado && !S.fim, prontas = livre ? extraPronto(P) : [];
    // cópias iguais viram uma só, com a quantidade
    const grupo = L => { const G = []; for (const c of L) { const g = G.find(x => x.c.id === c.id && x.onde === (disp(c) ? '' : local(c))); if (g) g.n++; else G.push({ c, n: 1, onde: disp(c) ? '' : local(c) }); } return G; };
    const G = grupo(todas), rank = g => prontas.some(F => F.id === g.c.id) && !g.onde ? 0 : g.onde ? 2 : 1;
    G.forEach(g => { if (!rank(g)) g.c = prontas.find(F => F.id === g.c.id); }); G.sort((a, b) => rank(a) - rank(b) || b.c.nivel - a.c.nivel);
    const pede = c => c.sincro ? c.juntos ? `${c.pede.join(' + ')} no campo, de qualquer estrela` : `${c.pede ? c.pede.join(' + ') + ',' : '2 Personagens'} de ${c.nivel} estrela${c.nivel > 1 ? 's' : ''}` : c.materiais.map(L => L.join(' ou ')).join(' + ');
    const quem = (c, C) => C.length === 1 ? `Com ${C[0].map(nomeCurto).join(' + ')}` : 'Escolha quem vai';
    const cartao = g => { const r = rank(g); return `<button class="xt-c${r ? r === 2 ? ' ja-saiu' : ' falta' : ' pronta'}" data-xt="${g.c.uid}">${htmlCarta(g.c, { solta: true })}${g.n > 1 ? `<i class="xt-n">${g.n}x</i>` : ''}<small>${esc(!r ? quem(g.c, combosExtra(P, g.c)) : r === 2 ? (g.onde === 'cemiterio' ? 'No Cemitério: não volta' : 'Já está no campo') : pede(g.c))}</small></button>`; };
    const bloco = (tit, r) => { const L = G.filter(g => rank(g) === r); return L.length ? `<h4>${tit}</h4><div class="xt-grade">${L.map(cartao).join('')}</div>` : ''; };
    if (!G.length) return abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>Baralho extra</h3><p class="dica-pq">Vazio.</p></div></div>`);
    abrirCamada(`<div class="fundo-escuro"><div class="painel xt"><h3>${ic('raio')} Baralho extra</h3><div class="xt-corpo"><div class="xt-lista">${bloco('Dá para fazer agora', 0)}${bloco(prontas.length ? 'Ainda falta gente' : 'O que você tem', 1)}${bloco('Já saíram', 2)}</div><aside class="xt-det"></aside></div></div></div>`);
    const cx = camada.querySelector('.xt'), det = cx.querySelector('.xt-det'); let F = null, C = [], sel = [];
    const mesmo = L => L.length === sel.length && L.every(m => sel.includes(m)), cabe = L => C.some(M => L.every(m => M.includes(m)));
    const rodape = () => { // quem vai: com uma combinação só, já vem marcada; com mais, a pessoa escolhe
      const r = det.querySelector('.xt-quem'); if (!r) return; const cand = P.monstros.filter(m => m && C.some(M => M.includes(m))), ok = C.some(mesmo), n = [...new Set(C.map(M => M.length))];
      r.innerHTML = `<h4>${C.length > 1 ? `Escolha quem vai <i>${sel.length} de ${n.length === 1 ? n[0] : Math.min(...n) + ' a ' + Math.max(...n)}</i>` : 'Quem vai'}</h4><div class="xt-mats">${cand.map(m => `<button class="xt-m${sel.includes(m) ? ' vai' : sel.length && !cabe([...sel, m]) ? ' nao' : ''}" data-xm="${m.uid}" aria-pressed="${sel.includes(m)}">${htmlCarta(m, { solta: true })}<small>${esc(nomeCurto(m))}<br>${atk(m)}/${def(m)}</small></button>`).join('')}</div>
        <button class="bt forte" data-xf ${ok ? '' : 'disabled'}>${F.sincro ? 'Fazer Sincro' : F.uniao ? 'Juntar' : 'Casar'}</button>`;
      nitidez();
    };
    const soma = M => M.reduce((n, m) => n + atk(m), 0), faz = () => { if (!C.some(mesmo)) return false; const X = F, M = [...sel]; fecharCamada(); acao(() => comando({ a: X.sincro ? 'sincro' : 'casar', c: X, mats: M })); return true; };
    let cl = ['', 0]; const duplo = k => { const t = performance.now(), d = cl[0] === k && t - cl[1] < 450; cl = d ? ['', 0] : [k, t]; return d; }; // dois cliques na carta já fazem
    const abre = uid => {
      F = S.todas.get(uid); C = prontas.includes(F) ? combosExtra(P, F) : []; sel = C.length ? [...[...C].sort((a, b) => soma(a) - soma(b))[0]] : []; // v172: já vem marcada a combinação mais fraca; dá para trocar
      cx.querySelectorAll('[data-xt]').forEach(b => b.classList.toggle('on', b.dataset.xt === uid));
      det.innerHTML = `<div class="xt-ficha">${fichaPc(F)}</div>${C.length ? '<div class="xt-quem"></div>' : `<p class="xt-falta">${esc(!disp(F) ? local(F) === 'cemiterio' ? 'Foi para o Cemitério: não volta.' : 'Já está no campo.' : livre && !S.batalha ? podeExtra(P, F) : `Precisa de ${pede(F)}. ${S.batalha ? 'Só fora da batalha.' : 'Só na sua vez.'}`)}</p>`}`;
      caberFicha(det); rodape(); nitidez();
    };
    cx.addEventListener('click', ev => {
      const o = ev.target.closest('[data-xt]'), m = ev.target.closest('[data-xm]'), f = ev.target.closest('[data-xf]');
      if (o) { if (duplo(o.dataset.xt) && F && F.uid === o.dataset.xt && faz()) return; som.menu(); return abre(o.dataset.xt); }
      if (m) { const c = S.todas.get(m.dataset.xm); if (duplo(m.dataset.xm)) { if (!sel.includes(c)) { sel = [...sel, c]; while (sel.length > 1 && !cabe(sel)) sel.shift(); } if (faz()) return; } som.menu(); if (sel.includes(c)) sel = sel.filter(x => x !== c); else { sel = [...sel, c]; while (sel.length > 1 && !cabe(sel)) sel.shift(); } return rodape(); }
      if (f) faz();
    });
    abre(G[0].c.uid);
  }
  function verCemiterio(P) {
    abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>${ic('cemiterio')} ${P.id === EU ? 'Seu Cemitério' : 'Cemitério de ' + esc(P.nome)} (${P.cemiterio.length})</h3>
      ${P.cemiterio.length ? `<div class="grade-cartas">${[...P.cemiterio].reverse().map(c => `<div data-ver="${c.uid}">${htmlCarta(c, { solta: true })}</div>`).join('')}</div><p class="dica-pq">${hist() ? 'Clique' : 'Toque'} numa carta para ver o efeito.</p>` : '<p style="color:var(--txt2)">Vazio.</p>'}</div></div>`);
  }
  // campo de um adversário ampliado: o mesmo campo da mesa, só que grande (como um zoom); tocar numa carta abre para ler
  /* v172 · mesa de 3 e 4 no computador: o campo do adversário aberto na tela inteira, com as cartas de pé e no tamanho de ler.
     O duelo espera enquanto ele está aberto. As setas passam para o próximo adversário; clicar numa carta abre ela inteira. */
  function verCampo4(P) {
    const V = outros(), k = V.indexOf(P), vz = d => V[(k + d + V.length) % V.length];
    const casa = c => !c ? '<div class="cp-casa"></div>' : `<div class="cp-casa${c.defesa ? ' def' : ''}">${c.moita ? `<div class="cp-c">${htmlCarta(c, { solta: true, virada: true, semPos: true })}</div>` : `<button class="cp-c" data-cp="${c.uid}">${htmlCarta(c, { solta: true, semPos: true })}</button>`}<small>${c.moita ? 'Virada' : c.tipo === 'parente' ? `<b class="${atk(c) > c.atk ? 'up' : atk(c) < c.atk ? 'down' : ''}">${atk(c)}</b> / <b class="${def(c) > c.def ? 'up' : def(c) < c.def ? 'down' : ''}">${def(c)}</b>${c.defesa ? ' · em defesa' : ''}` : esc(c.tipo === 'indireta' ? 'Indireta' : c.sub === 'lugar' ? 'Lugar' : c.sub === 'equip' ? 'Equipamento' : 'Truque')}</small>${marcasHist(c)}</div>`;
    abrirCamada(`<div class="fundo-escuro"><div class="painel cp" style="--cor:${COR[P.nome]}"><header><button class="cp-seta" data-cv="-1" aria-label="Campo de ${esc(vz(-1).nome)}">‹</button><span class="av">${av(P.nome)}</span><div><h3>Campo de ${esc(P.nome.split(/[ ,]/)[0])}</h3><p>${P.fora ? 'Saiu do jogo' : `${Math.max(0, P.paciencia)} de Paciência`} · ${P.mao.length} na mão · ${P.baralho.length} no baralho · ${P.cemiterio.length} no Cemitério</p></div><button class="cp-seta" data-cv="1" aria-label="Campo de ${esc(vz(1).nome)}">›</button></header>
      <div class="cp-campo"><div class="cp-l">${P.monstros.map(casa).join('')}</div><div class="cp-l">${P.fundo.map(casa).join('')}</div></div></div></div>`);
    const cx = camada.querySelector('.cp');
    cx.addEventListener('click', ev => {
      const s = ev.target.closest('[data-cv]'), c = ev.target.closest('[data-cp]');
      if (s) { som.menu(); verCampo4(vz(+s.dataset.cv)); return; }
      if (c) { ev.stopPropagation(); abrirCamada(`<div class="fundo-escuro" data-volta="campo" data-jog="${P.id}">${htmlCarta(S.todas.get(c.dataset.cp), { cls: 'z-zoom', solta: true })}</div>`); }
    });
  }
  function verCampo(P) {
    if (quatro()) return verCampo4(P);
    const orig = mesa.querySelector(`.op[data-jog="${P.id}"]`);
    if (!orig) return;
    const r = orig.getBoundingClientRect();
    abrirCamada(`<div class="fundo-escuro campo-zoom"><div class="cz-caixa ${orig.parentElement.className}"></div>
</div>`);
    const caixa = camada.querySelector('.cz-caixa');
    const cl = orig.cloneNode(true);
    cl.style.cssText += `;width:${r.width}px;height:${r.height}px;--ow:${getComputedStyle(orig).getPropertyValue('--ow')};--sw:${getComputedStyle(orig).getPropertyValue('--sw')}`;
    cl.querySelectorAll('.op-exp').forEach(b => { b.dataset.c = 'fechar'; b.innerHTML = ic('recolher'); });
    caixa.append(cl);
    const k = Math.min((VW() - 16) / r.width, (VH() * .78) / r.height);
    caixa.style.cssText = `width:${r.width * k}px;height:${r.height * k}px`;
    cl.style.transform = `scale(${k})`;
    cl.style.transformOrigin = '0 0';
    caixa.dataset.jog = P.id;
  }
  /* v130: histórico do Modo História como o registro do duelo do Master Duel: agrupado por turno (o mais novo em
     cima), cada turno com a cor e a foto de quem jogou, e a carta citada em miniatura (clique para abrir) */
  function verLogHist() {
    const meta = S.logMeta || [], nomes = [...S.todas.values()].filter(c => c.nome && c.nome.length > 3).sort((a, b) => b.nome.length - a.nome.length);
    const grupos = [];
    S.log.forEach((m, i) => {
      const k = meta[i] || { turno: 0, vez: null };
      let g = grupos[grupos.length - 1];
      if (!g || g.turno !== k.turno) grupos.push(g = { turno: k.turno, vez: k.vez, itens: [] });
      g.itens.push(m);
    });
    const carta = m => { const c = nomes.find(c => m.includes(c.nome)); return c && visivelPraMim(c) ? c : null; };
    const linha = m => {
      const c = carta(m), a = c && arteDe(c);
      const tipo = /perdeu \d+ de Paciência|saiu do jogo|ficou sem Paciência/.test(m) ? ' dano' : /recuperou/.test(m) ? ' cura' : /atacou/.test(m) ? ' ataque' : /ativou|Sincro|invocou|chamou/.test(m) ? ' jogada' : '';
      return `<li class="lh-i${tipo}">${a ? `<span class="lh-mini" data-ver="${c.uid}"><img src="${urlArte(a, false)}" alt=""></span>` : '<span class="lh-mini vazio"></span>'}<p>${esc(m)}</p></li>`;
    };
    const cab = g => {
      const P = g.turno > 0 && g.vez != null ? J(g.vez) : null;
      return P ? `<header style="--cor:${COR[P.nome]}"><span class="av">${perfil(P, 'calma')}</span><b>Turno ${g.turno}</b><small>${esc(P.nome.split(/[ ,]/)[0])}</small></header>` : `<header><b>Antes do duelo</b></header>`;
    };
    abrirCamada(`<div class="fundo-escuro"><div class="painel log-hist"><h3>Registro do duelo</h3>
      ${grupos.reverse().map(g => `<section class="lh-turno">${cab(g)}<ol>${g.itens.map(linha).join('')}</ol></section>`).join('')}</div></div>`);
  }
  function verLog() {
    if (hist()) return verLogHist();
    abrirCamada(`<div class="fundo-escuro"><div class="painel"><h3>O que aconteceu</h3><ol reversed>${[...S.log].reverse().map(m => `<li>${esc(m)}</li>`).join('')}</ol></div></div>`);
  }
  // v140: configurações do Modo História, como o menu do MD: seções (Duelo, Som, Tela) com controles de verdade
  function verMenuHist() {
    const seg = (k, ops, atual) => `<div class="cf-seg">${ops.map(([v, r]) => `<button class="${atual === v ? 'on' : ''}" data-c="cfg" data-k="${k}" data-v="${v}">${r}</button>`).join('')}</div>`;
    const deslize = (k, rot, ligado) => `<label class="cf-vol${ligado ? '' : ' mudo'}"><span>${rot}</span><input type="range" min="0" max="100" step="5" value="${cfg[k] ?? 100}" data-vol="${k}"><b>${cfg[k] ?? 100}</b></label>`;
    const chave = (c, rot, on, nota = '') => `<button class="cf-chave${on ? ' on' : ''}" data-c="${c}"><span>${rot}${nota ? `<small>${nota}</small>` : ''}</span><i></i></button>`;
    abrirCamada(`<div class="fundo-escuro"><div class="painel menu-painel cf-hist"><h3>Configurações</h3>
      <div class="cf-acoes">
        <button class="bt forte" data-c="fechar">${ic('play')} Continuar o duelo</button>
        ${S && eu() ? `<button class="bt" data-c="extra">${ic('raio')} Baralho extra</button>` : ''}
        ${S ? `<button class="bt" data-c="registro">${ic('livro')} Registro do duelo</button>` : ''}
        <button class="bt" data-c="denovo">${ic('refazer')} Recomeçar o duelo</button>
      </div>
      <div class="cf-cols"><section class="cf-sec"><h4>Duelo</h4>
        <div class="cf-linha"><span>Velocidade das animações</span>${seg('animHist', [['calmo', 'Calma'], ['normal', 'Normal'], ['rapido', 'Rápida']], cfg.animHist || 'normal')}</div>
        ${S && !S.historia ? '' : chave('cenas', 'Cenas da história no meio do duelo', cfg.cenasHist !== false, 'Na metade da Paciência e por um fio')}
        ${chave('faixagolpes', 'Faixa dos golpes especiais', cfg.faixaGolpes !== false, 'Entrada dos chefes, Sincros e golpe final')}
        ${S && !S.historia ? '' : chave('abertura', 'Abertura narrada do capítulo', cfg.aberturaHist !== false, 'Antes dos dados')}
        ${S && !S.historia ? '' : chave('apresenta', 'Apresentação cara a cara', cfg.apresentaHist !== false, 'Os dois se encaram antes dos dados')}
        ${chave('falas', 'Falas dos duelistas', cfg.falasHist !== false, 'Balões curtos junto do retrato')}
      </section>
      <div><section class="cf-sec"><h4>Som</h4>
        ${chave('som', 'Efeitos sonoros', cfg.som !== false)}
        ${deslize('volSom', 'Volume dos efeitos', cfg.som !== false)}
        ${chave('musica', 'Música', cfg.musica !== false)}
        ${deslize('volMusica', 'Volume da música', cfg.musica !== false)}
      </section>
      <section class="cf-sec"><h4>Tela</h4>
        ${chave('cenariovivo', 'Cenário vivo', cfg.cenarioVivo !== false, 'Fogo, névoa, poeira e folhas no fundo')}
        ${!noApp() && document.documentElement.requestFullscreen ? chave('telacheia', 'Tela cheia', !!document.fullscreenElement) : ''}
        <button class="cf-link" data-c="telapc">Usar a mesa do celular neste computador</button>
      </section></div></div>
      <div class="cf-acoes baixo">
        <button class="bt" data-c="opcoes">${ic('ajustes')} ${S && !S.historia ? 'Mudar as opções' : 'Voltar ao capítulo'}</button>
        <button class="bt" data-c="coletanea">${ic('livro')} Voltar para a Coletânea</button>
      </div></div></div>`);
  }
  function verMenu() {
    if (hist()) return verMenuHist();
    abrirCamada(`<div class="fundo-escuro"><div class="painel menu-painel"><h3>Menu</h3>
      <button class="bt" data-c="fechar">${ic('play')} Continuar</button>
      ${REDE.on ? '' : `<button class="bt" data-c="denovo">${ic('refazer')} Recomeçar o duelo</button>`}
      ${S && eu() && eu().cartorio ? `<button class="bt" data-c="cartorio">${ic('amor')} Cartório (fusões)</button>` : ''}
      ${S && S.nova && eu() ? `<button class="bt" data-c="extra">${ic('raio')} Baralho extra</button>` : ''}
      ${mouse_.matches && innerWidth >= 1000 ? `<button class="bt" data-c="telapc">${ic('girar')} Mesa ${cfg.telaPc === 'pc' ? 'do computador' : 'do celular'}</button>` : `<button class="bt" data-c="tela">${ic('girar')} Celular ${cfg.tela === 'deitado' ? 'deitado' : 'em pé'}</button>`}
      <button class="bt" data-c="som">${ic(cfg.som === false ? 'som-off' : 'som')} Sons ${cfg.som === false ? 'desligados' : 'ligados'}</button>
      <button class="bt" data-c="musica">${ic(cfg.musica === false ? 'som-off' : 'som')} Música ${cfg.musica === false ? 'desligada' : 'ligada'}</button>
      ${ehComputador() ? '' : `<button class="bt" data-c="tema">${ic(cfg.tema === 'claro' ? 'lua' : 'sol')} Tema ${cfg.tema === 'claro' ? 'escuro' : 'claro'}</button>`}
      ${!noApp() && document.documentElement.requestFullscreen && !document.fullscreenElement ? `<button class="bt" data-c="telacheia">${ic('telacheia')} Tela cheia</button>` : ''}
      ${S && S.jogadores.length > 2 && !pc() ? `<button class="bt" data-c="layout">${ic(cfg.layoutOps === 'grade' ? 'faixas' : 'colunas')} Adversários ${cfg.layoutOps === 'grade' ? 'em faixas' : 'lado a lado'}</button>` : ''}
      <button class="bt" data-c="opcoes">${ic('ajustes')} ${REDE.on ? 'Sair do duelo online' : 'Mudar as opções'}</button>
      <button class="bt" data-c="coletanea">${ic('livro')} Voltar para a Coletânea</button></div></div>`);
  }

  // v140: volumes do menu de configurações, aplicados enquanto arrasta
  camada.addEventListener('input', ev => {
    const r = ev.target.closest('input[data-vol]'); if (!r) return;
    cfg[r.dataset.vol] = +r.value; salvarCfg();
    const b = r.parentElement.querySelector('b'); if (b) b.textContent = r.value;
    som.volumes();
  });
  camada.addEventListener('change', ev => { const r = ev.target.closest('input[data-vol="volSom"]'); if (r && cfg.som !== false) som.menu && som.menu(); });
  camada.addEventListener('click', ev => {
    const zb = ev.target.closest('[data-zb]');
    if (zb && S && S.ui.zoomBts) { const fn = S.ui.zoomBts[+zb.dataset.zb]; apertar(zb, () => { fecharCamada(); if (leitorUid && pc()) { leitorUid = null; lerCarta(null); } if (fn) fn(); }); return; }
    const cz = ev.target.closest('.cz-caixa');
    if (cz && S && !ev.target.closest('[data-c]')) {
      const el = ev.target.closest('.carta[data-uid]'), c = el && S.todas.get(el.dataset.uid);
      if (c && visivelPraMim(c)) zoom(c, cz.dataset.jog); else fecharCamada();
      return;
    }
    const v = ev.target.closest('[data-ver]');
    if (v && S) { const c = S.todas.get(v.dataset.ver); if (c) { const P = J(c.dono); abrirCamada(`<div class="fundo-escuro" data-volta="${v.dataset.volta === 'campo' ? 'campo' : 'cemiterio'}" data-jog="${P.id}">${htmlCarta(c, { cls: 'z-zoom', solta: true })}</div>`); } return; }
    const b = ev.target.closest('[data-c]');
    const sobre = ev.target.closest('.sobre');
    if (b) {
      const c = b.dataset.c;
      if (c === 'fechar') fecharZoom();
      if (c === 'cemiterio') verCemiterio(J(+b.dataset.jog));
      if (c === 'cartorio') verCartorio(eu());
      if (c === 'extra') verExtra(eu());
      if (c === 'campo') verCampo(J(+b.dataset.jog));
      if (c === 'layout') { cfg.layoutOps = cfg.layoutOps === 'grade' ? 'faixas' : 'grade'; salvarCfg(); fecharCamada(); render(); }
      if (c === 'telacheia') { if (hist() && document.fullscreenElement) { document.exitFullscreen().catch(() => { }); fecharCamada(); return; } telaCheia(true); fecharCamada(); }
      if (c === 'tema') { trocarTema(); fecharCamada(); }
      if (c === 'telapc') { cfg.telaPc = cfg.telaPc === 'pc' ? 'celular' : 'pc'; salvarCfg(); aplicarTema(); verMenu(); girarTela(); return; }
      if (c === 'tela') { cfg.tela = cfg.tela === 'deitado' ? 'pe' : 'deitado'; salvarCfg(); verMenu(); girarTela(); return; }
      if (c === 'cfg') { cfg[b.dataset.k] = b.dataset.v; salvarCfg(); verMenu(); return; }
      if (c === 'cenas') { cfg.cenasHist = cfg.cenasHist === false; salvarCfg(); verMenu(); return; }
      if (c === 'faixagolpes') { cfg.faixaGolpes = cfg.faixaGolpes === false; salvarCfg(); verMenu(); return; }
      if (c === 'abertura') { cfg.aberturaHist = cfg.aberturaHist === false; salvarCfg(); verMenu(); return; }
      if (c === 'apresenta') { cfg.apresentaHist = cfg.apresentaHist === false; salvarCfg(); verMenu(); return; }
      if (c === 'falas') { cfg.falasHist = cfg.falasHist === false; salvarCfg(); verMenu(); return; }
      if (c === 'cenariovivo') { cfg.cenarioVivo = cfg.cenarioVivo === false; if (IM && cfg.cenarioVivo) IM.nivelMax(); salvarCfg(); atualizarCampo(); verMenu(); return; }
      if (c === 'registro') { verLog(); return; }
      if (c === 'som') { cfg.som = cfg.som === false; salvarCfg(); verMenu(); if (cfg.som) som.abrir(); }
      if (c === 'musica') { cfg.musica = cfg.musica === false; salvarCfg(); verMenu(); if (cfg.musica) { const q = mundoDaMusica(); if (q) som.musica.tocar(q); } else som.musica.parar(); }
      if (c === 'historia') { irPara('../historia/'); return; }
      if (c === 'denovo') { if (!S.historia) sessionStorage.setItem('duelo-auto', '1'); else sessionStorage.removeItem('duelo-historia-resultado'); location.reload(); }
      if (c === 'opcoes' && S && S.historia) { irPara('../historia/'); return; }
      if (c === 'opcoes') { if (REDE.peer) sairSala(); sessionStorage.removeItem('duelo-auto'); location.reload(); }
      if (c === 'revanche') { fecharCamada(); comecarSala(); }
      if (c === 'coletanea') irPara('../coletanea/');
      return;
    }
    if (sobre && sobre.dataset.fecha && ev.target.classList.contains('fundo-escuro')) { fecharZoom(); return; }
    const arteZoom = ev.target.closest('.z-zoom .c-arte.foto');
    if (arteZoom && !ev.target.closest('.c-base, .c-topo, .destaque')) { verArte(arteZoom.querySelector('img').src); return; }
    if (sobre && sobre.dataset.fecha && ev.target.closest('.z-zoom')) fecharZoom();
  });

  /* ================= toques na mesa ================= */
  // "Ver o placar" (assistindo): a mesa se refaz o tempo todo na vez dos robôs, então vale o toque ao apertar
  mesa.addEventListener('pointerdown', ev => { if (ev.target.closest('.bt-placar')) { ev.preventDefault(); pararDeAssistir(); } });
  let ultClique = ['', 0];
  const duploNa = k => { const t = performance.now(), d = ultClique[0] === k && t - ultClique[1] < 450; ultClique = d ? ['', 0] : [k, t]; return d; };
  mesa.addEventListener('click', ev => {
    if (!S) return;
    if (Date.now() - soltouEm < 400) return;
    const t = ev.target, ui = S.ui;
    // computador: clicar na arte da carta grande mostra só a arte, inteira
    // Modo História: clicar na carta do painel abre a carta inteira; só na carta inteira a arte abre sozinha
    if (hist() && t.closest('.leitor .carta')) { cartaCheia(S.todas.get(leitorUid)); return; }
    if (pc() && t.closest('.leitor .c-arte.foto') && !t.closest('.c-base, .c-topo')) { const im = t.closest('.c-arte').querySelector('img'); if (im) verArte(hist() ? (im.dataset.f ? urlArte(im.dataset.f) : im.src.replace('/mini/', '/')) : im.src); return; }
    // os botões em cima da carta (computador): clicar em outro lugar fecha; numa carta, já abre os dela
    if (pc() && (camada.querySelector('.sobre.flut') || leitorUid) && !t.closest('.leitor')) {
      // clicar fora fecha; numa carta ou num botão, fecha e segue (a outra carta já abre no lugar)
      fecharFlut();
      if (!t.closest('.carta[data-uid], [data-acao], [data-btn], .slot[data-fila]')) return;
    }
    const btn = t.closest('[data-btn]');
    if (btn) { const b = ui.botoes[+btn.dataset.btn]; if (b && !b.off) { if (btn.classList.contains('op-solta')) apertar(btn, b.fn); else b.fn(); } return; }
    const ac = t.closest('[data-acao]');
    const cartaEl = t.closest('.carta[data-uid]');
    // v137: clicar no baralho do adversário mostra quantas cartas ele tem (como no extra dele)
    const bar = hist() && !ui.solta && t.closest('[data-baralho]');
    if (bar && +bar.dataset.baralho !== EU) { const P = J(+bar.dataset.baralho); flutuar(bar, `${P.baralho.length} no baralho`, 'info'); som.clique && som.clique(); return; }
    if (ui.solta) {
      if (ac && ac.dataset.acao === 'cancelar-solta') { ui.solta = null; render(); }
      else if (cartaEl && t.closest('.solta-carta')) { const c = S.todas.get(cartaEl.dataset.uid); if (c) zoom(c); } // tocar na carta abre ela grande
      return;
    }
    const jogEl = t.closest('[data-jog]');

    if (ui.escolha) {
      if (ac && ac.dataset.acao === 'cancelar') { ui.escolha.res(null); return; }
      // computador: um feixe sai da carta que pediu até a escolhida, para ficar claro o que foi escolhido
      const feixe = alvo => { if (!pc() || !alvo) return; const q = ui.escolha.carta && (ui.escolha.carta.fonte || ui.escolha.carta), de = q && elDe(q); if (de && de !== alvo) mirar(de, alvo); if (!hist()) som.abrir(); };
      if (cartaEl && ui.escolha.uids.has(cartaEl.dataset.uid)) { feixe(cartaEl); ui.escolha.res({ uid: cartaEl.dataset.uid }); return; }
      if (jogEl && ui.escolha.jogs.has(+jogEl.dataset.jog)) { feixe(jogEl); ui.escolha.res({ jog: +jogEl.dataset.jog }); return; }
      // enquanto escolhe, dá para abrir qualquer carta que você vê para reler (a que pediu, as da mão, as do campo)
      const rl = t.closest('[data-reler]'), q = rl ? S.todas.get(rl.dataset.reler) : cartaEl && S.todas.get(cartaEl.dataset.uid);
      if (q && (q.dono === EU || !q.moita)) zoom(q);
      return;
    }
    if (ui.resposta) return;
    if (ui.descarte) {
      if (cartaEl && t.closest('.mao')) {
        const u = cartaEl.dataset.uid, d = ui.descarte;
        if (hist() && duploNa(u)) { d.sel.add(u); if (d.sel.size === d.n) return d.ok(); render(); return; }
        if (d.sel.has(u)) d.sel.delete(u); else if (d.sel.size < d.n) d.sel.add(u);
        som.marcar();
        render();
      }
      return;
    }
    if (ac) {
      const a = ac.dataset.acao;
      if (a === 'menu') return verMenu();
      if (a === 'medalhao') { if (S.vez === EU && S.fase === 'principal') { medalhaoAberto = !medalhaoAberto; (hist() ? som.menu : som.abrir)(); render(); } return; }
      if (a === 'log') return verLog();
      if (CH && hist() && CH.clique(a, ac)) return;
      if (a === 'tema') { trocarTema(); return; }
      if (a === 'expandir') return verCampo(J(+ac.dataset.jog));
      if (a === 'extra') return verExtra(J(+ac.dataset.jog));
      if (a === 'cemiterio' && !cartaEl) return verCemiterio(J(+ac.dataset.jog));
      if (a === 'cemiterio' && cartaEl) return verCemiterio(J(+ac.dataset.jog));
      if (S.vez === EU && !ui.ocupado) {
        // os botões do turno afundam e voltam antes de agir
        if (a === 'encerrar' || a === 'batalha' || a === 'jogadas') medalhaoAberto = false;
        if (a === 'encerrar') { apertar(ac, () => comando({ a: 'encerrar' })); return; }
        if (a === 'batalha') { apertar(ac, () => { ui.sel = null; S.batalha = true; som.batalha(); render(); if (S.faixaBatalha !== S.turno) { S.faixaBatalha = S.turno; if (hist()) faixaFase('batalha', J(S.vez)); else faixa('Fase de batalha', 'Arraste até o alvo', AZUL, { pequena: true }); } }); return; }
        if (a === 'jogadas') { apertar(ac, () => { ui.sel = null; S.batalha = false; render(); if (hist() && S.faseHist === 'batalha') faixaFase('principal2', J(S.vez)); }); return; }
      }
    }
    if (ac && ac.dataset.acao === 'cancelar-filtro') { ui.filtro = null; render(); return; }
    // casa vazia do seu campo: destaca na mão o que dá para pôr ali
    const casa = !cartaEl && !pc() && t.closest('.meu .slot[data-fila]');
    if (casa && S.vez === EU && !ui.ocupado && S.fase === 'principal' && !S.batalha) {
      const f = { fila: casa.dataset.fila, k: +casa.dataset.k };
      ui.filtro = ui.filtro && ui.filtro.fila === f.fila && ui.filtro.k === f.k ? null : f;
      ui.sel = null; render(); return;
    }
    if (cartaEl && ui.filtro && t.closest('.mao')) {
      const c = S.todas.get(cartaEl.dataset.uid), f = ui.filtro;
      if (c && cartaEl.classList.contains('serve')) {
        ui.filtro = null; ui.slotPref = f.k;
        if (c.tipo !== 'parente' && c.sub === 'equip') humanoAtivarMao(c);
        else { S.ui.solta = c.uid; render(); }
        return;
      }
      ui.filtro = null;
    }
    if (cartaEl) {
      const c = S.todas.get(cartaEl.dataset.uid);
      if (!c) return;
      // v172: dois cliques numa carta sua fazem o principal dela (invocar, ativar, baixar a Indireta, atacar na batalha)
      if (hist() && duploNa(c.uid) && c.dono === EU && S.vez === EU && !ui.ocupado && !ui.solta) {
        const L = acoesHumano(c).filter(a => !a.off), q = L.find(a => /forte/.test(a.cls || '') && !/casar/.test(a.cls || '')) || (S.batalha && L[0]);
        if (q) { fecharFlut(); q.fn(); return; }
      }
      // um toque já amplia a carta (as suas do campo trazem embaixo o que dá para fazer). Jogar é arrastando.
      if (visivelPraMim(c)) zoom(c);
      return;
    }
    if (ui.sel || ui.filtro) { ui.sel = null; ui.filtro = null; render(); }
  });

  /* ================= app: tela cheia e instalar ================= */
  const noApp = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
  const ehIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let pedidoInstalar = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoInstalar = e; if (!inicio.hidden) telaInicio(); });
  addEventListener('appinstalled', () => { pedidoInstalar = null; if (!inicio.hidden) telaInicio(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  /* Computador: o navegador só deixa entrar em tela cheia depois de um clique ou tecla; então a tela cheia
     começa no primeiro toque no menu (se a pessoa sair com Esc, não volta sozinha até apertar o botão). */
  let telaCheiaAuto = true;
  const tentarTelaCheia = () => { if (telaCheiaAuto && cfg.telaCheia !== false && ehComputador() && !document.fullscreenElement) telaCheia(true); };
  addEventListener('pointerdown', tentarTelaCheia, true);
  addEventListener('keydown', ev => { if (ev.key !== 'Escape' && ev.key !== 'F11') tentarTelaCheia(); }, true);
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) telaCheiaAuto = false; if (!inicio.hidden && ehComputador()) telaInicio(); });
  function telaCheia(pedido) {
    const d = document.documentElement;
    // no computador o jogo não entra sozinho em tela cheia (quem quiser aperta F11 ou usa o menu)
    if (!pedido && matchMedia('(pointer: fine)').matches) return;
    if (noApp() || document.fullscreenElement || !d.requestFullscreen) return;
    if (window.__dentroDaCasca) { try { const t = window.top.document; if (!t.fullscreenElement) t.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch (e) { } return; } // a tela cheia é da casca
    d.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  }
  function htmlInstalar() {
    if (noApp()) return '';
    if (pedidoInstalar) return `<button class="instalar" data-acao="instalar">${ic('baixar')}<span><b>Instalar o jogo no celular</b>Abre em tela cheia, sem a barra do navegador.</span></button>`;
    if (ehIOS) return `<div class="instalar"><span>${ic('baixar')}</span><span><b>Para jogar em tela cheia no iPhone</b>No Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início".</span></div>`;
    return `<div class="instalar">${ic('telacheia')}<span><b>Dica</b>O jogo abre em tela cheia ao começar. Para instalar, use o menu do navegador e "Adicionar à tela inicial".</span></div>`;
  }

  /* ================= tema ================= */
  // computador: mouse e janela larga (a mesa do computador, no estilo do Master Duel). Lá o tema é sempre o escuro.
  function ehComputador() { return matchMedia('(pointer: fine)').matches && innerWidth >= 1000 && innerWidth > innerHeight * 1.15 && (cfg.telaPc === 'pc' || /[?&]historia\b/.test(location.search)); } // o Modo História é sempre a mesa do computador
  // computador com a mesa do celular (o padrão desde a v109): a mesa em pé no meio da tela, o cenário enche os lados
  function ehLargo() { return matchMedia('(pointer: fine)').matches && innerWidth > innerHeight * 1.15 && !ehComputador(); }
  function temaClaro() { return cfg.tema === 'claro' && !ehComputador(); }
  function aplicarTema() {
    document.documentElement.dataset.tema = temaClaro() ? 'claro' : 'escuro';
    document.documentElement.classList.toggle('pc', ehComputador());
    document.documentElement.classList.toggle('largo', ehLargo());
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = temaClaro() ? '#f4f1eb' : '#16181b';
  }
  function trocarTema() {
    cfg.tema = cfg.tema === 'claro' ? 'escuro' : 'claro';
    salvarCfg(); aplicarTema();
    if (S && !mesa.hidden) desenhar();
  }

  /* ================= arrastar cartas =================
     Da mão: Personagem no seu campo = Invocar; Truque no meio = Ativar; Truque/Indireta atrás = Baixar.
     Na Batalha: arraste o seu Personagem até o alvo. */
  let arr = null, soltouEm = 0;
  function zonasDoArrasto(a) {
    const P = eu(), c = a.c, Z = [];
    const add = (sel, fn) => { const el = mesa.querySelector(sel); if (el) Z.push({ el, fn }); };
    const escolha = () => { S.ui.solta = c.uid; render(); };
    // cada espaço vazio da fileira certa vira um alvo; soltar nele guarda qual espaço foi
    const vagas = (fila, fn) => {
      const els = [...mesa.querySelectorAll(`.meu .${fila} .slot[data-k]`)];
      // computador: solta em qualquer ponto da fileira; a carta vai sozinha para a primeira casa livre
      if (!els.length || pc()) { add(`.meu .${fila}`, fn); return; }
      els.forEach(el => Z.push({ el, fn: () => { S.ui.slotPref = +el.dataset.k; fn(); } }));
    };
    if (a.tipo === 'mao') {
      if (c.tipo === 'parente') { if (!podeInvocar(P, c) || !podeChamar(P, c)) vagas('l-monstros', escolha); }
      else if (c.sub === 'lugar' || c.sub === 'equip') { if (!podeAtivarDaMao(P, c)) vagas('l-fundo', () => humanoAtivarMao(c)); }
      else if (c.tipo === 'indireta') { if (!podeBaixar(P)) vagas('l-fundo', hist() ? escolha : () => humanoBaixar(c)); } // v137: no Modo História soltar a Indireta abre o menu (Baixar), como no MD
      else {
        if (!podeAtivarDaMao(P, c)) add('.centro', () => humanoAtivarMao(c));
        if (!podeBaixar(P) || !podeAtivarDaMao(P, c)) vagas('l-fundo', escolha);
      }
    } else {
      const al = alvosDeAtaque(P, c);
      al.uids.forEach(u => { const el = mesa.querySelector(`.carta[data-uid="${u}"]`); if (el) Z.push({ el, fn: () => humanoAtacar(c, { uid: u }) }); });
      for (const x of adversarios(P)) {
        if (al.jogs.has(x.id)) { add(`.op[data-jog="${x.id}"]`, () => humanoAtacar(c, { jog: x.id })); continue; }
        const dele = x.monstros.filter(m => m && al.uids.has(m.uid)).map(m => m.uid);
        if (dele.length && !pc()) add(`.op[data-jog="${x.id}"]`, () => humanoAtacar(c, dele.length === 1 ? { uid: dele[0] } : { escolher: new Set(dele), nome: x.nome }));
      }
    }
    return Z;
  }
  // ataque: a carta fica no lugar e sai uma seta dela até o alvo
  function desenharSeta(a, [x2, y2], travou) {
    if (!a.seta) {
      a.seta = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      a.seta.setAttribute('class', 'seta');
      a.seta.innerHTML = '<defs><marker id="ponta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs><path class="corpo" marker-end="url(#ponta)"/><path class="nucleo"/><circle class="mira" r="14"/>';
      document.body.append(a.seta);
    }
    const [x1, y1] = meio(a.el);
    const cx = (x1 + x2) / 2 + (y2 - y1) * .15, cy = (y1 + y2) / 2 - Math.abs(x2 - x1) * .15 - 30;
    a.seta.querySelector('.corpo').setAttribute('d', `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`);
    a.seta.querySelector('.nucleo').setAttribute('d', `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`);
    a.seta.classList.toggle('seta-hist', hist());
    if (hist()) setaHist(a.seta, x1, y1, cx, cy, x2, y2);
    const m = a.seta.querySelector('.mira');
    m.setAttribute('cx', x2); m.setAttribute('cy', y2);
    a.seta.classList.toggle('travou', travou);
  }
  /* v128, Modo História: a seta é uma peça cheia (fina na carta, larga perto do alvo, com a ponta grande),
     em degradê com contorno escuro, sem nada correndo nem piscando */
  function setaHist(svg, x1, y1, cx, cy, x2, y2) {
    let f = svg.querySelector('.seta-forma');
    if (!f) {
      svg.insertAdjacentHTML('beforeend', '<defs><linearGradient id="seta-gr" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7a1d10" stop-opacity=".2"/><stop offset=".35" stop-color="#d9462a"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs><path class="seta-forma"/><path class="seta-brilho"/>');
      f = svg.querySelector('.seta-forma');
    }
    const B = (t, a, b, c) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    const D = (t, a, b, c) => 2 * (1 - t) * (b - a) + 2 * t * (c - b);
    const len = Math.hypot(x2 - x1, y2 - y1), cab = Math.min(46, Math.max(26, len * .14));
    // o corpo vai até onde começa a ponta
    let tf = 1; for (let t = 1; t > 0; t -= .01) { if (Math.hypot(B(t, x1, cx, x2) - x2, B(t, y1, cy, y2) - y2) >= cab) { tf = t; break; } }
    const N = 28, esq = [], dir = [], meio = [];
    for (let i = 0; i <= N; i++) {
      const t = tf * i / N, x = B(t, x1, cx, x2), y = B(t, y1, cy, y2), dx = D(t, x1, cx, x2), dy = D(t, y1, cy, y2), m = Math.hypot(dx, dy) || 1;
      const w = 3 + 9 * Math.pow(i / N, .8), nx = -dy / m, ny = dx / m;
      esq.push([x + nx * w, y + ny * w]); dir.push([x - nx * w, y - ny * w]); meio.push([x + nx * w * .35, y + ny * w * .35]);
    }
    const e = esq[N], d = dir[N], bx = B(tf, x1, cx, x2), by = B(tf, y1, cy, y2), ux = (x2 - bx) / cab, uy = (y2 - by) / cab;
    const lw = cab * .62, a1 = [bx - uy * lw, by + ux * lw], a2 = [bx + uy * lw, by - ux * lw];
    const P = q => q[0].toFixed(1) + ',' + q[1].toFixed(1);
    f.setAttribute('d', 'M' + esq.map(P).join(' L') + ' L' + P(a1) + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' L' + P(a2) + ' L' + dir.slice().reverse().map(P).join(' L') + ' Z');
    svg.querySelector('.seta-brilho').setAttribute('d', 'M' + meio.slice(4).map(P).join(' L'));
    const g = svg.querySelector('#seta-gr'); g.setAttribute('x1', x1); g.setAttribute('y1', y1); g.setAttribute('x2', x2); g.setAttribute('y2', y2);
  }
  function zonaEm(x, y) {
    let melhor = null;
    for (const z of arr.zonas) {
      const r = z.el.getBoundingClientRect(), m = 14;
      if (x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m) {
        const area = r.width * r.height * (z.el.classList.contains('carta') ? 1 : 4);
        if (!melhor || area < melhor.area) melhor = { z, area };
      }
    }
    return melhor && melhor.z;
  }
  mesa.addEventListener('pointerdown', ev => {
    if (!S || S.fim || S.vez !== EU || S.ui.ocupado || S.ui.escolha || S.ui.resposta || S.ui.descarte || S.ui.solta) return;
    const el = ev.target.closest('.carta[data-uid]');
    if (!el) return;
    const c = S.todas.get(el.dataset.uid);
    if (!c || c.dono !== EU) return;
    const lc = local(c);
    let tipo = null;
    if (lc === 'mao' && S.fase === 'principal' && !S.batalha) tipo = 'mao';
    else if (lc === 'monstros' && S.fase === 'principal' && !podeAtacar(eu(), c)) tipo = 'ataque';
    if (!tipo) return;
    S.ui.slotPref = null;
    arr = { c, el, tipo, x0: ponto(ev)[0], y0: ponto(ev)[1], ativo: false, zonas: [], sobre: null };
  });
  addEventListener('pointermove', ev => {
    if (!arr) return;
    const [px, py] = ponto(ev), dx = px - arr.x0, dy = py - arr.y0;
    if (!arr.ativo) {
      if (Math.hypot(dx, dy) < 10) return;
      arr.ativo = true;
      if (S.ui.sel) {
        // tira o destaque da carta que estava tocada antes (redesenha e pega a carta de novo)
        S.ui.sel = null;
        desenhar();
        arr.el = elDe(arr.c);
        if (!arr.el) { arr = null; return; }
      }
      arr.zonas = zonasDoArrasto(arr);
      arr.zonas.forEach(z => z.el.classList.add(z.el.classList.contains('carta') || z.el.classList.contains('op') ? 'alvo' : 'solta-ok'));
      if (arr.tipo === 'mao') arr.el.classList.add('arrastando'); else arr.el.classList.add('mirando');
    }
    const z = zonaEm(...ponto(ev));
    if (arr.tipo === 'mao') arr.el.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`;
    else desenharSeta(arr, z ? meio(z.el) : ponto(ev), !!z);
    if (z !== arr.sobre) {
      if (arr.sobre) arr.sobre.el.classList.remove('solta-aqui');
      arr.sobre = z;
      if (z) { z.el.classList.add('solta-aqui'); if (navigator.vibrate) navigator.vibrate(8); }
    }
  });
  function fimArrasto(cancelou) {
    const a = arr;
    arr = null;
    if (!a || !a.ativo) return;
    soltouEm = Date.now();
    a.zonas.forEach(z => z.el.classList.remove('solta-ok', 'solta-aqui', 'alvo'));
    if (a.seta) a.seta.remove();
    a.el.classList.remove('mirando');
    if (!cancelou && a.sobre && !S.ui.ocupado) a.sobre.fn();
    else render();
  }
  addEventListener('pointerup', () => fimArrasto(false));
  addEventListener('pointercancel', () => fimArrasto(true));

  let redim = null;
  addEventListener('resize', () => { aplicarTema(); clearTimeout(redim); redim = setTimeout(() => { if (S && !mesa.hidden) desenhar(); }, 150); });

  aplicarTema();
  // No celular, fora do app instalado: o primeiro toque na mesa entra em tela cheia (o navegador exige um toque).
  if (matchMedia('(pointer: coarse)').matches && !noApp()) {
    const primeiro = () => { if (!mesa.hidden) { telaCheia(); removeEventListener('pointerup', primeiro); } };
    addEventListener('pointerup', primeiro);
  }
  lerArtes().then(() => {
    const link = /^#sala-([A-Za-z]{4})$/.exec(location.hash);
    if (link) { cfg.modo = 'online'; telaInicio(); entrarSala(link[1]); }
    else if (/[?&]historia\b/.test(location.search) && sessionStorage.getItem('duelo-historia-duelo')) { globalThis.HISTORIA_DUELO = JSON.parse(sessionStorage.getItem('duelo-historia-duelo')); novoJogo(); }
    else if (sessionStorage.getItem('duelo-auto')) { sessionStorage.removeItem('duelo-auto'); novoJogo(); }
    else if (location.hash === '#cartas') galeria();
    else telaInicio();
  });
  // computador: qual carta está sob o mouse (na mão ou no campo). Fica guardada para o próximo desenho da mesa.
  const HOV = '.mesa > .mao .carta[data-uid], .mesa .slot .carta[data-uid]';
  function marcarHov(el) {
    const u = el ? el.dataset.uid : null;
    if (u === hovUid && (!el || el.classList.contains('hov'))) return;
    mesa.querySelectorAll('.carta.hov').forEach(e => { if (e !== el) e.classList.remove('hov'); });
    hovUid = u; if (!el) hovVars = '';
    if (el) el.classList.add('hov');
    elosHov();
  }
  // a carta da mão sob o mouse inclina para o lado dele e o brilho holográfico corre junto
  document.addEventListener('pointermove', e => {
    if (!pc() || !S) return;
    let el = e.target.closest && e.target.closest(HOV);
    if (arr && arr.ativo) return;
    // Modo História: com uma carta da mão escolhida, ela é o foco; as outras da mão não reagem ao mouse
    if (el && hist() && S.ui.sel && el.closest('.mao') && el.dataset.uid !== S.ui.sel) el = null;
    marcarHov(el);
    if (!el || !el.closest('.mao')) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    hovVars = `;--tx:${(x * 14).toFixed(1)}deg;--ty:${(-y * 10).toFixed(1)}deg;--hx:${(50 + x * 90).toFixed(0)}%`;
    el.style.setProperty('--tx', (x * 14).toFixed(1) + 'deg'); el.style.setProperty('--ty', (-y * 10).toFixed(1) + 'deg'); el.style.setProperty('--hx', (50 + x * 90).toFixed(0) + '%');
  }, { passive: true });
  document.addEventListener('pointerleave', () => marcarHov(null));

  // a mesa 3D do computador (mesa3d.js) lê daqui o que precisa para desenhar cada carta do campo
  window.MesaTela = {
    ativo: () => !!(S && pc() && !mesa.hidden && !document.documentElement.classList.contains('sem3d')),
    carta: uid => {
      const c = S && S.todas.get(uid); if (!c) return null;
      const t = tipoClasse(c), f = arteDe(c);
      return { tipo: t, nome: c.nome, arte: f ? urlArte(f, false) : null, a: c.tipo === 'parente' ? atk(c) : 0, a0: c.atk, d: c.tipo === 'parente' ? def(c) : 0, d0: c.def, nivel: c.nivel || 0, defesa: !!c.defesa, minha: c.dono === EU,
        especial: !!(c.especial || c.fusao), onde: local(c),
        rotulo: c.fusao ? 'Fusão' : c.tipo === 'parente' ? (c.especial ? 'Personagem Especial' : 'Personagem') : c.sub === 'lugar' ? 'Lugar' : c.sub === 'equip' ? 'Equipamento' : c.tipo === 'indireta' ? 'Indireta' : 'Truque',
        selo: c.tipo === 'indireta' ? 'INDIRETA' : c.sub === 'lugar' ? 'LUGAR' : c.sub === 'equip' ? 'EQUIPAMENTO' : c.sub === 'rapida' ? 'RÁPIDO' : 'TRUQUE' };
    },
  };

  // pilhas (para a mesa 3D): quantas cartas e qual está em cima do Cemitério
  window.MesaTela.pilha = (tipo, id) => { const P = S && S.jogadores[id]; if (!P) return null; const L = tipo === 'gel' ? P.cemiterio : P.baralho; return { n: L.length, topo: tipo === 'gel' && L.length ? L[L.length - 1].uid : null, minha: P.id === EU }; };

  // a ponte: o que o motor pode pedir à tela
  /* ---------- corrente (Chain): selos numerados presos por correntes, resolvidos do último para o primeiro ---------- */
  const corr = { selos: new Map(), svg: null };
  function correnteCentro(c) { const el = elDe(c); if (!el) return null; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; }
  function correnteDesenhar() {
    if (!corr.svg) { corr.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); corr.svg.setAttribute('class', 'corrente-fio'); document.body.append(corr.svg); }
    const pts = [...corr.selos.values()].sort((a, b) => a.n - b.n).map(x => x.p);
    corr.svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    if (hist()) { corr.svg.innerHTML = ''; return; } // v130: no Master Duel não há linha entre as cartas da corrente (a carta grande com o número é que mostra o elo)
    corr.svg.innerHTML = pts.slice(1).map((p, i) => { const q = pts[i]; return `<line x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}"/>`; }).join('');
  }
  /* v128, Modo História: uma corrente de verdade (elos de metal encaixados, um de frente e o seguinte de lado),
     e não um tracejado. Os elos novos aparecem um a um, de uma carta até a outra. */
  function correnteElosHist(pts) {
    corr.svg.classList.add('hist');
    const L = 22, defs = `<defs><linearGradient id="elo-ouro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c4"/><stop offset=".45" stop-color="#e0b45c"/><stop offset="1" stop-color="#7a5418"/></linearGradient></defs>`;
    let html = defs;
    corr.feitos = corr.feitos || new Set();
    pts.slice(1).forEach((p, i) => {
      const q = pts[i], dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
      const n = Math.max(2, Math.floor(d / L)), chave = i + ':' + n;
      const novo = !corr.feitos.has(i); corr.feitos.add(i);
      for (let j = 0; j < n; j++) {
        const t = (j + .5) / n, x = q[0] + dx * t, y = q[1] + dy * t, deLado = j % 2;
        const atraso = novo ? (j * 28) : 0;
        html += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><g class="elo${novo ? ' novo' : ''}" style="animation-delay:${atraso}ms">${deLado
          ? `<rect x="${-L * .62}" y="-2.6" width="${L * 1.24}" height="5.2" rx="2.6" fill="url(#elo-ouro)" stroke="#4a3210" stroke-width="1"/>`
          : `<ellipse rx="${L * .62}" ry="${L * .34}" fill="none" stroke="#4a3210" stroke-width="6.5"/><ellipse rx="${L * .62}" ry="${L * .34}" fill="none" stroke="url(#elo-ouro)" stroke-width="4.2"/>`}</g></g>`;
      }
    });
    corr.svg.innerHTML = html;
  }
  function correnteSelo(c, n) {
    if (corr.selos.has(n)) return;
    const p = correnteCentro(c); if (!p) return;
    const el = document.createElement('div');
    el.className = 'corrente-selo'; el.innerHTML = `<i></i><b>${n}</b><small>Elo</small>`;
    el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px';
    el.style.setProperty('--sw', Math.max(34, Math.min(50, p[2] * .5)) + 'px');
    document.body.append(el);
    el.animate([{ transform: 'translate(-50%,-50%) scale(2.6) rotate(-200deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.9) rotate(12deg)', opacity: 1, offset: .7 }, { transform: 'translate(-50%,-50%) scale(1) rotate(0)' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1.2)' });
    corr.selos.set(n, { el, p, c });
    correnteDesenhar();
    if (hist() && n >= 2 && !document.querySelector('.corrente-escuro')) { const e = document.createElement('div'); e.className = 'corrente-escuro'; document.body.append(e); e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); }
    // o selo acompanha a carta se ela se mexer (redesenho da mesa, carta que vira ou muda de casa)
    if (!corr.raf) { const seguir = () => { if (!corr.selos.size) { corr.raf = 0; return; } corr.selos.forEach(x => { const q = correnteCentro(x.c); if (q && (Math.abs(q[0] - x.p[0]) + Math.abs(q[1] - x.p[1]) > 1)) { x.p = q; x.el.style.left = q[0] + 'px'; x.el.style.top = q[1] + 'px'; corr.mudou = 1; } }); if (corr.mudou) { corr.mudou = 0; correnteDesenhar(); } corr.raf = requestAnimationFrame(seguir); }; corr.raf = requestAnimationFrame(seguir); }
  }
  async function correnteElo(cartas, n, e, extra) {
    if (!pc()) return; // o celular fica como está
    if (n === 2) correnteSelo(cartas[0], 1);
    correnteSelo(cartas[n - 1], n);
    (hist() ? som.elo : som.virar)();
    // v161: cada resposta aparece uma vez: a sua, só as cartas da corrente com o número; a do adversário, grande, com o texto e o número
    if (hist() && n >= 2) { corr.resolveu = false; if (e && e.jogador.id !== EU) await destaqueHist(cartas[n - 1], e.jogador, extra, 'respondeu', n); else await correnteHist(cartas, n); return; }
    await espera(380);
  }
  async function correnteHist(cartas, n) {
    const d = document.createElement('div');
    d.className = 'corr-hist';
    const mostra = cartas.slice(-3);
    d.innerHTML = `<div class="ch-cartas">${mostra.map((c, i) => `<div class="ch-c" style="--i:${i - mostra.length + 1}">${htmlCarta(c, { cls: 'z-zoom', solta: true })}</div>`).join('')}<b class="ch-n">${n}</b></div>`;
    camada.append(d);
    const k = Math.sqrt(R());
    d.querySelectorAll('.ch-c').forEach((e, i) => e.animate([{ transform: 'translateX(60vw) rotate(-14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420 * k, delay: i * 70 * k, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' }));
    d.querySelector('.ch-n').animate([{ transform: 'scale(2.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 380 * k, delay: 300 * k, easing: 'cubic-bezier(.2,.8,.25,1.2)', fill: 'backwards' });
    const lt = letreiro('CORRENTE', 'junta corr', '#ffffff', true);
    await espera(700); // v161: ~1,2 s com a entrada, como no Master Duel (era 1000)
    await acabou(d.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(4vw)' }], { duration: 320 * k, easing: 'ease-in', fill: 'forwards' }));
    d.remove();
    await lt;
  }
  async function eloGrandeHist(c, n) {
    const d = document.createElement('div');
    d.className = 'corr-hist resolve';
    d.innerHTML = `<div class="ch-cartas"><div class="ch-c" style="--i:0">${htmlCarta(c, { cls: 'z-zoom', solta: true })}</div><b class="ch-n">${n}</b></div>`;
    camada.append(d);
    const cc = d.querySelector('.ch-cartas');
    await acabou(cc.animate([{ transform: 'translateX(40px) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }));
    await new Promise(r => setTimeout(r, 260)); // v144: era 520; v161: era 380
    const sai = cc.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(-30px)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' });
    sai.finished.then(() => d.remove(), () => d.remove());
    await espera(90);
  }
  async function correnteResolve(c, n, anulado) {
    if (!pc()) return; // o celular fica como está
    const x = corr.selos.get(n); if (!x) return;
    if (hist() && corr.selos.size >= 2 && !corr.resolveu) { corr.resolveu = true; await letreiro('RESOLVE', 'junta corr', '#ffffff', true); }
    // v130: como no Master Duel, cada elo que resolve aparece grande, inclinado, com o número dele, antes do efeito
    // (o elo anulado não mostra a carta grande de novo: só apaga)
    if (hist() && corr.selos.size >= 2 && !anulado) await eloGrandeHist(c, n);
    x.el.classList.add('resolve');
    if (anulado && hist() && IM && J(c.dono)) IM.ev.anulado(J(c.dono));
    const el = elDe(c);
    if (el) el.animate(hist() ? [{ filter: 'none' }, { filter: 'drop-shadow(0 0 10px #ffd56a)', offset: .3 }, { filter: 'drop-shadow(0 0 10px #ffd56a)', offset: .7 }, { filter: 'none' }] : [{ filter: 'brightness(1)' }, { filter: 'brightness(1.8) drop-shadow(0 0 18px #ffd56a)' }, { filter: 'brightness(1)' }], { duration: hist() ? 900 : 520 });
    await espera(hist() ? (anulado ? 60 : 160) : 420); // v144: no Modo História o elo resolve logo
    if (hist()) correnteParte(n); // v161: o selo do elo se parte quando ele resolve (o da carta anulada ficava preso na casa vazia)
  }
  async function correnteParte(n) {
    if (!pc()) return; // o celular fica como está
    const x = corr.selos.get(n); if (!x) return;
    corr.selos.delete(n);
    if (!corr.selos.size) tirarEscuro();
    x.el.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.5) rotate(25deg)', opacity: 0, filter: 'blur(3px)' }], { duration: 360, easing: 'ease-in', fill: 'forwards' }).finished.then(() => x.el.remove(), () => x.el.remove());
    for (let k = 0; k < 8; k++) {
      const f = document.createElement('i'); f.className = 'corrente-caco';
      f.style.left = x.p[0] + 'px'; f.style.top = x.p[1] + 'px'; document.body.append(f);
      const a = k / 8 * Math.PI * 2, d = 40 + Math.random() * 40;
      f.animate([{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) rotate(${200 + k * 40}deg)`, opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.2,.7,.3,1)' }).finished.then(() => f.remove(), () => f.remove());
    }
    correnteDesenhar();
    await espera(160);
  }
  // o escuro da corrente sai sempre que a corrente acaba (antes ficava preso quando um elo era anulado)
  const tirarEscuro = () => document.querySelectorAll('.corrente-escuro').forEach(e => { if (e.dataset.saindo) return; e.dataset.saindo = 1; e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(() => e.remove(), () => e.remove()); setTimeout(() => e.remove(), 600); });
  function correnteFim() { corr.selos.forEach(x => x.el.remove()); corr.selos.clear(); corr.feitos = null; if (corr.svg) { corr.svg.remove(); corr.svg = null; } tirarEscuro(); }

  Object.assign(tela, {
    correnteElo, correnteResolve, correnteParte, correnteFim, reacao, cenaPaciencia, faixaFase, magiaFx, habFx, d20Fx, chefeFx, segurarPac,
    acabou, animarAtaque, baixadaFx, casarFx, sincroFx, quebraFinal, invocouFx: (P, c) => { if (IM && hist()) IM.ev.invoca(P, c); }, saiuFx: P => { if (IM && hist()) IM.ev.saiu(P); }, chamadoFx, comando, confronto, contar, corDaVez, decidir, desfazerFx, destaque, elAlvo, elDe, elJog, elos, entradaEpica, escolher, escolherAlvo, espera, estilhacar, faixa, fimDeJogo, flutuar, frente, fx, golpe, letreiro, livre, mostrarErro, nEspNovo, numero, perguntarHumano, pouso, preCarregar, querAssistir, raioFx, regrasDe, render, revelarCompra, rolarDados, sacrificioFx, salvarCfg, seloFx, tremer, turnoHumano,
    som, REDE,
    estado: (s, e, c) => { S = s; EU = e; cfg = c; },
    mostrarLog: () => { const lg = mesa.querySelector('.j-log'); if (lg) lg.textContent = S.log[S.log.length - 1] || ''; },
    abrirMesa: () => { inicio.hidden = true; mesa.hidden = false; },
  });
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__tela = tela; // só para testar no computador
})();
