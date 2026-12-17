/* Cartas de TESTE da mesa. São genéricas, só para testar a tela e o fluxo.
   As cartas de verdade vão sair das histórias da Coletânea. */
window.CARTAS = {
  // ---------- Parentes (monstros) ----------
  bebe:          { nome: 'Bebê da Família',    tipo: 'parente', nivel: 1, atk: 300,  def: 500,  temp: '😇', papel: 'Criança', arte: '👶', sabor: 'Não faz nada o dia inteiro e ainda é o centro das atenções.' },
  caramelo:      { nome: 'Cachorro Caramelo',  tipo: 'parente', nivel: 2, atk: 800,  def: 600,  temp: '😴', papel: 'Pet',     arte: '🐕', sabor: 'Ninguém sabe de quem ele é. Todo mundo dá comida.' },
  primo:         { nome: 'Primo do Videogame', tipo: 'parente', nivel: 3, atk: 1200, def: 900,  temp: '😴', papel: 'Primo',   arte: '🎮', sabor: 'Só mais uma partida. Faz três horas.' },
  tiazap:        { nome: 'Tia do Zap',         tipo: 'parente', nivel: 3, atk: 1000, def: 1400, temp: '🗣️', papel: 'Tia',     arte: '📱', sabor: 'Bom dia com flor, corrente e notícia duvidosa antes das 6.' },
  pave:          { nome: 'Tio do Pavê',        tipo: 'parente', nivel: 4, atk: 1600, def: 1000, temp: '🎭', papel: 'Tio',     arte: '🍮', sabor: '"É pavê ou pra comer?" Todo Natal.' },
  cunhado:       { nome: 'Cunhado Folgado',    tipo: 'parente', nivel: 4, atk: 1400, def: 1500, temp: '😴', papel: 'Cunhado', arte: '🛋️', sabor: 'Chegou pro almoço. Ficou pro jantar. Dormiu no sofá.' },
  maebrava:      { nome: 'Mãe Brava',          tipo: 'parente', nivel: 4, atk: 1800, def: 1200, temp: '🔥', papel: 'Mãe',     arte: '🩴', sabor: 'Conta até três. Nunca precisa chegar no três.' },
  sogra:         { nome: 'Sogra Fiscal',       tipo: 'parente', nivel: 5, atk: 2100, def: 1600, temp: '🗣️', papel: 'Sogra',   arte: '🧐', sabor: 'Passou o dedo no móvel. Achou poeira. Achou defeito. Achou você.' },
  churrasqueiro: { nome: 'Pai no Churrasco',   tipo: 'parente', nivel: 6, atk: 2300, def: 1800, temp: '🔥', papel: 'Pai',     arte: '🍖', sabor: 'Ninguém toca na churrasqueira. Ninguém.' },
  vo:            { nome: 'Vó Coruja',          tipo: 'parente', nivel: 7, atk: 2600, def: 2400, temp: '😇', papel: 'Vó',      arte: '👵', sabor: 'Você tá magro. Come mais. Leva marmita.' },

  // ---------- Mutretas (magias) ----------
  audio:     { nome: 'Áudio de 5 Minutos', tipo: 'mutreta', sub: 'normal', arte: '🎙️', fx: 'comprar2', efeito: 'Compre 2 cartas.', sabor: '"Oi, gente, é rapidinho…"' },
  chinelada: { nome: 'Chinelada',          tipo: 'mutreta', sub: 'normal', arte: '🩴', fx: 'destruir', alvo: 'parenteAdv', efeito: 'Escolha 1 Parente de um adversário e mande para a Geladeira.', sabor: 'Lançamento de longa distância. Nunca erra.' },
  marmita:   { nome: 'Marmita da Vó',      tipo: 'mutreta', sub: 'normal', arte: '🍱', fx: 'curar', efeito: 'Recupere 1000 de Paciência.', sabor: 'Tem comida pra semana. E pro vizinho.' },
  pizza:     { nome: 'Chegou a Pizza',     tipo: 'mutreta', sub: 'rapida', arte: '🍕', gatilho: 'ataque', fx: 'pizza', alvo: 'parenteMeu', efeito: '1 Parente seu ganha 700 de ATQ até o fim do turno. Virada no campo, dá para usar quando te atacarem.', sabor: 'A briga para na hora.' },
  pix:       { nome: 'Pix Errado',         tipo: 'mutreta', sub: 'rapida', arte: '💸', fx: 'pix', alvo: 'jogadorAdv', efeito: '1 adversário perde 500 de Paciência.', sabor: '"Manda de volta?" Visualizou e não respondeu.' },
  fofoca:    { nome: 'Fofoca no Grupo',    tipo: 'mutreta', sub: 'normal', arte: '🤫', fx: 'coroa', efeito: 'O jogador com a Coroa (mais Paciência) perde 700. Se a Coroa for sua, não acontece nada.', sabor: '"Não fui eu que contei, tá?"' },
  churrasco: { nome: 'Churrasco de Domingo', tipo: 'mutreta', sub: 'lugar', arte: '🔥', fx: 'lugar', efeito: 'Lugar. Todos os Parentes em campo ganham 300 de ATQ.', sabor: 'Começa ao meio-dia. Termina segunda.' },
  arcond:    { nome: 'Sala com Ar no 16',  tipo: 'mutreta', sub: 'lugar', arte: '❄️', fx: 'lugar', efeito: 'Lugar. Todos os Parentes em campo ganham 500 de DEF.', sabor: 'Ninguém sai da sala. Ninguém mexe no controle.' },

  // ---------- Indiretas (armadilhas) ----------
  pagodepois: { nome: 'Eu Pago Depois',          tipo: 'indireta', sub: 'normal',   arte: '🧾', gatilho: 'ataque',    fx: 'anularAtaque',     efeito: 'Quando um adversário atacar você: anule o ataque.', sabor: 'Ele nunca paga. E ninguém tem coragem de cobrar.' },
  chamaamae:  { nome: 'Vou Chamar a Mãe',        tipo: 'indireta', sub: 'normal',   arte: '📢', gatilho: 'ataque',    fx: 'destruirAtacante', efeito: 'Quando um adversário atacar você: mande o Parente que atacou para a Geladeira.', sabor: '"MAAAÃE!"' },
  climao:     { nome: 'Climão',                  tipo: 'indireta', sub: 'normal',   arte: '😶', gatilho: 'invocacao', fx: 'destruirInvocado', efeito: 'Quando um adversário Invocar um Parente com 1500 ou mais de ATQ: mande esse Parente para a Geladeira.', sabor: 'Chegou na festa e todo mundo ficou quieto.' },
  naofoiisso: { nome: 'Não Foi Isso Que Eu Disse', tipo: 'indireta', sub: 'resposta', arte: '🙊', gatilho: 'ativacao',  fx: 'anularAtivacao',   efeito: 'Quando um adversário ativar uma Mutreta ou Indireta: anule a ativação e mande a carta para a Geladeira.', sabor: 'Você entendeu errado. Como sempre.' },
  status:     { nome: 'Indireta no Status',      tipo: 'indireta', sub: 'normal',   arte: '💬', gatilho: 'livre',     fx: 'status', alvo: 'jogadorAdv', efeito: 'A qualquer momento: 1 adversário perde 600 de Paciência.', sabor: '"Tem gente que…" Todo mundo sabe quem é.' },
};

/* Baralho sorteado: mesma receita de docs/CRIANDO-CARTAS.md (24 cartas), esticada para outros tamanhos. */
window.montarBaralho = function (tamanho) {
  const k = (tamanho || 24) / 24;
  const pega = (ids, n, max = 3) => {
    const cont = {}, out = [];
    n = Math.round(n * k);
    while (out.length < n) {
      const id = ids[Math.floor(Math.random() * ids.length)];
      if ((cont[id] || 0) >= max) continue;
      cont[id] = (cont[id] || 0) + 1;
      out.push(id);
    }
    return out;
  };
  const lista = [
    ...pega(['bebe', 'caramelo', 'primo', 'tiazap', 'pave', 'cunhado', 'maebrava'], 9, 4),
    ...pega(['sogra', 'churrasqueiro'], 3),
    ...pega(['vo'], 1, 2),
    ...pega(['audio', 'chinelada', 'marmita', 'pizza', 'pix', 'fofoca'], 6),
    ...pega(['pagodepois', 'chamaamae', 'climao', 'naofoiisso', 'status'], 4),
    ...pega(['churrasco', 'arcond'], 1, 2),
  ];
  while (lista.length < tamanho) lista.push('primo');
  return lista.slice(0, tamanho);
};
