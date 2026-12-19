/* Duelo em Família · Modo História (rascunho, 19/12/2026)
   Só Carlos contra Virna. Um fica do lado do bem e o outro do lado do mal (troca a cada campanha).
   Cada capítulo é um duelo; quem vence decide para onde a história vai. Pedro, Milena e o resto da família
   aparecem como figurantes (cartas, falas e ajudantes), nunca como duelistas.

   Marcas no texto: {heroi} e {vilao} = o nome; {Heroi} e {Vilao} = o título do papel ("Carlos, o Mago Erudito").
   Cartas: os ids de jogo/cartas.js (mundo Fantasia). As que ainda não existem estão em NOVAS, no fim. */
window.CAMPANHAS = {
  fantasia: {
    titulo: 'A Senha Perdida do Reino',
    subtitulo: 'Uma campanha de fantasia medieval em Russas',
    resumo: 'No Reino de Russas, a Senha do Wi-Fi Lendária mantém todas as torres conectadas. Numa noite de festa na taverna, alguém a rouba para governar o reino inteiro. Um vai atrás dela; o outro não vai devolver tão fácil.',
    // quem é quem em cada lado (o nome real vem de quem o jogador escolheu)
    papeis: {
      bem: { Carlos: 'Carlos, o Mago Erudito', Virna: 'Virna, a Clériga do Coração' },
      mal: { Carlos: 'Carlos, o Arquimago Proibido', Virna: 'Virna, a Feiticeira da Coroa Partida' },
    },
    // baralho base de cada lado: as cartas do protagonista entram pelo nome (Carlos ou Virna) do lado
    baralhos: {
      bem: {
        Carlos: [['fantCarlosMago', 2], ['fantCarlosArqui', 1], ['fantCarlosRede', 1]],
        Virna: [['fantVirnaCleriga', 2], ['fantVirnaAmora', 1], ['fantAmora', 1]],
        comum: [['fantPedroPaladino', 2], ['fantMilenaDomadora', 1], ['fantLhama', 1], ['fantGataMae', 1], ['fantRosely', 1], ['fantPaulo', 1], ['fantGoodEnd', 1], ['fantCaique', 1], ['fantPlacido', 1],
          ['fantPocao', 2], ['fantPergaminho', 2], ['fantEspada', 1], ['fantSino', 1], ['fantD20', 1], ['fantMarmita', 1], ['fantPizza', 1], ['fantEscudo', 2], ['fantReforcos', 1], ['fantContramagica', 1]],
      },
      mal: {
        Carlos: [['fantCarlosMago', 2], ['fantCarlosArqui', 1], ['fantCarlosRede', 1]],
        Virna: [['fantVirnaCleriga', 2], ['fantVirnaAmora', 1], ['fantAmora', 1]],
        comum: [['fantHeitor', 2], ['fantVenancio', 2], ['fantCarlotinho', 1], ['fantBibia', 1], ['fantLucymar', 1], ['fantRejane', 1], ['fantPedroSono', 1],
          ['fantBolaFogo', 2], ['fantBanho', 1], ['fantSenhaWifi', 1], ['fantMasmorra', 1], ['fantPergaminho', 1], ['fantD20', 1], ['fantEmboscada', 1], ['fantBauFalso', 1], ['fantContaDragao', 1], ['fantEsfinge', 1], ['fantContramagica', 1]],
      },
    },
    inicio: 'taverna',
    /* Cada capítulo: abertura (o que se lê antes do duelo), o duelo (regras deste capítulo) e as duas saídas.
       bem = o lado do bem venceu; mal = o lado do mal venceu. "ganha" põe cartas no baralho de um lado dali em diante. */
    capitulos: {
      taverna: {
        n: 1, titulo: 'A Noite da Taverna', arte: 'lugar-fantasia-taverna', campo: 'fantTaverna',
        abertura: [
          'Sexta à noite na Taverna da Tia Rosely. Pedro dorme em cima do escudo, Milena dá cerveja de milho para a lhama, e a Senha do Wi-Fi Lendária brilha num pergaminho atrás do balcão.',
          'De repente, as luzes apagam. Quando voltam, o pergaminho sumiu e {Vilao} está na porta, com ele na mão. "Agora quem decide quem tem internet sou eu."',
          '{Heroi} derruba a caneca e se levanta. Não dá tempo de chamar a guarda: o duelo é ali mesmo, entre as mesas.',
        ],
        duelo: { regra: 'A Taverna começa no campo dos dois: cada um ganha 250 de Paciência por turno.', campoInicial: { bem: ['fantTaverna'], mal: ['fantTaverna'] } },
        bem: { texto: '{Heroi} arranca um pedaço do pergaminho na briga: são as primeiras letras da senha e um mapa rabiscado da Ponte da Esfinge. {vilao} foge pela janela, mas agora tem alguém no rastro.', vai: 'ponte', ganha: { bem: ['fantPergaminho'] } },
        mal: { texto: '{Vilao} sai pela porta da frente, rindo, e ainda leva o Heitor, o Cavaleiro Negro, que estava pagando a conta. {heroi} acorda amarrado no porão da taverna.', vai: 'masmorra', ganha: { mal: ['fantHeitor'] } },
      },
      ponte: {
        n: 2, titulo: 'A Ponte da Esfinge', arte: 'carta-fantasia-tia-bibia', campo: null,
        abertura: [
          'O mapa leva à única ponte do reino. No meio dela, a Tia Bibia, a Esfinge das Perguntas, bloqueia a passagem.',
          'Ninguém atravessa sem responder. "E o namoro? E a faculdade? E quando vem o neto?" {vilao} já está do outro lado, e {heroi} ainda está respondendo.',
          'A Esfinge cansa das respostas e decide: quem vencer o duelo na ponte passa primeiro.',
        ],
        duelo: { regra: 'A Pergunta da Esfinge começa na mão dos dois.', maoInicial: { bem: ['fantEsfinge'], mal: ['fantEsfinge'] } },
        bem: { texto: '{Heroi} responde a última pergunta com tanta segurança que a Esfinge sai da frente. Do outro lado, a trilha de migalhas de {vilao} leva direto ao covil do Tio Zenê.', vai: 'covil', ganha: { bem: ['fantGataMae'] } },
        mal: { texto: '{Vilao} atravessa enquanto {heroi} explica, pela terceira vez, que o namoro está ótimo. Quando a ponte libera, só sobrou poeira e marcas de casco de lhama na estrada.', vai: 'estrada', ganha: { mal: ['fantBibia'] } },
      },
      masmorra: {
        n: 2, titulo: 'A Masmorra da Senha', arte: 'lugar-fantasia-masmorra', campo: 'fantMasmorra',
        abertura: [
          '{Heroi} foi levado para a Masmorra da Senha do Wi-Fi, onde {vilao} guarda o pergaminho. O guarda da cela é o Pedro, que dorme em pé desde terça.',
          'Milena aparece na janelinha com a lhama: "Eu te tiro daqui, mas você vai ter que passar por quem está lá embaixo."',
          'Lá embaixo está {Vilao}, tentando ler a senha na luz de uma vela.',
        ],
        duelo: { regra: 'O lado do mal começa com 1000 de Paciência a mais (está em casa). A Masmorra começa no campo do mal.', paciencia: { mal: 1000 }, campoInicial: { mal: ['fantMasmorra'] } },
        bem: { texto: '{Heroi} escapa pela janela com a Milena e a lhama. {vilao} percebe tarde, pega o que dá e sai correndo pela estrada do sul.', vai: 'estrada', ganha: { bem: ['fantMilenaLhama'] } },
        mal: { texto: '{Vilao} termina de ler a senha. Com ela, faz uma proposta que ninguém em Russas recusa: paga um ano do aluguel do Tio Zenê, o Dragão. O dragão agora trabalha para o mal.', vai: 'dragao', ganha: { mal: ['fantZeneDragao'] } },
      },
      covil: {
        n: 3, titulo: 'O Covil do Dragão do Aluguel', arte: 'carta-fantasia-tio-zene-dragao', campo: null,
        abertura: [
          'O Tio Zenê, o Dragão do Aluguel, dorme em cima de uma pilha de boletos. {vilao} chegou antes e está tentando acordar o dragão para fazer um acordo.',
          '{Heroi} chega correndo, com a Gata Mãe no colo. Se o dragão acordar do lado errado, o reino inteiro vai pagar juros.',
        ],
        duelo: { regra: 'O Dragão (Tio Zenê) está no baralho dos dois: quem tirar primeiro, leva.', extra: { bem: ['fantZeneDragao'], mal: ['fantZeneDragao'] } },
        bem: { texto: 'O dragão acorda, vê {heroi} e lembra quem trouxe pão da taverna no Natal. Sai voando atrás de {vilao}, que foge para a Torre do Sábio com o pergaminho.', vai: 'torre', ganha: { bem: ['fantZeneDragao'] } },
        mal: { texto: '{Vilao} acorda o dragão com um boleto pago. Agora o dragão protege a Torre do Sábio, onde o ritual da senha vai começar.', vai: 'torreSombria', ganha: { mal: ['fantContaDragao'] } },
      },
      estrada: {
        n: 3, titulo: 'A Estrada das Lhamas', arte: 'carta-fantasia-carruagem', campo: null,
        abertura: [
          'A estrada do sul está tomada pela Carruagem Estressada e por uma manada de lhamas de guerra. No meio da confusão, {heroi} e {vilao} se encontram de novo.',
          'Milena grita do alto da carruagem: "Quem segurar as lhamas ganha carona até a torre!"',
        ],
        duelo: { regra: 'Lhamas de Guerra no baralho dos dois e a Carruagem Estressada na mão de quem estava perdendo a campanha.', extra: { bem: ['fantLhama'], mal: ['fantLhama'] }, maoInicial: { quemPerde: ['fantCarruagem'] } },
        bem: { texto: '{Heroi} monta na lhama da Milena e chega à Torre do Sábio antes do pôr do sol. {vilao} chega logo atrás, coberto de poeira e muito irritado.', vai: 'torre', ganha: { bem: ['fantMilenaDomadora'] } },
        mal: { texto: '{Vilao} rouba a carruagem inteira, lhamas incluídas, e se tranca na Torre do Sábio para começar o ritual.', vai: 'torreSombria', ganha: { mal: ['fantCarruagem'] } },
      },
      dragao: {
        n: 3, titulo: 'O Dragão Contratado', arte: 'carta-fantasia-conta-dragao', campo: null,
        abertura: [
          'Com o aluguel em dia, o Tio Zenê voa sobre Russas cobrando de todo mundo. {Vilao} vai montado nas costas dele.',
          '{Heroi}, com a Milena e o Pedro (finalmente acordado), sobe a Colina da Guilda para enfrentar os dois. O Good End, Grão-Mestre da Guilda, empresta a última espada que sobrou.',
        ],
        duelo: { regra: 'O Dragão começa no campo do mal. O bem começa com a Espada Longa de Família na mão.', campoInicial: { mal: ['fantZeneDragao'] }, maoInicial: { bem: ['fantEspada'] } },
        bem: { texto: 'A espada acerta o boleto, e não o dragão: o contrato rasga e o Tio Zenê fica livre. {vilao} cai das costas dele e corre para a torre, a pé.', vai: 'torreSombria', ganha: { bem: ['fantGoodEnd'] } },
        mal: { texto: 'O dragão pousa na Torre do Sábio com {vilao}. O ritual começa e o céu de Russas fica cinza de tela de carregamento.', vai: 'coroacao', ganha: { mal: ['fantSenhaWifi'] } },
      },
      torre: {
        n: 4, final: true, titulo: 'A Torre do Sábio', arte: 'carta-fantasia-paulo', campo: null,
        abertura: [
          'No alto da torre, o Paulo Solares, o Sábio, guarda o roteador antigo do reino. {Vilao} precisa dele para trocar a senha para sempre.',
          '{Heroi} chega com o reino inteiro atrás: a Tia Rosely com a panela, a Milena com a lhama, o Pedro de pijama. É o último duelo.',
        ],
        duelo: { regra: 'O bem começa com 1000 de Paciência a mais (o reino está do lado dele).', paciencia: { bem: 1000 } },
        bem: { fim: 'reconectado' },
        mal: { fim: 'virada' },
      },
      torreSombria: {
        n: 4, final: true, titulo: 'A Torre Sombria', arte: 'carta-fantasia-heitor', campo: null,
        abertura: [
          'A torre está cercada pelos homens do Heitor, o Cavaleiro Negro. Lá dentro, {Vilao} já digitou metade da senha nova.',
          '{Heroi} entra sozinho, com o que sobrou da viagem. Não tem plano. Tem um baralho e muita raiva.',
        ],
        duelo: { regra: 'Duelo normal: os dois começam iguais.' },
        bem: { fim: 'suado' },
        mal: { fim: 'offline' },
      },
      coroacao: {
        n: 4, final: true, titulo: 'A Coroação', arte: 'carta-fantasia-senha-wifi', campo: null,
        abertura: [
          'O reino inteiro está ajoelhado sem sinal. {Vilao} está a uma palavra de virar Soberano de Russas, com a coroa já na cabeça.',
          '{Heroi} aparece no salão do trono com uma última carta guardada. "Antes de você trocar essa senha, a gente ainda tem um duelo."',
        ],
        duelo: { regra: 'O mal começa com 2000 de Paciência a mais e o Dragão no campo. É a última chance do bem.', paciencia: { mal: 2000 }, campoInicial: { mal: ['fantZeneDragao'] } },
        bem: { fim: 'redencao' },
        mal: { fim: 'soberano' },
      },
    },
    // os 6 finais (2 por capítulo final)
    finais: {
      reconectado: { titulo: 'O Reino Reconectado', arte: 'carta-fantasia-grande-amor', texto: '{Heroi} devolve a Senha do Wi-Fi Lendária ao pergaminho da taverna. As torres acendem uma por uma. {vilao} fica de castigo lavando as canecas da Tia Rosely por um ano, e no fim da noite os dois dividem a última fatia de pizza. Final feliz.' },
      virada: { titulo: 'A Virada na Última Hora', arte: 'carta-fantasia-contramagica', texto: 'Com o reino inteiro olhando, {Vilao} digita a senha nova no roteador antigo. Ninguém lembra dela, nem quem trocou. Russas fica offline, mas pelo menos todo mundo volta a conversar na mesa do jantar.' },
      suado: { titulo: 'Vitória com Conta para Pagar', arte: 'carta-fantasia-conta-dragao', texto: '{Heroi} vence por um fio e recupera a senha, mas a viagem custou caro: o Tio Zenê manda o boleto do estrago da torre para a casa de {heroi}. O reino volta a ter internet. A conta, parcelada em doze vezes.' },
      offline: { titulo: 'O Reino Offline', arte: 'carta-fantasia-heitor', texto: '{Vilao} troca a senha e esconde o pergaminho onde ninguém acha. O Heitor vira chefe da guarda. Russas fica sem internet até a próxima campanha, e {heroi} jura que vai voltar.' },
      redencao: { titulo: 'A Redenção', arte: 'carta-fantasia-virna-amora', texto: 'Contra tudo, {Heroi} vence o duelo no salão do trono. A coroa cai, o dragão pede demissão e {vilao}, sem coroa e sem senha, pede desculpas na frente da família toda. Fica combinado: o Wi-Fi é de todo mundo, e a senha agora é o aniversário de casamento.' },
      soberano: { titulo: 'Soberano de Russas', arte: 'carta-fantasia-senha-wifi', texto: '{Vilao} digita a última letra. A coroa brilha, as torres obedecem e Russas ganha um novo soberano. O primeiro decreto: todo domingo é dia de duelo obrigatório. {heroi} perde a campanha, mas ganha o direito à revanche.' },
    },
  },
};

/* Cartas que a campanha ainda pede (arte e regra a fazer). Por enquanto o jogo usa as cartas normais no lugar delas. */
window.CAMPANHAS.fantasia.NOVAS = [
  { id: 'fantCarlosProibido', nome: 'Carlos, o Arquimago Proibido', papel: 'mal', ideia: 'a versão do mal do Carlos Arquimago: manto escuro, livro acorrentado, óculos refletindo a senha' },
  { id: 'fantVirnaCoroa', nome: 'Virna, a Feiticeira da Coroa Partida', papel: 'mal', ideia: 'a versão do mal da Virna: coroa rachada, Amora de olhos brilhando no ombro' },
  { id: 'fantPergaminhoSenha', nome: 'O Pergaminho da Senha', papel: 'objeto', ideia: 'o MacGuffin da campanha: quem tem no campo compra 1 carta a mais por turno' },
];
