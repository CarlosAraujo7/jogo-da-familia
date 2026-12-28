/* Duelo em Família · Modo História, campanha 6: "Sorvete ou Feijão?" (o Mar de Domingo) · v182
   No mar existe um pote de sorvete lendário, fechado há cem anos. Ninguém sabe se dentro tem sorvete ou feijão congelado. O lado do bem quer abrir
   na frente de todo mundo e dividir. O lado do mal quer o pote só para si. Cada final mostra uma coisa diferente dentro dele.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria, de propósito: o que muda de um lugar para o outro é só o acontecimento do capítulo.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.mar = {
  id: 'mar', comeca: 1100, mundo: 'mar', chave: 'duelo-historia-mar', capa: 'marPorto',
  titulo: 'Sorvete ou Feijão?',
  subtitulo: 'O Mar de Domingo, três ondas depois do fim do mapa',
  resumo: 'No fundo do mar há um pote de sorvete que ninguém abre faz cem anos. O rótulo diz "creme". Todo mundo sabe o que isso quer dizer: pode ser sorvete e pode ser feijão. Uma pessoa trouxe colher para todos. A outra trouxe uma colher só.',
  lema: { bem: 'Quer abrir o pote na frente de todo mundo, com uma colher para cada um.', mal: 'Quer o pote inteiro, fechado, no próprio freezer.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Capitão da Boa Colher', Virna: 'Virna, a Capitã do Farol' },
    mal: { Carlos: 'Carlos, o Capitão que Cava', Virna: 'Virna, a Rainha dos Sete Freezers' },
  },
  baralhos: {
    bem: {
      Carlos: [['marCarlos', 2], ['ondaCarlosBinoculo', 1]],
      Virna: [['marVirna', 2], ['ondaVirnaColete', 1]],
      comum: [['marPedro', 1], ['marMilena', 2], ['ondaPedroRemo', 2], ['ondaMilenaGolfinho', 2], ['marLhama', 1], ['marCarlotinho', 1], ['marPedroAncora', 1],
        ['ondaPote', 1], ['ondaColheres', 1], ['ondaBoia', 1], ['marVento', 1], ['marOnda', 1], ['marCaldo', 1]],
      sorteio: {
        pessoas: [8, ['marLucymar', 'marPaulo', 'marGoodEnd', 'marGemeos', 'marAmora', 'marGataMae', 'marBibia', 'ondaCarlosBinoculo', 'ondaVirnaColete', 'ondaPedroRemo', 'marPedro']],
        truques: [8, ['marMapa', 'marCaldo', 'marCorda', 'marBala', 'marLuneta', 'marPorto', 'marIlha', 'ondaNaufragio', 'ondaPrancha', 'ondaPote', 'marRede', 'marVento']],
        indiretas: [6, ['marBandeira', 'marMare', 'marEnjoo', 'marGarrafa', 'ondaRedemoinho', 'ondaTampa', 'ondaPapagaio', 'marOnda']],
      },
    },
    mal: {
      Carlos: [['ondaCarlosBuraco', 3], ['marHeitor', 1]],
      Virna: [['ondaVirnaEtiqueta', 3], ['marRosely', 1]],
      comum: [['ondaHeitorAncora', 2], ['ondaZeneFreezer', 1], ['marVenancio', 1], ['marCaique', 1], ['marGataMae', 1], ['marZene', 1],
        ['ondaMotim', 1], ['ondaPrancha', 1], ['marRede', 1], ['marBala', 1], ['ondaColherada', 1], ['ondaSoSobrou', 1]],
      sorteio: {
        pessoas: [7, ['marBibia', 'marPaulo', 'marGoodEnd', 'marCarlotinho', 'marVenancio', 'marCaique', 'marAmora', 'ondaHeitorAncora', 'ondaZeneFreezer']],
        truques: [7, ['marMapa', 'marCorda', 'marVento', 'marIlha', 'marCaldo', 'ondaNaufragio', 'ondaPrancha', 'ondaMotim', 'marBala', 'marPorto']],
        indiretas: [6, ['marTubarao', 'marBandeira', 'marMare', 'marEnjoo', 'marGarrafa', 'ondaTampa', 'ondaPapagaio', 'ondaRedemoinho', 'ondaColherada']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'homemaomar', nome: 'Homem ao Mar!', ico: '🛟', fx: 'reviver', nivelMax: 4, texto: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 4 estrelas).', fala: 'Segura a boia! Ninguém fica para trás, nem o Pedro!' },
      Virna: { id: 'todosremam', nome: 'Todo Mundo Rema', ico: '🚣', fx: 'buffTodos', n: 400, mais: { fx: 'comprar', n: 1 }, texto: 'Os seus Personagens ganham 400 de ATQ até o fim do turno. Compre 1 carta.', fala: 'Um, dois! Um, dois! Quem parar lava a louça!' },
    },
    mal: {
      Carlos: { id: 'xmarca', nome: 'O X Marca o Seu Quintal', ico: '❌', fx: 'descartarAdv', n: 1, mais: { fx: 'comprar', n: 1 }, texto: 'O adversário descarta 1 carta da mão, sorteada. Compre 1 carta.', fala: 'O mapa diz que é aqui. Dá licença do seu jardim.' },
      Virna: { id: 'seteportas', nome: 'As Sete Portas Abertas', ico: '🧊', fx: 'enfraquecerTodos', n: 600, mais: { fx: 'curar', n: 700 }, texto: 'Os Personagens do adversário perdem 600 de ATQ até o fim do turno. Recupere 700 de Paciência.', fala: 'Esfriou? É para conservar melhor a minha paciência.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-mar-carlos-heroi', Virna: 'carta-mar-virna-heroi' },
    mal: { Carlos: 'carta-mar-carlos-capitao', Virna: 'carta-mar-virna-rainha' },
  },
  chefes: {
    bem: { Carlos: 'ondaCarlosCartografo', Virna: 'ondaVirnaFarol' },
    mal: { Carlos: 'ondaCarlosCapitao', Virna: 'ondaVirnaRainha' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'mar', mundoRobos: 'mar' },
  inicio: 'porto',
  capitulos: {
    // ---------- capítulo 1 ----------
    porto: {
      n: 1, cenario: 'marPorto', reserva: 'praia', titulo: 'O Porto de Domingo', arte: 'lugar-mar-porto', campo: null,
      abertura: [
        'No Mar de Domingo todo barco volta para o almoço. Hoje a rede do porto veio pesada, e no meio das sardinhas havia um mapa. No canto do mapa, um X. Embaixo do X, o desenho de um pote de sorvete.',
        'O porto inteiro fica em silêncio. Todo mundo já abriu um pote desses na vida, com a colher na mão e o coração cheio de esperança. Todo mundo já encontrou feijão.',
        '{heroi} propõe achar o pote e abrir na frente de todos. {vilao} propõe a mesma coisa, só que sem os todos. O mapa rasga bem no meio, e cada um fica com a metade que não ajuda.',
      ],
      falas: { bem: 'Eu trouxe colher para todo mundo.', mal: 'Eu trouxe uma. É a minha.' },
      duelo: { evento: { fx: 'peixefrito', nome: 'Saiu Peixe Frito', ico: '🐟', cada: 3, texto: 'Quente demais, mas ninguém espera. Cada um perde 200 de Paciência e compra 1 carta.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Porto cheio: chama a tripulação e divide a comida.', poe: ['marRosely', 'marPorto'], tira: [] },
          mal: { estilo: 'Saída rápida: empurra todo mundo e solta a corda.', poe: ['marCorda', 'marVenancio'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'Cada um tem meio mapa e a certeza inteira.' },
      bem: { vai: 'ilhaX', ganha: { bem: ['ondaPote'] }, texto: '{Heroi} junta as duas metades com um pedaço de esparadrapo, e o X aparece inteiro: é uma ilha. {vilao} olhou por cima do ombro o tempo todo. A ilha fica logo ali, segundo {C:quem nunca remou|V:a escala do mapa}.' },
      mal: { vai: 'calmaria', ganha: { mal: ['ondaMotim'] }, texto: '{Vilao} pula no navio mais rápido do porto com as duas metades do mapa e corta a corda. Lembrou do mapa, da bússola e da colher. Esqueceu de perguntar se ia ter vento.' },
    },
    // ---------- capítulo 2 ----------
    ilhaX: {
      n: 2, cenario: 'marIlha', reserva: 'paracuru', titulo: 'A Ilha dos Quarenta X', arte: 'lugar-mar-ilha', campo: null,
      abertura: [
        'O mapa estava certo: tem um X enorme na areia. Do lado dele tem outro. São quarenta ao todo, porque o último pirata também não lembrava onde tinha enterrado.',
        '{vilao} já cavou trinta e nove. Achou uma âncora, um chinelo e o buraco número doze de novo. {heroi} chega na praia, olha para o último X e olha para a pá. A pá é uma só.',
      ],
      falas: { bem: 'Sobrou um X. Vamos cavar juntos?', mal: 'Eu cavo. Você segura a areia.' },
      duelo: { evento: { fx: 'cavaram', nome: 'Mais um Buraco', ico: '🕳️', cada: 3, texto: 'A pá bate em alguma coisa. As 2 cartas do topo do baralho de cada um vão para o Cemitério. Quem achar um Personagem entre elas recupera 400 de Paciência.' }, objetivos: ['direto', 'golpeao'],
        tema: { bem: { estilo: 'Pé na areia: desenterra gente e traz de volta.', poe: ['ondaNaufragio', 'marIlha'], tira: ['marCarlotinho'] },
          mal: { estilo: 'Cavadeira: abre buraco e pega o que aparecer.', poe: ['ondaColherada', 'marIlha'], tira: ['marZene'] } },
        reforco: { bem: ['marPedro', 'marMilena'], mal: [] }, campoInicial: { mal: ['marCaique'] }, paciencia: { bem: 1200 }, regra: 'O Caíque mora na ilha, sozinho, e gostou da visita: começa no campo do mal. O bem descansou na sombra do coqueiro: começa com 1200 de Paciência a mais.' },
      bem: { vai: 'naufragio', ganha: { bem: ['marIlha'] }, texto: 'No último X tem uma garrafa, e na garrafa um bilhete: "Mudei o pote de navio. O navio afundou. Desculpem". {Heroi} já sabe para onde ir. {vilao} ainda está dentro do buraco, pedindo uma escada.' },
      mal: { vai: 'jangadao', ganha: { mal: ['ondaCarlosBuraco'] }, texto: '{Vilao} acha a garrafa, lê o bilhete e tampa o buraco com {heroi} explicando que aquilo não era justo. O dono do navio afundado almoça todo dia no mesmo lugar: um restaurante que boia.' },
    },
    calmaria: {
      n: 2, cenario: 'mar-calmaria', reserva: 'praia', titulo: 'A Calmaria', arte: 'carta-mar-vento', campo: null,
      abertura: [
        'O vento parou na terça. Hoje é domingo. O mar parece um prato, e as gaivotas atravessam andando. O navio de {vilao} está parado com muita elegância.',
        '{heroi} chega remando numa jangada, na velocidade de quem empurra um sofá. Demora quarenta minutos para fazer os últimos vinte metros. Os dois se encaram o tempo todo. Ninguém tem outra coisa para fazer.',
      ],
      falas: { bem: 'Devolve o mapa... já estou... chegando.', mal: 'Fica à vontade. Eu não vou a lugar nenhum.' },
      duelo: { evento: { fx: 'semvento', nome: 'O Vento Sumiu', ico: '🫥', cada: 3, texto: 'As velas murcham. Cada um compra 1 carta, e ninguém ataca neste turno.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'No remo: devagar, junto e sem parar.', poe: ['ondaPedroRemo', 'marCaldo', 'marLuneta'], tira: ['ondaMilenaGolfinho'] },
          mal: { estilo: 'Navio parado: espera, guarda e responde.', poe: ['marTubarao', 'ondaHeitorAncora'], tira: ['marVenancio'] } },
        reforco: { bem: ['marVento'], mal: [] }, paciencia: { bem: 500 }, regra: 'O bem trouxe água de coco na jangada: começa com 500 de Paciência a mais.' },
      bem: { vai: 'jangadao', ganha: { bem: ['marVento'] }, texto: 'O espirro de {vilao} enche uma vela, e o navio anda. {heroi} pega o mapa de volta no susto e aponta: seguindo o espirro, dá no Jangadão, o restaurante que boia. Lá todo mundo sabe de tudo.' },
      mal: { vai: 'recife', ganha: { mal: ['marTubarao'] }, texto: '{Vilao} amarra a jangada de {heroi} no navio e manda remar pelos dois. Funciona. Quando o sol baixa, uma música bonita vem do recife. É linda. É sobre sobremesa. Ninguém consegue não ir.' },
    },
    // ---------- capítulo 3 ----------
    naufragio: {
      n: 3, cenario: 'mar-naufragio', reserva: 'historia-masmorra', titulo: 'O Cemitério de Navios', arte: 'carta-mar-naufragio', campo: null,
      abertura: [
        'Aqui os navios velhos encostam uns nos outros e rangem, contando vantagem. Na lista de carga do maior deles está escrito: "um pote, de creme, com assombração".',
        'A assombração é a tripulação antiga, que ainda está de pijama e só quer saber quem acendeu a luz. {vilao} pede desculpa. {heroi} pede desculpa. O pote está na cozinha, e a cozinha está de cabeça para baixo.',
      ],
      falas: { bem: 'Fala baixo. Tem fantasma dormindo.', mal: 'Então eu pego o pote na ponta do pé.' },
      duelo: { evento: { fx: 'assombrado', nome: 'O Fantasma Devolveu', ico: '👻', cada: 3, texto: 'Ele não gosta de ficar com nada de ninguém. O último Truque do Cemitério de cada um volta para a mão (quem não tem compra 1 carta).' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Mergulho: vai ao fundo e volta com alguém.', poe: ['marCarlosLivros', 'marMapa', 'ondaNaufragio'], tira: ['marPedroAncora', 'marLhama'] },
          mal: { estilo: 'Casco furado: repete o Truque e afunda os outros.', poe: ['marBala', 'ondaSoSobrou', 'ondaPrancha'], tira: ['marGataMae'] } },
        reforco: { bem: [], mal: [] }, paciencia: { bem: 900 }, regra: 'Os fantasmas gostaram da educação do bem: começa com 900 de Paciência a mais.' },
      bem: { vai: 'farol', ganha: { bem: ['ondaNaufragio'] }, texto: '{Heroi} sai pela escotilha com o pote debaixo do braço, e a tripulação de pijama acena da janela. O mar escurece. O único lugar seguro para passar a noite é o farol, que pisca lá longe, chamando.' },
      mal: { vai: 'gruta', ganha: { mal: ['ondaSoSobrou'] }, texto: '{Vilao} sai com o pote por um buraco no casco e deixa {heroi} explicando aos fantasmas o que é wi-fi. Sorvete derrete. Feijão também. Tem uma gruta de gelo aqui perto, e {vilao} já alugou uma prateleira.' },
    },
    jangadao: {
      n: 3, cenario: 'mar-jangadao', reserva: 'historia-taverna', titulo: 'O Jangadão', arte: 'carta-mar-tia-rosely', campo: null,
      abertura: [
        'O Jangadão é um restaurante em cima de quarenta barris. Quando todo mundo senta do mesmo lado, ele inclina, e o molho muda de mesa. A especialidade da casa é peixe. O resto do cardápio também.',
        'O pote está na prateleira do bar, entre dois troféus de pesca, com uma plaquinha: "não sabemos o que tem dentro e não queremos brigar". {heroi} e {vilao} sentam, educados, e pedem a conta antes da comida.',
      ],
      falas: { bem: 'Moço, quanto custa o pote? Para dividir.', mal: 'Pago o dobro. Para viagem.' },
      duelo: { evento: { fx: 'comandamar', nome: 'A Conta Veio Molhada', ico: '🧾', cada: 3, texto: 'O couvert é por cabeça. Cada lado perde 150 de Paciência por Personagem que tem no campo.' }, objetivos: ['rapido', 'sincro'],
        tema: { bem: { estilo: 'Mesa para dez: comida, gente e cura.', poe: ['marRosely', 'marGemeos', 'marMapa'], tira: ['marCarlotinho'] },
          mal: { estilo: 'Sai sem pagar: poucos e fortes.', poe: ['marZene', 'ondaPapagaio', 'marEnjoo'], tira: ['marCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1500 }, regra: 'O mal pulou a entrada e guardou fome: começa com 1500 de Paciência a mais.' },
      bem: { vai: 'gruta', ganha: { bem: ['marRosely'] }, texto: 'Todo mundo corre para o mesmo lado, o Jangadão inclina, e o pote escorrega pelo balcão até o colo de {heroi}. A tampa está suando. Precisa de frio, e rápido. A Tia Rosely conhece uma gruta.' },
      mal: { vai: 'polvo', ganha: { mal: ['marZene'] }, texto: '{Vilao} deixa uma nota de cem molhada no balcão e sai pela janela com o pote. {heroi} vai atrás a nado. O mar fica quieto demais. Então a ilha da frente abre um olho.' },
    },
    recife: {
      n: 3, cenario: 'mar-recife', reserva: 'espaco-nebulosa', titulo: 'O Recife da Música Boa', arte: 'carta-mar-milena-golfinho', campo: null,
      abertura: [
        'Dizem que no recife moram cantoras que encantam qualquer marinheiro. É quase isso: é uma vitrola em cima de uma pedra, tocando sempre o mesmo refrão. O refrão é muito bom.',
        'O pote está embaixo da vitrola, servindo de calço. {vilao} dança enquanto rema. {heroi} se amarrou no mastro para resistir e agora dança com o mastro.',
      ],
      falas: { bem: 'Não escuta! Pensa em outra música!', mal: 'Tarde demais. Já decorei a coreografia.' },
      duelo: { evento: { fx: 'refrao', nome: 'Lá Vem o Refrão', ico: '🎶', cada: 3, texto: 'Ninguém consegue ficar sentado: todos os Personagens vão para o ataque, de cara para cima.' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'No ritmo: sobe todo mundo e ataca junto.', poe: ['ondaMilenaGolfinho', 'marVento', 'marPedro'], tira: ['marLhama'] },
          mal: { estilo: 'Dança das cadeiras: muda o golpe de lugar.', poe: ['marBandeira', 'marEnjoo'], tira: ['marHeitor'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1400 }, regra: 'O mal chegou antes e já estava no ritmo: começa com 1400 de Paciência a mais.' },
      bem: { vai: 'farol', ganha: { bem: ['ondaMilenaGolfinho'] }, texto: '{Heroi} troca o pote por um caderno dobrado, e a vitrola nem percebe. A tempestade vem atrás, cantarolando. A luz do farol gira devagar, mostrando o caminho para quem sabe para onde quer ir.' },
      mal: { vai: 'polvo', ganha: { mal: ['marBandeira'] }, texto: '{Vilao} puxa o pote, a vitrola cai na água, e o refrão continua lá embaixo, borbulhando. Alguma coisa muito grande acorda com a música. E começa a bater palma. São oito.' },
    },
    // ---------- capítulo 4 ----------
    farol: {
      n: 4, cenario: 'mar-farol', reserva: 'historia-torre', final: true, titulo: 'O Farol na Tempestade', arte: 'carta-mar-lucymar', campo: null,
      abertura: [
        'O farol tem duzentos degraus e uma regra: quem chega molhado deixa o sapato na porta. {heroi} sobe descalç{C:a|V:o}, põe o pote na mesa do último andar e vai procurar uma toalha.',
        '{vilao} entra pela janela, que fica a trinta metros do chão, e não explica. Lá fora as ondas batem no vidro. Aqui dentro o pote faz "ploc". Alguma coisa descongelou.',
      ],
      falas: { bem: 'Espera o resto do pessoal chegar!', mal: 'Quem espera come o que sobrar.' },
      duelo: { evento: { fx: 'clarao', nome: 'A Luz Bateu no Olho', ico: '🗼', cada: 3, texto: 'O farol pega quem está mais alto. O Personagem com mais estrelas no campo perde 1000 de ATQ até o fim do turno. Se tiver empate, todos os empatados perdem.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'Luz acesa: protege, cura e espera os barcos.', poe: ['marLucymar', 'ondaBoia'], tira: ['marLhama'] },
          mal: { estilo: 'Entrada pela janela: rápido e sem avisar.', poe: ['marCorda', 'marMare', 'marGarrafa'], tira: ['marCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1400 }, maoInicial: { mal: ['ondaPrancha'] }, regra: 'O mal subiu por fora e nem cansou: começa com 1400 de Paciência a mais e com Anda na Prancha! na mão, além das 5 cartas.' },
      bem: { fim: 'eraSorvete' },
      mal: { fim: 'luzApagada' },
    },
    gruta: {
      n: 4, cenario: 'mar-gruta', reserva: 'historia-covil', final: true, titulo: 'A Gruta do Freezer', arte: 'carta-mar-zene-freezer', campo: null,
      abertura: [
        'No fundo da gruta o frio é tanto que o eco sai em pedrinhas. São mil potes de sorvete empilhados até o teto, de mil famílias diferentes. O Tio Zenê cobra por prateleira.',
        'O pote cai da mão de alguém e rola para o meio dos outros. Agora são mil e um, todos iguais. {heroi} e {vilao} se olham. Vai ser uma noite longa, e a porta fecha sozinha.',
      ],
      falas: { bem: 'Ninguém abre nada sem etiqueta!', mal: 'Então abro todos. Um deles é o meu.' },
      duelo: { evento: { fx: 'escorregou', nome: 'O Chão É de Gelo', ico: '🧊', cada: 3, texto: 'O Personagem mais fraco de cada lado (sem contar as Sincros) escorrega e volta para a mão.' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'De casaco: chama reforço e não solta a mão.', poe: ['ondaColheres', 'marGataMae', 'ondaVirnaColete'], tira: ['ondaMilenaGolfinho'] },
          mal: { estilo: 'Tudo congelado: prende, encolhe e guarda.', poe: ['ondaTampa', 'marRede', 'ondaZeneFreezer'], tira: ['marVenancio'] } },
        reforco: { bem: [], mal: [] }, regra: 'O frio é igual para os dois.' },
      bem: { fim: 'eraFeijao' },
      mal: { fim: 'milPotes' },
    },
    polvo: {
      n: 4, cenario: 'mar-polvo', reserva: 'espaco-buraco', final: true, titulo: 'O Abraço do Polvo Gigante', arte: 'carta-mar-milena-polvo', campo: null,
      abertura: [
        'O Polvo Gigante não é mau. Ele só gosta muito de companhia e tem braço para isso. Um tentáculo segura o navio de {heroi}, outro segura o de {vilao}, e os outros seis fazem carinho no mar.',
        'O pote está na ponta de um deles, bem no alto. O polvo cheira a tampa, sacode perto do ouvido e faz cara de dúvida. Ele também já se decepcionou antes.',
      ],
      falas: { bem: 'Devagar! Ele se assusta fácil!', mal: 'Eu também! Me dá esse pote!' },
      duelo: { evento: { fx: 'tentaculo', nome: 'Ele Quis Brincar', ico: '🐙', cada: 3, texto: 'O navio sacode: cada um deixa cair 1 carta da mão e acha outra no baralho.' }, objetivos: ['habilidade', 'golpeao'],
        tema: { bem: { estilo: 'Amigos do bicho: faz carinho e pede com jeito.', poe: ['marMilenaPolvo', 'marAmora', 'marLhama'], tira: ['marPedroAncora'] },
          mal: { estilo: 'Mar revolto: vira o navio e segura o pote.', poe: ['ondaRedemoinho', 'marTubarao', 'marEnjoo'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 600 }, regra: 'O mal ganhou o primeiro abraço e relaxou os ombros: começa com 600 de Paciência a mais.' },
      bem: { fim: 'eraCostura' },
      mal: { fim: 'poteVazio' },
    },
  },
  finais: {
    eraSorvete: { titulo: 'Era Sorvete!', arte: 'carta-mar-pote', texto: 'Os barcos chegam um por um, seguindo a luz. {Heroi} põe o pote no meio da mesa, conta até três e tira a tampa. É sorvete. De creme, sem um cristal de gelo. Ninguém fala nada por um minuto inteiro. {heroi} entrega a primeira colher para {vilao}, que chora um pouquinho e diz que foi a maresia.' },
    luzApagada: { titulo: 'Era Sorvete, no Escuro', arte: 'carta-mar-colherada', texto: '{Vilao} apaga o farol para ninguém achar o caminho e abre o pote no escuro. É sorvete. É o melhor da vida. Come tudo, sozinh{C:o|V:a}, e só então percebe que no escuro não deu para ver a cara de ninguém. Acende a luz de novo. Lá embaixo, {heroi} ainda está esperando, com duas colheres.' },
    eraFeijao: { titulo: 'Era Feijão!', arte: 'carta-sincro-mar-rancho', texto: '{Heroi} acha o pote certo pelo esparadrapo, tira a tampa e respira fundo. É feijão. A gruta inteira suspira. Aí a Tia Rosely pergunta quem tem arroz, alguém tem farinha, outro tem um ovo, e às oito da noite são quarenta pessoas jantando no gelo. {vilao} repete três vezes. Foi o melhor feijão da lenda.' },
    milPotes: { titulo: 'Mil e Um Potes', arte: 'carta-mar-virna-rainha', texto: '{Vilao} tranca a gruta por dentro e abre pote por pote. Feijão. Feijão. Carne moída. Feijão. Um caldo que ninguém sabe do que é. No pote setecentos e doze, finalmente, acha sorvete. De passas ao rum. Fecha a tampa com cuidado, escreve "FEIJÃO" na etiqueta e põe de volta para o próximo.' },
    eraCostura: { titulo: 'Era o Pote da Costura', arte: 'carta-mar-gata-mae', texto: 'O polvo entrega o pote na mão de {heroi}, com jeito. Dentro tem linha, agulha, três botões e uma fita métrica. Ninguém sabe se ri. {Heroi} senta no convés e costura um cachecol de oito pontas. {vilao} segura o novelo. O Polvo Gigante nunca mais afundou ninguém, e no inverno acena de longe, todo elegante.' },
    poteVazio: { titulo: 'O Pote Estava Vazio', arte: 'carta-mar-carlos-capitao', texto: '{Vilao} arranca o pote do tentáculo, abre e olha lá dentro. Não tem nada. Só um bilhete, com a letra redonda de alguém de cem anos atrás: "Estava ótimo. Lavei e guardei". {Vilao} fecha a tampa, abre de novo e confere. Depois guarda o pote no armário, com os outros quarenta. Um dia ele serve.' },
  },
};
{
  const C = window.CAMPANHAS.mar;
  C.montar = window.montarBaralho;
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) { for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva; if (!tem(C.capa)) C.capa = 'praia'; }
}
