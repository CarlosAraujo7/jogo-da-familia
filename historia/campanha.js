/* Duelo em Família · Modo História (rascunho, 19/12/2026)
   Só Carlos contra Virna. Um fica do lado do bem e o outro do lado do mal (troca a cada campanha).
   Cada capítulo é um duelo; quem vence decide para onde a história vai. O resto da família
   aparecem como figurantes (cartas, falas e ajudantes), nunca como duelistas.

   falas (v161) = o que cada lado diz na apresentação cara a cara, antes dos dados (o mal provoca, o bem responde).
   Marcas no texto: {heroi} e {vilao} = o nome; {Heroi} e {Vilao} = o título do papel ("Carlos, o Mago Erudito").
   Cartas: os ids de jogo/cartas.js (mundo Fantasia) e de jogo/cartas-historia.js (as novas do 1x1). */
window.CAMPANHAS = {
  fantasia: {
    id: 'fantasia', comeca: 1400, mundo: 'fantasia', chave: 'duelo-historia', capa: 'castelo', // v162: mais de uma campanha
    lema: { bem: 'Vai atrás da senha para devolver a internet ao reino.', mal: 'Roubou a senha e quer governar Russas inteira.' },
    titulo: 'A Senha Perdida do Reino',
    subtitulo: 'Uma campanha de fantasia medieval em Russas',
    resumo: 'No Reino de Russas, a Senha do Wi-Fi Lendária mantém todas as torres conectadas. Numa noite de festa na taverna, alguém a rouba para governar o reino inteiro. Um vai atrás dela; o outro não vai devolver tão fácil.',
    // quem é quem em cada lado (o nome real vem de quem o jogador escolheu)
    papeis: {
      bem: { Carlos: 'Carlos, o Mago Erudito', Virna: 'Virna, a Clériga do Coração' },
      mal: { Carlos: 'Carlos, o Arquimago Proibido', Virna: 'Virna, a Feiticeira da Coroa Partida' },
    },
    /* Baralhos. Cada lado tem um estilo:
       - Bem (A Guilda): chama aliados, cura, protege e traz gente de volta.
       - Mal (A Coroa Partida): destrói, enfraquece, rouba e cobra caro.
       O baralho de um duelo = base do lado + cartas do protagonista (pelo nome) + o chefe (do capítulo 3 em diante)
       + o reforço do capítulo + tudo o que esse lado ganhou nos capítulos anteriores. Assim os dois crescem juntos.
       v143: cada capítulo tem ainda um tema por lado (duelo.tema): troca cartas genéricas (tira) por cartas do lugar (poe),
       para cada duelo ter uma estratégia própria (estilo). O baralho sai sempre de montar(), usado pela página e pelo teste. */
    baralhos: {
      /* v166 (pedido do Carlos: "muito pouca carta"): cada lado tem um núcleo que vem sempre (nome do protagonista + comum) e uma lista
         grande de onde saem, por sorteio, mais 8 Personagens, 8 Truques e 7 Indiretas a cada duelo. O sorteio fica guardado no
         andamento (a página mostra o mesmo baralho que o duelo usa) e muda no duelo seguinte. */
      bem: {
        Carlos: [['fantCarlosMago', 2], ['fantCarlosArqui', 1], ['fantCarlosRede', 2], ['histCarlosDisfarce', 1]], // v140: 2 Redes, material da Soneca da Guilda (1 estrela)
        Virna: [['fantVirnaCleriga', 2], ['fantVirnaAmora', 2], ['fantAmora', 1], ['histVirnaCupido', 1]],
        comum: [['fantPedroPaladino', 2], ['fantMilenaDomadora', 1], ['histMilenaBatedora', 1], ['fantLhama', 1], ['fantGataMae', 1],
          ['fantPergaminho', 1], ['histOracao', 1], ['histPortal', 1], ['histMutirao', 1], ['fantEscudo', 1], ['fantReforcos', 1]],
        sorteio: {
          pessoas: [8, ['fantPedroPaladino', 'histPedroSentinela', 'fantRosely', 'fantPaulo', 'fantPlacido', 'fantLhama', 'fantCaique', 'histMilenaArqueira', 'histJosineide', 'histSeuPlacido', 'histJordelia', 'histNilo', 'histCamelia', 'histDuda', 'histChiquinho',
            'histPlacidoBardo', 'histPedroIsca', 'histMilenaCarroceira', 'histCarlotinhoBolso', 'histAmoraVidas', 'histCarlito']],
          truques: [8, ['fantPocao', 'fantSino', 'fantEspada', 'fantPizza', 'fantMarmita', 'histBencao', 'histVassourada', 'histAbraco', 'histFamilia', 'histTrocaPlantao', 'histMapa', 'histCardapio', 'histNinhada', 'histMaisUma', 'histFaxina', 'histBazar', 'histTrazMais',
            'histFerias', 'histImitacao', 'histMartelo', 'histUniao', 'histAmigoSecreto', 'histGrupo', 'histCapa', 'histGrita', 'histTelhado', 'histDivide', 'histSilencio', 'histEncomenda']],
          indiretas: [7, ['histMuralha', 'fantContramagica', 'histEspelho', 'histHoraJanta', 'histCancaoNinar', 'histErrou', 'histTambemQuero', 'histMexeu', 'histDeixa', 'histDado', 'histEco', 'histPirata', 'histCincoMinutos', 'histCofrinho', 'histCansaco', 'histHeranca',
            'histPressa', 'histVelas', 'histCatraca']],
        },
      },
      mal: {
        Carlos: [['fantCarlosArqui', 1], ['fantCarlosRede', 1], ['fantLucymar', 1]], // menos Carlos: o Heitor ganha ATQ por cada Carlos no campo
        Virna: [['fantVirnaCleriga', 1], ['fantVirnaAmora', 1], ['fantAmora', 2]],
        comum: [['fantHeitor', 1], ['histGuardaCoroa', 2], ['fantVenancio', 1], ['histVenancioCobrador', 1], ['fantPedroSono', 2],
          ['histPergaminhoSenha', 1], ['histRitual', 1], ['histFeitico', 1], ['histCela', 1], ['fantEmboscada', 1]],
        sorteio: {
          pessoas: [8, ['fantBibia', 'fantLucymar', 'fantRejane', 'fantCarlotinho', 'fantCaique', 'histKarolyanne', 'histAnamary', 'histSeuPlacido', 'histCarlito', 'histChiquinho', 'histBibiaInquisidora', 'histZeneCofre', 'histHeitorFiscal', 'histLucymarDormir', 'histCamelia']],
          truques: [8, ['fantBolaFogo', 'fantBanho', 'fantD20', 'fantPergaminho', 'histToque', 'histBrecho', 'histEmprestimo', 'histDesafio', 'histRugido', 'histBarril', 'histTudoNada', 'histCaraCoroa', 'histQuedaBraco', 'histMartelo', 'histFechadura', 'histGuardas',
            'histEsqueceu', 'histSilencio', 'histFerias', 'histEncomenda', 'histFaxina', 'histCapa', 'histAmigoSecreto', 'histDivide']],
          indiretas: [7, ['histLabia', 'histPedagio', 'histMulta', 'histCaiJunto', 'histTroco', 'histXarope', 'histCheque', 'histFigurinha', 'histCavaleiroNegro', 'histCabeca', 'histCatraca', 'histVelas', 'histPressa', 'histPirata', 'histCansaco', 'histErrou', 'histHeranca',
            'fantBauFalso', 'fantContaDragao', 'histTambemQuero']],
        },
      },
    },
    // retrato de cada protagonista em cada lado (enquanto a arte do chefe não chega)
    // v162: a habilidade de duelista de cada lado (uma vez por duelo; carrega com a Paciência perdida)
    habilidades: {
      bem: {
        Carlos: { id: 'pesquisar', nome: 'Deixa Eu Pesquisar', ico: '🔎', fx: 'pesquisar', n: 3, texto: 'Veja 3 Truques do seu baralho e ponha 1 deles na mão.', fala: 'Calma. Deixa eu pesquisar.' },
        Virna: { id: 'abraco', nome: 'Abraço que Cura', ico: '🤗', fx: 'abracoCura', n: 500, mais: { fx: 'comprar', n: 1 }, texto: 'Recupere 500 de Paciência para cada Personagem seu no campo (no mínimo 1000) e compre 1 carta.', fala: 'Vem cá todo mundo. Abraço!' },
      },
      mal: {
        Carlos: { id: 'pagina', nome: 'Página Arrancada', ico: '📖', fx: 'descartarAdv', n: 1, texto: 'O adversário descarta 1 carta da mão, sorteada.', fala: 'Essa página aqui é minha agora.' },
        Virna: { id: 'ordem', nome: 'Ordem da Coroa', ico: '👑', fx: 'congelar', alvo: 'parenteAdv', texto: 'Escolha 1 Personagem do adversário: ele se ajoelha (vira para baixo, em defesa).', fala: 'De joelhos. Agora.' },
      },
    },
    retratos: {
      bem: { Carlos: 'carta-fantasia-carlos-mago', Virna: 'carta-fantasia-virna-cleriga' },
      mal: { Carlos: 'carta-fantasia-carlos-arquimago', Virna: 'carta-fantasia-virna-amora' },
    },
    // o chefe de cada protagonista: entra no baralho do capítulo 3 em diante
    chefes: {
      bem: { Carlos: 'histCarlosGuardiao', Virna: 'histVirnaSantuario' },
      mal: { Carlos: 'histCarlosProibido', Virna: 'histVirnaCoroa' },
    },
    // regras de todo duelo da campanha (1x1, sem limite de jogadas, como no Yu-Gi-Oh: 1 Invocação Normal por turno)
    regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'fantasia', mundoRobos: 'fantasia' },
    inicio: 'taverna',
    /* Cada capítulo: abertura (o que se lê antes do duelo), o duelo (regras deste capítulo) e as duas saídas.
       bem = o lado do bem venceu; mal = o lado do mal venceu. "ganha" põe cartas no baralho de um lado dali em diante. */
    capitulos: {
      taverna: {
        n: 1, cenario: 'historia-taverna', titulo: 'A Noite da Taverna', arte: 'lugar-fantasia-taverna', campo: 'fantTaverna',
        abertura: [
          'Sexta à noite na Taverna da Tia Rosely. A taverna está quase vazia, a lareira estala e a Senha do Wi-Fi Lendária brilha num pergaminho atrás do balcão.',
          'De repente, as luzes apagam. Quando voltam, o pergaminho sumiu e {Vilao} está na porta, com ele na mão. "Agora quem decide quem tem internet sou eu."',
          '{Heroi} derruba a caneca e se levanta. Não dá tempo de chamar a guarda: o duelo é ali mesmo, entre as mesas.',
        ],
        falas: { bem: 'Devolve isso. Tem gente no meio de uma série!', mal: 'Quem tem a senha tem o reino. Boa noite, taverna.' },
        duelo: { comeca: 2000, evento: { fx: 'rodada', nome: 'Rodada da Casa', ico: '🍺', cada: 3, texto: 'A Tia Rosely paga a rodada: cada um compra 1 carta.' }, objetivos: ['sincro', 'direto'], tema: { bem: { estilo: 'Casa cheia: cura e Paciência sobrando.', poe: ['histCardapio', 'histMaisUma', 'fantMarmita'], tira: ['fantReforcos'] },
          mal: { estilo: 'A conta da casa: dano direto, turno a turno.', poe: ['histBarril', 'histCheque', 'histTroco'], tira: ['fantEmboscada'] } }, reforco: { bem: ['fantRosely'], mal: ['fantBauFalso'] }, regra: 'A Taverna começa no campo dos dois: cada um ganha 250 de Paciência por turno.', campoInicial: { bem: ['fantTaverna'], mal: ['fantTaverna'] } },
        bem: { texto: '{Heroi} arranca um pedaço do pergaminho na briga: são as primeiras letras da senha e um mapa rabiscado da Ponte da Esfinge. {vilao} foge pela janela, mas agora tem alguém no rastro.', vai: 'ponte', ganha: { bem: ['fantPergaminho'] } },
        mal: { texto: '{Vilao} sai pela porta da frente, rindo, e ainda leva o Heitor, o Cavaleiro Negro, que estava pagando a conta. {heroi} acorda amarrado no porão da taverna.', vai: 'masmorra', ganha: { mal: ['fantHeitor'] } },
      },
      ponte: {
        n: 2, cenario: 'historia-ponte', titulo: 'A Ponte da Esfinge', arte: 'carta-fantasia-tia-bibia', campo: null,
        abertura: [
          'O mapa leva à única ponte do reino. No meio dela, a Tia Bibia, a Esfinge das Perguntas, bloqueia a passagem.',
          'Ninguém atravessa sem responder. "E o namoro? E a faculdade? E quando vem o neto?" {vilao} já está do outro lado, e {heroi} ainda está respondendo.',
          'A Esfinge cansa das respostas e decide: quem vencer o duelo na ponte passa primeiro.',
        ],
        falas: { bem: 'Só falta a do namoro. Já te alcanço!', mal: 'Fica aí respondendo pergunta. Eu já estou passando.' },
        duelo: { comeca: 0, evento: { fx: 'esfinge', nome: 'A Esfinge Quer Saber', ico: '❓', cada: 3, texto: '"E a faculdade?" Quem tem mais Paciência perde 300, e o outro aproveita e compra 1 carta.' }, objetivos: ['rapido', 'folga'], tema: { bem: { estilo: 'Responder com calma: defesa e Personagens que voltam para a mão.', poe: ['fantGataMae', 'histMuralha', 'histErrou'], tira: [] },
          mal: { estilo: 'Pergunta atrás de pergunta: trava as invocações.', poe: ['fantEsfinge', 'histCatraca', 'histBibiaInquisidora', 'histPedagio'], tira: [] } }, reforco: { bem: ['fantGataMae', 'fantReforcos'], mal: ['fantBibia', 'fantEsfinge'] }, regra: 'A Pergunta da Esfinge começa na mão dos dois, e a Tia Bibia, a Grande Inquisidora, na mão do vilão.', maoInicial: { bem: ['fantEsfinge'], mal: ['fantEsfinge', 'histBibiaInquisidora'] } },
        bem: { texto: '{Heroi} responde a última pergunta com tanta segurança que a Esfinge sai da frente. Do outro lado, a trilha de migalhas de {vilao} leva direto ao covil do Tio Zenê.', vai: 'covil', ganha: { bem: ['fantGataMae'] } },
        mal: { texto: '{Vilao} atravessa enquanto {heroi} explica, pela terceira vez, que o namoro está ótimo. Quando a ponte libera, só sobrou poeira e marcas de casco de lhama na estrada.', vai: 'estrada', ganha: { mal: ['fantBibia'] } },
      },
      masmorra: {
        n: 2, cenario: 'historia-masmorra', titulo: 'A Masmorra da Senha', arte: 'lugar-fantasia-masmorra', campo: 'fantMasmorra',
        abertura: [
          '{Heroi} foi levado para a Masmorra da Senha do Wi-Fi e trancado numa cela. No corredor, {vilao} guarda o pergaminho e nem olha para trás.',
          'A fechadura é velha e cede no terceiro chute. Para sair, só falta passar por quem está lá embaixo.',
          'Lá embaixo está {Vilao}, tentando ler a senha na luz de uma vela.',
        ],
        falas: { bem: 'Terceiro chute. A porta já sabia que ia perder.', mal: 'Saiu da cela? Tudo bem, ela também tranca por fora.' },
        duelo: { comeca: 800, evento: { fx: 'ronda', nome: 'A Ronda do Heitor', ico: '🔦', cada: 3, texto: 'O Heitor passa com a tocha: todo Personagem virado aparece, de cara para cima, em defesa.' }, objetivos: ['sincro', 'folga'], tema: { bem: { estilo: 'Fuga da cela: traz de volta quem caiu.', poe: ['histOracao', 'histTelhado', 'histCincoMinutos', 'fantGrandeAmor'], tira: ['fantEscudo'] },
          mal: { estilo: 'Carcereiros: tranca o ataque e a Batalha.', poe: ['histCela', 'histToque', 'histGuardas', 'histCabeca'], tira: [] } }, reforco: { bem: ['fantMilenaLhama', 'histMilenaBatedora'], mal: ['fantMasmorra'] }, regra: 'O bem começa com 500 de Paciência a mais (descansou na cela). A Masmorra começa no campo do mal.', paciencia: { bem: 500 }, campoInicial: { mal: ['fantMasmorra'] } },
        bem: { texto: '{Heroi} escapa pela janelinha da cela. {vilao} percebe tarde, pega o que dá e sai correndo pela estrada do sul.', vai: 'estrada', ganha: { bem: ['fantMilenaLhama'] } },
        mal: { texto: '{Vilao} termina de ler a senha. Com ela, faz uma proposta que ninguém em Russas recusa: paga um ano do aluguel do Tio Zenê, o Dragão. O dragão agora trabalha para o mal.', vai: 'dragao', ganha: { mal: ['fantZeneDragao'] } },
      },
      covil: {
        n: 3, cenario: 'historia-covil', titulo: 'O Covil do Dragão do Aluguel', arte: 'carta-fantasia-tio-zene-dragao', campo: null,
        abertura: [
          'O Tio Zenê, o Dragão do Aluguel, dorme em cima de uma pilha de boletos. {vilao} chegou antes e está tentando acordar o dragão para fazer um acordo.',
          '{Heroi} chega correndo, com a Gata Mãe no colo. Se o dragão acordar do lado errado, o reino inteiro vai pagar juros.',
        ],
        falas: { bem: 'Quem vem com a Gata Mãe no colo não tem medo de dragão.', mal: 'Fala baixo. Se ele acordar, quem paga é você.' },
        duelo: { evento: { fx: 'todosPerdem', nome: 'O Dragão Ronca', ico: '💤', cada: 3, texto: 'O Tio Zenê vira de lado e a caverna treme: cada um perde 300 de Paciência.' }, objetivos: ['chefe', 'rapido'], tema: { bem: { estilo: 'Acordar o dragão do lado certo: busca e chama aliados.', poe: ['fantSenhaWifi', 'histTrazMais', 'histDivide'], tira: ['fantEscudo'] },
          mal: { estilo: 'Juros: enfraquece e cobra caro.', poe: ['fantContaDragao', 'histZeneCofre', 'histPedagio', 'histTroco', 'fantBolaFogo', 'histGuardaCoroa'], tira: [] } }, reforco: { bem: ['fantSenhaWifi', 'fantMarmita'], mal: ['fantSenhaWifi', 'fantContaDragao'] }, regra: 'O Dragão (Tio Zenê) está no baralho dos dois: quem tirar primeiro, leva.', extra: { bem: ['fantZeneDragao'], mal: ['fantZeneDragao'] } },
        bem: { texto: 'O dragão acorda, vê {heroi} e lembra quem trouxe pão da taverna no Natal. Sai voando atrás de {vilao}, que foge para a Torre do Sábio com o pergaminho.', vai: 'torre', ganha: { bem: ['fantZeneDragao'] } },
        mal: { texto: '{Vilao} acorda o dragão com um boleto pago. Agora o dragão protege a Torre do Sábio, onde o ritual da senha vai começar.', vai: 'torreSombria', ganha: { mal: ['fantContaDragao'] } },
      },
      estrada: {
        n: 3, cenario: 'historia-estrada', titulo: 'A Estrada das Lhamas', arte: 'carta-fantasia-carruagem', campo: null,
        abertura: [
          'A estrada do sul está tomada pela Carruagem Estressada e por uma manada de lhamas de guerra. No meio da confusão, {heroi} e {vilao} se encontram de novo.',
          'A carruagem não para, as lhamas não param, e a torre fica do outro lado da confusão. Quem segurar as lhamas ganha a carona.',
        ],
        falas: { bem: 'E a lhama não tem paciência. Vamos ver quem para primeiro.', mal: 'Sai da frente, que essa carruagem não tem freio!' },
        duelo: { comeca: 700, evento: { fx: 'solavanco', nome: 'Buraco na Estrada', ico: '🕳️', cada: 3, texto: 'A carroça pula: cada um deixa cair 1 carta da mão e acha outra no baralho.' }, objetivos: ['direto', 'sincro'], tema: { bem: { estilo: 'A manada: muitos Personagens no campo de uma vez.', poe: ['histNinhada', 'histMilenaCarroceira', 'histJordelia', 'histAbraco'], tira: ['fantPergaminho', 'fantEscudo', 'histPortal'] },
          mal: { estilo: 'Atropelo: derruba quem vem para cima.', poe: ['fantCarruagem', 'histDesafio', 'histGuardaCoroa', 'histChiquinho', 'fantHeitor', 'fantBolaFogo'], tira: ['histPergaminhoSenha'] } }, reforco: { bem: ['fantMilenaDomadora', 'fantLhama'], mal: ['fantCarruagem', 'histGuardaCoroa'] }, regra: 'Lhamas de Guerra no baralho dos dois, e quem perdeu o último duelo já começa com uma na mão, além das 5 cartas.', extra: { bem: ['fantLhama'], mal: ['fantLhama'] }, maoInicial: { quemPerde: ['fantLhama'] } },
        bem: { texto: '{Heroi} monta na lhama mais brava da manada e chega à Torre do Sábio antes do pôr do sol. {vilao} chega logo atrás, coberto de poeira e muito irritado.', vai: 'torre', ganha: { bem: ['fantMilenaDomadora'] } },
        mal: { texto: '{Vilao} rouba a carruagem inteira, lhamas incluídas, e se tranca na Torre do Sábio para começar o ritual.', vai: 'torreSombria', ganha: { mal: ['fantCarruagem'] } },
      },
      dragao: {
        n: 3, cenario: 'historia-covil', titulo: 'O Dragão Contratado', arte: 'carta-fantasia-conta-dragao', campo: null,
        abertura: [
          'Com o aluguel em dia, o Tio Zenê voa sobre Russas cobrando de todo mundo. {Vilao} vai montado nas costas dele.',
          '{Heroi} sobe sozinho a Colina da Guilda para enfrentar os dois. O Good End, Grão-Mestre da Guilda, empresta a última espada que sobrou.',
        ],
        falas: { bem: 'Um só: esse contrato vence hoje.', mal: 'Aluguel em dia, dragão na garagem. Algum problema?' },
        duelo: { comeca: 3300, evento: { fx: 'boleto', nome: 'O Boleto Venceu', ico: '🧾', cada: 5, texto: 'O Tio Zenê passa cobrando: cada um perde 100 de Paciência por carta na mão.' }, objetivos: ['habilidade', 'golpeao'], tema: { bem: { estilo: 'Contra o gigante: segura o golpe e vira o jogo.', poe: ['histEspelho', 'histPressa', 'histFerias'], tira: [] },
          mal: { estilo: 'Montado no dragão: força bruta.', poe: ['histRitual', 'histKarolyanne'], tira: [] } }, reforco: { bem: ['fantGoodEnd', 'histBencao', 'histPortal'], mal: ['fantContaDragao'] }, regra: 'O mal começa com o Dragão e o Ritual da Senha na mão (dá para chamar o Dragão sem sacrifício). O bem começa com o Good End no campo, 500 de Paciência a mais e, na mão, a Espada Longa de Família e o Portal de Volta para Casa, que devolve até o Dragão. O Espelho da Torre está no baralho.', paciencia: { bem: 500 }, campoInicial: { bem: ['fantGoodEnd'] }, maoInicial: { mal: ['fantZeneDragao', 'histRitual'], bem: ['fantEspada', 'histPortal'] } },
        bem: { texto: 'A espada acerta o boleto, e não o dragão: o contrato rasga e o Tio Zenê fica livre. {vilao} cai das costas dele e corre para a torre, a pé.', vai: 'torreSombria', ganha: { bem: ['fantGoodEnd'] } },
        mal: { texto: 'O dragão pousa na Torre do Sábio com {vilao}. O ritual começa e o céu de Russas fica cinza de tela de carregamento.', vai: 'coroacao', ganha: { mal: ['fantSenhaWifi'] } },
      },
      torre: {
        n: 4, cenario: 'historia-torre', final: true, titulo: 'A Torre do Sábio', arte: 'carta-fantasia-paulo', campo: null,
        abertura: [
          'No alto da torre, o Paulo Solares, o Sábio, guarda o roteador antigo do reino. {Vilao} precisa dele para trocar a senha para sempre.',
          '{Heroi} chega com o reino inteiro atrás: a Tia Rosely com a panela e metade da taverna de pijama. É o último duelo.',
        ],
        falas: { bem: 'Trouxe metade da taverna de pijama. Ninguém dorme sem Wi-Fi.', mal: 'Mais uma letra e ninguém neste reino abre um vídeo sem me pedir.' },
        duelo: { comeca: 2000, evento: { fx: 'roteador', nome: 'O Roteador Reiniciou', ico: '📶', cada: 5, texto: 'O sinal volta por três segundos: cada um baixa 1 Truque do baralho para a mão.' }, objetivos: ['chefe', 'folga'], tema: { bem: { estilo: 'O reino inteiro: aliados e Sincro.', poe: ['fantSino', 'histJosineide', 'histGrupo'], tira: ['fantPergaminho'] },
          mal: { estilo: 'O último truque: rouba e anula.', poe: ['histEsqueceu', 'histEmprestimo', 'histMulta', 'histFechadura'], tira: [] } }, reforco: { bem: ['fantGoodEnd', 'histOracao'], mal: ['histCela', 'histFeitico'] }, regra: 'O bem começa com 1000 de Paciência a mais (o reino está do lado dele).', paciencia: { bem: 1000 } },
        bem: { fim: 'reconectado' },
        mal: { fim: 'virada' },
      },
      torreSombria: {
        n: 4, cenario: 'historia-torre-sombria', final: true, titulo: 'A Torre Sombria', arte: 'carta-fantasia-heitor', campo: null,
        abertura: [
          'A torre está cercada pelos homens do Heitor, o Cavaleiro Negro. Lá dentro, {Vilao} já digitou metade da senha nova.',
          '{Heroi} entra sozinho, com o que sobrou da viagem. Não tem plano. Tem um baralho e muita raiva.',
        ],
        falas: { bem: 'Eu e o meu baralho. Já é gente demais.', mal: 'Veio só você? Que pena. Eu tinha separado cadeira para todo mundo.' },
        duelo: { evento: { fx: 'escuro', nome: 'As Velas se Apagam', ico: '🕯️', cada: 3, texto: 'Neste turno ninguém enxerga para responder: nem Indireta, nem Truque Rápido, nem efeito rápido.' }, objetivos: ['sincro', 'golpeao'], tema: { bem: { estilo: 'Sozinho: protege e resiste.', poe: ['histFamilia', 'histMexeu', 'histVelas'], tira: [] },
          mal: { estilo: 'Os homens do Heitor: quanto mais gente, mais forte.', poe: ['fantHeitor', 'histGuardaCoroa', 'histCavaleiroNegro', 'histHeitorFiscal'], tira: [] } }, reforco: { bem: ['histOracao', 'histMuralha'], mal: ['fantHeitor', 'histRugido'] }, regra: 'Duelo normal, sem vantagem do lugar.' },
        bem: { fim: 'suado' },
        mal: { fim: 'offline' },
      },
      coroacao: {
        n: 4, cenario: 'historia-trono', final: true, titulo: 'A Coroação', arte: 'carta-fantasia-senha-wifi', campo: null,
        abertura: [
          'O reino inteiro está ajoelhado sem sinal. {Vilao} está a uma palavra de virar Soberano de Russas, com a coroa já na cabeça.',
          '{Heroi} aparece no salão do trono com uma última carta guardada. "Antes de você trocar essa senha, a gente ainda tem um duelo."',
        ],
        falas: { bem: 'Antes da foto, um duelo. Depois você vê se ainda tem coroa.', mal: 'Ajoelha, que a foto da coroação é agora.' },
        duelo: { evento: { fx: 'torcida', nome: 'A Praça Torce', ico: '📣', cada: 3, texto: 'A praça torce para quem está atrás na Paciência: recupera 600.' }, objetivos: ['chefe', 'habilidade'], tema: { bem: { estilo: 'A última chance: volta do Cemitério.', poe: ['histOracao', 'histCamelia', 'histDeixa'], tira: [] },
          mal: { estilo: 'O trono: controla e rouba.', poe: ['histBrecho', 'histFigurinha', 'histAnamary'], tira: [] } }, reforco: { bem: ['histOracao', 'histVassourada'], mal: ['histRugido', 'fantZeneDragao'] }, paciencia: { bem: 1000 }, regra: 'O Dragão já começa no campo do mal. O bem começa com 1000 de Paciência a mais e com o Portal de Volta para Casa e a Muralha da Guilda na mão. É a última chance do bem.', campoInicial: { mal: ['fantZeneDragao'] }, maoInicial: { bem: ['histPortal', 'histMuralha'] } },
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

/* v143: o baralho de um lado num capítulo. ganhos = cartas que esse lado ganhou antes.
   semente = o texto do sorteio (v166). Devolve base (núcleo + sorteadas, já com o tema aplicado), novas (cartas do capítulo,
   marcadas com ✦) e todas. */
// v166: sorteio com semente (texto): o mesmo texto dá sempre o mesmo baralho. Sem texto, sorteia de verdade (teste do terminal).
window.sorteDe = function (texto) {
  if (texto == null) return Math.random;
  let h = 2166136261; for (const c of String(texto)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h = (h + 0x6D2B79F5) | 0; let x = Math.imul(h ^ (h >>> 15), h | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
};
window.montarBaralho = function (lado, nome, cap, ganhos = [], semente = null) {
  const C = this, K = C.capitulos[cap], B = C.baralhos[lado], d = K.duelo, tema = (d.tema || {})[lado] || {}, cartas = window.CARTAS || {};
  const base = [...B[nome], ...B.comum].flatMap(([id, n]) => Array(n).fill(id));
  for (const id of tema.tira || []) { const i = base.lastIndexOf(id); if (i >= 0) base.splice(i, 1); }
  const novas = [...(tema.poe || []), ...(K.n >= 3 ? [C.chefes[lado][nome]] : []), ...((d.reforco || {})[lado] || []), ...((d.extra || {})[lado] || []), ...ganhos];
  const rnd = window.sorteDe(semente == null ? null : `${semente}|${lado}|${cap}`), ja = new Set(novas);
  for (const [n, L] of Object.values(B.sorteio || {})) {
    const M = L.filter(id => cartas[id] && !ja.has(id));
    for (let k = 0; k < n && M.length; k++) base.push(M.splice(Math.floor(rnd() * M.length), 1)[0]);
  }
  // v171: ninguém pede uma carta que este baralho não tem (o parceiro que está do outro lado da mesa não conta)
  if (window.Baralhos) {
    const pool = [...B[nome], ...B.comum].map(x => x[0]).concat(...Object.values(B.sorteio || {}).map(x => x[1])).filter(id => cartas[id] && !(tema.tira || []).includes(id)), nv = novas.filter(id => cartas[id]);
    base.splice(0, base.length, ...window.Baralhos.arrumar([...nv, ...base.filter(id => cartas[id])], pool, { fixas: nv.length, rnd, rival: nome === 'Carlos' ? 'Virna' : 'Carlos' }).slice(nv.length));
  }
  return { base, novas, estilo: tema.estilo || '', todas: [...base, ...novas].filter(id => cartas[id]) };
};
window.CAMPANHAS.fantasia.montar = window.montarBaralho;

/* v162: o duelo de um capítulo, pronto para o motor. A página acrescenta os textos; o teste do terminal usa direto.
   bem = quem está do lado do bem (Carlos ou Virna); perdeu = o lado que perdeu o capítulo anterior.
   duelo.termostato (campanha 2): n = quantos níveis a temperatura já começa puxada para o gosto de quem está do lado do mal
   (o Carlos esquenta, a Virna esfria); lado = quem começa com o controle (sem lado: o controle começa sem dono). */
window.montarDuelo = function (C, { cap, bem, eu = bem, ganhos = {}, perdeu = 'bem', semente = null, bonus = [] }) {
  const K = C.capitulos[cap], d = K.duelo, mal = bem === 'Carlos' ? 'Virna' : 'Carlos', mao = { bem: [], mal: [] };
  for (const [k, L] of Object.entries(d.maoInicial || {})) mao[k === 'quemPerde' ? perdeu : k].push(...L);
  // v179: o vilão sempre começa, e quem começa não pode atacar no 1º turno: por isso ele ganha um pouco de Paciência (medido no historia_teste)
  const paciencia = { bem: 0, mal: 0, ...(d.paciencia || {}) }; paciencia.mal += (d.comeca != null ? d.comeca : C.comeca || 0);
  // v179: a escolha da casa do caminho (jornada.js) e a relíquia da era anterior
  for (const b of bonus) for (const l of ['bem', 'mal']) if (b.quem === 'todos' || b.quem === l || (b.quem === 'perdeu') === (l === perdeu) && /perdeu|venceu/.test(b.quem)) { if (b.pac) paciencia[l] += b.pac; if (b.mao) mao[l].push(b.mao); }
  const doSorteio = k => { const x = semente == null ? null : `${semente}${k ? '|de novo ' + k : ''}`; return { [bem]: C.montar('bem', bem, cap, ganhos.bem, x).todas, [mal]: C.montar('mal', mal, cap, ganhos.mal, x).todas }; };
  const H = { cap, titulo: K.titulo, capitulo: `Capítulo ${K.n}`, eu, mundo: C.mundo || 'fantasia', cenario: K.cenario || 'castelo',
    lados: { [bem]: 'bem', [mal]: 'mal' },
    baralhos: doSorteio(0), outros: [doSorteio(1), doSorteio(2), doSorteio(3)], // outros: os baralhos do "Duelar de novo" (cada vez, um sorteio)
    paciencia, mao, campo: d.campoInicial || {}, regras: C.regras };
  if (d.combustivel) H.combustivel = d.combustivel;
  if (d.evento) H.evento = d.evento;
  if (C.habilidades) H.habilidades = { bem: C.habilidades.bem[bem], mal: C.habilidades.mal[mal] };
  if (C.plateia) H.plateia = d.plateia || {}; // campanha 3: { n: quantos passos, lado: com quem a plateia começa }
  if (C.sinal) H.sinal = d.sinal || {}; // campanha 4: { bem, mal }: com quantas luzes cada lado começa
  if (d.termostato) H.termostato = { n: (d.termostato.n || 0) * (mal === 'Carlos' ? 1 : -1), lado: d.termostato.lado || null };
  return H;
};

/* v162: objetivos de cada capítulo. Vencer vale 1 estrela e cada objetivo cumprido na vitória vale mais 1 (duelo.objetivos).
   r = o resumo que a mesa devolve no fim: { venceu, paciencia, rodadas, est (o que você fez), termo, controle }. */
window.OBJETIVOS = {
  sincro: { texto: 'Faça uma Sincro', ok: r => (r.est.sincros || 0) >= 1 },
  folga: { texto: 'Vença com 4000 de Paciência ou mais', ok: r => r.paciencia >= 4000 },
  rapido: { texto: 'Vença em até 7 rodadas', ok: r => r.rodadas <= 7 },
  direto: { texto: 'Acerte 2 ataques diretos', ok: r => (r.est.diretos || 0) >= 2 },
  golpeao: { texto: 'Tire 2500 de Paciência ou mais de uma vez só', ok: r => (r.est.maiorGolpe || r.golpe || 0) >= 2500 },
  chefe: { texto: 'Ponha em campo um Personagem de 7 estrelas', ok: r => (r.est.setes || 0) >= 1 },
  habilidade: { texto: 'Use a sua habilidade de duelista', ok: r => (r.est.duelista || 0) >= 1 },
  controle: { texto: 'Termine com o controle na mão', ok: r => !!r.controle },
  graus23: { texto: 'Termine o duelo com o ar em 23 graus', ok: r => r.termo === 0 },
  bis: { texto: 'Ganhe 2 bis da plateia', ok: r => (r.est.bis || 0) >= 2 },
  plateia: { texto: 'Termine com a plateia do seu lado', ok: r => (r.plateia || 0) > 0 },
  reforco: { texto: 'Chame o reforço 2 vezes (as 3 luzes do Sinal)', ok: r => (r.est.reforcos || 0) >= 2 },
  apagado: { texto: 'Vença com o adversário sem nenhuma luz acesa', ok: r => r.sinalDele === 0 },
  truques: { texto: 'Ative 6 Truques', ok: r => (r.est.truques || 0) >= 6 },
  desvio: { texto: 'Desvie 2 vezes dos meteoros', ok: r => (r.est.desvios || 0) >= 2 },
};
window.estrelasDe = function (C, cap, r) {
  if (!r || !r.venceu) return 0;
  return 1 + (C.capitulos[cap].duelo.objetivos || []).filter(o => window.OBJETIVOS[o] && window.OBJETIVOS[o].ok(r)).length;
};

/* As cartas novas da campanha (os chefes do bem e do mal, os figurantes novos, o Pergaminho da Senha e os truques)
   ficam em jogo/cartas-historia.js. As artes que faltam e os prompts para o Gemini estão em docs/HISTORIA.md. */
