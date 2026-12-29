/* Duelo em Família · Modo História, campanha 9: "O Primeiro Domingo" (a Idade da Segunda-Feira) · v186
   Desde que o mundo começou, todo dia é segunda-feira. Aí alguém acha uma pedra redonda com seis riscos e um sol: um dia novo, sem serviço.
   O lado do bem quer o domingo para todo mundo. O lado do mal quer o domingo só para si, e segunda para o resto.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria: o que muda de um lugar para o outro é só o acontecimento do capítulo.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.pedra = {
  id: 'pedra', comeca: 1100, mundo: 'pedra', chave: 'duelo-historia-pedra', capa: 'pedCaverna',
  titulo: 'O Primeiro Domingo',
  subtitulo: 'A Idade da Segunda-Feira, quando não existia folga',
  resumo: 'Desde que o mundo começou, todo dia é segunda-feira. Um dia alguém acha uma pedra redonda com seis riscos e um sol, e entende: dá para existir um dia sem serviço. Uma pessoa quer dar esse dia para todo mundo. A outra quer ficar com ele e deixar a segunda para o resto.',
  lema: { bem: 'Quer o domingo para todo mundo, com almoço e soneca.', mal: 'Quer o domingo só para si. Alguém tem que trabalhar.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Contador de Sóis', Virna: 'Virna, a Pintora do Calendário' },
    mal: { Carlos: 'Carlos, o Chefe da Segunda-Feira', Virna: 'Virna, a Dona do Rex Despertador' },
  },
  baralhos: {
    bem: {
      Carlos: [['pedCarlos', 2], ['lascaCarlosRisco', 1]],
      Virna: [['pedVirna', 2], ['lascaVirnaTinta', 1]],
      comum: [['pedPedro', 1], ['pedMilena', 1], ['lascaPedroMenir', 1], ['pedBibia', 1], ['lascaMilenaOvo', 2], ['pedLhama', 1], ['pedCarlotinho', 1], ['pedPedroRex', 1],
        ['lascaPedraDomingo', 1], ['lascaNinhada', 1], ['lascaPele', 1], ['pedEstouro', 1], ['pedFingiu', 1], ['pedCostela', 1]],
      sorteio: {
        pessoas: [8, ['pedLucymar', 'pedPaulo', 'pedGoodEnd', 'pedGemeos', 'pedAmora', 'pedGataMae', 'pedBibia', 'lascaCarlosRisco', 'lascaVirnaTinta', 'lascaPedroMenir', 'pedPedro']],
        truques: [8, ['pedBolsa', 'pedCostela', 'pedReuniao', 'pedGrito', 'pedClava', 'pedCaverna', 'pedVale', 'lascaFaisca', 'lascaFossil', 'lascaPedraDomingo', 'pedPiche', 'pedEstouro', 'pedTroca']],
        indiretas: [6, ['lascaMeio', 'pedMigrou', 'pedCheio', 'pedEco', 'lascaEscureceu', 'lascaSoneca', 'pedVoltou', 'pedFingiu']],
      },
    },
    mal: {
      Carlos: [['lascaCarlosPonto', 3], ['pedHeitor', 1]],
      Virna: [['lascaVirnaSino', 3], ['pedRosely', 1]],
      comum: [['lascaHeitorConta', 2], ['lascaZeneAluguel', 1], ['pedVenancio', 1], ['pedGataMae', 1], ['pedZene', 1], ['pedTroca', 1],
        ['lascaHoraExtra', 1], ['lascaFossil', 1], ['pedPiche', 1], ['pedGrito', 1], ['lascaTroco', 1], ['lascaMeio', 1]],
      sorteio: {
        pessoas: [7, ['pedBibia', 'pedPaulo', 'pedGoodEnd', 'pedCarlotinho', 'pedVenancio', 'pedAmora', 'lascaHeitorConta', 'lascaZeneAluguel']],
        truques: [7, ['pedBolsa', 'pedTroca', 'pedEstouro', 'pedVale', 'pedCostela', 'lascaFaisca', 'lascaFossil', 'lascaHoraExtra', 'pedGrito', 'pedCaverna', 'pedReuniao']],
        indiretas: [6, ['pedBuraco', 'lascaIgualzinho', 'pedMigrou', 'pedCheio', 'pedEco', 'lascaSoneca', 'pedVoltou', 'lascaEscureceu', 'lascaTroco']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'contarsois', nome: 'Contei Certo', ico: '☀️', fx: 'espiarTopo', n: 4, mais: { fx: 'curar', n: 500 }, texto: 'Veja as 4 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo. Recupere 500 de Paciência.', fala: 'Cinco, seis... Sete. Hoje ninguém trabalha.' },
      Virna: { id: 'maopintada', nome: 'A Mão de Todo Mundo', ico: '🖐️', fx: 'buffTodos', n: 400, mais: { fx: 'curar', n: 600 }, texto: 'Os seus Personagens ganham 400 de ATQ até o fim do turno. Recupere 600 de Paciência.', fala: 'Põe a mão aqui na parede. A sua também.' },
    },
    mal: {
      Carlos: { id: 'horaextra', nome: 'Cortei a Folga', ico: '⛏️', fx: 'descartarAdv', n: 1, mais: { fx: 'comprar', n: 1 }, texto: 'O adversário descarta 1 carta da mão, sorteada. Compre 1 carta.', fala: 'Descanso? Isso aí ainda não inventaram.' },
      Virna: { id: 'rexacorda', nome: 'O Rex Cantou Mais Cedo', ico: '🦖', fx: 'enfraquecerTodos', n: 500, mais: { fx: 'danoTodos', n: 400 }, texto: 'Os Personagens do adversário perdem 500 de ATQ até o fim do turno. O adversário perde 400 de Paciência.', fala: 'Bom dia! São quatro e meia!' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-pedra-carlos-heroi', Virna: 'carta-pedra-virna-heroi' },
    mal: { Carlos: 'carta-pedra-carlos-chefe', Virna: 'carta-pedra-virna-rex' },
  },
  chefes: {
    bem: { Carlos: 'lascaCarlosSois', Virna: 'lascaVirnaPintora' },
    mal: { Carlos: 'lascaCarlosChefe', Virna: 'lascaVirnaRex' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'pedra', mundoRobos: 'pedra' },
  inicio: 'caverna',
  capitulos: {
    // ---------- capítulo 1 ----------
    caverna: {
      n: 1, cenario: 'pedCaverna', reserva: 'historia-covil', titulo: 'A Caverna do Calendário', arte: 'lugar-pedra-caverna', campo: null,
      abertura: [
        'A parede da caverna tem um risco para cada dia desde que o mundo começou. São todos iguais, porque todo dia é segunda-feira. Hoje, atrás de uma goteira, apareceu uma pedra redonda com seis riscos e um sol.',
        '{heroi} conta de novo, com os dedos das mãos e um do pé, e entende primeiro: o sol é um dia sem serviço. {vilao} entende em segundo e pega a pedra. A pedra é redonda. Ela sai rolando pela porta.',
      ],
      falas: { bem: 'É um dia para todo mundo!', mal: 'É um dia. Eu vi primeiro.' },
      duelo: { evento: { fx: 'rexcantou', nome: 'O Rex Cantou', ico: '🦖', cada: 3, texto: 'São cinco da manhã: quem estava deitado ou virado para baixo se levanta e fica em ataque, dos dois lados.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Tribo reunida: chama gente e aquece.', poe: ['pedRosely', 'pedCaverna'], tira: [] },
          mal: { estilo: 'Corre atrás da pedra: rápido e sem dividir.', poe: ['pedTroca', 'pedVenancio'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'Ninguém sabe ainda o que é domingo. Os dois já sabem que querem.' },
      bem: { vai: 'manada', ganha: { bem: ['lascaPedraDomingo'] }, texto: '{Heroi} segue o risco que a pedra deixou no chão, morro abaixo, até um vale verde onde as samambaias são maiores que as árvores. O chão está tremendo um pouquinho. {vilao} vem atrás e diz que é fome.' },
      mal: { vai: 'piche', ganha: { mal: ['lascaHoraExtra'] }, texto: '{Vilao} corta caminho pelo brejo, porque atalho é coisa de quem manda. A pedra passou por ali, dá para ver o rastro. O rastro entra numa poça preta e brilhante, e não sai do outro lado.' },
    },
    // ---------- capítulo 2 ----------
    manada: {
      n: 2, cenario: 'pedVale', reserva: 'historia-estrada', titulo: 'O Vale da Manada', arte: 'carta-pedra-estouro', campo: null,
      abertura: [
        'A pedra parou bem no meio do vale, num lugar plano, com uma vista linda. É também por onde passam quatro mil bichos, todo dia, às dez. São nove e cinquenta e oito.',
        '{heroi} pede licença para o primeiro da fila, com muita educação. {vilao} pinta uma faixa no chão e levanta a mão, {C:como quem manda no trânsito|V:com o Rex do lado, de colete}. A manada nunca viu uma faixa. Nem vai ver.',
      ],
      falas: { bem: 'Com licença! Só uma pedrinha!', mal: 'Parados! Eu inventei a faixa!' },
      duelo: { evento: { fx: 'manadapassou', nome: 'A Manada Passou', ico: '🦬', cada: 3, texto: 'Passou por cima da fila de trás: 1 carta de cada lado vai para o Cemitério (primeiro as viradas).' }, objetivos: ['direto', 'golpeao'],
        tema: { bem: { estilo: 'No passo da manada: devagar e todo mundo junto.', poe: ['lascaFaisca', 'pedPaulo'], tira: ['pedCarlotinho'] },
          mal: { estilo: 'Contra a mão: pega emprestado e passa por cima.', poe: ['lascaTroco', 'lascaHoraExtra'], tira: ['pedZene'] } },
        reforco: { bem: ['pedPedro', 'pedMilena'], mal: [] }, campoInicial: { mal: ['pedGemeos'] }, paciencia: { bem: 1200 }, regra: 'Os gêmeos estavam no vale e gostaram da companhia: começam no campo do mal. O bem pediu licença e a manada deixou: começa com 1200 de Paciência a mais.' },
      bem: { vai: 'ninhal', ganha: { bem: ['pedVale'] }, texto: 'O último bicho da fila é pequeno, para e empurra a pedra com o focinho até o pé de {heroi}. Dura três segundos. Um pterodáctilo desce, confere, acha que é ovo e leva embora para o alto do penhasco.' },
      mal: { vai: 'primeiraroda', ganha: { mal: ['lascaCarlosPonto'] }, texto: 'A manada chuta a pedra de casco em casco até a saída do vale, com {vilao} pendurad{C:o|V:a} no último rabo. Lá na frente tem barulho de gente, cheiro de peixe e um cartaz: a primeira feira do mundo abriu hoje.' },
    },
    piche: {
      n: 2, cenario: 'pedra-piche', reserva: 'historia-ponte', titulo: 'O Poço de Piche', arte: 'carta-pedra-pisou-piche', campo: null,
      abertura: [
        'O poço faz "blup" de vez em quando, sem pressa. A pedra está boiando bem no meio, com o sol para cima. {vilao} estica o pé para medir a fundura. Agora falta medir como sai.',
        '{heroi} chega com um cipó, amarra a ponta numa árvore e joga a outra. {vilao} agradece, puxa com força e descobre que não era uma árvore. Era a perna de alguém muito alto, que estava dormindo.',
      ],
      falas: { bem: 'Não se mexe, que afunda menos.', mal: 'Eu não afundei. Eu me instalei.' },
      duelo: { evento: { fx: 'atolou', nome: 'O Mais Pesado Afunda', ico: '🫠', cada: 3, texto: 'O piche puxa quem pesa mais: os Personagens com mais estrelas do campo perdem 1000 de ATQ até o fim do turno.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'Cipó na mão: puxa, cura e não larga.', poe: ['lascaPedroMenir', 'pedCostela', 'pedClava'], tira: ['lascaMilenaOvo'] },
          mal: { estilo: 'Parado no meio: espera, guarda e responde.', poe: ['pedBuraco', 'lascaHeitorConta', 'lascaSoneca'], tira: ['pedVenancio'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['pedPiche', 'lascaHoraExtra', 'lascaFossil'] }, regra: 'O mal já está até o joelho e resolveu dividir: começa com Pisou no Piche, Hora Extra e Virou Fóssil na mão, além das 5 cartas.' },
      bem: { vai: 'primeiraroda', ganha: { bem: ['pedEstouro'] }, texto: '{Heroi} tira a pedra, a árvore errada e {vilao}, nessa ordem. Está todo mundo preto até a cintura. Na trilha passa um homem empurrando um carrinho torto e avisa que lá na feira tem quem lave, e que ele aceita pedra.' },
      mal: { vai: 'ossada', ganha: { mal: ['pedBuraco'] }, texto: '{Vilao} sai do poço com a pedra embaixo do braço e um dinossauro acordado atrás. Corre até o fôlego acabar, num vale branco e muito quieto. O chão estala a cada passo. {Vilao} olha para baixo e preferia não ter olhado.' },
    },
    // ---------- capítulo 3 ----------
    ninhal: {
      n: 3, cenario: 'pedra-ninhal', reserva: 'historia-torre', titulo: 'O Ninhal do Penhasco', arte: 'carta-pedra-virna-ptero', campo: null,
      abertura: [
        'No alto do penhasco tem um ninho do tamanho de uma sala, com onze ovos e uma pedra. A mãe está sentada em cima de tudo, com cara de quem não dorme desde que o mundo começou. Ela também só tem segunda-feira.',
        '{heroi} se oferece para chocar um pouquinho, para ela esticar as asas. {vilao} aproveita e troca a pedra por um coco. O coco é quadrado. A mãe olha para o coco. Depois, para {vilao}.',
      ],
      falas: { bem: 'Vai descansar. Eu fico com eles.', mal: 'É ovo, sim. De quina.' },
      duelo: { evento: { fx: 'caronaptero', nome: 'Carona sem Pedir', ico: '🦅', cada: 3, texto: 'A mãe passou e levou quem pesava menos: o Personagem mais fraco de cada lado volta para a mão do dono (Sincro não conta).' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Creche do penhasco: muita gente pequena.', poe: ['pedCarlosLivro', 'pedReuniao', 'lascaFaisca'], tira: ['pedPedroRex', 'pedGataMae'] },
          mal: { estilo: 'Mão leve: poucos, com boa mira.', poe: ['pedGrito', 'lascaMeio', 'pedTroca'], tira: ['pedGataMae'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['pedTroca', 'pedGrito'] }, regra: 'O mal veio com a troca pronta: começa com Troca Justa e Grito na Caverna na mão, além das 5 cartas.' },
      bem: { vai: 'soluco', ganha: { bem: ['lascaFaisca'] }, texto: 'A mãe volta da primeira folga da vida, penteada, e devolve a pedra embrulhada em folha. Oferece carona também. Do alto dá para ver uma montanha que treme de tempo em tempo, como quem tomou água depressa.' },
      mal: { vai: 'circulo', ganha: { mal: ['lascaMeio'] }, texto: '{Vilao} foge pela encosta com a pedra na barriga, rolando mais do que correndo, e só para num campo aberto. Em volta tem umas pedras enormes, em pé, em roda. Parece uma reunião. Está faltando uma no meio.' },
    },
    primeiraroda: {
      n: 3, cenario: 'pedra-roda', reserva: 'historia-taverna', titulo: 'A Feira da Primeira Roda', arte: 'carta-sincro-pedra-amigos', campo: null,
      abertura: [
        'Na primeira feira do mundo tem três barracas: a de peixe, a de pedra e a de reclamação. Na de pedra, o Tio Zenê já pôs a do domingo na vitrine, com um pau atravessado no meio. Ele chama de "roda" e está pedindo caro.',
        '{heroi} oferece um colar, um peixe e a verdade. {vilao} oferece emprego. Enquanto o Tio Zenê pensa, alguém tira o calço para ver como funciona. Funciona muito bem. A feira é numa ladeira.',
      ],
      falas: { bem: 'Isso não é roda, é o domingo!', mal: 'Segura aí! Quem segurar está contratado!' },
      duelo: { evento: { fx: 'rodadesceu', nome: 'A Roda Desceu a Ladeira', ico: '🛞', cada: 3, texto: 'Passou no meio da feira e virou todo mundo: quem estava em ataque vai para a defesa, e quem estava em defesa vai para o ataque.' }, objetivos: ['rapido', 'sincro'],
        tema: { bem: { estilo: 'Barraca cheia: equilíbrio e boa companhia.', poe: ['pedRosely', 'pedGemeos', 'pedBolsa'], tira: ['pedCarlotinho'] },
          mal: { estilo: 'Preço de ocasião: poucos e fortes.', poe: ['pedZene', 'pedTroca', 'pedCheio'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['pedVoltou', 'pedPiche'] }, regra: 'O mal chegou cedo e pegou a barraca da sombra: começa com 1000 de Paciência a mais e com A Clava Voltou e Pisou no Piche na mão, além das 5 cartas.' },
      bem: { vai: 'circulo', ganha: { bem: ['pedRosely'] }, texto: 'A roda só para num campo de pedras compridas, em pé, e se encaixa certinho num buraco do chão. {Heroi} chega, olha para as sombras em volta e abre a boca devagar. Aquilo ali é um relógio. E está sem o domingo.' },
      mal: { vai: 'cometa', ganha: { mal: ['pedZene'] }, texto: '{Vilao} pega a roda na última curva e não consegue largar. Sobe o morro do outro lado no embalo, já de noite, e vai parar no topo, de barriga para cima. Entre as estrelas tem uma nova. Ela tem rabo e está crescendo.' },
    },
    ossada: {
      n: 3, cenario: 'pedra-ossada', reserva: 'historia-masmorra', titulo: 'O Vale dos Ossos', arte: 'carta-pedra-virou-fossil', campo: null,
      abertura: [
        'O vale é branco de osso: costela que serve de ponte, crânio que serve de casa. No meio tem um esqueleto enorme deitado de lado, com a mão embaixo do rosto. {heroi} repara que ele está sorrindo.',
        '{vilao} não repara, porque está usando a costela dele para esconder a pedra. A costela era importante. O esqueleto se desmonta inteiro, com um barulho de panela, e o crânio rola até o pé de {vilao} e boceja.',
      ],
      falas: { bem: 'Fala baixo. Ele estava descansando.', mal: 'Descansando nada! Está há milênios sem produzir!' },
      duelo: { evento: { fx: 'escavacao', nome: 'Escavação', ico: '🦴', cada: 3, texto: 'Cavaram no seu baralho: as 2 cartas do topo de cada um vão para o Cemitério. Se tiver um Personagem entre elas, o dono recupera 400 de Paciência.' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'Osso por osso: remonta, chama e ataca junto.', poe: ['lascaMilenaOvo', 'pedEstouro', 'pedPedro'], tira: ['pedLhama'] },
          mal: { estilo: 'Pé leve: desvia, imita e some.', poe: ['lascaIgualzinho', 'pedCheio'], tira: ['pedHeitor'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 900 }, maoInicial: { mal: ['pedTroca', 'lascaFossil'] }, regra: 'O mal se escondeu dentro da costela maior: começa com 900 de Paciência a mais e com Troca Justa e Virou Fóssil na mão, além das 5 cartas.' },
      bem: { vai: 'soluco', ganha: { bem: ['lascaMilenaOvo'] }, texto: '{Heroi} remonta o esqueleto, osso por osso, e ainda ajeita a mão embaixo do rosto. Sobra um. O crânio agradece e aponta o caminho com o queixo: uma montanha que solta fumaça e dá um pulinho a cada tanto.' },
      mal: { vai: 'cometa', ganha: { mal: ['lascaIgualzinho'] }, texto: '{Vilao} leva a pedra e, sem querer, um osso do pé. O esqueleto vem atrás, mancando e muito educado, a noite inteira. No alto do último morro os três param para respirar. Tem uma estrela com rabo vindo na direção deles.' },
    },
    // ---------- capítulo 4 ----------
    soluco: {
      n: 4, cenario: 'pedra-vulcao', reserva: 'machuPicchu', final: true, titulo: 'O Vulcão com Soluço', arte: 'carta-pedra-costela', campo: null,
      abertura: [
        'O vulcão trabalha desde o primeiro dia, sem uma pausa. De tanto engolir fumaça, pegou soluço. Cada "hic" joga uma pedra quente para o alto, e a tribo lá embaixo já aprendeu a andar com panela na cabeça.',
        '{heroi} sobe com a pedra do domingo embrulhada, um balde de água e um plano: ninguém passa soluço sem descansar. {vilao} sobe pelo outro lado, com {C:uma prancheta de pedra|V:o Rex} e um contrato. Aquele fogo todo, parado, seria um desperdício.',
      ],
      falas: { bem: 'Respira fundo. Hoje você está de folga.', mal: 'Folga? Esse vulcão bate meta!' },
      duelo: { evento: { fx: 'solucou', nome: 'Hic!', ico: '🌋', cada: 3, n: 200, texto: 'O vulcão soluçou: cada um perde 200 de Paciência, e o Personagem para cima mais forte de cada lado se assusta e ganha 500 de ATQ até o fim do turno.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'Água e paciência: protege, cura e espera a vez.', poe: ['pedLucymar', 'lascaPele'], tira: ['pedLhama', 'pedMilena'] },
          mal: { estilo: 'Meta do dia: tira o outro do serviço.', poe: ['pedTroca', 'pedMigrou', 'pedEco'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1400 }, maoInicial: { mal: ['lascaFossil', 'pedPiche', 'pedTroca'] }, regra: 'O mal chegou primeiro à beira da cratera, onde é quentinho: começa com 1400 de Paciência a mais e com Virou Fóssil, Pisou no Piche e Troca Justa na mão, além das 5 cartas.' },
      bem: { fim: 'primeiroAlmoco' },
      mal: { fim: 'folgaDeUm' },
    },
    circulo: {
      n: 4, cenario: 'pedra-circulo', reserva: 'historia-trono', final: true, titulo: 'O Círculo dos Sete Dias', arte: 'carta-pedra-carlos-risco', campo: null,
      abertura: [
        'São seis pedras em pé, em roda, cada uma mais séria que a outra. A sombra passa por todas e volta para a primeira. No chão, entre a última e a primeira, tem um buraco redondo, vazio. Sempre teve. Todo mundo tropeça nele.',
        '{heroi} sabe o que vai ali. {vilao} também sabe, e por isso já sentou em cima. Se a pedra entrar, a semana ganha um dia a mais, e ninguém nunca mais vai conseguir tirar.',
      ],
      falas: { bem: 'Falta um dia nessa roda.', mal: 'Falta nada. Está ótimo de seis.' },
      duelo: { evento: { fx: 'horadescanso', nome: 'A Sombra Mandou Sentar', ico: '🌞', cada: 3, texto: 'A sombra chegou em quem mais trabalha: o Personagem em ataque mais forte de cada lado vai para a defesa.' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'Sete em roda: reforço pela porta e mira boa.', poe: ['lascaNinhada', 'pedClava', 'lascaVirnaTinta'], tira: ['lascaMilenaOvo', 'pedPedroRex'] },
          mal: { estilo: 'Semana cheia: prende, cobra e escolhe a hora.', poe: ['lascaSoneca', 'pedPiche', 'lascaZeneAluguel'], tira: ['pedVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['pedTroca', 'pedBuraco'] }, regra: 'O mal já está sentado em cima do buraco: começa com 1000 de Paciência a mais e com Troca Justa e Buraco com Folha em Cima na mão, além das 5 cartas.' },
      bem: { fim: 'seteDias' },
      mal: { fim: 'todaSegunda' },
    },
    cometa: {
      n: 4, cenario: 'pedra-cometa', reserva: 'espaco-nebulosa', final: true, titulo: 'A Noite do Cometa', arte: 'carta-pedra-vale', campo: null,
      abertura: [
        'O cometa ocupa metade do céu e ilumina o vale inteiro, bem devagar. Os dinossauros pararam todos, de pescoço erguido, em silêncio. É a primeira vez que alguém ali para para olhar alguma coisa.',
        '{heroi} levanta a pedra do domingo: se é para pedir, que seja por todo mundo. {vilao} segura a outra metade e pede mais alto. O cometa diminui a velocidade. Parece que está tentando entender.',
      ],
      falas: { bem: 'Um dia para todos. Até para eles.', mal: 'Um dia para mim! Com sobrenome!' },
      duelo: { evento: { fx: 'chuvaestrelas', nome: 'Quem Já Foi Virou Estrela', ico: '☄️', cada: 3, texto: 'Cada um olha para o céu e se lembra dos seus: recupere 100 de Paciência por Personagem no seu Cemitério (até 800).' }, objetivos: ['habilidade', 'golpeao'],
        tema: { bem: { estilo: 'De pescoço erguido: muita gente e muita cura.', poe: ['pedAmora', 'pedMilena'], tira: ['pedPedroRex'] },
          mal: { estilo: 'Pedido com sobrenome: imita, prende e sobe.', poe: ['lascaEscureceu', 'pedBuraco', 'pedVoltou'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 600 }, maoInicial: { mal: ['pedTroca', 'pedGrito'] }, regra: 'O mal já vinha pedindo desde o caminho: começa com 600 de Paciência a mais e com Troca Justa e Grito na Caverna na mão, além das 5 cartas.' },
      bem: { fim: 'pedidoEstrela' },
      mal: { fim: 'domingoNoite' },
    },
  },
  finais: {
    primeiroAlmoco: { titulo: 'O Primeiro Almoço de Domingo', arte: 'carta-sincro-pedra-almoco', texto: '{Heroi} põe a pedra na beira da cratera e o vulcão entende. Respira, relaxa e apaga até ficar só uma brasinha, bem no ponto. Alguém estende uma costela em cima. A tribo sobe com panela, criança e opinião. Ninguém foi convidado e vieram todos, inclusive {vilao}, que trouxe a farofa. Começaram a comer ao meio-dia. Isso nunca mais parou.' },
    folgaDeUm: { titulo: 'A Folga de Um Só', arte: 'carta-pedra-carlos-ponto', texto: '{Vilao} assina o contrato, e o vulcão continua batendo meta. O domingo fica com {vilao}, com exclusividade. No primeiro, {vilao} acorda tarde, espreguiça e procura alguém para almoçar. Está todo mundo no serviço. Para jogar bola, também. Às três da tarde, {vilao} pega uma marmita e vai fazer companhia para {heroi}, só para olhar.' },
    seteDias: { titulo: 'A Semana de Sete Dias', arte: 'carta-pedra-virna-heroi', texto: 'A pedra entra no buraco com um "toc" muito satisfeito. A sombra dá a volta, passa por seis pedras sérias e para na sétima. Para mesmo. O vale inteiro se deita ao mesmo tempo, e o silêncio assusta os passarinhos. {vilao} abre um olho e pergunta o que se faz agora. {Heroi} responde que nada. {vilao} acha difícil, mas aprende rápido.' },
    todaSegunda: { titulo: 'Segunda, Segunda, Segunda', arte: 'carta-pedra-virna-rex', texto: '{Vilao} enterra a pedra e põe outra em cima, com um risco igual aos outros. Agora a semana tem sete segundas. A tribo olha, faz as contas e inventa, em protesto, o resto: a dor nas costas, o feriado, a emenda e o atestado. {Vilao} passa o dia inteiro conferindo atestado, muito cansad{C:o|V:a}. {heroi} assina todos.' },
    pedidoEstrela: { titulo: 'O Cometa Desviou', arte: 'carta-pedra-milena-pescocudo', texto: '{Heroi} pede um dia para todos, até para eles, e aponta para os pescoçudos lá embaixo. O cometa pensa, olha para o vale, vê aquele monte de gente deitada na grama e fica com pena de incomodar. Faz a curva. Passa raspando, deixa um risco amarelo no céu e vai cair em outro lugar. Os dinossauros não entenderam nada. Mas gostaram muito do domingo.' },
    domingoNoite: { titulo: 'Só a Parte da Noite', arte: 'carta-pedra-sol-se-pos', texto: 'O cometa atende {vilao}, com sobrenome e tudo, mas ouviu o pedido pela metade. {Vilao} ganha um domingo que nunca acaba, e ele é sempre às sete da noite. A luz é triste, a roupa de amanhã está na cadeira, e já dá para sentir a segunda-feira. {heroi} aparece com um pedaço de bolo e uma ideia: ficar ali, os dois, jogando alguma coisa.' },
  },
};
{
  const C = window.CAMPANHAS.pedra;
  C.montar = window.montarBaralho;
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) { for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva; if (!tem(C.capa)) C.capa = 'praia'; }
}
