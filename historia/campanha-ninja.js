/* Duelo em Família · Modo História, campanha 5: "O Bule Sem Fundo" (a Vila Oculta do Cafezinho) · v181
   Na vila existe um bule que nunca esvazia. O lado do bem quer servir todo mundo. O lado do mal quer o bule só para si: o Carlos para nunca
   mais dormir e terminar de ler; a Virna porque ninguém devolve as xícaras dela.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria, de propósito: o que muda de um lugar para o outro é só o acontecimento do capítulo.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.ninja = {
  id: 'ninja', comeca: 1100, mundo: 'ninja', chave: 'duelo-historia-ninja', capa: 'ninVila',
  titulo: 'O Bule Sem Fundo',
  subtitulo: 'A Vila Oculta do Cafezinho, atrás da terceira montanha',
  resumo: 'Atrás da terceira montanha tem uma vila que não está em mapa nenhum, só na placa da estrada. Lá mora um bule que nunca esvazia. Uma pessoa quer servir a vila inteira. A outra quer o bule debaixo do braço, e já saiu pela janela.',
  lema: { bem: 'Protege o bule para que nunca falte café para ninguém.', mal: 'Quer o bule inteiro, e não vai devolver a xícara.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Mestre do Coador', Virna: 'Virna, a Guardiã do Bule' },
    mal: { Carlos: 'Carlos, o Ninja que Não Dorme', Virna: 'Virna, a Senhora das Xícaras' },
  },
  baralhos: {
    bem: {
      Carlos: [['ninCarlos', 2], ['vilaCarlosSelos', 1]],
      Virna: [['ninVirna', 2], ['vilaVirnaLanterna', 1]],
      comum: [['ninPedro', 1], ['ninMilena', 2], ['vilaPedroTronco', 2], ['vilaMilenaPipa', 2], ['ninLhama', 1], ['ninCarlotinho', 1], ['ninPedroPortoes', 1],
        ['vilaBule', 1], ['vilaChamada', 1], ['ninBarreira', 1], ['ninTreino', 1], ['ninFumaca', 1], ['vilaTapete', 1]],
      sorteio: {
        pessoas: [8, ['ninLucymar', 'ninPaulo', 'ninGoodEnd', 'ninGemeos', 'ninAmora', 'ninGataMae', 'ninBibia', 'vilaCarlosSelos', 'vilaVirnaLanterna', 'vilaPedroTronco', 'ninPedro']],
        truques: [8, ['ninPergaminho', 'ninLamen', 'ninTelhados', 'ninKunai', 'ninTronco', 'ninVila', 'ninClones', 'vilaDobrado', 'vilaVento', 'vilaPassagem', 'vilaBule', 'ninSombra']],
        indiretas: [6, ['ninDevolvida', 'ninDesfeito', 'ninFolego', 'ninArmadilha', 'vilaConvidado', 'vilaSonoAcumulado', 'vilaMesmaTecnica', 'ninFumaca']],
      },
    },
    mal: {
      Carlos: [['vilaCarlosNoites', 3], ['ninHeitor', 1]],
      Virna: [['vilaVirnaInventario', 3], ['ninRosely', 1]],
      comum: [['vilaHeitorTelhado', 2], ['vilaCarlotinhoEspiao', 1], ['ninVenancio', 1], ['ninCaique', 1], ['ninGataMae', 1], ['ninZene', 1],
        ['vilaSilencio', 1], ['vilaXicaraTrocada', 1], ['ninSombra', 1], ['ninIlusao', 1], ['vilaCafeRequentado', 1], ['vilaSonoAcumulado', 1]],
      sorteio: {
        pessoas: [7, ['ninBibia', 'ninPaulo', 'ninGoodEnd', 'ninCarlotinho', 'ninVenancio', 'ninCaique', 'ninAmora', 'vilaHeitorTelhado', 'vilaCarlotinhoEspiao']],
        truques: [7, ['ninClones', 'ninPergaminho', 'ninTelhados', 'ninTronco', 'vilaDobrado', 'vilaVento', 'vilaPassagem', 'vilaXicaraTrocada', 'ninIlusao', 'ninLamen']],
        indiretas: [6, ['ninCopiei', 'ninDesfeito', 'ninArmadilha', 'ninDevolvida', 'ninFolego', 'vilaMesmaTecnica', 'vilaTapete', 'vilaConvidado', 'vilaCafeRequentado']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'borra', nome: 'Lendo a Borra do Café', ico: '☕', fx: 'espiarTopo', n: 4, mais: { fx: 'curar', n: 400 }, texto: 'Veja as 4 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo. Recupere 400 de Paciência.', fala: 'A borra diz que você vai perder. E que falta açúcar.' },
      Virna: { id: 'serve', nome: 'Tem para Todo Mundo', ico: '🫖', fx: 'buffTodos', n: 500, mais: { fx: 'curar', n: 500 }, texto: 'Os seus Personagens ganham 500 de ATQ até o fim do turno. Recupere 500 de Paciência.', fala: 'Bebam enquanto está quente. Depois a gente resolve isso.' },
    },
    mal: {
      Carlos: { id: 'vigilia', nome: 'Só Mais um Capítulo', ico: '📜', fx: 'comprar', n: 2, mais: { fx: 'danoTodos', n: 300 }, texto: 'Compre 2 cartas. O adversário perde 300 de Paciência.', fala: 'Dormir? Faltam só mil e novecentos pergaminhos.' },
      Virna: { id: 'devolve', nome: 'Devolve!', ico: '🍵', fx: 'emprestar', alvo: 'parenteAdv', texto: 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você.', fala: 'Enquanto a xícara não volta, fico com esse aqui.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-ninja-carlos-mestre', Virna: 'carta-ninja-virna-bule' },
    mal: { Carlos: 'carta-ninja-carlos-insone', Virna: 'carta-ninja-virna-xicaras' },
  },
  chefes: {
    bem: { Carlos: 'vilaCarlosMestre', Virna: 'vilaVirnaBule' },
    mal: { Carlos: 'vilaCarlosInsone', Virna: 'vilaVirnaXicaras' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'ninja', mundoRobos: 'ninja' },
  inicio: 'casa',
  capitulos: {
    // ---------- capítulo 1 ----------
    casa: {
      n: 1, cenario: 'ninja-casa', reserva: 'ninVila', titulo: 'A Casa do Café Coado', arte: 'carta-ninja-bule', campo: null,
      abertura: [
        'Atrás da terceira montanha fica a Vila Oculta do Cafezinho. Ela é tão secreta que só tem uma placa na estrada, e tão pequena que todo mundo toma café na mesma casa, do mesmo bule. O bule nunca esvaziou.',
        'Três da manhã. {Vilao} desliza a porta de papel sem fazer barulho nenhum, atravessa a sala na ponta do pé e pisa na única tábua que range. A vila inteira acende a luz.',
        '"{C:Só vim completar a garrafa térmica|V:Só vim buscar a minha xícara}", explica {vilao}, com o bule debaixo do braço. {heroi} aparece de pantufa e coador na mão. O bule solta uma fumacinha. Ele sente quando vai ter confusão.',
      ],
      falas: { bem: 'Larga o bule. Todo mundo toma café aqui.', mal: '{C:Eu tomo por todo mundo.|V:Com que xícara?}' },
      duelo: { evento: { fx: 'chaleira', nome: 'A Chaleira Apitou', ico: '♨️', cada: 3, texto: 'Água no ponto, e ninguém recusa uma xícara. Cada um compra 1 carta.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Casa aberta: protege a sala e serve quem chega.', poe: ['ninGataMae', 'vilaVirnaLanterna'], tira: [] },
          mal: { estilo: 'Pé leve: espia, leva e some.', poe: ['vilaCarlotinhoEspiao', 'ninTelhados'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'Os dois já tomaram café, e a conversa acabou.' },
      bem: { vai: 'bambuzal', ganha: { bem: ['vilaBule'] }, texto: '{Heroi} acerta o coador na testa de {vilao}, e o bule rola pela varanda, desce o morro e some no bambuzal. Não derramou nada. Dá para seguir pelo cheiro.' },
      mal: { vai: 'ponteCorda', ganha: { mal: ['vilaXicaraTrocada'] }, texto: '{Vilao} sai pela janela com o bule e deixa um bilhete: "volto já". Ninguém volta já com um bule desses. A única saída da vila é a ponte de corda, e {heroi} conhece um atalho.' },
    },
    // ---------- capítulo 2 ----------
    bambuzal: {
      n: 2, cenario: 'ninja-bambuzal', reserva: 'ninTreino', titulo: 'Neblina no Bambuzal', arte: 'carta-ninja-fumaca', campo: null,
      abertura: [
        'No bambuzal todo barulho é suspeito: o vento, o sapo e a barriga de quem saiu sem jantar. A neblina chega na cintura e cheira a café fresco.',
        '{vilao} achou o bule primeiro e está atrás de um bambu. O bambu tem quatro dedos de largura. {heroi} finge que não viu, por educação, e chega mais perto.',
      ],
      falas: { bem: 'Eu estou vendo o seu cotovelo.', mal: 'Isso não é um cotovelo. É um bambu.' },
      duelo: { evento: { fx: 'neblina', nome: 'A Neblina Fechou', ico: '🌫️', cada: 3, texto: 'Ninguém enxerga nada. Neste turno ninguém responde: nem Indireta, nem Truque Rápido, nem efeito rápido.' }, objetivos: ['direto', 'golpeao'],
        tema: { bem: { estilo: 'Pelo alto: passa por cima e bate direto.', poe: ['vilaMilenaPipa', 'ninTelhados'], tira: ['ninPedroPortoes'] },
          mal: { estilo: 'Tocaia: espera, engana e troca de lugar.', poe: ['ninVenancio', 'vilaTapete'], tira: ['ninZene'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { mal: ['ninCaique'] }, paciencia: { bem: 1000 }, regra: 'O Caíque já estava lá, sozinho, olhando a lua: começa no campo do mal. O bem trouxe lanterna: começa com 1000 de Paciência a mais.' },
      bem: { vai: 'exame', ganha: { bem: ['vilaMilenaPipa'] }, texto: 'A neblina abre de repente, e {vilao} está abraçado com o bambu errado. {heroi} pega o bule e volta pela trilha. No caminho tem uma fila, uma mesa e um aviso: hoje é dia de exame, e ninguém passa sem fazer.' },
      mal: { vai: 'mercado', ganha: { mal: ['ninVenancio'] }, texto: '{Vilao} sai do outro lado do bambuzal com o bule na cabeça, {C:disfarçado de vendedor|V:disfarçada de vendedora}. Funciona tão bem que aparece freguês. Quando vê, já está no meio do mercado.' },
    },
    ponteCorda: {
      n: 2, cenario: 'ninja-ponte', reserva: 'historia-ponte', titulo: 'A Ponte de Corda', arte: 'carta-ninja-tronco', campo: null,
      abertura: [
        'A ponte tem cento e vinte tábuas, e faltam onze. Quem é da vila sabe quais. Quem não é descobre uma por uma.',
        '{Vilao} já está no meio, com o bule amarrado nas costas. {heroi} pisa na outra ponta, e a ponte inteira faz uma onda. Os dois param. Os dois olham para baixo. Os dois se arrependem.',
      ],
      falas: { bem: 'Volta devagar, e ninguém se mexe!', mal: 'Então para de balançar!' },
      duelo: { evento: { fx: 'balanco', nome: 'A Ponte Virou', ico: '🌉', cada: 3, texto: 'Quem estava em ataque vai para a defesa, e quem estava em defesa vai para o ataque.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'Pé firme: aguenta a onda e devolve.', poe: ['ninLucymar', 'ninCarlotinho', 'ninTronco'], tira: ['ninLhama'] },
          mal: { estilo: 'Corda bamba: enfraquece e empurra.', poe: ['ninIlusao', 'vilaHeitorTelhado'], tira: ['vilaCarlotinhoEspiao'] } },
        reforco: { bem: ['ninTronco'], mal: [] }, paciencia: { bem: 500 }, regra: 'O bem veio pelo atalho e descansou: começa com 500 de Paciência a mais.' },
      bem: { vai: 'mercado', ganha: { bem: ['ninTronco'] }, texto: 'A corda arrebenta, a ponte vira escada, e o bule desce quicando até o vale. Lá embaixo é dia de mercado. Alguém já pôs o bule numa banca e pendurou um preço.' },
      mal: { vai: 'fonte', ganha: { mal: ['vilaHeitorTelhado'] }, texto: '{Vilao} chega do outro lado e puxa a ponte para si, enrolando como um tapete. {heroi} vai ter que dar a volta na montanha. Dá tempo de um banho quente, pensa {vilao}. Sempre dá.' },
    },
    // ---------- capítulo 3 ----------
    exame: {
      n: 3, cenario: 'ninTreino', titulo: 'O Exame da Vila', arte: 'lugar-ninja-treino', campo: null,
      abertura: [
        'O exame tem três partes: a escrita, a prática e a fila da cantina. O Paulo Solares é o fiscal e ainda não chegou, então a prova começou sem ele. As respostas estão no quadro. Ninguém olhou para o quadro.',
        '{vilao} também está inscrit{C:o|V:a}, com um bigode falso e o nome de "Aluno Novo". Tem o bule de {heroi} na mira. Quem passar no exame pode levar uma coisa da mesa do diretor.',
      ],
      falas: { bem: 'Esse bigode está de cabeça para baixo.', mal: 'É a moda na minha outra vila.' },
      duelo: { evento: { fx: 'prova', nome: 'Prova Surpresa', ico: '📝', cada: 3, texto: 'Dá para colar do próprio baralho. Cada um vê as 3 cartas do topo do seu baralho, fica com 1 e põe as outras no fundo.' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Turma da frente: estuda, compra e fortalece.', poe: ['ninPaulo', 'ninGoodEnd', 'ninPergaminho'], tira: [] },
          mal: { estilo: 'Turma do fundo: cola, copia e nega.', poe: ['ninCopiei', 'vilaMesmaTecnica', 'ninPergaminho'], tira: ['ninGataMae'] } },
        reforco: { bem: [], mal: [] }, paciencia: { bem: 700 }, regra: 'O bem chegou cedo e comeu na cantina: começa com 700 de Paciência a mais.' },
      bem: { vai: 'templo', ganha: { bem: ['ninGoodEnd'] }, texto: '{Heroi} passa com nota dez, e o bigode de {vilao} cai na folha de respostas. O Good End manda guardar o bule no templo, no alto da montanha. São mil degraus. O bule vai no colo.' },
      mal: { vai: 'cachoeira', ganha: { mal: ['vilaMesmaTecnica'] }, texto: '{Vilao} tira dez também: copiou tudo de {heroi}, inclusive o nome. Leva o bule da mesa do diretor e segue o rio, que hoje, por algum motivo, está marrom e cheira muito bem.' },
    },
    mercado: {
      n: 3, cenario: 'ninja-mercado', reserva: 'heroi-feira', titulo: 'O Mercado das Lanternas', arte: 'carta-ninja-tia-rosely', campo: null,
      abertura: [
        'De noite o mercado acende trezentas lanternas e vende de tudo: kunai sem ponta, lámen, mapa da vila oculta. A Tia Bibia sabe o preço de cada coisa e a vida de cada um.',
        '{vilao} e {heroi} chegam na mesma banca ao mesmo tempo, põem a mão no mesmo bule e dizem o mesmo preço. O vendedor sorri. Vai ser uma ótima noite para o vendedor.',
      ],
      falas: { bem: 'Esse bule não está à venda!', mal: 'Tudo está à venda. Embrulha.' },
      duelo: { evento: { fx: 'pechincha', nome: 'Troca Justa', ico: '🏮', cada: 3, texto: 'O vendedor mistura as sacolas. 1 carta sorteada da mão de cada um vai para a mão do outro.' }, objetivos: ['rapido', 'sincro'],
        tema: { bem: { estilo: 'Freguesia fiel: gente, comida e cura.', poe: ['ninRosely', 'ninGemeos', 'ninKunai', 'ninLamen'], tira: ['ninCarlotinho'] },
          mal: { estilo: 'Mão leve: pega emprestado e não devolve.', poe: ['ninZene', 'vilaXicaraTrocada', 'vilaConvidado'], tira: ['ninCaique'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { bem: ['ninRosely'], mal: ['ninBibia'] }, paciencia: { mal: 500 }, regra: 'A Tia Rosely é dona da barraca do lado: começa no campo do bem. A Tia Bibia já contou tudo para o mal: começa no dele. O mal jantou antes de vir: começa com 500 de Paciência a mais.' },
      bem: { vai: 'cachoeira', ganha: { bem: ['ninRosely'] }, texto: 'O vendedor descobre que o bule enche sozinho, tenta esvaziar para pesar e não consegue parar. O café desce a rua, junta com o rio e vira a cachoeira. O bule vai boiando na frente.' },
      mal: { vai: 'montanha', ganha: { mal: ['ninZene'] }, texto: '{Vilao} paga com uma moeda do Tio Zenê, que sai correndo atrás da moeda, e some na confusão com o bule. O esconderijo fica no alto da última montanha. Tem uma dona, e ela cospe.' },
    },
    fonte: {
      n: 3, cenario: 'ninja-fonte', reserva: 'praia', titulo: 'A Fonte Termal', arte: 'carta-ninja-carlotinho', campo: null,
      abertura: [
        'A fonte termal tem três regras: não correr, não gritar e não lutar. Tem uma placa para cada uma. As três placas já foram usadas como escudo.',
        '{vilao} está de roupão, com os pés na água e o bule boiando do lado, dentro de um baldinho. {heroi} chega depois de dar a volta na montanha, tira a poeira do ombro e lê as três placas, uma por uma.',
      ],
      falas: { bem: 'Levanta. Essa água não é de graça.', mal: 'Cinco minutinhos. Acabei de relaxar.' },
      duelo: { evento: { fx: 'banho', nome: 'Água no Ponto', ico: '♨️', cada: 3, texto: 'O vapor sobe e os ombros descem. Cada um recupera 200 de Paciência por Personagem para cima no próprio campo (no mínimo 200).' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'De banho tomado: cura, levanta e volta.', poe: ['vilaVirnaLanterna', 'ninGataMae', 'vilaPedroTronco'], tira: ['ninPedro'] },
          mal: { estilo: 'Água fria: estraga a cura dos outros.', poe: ['vilaCafeRequentado', 'ninFolego'], tira: ['ninHeitor'] } },
        reforco: { bem: [], mal: [] }, paciencia: { bem: 400 }, regra: 'O bem subiu a montanha e chegou aquecido: começa com 400 de Paciência a mais.' },
      bem: { vai: 'templo', ganha: { bem: ['ninGataMae'] }, texto: '{vilao} escorrega no sabonete, atravessa duas placas e para dentro do ofurô. {heroi} pega o baldinho com o bule e sobe direto para o templo, que é o lugar mais seguro da vila. E o mais longe do sabonete.' },
      mal: { vai: 'montanha', ganha: { mal: ['vilaCafeRequentado'] }, texto: '{Vilao} despeja um pouco do bule na fonte, e a água vira café com leite. A vila inteira entra de caneca. Ninguém repara em quem sai de roupão, montanha acima, com o bule no baldinho.' },
    },
    // ---------- capítulo 4 ----------
    templo: {
      n: 4, cenario: 'ninja-templo', reserva: 'historia-torre', final: true, titulo: 'O Templo dos Mil Degraus', arte: 'carta-ninja-good-end', campo: null,
      abertura: [
        'O templo tem mil degraus, um sino e nenhum corrimão. No último degrau, {heroi} põe o bule no altar, em cima de um paninho de crochê, e senta para respirar.',
        '{vilao} chega no degrau novecentos e noventa e nove e pede um minuto. {heroi} dá o minuto. São pessoas civilizadas. O sino balança sozinho.',
      ],
      falas: { bem: 'Pode descansar. Eu espero.', mal: 'Um minuto... e eu... venço.' },
      duelo: { evento: { fx: 'sinotemplo', nome: 'O Sino Tocou', ico: '🔔', cada: 3, texto: 'O som faz todo mundo sentar. O Personagem mais forte em ataque de cada lado vai para a defesa.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'No alto: todo mundo junto e sem pressa.', poe: ['ninGoodEnd', 'ninVila', 'vilaChamada'], tira: ['ninLhama'] },
          mal: { estilo: 'Última subida: chama os clones e cerca.', poe: ['ninCarlosClones', 'ninClones', 'vilaSilencio'], tira: ['ninCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 500 }, regra: 'O mal ganhou um minuto para respirar: começa com 500 de Paciência a mais.' },
      bem: { fim: 'rodaDeCafe' },
      mal: { fim: 'noiteSemFim' },
    },
    cachoeira: {
      n: 4, cenario: 'ninja-cachoeira', reserva: 'heroi-represa', final: true, titulo: 'A Cachoeira de Café', arte: 'carta-ninja-folego', campo: null,
      abertura: [
        'A cachoeira tem quarenta metros e desce quente, preta e sem açúcar. Os peixes estão acordadíssimos. No meio da queda, preso entre duas pedras, o bule continua servindo.',
        '{vilao} anda por cima da correnteza, uma técnica secreta que consiste em pisar nas pedras. {heroi} vem pela outra margem, na mesma técnica. As pedras acabam para os dois na mesma hora.',
      ],
      falas: { bem: 'Tira o bule daí, senão a vila alaga!', mal: 'Alaga de café. Qual é a parte ruim?' },
      duelo: { evento: { fx: 'correnteza', nome: 'A Correnteza Levou', ico: '🌊', cada: 3, texto: 'O que estava solto vai embora. Cada um perde 1 carta da própria fila de trás (primeiro as viradas).' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'Contra a corrente: ataca antes que a água leve.', poe: ['ninPedro', 'vilaDobrado', 'ninTelhados'], tira: ['ninCarlotinho'] },
          mal: { estilo: 'Rio abaixo: leva tudo e volta com mais.', poe: ['vilaVento', 'ninVenancio', 'vilaDobrado'], tira: ['ninGataMae'] } },
        reforco: { bem: [], mal: [] }, regra: 'A água está na mesma altura para os dois.' },
      bem: { fim: 'rioManso' },
      mal: { fim: 'vilaAcordada' },
    },
    montanha: {
      n: 4, cenario: 'ninja-montanha', reserva: 'machuPicchu', final: true, titulo: 'O Ninho da Lhama Gigante', arte: 'carta-ninja-milena-gigante', campo: null,
      abertura: [
        'No topo da última montanha mora a Lhama Gigante. Ela não é de ninguém, não obedece a ninguém e não gosta de barulho. {vilao} montou o esconderijo bem embaixo do queixo dela.',
        '{heroi} aparece na beira do ninho. {vilao} levanta o bule e ri. A Lhama Gigante abre um olho. Os dois param de rir, inclusive quem não estava rindo.',
      ],
      falas: { bem: 'Fala baixo e devolve o bule.', mal: 'Fala baixo você. Ela acordou de mau humor.' },
      duelo: { evento: { fx: 'cuspida', nome: 'A Lhama Cuspiu', ico: '🦙', cada: 3, texto: 'Ela não escolhe lado. Cada um perde 300 de Paciência.' }, objetivos: ['habilidade', 'golpeao'],
        tema: { bem: { estilo: 'Amigos dos bichos: chama a lhama e sobe nela.', poe: ['ninMilenaGigante', 'ninAmora', 'ninLhama'], tira: ['ninPedroPortoes'] },
          mal: { estilo: 'Dono do pico: cerca, cobra e cansa.', poe: ['vilaHeitorTelhado', 'vilaSonoAcumulado', 'ninArmadilha'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 700 }, regra: 'O mal chegou antes e tirou um cochilo no ninho: começa com 700 de Paciência a mais.' },
      bem: { fim: 'lhamaServe' },
      mal: { fim: 'donoDoPico' },
    },
  },
  finais: {
    rodaDeCafe: { titulo: 'A Roda do Café', arte: 'carta-sincro-ninja-vila-coador', texto: '{Heroi} desce os mil degraus com o bule no colo e serve a vila inteira, na ordem da fila. O último da fila é {vilao}, com {C:a garrafa térmica|V:a xícara} na mão e cara de quem não quer nada. {heroi} serve até a borda. O bule continua cheio. Era para isso que ele servia.' },
    noiteSemFim: { titulo: 'A Noite Que Não Acabou', arte: 'carta-ninja-carlos-insone', texto: '{Vilao} toma a primeira xícara no alto do templo, depois a segunda, depois perde a conta. {C:Lê os três mil pergaminhos em uma semana e descobre que o último é uma lista de compras.|V:Conta todas as xícaras da vila em uma semana e descobre que nunca faltou nenhuma: estavam no escorredor.} Quer contar para alguém. Está todo mundo dormindo.' },
    rioManso: { titulo: 'O Rio Voltou a Ser Rio', arte: 'carta-ninja-lamen', texto: '{Heroi} puxa o bule de entre as pedras, e a cachoeira clareia aos poucos, do preto ao marrom e do marrom à água. Os peixes finalmente dormem. {vilao} sai da correnteza com a roupa cheirando a café por um ano. Vira a pessoa mais querida da vila, de manhã cedo.' },
    vilaAcordada: { titulo: 'A Vila Que Não Fecha os Olhos', arte: 'carta-ninja-dobrado', texto: '{Vilao} deixa o bule onde está e cobra pedágio na margem. A vila inteira bebe do rio e ninguém mais dorme: limpam os telhados às duas, treinam às três, fazem reunião às quatro. {heroi} boceja no meio da ponte e pede, por favor, um chá de camomila.' },
    lhamaServe: { titulo: 'Quem Serve É Ela', arte: 'carta-ninja-lhama', texto: 'A Lhama Gigante cheira o bule, cheira {heroi} e encosta a testa. Daquele dia em diante ela desce a montanha todo domingo, com o bule pendurado no pescoço, e serve a vila sem derramar. {vilao} tenta passar na frente da fila. Ela cospe. Tem fila por um motivo.' },
    donoDoPico: { titulo: 'O Café Mais Alto do Mundo', arte: 'lugar-ninja-vila', texto: '{Vilao} abre um café no pico: uma mesa, uma cadeira, um bule. É só para {C:o dono|V:a dona}. A vista é linda, o café é ótimo e não tem com quem comentar. No terceiro domingo, {vilao} desenha uma seta na trilha e uma placa: "Aberto". {heroi} sobe com duas xícaras.' },
  },
};
{
  const C = window.CAMPANHAS.ninja;
  C.montar = window.montarBaralho;
  // enquanto a pintura do lugar não existe, entra a reserva; o mesmo para o retrato e a arte de cada capítulo
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva;
  const arte = n => { const A = window.ARTES_SITE; if (!A || A.includes(n)) return n; const c = Object.values({ ...window.CARTAS, ...window.SINCROS }).find(x => Array.isArray(x.foto) && x.foto[0] === n); return c ? c.foto.find(f => A.includes(f)) || n : n; };
  for (const L of Object.values(C.retratos)) for (const q in L) L[q] = arte(L[q]);
  for (const K of [...Object.values(C.capitulos), ...Object.values(C.finais)]) K.arte = arte(K.arte);
}
