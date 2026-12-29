/* Duelo em Família · a Idade da Segunda-Feira (v186): caverna, clava e dinossauro, para a campanha 9 ("O Primeiro Domingo") e para todos os duelos.
   - ped...   : a coleção do mundo (o baralho "Pré-História" do menu).
   - lasca... : as cartas da campanha (historia: true), que também entram nos outros duelos.
   Este mundo não tem recurso próprio: cada carta faz o que está escrito nela.
   O nome do Lugar é o do cenário dele (campos/pedCaverna, campos/pedVale). Carregar depois de cartas-neve.js e antes de cartas-mesa.js.
   Pedidos das artes: PARTE 24 de acervo/PROMPTS-HISTORIA.txt. */
(() => {
  window.MUNDOS_PC.pedra = window.MUNDOS.pedra = 'A Idade da Segunda-Feira';
  const h = (quando, fx, texto, op = {}) => ({ quando, fx, ...op, texto });
  const adv = { alvo: 'parenteAdv' }, meu = { alvo: 'parenteMeu' };
  const casal = (nome, n) => h('sempre', 'casal', `Com ${nome === 'Zenê' ? 'o Tio Zenê' : nome === 'Carlos' || nome === 'Pedro' ? 'o ' + nome : 'a ' + nome} no seu campo, ganha ${n} de ATQ e DEF.`, { nomes: [nome], n });
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, hab, sabor, op) => ({ mundo: 'pedra', nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: `carta-pedra-${foto}`, hab, sabor, ...op });
  const T = (nome, sub, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'pedra', nome, tipo: 'truque', sub, arte, foto: `${sub === 'lugar' ? 'lugar' : 'carta'}-pedra-${foto}`, fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'pedra', nome, tipo: 'indireta', sub: gatilho === 'ativacao' ? 'resposta' : 'normal', gatilho, arte, foto: `carta-pedra-${foto}`, fx, efeito, sabor, ...op });
  const TRIBO = 'A Tribo', CAV = 'As Cavernas', BICHO = 'Mascotes';
  Object.assign(window.FICHAS, {
    dinozinho: { mundo: 'pedra', nome: 'Filhote Curioso', nivel: 1, atk: 500, def: 700, attr: 'bicho', arte: '🦕', foto: 'carta-pedra-filhote', sabor: 'Nasceu e chamou todo mundo de mãe.' },
  });
  Object.assign(window.CARTAS, {
    /* ================= a coleção ================= */
    pedCarlos: P('Carlos, o Inventor do Quase Fogo', 4, 1500, 1500, 'estudo', TRIBO, '🔥', 'carlos', h('entrar', 'comprar', 'Ao entrar: teve uma ideia e riscou na parede. Compre 1 carta.', { n: 1 }), 'Esfrega os gravetos desde cedo. Já saiu fumaça. Da cabeça.'),
    pedVirna: P('Virna, a Pintora de Parede', 4, 1500, 1700, 'amor', TRIBO, '🖐️', 'virna', h('entrar', 'escudar', 'Ao entrar: pintou um escudo e ele funcionou. Ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.', meu), 'Desenhou a família toda na parede. O Carlos saiu de barriga.'),
    pedPedro: P('Pedro, o Bom de Clava', 4, 1800, 1200, 'resenha', TRIBO, '🏏', 'pedro', h('sempre', 'perfura', 'Mão pesada: quando ele ataca alguém em defesa, a diferença entre o ATQ dele e a DEF também tira Paciência.'), 'Inventou a clava, o bastão e o pedido de desculpas.'),
    pedMilena: P('Milena, no Tricerátopo sem Placa', 4, 1650, 1200, 'bicho', TRIBO, '🦕', 'milena', h('venceu', 'atropelar', 'Quando ela vence uma batalha: não viu a preferencial. O adversário perde a metade do ATQ de quem caiu.'), 'Buzina com o chifre do meio.'),
    pedCarlosLivro: P('Carlos e o Primeiro Livro', 6, 2100, 2200, 'estudo', TRIBO, '🪨', 'carlos-livro', [h('entrar', 'espiarTopo', 'Ao entrar: virou a página, com alavanca. Veja as 5 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 5 }), casal('Virna', 500)], 'Pesa oitenta quilos. Tem duas páginas e uma nota de rodapé.'),
    pedVirnaPtero: P('Virna, de Carona no Pterodáctilo', 6, 2200, 2100, 'amor', TRIBO, '🦅', 'virna-ptero', [h('sempre', 'atacaDireto', 'Veio por cima: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).'), casal('Carlos', 500)], 'Pediu para ir na janela.'),
    pedPedroRex: P('Pedro, Queda de Braço com o Rex', 6, 2400, 1800, 'resenha', TRIBO, '💪', 'pedro-rex', [h('entrar', 'enfraquecer', 'Ao entrar: cansou o braço do outro. 1 Personagem do adversário perde 800 de ATQ até o fim do turno.', { n: 800, ...adv }), casal('Milena', 500)], 'O Rex tem o braço curto. O Pedro disse que valia assim mesmo.'),
    pedMilenaBronto: P('Milena e o Pescoçudo', 7, 2900, 2300, 'bicho', TRIBO, '🦕', 'milena-pescocudo', [h('entrar', 'devolver', 'Ao entrar: ele espirrou. 1 Personagem do adversário volta para a mão.', adv), casal('Pedro', 500)], 'Ela fala com ele às nove. Ele responde às onze.'),
    pedZene: P('Tio Zenê, a Primeira Lojinha', 6, 2300, 2100, 'familia', CAV, '🪙', 'tio-zene', [h('sempre', 'maoCheia', 'Mão de Vaca: ganha 100 de ATQ por cada carta na sua mão.', { n: 100 }), h('entrar', 'danoTodos', 'Ao entrar: inventou o dinheiro e já cobrou. Cada adversário perde 300.', { n: 300 })], 'Vende pedra. Aceita pedra. Dá troco em pedra menor.', { chama: ['Rosely'] }),
    pedRosely: P('Tia Rosely, o Primeiro Caldo', 3, 800, 1600, 'familia', CAV, '🍲', 'tia-rosely', [h('entrar', 'cem', 'Ao entrar: qualquer cem já ajuda. Cada adversário perde 100 e você recupera 100 por cada um.', { n: 100 }), casal('Zenê', 600)], 'Ferveu uma pedra. Pôs um salzinho. Ficou bom.'),
    pedBibia: P('Tia Bibia, a Fofoca na Parede', 3, 1000, 1500, 'familia', CAV, '🗣️', 'tia-bibia', h('entrar', 'espiarMao', 'Ao entrar: já sabia antes de inventarem a fala. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.'), 'Descobriu quem inventou o fogo. E com quem ele estava.'),
    pedLucymar: P('Dona Lucymar, a Porteira da Caverna', 4, 1000, 2000, 'familia', CAV, '🚪', 'lucymar', h('sempre', 'aura', 'Limpou o pé antes de entrar? Seus Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ.', { nomes: ['Virna'], def: 700, atk: 200 }), 'A caverna não tem porta. Com ela ali, nem precisa.'),
    pedHeitor: P('Heitor, o Fiscal da Fogueira', 5, 2250, 1800, 'familia', CAV, '🚨', 'heitor', h('sempre', 'porAliado', 'Irmão mais velho: ganha 400 de ATQ por cada Carlos no seu campo.', { nomes: ['Carlos'], n: 400 }), 'O fogo tem dois dias. A multa por fogo tem três.'),
    pedPaulo: P('Paulo Solares, o Carteiro de Pedra', 4, 1500, 1500, 'estudo', CAV, '🪨', 'paulo', [h('entrar', 'comprar', 'Ao entrar: entregou a correspondência, com um carrinho. Compre 2 cartas.', { n: 2 }), h('sair', 'descartarMeu', 'Ao sair: uma delas rachou no caminho. Você descarta 1 aleatória.', { n: 1 })], 'A carta diz "chego amanhã". Foi escrita no verão passado.'),
    pedGoodEnd: P('Good End, o Homem Sapiens Demais', 6, 2200, 2200, 'estudo', CAV, '🧠', 'good-end', h('sempre', 'aura', 'Deu aula de como ficar de pé: seus outros Personagens 🎓 Estudo ganham 500 de ATQ.', { attr: 'estudo', atk: 500 }), 'Orientou a roda. Pediu só que fosse mais redonda.'),
    pedVenancio: P('Venâncio, Vestido de Dinossauro', 4, 1000, 1000, 'resenha', CAV, '🦖', 'venancio', h('entrar', 'copiarForca', 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.', adv), 'A manada desconfiou do zíper. Ninguém sabia o que era zíper.'),
    pedGemeos: P('Kauã e Ian, os Donos do Eco', 3, 1200, 1200, 'resenha', CAV, '👬', 'gemeos', h('entrar', 'buscar', 'Ao entrar: um chamou e o outro respondeu. Busque no baralho o Grito na Caverna.', { nomes: ['Grito na Caverna'], qualquer: true }), 'O eco parou de responder. Pediu cinco minutos.'),
    pedLhama: P('A Lhama das Cavernas', 3, 1300, 1200, 'bicho', BICHO, '🦙', 'lhama', casal('Milena', 400), 'Já existia antes de todo mundo. Já estava de mau humor.', { chama: ['Milena'] }),
    pedAmora: P('Amora, Dente-de-Sabre de Colo', 3, 1100, 1200, 'bicho', BICHO, '🐈‍⬛', 'amora', h('entrar', 'enfraquecer', 'Ao entrar: mostrou os dentes novos. 1 Personagem do adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'Os dentes são enormes. O miado continua o mesmo.', { chama: ['Virna'] }),
    pedGataMae: P('Gata Mãe, a Primeira a Domesticar Alguém', 4, 900, 2100, 'bicho', BICHO, '🐾', 'gata-mae', h('sair', 'voltarMao', 'Sete vidas: quando vai para o Cemitério, volta para a sua mão.'), 'Apareceu um dia na caverna. No outro, a caverna era dela.'),
    pedCarlotinho: P('Carlotinho, o Fóssil Fofo', 4, 900, 2100, 'bicho', BICHO, '🧸', 'carlotinho', h('sempre', 'provoca', 'Enquanto ele estiver para cima, o adversário só pode atacar o Carlotinho.'), 'Tem milhões de anos e nenhuma costura solta.'),
    // truques
    pedBolsa: T('A Bolsa Cheia de Pedra', 'normal', '👜', 'bolsa', 'comprar', 'Compre 2 cartas.', 'Tem a pedra boa, a pedra reserva e a pedra que ela não acha.', { n: 2 }),
    pedGrito: T('Grito na Caverna', 'normal', '📣', 'grito', 'enfraquecer', '1 Personagem do adversário perde 800 de ATQ até o fim do turno.', 'O eco voltou com outra opinião.', { n: 800, ...adv }),
    pedClava: T('A Clava de Domingo', 'equip', '🏏', 'clava', 'equipar', 'Equipe a um Personagem seu: ele ganha 500 de ATQ. Se for um Pedro, ganha 900. Se ele sair do campo, o Equipamento vai junto.', 'A de segunda tem prego. Esta tem um lacinho.', { ...meu, alvoAttr: 'resenha', equip: { atk: 500, nomes: ['Pedro'], atkNome: 900 } }),
    pedCostela: T('Costela Maior que a Mesa', 'rapida', '🍖', 'costela', 'curar', 'Recupere 800 de Paciência.', 'Serve doze pessoas. Ou o Pedro.', { n: 800 }),
    pedTroca: T('Troca Justa', 'normal', '⚖️', 'troca', 'cobranca', 'O adversário perde 200 de Paciência para cada carta na mão dele.', 'Uma pedra por duas pedras. A mais bonita ficou com quem propôs.', { n: 200 }),
    pedPiche: T('Pisou no Piche', 'normal', '🫠', 'pisou-piche', 'prender', '1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', 'Parecia uma poça. Era um compromisso.', adv),
    pedEstouro: T('Estouro da Manada', 'normal', '🦬', 'estouro', 'buffTodos', 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', 'Ninguém sabe do que estão correndo. Correram também.', { n: 500 }),
    pedReuniao: T('Reunião da Tribo', 'normal', '🪘', 'reuniao', 'chamarIguais', 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', 'Podia ter sido uma pintura na parede.'),
    pedCaverna: T('A Caverna com Vista', 'lugar', '🕳️', 'caverna', 'lugar', 'Fica no campo. Em todo turno seu, alguém achou um cantinho seco: ganhe 250 de Paciência.', 'Dois quartos, uma goteira e um urso. O urso está de saída.', { alvoAttr: 'familia', lugar: { cada: 1, fx: 'curar', n: 250, texto: 'alguém achou um cantinho seco: ganhe 250 de Paciência.' } }),
    pedVale: T('O Vale das Samambaias', 'lugar', '🌿', 'vale', 'lugar', 'Fica no campo. A cada 2 turnos seus, uma samambaia se abriu e tinha coisa dentro: compre 1 carta.', 'Cada folha é do tamanho de uma canoa. Já usaram uma de canoa.', { alvoAttr: 'bicho', lugar: { cada: 2, fx: 'comprar', n: 1, texto: 'uma samambaia se abriu e tinha coisa dentro: compre 1 carta.' } }),
    // indiretas
    pedFingiu: I('Fingiu que Era Pedra', 'ataque', '🪨', 'fingiu-pedra', 'anularAtaque', 'Quando um adversário atacar você: ficou bem quietinho e passou por pedra. Anule o ataque.', 'Sentaram em cima dele. Ele aguentou.'),
    pedBuraco: I('Buraco com Folha em Cima', 'invocacao', '🍃', 'buraco-folha', 'destruirInvocado', 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', 'Funciona desde sempre. Ninguém nunca olha para baixo.', { minAtk: 1500 }),
    pedVoltou: I('A Clava Voltou', 'ataque', '🪃', 'clava-voltou', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Jogou longe, com muito orgulho. O orgulho durou três segundos.'),
    pedMigrou: I('Foi Junto com a Manada', 'invocacao', '🐾', 'foi-manada', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Só ia atravessar a rua. Acordou em outro continente.'),
    pedCheio: I('Comeu Demais e Deitou', 'fimTurno', '😴', 'comeu-demais', 'cansar', 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', 'Ainda sobrou meio mamute. Ele olhou e suspirou.'),
    pedEco: I('O Eco Respondeu', 'ativacao', '🔊', 'eco-respondeu', 'anularAtivacao', 'Quando um adversário ativar um Truque ou Indireta: anule a ativação.', '"Quem é?", ele gritou. "Agora não", disse a caverna.'),
  });
  window.DECKS.pedra = [
    ['pedCarlos', 2], ['pedVirna', 2], ['pedPedro', 2], ['pedMilena', 2], ['pedCarlosLivro', 1], ['pedVirnaPtero', 1], ['pedPedroRex', 1], ['pedMilenaBronto', 1],
    ['pedZene', 1], ['pedRosely', 1], ['pedBibia', 1], ['pedLucymar', 1], ['pedHeitor', 1], ['pedPaulo', 1], ['pedGoodEnd', 1], ['pedVenancio', 1], ['pedGemeos', 1],
    ['pedLhama', 1], ['pedAmora', 1], ['pedGataMae', 1], ['pedCarlotinho', 1],
    ['pedBolsa', 2], ['pedGrito', 2], ['pedClava', 1], ['pedCostela', 2], ['pedTroca', 1], ['pedPiche', 1], ['pedEstouro', 1], ['pedReuniao', 1], ['pedCaverna', 1], ['pedVale', 1],
    ['pedFingiu', 2], ['pedBuraco', 1], ['pedVoltou', 1], ['pedMigrou', 1], ['pedCheio', 1], ['pedEco', 2],
  ];
  const chama = (nome, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel: 4, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de 4 estrelas (1 vez por turno).` });
  Object.assign(window.COMBOS_TEMAS, { pedCarlos: chama('Pedro', 'Ao entrar: precisava de alguém para segurar a pedra.'), pedPedro: chama('Carlos', 'Ao entrar: quebrou uma coisa e foi perguntar o que era.'), pedVirna: chama('Milena', 'Ao entrar: faltava a prima no desenho.'), pedMilena: chama('Virna', 'Ao entrar: tinha lugar na garupa do tricerátopo.') });

  /* ================= as cartas da campanha 9 =================
     Bem (A Tribo do Descanso): junta gente, pinta, cozinha e traz de volta quem ficou para trás.
     Mal (A Firma da Pedra): marca ponto, corta a folga e acorda todo mundo às cinco. */
  const H = { historia: true }, BEM = 'A Tribo do Descanso', MAL = 'A Firma da Pedra';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    lascaCarlosChefe: P('Carlos, o Chefe da Segunda-Feira', 7, 2900, 2300, 'estudo', 'O Vilão', '🗿', 'carlos-chefe', [
      h('entrar', 'devolver', 'Ao entrar: mandou alguém voltar e trocar de pele. 1 Personagem do adversário volta para a mão.', adv),
      h('causou', 'comprar', 'Quando ele tira Paciência em batalha: abriu mais uma vaga. Compre 1 carta.', { n: 1 })], 'Marcou reunião para as cinco. Vai chegar às nove.', H),
    lascaVirnaRex: P('Virna, a Dona do Rex Despertador', 7, 2800, 2600, 'amor', 'A Vilã', '🦖', 'virna-rex', [
      h('entrar', 'enfraquecerTodos', 'Ao entrar: o Rex cantou bem no ouvido. Os Personagens do adversário perdem 500 de ATQ até o fim do turno.', { n: 500 }),
      h('turno', 'danoTodos', 'No começo do seu turno: cantou de novo. O adversário perde 200 de Paciência.', { n: 200 })], 'Não tem botão de soneca. Tem dente.', H),
    lascaCarlosPonto: P('Carlos, Batendo o Ponto', 4, 1700, 1300, 'estudo', MAL, '⛏️', 'carlos-ponto', h('sair', 'comprar', 'Ao sair: deixou a vaga anunciada na parede. Compre 1 carta.', { n: 1 }), 'O ponto é uma pedra. Ele bate de verdade.', H),
    lascaVirnaSino: P('Virna, Tirando Todo Mundo da Cama', 4, 1600, 1600, 'amor', MAL, '📯', 'virna-sino', h('entrar', 'enfraquecer', 'Ao entrar: puxou a pele de urso de alguém. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.', { n: 600, ...adv }), 'Ela acordou às quatro só para isso.', H),
    lascaZeneAluguel: P('Tio Zenê, o Aluguel da Caverna', 5, 2250, 1900, 'familia', MAL, '🧾', 'zene-aluguel', h('turno', 'danoTodos', 'No começo do seu turno: venceu o mês, que ele acabou de inventar. O adversário perde 200 de Paciência.', { n: 200 }), 'O urso paga em dia.', H),
    lascaHeitorConta: P('Heitor, Contando as Pedras', 4, 1500, 1900, 'familia', MAL, '📋', 'heitor-conta', h('defender', 'enfraquecerAtacante', 'Quando for atacado em defesa: faltou uma, e ele achou quem pegou. O atacante perde 600 de ATQ.', { n: 600 }), 'São quatrocentas e doze. Ontem eram quatrocentas e treze.', H),
    // ---------- os heróis ----------
    lascaCarlosSois: P('Carlos, o Contador de Sóis', 7, 2700, 2500, 'estudo', 'O Herói', '☀️', 'carlos-heroi', [
      h('entrar', 'invocarDoBaralho', 'Ao entrar: contou de novo e faltava alguém. Um Personagem de até 3 estrelas vem do baralho direto para o campo.', { nivelMax: 3 }),
      h('sempre', 'aura', 'Dia de sol: seus outros Personagens ganham 200 de ATQ e 200 de DEF.', { atk: 200, def: 200 })], 'Contou seis sóis de trabalho. No sétimo, sentou.', H),
    lascaVirnaPintora: P('Virna, a Pintora do Calendário', 7, 2700, 2700, 'amor', 'A Heroína', '🎨', 'virna-heroi', [
      h('entrar', 'resgatar', 'Ao entrar: pintou de volta quem tinha se apagado. Traga para a mão o Personagem mais forte do seu Cemitério.'),
      h('turno', 'curar', 'No começo do seu turno: coloriu mais um dia. Recupere 400 de Paciência.', { n: 400 })], 'O domingo ela pintou de amarelo. E passou da borda.', H),
    lascaCarlosRisco: P('Carlos, Riscando a Parede', 3, 1200, 1400, 'estudo', BEM, '✏️', 'carlos-risco', h('entrar', 'espiarTopo', 'Ao entrar: conferiu os risquinhos. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'Um risco por dia. Pulou um. Ninguém pode saber.', H),
    lascaVirnaTinta: P('Virna, com Tinta até o Cotovelo', 3, 1100, 1700, 'amor', BEM, '🖌️', 'virna-tinta', h('entrar', 'curar', 'Ao entrar: carimbou a mão de todo mundo. Recupere 600 de Paciência.', { n: 600 }), 'A tinta é de amora. Metade foi para a parede.', H),
    lascaPedroMenir: P('Pedro, com o Menir nas Costas', 4, 1900, 1000, 'resenha', BEM, '🗿', 'pedro-menir', h('venceu', 'temperar', 'Quando ele vence uma batalha: pegou o jeito. Ganha 300 de ATQ enquanto estiver no campo.', { n: 300 }), 'Perguntaram onde era para pôr. Ele já passou do lugar.', H),
    lascaMilenaOvo: P('Milena, a Babá do Ovo', 4, 1500, 1300, 'bicho', BEM, '🥚', 'milena-ovo', h('entrar', 'fichas', 'Ao entrar: o ovo abriu. Entra no seu campo 1 ficha Filhote Curioso (1 estrela, ATQ 500, DEF 700), em defesa.', { qualFicha: 'dinozinho', n: 1 }), 'Disse que era só por uma tarde.', H),
    // ---------- Truques ----------
    lascaPedraDomingo: T('A Pedra do Domingo', 'normal', '🪨', 'pedra-domingo', 'cardapio', 'É domingo, e ninguém manda em você. Escolha 1: recupere 1000 de Paciência; ou o seu Personagem mais forte ganha 800 de ATQ neste turno; ou compre 1 carta.', 'Seis riscos e um sol. Quem riscou o sol estava deitado.', { ...H, ops: [{ id: 'dormir', nome: 'Dormir até Tarde', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'jogar', nome: 'Jogar Bola', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'visita', nome: 'Receber Visita', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }] }),
    lascaNinhada: T('A Ninhada', 'normal', '🐣', 'ninhada', 'fichas', 'Entram no seu campo 2 fichas Filhote Curioso (1 estrela, ATQ 500, DEF 700), em defesa. Servem de sacrifício.', 'Eram dois ovos. São dois problemas.', { ...H, qualFicha: 'dinozinho', n: 2 }),
    lascaHoraExtra: T('Hora Extra', 'normal', '⏳', 'hora-extra', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', 'Ainda não inventaram a hora. A extra já.', { ...H, ...adv }),
    lascaPele: T('Todo Mundo Embaixo da Pele de Urso', 'rapida', '🐻', 'pele-urso', 'blindar', 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', 'Cabem seis. O sétimo é o urso.', { ...H, gatilho: 'ataque' }),
    lascaFossil: T('Virou Fóssil', 'normal', '🦴', 'virou-fossil', 'ferias', '1 Personagem do adversário sai do campo, perde o próximo turno do dono e volta no turno seguinte dele.', 'Deitou só um pouquinho. Tiveram que escavar.', { ...H, ...adv }),
    lascaFaisca: T('Agora Pegou!', 'normal', '🔥', 'agora-pegou', 'reviver', 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 5 estrelas).', 'O fogo veio na tentativa trezentos e um. A sobrancelha foi na trezentos e dois.', { ...H, nivelMax: 5 }),
    // ---------- Indiretas ----------
    lascaMeio: I('Meio Expediente', 'invocacao', '🌗', 'meio-expediente', 'meiaForca', 'Quando o adversário invocar um Personagem: ele só trabalha até o almoço. Fica com metade do ATQ enquanto estiver no campo.', 'Veio de manhã. Só o corpo.', H),
    lascaEscureceu: I('O Sol se Pôs Mais Cedo', 'ataque', '🌄', 'sol-se-pos', 'encerrarBatalha', 'Quando o adversário atacar: escureceu, e ninguém inventou a luz. O ataque para, e a Batalha dele acaba.', 'Bateu o dedinho numa pedra. Escolheu bem, entre milhares.', H),
    lascaIgualzinho: I('Pintou Igualzinho', 'invocacao', '🖼️', 'pintou-igual', 'copiaPirata', 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', 'A pintura saiu da parede. O modelo não gostou do nariz.', { ...H, minAtk: 1000 }),
    lascaTroco: I('Quem Atira a Primeira Pedra', 'dano', '🪨', 'primeira-pedra', 'troco', 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', 'A segunda já estava pronta.', { ...H, n: 1500 }),
    lascaSoneca: I('A Primeira Soneca', 'invocacao', '💤', 'primeira-soneca', 'adormecer', 'Quando o adversário invocar um Personagem: ele pega no sono e fica virado para baixo, em defesa.', 'A tribo achou que era grave. Hoje todo mundo quer.', H),
  });
  /* Sincros: dois Personagens seus com as mesmas estrelas. lado: só na campanha; pede e mesa: só fora dela. */
  const S = (nome, nivel, atk, def, attr, arte, foto, hab, sabor, op) => ({ mundo: 'pedra', nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: `carta-sincro-pedra-${foto}`, hab, sabor, ...op });
  const bem = { ...H, lado: 'bem' }, mal = { ...H, lado: 'mal' };
  Object.assign(window.SINCROS, {
    sincLascaCarro: S('Pedro e Milena, o Primeiro Carro', 4, 2500, 2000, 'resenha', '🛞', 'carro', h('entrar', 'destruirFundoAdv', 'Ao entrar: o freio é o pé dele. Mande 1 carta da fila de trás do adversário para o Cemitério.', { n: 1 }), 'Ele corre por baixo. Ela reclama por cima.', bem),
    sincLascaAlmoco: S('O Almoço da Tribo', 3, 1800, 2000, 'familia', '🍖', 'almoco', h('entrar', 'curar', 'Ao entrar: todo mundo repetiu. Recupere 900 de Paciência.', { n: 900 }), 'Começou ao meio-dia. Ainda não inventaram o fim.', bem),
    sincLascaCapatazes: S('Os Fiscais da Soneca', 4, 2600, 1800, 'familia', '🔔', 'capatazes', h('entrar', 'devolver', 'Ao entrar: pegaram um cochilando. 1 Personagem do adversário volta para a mão.', adv), 'Revezam para vigiar. Um dorme em pé.', mal),
    sincLascaCama: S('A Cama de Penas de Rex', 3, 1700, 2300, 'amor', '🪶', 'cama', h('entrar', 'danoTodos', 'Ao entrar: descontou o travesseiro do salário. O adversário perde 500 de Paciência.', { n: 500 }), 'Macia, quente e só para a chefia. O Rex está pelado e magoado.', mal),
    sincPedAmigos: S('Carlos e Pedro, a Roda Quadrada', 4, 2500, 2000, 'resenha', '🟫', 'amigos', h('entrar', 'comprar', 'Ao entrar: a versão dois já está em estudo. Compre 1 carta.', { n: 1 }), 'Um calculou, o outro empurrou. Ela não desce, e isso é uma vantagem.', { mesa: true, pede: ['Carlos', 'Pedro'] }),
    sincPedPrimas: S('Virna e Milena, a Garupa do Pterodáctilo', 4, 2400, 2200, 'amor', '🦅', 'primas', h('entrar', 'enfraquecerTodos', 'Ao entrar: rasante duplo. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.', { n: 500 }), 'Uma mostra o caminho. A outra mostra a língua.', { mesa: true, pede: ['Virna', 'Milena'] }),
  });
})();
