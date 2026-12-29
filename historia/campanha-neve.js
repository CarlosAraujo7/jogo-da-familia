/* Duelo em Família · Modo História, campanha 8: "O Cobertor Curto" (o Inverno de Cem Domingos) · v185
   O sol foi tirar a soneca que merecia e perdeu a hora: é inverno faz cem domingos. Sobrou um cobertor só, uma colcha com um retalho de cada era.
   Ela é curta: cobre a cabeça e descobre o pé. O lado do bem quer costurar mais retalhos até caber todo mundo. O lado do mal quer se enrolar sozinho.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria: o que muda de um lugar para o outro é só o acontecimento do capítulo.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.neve = {
  id: 'neve', comeca: 1100, mundo: 'neve', chave: 'duelo-historia-neve', capa: 'nevCabana',
  titulo: 'O Cobertor Curto',
  subtitulo: 'O Inverno de Cem Domingos, com um cobertor só',
  resumo: 'O sol foi tirar uma soneca e perdeu a hora. É inverno faz cem domingos, e no mundo inteiro sobrou um cobertor: uma colcha com um retalho de cada era, que cobre a cabeça e descobre o pé. Uma pessoa quer costurar mais um pedaço para cada um. A outra já está enrolada.',
  lema: { bem: 'Quer aumentar o cobertor: um retalho a mais para cada pessoa.', mal: 'Quer o cobertor inteiro, com duas voltas e o pé para dentro.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Guardião da Fogueira', Virna: 'Virna, a Costureira do Inverno' },
    mal: { Carlos: 'Carlos, o Conde do Casulo', Virna: 'Virna, a Imperatriz do Pé Gelado' },
  },
  baralhos: {
    bem: {
      Carlos: [['nevCarlos', 2], ['frioCarlosBrasa', 1]],
      Virna: [['nevVirna', 2], ['frioVirnaMeias', 1]],
      comum: [['nevPedro', 1], ['nevMilena', 1], ['frioPedroTora', 1], ['nevBibia', 1], ['frioMilenaPinguins', 2], ['nevLhama', 1], ['nevCarlotinho', 1], ['nevPedroAvalanche', 1],
        ['frioCobertor', 1], ['frioPinguins', 1], ['frioBolsa', 1], ['nevDescida', 1], ['nevOculos', 1], ['nevChocolate', 1]],
      sorteio: {
        pessoas: [8, ['nevLucymar', 'nevPaulo', 'nevGoodEnd', 'nevGemeos', 'nevAmora', 'nevGataMae', 'nevBibia', 'frioCarlosBrasa', 'frioVirnaMeias', 'frioPedroTora', 'nevPedro']],
        truques: [8, ['nevMochila', 'nevChocolate', 'nevAbraco', 'nevBolas', 'nevCachecol', 'nevCabana', 'nevTrilha', 'frioFogo', 'frioHiberna', 'frioCobertor', 'nevPoste', 'nevDescida', 'nevQuebraGelo']],
        indiretas: [6, ['frioCurto', 'nevCasaco', 'nevMeia', 'nevEspirro', 'frioNevasca', 'frioUrso', 'nevEscorregao', 'nevOculos']],
      },
    },
    mal: {
      Carlos: [['frioCarlosBurrito', 3], ['nevHeitor', 1]],
      Virna: [['frioVirnaPe', 3], ['nevRosely', 1]],
      comum: [['frioHeitorFita', 2], ['frioZeneMolhada', 1], ['nevVenancio', 1], ['nevGataMae', 1], ['nevZene', 1], ['nevQuebraGelo', 1],
        ['frioPuxao', 1], ['frioHiberna', 1], ['nevPoste', 1], ['nevBolas', 1], ['frioEfeito', 1], ['frioCurto', 1]],
      sorteio: {
        pessoas: [7, ['nevBibia', 'nevPaulo', 'nevGoodEnd', 'nevCarlotinho', 'nevVenancio', 'nevCaique', 'nevAmora', 'frioHeitorFita', 'frioZeneMolhada']],
        truques: [7, ['nevMochila', 'nevQuebraGelo', 'nevDescida', 'nevTrilha', 'nevChocolate', 'frioFogo', 'frioHiberna', 'frioPuxao', 'nevBolas', 'nevCabana', 'nevAbraco']],
        indiretas: [6, ['nevGeloFino', 'frioBoneco', 'nevCasaco', 'nevMeia', 'nevEspirro', 'frioUrso', 'nevEscorregao', 'frioNevasca', 'frioEfeito']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'maislenha', nome: 'Mais Uma Lenha', ico: '🔥', fx: 'buffTodos', n: 400, mais: { fx: 'curar', n: 600 }, texto: 'Os seus Personagens ganham 400 de ATQ até o fim do turno. Recupere 600 de Paciência.', fala: 'Chega mais perto. Hoje ela não apaga.' },
      Virna: { id: 'remendo', nome: 'Remendo Bem Dado', ico: '🪡', fx: 'reviver', nivelMax: 4, mais: { fx: 'curar', n: 300 }, texto: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 4 estrelas). Recupere 300 de Paciência.', fala: 'Rasgou? Senta aqui, que eu dou um pontinho.' },
    },
    mal: {
      Carlos: { id: 'casulo', nome: 'Casulo', ico: '🌯', fx: 'semBatalha', mais: { fx: 'curar', n: 500 }, texto: 'No próximo turno do adversário, ninguém dele ataca. Recupere 500 de Paciência.', fala: 'Dei três voltas. Daqui ninguém me tira.' },
      Virna: { id: 'pegelado', nome: 'Pé Gelado nas Costas', ico: '🦶', fx: 'enfraquecerTodos', n: 500, mais: { fx: 'danoTodos', n: 400 }, texto: 'Os Personagens do adversário perdem 500 de ATQ até o fim do turno. O adversário perde 400 de Paciência.', fala: 'Fica paradinho. É só até esquentar.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-neve-carlos-heroi', Virna: 'carta-neve-virna-heroi' },
    mal: { Carlos: 'carta-neve-carlos-conde', Virna: 'carta-neve-virna-imperatriz' },
  },
  chefes: {
    bem: { Carlos: 'frioCarlosGuardiao', Virna: 'frioVirnaCostureira' },
    mal: { Carlos: 'frioCarlosConde', Virna: 'frioVirnaImperatriz' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'neve', mundoRobos: 'neve' },
  inicio: 'cabana',
  capitulos: {
    // ---------- capítulo 1 ----------
    cabana: {
      n: 1, cenario: 'nevCabana', reserva: 'historia-taverna', titulo: 'A Cabana da Última Brasa', arte: 'lugar-neve-cabana', campo: null,
      abertura: [
        'Lá fora neva para cima, para baixo e de lado. Dentro da cabana sobrou uma brasa, do tamanho de uma moeda, e um cobertor. O cobertor tem um retalho de cada era: capa de cavaleiro, macacão de nave, cortina de palco, bandeira de navio.',
        '{heroi} puxa para cobrir o pé. {vilao} puxa para cobrir a cabeça. O cobertor faz "crec". Um retalho se solta, sai pela porta aberta e some na nevasca, e o resto da colcha vai atrás.',
      ],
      falas: { bem: 'Se apertar, cabem dois.', mal: 'Eu não aperto. Eu enrolo.' },
      duelo: { evento: { fx: 'chocolate', nome: 'Rodada de Chocolate Quente', ico: '☕', cada: 3, texto: 'Estava quente demais: cada um queima a língua, perde 200 de Paciência e compra 1 carta.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Roda da fogueira: chama gente e aquece.', poe: ['nevRosely', 'nevCabana'], tira: [] },
          mal: { estilo: 'Puxa e corre: rápido e sem dividir.', poe: ['nevQuebraGelo', 'nevVenancio'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'Cada um ficou com uma ponta da linha.' },
      bem: { vai: 'lago', ganha: { bem: ['frioCobertor'] }, texto: '{Heroi} segura a ponta da linha que se soltou da colcha. Ela sai pela porta, passa pelo quintal e atravessa o lago congelado, bem esticadinha. É só seguir. {vilao} segue também, pisando na linha de propósito.' },
      mal: { vai: 'trilha', ganha: { mal: ['frioPuxao'] }, texto: '{Vilao} sai na frente, de pantufa, atrás de umas pegadas frescas. O cobertor deve ter passado por ali. As pegadas também são de pantufa, mas isso {vilao} só vai perceber na terceira volta.' },
    },
    // ---------- capítulo 2 ----------
    lago: {
      n: 2, cenario: 'neve-lago', reserva: 'paracuru', titulo: 'O Lago Congelado', arte: 'carta-neve-gelo-fino', campo: null,
      abertura: [
        'O lago virou um espelho enorme, e a linha passa bem pelo meio. {heroi} amarra os patins, confere o nó duas vezes e entra devagar, de braços abertos. Está indo muito bem. Faltam só trezentos metros.',
        '{vilao} não tem patins. Tem {C:uma bandeja de sopa, e senta em cima dela|V:uma cadeira de balanço, e empurra com o pé}. Passa por {heroi} uma vez, dá a volta sem querer e passa de novo. O gelo faz um barulhinho fino, de quem está pensando.',
      ],
      falas: { bem: 'Devagar, que o gelo está ouvindo.', mal: 'Eu não sei parar. Sai da frente!' },
      duelo: { evento: { fx: 'patinou', nome: 'Todo Mundo Escorregou', ico: '⛸️', cada: 3, texto: 'Quem corre mais, cai mais: o Personagem em ataque mais forte de cada lado vai para a defesa.' }, objetivos: ['direto', 'golpeao'],
        tema: { bem: { estilo: 'Passo de pinguim: devagar, em fila e sem cair.', poe: ['frioFogo', 'nevPaulo'], tira: ['nevCarlotinho'] },
          mal: { estilo: 'Sem freio: pega emprestado e passa por cima.', poe: ['frioEfeito', 'frioPuxao'], tira: ['nevZene'] } },
        reforco: { bem: ['nevPedro', 'nevMilena'], mal: [] }, campoInicial: { mal: ['nevCaique'] }, paciencia: { bem: 1200 }, regra: 'O Caíque patinava sozinho e aceitou a carona: começa no campo do mal. O bem veio de patins: começa com 1200 de Paciência a mais.' },
      bem: { vai: 'iglus', ganha: { bem: ['nevTrilha'] }, texto: 'A linha termina num nó, na maçaneta de um iglu. Atrás dele tem outro, e mais outro: uma vila inteira de gelo, com chaminé e varal. {vilao} chega em seguida, de costas, e só para porque bateu no correio.' },
      mal: { vai: 'bondinho', ganha: { mal: ['frioCarlosBurrito'] }, texto: '{Vilao} atravessa o lago inteiro sem dar um passo e só para na estação do bondinho, com a testa. {heroi} ficou no meio do gelo, girando devagar. A linha sobe a montanha pelo cabo de aço, e o bondinho está saindo.' },
    },
    trilha: {
      n: 2, cenario: 'nevTrilha', reserva: 'historia-estrada', titulo: 'A Trilha das Pegadas', arte: 'lugar-neve-trilha', campo: null,
      abertura: [
        'Na terceira volta em torno do mesmo pinheiro, {vilao} para e põe a pantufa em cima da pegada. Serve certinho. {vilao} apaga a pegada com o pé e olha para os lados.',
        '{heroi} vem subindo pela trilha certa, com uma lanterna e um saco de migalhas para marcar o caminho. Atrás dele vem uma fila de pinguins, comendo as migalhas. Agora ninguém sabe voltar.',
      ],
      falas: { bem: 'Marquei o caminho com pão.', mal: 'Estava uma delícia o caminho.' },
      duelo: { evento: { fx: 'nevecobriu', nome: 'A Neve Cobriu Todo Mundo', ico: '🌨️', cada: 3, texto: 'Caiu a neve dos pinheiros: todos os Personagens do campo, dos dois lados, viram para baixo, em defesa.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'Lanterna na mão: economiza, cura e chega.', poe: ['frioPedroTora', 'nevChocolate', 'nevCachecol'], tira: ['frioMilenaPinguins'] },
          mal: { estilo: 'Atrás do pinheiro: espera, guarda e responde.', poe: ['nevGeloFino', 'frioHeitorFita', 'frioUrso'], tira: ['nevVenancio'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['nevPoste', 'frioPuxao'] }, regra: 'O mal achou um poste e teve uma ideia: começa com A Língua no Poste e Puxão de Cobertor na mão, além das 5 cartas.' },
      bem: { vai: 'bondinho', ganha: { bem: ['nevDescida'] }, texto: '{Heroi} pergunta o caminho aos pinguins, e todos apontam para cima, ao mesmo tempo. Lá no alto passa um cabo de aço. Pendurado nele, um bondinho amarelo. Pendurada no bondinho, balançando, uma linha.' },
      mal: { vai: 'mamute', ganha: { mal: ['nevGeloFino'] }, texto: '{Vilao} segue o rastro mais largo que encontra, porque coisa boa sempre pesa. O rastro entra numa caverna. Lá dentro está quentinho, e tem alguma coisa enorme respirando embaixo de uma franja.' },
    },
    // ---------- capítulo 3 ----------
    iglus: {
      n: 3, cenario: 'neve-iglus', reserva: 'historia-ponte', titulo: 'A Vila dos Iglus', arte: 'carta-neve-caique', campo: null,
      abertura: [
        'Cada iglu da vila tem um retalho da colcha na janela, fazendo de cortina. O povo achou bonito. Para devolver, pedem uma coisa só: alguém que ganhe a guerra de bola de neve, que está empatada faz onze anos.',
        '{heroi} faz bolinhas pequenas e macias, e pede licença antes de jogar. {vilao} já está em cima do correio, atrás de um muro, com uma pilha de duzentas. A primeira acerta o gorro de {heroi}. A segunda também.',
      ],
      falas: { bem: 'No rosto não vale!', mal: 'Não estou ouvindo. Estou de gorro.' },
      duelo: { evento: { fx: 'guerradeneve', nome: 'Guerra de Bola de Neve', ico: '⚪', cada: 3, n: 100, texto: 'Todo mundo joga ao mesmo tempo: cada um perde 100 de Paciência por Personagem para cima no campo do outro.' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Muita gente e bolinha macia.', poe: ['nevCarlosGelo', 'nevAbraco', 'frioFogo'], tira: ['nevPedroAvalanche', 'nevGataMae'] },
          mal: { estilo: 'Atrás do muro: poucos, com boa mira.', poe: ['nevBolas', 'frioCurto', 'nevQuebraGelo'], tira: ['nevGataMae'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['nevQuebraGelo', 'nevBolas'] }, regra: 'O mal fez estoque: começa com "E Esse Frio, Hein?" e Pilha de Bolas de Neve na mão, além das 5 cartas.' },
      bem: { vai: 'pico', ganha: { bem: ['frioFogo'] }, texto: '{Heroi} propõe uma trégua com sopa, e a guerra de onze anos acaba em onze minutos. A vila devolve os retalhos dobradinhos. Falta só o maior, que o vento levou para o pico. Um menino aponta: "É aquela montanha ali. A que não para quieta".' },
      mal: { vai: 'palacio', ganha: { mal: ['frioCurto'] }, texto: '{Vilao} vence por cansaço e leva todos os retalhos. A vila fica sem cortina e fecha a cara. Com tanto pano, {vilao} precisa de um lugar à altura. Do outro lado do morro tem um palácio de gelo vazio, com vinte quartos e nenhuma cama.' },
    },
    bondinho: {
      n: 3, cenario: 'neve-bondinho', reserva: 'historia-torre', titulo: 'O Bondinho Parado', arte: 'carta-neve-escorregao', campo: null,
      abertura: [
        'O bondinho leva oito pessoas ou um piano. Hoje leva {heroi}, {vilao} e um pedaço de colcha preso do lado de fora da janela. Bem na metade do caminho ele dá um tranco, geme e para.',
        'Lá embaixo tem nuvem. {vilao} abre a janela e estica o braço. O bondinho inclina. {heroi} corre para o outro lado. O bondinho desinclina. Os dois se olham e entendem que vão ter que combinar cada passo.',
      ],
      falas: { bem: 'Eu dou um passo, você dá outro.', mal: 'Então fica aí. Eu pego sem você.' },
      duelo: { evento: { fx: 'inclinou', nome: 'O Bondinho Inclinou', ico: '🚡', cada: 3, texto: 'Quem não se segurou, escorregou: o Personagem mais fraco de cada lado volta para a mão do dono (Sincro não conta).' }, objetivos: ['rapido', 'sincro'],
        tema: { bem: { estilo: 'Cada um de um lado: equilíbrio e boa companhia.', poe: ['nevRosely', 'nevGemeos', 'nevMochila'], tira: ['nevCarlotinho'] },
          mal: { estilo: 'Peso no canto: poucos e fortes.', poe: ['nevZene', 'nevQuebraGelo', 'nevMeia'], tira: ['nevCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['nevEscorregao', 'nevPoste'] }, regra: 'O mal sentou no banco com almofada: começa com 1000 de Paciência a mais e com Escorregou na Calçada e A Língua no Poste na mão, além das 5 cartas.' },
      bem: { vai: 'palacio', ganha: { bem: ['nevRosely'] }, texto: '{Heroi} se senta bem no meio, e o bondinho volta a andar, satisfeito. A estação de cima é a porta de um palácio de gelo. No tapete está escrito "limpe o pé". {vilao} já está lá dentro, porque pulou dois metros antes e limpou o pé no cachecol dos outros.' },
      mal: { vai: 'aurora', ganha: { mal: ['nevZene'] }, texto: '{Vilao} puxa o retalho, o bondinho perde o equilíbrio e desce tudo de uma vez, de ré. Vai parar do outro lado da serra, num campo aberto onde já é noite. No céu tem uma luz comprida, dobrada, colorida. De longe, parece muito um cobertor.' },
    },
    mamute: {
      n: 3, cenario: 'neve-mamute', reserva: 'historia-covil', titulo: 'A Caverna do Mamute', arte: 'carta-neve-milena-mamute', campo: null,
      abertura: [
        'O mamute é do tamanho de um ônibus e tem uma franja que não corta desde o começo do inverno. Ele não viu ninguém entrar. Ele não vê nada. Está deitado em cima de metade da colcha, e ela está quentinha.',
        '{vilao} puxa a colcha pela ponta, com jeito. {heroi} faz cafuné na tromba, para ele não acordar. O mamute suspira, vira para o outro lado e deita em cima da outra metade.',
      ],
      falas: { bem: 'Não acorda. Ele está sonhando.', mal: 'Então sonha para lá, que eu puxo.' },
      duelo: { evento: { fx: 'memoria', nome: 'Memória de Mamute', ico: '🦣', cada: 3, texto: 'Ele se lembra de tudo: o último Truque do Cemitério de cada um volta para a mão (Lugar não conta). Quem não tem nenhum compra 1 carta.' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'Cafuné e carona: entra todo mundo e ataca junto.', poe: ['frioMilenaPinguins', 'nevDescida', 'nevPedro'], tira: ['nevLhama'] },
          mal: { estilo: 'Pé leve: desvia, imita e some.', poe: ['frioBoneco', 'nevMeia'], tira: ['nevHeitor'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 900 }, maoInicial: { mal: ['nevQuebraGelo'] }, regra: 'O mal já estava encostado no mamute, no quentinho: começa com 900 de Paciência a mais e com "E Esse Frio, Hein?" na mão, além das 5 cartas.' },
      bem: { vai: 'pico', ganha: { bem: ['frioMilenaPinguins'] }, texto: '{Heroi} apara a franja do mamute com a tesourinha de costura. Ele enxerga pela primeira vez em cem domingos, chora um balde e oferece as costas. Mamute sobe montanha como quem sobe escada, e o pico é logo ali.' },
      mal: { vai: 'aurora', ganha: { mal: ['frioBoneco'] }, texto: '{Vilao} consegue puxar a colcha e sai correndo, com o mamute atrás, muito magoado. Os três atravessam a serra inteira. Quando param, sem fôlego, é noite, e o céu está fazendo uma coisa que ninguém ali tinha visto.' },
    },
    // ---------- capítulo 4 ----------
    pico: {
      n: 4, cenario: 'neve-pico', reserva: 'machuPicchu', final: true, titulo: 'O Pico que Ronca', arte: 'carta-neve-cobertor', campo: null,
      abertura: [
        'No alto da montanha mais alta, a colcha está inteira, estendida, com todos os retalhos. Embaixo dela tem um morro redondo que sobe e desce. O morro ronca. Pela ponta do cobertor sai um pezinho dourado, muito quente.',
        'É o sol. Veio só tirar uma soneca, faz cem domingos, e ninguém teve coragem de chamar. {heroi} procura a voz mais baixinha que tem. {vilao} já pegou a outra ponta do cobertor e está puxando.',
      ],
      falas: { bem: 'Bom dia, dorminhoco. Já é tarde.', mal: 'Deixa ele. Eu só quero a coberta.' },
      duelo: { evento: { fx: 'cobertorcurto', nome: 'O Cobertor É Curto', ico: '🛏️', cada: 3, n: 500, texto: 'Puxou de um lado, descobriu do outro: quem tem menos Paciência recupera 500, e quem tem mais perde 300. No empate, cada um recupera 200.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'Mais um retalho: protege, cura e espera a vez.', poe: ['nevLucymar', 'frioBolsa'], tira: ['nevLhama', 'nevMilena'] },
          mal: { estilo: 'Três voltas: tira o outro de baixo da coberta.', poe: ['nevQuebraGelo', 'nevCasaco', 'nevEspirro'], tira: ['nevCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1400 }, maoInicial: { mal: ['frioHiberna', 'nevPoste', 'nevQuebraGelo'] }, regra: 'O mal pegou o lado de cima do cobertor: começa com 1400 de Paciência a mais e com Hibernação, A Língua no Poste e "E Esse Frio, Hein?" na mão, além das 5 cartas.' },
      bem: { fim: 'solAcordou' },
      mal: { fim: 'casuloPerfeito' },
    },
    palacio: {
      n: 4, cenario: 'neve-palacio', reserva: 'historia-trono', final: true, titulo: 'O Palácio de Gelo', arte: 'carta-sincro-neve-iglu-luxo', campo: null,
      abertura: [
        'Vinte quartos, um lustre do tamanho de uma árvore e um trono, tudo de gelo. É lindo e ninguém aguenta sentar. No meio do salão, a colcha está em cima do trono, dobrada como guardanapo de restaurante.',
        '{vilao} se senta em cima dela, com o queixo erguido e os dentes batendo. {heroi} atravessa o salão com uma vela acesa na mão. A cada passo, alguma coisa pinga. O lustre olha para a vela e fica nervoso.',
      ],
      falas: { bem: 'Está pingando. Vem para casa.', mal: 'Apaga essa vela! É o meu teto!' },
      duelo: { evento: { fx: 'lustre', nome: 'O Lustre Pingou', ico: '🧊', cada: 3, texto: 'Pinga em quem está mais alto: os Personagens com mais estrelas do campo perdem 1000 de ATQ até o fim do turno.' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'Vela acesa: reforço pela porta e mira boa.', poe: ['frioPinguins', 'nevCachecol', 'frioVirnaMeias'], tira: ['frioMilenaPinguins', 'nevPedroAvalanche'] },
          mal: { estilo: 'Salão nobre: prende, cobra e escolhe a hora.', poe: ['frioUrso', 'nevPoste', 'frioZeneMolhada'], tira: ['nevVenancio'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['frioPuxao', 'frioHiberna', 'nevQuebraGelo', 'nevGeloFino'] }, regra: 'O mal já está em cima da colcha: começa com 1000 de Paciência a mais e com Puxão de Cobertor, Hibernação, "E Esse Frio, Hein?" e O Gelo Era Fino na mão, além das 5 cartas.' },
      bem: { fim: 'palacioDerreteu' },
      mal: { fim: 'tronoGelado' },
    },
    aurora: {
      n: 4, cenario: 'neve-aurora', reserva: 'espaco-nebulosa', final: true, titulo: 'A Noite da Aurora', arte: 'carta-neve-bolas-neve', campo: null,
      abertura: [
        'O céu inteiro é verde, lilás e cor-de-rosa, e balança devagar, como lençol no varal. {heroi} e {vilao} deitam na neve para olhar, um de cada lado da colcha. Por alguns minutos ninguém puxa nada.',
        'Então uma estrela cai, bem pequena, e apaga na neve com um "tsss". {vilao} tem uma ideia: se o cobertor de baixo é curto, o de cima não é. E começa a procurar uma escada.',
      ],
      falas: { bem: 'Faz um pedido. Baixinho.', mal: 'Meu pedido é o céu. Dobrado.' },
      duelo: { evento: { fx: 'pedidoaurora', nome: 'Um Pedido para a Aurora', ico: '🌌', cada: 3, n: 3, texto: 'Caiu uma estrela para cada um: cada um vê as 3 cartas do topo do seu baralho, fica com 1 e põe as outras no fundo.' }, objetivos: ['habilidade', 'golpeao'],
        tema: { bem: { estilo: 'Deitados na neve: muita gente e muita cura.', poe: ['nevVirnaUrso', 'nevAmora', 'nevMilena'], tira: ['nevPedroAvalanche'] },
          mal: { estilo: 'Escada até o céu: imita, prende e sobe.', poe: ['frioNevasca', 'nevGeloFino', 'nevEscorregao'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 600 }, maoInicial: { mal: ['nevQuebraGelo', 'nevBolas'] }, regra: 'O mal ficou com a parte mais grossa da colcha: começa com 600 de Paciência a mais e com "E Esse Frio, Hein?" e Pilha de Bolas de Neve na mão, além das 5 cartas.' },
      bem: { fim: 'colchaDoCeu' },
      mal: { fim: 'ceuDobrado' },
    },
  },
  finais: {
    solAcordou: { titulo: 'O Sol Acordou', arte: 'carta-neve-cobertor', texto: '{Heroi} faz café. Só isso. O cheiro sobe, o morro para de roncar e o sol senta na montanha, descabelado, perguntando que dia é. É domingo. Ele pede desculpa e devolve o cobertor. A neve derrete devagar, e {heroi} costura mais um retalho mesmo assim: o de {vilao}. Vai que esfria.' },
    casuloPerfeito: { titulo: 'O Casulo Perfeito', arte: 'carta-neve-carlos-enrolado', texto: '{Vilao} puxa tudo e se enrola: uma volta, duas, três. Ficou perfeito. Sem coberta, o sol sente um arrepio, acorda e se levanta. Em dez minutos faz trinta e oito graus. {Vilao} está lá dentro, amarrad{C:o|V:a} com o próprio nó, suando em bicas, e pede ajuda. {heroi} vai desenrolar. Assim que terminar o sorvete.' },
    palacioDerreteu: { titulo: 'O Palácio Virou Piscina', arte: 'carta-neve-carlos-brasa', texto: 'A vela não era para o palácio, era para o bolo: hoje faz cem domingos de inverno, e alguém tinha que comemorar. O lustre se emociona e derrete. Depois o teto, depois os vinte quartos. Sobra uma piscina morna no alto da montanha, com {heroi}, {vilao} e a vila inteira dentro. A colcha está no varal. Nela agora cabe todo mundo, porque encharcou e esticou.' },
    tronoGelado: { titulo: 'O Trono Gelado', arte: 'carta-neve-virna-imperatriz', texto: '{Vilao} manda no palácio, no lustre e no cobertor. Só não pode se levantar: na primeira noite, a roupa colou no trono. Governa sentad{C:o|V:a}, com a colcha até o queixo, e recebe visitas às terças. {heroi} vai em todas. Leva sopa, uma colher e um secador de cabelo, e diz que o secador fica para a semana que vem.' },
    colchaDoCeu: { titulo: 'A Colcha do Céu', arte: 'carta-neve-virna-heroi', texto: '{Heroi} não pede o cobertor. Pede um retalho. A aurora acha graça, solta um pedacinho lá do canto e ele cai do tamanho de um campo de futebol. Costurado na colcha, cobre a serra, a vila, o mamute e a fila de pinguins. Pela primeira vez, ninguém fica com o pé de fora. {vilao} confere. Duas vezes.' },
    ceuDobrado: { titulo: 'O Céu Dobrado', arte: 'carta-neve-virna-pe', texto: '{Vilao} sobe na escada, puxa a aurora por uma ponta e dobra em quatro. É macia, colorida e não pesa nada. Também não esquenta nada, porque é luz. {Vilao} passa a noite batendo os dentes dentro do cobertor mais bonito do mundo. {heroi}, embaixo do feio, levanta a ponta e abre um lugar. O pé que entra está gelado.' },
  },
};
{
  const C = window.CAMPANHAS.neve;
  C.montar = window.montarBaralho;
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) { for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva; if (!tem(C.capa)) C.capa = 'praia'; }
}
