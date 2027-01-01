/* Duelo em Família · Modo História, campanha 10: "A Esponja de Ouro" (o Olimpo da Louça Suja) · v187
   Depois do primeiro almoço de domingo do mundo veio a primeira louça, e ninguém lavou. Séculos depois, a pilha virou um monte, e o monte virou o Olimpo.
   Quem segura a Esponja de Ouro decide de quem é a vez. O lado do bem quer um rodízio justo. O lado do mal quer que seja sempre a vez do outro.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria: o que muda de um lugar para o outro é só o acontecimento do capítulo.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.olimpo = {
  id: 'olimpo', comeca: 1100, mundo: 'olimpo', chave: 'duelo-historia-olimpo', capa: 'oliSalao',
  titulo: 'A Esponja de Ouro',
  subtitulo: 'O Olimpo da Louça Suja, onde nunca é a vez de ninguém',
  resumo: 'O primeiro almoço de domingo foi inesquecível. A louça dele também: ninguém lavou. A pilha cresceu por séculos, virou um monte, e no alto do monte nasceu o Olimpo. Lá mora a Esponja de Ouro: quem segura decide de quem é a vez. Uma pessoa quer fazer um rodízio. A outra já decidiu, e não é a vez dela.',
  lema: { bem: 'Quer um rodízio justo: cada um lava, cada um enxuga.', mal: 'Quer que seja sempre a vez do outro.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Herói da Escala Justa', Virna: 'Virna, a Campeã do Pano de Prato' },
    mal: { Carlos: 'Carlos, o Imperador do Já Vou', Virna: 'Virna, a Medusa da Cozinha' },
  },
  baralhos: {
    bem: {
      Carlos: [['oliCarlos', 2], ['loucaCarlosAvental', 1]],
      Virna: [['oliVirna', 2], ['loucaVirnaEspuma', 1]],
      comum: [['oliPedro', 1], ['oliMilena', 1], ['loucaPedroPilha', 1], ['oliBibia', 1], ['loucaMilenaCavalo', 2], ['oliLhama', 1], ['oliCarlotinho', 1], ['oliPedroMundo', 1],
        ['loucaEsponja', 1], ['loucaCavalo', 1], ['loucaLuva', 1], ['oliHino', 1], ['oliEscudo', 1], ['oliUva', 1]],
      sorteio: {
        pessoas: [8, ['oliLucymar', 'oliPaulo', 'oliGoodEnd', 'oliGemeos', 'oliAmora', 'oliGataMae', 'oliBibia', 'loucaCarlosAvental', 'loucaVirnaEspuma', 'loucaPedroPilha', 'oliPedro']],
        truques: [8, ['oliAnfora', 'oliUva', 'oliAgora', 'oliPrato', 'oliSandalia', 'oliSalao', 'oliRio', 'loucaVolta', 'loucaEsqueceu', 'loucaEsponja', 'oliPedra', 'oliHino', 'oliConta']],
        indiretas: [6, ['loucaLasca', 'oliBarco', 'oliRolha', 'oliVoto', 'loucaVisita', 'loucaSesta', 'oliAsas', 'oliEscudo']],
      },
    },
    mal: {
      Carlos: [['loucaCarlosMolho', 3], ['oliHeitor', 1], ['oliCarlos', 2]],
      Virna: [['loucaVirnaCobras', 3], ['oliRosely', 1]],
      comum: [['loucaHeitorRonda', 2], ['loucaZeneDetergente', 1], ['oliVenancio', 1], ['oliGataMae', 1], ['oliZene', 1], ['oliConta', 1],
        ['loucaTuaVez', 1], ['loucaEsqueceu', 1], ['oliPedra', 1], ['oliPrato', 1], ['loucaRaio', 1], ['loucaLasca', 1]],
      sorteio: {
        pessoas: [7, ['oliBibia', 'oliPaulo', 'oliGoodEnd', 'oliCarlotinho', 'oliVenancio', 'oliAmora', 'loucaHeitorRonda', 'loucaZeneDetergente']],
        truques: [7, ['oliAnfora', 'oliConta', 'oliHino', 'oliRio', 'oliUva', 'loucaVolta', 'loucaEsqueceu', 'loucaTuaVez', 'oliPrato', 'oliSalao', 'oliAgora']],
        indiretas: [6, ['oliRede', 'loucaSombra', 'oliBarco', 'oliRolha', 'oliVoto', 'loucaSesta', 'oliAsas', 'loucaVisita', 'loucaRaio']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'escalajusta', nome: 'Está na Escala', ico: '📋', fx: 'recuperarTruque', mais: { fx: 'curar', n: 600 }, texto: 'Escolha 1 Truque do seu Cemitério e ponha na mão. Recupere 600 de Paciência.', fala: 'Segunda é você. Terça sou eu. Quarta a gente conversa.' },
      Virna: { id: 'panonoombro', nome: 'Pano no Ombro', ico: '🧺', fx: 'reviver', nivelMax: 4, mais: { fx: 'curar', n: 300 }, texto: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 4 estrelas). Recupere 300 de Paciência.', fala: 'Levanta. Tem prato para todo mundo enxugar.' },
    },
    mal: {
      Carlos: { id: 'javou', nome: 'Já Vou, Já Vou', ico: '🛋️', fx: 'semBatalha', mais: { fx: 'curar', n: 500 }, texto: 'No próximo turno do adversário, ninguém dele ataca. Recupere 500 de Paciência.', fala: 'Só vou terminar isso aqui. E isso aqui.' },
      Virna: { id: 'olhardemedusa', nome: 'O Olhar', ico: '🐍', fx: 'enfraquecerTodos', n: 500, mais: { fx: 'danoTodos', n: 400 }, texto: 'Os Personagens do adversário perdem 500 de ATQ até o fim do turno. O adversário perde 400 de Paciência.', fala: 'Eu não vou falar nada. Eu só vou olhar.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-olimpo-carlos-heroi', Virna: 'carta-olimpo-virna-heroi' },
    mal: { Carlos: 'carta-olimpo-carlos-imperador', Virna: 'carta-olimpo-virna-medusa' },
  },
  chefes: {
    bem: { Carlos: 'loucaCarlosEscala', Virna: 'loucaVirnaPano' },
    mal: { Carlos: 'loucaCarlosJavou', Virna: 'loucaVirnaMedusa' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'olimpo', mundoRobos: 'olimpo' },
  inicio: 'banquete',
  capitulos: {
    // ---------- capítulo 1 ----------
    banquete: {
      n: 1, cenario: 'oliSalao', reserva: 'historia-trono', titulo: 'O Salão do Banquete', arte: 'lugar-olimpo-salao', campo: null,
      abertura: [
        'O salão tem doze tronos, colunas de mármore e uma janela para as nuvens. Tem também uma pilha de pratos que começa na mesa, atravessa o teto e continua lá fora. É o que sobrou do primeiro almoço do mundo. Ninguém recolheu.',
        'No alto da pilha alguma coisa brilha. {heroi} sobe com cuidado, prato por prato, e descobre uma esponja dourada, seca, nunca usada. {vilao} puxa o prato de baixo para ver melhor. Era o prato que segurava os outros.',
      ],
      falas: { bem: 'Achei! Agora a gente divide.', mal: 'Achou? Então lava.' },
      duelo: { evento: { fx: 'pratosujo', nome: 'Sujou, É Seu', ico: '🍽️', cada: 3, n: 100, texto: 'Quem trouxe gente para a mesa sujou prato: cada um perde 100 de Paciência por Personagem no próprio campo.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Mesa cheia: chama gente e divide a conta.', poe: ['oliRosely', 'oliSalao'], tira: [] },
          mal: { estilo: 'Só passou para comer: poucos e fortes.', poe: ['oliConta', 'oliVenancio'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'A esponja está na mesa, entre os dois. Ninguém quer ser o primeiro a encostar nela.' },
      bem: { vai: 'labirinto', ganha: { bem: ['loucaEsponja'] }, texto: '{Heroi} pega a esponja, mas uma esponja sozinha não lava nada: falta o pote de sabão. Ele está guardado nos armários da cozinha do Olimpo. São novecentos armários, todos iguais. {vilao} jura que sabe qual é.' },
      mal: { vai: 'lete', ganha: { mal: ['loucaTuaVez'] }, texto: '{Vilao} fica com a esponja e, para não ter que usar, resolve esquecer onde guardou. Existe um rio ali perto que serve exatamente para isso. {heroi} corre atrás, levando um copo. Um copo sujo, claro.' },
    },
    // ---------- capítulo 2 ----------
    labirinto: {
      n: 2, cenario: 'olimpo-labirinto', reserva: 'historia-masmorra', titulo: 'O Labirinto dos Armários', arte: 'carta-olimpo-carlos-labirinto', campo: null,
      abertura: [
        'São corredores e mais corredores de armários, até onde a vista alcança. Em um tem só pote. Em outro, só tampa. Um barulho de casco ecoa lá no fundo: é o Minotauro, que entrou para buscar um pote com tampa e nunca mais saiu.',
        '{heroi} amarra um fio de lã na porta, para achar o caminho de volta. {vilao} vai atrás enrolando o fio, porque lã boa não se deixa no chão. Os dois se encontram no meio, com um novelo enorme e nenhuma ideia de onde estão.',
      ],
      falas: { bem: 'Era só seguir o fio!', mal: 'Que fio? Este novelo é meu.' },
      duelo: { evento: { fx: 'tampatrocada', nome: 'A Tampa É de Outro Pote', ico: '🫙', cada: 3, texto: 'Abriram o armário errado: 1 carta sorteada da mão de cada um troca de lado.' }, objetivos: ['truques', 'direto'],
        tema: { bem: { estilo: 'Com o fio na mão: procura, acha e volta.', poe: ['oliCarlosLabirinto', 'loucaVolta'], tira: ['oliPedroMundo'] },
          mal: { estilo: 'Dono do novelo: prende e muda de corredor.', poe: ['oliPedra', 'oliBarco'], tira: ['oliZene'] } },
        reforco: { bem: ['oliPedro'], mal: [] }, regra: 'O Pedro já estava lá dentro, procurando um copo: ele ajuda o bem neste duelo.' },
      bem: { vai: 'oraculo', ganha: { bem: ['oliCarlosLabirinto'] }, texto: 'O Minotauro aparece, muito educado, e pergunta se alguém viu a tampa azul. {Heroi} acha. Em troca, ele entrega o pote de sabão e um conselho: para saber de quem é a vez, existe um oráculo que nunca errou. Fica depois da fumaça.' },
      mal: { vai: 'corrida', ganha: { mal: ['loucaLasca'] }, texto: '{Vilao} sai do labirinto levando o sabão, o novelo e uma porta de armário que veio junto. Lá fora tem poeira, gritaria e um estádio lotado. É dia de corrida de bigas, e o prêmio é um ano sem lavar louça.' },
    },
    lete: {
      n: 2, cenario: 'oliRio', reserva: 'oeste-acude', titulo: 'O Rio do Esquecimento', arte: 'carta-olimpo-rio-errado', campo: null,
      abertura: [
        'O rio é largo, calmo e cor de chá. Quem bebe esquece. Na margem tem uma multidão sentada, muito tranquila, com cara de quem deixou alguma coisa no fogo. Um barqueiro cobra a travessia pela terceira vez da mesma pessoa.',
        '{vilao} enche o cantil, para a hora em que perguntarem da louça. {heroi} tropeça, engole um gole e para. Olha para a esponja, olha para {vilao} e pergunta, com sinceridade, de quem é a vez. {vilao} nunca foi tão feliz.',
      ],
      falas: { bem: 'Eu vim aqui fazer alguma coisa...', mal: 'Veio lavar a louça. Eu lembro bem.' },
      duelo: { evento: { fx: 'esqueci', nome: 'O Que Eu Ia Fazer Mesmo?', ico: '🌊', cada: 3, texto: 'Todo mundo bebeu um gole: cada um compra 1 carta, e ninguém ataca neste turno.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'De memória fraca e pé firme: cura e insiste.', poe: ['oliRio', 'oliUva', 'oliGataMae'], tira: ['oliLhama'] },
          mal: { estilo: 'Água para os outros: apaga efeito e espera.', poe: ['loucaEsqueceu', 'oliRio'], tira: ['oliVenancio'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['loucaEsqueceu', 'loucaTuaVez'] }, regra: 'O mal encheu o cantil antes: começa com Bebeu do Rio Errado e "Hoje É a Sua Vez" na mão, além das 5 cartas.' },
      bem: { vai: 'corrida', ganha: { bem: ['loucaEsqueceu'] }, texto: '{Heroi} não lembra de nada, mas acorda com a esponja na mão e um recado escrito no próprio braço: "não é a sua vez". Era só o começo da frase. O resto está debaixo da manga. Lá na frente ouve-se um estádio inteiro gritando.' },
      mal: { vai: 'cavalo', ganha: { mal: ['oliRio'] }, texto: '{Vilao} atravessa o rio com a esponja, sem pagar, porque o barqueiro esqueceu de cobrar. Do outro lado tem uma praia e, na praia, um cavalo de madeira do tamanho de um prédio, com um laço de presente. No cartão está escrito: "para quem lava".' },
    },
    // ---------- capítulo 3 ----------
    oraculo: {
      n: 3, cenario: 'olimpo-oraculo', reserva: 'historia-torre', titulo: 'O Oráculo da Vez', arte: 'carta-olimpo-tia-bibia', campo: null,
      abertura: [
        'O templo fica dentro de uma nuvem de fumaça com cheiro de bolo. No meio, sentada numa cadeira de três pés, está a Tia Bibia, de olhos fechados. Ela sabe o passado, o presente, o futuro e com quem você estava ontem.',
        '{heroi} faz a pergunta que atravessa os séculos: "De quem é a vez de lavar a louça?". O templo treme. A fumaça para. A Tia Bibia abre um olho só e responde: "De quem perguntou". {vilao} aplaude de pé.',
      ],
      falas: { bem: 'Posso perguntar de outro jeito?', mal: 'O oráculo falou, está falado!' },
      duelo: { evento: { fx: 'oraculofalou', nome: 'O Oráculo Falou', ico: '🔮', cada: 3, n: 3, texto: 'Cada um vê as 3 cartas do topo do próprio baralho, fica com 1 e põe as outras no fundo.' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Pergunta certa: estuda, compra e responde.', poe: ['oliGoodEnd', 'oliPaulo'], tira: ['oliMilena'] },
          mal: { estilo: 'Profecia encomendada: anula e cobra.', poe: ['oliVoto', 'oliBibia', 'loucaRaio'], tira: ['oliGataMae'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['oliConta', 'oliPrato'] }, regra: 'O mal fez a pergunta antes, por carta: começa com Quem Comeu Mais Lava Mais e Lançamento de Prato na mão, além das 5 cartas.' },
      bem: { vai: 'pia', ganha: { bem: ['oliBibia'] }, texto: '{Heroi} pergunta de outro jeito: "E se fosse um pouco de cada um?". A Tia Bibia fica quieta por um minuto inteiro, coisa que nunca tinha acontecido. Depois aponta para baixo. Lá no pé do monte fica a pia, a primeira, a dos titãs. Só cabe lavando junto.' },
      mal: { vai: 'julgamento', ganha: { mal: ['oliVoto'] }, texto: '{Vilao} pede a profecia por escrito, com assinatura e data. Agora falta só um juiz para carimbar. Por sorte, no alto do Olimpo tem um tribunal aberto para assuntos domésticos. A fila está enorme. É tudo caso de louça.' },
    },
    corrida: {
      n: 3, cenario: 'olimpo-corrida', reserva: 'oeste-rodeio', titulo: 'A Corrida das Bigas', arte: 'carta-sincro-olimpo-biga', campo: null,
      abertura: [
        'O estádio está lotado. São sete voltas, doze bigas e nenhuma regra. O prêmio é uma coroa de louros e um ano inteiro sem lavar louça. Nunca houve tanta gente inscrita. Na largada, a Milena já está xingando o vento.',
        '{heroi} divide a biga com uma lhama que não quer correr. {vilao} divide a sua com {C:um sofá, para ir sentado|V:as cobras do cabelo, que olham o retrovisor}. O juiz levanta o pano de prato. Ele ainda nem baixou, e metade já saiu.',
      ],
      falas: { bem: 'Vai, lhama! É pela louça!', mal: 'Um ano de folga! Sai da frente!' },
      duelo: { evento: { fx: 'curvafechada', nome: 'A Curva do Estádio', ico: '🏇', cada: 3, texto: 'Quem correu ganhou embalo, e quem freou se segurou: até o fim do turno, os Personagens em ataque ganham 400 de ATQ, e os que estão em defesa, para cima, ganham 400 de DEF.' }, objetivos: ['rapido', 'direto'],
        tema: { bem: { estilo: 'Por fora na curva: rápido e direto.', poe: ['oliMilena', 'oliSandalia'], tira: ['oliCarlotinho'] },
          mal: { estilo: 'Roda na roda: empurra e atravessa.', poe: ['oliHino', 'oliAsas'], tira: ['loucaLasca'] } },
        reforco: { bem: ['oliMilena'], mal: [] }, paciencia: { mal: 800 }, maoInicial: { mal: ['oliPrato'] }, regra: 'A Milena está na pista e ajuda o bem. O mal largou antes do sinal: começa com 800 de Paciência a mais e com Lançamento de Prato na mão, além das 5 cartas.' },
      bem: { vai: 'julgamento', ganha: { bem: ['oliSandalia'] }, texto: 'A lhama resolve correr na última volta, só porque ninguém mais estava pedindo. {Heroi} cruza em primeiro e devolve o prêmio: um ano sem lavar, para quem? Alguém ia lavar no lugar. O estádio fica em silêncio. Chamam o caso para julgamento.' },
      mal: { vai: 'hidra', ganha: { mal: ['oliHino'] }, texto: '{Vilao} ganha a coroa de louros e um ano de folga. No mesmo instante, um cano estoura debaixo da arquibancada. Era a louça de um ano, esperando a vez. A água sobe, a torneira gira sozinha, e lá do fundo alguma coisa pinga de um jeito que parece raiva.' },
    },
    cavalo: {
      n: 3, cenario: 'olimpo-cavalo', reserva: 'marPorto', titulo: 'O Cavalo de Madeira', arte: 'carta-olimpo-presente-grego', campo: null,
      abertura: [
        'O cavalo está parado na praia, de laço vermelho e sorriso pintado. De dentro dele vem um barulho de louça batendo. {heroi} encosta o ouvido na barriga e escuta alguém cochichar: "Para de empurrar, que tem copo aqui".',
        '{vilao} não aceita presente sem saber o que é, mas também não devolve presente. Abre a portinha. Descem trinta soldados de avental, muito constrangidos, e cada um pergunta onde fica a cozinha. Vieram invadir. Ninguém tinha contado da pilha.',
      ],
      falas: { bem: 'Trinta pessoas! Dá um rodízio lindo!', mal: 'Trinta pessoas! E eu sentad{C:o|V:a}!' },
      duelo: { evento: { fx: 'cavaloabriu', nome: 'Abriram a Portinha', ico: '🐴', cada: 3, texto: 'Desceu mais gente do cavalo: entra 1 ficha Soldadinho de Avental (1 estrela, ATQ 500, DEF 700), em defesa, no campo de cada um que tiver espaço.' }, objetivos: ['sincro', 'golpeao'],
        tema: { bem: { estilo: 'Mutirão: ficha, reforço e ataque em grupo.', poe: ['oliHino', 'loucaCavalo', 'oliHeitor'], tira: ['oliCarlotinho'] },
          mal: { estilo: 'Chefe de turma: sacrifica e sobe.', poe: ['oliZene', 'oliHeitor'], tira: ['oliVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 600 }, maoInicial: { mal: ['oliPrato'] }, regra: 'O mal ficou com a sombra do cavalo: começa com 600 de Paciência a mais e com Lançamento de Prato na mão, além das 5 cartas.' },
      bem: { vai: 'pia', ganha: { bem: ['loucaCavalo'] }, texto: '{Heroi} explica o rodízio, e os trinta soldados acham ótimo: em casa é sempre a vez deles. Empurram o cavalo monte abaixo, cantando, até uma pia de pedra tão grande que tem maré. Tem marca de dedo de titã na borda.' },
      mal: { vai: 'hidra', ganha: { mal: ['loucaSombra'] }, texto: '{Vilao} manda os trinta lavarem tudo e deita na barriga do cavalo, que é forrada. Trinta torneiras abertas ao mesmo tempo é muita torneira. O encanamento do Olimpo geme, incha e se levanta. Tem pescoço. Tem mais de um.' },
    },
    // ---------- capítulo 4 ----------
    pia: {
      n: 4, cenario: 'olimpo-pia', reserva: 'pedra-vulcao', final: true, titulo: 'A Pia dos Titãs', arte: 'carta-sincro-olimpo-mutirao', campo: null,
      abertura: [
        'A pia dos titãs é do tamanho de um lago. O ralo faz redemoinho, a espuma tem altura de casa, e um garfo boiando passa por navio. Do lado, em pé, está toda a louça do mundo, do primeiro almoço até o de hoje.',
        '{heroi} pendura uma escala na parede, com o nome de todo mundo, e põe o próprio em primeiro. {vilao} chega por cima, montad{C:o|V:a} numa bandeja, e quer a esponja de volta. Com a escala na parede, ninguém mais vai acreditar em "já vou".',
      ],
      falas: { bem: 'Eu começo. Quem vem depois?', mal: 'Depois! Essa é a palavra certa!' },
      duelo: { evento: { fx: 'espumou', nome: 'A Espuma Subiu', ico: '🫧', cada: 3, n: 200, texto: 'Quem trouxe ajuda se divertiu: cada um recupera 200 de Paciência por Personagem para cima no próprio campo (no mínimo 200).' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'Um lava e outro enxuga: cura e protege.', poe: ['oliRosely', 'oliLucymar'], tira: ['oliLhama'] },
          mal: { estilo: 'Desculpa pronta: devolve, empurra e adia.', poe: ['oliBarco', 'loucaVisita', 'oliPedra'], tira: ['oliVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1200 }, maoInicial: { mal: ['oliConta', 'loucaTuaVez'] }, regra: 'O mal veio descansado, porque nunca lavou nada: começa com 1200 de Paciência a mais e com Quem Comeu Mais Lava Mais e "Hoje É a Sua Vez" na mão, além das 5 cartas.' },
      bem: { fim: 'escalaNaPorta' },
      mal: { fim: 'deMolho' },
    },
    julgamento: {
      n: 4, cenario: 'olimpo-tribunal', reserva: 'pedra-circulo', final: true, titulo: 'O Julgamento da Louça', arte: 'carta-olimpo-assembleia', campo: null,
      abertura: [
        'O tribunal do Olimpo tem uma balança de ouro mais alta que as colunas e um júri de estátuas, todas de braço cruzado. Em cima da mesa está a prova do crime: uma panela. Queimada no fundo. O júri suspira junto.',
        '{heroi} apresenta uma lista de quem lavou o quê, com desenhos. {vilao} apresenta {C:quarenta páginas provando que estava ocupado|V:um olhar, e três jurados viram pedra (já eram)}. A balança treme, sem saber para que lado ir.',
      ],
      falas: { bem: 'Eu trouxe a lista. Com datas.', mal: 'Protesto! Eu ia lavar!' },
      duelo: { evento: { fx: 'balanca', nome: 'A Balança Pesou as Mãos', ico: '⚖️', cada: 3, texto: 'Quem tem mais cartas na mão descarta 1, sorteada. Quem tem menos compra 1. Com a mesma quantia, cada um compra 1.' }, objetivos: ['habilidade', 'direto'],
        tema: { bem: { estilo: 'Prova na mesa: responde na hora certa.', poe: ['oliVoto', 'oliPaulo'], tira: ['oliCarlotinho'] },
          mal: { estilo: 'Advogado caro: cobra, anula e enrola.', poe: ['oliConta', 'oliVoto', 'loucaRaio'], tira: ['oliVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['oliConta', 'oliPrato'] }, regra: 'O mal chegou com a profecia carimbada: começa com 1000 de Paciência a mais e com Quem Comeu Mais Lava Mais e Lançamento de Prato na mão, além das 5 cartas.' },
      bem: { fim: 'umPratoCada' },
      mal: { fim: 'culpaDoCachorro' },
    },
    hidra: {
      n: 4, cenario: 'olimpo-hidra', reserva: 'neve-lago', final: true, titulo: 'A Hidra da Torneira', arte: 'carta-olimpo-perto-do-sol', campo: null,
      abertura: [
        'A Hidra é feita de cano. Tem sete pescoços de cobre, sete torneiras e um mau humor antigo: faz séculos que alguém fecha mal o registro. Cada vez que apertam uma cabeça, nascem duas, e as duas pingam fora do ritmo.',
        '{heroi} percebe que ela não quer brigar. Ela quer que fechem direito. {vilao} percebe outra coisa: com sete torneiras obedecendo, ninguém ali precisa pôr a mão na água. Falta só convencer o bicho. E o bicho já ouviu "amanhã eu conserto".',
      ],
      falas: { bem: 'Calma. Eu trouxe a borrachinha.', mal: 'Sete torneiras! E nenhuma é minha vez!' },
      duelo: { evento: { fx: 'goteira', nome: 'Cortou Uma, Nasceram Duas', ico: '💧', cada: 3, texto: 'Cada um que já caiu virou goteira: cada um perde 100 de Paciência por Personagem no próprio Cemitério (até 600).' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'Mão no registro: aguenta e fecha de vez.', poe: ['oliPedroMundo', 'loucaVolta'], tira: ['oliLhama'] },
          mal: { estilo: 'Muitas cabeças: copia, multiplica e pinga.', poe: ['loucaSombra', 'oliRede'], tira: ['oliVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 800 }, maoInicial: { mal: ['oliPrato', 'oliPedra'] }, regra: 'O mal já fez amizade com duas cabeças: começa com 800 de Paciência a mais e com Lançamento de Prato e Olhou para Trás na mão, além das 5 cartas.' },
      bem: { fim: 'silencioNaPia' },
      mal: { fim: 'enxurrada' },
    },
  },
  finais: {
    escalaNaPorta: { titulo: 'A Escala na Porta', arte: 'carta-olimpo-carlos-heroi', texto: '{Heroi} lava o primeiro prato. {vilao} resmunga, pega o pano e enxuga, só para ninguém fazer errado. Depois vem um soldado, uma estátua, um titã meio sem graça. Quando o sol se põe, a pilha acabou, e o Olimpo ficou bem mais baixo. A escala foi para a porta da geladeira, que ainda não existia. Inventaram a geladeira para isso.' },
    deMolho: { titulo: 'De Molho para Sempre', arte: 'carta-olimpo-carlos-molho', texto: '{Vilao} joga tudo na pia, abre a água e decreta: está de molho. O assunto se encerra por mil anos. Aí chega a hora do almoço, e não sobrou um prato limpo no mundo. {Vilao} come macarrão numa tampa, com uma concha. {heroi} aparece com dois pratos lavados, escondidos desde o começo. "Um é seu. Depois você lava."' },
    umPratoCada: { titulo: 'Cada um Lava o Seu', arte: 'carta-olimpo-virna-heroi', texto: 'A balança para bem no meio, e a sentença cabe numa linha: cada um lava o seu. O júri de estátuas descruza os braços pela primeira vez, e um deles até aplaude. {vilao} lava um prato, com muito drama, e pede que anotem. {Heroi} anota. A panela queimada continua lá. Essa é dos dois.' },
    culpaDoCachorro: { titulo: 'A Culpa É do Cachorro', arte: 'carta-olimpo-lucymar', texto: '{Vilao} ganha o processo. A culpa, segundo os autos, é do cachorro de três cabeças, que não foi ouvido. O cachorro passa a lavar a louça. São três cabeças, mas nenhuma mão: ele lambe. Ficou brilhando. {vilao} elogia, até sentar para comer. {heroi} guardou um garfo limpo, e só empresta em troca de um pedido de desculpas ao cachorro.' },
    silencioNaPia: { titulo: 'O Fim do Pinga-Pinga', arte: 'carta-olimpo-virna-estrelas', texto: '{Heroi} aperta o registro até o fim, um quarto de volta a mais do que todo mundo apertava. A Hidra solta um suspiro, e as sete cabeças param de pingar. Que silêncio. Ela encosta um pescoço no ombro de cada um e dorme. No dia seguinte, enche a pia com carinho, na temperatura certa. {vilao} lava duas panelas só para agradar.' },
    enxurrada: { titulo: 'Louça Lavada, Casa Também', arte: 'carta-olimpo-rio-errado', texto: 'A Hidra obedece {vilao} e abre as sete torneiras de uma vez. A louça fica limpa em quatro segundos. O salão também, e os tronos, e a biblioteca, e a roupa de cama. Tudo desce o monte numa enxurrada só. {vilao} fica no alto, com a esponja, sem nada em volta. {heroi} volta nadando com dois rodos. "A louça está lavada. O chão é a sua vez."' },
  },
};
{
  const C = window.CAMPANHAS.olimpo;
  C.montar = window.montarBaralho;
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) { for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva; if (!tem(C.capa)) C.capa = 'historia-trono'; }
  window.CAMPOS_RESERVA = { ...window.CAMPOS_RESERVA, oliSalao: 'historia-trono', oliRio: 'oeste-acude' }; // as passagens, enquanto os cenários não estão pintados
}
