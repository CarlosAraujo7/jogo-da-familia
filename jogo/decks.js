/* Duelo em Família · baralhos prontos (v181): por pessoa, por estilo e por atributo, com cartas de todos os mundos e da história.
   Cada um é montado sempre igual (sem sorteio), para a pessoa saber com o que joga: Decks.monta(id, tamanho) → lista de cartas,
   com .extra (Sincros), .attr e .mundo. Carta nova entra sozinha, se combinar. "gente" usa os apelidos (o nomes.js troca ao mostrar).
   Carregar depois das cartas, do cartas-mesa.js e do baralhos.js. Conferir: node ferramentas/decks_teste.js */
(() => {
  const P = (nome, gente, capa, desc, o = {}) => ({ grupo: 'pessoas', nome, gente, capa, desc, ...o });
  const E = (nome, capa, desc, o) => ({ grupo: 'estilos', nome, capa, desc, ...o });
  const A = (nome, attr, capa, desc, o = {}) => ({ grupo: 'atributos', nome, attr, capa, desc, ...o });
  const FORTE = { buff: 3, buffTodos: 4, equipar: 4, diretoAgora: 4, maisUm: 4, destruir: 3, enfraquecerAtacante: 1 };
  const CALMA = { curar: 4, escudar: 4, blindar: 4, semDano: 4, teto: 3, prender: 3, encerrarBatalha: 3, semBatalha: 3, refletir: 3, contraAtaque: 3, dividir: 2, anularAtaque: 2, viraCura: 3 };
  const LISTA = {
    'd-carlos': P('Carlos', ['Carlos'], 'fantCarlosMago', 'Todos os Carlos num baralho só. Compra cartas e tem resposta para quase tudo.', { gosta: { comprar: 1, espiarTopo: 2, anularAtivacao: 1 }, teto: 3.2, sozinho: true }),
    'd-virna': P('Virna', ['Virna'], 'espVirnaCapita', 'Todas as Virnas num baralho só. Protege quem está em campo e enfraquece quem vem de frente.', { gosta: { escudar: 3, blindar: 2, enfraquecer: 2 }, sozinho: true }),
    'd-pedro': P('Pedro', ['Pedro'], 'fantPedroPaladino', 'Todos os Pedros num baralho só. Força bruta, equipamento e ataque em cima de ataque.', { gosta: { equipar: 3, buff: 3, maisUm: 2 }, sozinho: true }),
    'd-milena': P('Milena', ['Milena'], 'musMilenaGuitarra', 'Todas as Milenas num baralho só, com a lhama junto. Entra rápido e bate primeiro.', { gosta: { diretoAgora: 3, buffTodos: 3, devolverInvocado: 2 }, amigos: ['Lhama', 'Pedro', 'Virna'], unico: true, alto: 3 }),
    'd-zene': P('Zenê e Rosely', ['Zenê', 'Rosely'], 'fantZeneDragao', 'A Rosely segura a mesa até o Zenê chegar. Poucos Personagens, e enormes.', { gosta: { semSacrificio: 6, invocarDoBaralho: 4, reviver: 4, resgatar: 3, curar: 2 }, amigos: ['Bibia', 'Lucymar', 'Rejane'], alto: 7 }),
    'd-tias': P('As Tias e a Sogra', ['Bibia', 'Rejane', 'Rosely', 'Lucymar'], 'tiaBibia', 'Bibia, Rejane, Rosely e Lucymar perguntam, a mão do outro diminui, e o Zenê e o Heitor chegam para resolver.', { gosta: { descartar: 4, espiarMao: 3, calar: 3 }, fortes: ['Zenê', 'Heitor'], alto: 6 }),
    'd-lucymar': P('Lucymar e Heitor', ['Lucymar', 'Heitor'], 'lucymar', 'Uma vigia a porta e o outro confere a lista. As Virnas ficam mais fortes por perto.', { gosta: { destruir: 3, destruirAtacante: 3, reviver: 2 }, amigos: ['Virna'], fortes: ['Virna'], alto: 6 }),
    'd-amigos': P('Caíque, Venâncio e a turma', ['Caíque', 'Venâncio', 'Kauã', 'Ian'], 'musVenancio', 'Todo mundo pequeno e todo mundo junto. Enche o campo e vive fazendo Sincro.', { gosta: { buffTodos: 4, chamarIguais: 4, grupo: 3, fichas: 2 }, amigos: ['Plácido'] }),
    'd-mestres': P('Good End e Paulo Solares', ['Good End', 'Paulo Solares'], 'goodEnd', 'Os orientadores. Compram muito, cancelam a jogada dos outros e têm o Carlos e o Pedro de alunos.', { gosta: { comprar: 4, anularAtivacao: 4, esquecer: 3, semSacrificio: 3, espiarTopo: 3 }, amigos: ['Carlos', 'Pedro'], unico: true, alto: 3 }),
    'd-ataque': E('Pancadaria', 'pedroVolei', 'Personagens de ATQ alto e tudo o que deixa eles mais fortes. Para acabar logo.', { quem: c => c.atk + (c.atk > c.def ? 300 : -600), gosta: FORTE, semPar: 500, teto: 3, indireta: 5 }),
    'd-muralha': E('Paciência de Sobra', 'fantVirnaCleriga', 'Defesa alta, escudo e cura. O outro cansa primeiro.', { quem: c => c.def + c.atk * 1.3 + (c.def >= c.atk ? 300 : -400), gosta: CALMA, indireta: 10, alto: 2 }),
    'd-armadilha': E('Caiu na Pegadinha', 'fantBauFalso', 'Cheio de Indiretas. Baixe, espere e estrague a vez dos outros.', { quem: c => c.atk + c.def * .3 + (c.nivel === 4 ? 300 : 0), gosta: { anularAtaque: 2, desviarAtaque: 4, copiaPirata: 3, entraNaFrente: 3, meiaForca: 3 }, indireta: 12, teto: 2.4, semPar: 700 }),
    'd-sincro': E('Junta que Dá', 'fantPedroPaladino', 'Os quatro com as mesmas estrelas, um chamando o outro. É o baralho das Sincros.', { gente: ['Carlos', 'Virna', 'Pedro', 'Milena'], quem: (c, id) => (c.nivel === 4 ? 500 : c.nivel === 3 ? 700 : 0) + ((window.COMBOS_MESA || {})[id] ? 300 : 0), gosta: { resgatar: 2, chamarIguais: 2 }, semPar: 160, teto: 1, alto: 3, pessoas: 20, extra: 5 }),
    'd-tanque': E('Tanque Cheio', 'espPonte', 'Junte Combustível por alguns turnos e gaste tudo de uma vez.', { mundos: ['espaco'], quem: (c, id) => usa(c, COMB) ? 4000 : c.atk, magia: c => usa(c, COMB) ? 9 : 0, dobra: c => usa(c, COMB), gosta: { curar: 2, anularAtaque: 2 } }),
    'd-crescendo': E('Mais Uma!', 'musSetlist', 'Truque atrás de Truque: cada um deixa o próximo de Crescendo mais forte.', { mundos: ['musica'], quem: c => c.atk, magia: c => c.crescendo ? 9 : 0, dobra: c => !!c.crescendo || c.id === 'musSetlist', gosta: { comprar: 5, recuperarTruque: 5 }, indireta: 4, pessoas: 19 }),
    'd-estudo': A('Virada na Biblioteca', 'estudo', 'fantGoodEnd', 'Personagens de Estudo, com os Truques e Lugares que fortalecem eles.', { semPar: 1500, teto: 2 }),
    'd-resenha': A('Só Resenha', 'resenha', 'musPedroBateria', 'Personagens de Resenha, com os Truques e Lugares que fortalecem eles.', { semPar: 700, teto: 2.8 }),
    'd-amor': A('Grande Amor', 'amor', 'virnaEmCasa', 'Personagens de Amor, com os Truques e Lugares que fortalecem eles.'),
    'd-familia': A('Almoço de Domingo', 'familia', 'fantHeitor', 'Personagens de Família, com os Truques e Lugares que fortalecem eles.'),
    'd-bicho': A('As Gatas Mandam', 'bicho', 'fantAmora', 'Gatas, lhamas e o Carlotinho, com os Truques e Lugares que fortalecem eles.'),
  };
  const COMB = ['combustivel', 'hiperespaco', 'buracoNegro', 'porCombustivel'];
  const efs = c => [c, ...[].concat(c.hab || []), ...[].concat(c.mais || [])].flatMap(h => [h, ...[].concat(h.mais || [])]).concat(c.lugar ? [c.lugar] : []);
  const usa = (c, F) => efs(c).some(h => F.includes(h.fx));
  // o que serve em qualquer baralho
  const GERAL = { comprar: 3, buscar: 1.8, resgatar: 2, reviver: 5, destruir: 5, destruirTodosAdv: 5, controlar: 5, emprestar: 4, enfraquecer: 2.4, enfraquecerTodos: 2, buff: 2.4, buffTodos: 3, equipar: 3.4, curar: .6, lugar: 1, semSacrificio: 3, invocarDoBaralho: 3.5, diretoAgora: 2, anularAtaque: 2.2, destruirAtacante: 5, destruirInvocado: 5, anularAtivacao: 2, devolverInvocado: 2.6, enfraquecerAtacante: 2.4, prender: 1.8, destruirFundoAdv: 1.8, roubarAtacante: 4, refletir: 2.6, desviarAtaque: 1.8, copiaPirata: 2.6, bis: 1.6, cardapio: 2, fichas: 1.6 };
  const ruido = (id, k) => { let h = 2166136261; for (const x of k + id) { h ^= x.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 13; return ((h >>> 0) % 1000) / 1000; };
  const PAPEL = { Carlos: 'O Dono da Casa', Virna: 'Grande Amor', Pedro: 'O Hóspede', Milena: 'Prima' };
  const eh = (c, L) => L.some(n => ` ${c.nome} `.replace(/[,.!?:]/g, ' ').includes(` ${n} `) || (!!PAPEL[n] && c.papel === PAPEL[n]));
  const guarda = new Map();
  function monta(id, tamanho = 40) {
    const chave = id + tamanho; if (guarda.has(chave)) return copia(guarda.get(chave));
    const D = LISTA[id], C = window.CARTAS, B = window.Baralhos, T = tamanho || 40, k = T / 40, arte = new Set(window.ARTES_SITE || []);
    const pool = Object.keys(C).filter(x => { const c = C[x]; return !c.ficha && (!window.ARTES_SITE || [].concat(c.foto || []).some(f => arte.has(String(f).toLowerCase()) || arte.has(f))); }).sort();
    const nP = Math.round((D.pessoas || 22) * k), nAlto = Math.round((D.alto || 5) * k), nI = Math.round((D.indireta || 7) * k), nL = Math.max(1, Math.round((D.lugar || 2) * k));
    const L = [], tem = x => L.filter(y => y === x).length, falta = x => B.pede(x, { mesa: true }).filter(p => L.filter(y => y !== x && p.q(C[y])).length < p.n).length;
    // 1. quem entra: primeiro o tema, uma de cada; depois as segundas cópias; se faltar, os amigos e, por fim, quem combina no atributo
    const gente = pool.filter(x => C[x].tipo === 'parente'), forca = x => { const c = C[x]; return D.quem ? D.quem(c, x) : c.atk + c.def * .15 + (c.nivel === 4 ? 350 : 0) + (c.hab && [].concat(c.hab).length ? 200 : 0); };
    // carta que pede um parceiro que não vai estar no baralho perde a vez para outra
    const orfa = x => D.sozinho && B.pede(x, { mesa: true }).some(p => p.cita && !D.gente.some(n => p.cita.includes(n))) ? 900 : 0;
    const nota = x => forca(x) - orfa(x) - (D.semPar && (window.COMBOS_MESA || {})[x] ? D.semPar : 0) + ruido(x, id) * 240, porNota = X => [...X].sort((a, b) => nota(b) - nota(a) || (a < b ? -1 : 1));
    const doTema = x => { const c = C[x]; return D.gente ? eh(c, D.gente) : D.attr ? c.attr === D.attr : D.mundos ? D.mundos.includes(c.mundo) : true; };
    const niveis = { baixo: x => C[x].nivel <= 4, alto: x => C[x].nivel >= 5 };
    const poe = (X, ate, max) => { for (const x of X) { if (L.length >= ate) return; if (tem(x) < max) L.push(x); } };
    const altos = porNota(gente.filter(x => doTema(x) && niveis.alto(x))); poe(altos, nAlto, 1); if (D.fortes) poe(porNota(gente.filter(x => eh(C[x], D.fortes) && niveis.alto(x))), nAlto, 1); if (D.gente) poe(altos, nAlto, 2);
    const baixos = porNota(gente.filter(x => doTema(x) && niveis.baixo(x)));
    const largo = D.gente || D.mundos ? baixos : baixos.slice(0, 14); // nos estilos, menos cartas diferentes e mais cópias
    if (D.dobra) poe(largo.filter(x => D.dobra(C[x])).flatMap(x => [x, x]), nP, 2);
    poe(D.uma ? baixos : largo, nP, 1); if (!D.unico) poe(largo, nP, 2); // unico: uma cópia de cada, e o resto são os amigos
    if (D.amigos) { const X = porNota(gente.filter(x => eh(C[x], D.amigos) && niveis.baixo(x) && !doTema(x))); poe(X, nP, 1); poe(X, nP, 2); }
    if (L.length < nP) poe(porNota(gente.filter(x => niveis.baixo(x) && !L.includes(x))), nP, 1);
    // quem conta com alguém que não veio dá o lugar a outro do mesmo tema que funcione sozinho, ou com quem já está
    for (let v = 0; v < 30; v++) {
      const i = L.findIndex(x => falta(x) > 0 && !L['x' + x]); if (i < 0) break; const x = L[i], g = niveis.alto(x) ? altos : largo.concat(baixos), sai = L.splice(i, 1);
      const y = g.find(y => y !== x && tem(y) < 2 && falta(y) === 0); L.splice(i, 0, y || sai[0]); if (!y) L['x' + x] = 1;
    }
    for (const x of Object.keys(L)) if (x[0] === 'x') delete L[x];
    const cont = {}; for (const x of L) cont[C[x].attr] = (cont[C[x].attr] || 0) + 1;
    const attr = D.attr || Object.keys(cont).sort((a, b) => cont[b] - cont[a] || (a < b ? -1 : 1))[0];
    // 2. as magias: o estilo do baralho, o que cita quem está nele e o que serve sempre. Nunca uma que peça quem não veio
    const cita = x => { const G = B.pede(x, { mesa: true }); return G.length && G.every(p => L.filter(y => p.q(C[y])).length >= p.n) ? 2.2 : 0; };
    const valor = x => { const c = C[x]; return Math.min(GERAL[c.fx] || .8, D.teto || 9) + ((D.gosta || {})[c.fx] || 0) * 1.1 + (D.magia ? D.magia(c) : 0) + (c.sub === 'lugar' || c.fx === 'buffAttr' ? (c.alvoAttr === attr ? 1.6 : c.alvoAttr ? -2 : 0) : 0) + cita(x) + (D.mundos && D.mundos.includes(c.mundo) ? 1.2 : 0) + (D.gente && eh(c, D.gente) ? 1 : 0) + ruido(x, id) * 1.6; };
    const serve = x => { const c = C[x]; return !(c.fx === 'cartorio' && !(D.gente || []).includes('Virna')) && falta(x) === 0 && !(c.crescendo && id !== 'd-crescendo'); };
    const magia = (f, n, dobras) => { const ate = L.length + n, X = pool.filter(x => C[x].tipo !== 'parente' && f(C[x]) && serve(x)).sort((a, b) => valor(b) - valor(a) || (a < b ? -1 : 1));
      for (const x of X) { if (L.length >= ate) return; const q = D.dobra ? D.dobra({ ...C[x], id: x }) || dobras-- > 0 : dobras-- > 0; L.push(x); if (q && L.length < ate) L.push(x); } };
    magia(c => c.tipo === 'indireta', nI, Math.floor(nI / 3)); magia(c => c.sub === 'lugar', nL, 0); magia(c => c.tipo === 'truque' && c.sub !== 'lugar', T - L.length, 2);
    // 3. o baralho extra: só as Sincros que este baralho consegue fazer
    const par = s => { const X = L.filter(x => C[x].tipo === 'parente' && (s.juntos || C[x].nivel === s.nivel)); return s.pede ? s.pede.every(n => X.filter(x => eh(C[x], [n])).length >= 2) : X.length >= 4; };
    const S = window.SINCROS || {}, meus = new Set(L.map(x => C[x].mundo || 'familia'));
    const X = Object.keys(S).filter(x => par(S[x]) && [].concat(S[x].foto || []).some(f => !window.ARTES_SITE || arte.has(f))).sort((a, b) => (S[b].pede ? 1 : 0) - (S[a].pede ? 1 : 0) || (meus.has(S[b].mundo) ? 1 : 0) - (meus.has(S[a].mundo) ? 1 : 0) || ruido(b, id) - ruido(a, id));
    const porNivel = {}; L.extra = X.filter(x => { const n = S[x].nivel; porNivel[n] = (porNivel[n] || 0) + 1; return porNivel[n] <= (n === 4 ? D.extra || 7 : n === 3 ? 5 : 2); });
    L.attr = attr; L.mundo = 'mistura'; guarda.set(chave, L);
    return copia(L);
  }
  const copia = L => Object.assign([...L], { extra: [...L.extra], attr: L.attr, mundo: L.mundo });
  const DE = { Carlos: 'd-carlos', Virna: 'd-virna', Pedro: 'd-pedro', Milena: 'd-milena' };
  window.DECKS_PRONTOS = LISTA;
  window.Decks = { monta, ha: id => !!LISTA[id], de: nome => DE[nome], GRUPOS: [['pessoas', 'De alguém'], ['estilos', 'De estilo'], ['atributos', 'De atributo']] };
})();
