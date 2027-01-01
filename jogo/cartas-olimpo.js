/* Duelo em Família · o Olimpo da Louça Suja (v187): coluna, toga e prato, para a campanha 10 ("A Esponja de Ouro") e para todos os duelos.
   - oli...   : a coleção do mundo (o baralho "Olimpo" do menu).
   - louca... : as cartas da campanha (historia: true), que também entram nos outros duelos.
   Este mundo não tem recurso próprio: cada carta faz o que está escrito nela.
   O nome do Lugar é o do cenário dele (campos/oliSalao, campos/oliRio). Carregar depois de cartas-pedra.js e antes de cartas-mesa.js.
   Pedidos das artes: PARTE 27 de acervo/PROMPTS-HISTORIA.txt. */
(() => {
  window.MUNDOS_PC.olimpo = window.MUNDOS.olimpo = 'O Olimpo da Louça Suja';
  const h = (quando, fx, texto, op = {}) => ({ quando, fx, ...op, texto });
  const adv = { alvo: 'parenteAdv' }, meu = { alvo: 'parenteMeu' };
  const casal = (nome, n) => h('sempre', 'casal', `Com ${nome === 'Zenê' ? 'o Tio Zenê' : nome === 'Carlos' || nome === 'Pedro' ? 'o ' + nome : 'a ' + nome} no seu campo, ganha ${n} de ATQ e DEF.`, { nomes: [nome], n });
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, hab, sabor, op) => ({ mundo: 'olimpo', nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: `carta-olimpo-${foto}`, hab, sabor, ...op });
  const T = (nome, sub, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'olimpo', nome, tipo: 'truque', sub, arte, foto: `${sub === 'lugar' ? 'lugar' : 'carta'}-olimpo-${foto}`, fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'olimpo', nome, tipo: 'indireta', sub: gatilho === 'ativacao' ? 'resposta' : 'normal', gatilho, arte, foto: `carta-olimpo-${foto}`, fx, efeito, sabor, ...op });
  const HEROIS = 'Os Semi-Heróis', MONTE = 'O Monte', BICHO = 'Mascotes';
  Object.assign(window.FICHAS, {
    ajudante: { mundo: 'olimpo', nome: 'Soldadinho de Avental', nivel: 1, atk: 500, def: 700, attr: 'resenha', arte: '🪖', foto: 'carta-olimpo-soldadinho', sabor: 'Saiu do cavalo para guerrear. Deram um pano de prato para ele.' },
  });
  Object.assign(window.CARTAS, {
    /* ================= a coleção ================= */
    oliCarlos: P('Carlos, o Filósofo da Pia', 4, 1500, 1500, 'estudo', HEROIS, '🏛️', 'carlos', h('entrar', 'recuperarTruque', 'Ao entrar: pensou melhor. Traga 1 Truque do seu Cemitério de volta para a mão.'), '"Se ninguém viu o prato, ele está sujo?" Está.'),
    oliVirna: P('Virna, a Tecelã do Destino', 4, 1500, 1700, 'amor', HEROIS, '🧵', 'virna', h('rapido', 'enfraquecerInvocado', 'Efeito rápido (1 vez por turno): quando o adversário invocar um Personagem, ela dá um nó no fio dele. Ele perde 600 de ATQ até o fim do turno.', { gatilho: 'invocacao', n: 600 }), 'Teceu o futuro de todo mundo. O do Carlos tem barra de feijão.'),
    oliPedro: P('Pedro, os Doze Trabalhos e Meio', 4, 1800, 1200, 'resenha', HEROIS, '💪', 'pedro', h('venceu', 'temperar', 'Mais um para a lista: quando vence uma batalha, ganha 300 de ATQ enquanto estiver no campo.', { n: 300 }), 'O meio que falta é tirar o lixo.'),
    oliMilena: P('Milena, a Fúria da Biga', 4, 1600, 1300, 'bicho', HEROIS, '🏇', 'milena', h('sempre', 'atacaDireto', 'Ultrapassou pela arquibancada: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).'), 'Buzinou para o Sol. O Sol deu passagem.'),
    oliCarlosLabirinto: P('Carlos, o Arquiteto do Labirinto', 6, 2100, 2200, 'estudo', HEROIS, '🧩', 'carlos-labirinto', [h('entrar', 'espiarTopo', 'Ao entrar: abriu a planta. Veja as 5 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 5 }), casal('Virna', 500)], 'Projetou tudo sozinho. Está lá dentro até hoje.'),
    oliVirnaEstrelas: P('Virna, a Costureira das Constelações', 6, 2200, 2300, 'amor', HEROIS, '🌌', 'virna-estrelas', [h('ativar', 'escudar', 'Uma vez por turno: ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.', meu), casal('Carlos', 500)], 'Aquela ali não é a Ursa. É a Amora de barriga para cima.'),
    oliPedroMundo: P('Pedro, Segurando o Céu com uma Mão', 6, 2400, 1800, 'resenha', HEROIS, '🌐', 'pedro-ceu', [h('sempre', 'escudoTurno', 'Na primeira vez, em cada turno, que ele iria para o Cemitério, ele não vai.'), casal('Milena', 500)], 'A outra mão está com o celular.'),
    oliMilenaPegaso: P('Milena e a Lhama Alada', 7, 2900, 2300, 'bicho', HEROIS, '🪽', 'milena-lhama', [h('entrar', 'devolver', 'Ao entrar: a lhama bateu as asas. 1 Personagem do adversário volta para a mão.', adv), casal('Pedro', 500)], 'Era para vir um cavalo. A lhama chegou antes.'),
    oliZene: P('Tio Zenê, o Barqueiro do Troco', 6, 2300, 2100, 'familia', MONTE, '🛶', 'tio-zene', [h('sempre', 'maoCheia', 'Mão de Vaca: ganha 100 de ATQ por cada carta na sua mão.', { n: 100 }), h('entrar', 'danoTodos', 'Ao entrar: cobrou a travessia. Cada adversário perde 300.', { n: 300 })], 'A ida é uma moeda. A volta ele combina no meio do rio.', { chama: ['Rosely'] }),
    oliRosely: P('Tia Rosely, a Ambrosia do Dia', 3, 800, 1600, 'familia', MONTE, '🍯', 'tia-rosely', [h('entrar', 'cem', 'Ao entrar: qualquer cem já ajuda. Cada adversário perde 100 e você recupera 100 por cada um.', { n: 100 }), casal('Zenê', 600)], 'Quem come fica imortal. Quem repete ajuda a lavar.'),
    oliBibia: P('Tia Bibia, o Oráculo da Calçada', 3, 1000, 1500, 'familia', MONTE, '🔮', 'tia-bibia', h('entrar', 'espiarMao', 'Ao entrar: viu tudo na fumaça. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.'), 'Prevê o futuro com uma pergunta: "E o casamento, sai quando?"'),
    oliLucymar: P('Dona Lucymar, a Guardiã do Portão', 4, 1000, 2000, 'familia', MONTE, '🚪', 'lucymar', h('sempre', 'aura', 'Aqui só entra de banho tomado: seus Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ.', { nomes: ['Virna'], def: 700, atk: 200 }), 'O cachorro de três cabeças trabalhava ali antes. Pediu para sair.'),
    oliHeitor: P('Heitor, o Comandante da Falange', 5, 2250, 1800, 'familia', MONTE, '🛡️', 'heitor', h('sempre', 'porAliado', 'Irmão mais velho: ganha 400 de ATQ por cada Carlos no seu campo.', { nomes: ['Carlos'], n: 400 }), 'Mandou a estátua se identificar. Duas vezes.'),
    oliPaulo: P('Paulo Solares, o Mensageiro de Sandália Alada', 4, 1500, 1500, 'estudo', MONTE, '👡', 'paulo', [h('entrar', 'comprar', 'Ao entrar: trouxe a correspondência voando. Compre 2 cartas.', { n: 2 }), h('sair', 'descartarMeu', 'Ao sair: uma delas caiu no mar. Você descarta 1 aleatória.', { n: 1 })], 'Só o pé esquerdo tem asa. Entrega em círculos.'),
    oliGoodEnd: P('Good End, o Mestre de Todos os Heróis', 6, 2200, 2200, 'estudo', MONTE, '📜', 'good-end', h('sempre', 'aura', 'Orientou a profecia: seus outros Personagens 🎓 Estudo ganham 500 de ATQ.', { attr: 'estudo', atk: 500 }), 'Devolveu a Odisseia com um comentário só: "Enxugar."'),
    oliVenancio: P('Venâncio, a Estátua Viva', 4, 1000, 1000, 'resenha', MONTE, '🗿', 'venancio', h('entrar', 'copiarForca', 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.', adv), 'Já ganhou moeda, flor e um pombo.'),
    oliGemeos: P('Kauã e Ian, os Arremessadores de Prato', 3, 1200, 1200, 'resenha', MONTE, '👬', 'gemeos', h('entrar', 'buscar', 'Ao entrar: um lançou e o outro anotou a distância. Busque no baralho o Lançamento de Prato.', { nomes: ['Lançamento de Prato'], qualquer: true }), 'É esporte olímpico. Também é um jeito de não lavar.'),
    oliLhama: P('A Lhama de Louros', 3, 1300, 1200, 'bicho', BICHO, '🦙', 'lhama', casal('Milena', 400), 'Ganhou a coroa de louros. Comeu a coroa de louros.', { chama: ['Milena'] }),
    oliAmora: P('Amora, a Esfinge de Colo', 3, 1100, 1200, 'bicho', BICHO, '🐈‍⬛', 'amora', h('entrar', 'enfraquecer', 'Ao entrar: fez uma pergunta com os olhos. 1 Personagem do adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'A resposta é sachê. A resposta é sempre sachê.', { chama: ['Virna'] }),
    oliGataMae: P('Gata Mãe, das Sete Colunas', 4, 900, 2100, 'bicho', BICHO, '🐾', 'gata-mae', h('sair', 'voltarMao', 'Sete vidas: quando vai para o Cemitério, volta para a sua mão.'), 'Derrubou seis colunas da mesa. Está olhando para a sétima.'),
    oliCarlotinho: P('Carlotinho, o Colosso de Pelúcia', 4, 900, 2100, 'bicho', BICHO, '🧸', 'carlotinho', h('sempre', 'provoca', 'Enquanto ele estiver para cima, o adversário só pode atacar o Carlotinho.'), 'Guarda a entrada do porto. Os navios param para abraçar.'),
    // truques
    oliAnfora: T('A Ânfora sem Fundo', 'normal', '🏺', 'anfora', 'comprar', 'Compre 2 cartas.', 'Cabe tudo dentro. Tirar é que são elas.', { n: 2 }),
    oliPrato: T('Lançamento de Prato', 'normal', '🍽️', 'lancamento-prato', 'enfraquecer', '1 Personagem do adversário perde 800 de ATQ até o fim do turno.', 'Recorde do dia: a cabeça do juiz.', { n: 800, ...adv }),
    oliSandalia: T('As Sandálias com Asa', 'equip', '🪽', 'sandalias', 'equipar', 'Equipe a um Personagem seu: ele ganha 500 de ATQ. Se for um Pedro, ganha 900. Se ele sair do campo, o Equipamento vai junto.', 'Voam. O problema é que cada uma tem opinião.', { ...meu, alvoAttr: 'resenha', equip: { atk: 500, nomes: ['Pedro'], atkNome: 900 } }),
    oliUva: T('Uva na Boca', 'rapida', '🍇', 'uva', 'curar', 'Recupere 800 de Paciência.', 'Deitado, abanado e com alguém segurando o cacho. Durou uma uva.', { n: 800 }),
    oliConta: T('Quem Comeu Mais Lava Mais', 'normal', '🧮', 'comeu-lava', 'cobranca', 'O adversário perde 200 de Paciência para cada carta na mão dele.', 'Contaram os ossinhos no prato de cada um.', { n: 200 }),
    oliPedra: T('Olhou para Trás', 'normal', '👀', 'olhou-tras', 'prender', '1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', 'Eram três regras. Não olhar para trás era a primeira.', adv),
    oliHino: T('Todos com a Mão no Escudo', 'normal', '🛡️', 'mao-escudo', 'buffTodos', 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', 'Alguém trouxe a tampa da panela. Contou.', { n: 500 }),
    oliAgora: T('Assembleia na Praça', 'normal', '🏛️', 'assembleia', 'chamarIguais', 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', 'Inventaram o voto só para decidir quem enxuga.'),
    oliSalao: T('O Salão do Banquete', 'lugar', '🍷', 'salao', 'lugar', 'Fica no campo. Em todo turno seu, alguém achou mais um pedaço de bolo: ganhe 250 de Paciência.', 'Doze tronos, uma mesa e nenhum descanso de prato.', { alvoAttr: 'familia', lugar: { cada: 1, fx: 'curar', n: 250, texto: 'alguém achou mais um pedaço de bolo: ganhe 250 de Paciência.' } }),
    oliRio: T('O Rio do Esquecimento', 'lugar', '🌊', 'rio', 'lugar', 'Fica no campo. A cada 2 turnos seus, a correnteza devolveu alguma coisa que você nem lembrava: compre 1 carta.', 'Quem bebe esquece. Ninguém lembra quem descobriu isso.', { alvoAttr: 'bicho', lugar: { cada: 2, fx: 'comprar', n: 1, texto: 'a correnteza devolveu alguma coisa que você nem lembrava: compre 1 carta.' } }),
    // indiretas
    oliEscudo: I('O Escudo Era um Espelho', 'ataque', '🪞', 'escudo-espelho', 'refletir', 'Quando um adversário atacar você: anule o ataque. O dono dele perde Paciência igual à metade do ATQ dele.', 'Ele se assustou com a cara de bravo. Era a dele.'),
    oliRede: I('Caiu na Rede do Ferreiro', 'invocacao', '🕸️', 'rede-ferreiro', 'destruirInvocado', 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', 'Rede de ouro, feita à mão. Pegou o ferreiro também.', { minAtk: 1500 }),
    oliAsas: I('Voou Perto Demais do Sol', 'ataque', '☀️', 'perto-do-sol', 'enfraquecerAtacante', 'Quando um adversário atacar você: a cera derreteu. O Personagem que atacou perde 800 de ATQ até o fim do turno.', 'O pai avisou. O pai sempre avisa.', { n: 800 }),
    oliBarco: I('Pegou o Barco Errado', 'invocacao', '⛵', 'barco-errado', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Ia ali na esquina. Voltou depois de dez anos.'),
    oliRolha: I('A Pedra Desceu de Novo', 'fimTurno', '🪨', 'pedra-desceu', 'cansar', 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', 'Empurrou o dia inteiro. Faltava um palmo.'),
    oliVoto: I('Voto Contra', 'ativacao', '🫙', 'voto-contra', 'anularAtivacao', 'Quando um adversário ativar um Truque ou Indireta: anule a ativação.', 'Um só, numa caligrafia que todo mundo conhece.'),
  });
  window.DECKS.olimpo = [
    ['oliCarlos', 2], ['oliVirna', 2], ['oliPedro', 2], ['oliMilena', 2], ['oliCarlosLabirinto', 1], ['oliVirnaEstrelas', 1], ['oliPedroMundo', 1], ['oliMilenaPegaso', 1],
    ['oliZene', 1], ['oliRosely', 1], ['oliBibia', 1], ['oliLucymar', 1], ['oliHeitor', 1], ['oliPaulo', 1], ['oliGoodEnd', 1], ['oliVenancio', 1], ['oliGemeos', 1],
    ['oliLhama', 1], ['oliAmora', 1], ['oliGataMae', 1], ['oliCarlotinho', 1],
    ['oliAnfora', 2], ['oliPrato', 2], ['oliSandalia', 1], ['oliUva', 2], ['oliConta', 1], ['oliPedra', 1], ['oliHino', 1], ['oliAgora', 1], ['oliSalao', 1], ['oliRio', 1],
    ['oliEscudo', 1], ['oliRede', 1], ['oliAsas', 2], ['oliBarco', 1], ['oliRolha', 1], ['oliVoto', 2],
  ];
  const chama = (nome, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel: 4, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de 4 estrelas (1 vez por turno).` });
  Object.assign(window.COMBOS_TEMAS, { oliCarlos: chama('Pedro', 'Ao entrar: tinha uma pergunta, e precisava de alguém para discordar.'), oliPedro: chama('Carlos', 'Ao entrar: perdeu a conta dos trabalhos.'), oliVirna: chama('Milena', 'Ao entrar: puxou o fio e a prima veio junto.'), oliMilena: chama('Virna', 'Ao entrar: tinha lugar na biga.') });

  /* ================= as cartas da campanha 10 =================
     Bem (A Turma do Rodízio): divide, enxuga e chama ajuda.
     Mal (O Clube do Já Vou): adia, empurra e faz de conta que não viu. */
  const H = { historia: true }, BEM = 'A Turma do Rodízio', MAL = 'O Clube do Já Vou';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    loucaCarlosJavou: P('Carlos, o Imperador do Já Vou', 7, 2900, 2300, 'estudo', 'O Vilão', '🛋️', 'carlos-imperador', [
      h('entrar', 'devolver', 'Ao entrar: mandou alguém ir na frente. 1 Personagem do adversário volta para a mão.', adv),
      h('causou', 'comprar', 'Quando ele tira Paciência em batalha: lembrou de outra desculpa. Compre 1 carta.', { n: 1 })], 'Disse "já vou" no ano passado. Tecnicamente, está indo.', H),
    loucaVirnaMedusa: P('Virna, a Medusa da Cozinha', 7, 2800, 2600, 'amor', 'A Vilã', '🐍', 'virna-medusa', [
      h('entrar', 'congelar', 'Ao entrar: olhou bem nos olhos de alguém. 1 Personagem do adversário vira estátua: fica virado para baixo, em defesa.', adv),
      h('turno', 'danoTodos', 'No começo do seu turno: olhou para a pia e olhou para você. O adversário perde 200 de Paciência.', { n: 200 })], 'As cobras do cabelo também acham que é a sua vez.', H),
    loucaCarlosMolho: P('Carlos, Deixando de Molho', 4, 1700, 1300, 'estudo', MAL, '🫧', 'carlos-molho', h('sair', 'comprar', 'Ao sair: achou uma carta no fundo da bacia. Compre 1 carta.', { n: 1 }), 'A panela está de molho desde a guerra de Troia.', H),
    loucaVirnaCobras: P('Virna, Penteando as Cobras', 4, 1600, 1600, 'amor', MAL, '🪮', 'virna-cobras', h('entrar', 'enfraquecer', 'Ao entrar: uma delas mostrou a língua. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.', { n: 600, ...adv }), 'Cada uma tem um nome. Todas têm frizz.', H),
    loucaZeneDetergente: P('Tio Zenê, o Detergente com Água', 5, 2250, 1900, 'familia', MAL, '🧴', 'zene-detergente', h('turno', 'danoTodos', 'No começo do seu turno: vendeu mais um frasco. O adversário perde 200 de Paciência.', { n: 200 }), 'Rende muito. É quase só água.', H),
    loucaHeitorRonda: P('Heitor, Conferindo os Copos', 4, 1500, 1900, 'familia', MAL, '🔍', 'heitor-copos', h('defender', 'enfraquecerAtacante', 'Quando for atacado em defesa: achou uma digital. O atacante perde 600 de ATQ.', { n: 600 }), 'Levanta o copo contra a luz. Faz "hum".', H),
    // ---------- os heróis ----------
    loucaCarlosEscala: P('Carlos, o Herói da Escala Justa', 7, 2700, 2500, 'estudo', 'O Herói', '📋', 'carlos-heroi', [
      h('entrar', 'invocarDoBaralho', 'Ao entrar: leu o próximo nome da lista. Um Personagem de até 3 estrelas vem do baralho direto para o campo.', { nivelMax: 3 }),
      h('sempre', 'aura', 'Cada um na sua vez: seus outros Personagens ganham 200 de ATQ e 200 de DEF.', { atk: 200, def: 200 })], 'A escala é perfeita. O nome dele cai sempre no feriado.', H),
    loucaVirnaPano: P('Virna, a Campeã do Pano de Prato', 7, 2700, 2700, 'amor', 'A Heroína', '🧺', 'virna-heroi', [
      h('entrar', 'resgatar', 'Ao entrar: achou alguém no fundo do escorredor. Traga para a mão o Personagem mais forte do seu Cemitério.'),
      h('turno', 'curar', 'No começo do seu turno: enxugou mais um. Recupere 400 de Paciência.', { n: 400 })], 'Com o pano no ombro, ninguém discute com ela.', H),
    loucaCarlosAvental: P('Carlos, de Avental e Coragem', 3, 1200, 1400, 'estudo', BEM, '🥽', 'carlos-avental', h('entrar', 'espiarTopo', 'Ao entrar: olhou embaixo da pilha. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'Entrou na cozinha como quem entra na arena.', H),
    loucaVirnaEspuma: P('Virna, a Rainha da Espuma', 3, 1100, 1700, 'amor', BEM, '🫧', 'virna-espuma', h('entrar', 'curar', 'Ao entrar: fez um chapéu de espuma para cada um. Recupere 600 de Paciência.', { n: 600 }), 'Lavou três pratos. Usou o detergente do mês.', H),
    loucaPedroPilha: P('Pedro, Levando Tudo de Uma Vez', 4, 1900, 1000, 'resenha', BEM, '🍽️', 'pedro-pilha', h('venceu', 'atropelar', 'Quando ele vence uma batalha: não deu para frear. O adversário perde a metade do ATQ de quem caiu.'), 'Duas viagens é coisa de mortal.', H),
    loucaMilenaCavalo: P('Milena, a Motorista do Cavalo de Madeira', 4, 1500, 1300, 'bicho', BEM, '🐴', 'milena-cavalo', h('entrar', 'fichas', 'Ao entrar: um deles desceu no ponto errado. Entra no seu campo 1 ficha Soldadinho de Avental (1 estrela, ATQ 500, DEF 700), em defesa.', { qualFicha: 'ajudante', n: 1 }), 'Cabem trinta soldados. Ela leva quarenta, e sem reclamar do ar.', H),
    // ---------- Truques ----------
    loucaEsponja: T('A Esponja de Ouro', 'normal', '🧽', 'esponja', 'cardapio', 'Quem está com a esponja decide. Escolha 1: recupere 1000 de Paciência; ou o seu Personagem mais forte ganha 800 de ATQ neste turno; ou compre 1 carta.', 'Um lado é macio e o outro é áspero, igual a quem segura.', { ...H, ops: [{ id: 'macio', nome: 'O Lado Macio', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'aspero', nome: 'O Lado Áspero', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'espremer', nome: 'Espremer', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }] }),
    loucaCavalo: T('Presente de Grego', 'normal', '🐴', 'presente-grego', 'fichas', 'Entram no seu campo 2 fichas Soldadinho de Avental (1 estrela, ATQ 500, DEF 700), em defesa. Servem de sacrifício.', 'O laço era lindo. O cavalo espirrou.', { ...H, qualFicha: 'ajudante', n: 2 }),
    loucaTuaVez: T('"Hoje É a Sua Vez"', 'normal', '👉', 'sua-vez', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', 'Falou com tanta certeza que o outro foi.', { ...H, ...adv }),
    loucaLuva: T('As Luvas Invencíveis', 'rapida', '🧤', 'luvas', 'blindar', 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', 'Só o calcanhar ficou de fora. Ninguém lava com o calcanhar.', { ...H, gatilho: 'ataque' }),
    loucaEsqueceu: T('Bebeu do Rio Errado', 'normal', '🥤', 'rio-errado', 'esquecer', '1 Personagem do adversário fica sem efeito enquanto estiver no campo e perde 400 de ATQ até o fim do turno.', 'Esqueceu a senha, o caminho e o que ia dizer. Está ótimo.', { ...H, ...adv, n: 400 }),
    loucaVolta: T('Voltou do Mundo de Baixo', 'normal', '🕯️', 'mundo-baixo', 'reviver', 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 5 estrelas).', 'Diz que lá é organizado. E que todo mundo lava o seu.', { ...H, nivelMax: 5 }),
    // ---------- Indiretas ----------
    loucaLasca: I('Lascou a Borda', 'invocacao', '🍽️', 'lascou-borda', 'meiaForca', 'Quando o adversário invocar um Personagem: já veio lascado. Ele fica com metade do ATQ enquanto estiver no campo.', 'Viraram a lasca para a parede. Resolvido.', H),
    loucaVisita: I('Chegou Visita', 'ataque', '🔔', 'chegou-visita', 'encerrarBatalha', 'Quando o adversário atacar: tocou a campainha e todo mundo sorriu. O ataque para, e a Batalha dele acaba.', 'Esconderam a louça no forno. A visita pediu um bolo.', H),
    loucaSombra: I('O Gêmeo de Mármore', 'invocacao', '🗿', 'gemeo-marmore', 'copiaPirata', 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', 'A estátua ficou com mais cabelo que ele. Ele não esquece.', { ...H, minAtk: 1000 }),
    loucaRaio: I('O Raio Voltou para o Remetente', 'dano', '⚡', 'raio-volta', 'troco', 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', 'Endereço do destinatário: o próprio.', { ...H, n: 1500 }),
    loucaSesta: I('A Sesta do Olimpo', 'invocacao', '😴', 'sesta', 'adormecer', 'Quando o adversário invocar um Personagem: ele pega no sono e fica virado para baixo, em defesa.', 'O trovão das três da tarde é só o ronco.', H),
  });
  /* Sincros: dois Personagens seus com as mesmas estrelas. lado: só na campanha; pede e mesa: só fora dela. */
  const S = (nome, nivel, atk, def, attr, arte, foto, hab, sabor, op) => ({ mundo: 'olimpo', nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: `carta-sincro-olimpo-${foto}`, hab, sabor, ...op });
  const bem = { ...H, lado: 'bem' }, mal = { ...H, lado: 'mal' };
  Object.assign(window.SINCROS, {
    sincLoucaBiga: S('Pedro e Milena, a Biga sem Freio', 4, 2500, 2000, 'resenha', '🏇', 'biga', h('entrar', 'destruirFundoAdv', 'Ao entrar: cortaram caminho pela sua cozinha. Mande 1 carta da fila de trás do adversário para o Cemitério.', { n: 1 }), 'Chegaram em primeiro. A biga chegou em terceiro.', bem),
    sincLoucaMutirao: S('O Mutirão da Pia', 3, 1800, 2000, 'familia', '🧽', 'mutirao', h('entrar', 'curar', 'Ao entrar: um lava, um enxuga e um guarda. Recupere 900 de Paciência.', { n: 900 }), 'O quarto canta. É a função mais disputada.', bem),
    sincLoucaMusas: S('As Estátuas de Braço Cruzado', 4, 2600, 1800, 'familia', '🗿', 'estatuas', h('entrar', 'devolver', 'Ao entrar: olharam até a pessoa ir embora. 1 Personagem do adversário volta para a mão.', adv), 'Têm braço, sim. Só não querem ajudar.', mal),
    sincLoucaDiva: S('O Divã de Nuvem', 3, 1700, 2300, 'amor', '☁️', 'diva', h('entrar', 'danoTodos', 'Ao entrar: pediu mais uma almofada. O adversário perde 500 de Paciência.', { n: 500 }), 'Quem deita só levanta na próxima era.', mal),
    sincOliAmigos: S('Carlos e Pedro, a Pedra Morro Acima', 4, 2500, 2000, 'resenha', '🪨', 'amigos', h('entrar', 'comprar', 'Ao entrar: pararam para trocar ideia, e ela desceu. Compre 1 carta.', { n: 1 }), 'Um empurra. O outro explica por que não vai dar.', { mesa: true, pede: ['Carlos', 'Pedro'] }),
    sincOliPrimas: S('Virna e Milena, as Harpias do Grupo', 4, 2400, 2200, 'amor', '🪽', 'primas', h('entrar', 'enfraquecerTodos', 'Ao entrar: comentaram a roupa de todo mundo. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.', { n: 500 }), 'Voam em dupla. Riem em dupla. Ninguém sabe do quê.', { mesa: true, pede: ['Virna', 'Milena'] }),
  });
})();
