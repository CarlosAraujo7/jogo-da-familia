/* Duelo em Família · Modo História, campanha 2: "O Controle do Ar-Condicionado" (23/12/2026)
   A Nave Família obedece a quem estiver com o controle do ar-condicionado. O Carlos sente frio e a Virna sente calor.
   Um fica do lado do bem (quer os 23 graus de volta) e o outro toma o controle e puxa a temperatura para o seu gosto.
   Mesma forma da campanha 1 (historia/campanha.js): 9 capítulos, 4 por partida, e 6 finais.

   Marcas no texto: {heroi} e {vilao} = o nome; {Heroi} e {Vilao} = o título do papel.
   {C:texto|V:texto} = muda conforme quem está do lado do mal (C = o Carlos esquenta tudo; V = a Virna congela tudo).
   Cartas: jogo/cartas.js (mundo Espaço) e jogo/cartas-historia-espaco.js. O termostato está no jogo/motor.js (TERMO). */
window.CAMPANHAS.espaco = {
  id: 'espaco', comeca: 300, mundo: 'espaco', chave: 'duelo-historia-espaco', capa: 'espaco-ponte',
  titulo: 'O Controle do Ar-Condicionado',
  subtitulo: 'Uma campanha de ficção científica na Nave Família',
  resumo: 'A Nave Família está a três meses do planeta Nova Russas, e o computador de bordo só obedece a uma coisa: o controle do ar-condicionado. Quem ficar com ele manda na nave. E na temperatura.',
  lema: { bem: 'Vai atrás do controle para devolver os 23 graus à nave.', mal: 'Pegou o controle do ar e quer mandar na nave e na temperatura.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Cientista de Bordo', Virna: 'Virna, a Capitã' },
    mal: { Carlos: 'Carlos, o Almirante da Fornalha', Virna: 'Virna, a Imperatriz do Zero Absoluto' },
  },
  // a regra própria desta campanha, explicada na página do capítulo
  regraNova: { titulo: 'O termostato', texto: 'Calor: todo Personagem no campo ganha 200 de ATQ e perde 200 de DEF por nível. Frio: o contrário. Na sua vez, fora da Batalha, quem está com o controle muda 1 nível. Quem perde Paciência em batalha larga o controle, e o outro pega.',
    curto: 'Cada nível de calor dá 200 de ATQ e tira 200 de DEF de todo mundo. No frio é o contrário. Quem está com o controle muda 1 nível por turno.' },
  /* Baralhos. Bem (A Tripulação): junta Combustível, chama aliados e protege. Mal (O Motim): mexe no ar, desliga, cobra e rouba. */
  baralhos: {
    // v166: núcleo fixo + sorteio a cada duelo, como na campanha do reino (ver montarBaralho em campanha.js)
    bem: {
      Carlos: [['espCarlosCientista', 2], ['naveCarlosHolograma', 1]],
      Virna: [['espVirnaCapita', 2], ['naveVirnaNavegadora', 1]],
      comum: [['espPedroMaquinas', 2], ['espMilenaPiloto', 2], ['naveKaua', 2], ['naveIan', 1], ['espPedroReator', 1], ['espPonte', 1], ['espRaio', 1], ['naveVinteTres', 1], ['navePostos', 1], ['naveReentrada', 1], ['espEscudo', 1], ['naveManutencao', 1]],
      sorteio: {
        pessoas: [8, ['espPedroMaquinas', 'espPaulo', 'espVenancio', 'espCarlotinho', 'espLucymar', 'espRosely', 'espRejane', 'espPlacido', 'espCaique', 'espHeitor', 'espCadetes', 'navePedroEscotilha', 'naveMilenaRe']],
        truques: [8, ['espDiario', 'espRacao', 'espTraje', 'navePasseio', 'naveAtalho', 'naveCinto', 'navePilhas', 'navePiloto', 'naveSucata', 'naveRadio', 'naveDrones', 'naveFolga', 'naveMaquina', 'espEstacao']],
        indiretas: [6, ['espProblema', 'espBrigaAr', 'naveCapsula', 'naveClone', 'naveAirbag', 'naveCaixaPreta', 'naveEco', 'naveRota', 'navePorta', 'naveHoraExtra', 'naveReembolso', 'naveOxigenio']],
      },
    },
    mal: {
      Carlos: [['naveCarlosCasaco', 3]],
      Virna: [['naveVirnaLeque', 3]],
      comum: [['espAlienAr', 2], ['espGataMae', 1], ['espAmora', 2], ['espBibia', 1], ['espCaique', 1], ['naveNoMaximo', 1], ['naveMotim', 1], ['espRaio', 1], ['espMeteoros', 1], ['espDescompressao', 1], ['naveChoque', 1]],
      sorteio: {
        pessoas: [7, ['espAlienAr', 'espVenancio', 'espGataMae', 'espLucymar', 'espBibia', 'espCaique', 'espPlacido', 'espRejane', 'espHeitor', 'espCadetes']],
        truques: [6, ['espDiario', 'espRaio', 'naveGravidade', 'naveConta', 'navePanela', 'naveRadio', 'naveFolga', 'naveDrones', 'navePiloto', 'naveMaquina', 'naveSucata', 'navePasseio']],
        indiretas: [6, ['espEscudo', 'espMeteoros', 'espDescompressao', 'naveSinal', 'espBrigaAr', 'naveLimite', 'naveOxigenio', 'naveClone', 'naveRota', 'naveHoraExtra', 'naveReembolso', 'naveEco', 'naveCaixaPreta', 'naveCapsula']],
      },
    },
  },
  // a habilidade de duelista de cada lado (uma vez por duelo; carrega com a Paciência perdida)
  habilidades: {
    bem: {
      Carlos: { id: 'hipotese', nome: 'Hipótese Confirmada', ico: '🧪', fx: 'combustivel', n: 2, mais: { fx: 'comprar', n: 1 }, texto: 'Junte 2 de Combustível e compre 1 carta.', fala: 'Na teoria funciona. Vamos à prática.' },
      Virna: { id: 'bordo', nome: 'Todos a Postos!', ico: '📣', fx: 'buffTodos', n: 500, texto: 'Seus Personagens ganham 500 de ATQ até o fim do turno.', fala: 'Tripulação! É agora!' },
    },
    mal: {
      Carlos: { id: 'calor', nome: 'Onda de Calor', ico: '🔥', fx: 'ondaCalor', n: 400, texto: 'O adversário perde 400 de Paciência por nível de calor (no mínimo 400).', fala: 'Agora sim está ficando agradável.' },
      Virna: { id: 'nevasca', nome: 'Nevasca', ico: '❄️', fx: 'semBatalha', texto: 'No próximo turno do adversário, ninguém dele ataca.', fala: 'Fecha a janela? Eu abri todas.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-espaco-carlos-cientista', Virna: 'carta-espaco-virna-capita' },
    mal: { Carlos: 'carta-espaco-carlos-fornalha', Virna: 'carta-espaco-virna-zero' },
  },
  chefes: {
    bem: { Carlos: 'espCarlosBuraco', Virna: 'espVirnaFrota' },
    mal: { Carlos: 'naveCarlosFornalha', Virna: 'naveVirnaZero' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'espaco', mundoRobos: 'espaco' },
  inicio: 'jantar',
  capitulos: {
    // ---------- capítulo 1 ----------
    jantar: {
      n: 1, cenario: 'espaco-ponte', titulo: 'O Jantar na Ponte', arte: 'lugar-espaco-ponte', campo: null,
      abertura: [
        'Domingo, oito da noite no horário de Russas. A Nave Família está a três meses do planeta Nova Russas, e a tripulação janta na Ponte de Comando, com Júpiter na janela.',
        'O técnico Paulo Solares ligou a nave inteira no controle do ar-condicionado. "É só até eu arrumar", ele disse. Faz dois anos. Desde então, o computador de bordo obedece a quem estiver com o controle na mão.',
        'No meio da sobremesa, o ar {C:sobe para 30|V:cai para 16} graus. {Vilao} está de pé em cima da mesa, {C:de casaco|V:de leque na mão}, com o controle erguido: "A partir de agora, esta nave tem dono." {heroi} larga o talher. É ali mesmo.',
      ],
      falas: { bem: 'Devolve o controle. Tem gente tentando jantar.', mal: '{C:Vinte e três graus? Isso é frio de velório. Eu quero trinta!|V:Vinte e três graus? Isso é sauna. Eu quero gelo no teto!}' },
      duelo: { evento: { fx: 'sobremesa', nome: 'O Carlotinho Serve a Sobremesa', ico: '🍮', cada: 3, texto: 'Quem está com o controle nem viu a bandeja passar. Quem está sem ele compra 1 carta.' }, objetivos: ['sincro', 'graus23'], termostato: { n: 0, lado: 'mal' },
        tema: { bem: { estilo: 'Mesa posta: chama aliados e cura.', poe: ['espRacao', 'naveIan', 'espCaique', 'espRosely'], tira: ['espRejane'] },
          mal: { estilo: 'Fica com o controle e mexe no ar.', poe: ['naveNoMaximo'], tira: ['naveMotim', 'naveSinal'] } },
        reforco: { bem: ['espEscudo', 'naveVinteTres', 'espPedroMaquinas'], mal: [] }, paciencia: { bem: 1000 }, regra: 'O ar começa em 23 graus e o controle está com o lado do mal. O bem começa com 1000 de Paciência a mais (jantou direito).' },
      bem: { vai: 'meteoros', ganha: { bem: ['navePilhas'] }, texto: '{Heroi} acerta o controle com um pão de queijo. A tampinha abre e as duas pilhas rolam para debaixo da mesa. {vilao} foge no módulo de carga com o controle na mão. Sem pilha, mas com o controle.' },
      mal: { vai: 'camara', ganha: { mal: ['espHeitor'] }, texto: '{Vilao} aperta um botão só. A porta da despensa fecha atrás de {heroi}, e aí alguém lembra: aquilo nunca foi a despensa. É a Câmara de Descompressão. O Heitor, chefe de segurança, confere o controle, bate continência e muda de lado.' },
    },
    // ---------- capítulo 2 ----------
    meteoros: {
      n: 2, cenario: 'espaco-meteoros', titulo: 'O Cinturão de Meteoros', arte: 'carta-espaco-meteoros', campo: null,
      abertura: [
        'O módulo de carga se esconde no Cinturão de Meteoros. {Heroi} vai atrás com a nave inteira, metade da louça solta e a Milena no volante, dizendo que já passou por lugar mais apertado.',
        'As duas naves emparelham no meio das pedras. O rádio chia: é {vilao}, reclamando que o controle não liga. "Então abre aqui, no rádio mesmo", responde {heroi}. E os dois duelam desviando.',
      ],
      falas: { bem: 'Encosta esse módulo! Você nem tem pilha!', mal: 'Pilha se compra. Nave arranhada, não!' },
      duelo: { evento: { fx: 'meteoros', nome: 'Meteoros à Vista', ico: '☄️', cada: 3, texto: 'As pedras caem nas casas marcadas: quem estiver nelas vai para o Cemitério. Uma vez por turno, dá para desviar 1 Personagem para uma casa vazia.' }, objetivos: ['desvio', 'rapido'], termostato: { n: 0 },
        tema: { bem: { estilo: 'Pé na tábua: Combustível e ataque.', poe: ['espMilenaSalto', 'espPonte', 'navePilhas'], tira: ['espLucymar', 'espRosely', 'espBrigaAr'] },
          mal: { estilo: 'Se esconde atrás das pedras e contra-ataca.', poe: ['espMeteoros', 'espDescompressao', 'espAmora'], tira: ['naveNoMaximo', 'espLucymar', 'naveGravidade'] } },
        reforco: { bem: ['espMilenaPiloto', 'espEscudo'], mal: [] }, combustivel: { bem: 1, mal: 1 }, regra: 'O controle está sem pilha: começa sem dono, em 23 graus. Quem causar dano em batalha primeiro fica com ele. Os dois começam com 1 de Combustível.' },
      bem: { vai: 'cantina', ganha: { bem: ['espMilenaSalto'] }, texto: 'O módulo leva uma pedrada e desce soltando fumaça na Estação Lunar, a única loja de pilhas deste lado da galáxia. {Heroi} pousa atrás, com a carteira na mão.' },
      mal: { vai: 'maquinas', ganha: { mal: ['espMeteoros'] }, texto: 'Uma pedra acerta o radiador da Nave Família, e a temperatura começa a {C:subir|V:cair} sozinha. {vilao} nem precisa mais de pilha: é só chegar primeiro à Casa de Máquinas.' },
    },
    camara: {
      n: 2, cenario: 'espaco-camara', titulo: 'A Câmara de Descompressão', arte: 'carta-espaco-descompressao', campo: null,
      abertura: [
        '{Heroi} acorda de pijama e capacete na Câmara de Descompressão. Pelo vidro dá para ver o corredor: {C:trinta graus, e a tripulação inteira de chinelo|V:dezesseis graus, e a tripulação inteira de cobertor}.',
        'Às seis em ponto entra o Carlotinho, o robô de bordo, com o café. Ele nunca fecha a porta. {heroi} toma o café primeiro. Depois sai atrás de {vilao}.',
      ],
      falas: { bem: 'Carlotinho, o café estava ótimo. Agora o controle.', mal: 'Quem deixou essa porta aberta?' },
      duelo: { evento: { fx: 'porta', nome: 'A Porta Abriu de Novo', ico: '🚪', cada: 3, texto: 'O Carlotinho entrou e não fechou: o Personagem mais fraco de cada lado (sem contar as Sincros) volta para a mão.' }, objetivos: ['sincro', 'folga'], termostato: { n: 1, lado: 'mal' },
        tema: { bem: { estilo: 'Fuga: segura os golpes e volta do Cemitério.', poe: ['naveReentrada', 'naveCinto', 'espCarlotinho'], tira: ['espRejane', 'espPlacido'] },
          mal: { estilo: 'Porta fechada: devolve e trava.', poe: ['espDescompressao', 'naveGravidade'], tira: ['espBibia'] } },
        reforco: { bem: ['espCarlotinho', 'navePostos'], mal: [] }, maoInicial: { bem: ['espCarlotinho'] }, regra: 'O ar já começa 1 nível puxado para o lado do mal, que está com o controle. O bem começa com o Carlotinho na mão, além das 5 cartas.' },
      bem: { vai: 'maquinas', ganha: { bem: ['espCarlotinho'] }, texto: '{heroi} tranca {vilao} na Câmara por dez segundos. É o tempo de o Carlotinho buscar o mapa dos dutos de ar. Todos dão no mesmo lugar: a Casa de Máquinas.' },
      mal: { vai: 'nebulosa', ganha: { mal: ['espDescompressao'] }, texto: 'A escotilha abre com {heroi} do lado errado. Por sorte passa uma nave de excursão, e o guia pesca {heroi} de rede. A próxima parada do passeio é a Nebulosa da Gata Mãe.' },
    },
    // ---------- capítulo 3 ----------
    cantina: {
      n: 3, cenario: 'espaco-cantina', titulo: 'A Cantina da Estação Lunar', arte: 'lugar-espaco-estacao', campo: null,
      abertura: [
        'A Cantina da Estação Lunar tem gravidade de meia em meia hora. Entre uma e outra, a Tia Rosely serve o almoço no teto.',
        'No balcão, o Tio Zenê vende o último par de pilhas da estação. O preço sobe toda vez que alguém olha, e {vilao} está olhando faz dez minutos. {heroi} senta do outro lado e põe as cartas na mesa, antes que elas flutuem.',
      ],
      falas: { bem: 'Segura essas pilhas, Tio Zenê. Eu cubro a oferta.', mal: 'Eu cheguei primeiro. E eu trouxe troco.' },
      duelo: { evento: { fx: 'gravidade', nome: 'A Gravidade Voltou', ico: '🙃', cada: 3, texto: 'Todo mundo troca de lugar com a cadeira: quem estava em ataque vai para a defesa, e quem estava em defesa vai para o ataque.' }, objetivos: ['controle', 'direto'], termostato: { n: 0 },
        tema: { bem: { estilo: 'Casa cheia: a Tia Rosely chama todo mundo.', poe: ['espRosely', 'espEstacao', 'espRacao'], tira: ['espPonte', 'espLucymar'] },
          mal: { estilo: 'Negócio fechado: cobra caro pela mão cheia.', poe: ['espZene', 'naveConta', 'espEstacao'], tira: ['espBibia', 'espCaique', 'espLucymar'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { bem: ['espRosely'], mal: ['espCaique'] }, paciencia: { bem: 1000 }, regra: 'O controle está sem pilha: começa sem dono, em 23 graus. O bem começa com 1000 de Paciência a mais (almoçou no teto). A Tia Rosely já começa no campo do bem e o Caíque, na mesa do mal. O Tio Zenê negocia com os dois lados.' },
      bem: { vai: 'comando', ganha: { bem: ['espZene'] }, texto: 'O Tio Zenê vende para quem chamou ele de tio. Sem pilha, {vilao} tem outra ideia: ligar o controle direto no painel da Ponte de Comando, com fio e tudo.' },
      mal: { vai: 'buraco', ganha: { mal: ['espZene'] }, texto: '{Vilao} paga no cartão da nave, em doze vezes. Com pilha nova o controle funciona até de longe, e a estação inteira começa a {C:derreter|V:congelar}. A Nave Família foge para o único lugar onde controle nenhum pega: a beira do buraco negro.' },
    },
    maquinas: {
      n: 3, cenario: 'espaco-maquinas', titulo: 'A Casa de Máquinas', arte: 'carta-espaco-pedro-maquinas', campo: null,
      abertura: [
        'O reator da Nave Família tem barulho de geladeira velha e tamanho de prédio. É ele que faz o quente, o frio e a água do chuveiro.',
        'O Pedro segura uma alavanca em cada mão. "Só um de vocês mexe no ar. Se os dois mexerem, a nave vira {C:churrasqueira|V:freezer}." {vilao} já está com a chave de fenda na mão. {heroi} chega escorregando pelo duto.',
      ],
      falas: { bem: 'Sai de perto desse reator. Devagar.', mal: 'Só mais um grau. Um só!' },
      duelo: { evento: { fx: 'reator', nome: 'O Reator Bombeia', ico: '⚙️', cada: 3, texto: 'Os dois lados juntam 1 de Combustível.' }, objetivos: ['chefe', 'rapido'], termostato: { n: 0, lado: 'mal' }, combustivel: { bem: 3, mal: 3 },
        tema: { bem: { estilo: 'Força do Pedro: tudo vira Combustível.', poe: ['espPedroReator', 'navePilhas', 'espPonte'], tira: ['espRejane', 'espRaio', 'espLucymar'] },
          mal: { estilo: 'Botão vermelho: queima o Combustível em você.', poe: ['espAutodestruicao', 'espVenancio', 'espPonte'], tira: ['espAmora', 'espLucymar', 'espCaique'] } },
        reforco: { bem: [], mal: ['naveNoMaximo'] }, regra: 'O reator está cheio: os dois começam com 3 de Combustível. O controle está com o lado do mal.' },
      bem: { vai: 'comando', ganha: { bem: ['espPedroReator'] }, texto: 'O Pedro trava o reator na posição de fábrica e promete ficar acordado. Sobra um lugar de onde ainda dá para mandar no ar: o painel da Ponte de Comando.' },
      mal: { vai: 'buraco', ganha: { mal: ['espAutodestruicao'] }, texto: '{Vilao} arranca a válvula do termostato e leva de lembrança. Sem ela a nave perde o rumo e escorrega, devagarinho, para a beira de um buraco negro.' },
    },
    nebulosa: {
      n: 3, cenario: 'espaco-nebulosa', titulo: 'A Nebulosa da Gata Mãe', arte: 'carta-espaco-gata-mae', campo: null,
      abertura: [
        'A Nebulosa da Gata Mãe é cor-de-rosa, macia e cheia de pelo. A Imperatriz dorme dezoito horas por dia e governa nas outras seis.',
        '{vilao} chegou antes e ofereceu sachê vitalício em troca da frota inteira. {heroi} desembarca da excursão com um sachê só, mas é do sabor certo. A Gata Mãe abre um olho e manda resolverem ali, na frente dela, sem barulho.',
      ],
      falas: { bem: 'Majestade, eu trouxe o de salmão.', mal: 'Um sachê? Eu trouxe uma caixa.' },
      duelo: { comeca: 0, evento: { fx: 'colo', nome: 'A Gata Mãe Procura Colo', ico: '🐾', cada: 3, texto: 'Quem tem um Personagem de Bicho de cara para cima no campo compra 1 carta. Quem não tem leva uma patada: perde 300 de Paciência.' }, objetivos: ['folga', 'sincro'], termostato: { n: 1, lado: 'mal' },
        tema: { bem: { estilo: 'Diplomacia: abraça, cura e chama os bichos.', poe: ['espAmora', 'espGataMae', 'espRacao'], tira: ['espPonte', 'espRejane', 'espTraje'] },
          mal: { estilo: 'A frota dos gatos: empurra tudo da mesa.', poe: ['espAmora', 'espGataMae', 'espRaio'], tira: ['espVenancio', 'espLucymar'] } },
        reforco: { bem: ['naveReentrada', 'espGataMae', 'espCarlotinho'], mal: ['espAmora'] }, paciencia: { bem: 100 }, regra: 'O ar começa 1 nível puxado para o lado do mal, que está com o controle. O bem começa com 100 de Paciência a mais: ninguém briga alto perto da Imperatriz.' },
      bem: { vai: 'buraco', ganha: { bem: ['espGataMae'] }, texto: 'A Gata Mãe come o sachê, boceja e empurra {vilao} para fora do palácio com a patinha, do jeito que se empurra um copo da mesa. A frota dos gatos leva {heroi} até a beira do buraco negro, para onde o módulo está caindo.' },
      mal: { vai: 'posse', ganha: { mal: ['espGataMae'] }, texto: 'A Gata Mãe dorme em cima do controle, que é como os gatos assinam contrato. Com a frota do seu lado, {vilao} marca a posse para amanhã, já em órbita de Nova Russas.' },
    },
    // ---------- capítulo 4 ----------
    comando: {
      n: 4, cenario: 'espaco-comando', final: true, titulo: 'A Ponte de Comando', arte: 'carta-espaco-virna-comando', campo: null,
      abertura: [
        'A Ponte de Comando de novo. Os pratos do jantar ainda estão na mesa. {vilao} ligou o controle direto no painel, com fita isolante, e o computador de bordo pergunta em voz alta: "Definir a temperatura padrão para sempre? Sim ou não?"',
        'A tripulação inteira chega atrás de {heroi}. O Paulo Solares vem junto, com a caixa de ferramentas e dois anos de atraso: "Eu arrumo. Mas alguém tem que tirar o controle da mão {C:dele|V:dela}."',
      ],
      falas: { bem: 'Tripulação, ninguém encosta no painel. Esse duelo é meu.', mal: 'Só falta apertar o "sim". Um dedo!' },
      duelo: { comeca: 0, evento: { fx: 'computador', nome: 'O Computador de Bordo Pergunta', ico: '🖥️', cada: 3, texto: '"Confirma?" O ar anda 1 nível para o gosto de quem estiver com o controle.' }, objetivos: ['controle', 'golpeao'], termostato: { n: 1, lado: 'mal' },
        tema: { bem: { estilo: 'Todo mundo a postos: Sincros e Combustível.', poe: ['navePostos', 'naveVinteTres', 'espPaulo'], tira: ['espRejane', 'espRacao', 'espRaio'] },
          mal: { estilo: 'O dedo no botão: temperatura no extremo.', poe: ['naveNoMaximo', 'naveSinal', 'naveChoque'], tira: ['espCaique', 'espLucymar'] } },
        reforco: { bem: [], mal: ['espAlienAr', 'espAlienAr', 'espRaio', 'naveNoMaximo'] }, paciencia: { mal: 1000 }, regra: 'O ar começa 1 nível puxado para o lado do mal, com o controle ligado no painel e 1000 de Paciência a mais. O bem chamou reforço: o Paulo Solares entrou no baralho.' },
      bem: { fim: 'vinteTres' },
      mal: { fim: 'termostato' },
    },
    buraco: {
      n: 4, cenario: 'espaco-buraco', final: true, titulo: 'À Beira do Buraco Negro', arte: 'carta-espaco-carlos-buraco-negro', campo: null,
      abertura: [
        'Na beira do buraco negro o tempo passa mais devagar. É domingo de novo, pela terceira vez, e a sopa ainda não esfriou.',
        '{vilao} flutua do lado de fora, preso por um cabo, apontando o controle para a nave. "Ou ela fica do meu jeito, ou não fica de jeito nenhum." {heroi} amarra o outro cabo na cintura e sai também.',
      ],
      falas: { bem: 'Me dá o controle. Com calma. E não olha para baixo.', mal: 'Aqui fora não tem ar-condicionado. Que falta ele faz!' },
      duelo: { evento: { fx: 'puxao', nome: 'O Buraco Negro Puxa', ico: '🌀', cada: 3, texto: 'Cada lado perde 1 carta da fila de trás (primeiro as viradas).' }, objetivos: ['chefe', 'direto'], termostato: { n: 0 }, combustivel: { bem: 2, mal: 0 },
        tema: { bem: { estilo: 'Teoria e prática: o buraco negro joga junto.', poe: ['espCarlosBuraco', 'navePilhas', 'espDiario'], tira: ['espRejane', 'espRosely', 'espTraje'] },
          mal: { estilo: 'Sem gravidade: desliga, devolve e não solta.', poe: ['naveGravidade', 'espRaio', 'espDescompressao'], tira: ['espLucymar', 'espCaique', 'espBibia'] } },
        reforco: { bem: [], mal: ['naveSinal', 'espZene'] }, regra: 'O controle flutua entre os dois: começa sem dono, em 23 graus. O bem começa com 2 de Combustível.' },
      bem: { fim: 'travado' },
      mal: { fim: 'clima' },
    },
    posse: {
      n: 4, cenario: 'espaco-posse', final: true, titulo: 'A Posse', arte: 'carta-espaco-good-end', campo: null,
      abertura: [
        'Nova Russas aparece inteira na janela, ainda com o plástico. A Gata Mãe dorme no trono e o Almirante Good End segura o microfone. {Vilao} ajeita {C:o casaco|V:o leque} para fazer o discurso de posse.',
        'A porta do auditório abre. É {heroi}, com a tripulação inteira atrás, enrolada em {C:toalha molhada|V:cobertor}. "Questão de ordem! Antes da posse, tem um duelo na pauta."',
      ],
      falas: { bem: 'Pode guardar o discurso. A pauta mudou.', mal: 'Depois do discurso. Eu ensaiei três meses.' },
      duelo: { comeca: 1000, evento: { fx: 'hino', nome: 'O Hino de Nova Russas', ico: '🎺', cada: 3, texto: 'Todo mundo de pé: todos os Personagens vão para o ataque, de cara para cima.' }, objetivos: ['habilidade', 'graus23'], termostato: { n: 2, lado: 'mal' },
        tema: { bem: { estilo: 'A última chance: volta do Cemitério.', poe: ['naveReentrada', 'naveVinteTres', 'navePostos'], tira: ['espRejane', 'espPlacido', 'espTraje'] },
          mal: { estilo: 'A cerimônia: a frota inteira do seu lado.', poe: ['espGataMae', 'naveMotim', 'espGoodEnd'], tira: ['espBibia', 'espCaique'] } },
        reforco: { bem: ['navePilhas', 'espEscudo'], mal: ['espZene'] }, campoInicial: { mal: ['espGoodEnd'], bem: ['espPedroReator'] }, maoInicial: { bem: ['naveVinteTres'] }, regra: 'O ar já começa no extremo do lado do mal, que está com o controle e com o Almirante Good End no campo. O bem entra com a tripulação: Pedro e o Reator no campo, e Vinte e Três Graus! na mão.' },
      bem: { fim: 'motim' },
      mal: { fim: 'novaRussas' },
    },
  },
  finais: {
    vinteTres: { titulo: 'Vinte e Três Graus', arte: 'carta-espaco-virna-capita', texto: '{Heroi} tira o controle do painel e entrega para o Paulo Solares, que finalmente arruma a fiação. A tripulação vota, e dá vinte e três graus por unanimidade. Até {vilao} votou, escondendo {C:o casaco|V:o leque} atrás das costas. No Natal, {vilao} ganha {C:um casaco|V:um leque} com o nome bordado, e a nave chega a Nova Russas com todo mundo se falando. Final feliz.' },
    termostato: { titulo: 'A Virada do Termostato', arte: 'carta-espaco-alien-ar', texto: '{Vilao} aperta o "sim" e o computador obedece: {C:trinta e sete|V:nove} graus, para sempre. No primeiro dia foi um escândalo. No terceiro, ninguém mais lembrava como era antes. {heroi} pede a revanche de {C:chinelo|V:edredom}, e o computador responde que está registrado, na fila, na posição 412.' },
    travado: { titulo: 'O Controle no Buraco Negro', arte: 'carta-espaco-carlos-buraco-negro', texto: 'O controle escapa da mão dos dois e cai no buraco negro, bem devagar, com a luzinha acesa. A temperatura trava em vinte e três graus e meio. Não agrada a ninguém, e por isso é justo. Na viagem de volta a briga já é outra: quem fica na janela.' },
    clima: { titulo: '{C:A Nave Sauna|V:A Nave Geladeira}', arte: 'carta-espaco-briga-ar', texto: '{Vilao} volta para dentro com o controle, e a nave vira a primeira {C:sauna|V:geladeira} interestelar do universo, com fila na porta. O Tio Zenê fica com dez por cento. {heroi} promete voltar na próxima campanha, com {C:um ventilador|V:um aquecedor} em cada mão.' },
    motim: { titulo: '{C:O Motim das Toalhas|V:O Motim dos Cobertores}', arte: 'carta-espaco-gata-mae', texto: 'Voa {C:toalha molhada|V:cobertor} para todo lado. No meio da confusão a Gata Mãe acorda, se espreguiça e derruba o controle no colo de {heroi}. Primeiro decreto de Nova Russas: um controle por quarto. {vilao} assina embaixo, e a posse vira festa de inauguração.' },
    novaRussas: { titulo: 'Bem-vindos a Nova Russas', arte: 'carta-espaco-caique', texto: '{Vilao} faz o discurso inteiro, com pausa para aplauso. O controle funciona no planeta todo, mas Nova Russas tem vontade própria: {C:dezesseis graus e vento, o ano inteiro|V:quarenta e um graus na sombra, e não tem sombra}. {vilao} governa dez dias e pede demissão. {heroi} guardou a foto.' },
  },
};
window.CAMPANHAS.espaco.montar = window.montarBaralho;
