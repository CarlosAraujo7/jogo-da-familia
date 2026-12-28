/* Duelo em Família · Modo História, campanha 7: "A Última Rede na Sombra" (o Oeste do Meio-Dia) · v184
   O mar secou, virou sertão, e o sol parou no alto: é meio-dia faz cem anos. Sobrou uma sombra só, com uma rede só. O lado do bem quer fazer
   rodízio, vinte minutos para cada um. O lado do mal quer a rede e a sombra, com escritura. Quando alguém dorme de verdade, o sol volta a andar.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   Esta era não tem regra própria: o que muda de um lugar para o outro é só o acontecimento do capítulo. Ninguém usa arma de fogo aqui.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.oeste = {
  id: 'oeste', comeca: 1100, mundo: 'oeste', chave: 'duelo-historia-oeste', capa: 'oesBodega',
  titulo: 'A Última Rede na Sombra',
  subtitulo: 'O Oeste do Meio-Dia, cem anos depois do último cochilo',
  resumo: 'O sol parou bem em cima da cidade e é meio-dia faz cem anos. No Oeste inteiro sobrou uma sombra, e embaixo dela uma rede. Uma pessoa quer fazer rodízio de soneca, vinte minutos para cada um. A outra já mandou fazer a escritura.',
  lema: { bem: 'Quer dividir a sombra: vinte minutos de rede para cada um.', mal: 'Quer a sombra inteira, com cerca, escritura e silêncio.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Xerife da Soneca', Virna: 'Virna, a Vaqueira da Boa Sombra' },
    mal: { Carlos: 'Carlos, o Barão da Sombra', Virna: 'Virna, a Coronela do Meio-Dia' },
  },
  baralhos: {
    bem: {
      Carlos: [['oesCarlos', 2], ['solCarlosCantil', 1]],
      Virna: [['oesVirna', 2], ['solVirnaChapeus', 1]],
      comum: [['oesPedro', 1], ['oesMilena', 1], ['solPedroVagao', 2], ['solMilenaLhama', 2], ['oesLhama', 1], ['oesCarlotinho', 1], ['oesPedroTouro', 1],
        ['solRede', 1], ['solTatus', 1], ['solGuardaSol', 1], ['oesGalope', 1], ['oesPoeira', 1], ['oesRapadura', 1]],
      sorteio: {
        pessoas: [8, ['oesLucymar', 'oesPaulo', 'oesGoodEnd', 'oesGemeos', 'oesAmora', 'oesGataMae', 'oesBibia', 'solCarlosCantil', 'solVirnaChapeus', 'solPedroVagao', 'oesPedro']],
        truques: [8, ['oesCartaz', 'oesRapadura', 'oesBando', 'oesEstilingue', 'oesChapeu', 'oesBodega', 'oesCaatinga', 'solMiragem', 'solForaDaCidade', 'solRede', 'oesLaco', 'oesGalope', 'oesDuelo']],
        indiretas: [6, ['solPlaca', 'oesPerdeuTrem', 'oesMoleira', 'oesSino', 'solRedemoinho', 'solSesta', 'oesCoco', 'oesPoeira']],
      },
    },
    mal: {
      Carlos: [['solCarlosCerca', 3], ['oesHeitor', 1]],
      Virna: [['solVirnaAluguel', 3], ['oesRosely', 1]],
      comum: [['solHeitorPorteira', 2], ['solZeneGuarda', 1], ['oesVenancio', 1], ['oesGataMae', 1], ['oesZene', 1], ['oesDuelo', 1],
        ['solAssalto', 1], ['solForaDaCidade', 1], ['oesLaco', 1], ['oesEstilingue', 1], ['solTroco', 1], ['solEspinho', 1]],
      sorteio: {
        pessoas: [7, ['oesBibia', 'oesPaulo', 'oesGoodEnd', 'oesCarlotinho', 'oesVenancio', 'oesCaique', 'oesAmora', 'solHeitorPorteira', 'solZeneGuarda']],
        truques: [7, ['oesCartaz', 'oesDuelo', 'oesGalope', 'oesCaatinga', 'oesRapadura', 'solMiragem', 'solForaDaCidade', 'solAssalto', 'oesEstilingue', 'oesBodega', 'oesBando']],
        indiretas: [6, ['oesTatu', 'solPlaca', 'oesPerdeuTrem', 'oesMoleira', 'oesSino', 'solSesta', 'oesCoco', 'solRedemoinho', 'solTroco']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'proximodafila', nome: 'Próximo da Fila!', ico: '⭐', fx: 'reviver', nivelMax: 4, texto: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 4 estrelas).', fala: 'Acabou a sua soneca. Levanta, estica as costas e vem!' },
      Virna: { id: 'cabemaisum', nome: 'Cabe Mais Um', ico: '👒', fx: 'buffTodos', n: 400, mais: { fx: 'comprar', n: 1 }, texto: 'Os seus Personagens ganham 400 de ATQ até o fim do turno. Compre 1 carta.', fala: 'Aperta aí que cabe. Sombra foi feita para dividir.' },
    },
    mal: {
      Carlos: { id: 'escritura', nome: 'Está na Escritura', ico: '📜', fx: 'descartarAdv', n: 1, mais: { fx: 'comprar', n: 1 }, texto: 'O adversário descarta 1 carta da mão, sorteada. Compre 1 carta.', fala: 'Cláusula nove: o que estiver na sua mão também é meu.' },
      Virna: { id: 'solapino', nome: 'Sol a Pino', ico: '☀️', fx: 'enfraquecerTodos', n: 600, mais: { fx: 'curar', n: 700 }, texto: 'Os Personagens do adversário perdem 600 de ATQ até o fim do turno. Recupere 700 de Paciência.', fala: 'Está quente? Aqui na sombra está uma beleza.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-oeste-carlos-heroi', Virna: 'carta-oeste-virna-heroi' },
    mal: { Carlos: 'carta-oeste-carlos-barao', Virna: 'carta-oeste-virna-coronela' },
  },
  chefes: {
    bem: { Carlos: 'solCarlosXerife', Virna: 'solVirnaSombra' },
    mal: { Carlos: 'solCarlosBarao', Virna: 'solVirnaCoronela' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'oeste', mundoRobos: 'oeste' },
  inicio: 'bodega',
  capitulos: {
    // ---------- capítulo 1 ----------
    bodega: {
      n: 1, cenario: 'oesBodega', reserva: 'historia-taverna', titulo: 'A Bodega do Meio-Dia', arte: 'lugar-oeste-bodega', campo: null,
      abertura: [
        'O relógio da bodega marca meio-dia. Marcava meio-dia ontem e no aniversário do ano passado. O sol parou em cima da cidade faz cem anos, e desde então ninguém dorme direito.',
        'Na parede tem um cartaz: "PROCURA-SE a última sombra do Oeste. Acompanha uma rede". Embaixo, alguém desenhou uma árvore, um morro e um trilho de trem.',
        '{heroi} arranca o cartaz pela ponta esquerda. {vilao} arranca pela direita, no mesmo segundo. A porta da bodega bate uma vez, bate outra, e a cidade inteira se esconde atrás do balcão.',
      ],
      falas: { bem: 'Vinte minutos para cada um. É justo.', mal: 'Eu durmo de lado. Ocupo a rede toda.' },
      duelo: { evento: { fx: 'rodadacana', nome: 'Caldo de Cana para Quem Apanha', ico: '🥤', cada: 3, n: 600, texto: 'A bodega torce para quem está atrás: quem tem menos Paciência recupera 600. No empate, cada um recupera 200.' }, objetivos: ['sincro', 'truques'],
        tema: { bem: { estilo: 'Casa cheia: chama gente e paga a rodada.', poe: ['oesRosely', 'oesBodega'], tira: [] },
          mal: { estilo: 'Sai sem pagar: rápido e pela janela.', poe: ['oesDuelo', 'oesVenancio'], tira: [] } },
        reforco: { bem: [], mal: [] }, regra: 'Cada um ficou com meio cartaz.' },
      bem: { vai: 'trem', ganha: { bem: ['solRede'] }, texto: '{Heroi} cola as duas metades com caldo de cana e lê o verso: "siga o trilho". O trem do meio-dia já está apitando. {vilao} também leu, porque o cartaz estava contra a luz. Luz é o que não falta.' },
      mal: { vai: 'caatinga', ganha: { mal: ['solAssalto'] }, texto: '{Vilao} sai pela janela com o cartaz inteiro e monta no primeiro bicho amarrado na porta. Era um jumento, e ele só conhece um caminho: o mais comprido, pelo meio da caatinga.' },
    },
    // ---------- capítulo 2 ----------
    trem: {
      n: 2, cenario: 'oeste-trem', reserva: 'historia-estrada', titulo: 'O Trem do Meio-Dia', arte: 'carta-oeste-paulo', campo: null,
      abertura: [
        'O trem do meio-dia sai sempre na hora, porque a hora é sempre a mesma. {heroi} comprou passagem, sentou na janela e guardou o cartaz embaixo do chapéu.',
        'No teto do vagão, passos. {vilao} vem pulando de um carro para o outro, contra o vento, segurando {C:a cartola|V:o quepe} com as duas mãos. No terceiro pulo, o chapéu de {heroi} sai voando. Embaixo dele, nada. O cartaz já tinha ido.',
      ],
      falas: { bem: 'Sua passagem, por favor. E o meu cartaz.', mal: 'Eu viajo no teto. É mais arejado.' },
      duelo: { evento: { fx: 'apito', nome: 'O Maquinista Freou', ico: '🚂', cada: 3, texto: 'Tinha uma vaca no trilho. Cada um compra 1 carta, e ninguém ataca neste turno.' }, objetivos: ['direto', 'golpeao'],
        tema: { bem: { estilo: 'Primeira classe: carga cheia e gente que volta.', poe: ['solMiragem', 'oesPaulo'], tira: ['oesCarlotinho'] },
          mal: { estilo: 'Pelo teto: toma um emprestado e segue.', poe: ['solTroco', 'solAssalto'], tira: ['oesZene'] } },
        reforco: { bem: ['oesPedro', 'oesMilena'], mal: [] }, campoInicial: { mal: ['oesCaique'] }, paciencia: { bem: 1200 }, regra: 'O Caíque viajava sozinho no último vagão e gostou da companhia: começa no campo do mal. O bem veio sentado: começa com 1200 de Paciência a mais.' },
      bem: { vai: 'rodeio', ganha: { bem: ['oesCaatinga'] }, texto: 'O trem para na estação errada, a do rodeio. {Heroi} desce com o cartaz na mão e o cabelo cheio de fuligem. {vilao} desce logo atrás, sem querer, porque estava em cima do vagão que desengatou.' },
      mal: { vai: 'mina', ganha: { mal: ['solCarlosCerca'] }, texto: '{Vilao} desengata o vagão de {heroi} na subida, e ele volta sozinho até a bodega, devagar. O resto do trem segue até o fim da linha: uma mina onde é tão escuro que alguém jurou ter visto uma sombra.' },
    },
    caatinga: {
      n: 2, cenario: 'oesCaatinga', reserva: 'historia-estrada', titulo: 'A Estrada de Poeira', arte: 'lugar-oeste-caatinga', campo: null,
      abertura: [
        'Quarenta quilômetros de reta. O jumento de {vilao} parou no terceiro e não aceita proposta. Lá na frente tem um lago, uma palmeira e um carrinho de sorvete. Nenhum dos três existe.',
        '{heroi} aparece no horizonte, tremendo de calor. Demora tanto para chegar que {vilao} dá bom dia duas vezes. O cantil é um só, e a miragem também quer.',
      ],
      falas: { bem: 'Você também está vendo o sorvete?', mal: 'O sorvete é meu. Eu vi primeiro.' },
      duelo: { evento: { fx: 'miragem', nome: 'Parecia Água', ico: '🫠', cada: 3, texto: 'O Personagem mais forte de cada lado bebe um gole. Metade das vezes era água: +800 de ATQ. Na outra metade era areia: −400 de ATQ. Vale até o fim do turno.' }, objetivos: ['folga', 'habilidade'],
        tema: { bem: { estilo: 'Passo de camelo: economiza, cura e chega.', poe: ['solPedroVagao', 'oesRapadura', 'oesChapeu'], tira: ['solMilenaLhama'] },
          mal: { estilo: 'Jumento empacado: espera, guarda e responde.', poe: ['oesTatu', 'solHeitorPorteira'], tira: ['oesVenancio'] } },
        reforco: { bem: ['oesGalope'], mal: [] }, maoInicial: { mal: ['oesLaco'] }, regra: 'O mal achou uma corda na sela do jumento: começa com Laço Certeiro na mão, além das 5 cartas.' },
      bem: { vai: 'mina', ganha: { bem: ['oesGalope'] }, texto: '{Heroi} oferece uma rapadura ao jumento, e ele muda de lado na mesma hora. Os dois seguem uma trilha fresca, que sai de um buraco no morro. Se tem vento frio, tem escuro. Se tem escuro, pode ter sombra.' },
      mal: { vai: 'fantasma', ganha: { mal: ['oesTatu'] }, texto: '{Vilao} amarra a rapadura num pau, na frente do jumento, e atravessa o resto da reta em onze minutos. Do outro lado tem uma cidade inteira, com praça, banco e igreja. Só não tem ninguém.' },
    },
    // ---------- capítulo 3 ----------
    rodeio: {
      n: 3, cenario: 'oeste-rodeio', reserva: 'praia', titulo: 'O Rodeio do Jumento', arte: 'carta-oeste-pedro', campo: null,
      abertura: [
        'O prêmio do rodeio é um mapa com o lugar exato da sombra. Para ganhar, é preciso ficar oito segundos em cima do jumento mais teimoso do Oeste. O recorde é quatro, e o dono do recorde ainda anda de lado.',
        '{heroi} põe a mão no pescoço do bicho e conversa baixinho. {vilao} põe esporas, luvas e uma almofada. O jumento olha para os dois e senta.',
      ],
      falas: { bem: 'Pede com licença que ele levanta.', mal: 'Eu não peço. Eu tenho esporas de borracha.' },
      duelo: { evento: { fx: 'jumentada', nome: 'O Jumento Escolheu', ico: '🫏', cada: 3, texto: 'Ele não gosta de metido: o Personagem mais forte da mesa perde 500 de ATQ, e o mais fraco ganha 500, até o fim do turno.' }, objetivos: ['truques', 'chefe'],
        tema: { bem: { estilo: 'Amigos do bicho: um puxa o outro.', poe: ['oesCarlosMapa', 'oesBando', 'solMiragem'], tira: ['oesPedroTouro', 'oesGataMae'] },
          mal: { estilo: 'Espora de borracha: pula alto e cai de pé.', poe: ['oesEstilingue', 'solEspinho', 'oesDuelo'], tira: ['oesGataMae'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['oesDuelo', 'oesEstilingue'] }, regra: 'O mal já desafiou metade da arquibancada: começa com Duelo ao Meio-Dia e Tiro de Estilingue na mão, além das 5 cartas.' },
      bem: { vai: 'juazeiro', ganha: { bem: ['solMiragem'] }, texto: 'O jumento leva {heroi} oito segundos, depois oito minutos, depois morro acima. O mapa nem era preciso: ele dorme lá toda tarde. No alto do morro tem um juazeiro enorme, e embaixo dele o chão é escuro.' },
      mal: { vai: 'rua', ganha: { mal: ['solEspinho'] }, texto: '{Vilao} cai no segundo cinco, em cima da mesa do júri, e se levanta com o mapa e o troféu. A sombra passa pela cidade, diz o mapa. Então a cidade também vai ter dono, a começar pela rua principal.' },
    },
    mina: {
      n: 3, cenario: 'oeste-mina', reserva: 'historia-masmorra', titulo: 'A Mina do Escuro Bom', arte: 'carta-oeste-zene-socio', campo: null,
      abertura: [
        'Lá dentro faz frio. {heroi} e {vilao} param na entrada, de olhos fechados, só sentindo. É o melhor momento dos dois em cem anos. Dura uns quarenta segundos.',
        'No fundo da galeria, pendurados num prego, estão os dois ganchos da rede. Sem gancho não tem rede, tem pano. {vilao} pega um. {heroi} pega o outro. O teto range.',
      ],
      falas: { bem: 'Um gancho sozinho não serve para nada.', mal: 'Por isso eu quero o seu também.' },
      duelo: { evento: { fx: 'desabou', nome: 'O Teto Reclamou', ico: '⛏️', cada: 3, texto: 'Caiu um pedaço do teto em cima do que estava guardado: cada um perde 1 carta da fila de trás (primeiro as viradas).' }, objetivos: ['rapido', 'sincro'],
        tema: { bem: { estilo: 'De mãos dadas: gente na frente e pouca carta guardada.', poe: ['oesRosely', 'oesGemeos', 'oesCartaz'], tira: ['oesCarlotinho'] },
          mal: { estilo: 'Picareta na mão: poucos e fortes.', poe: ['oesZene', 'oesDuelo', 'oesMoleira'], tira: ['oesCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1000 }, maoInicial: { mal: ['oesCoco', 'oesLaco'] }, regra: 'O mal já conhecia cada canto escuro: começa com 1000 de Paciência a mais e com O Coco Voltou e Laço Certeiro na mão, além das 5 cartas.' },
      bem: { vai: 'rua', ganha: { bem: ['oesRosely'] }, texto: '{Heroi} sai da mina com os dois ganchos tilintando no cinto. Parecem esporas, e a notícia corre: tem alguém perigoso chegando. Quando pisa na rua principal, todas as janelas se fecham. No fim da rua, {vilao} já está de costas, contando os passos.' },
      mal: { vai: 'acude', ganha: { mal: ['oesZene'] }, texto: '{Vilao} sai com os dois ganchos por um buraco no teto e escuta um barulho que ninguém ouve faz cem anos: "ploc". Vem do açude seco, atrás do morro. Se pinga, tem nuvem. Se tem nuvem, tem sombra.' },
    },
    fantasma: {
      n: 3, cenario: 'oeste-fantasma', reserva: 'historia-estrada', titulo: 'A Cidade Fantasma', arte: 'carta-oeste-cartaz', campo: null,
      abertura: [
        'Todo mundo foi embora no mesmo dia, à procura de sombra. Deixaram as mesas postas, as portas abertas e um rádio ligado, chiando uma receita de bolo.',
        'Na casa do prefeito tem uma parede com dois ganchos e, entre eles, a marca clara de uma rede que ficou ali muito tempo. {vilao} mede a marca com os braços. {heroi} acha um bilhete embaixo da porta. Uma bola de feno passa entre os dois, com pressa.',
      ],
      falas: { bem: 'Ó de casa! Tem alguém dormindo?', mal: 'Se não tem ninguém, a prefeitura é minha.' },
      duelo: { evento: { fx: 'bolafeno', nome: 'Passou uma Bola de Feno', ico: '🌾', cada: 3, texto: 'Ela leva o que encosta: 1 carta sorteada da mão de cada um vai parar na mão do outro.' }, objetivos: ['golpeao', 'chefe'],
        tema: { bem: { estilo: 'Porta aberta: entra todo mundo e ataca junto.', poe: ['solMilenaLhama', 'oesGalope', 'oesPedro'], tira: ['oesLhama'] },
          mal: { estilo: 'Placa trocada: manda o golpe para outra rua.', poe: ['solPlaca', 'oesMoleira'], tira: ['oesHeitor'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 900 }, maoInicial: { mal: ['oesDuelo'] }, regra: 'O mal escolheu a melhor casa e tomou banho: começa com 900 de Paciência a mais e com Duelo ao Meio-Dia na mão, além das 5 cartas.' },
      bem: { vai: 'juazeiro', ganha: { bem: ['solMilenaLhama'] }, texto: 'O bilhete diz: "Levamos a rede para o juazeiro do morro. A última pessoa a sair apague o sol". {Heroi} fecha as portas da cidade, uma por uma, e sobe. Alguém ainda vai querer voltar.' },
      mal: { vai: 'acude', ganha: { mal: ['solPlaca'] }, texto: '{Vilao} vira todas as placas da cidade ao contrário, para ninguém vir atrás, e se perde por quarenta minutos. Vai parar no açude seco. Bem no meio do barro rachado tem uma canoa. Dentro da canoa, dobrada, uma rede.' },
    },
    // ---------- capítulo 4 ----------
    juazeiro: {
      n: 4, cenario: 'oeste-juazeiro', reserva: 'praia', final: true, titulo: 'O Último Juazeiro', arte: 'carta-oeste-rede', campo: null,
      abertura: [
        'É a única sombra do mundo. Tem o tamanho de uma sala e cheira a terra molhada. No meio dela, entre dois galhos, a rede balança sozinha, bem devagar. {heroi} tira o chapéu.',
        '{vilao} finca uma estaca na beira do escuro e estica uma corda em volta. A sombra anda um palmo para a esquerda. {vilao} muda a estaca. A sombra anda de novo.',
      ],
      falas: { bem: 'Sombra não tem dono. Tem fila.', mal: 'A fila sou eu. E está andando bem.' },
      duelo: { evento: { fx: 'sombraandou', nome: 'A Sombra Andou', ico: '🌳', cada: 3, texto: 'Quem estava no sol ficou na sombra, e o contrário também: quem está em ataque vai para a defesa, e quem está em defesa vai para o ataque.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'Fila da soneca: protege, cura e espera a vez.', poe: ['oesLucymar', 'solGuardaSol'], tira: ['oesLhama', 'oesMilenaCarcara'] },
          mal: { estilo: 'Cerca nova: despeja quem chegar.', poe: ['oesDuelo', 'oesPerdeuTrem', 'oesSino'], tira: ['oesCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 1400 }, maoInicial: { mal: ['solForaDaCidade', 'oesLaco'] }, regra: 'O mal veio na sombra do próprio chapéu: começa com 1400 de Paciência a mais e com Fora da Cidade até o Pôr do Sol e Laço Certeiro na mão, além das 5 cartas.' },
      bem: { fim: 'rodizioSoneca' },
      mal: { fim: 'sombraCercada' },
    },
    rua: {
      n: 4, cenario: 'oeste-rua', reserva: 'historia-estrada', final: true, titulo: 'Dez Passos na Rua Principal', arte: 'carta-oeste-duelo', campo: null,
      abertura: [
        'Rua vazia, vento seco, janelas fechadas. Na torre da igreja, o ponteiro treme em cima do doze. A rede está pendurada entre a prefeitura e o banco, na sombra de uma bandeira.',
        '{heroi} e {vilao} encostam as costas um no outro e começam a andar. Um. Dois. No sexto passo {vilao} tropeça no bebedouro. No oitavo, {heroi} acena para uma velhinha na janela. No décimo, os dois se viram.',
      ],
      falas: { bem: 'Esta cidade é pequena. Dá para todo mundo.', mal: 'Esta cidade é pequena. Dá para mim.' },
      duelo: { evento: { fx: 'badalada', nome: 'O Sino Bateu Meio-Dia', ico: '🔔', cada: 3, texto: 'São doze badaladas, e ninguém escuta mais nada: neste turno, ninguém responde (nem Indireta, nem Truque Rápido, nem efeito rápido).' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'Mão no estilingue: reforço nas janelas e mira boa.', poe: ['solTatus', 'oesEstilingue', 'solVirnaChapeus'], tira: ['solMilenaLhama'] },
          mal: { estilo: 'Dono da rua: prende, cobra e escolhe a hora.', poe: ['solSesta', 'oesLaco', 'solZeneGuarda'], tira: ['oesVenancio'] } },
        reforco: { bem: [], mal: [] }, maoInicial: { mal: ['solAssalto'] }, regra: 'O mal chegou antes e escolheu o lado da rua: começa com Assalto ao Trem do Meio-Dia na mão, além das 5 cartas.' },
      bem: { fim: 'umaHora' },
      mal: { fim: 'donoDaCidade' },
    },
    acude: {
      n: 4, cenario: 'oeste-acude', reserva: 'paracuru', final: true, titulo: 'O Açude que Pingou', arte: 'carta-oeste-miragem', campo: null,
      abertura: [
        'O açude secou tanto que o chão parece um quebra-cabeça. Uma nuvem do tamanho de um travesseiro está parada em cima do barro, sem saber direito o que fazer. É nova nisso.',
        'Embaixo dela, uma canoa encalhada e a rede. {heroi} e {vilao} chegam andando devagar, para não assustar a nuvem. Cai um pingo. Cai bem no nariz de {vilao}.',
      ],
      falas: { bem: 'Fala baixo. Ela é tímida.', mal: 'Essa nuvem é minha. Pingou em mim.' },
      duelo: { evento: { fx: 'pingou', nome: 'Caiu um Pingo', ico: '💧', cada: 3, n: 200, texto: 'A nuvem tentou. Cada um recupera 200 de Paciência por Personagem para cima no seu campo (no mínimo 200).' }, objetivos: ['habilidade', 'golpeao'],
        tema: { bem: { estilo: 'Dança da chuva: muita gente e muita cura.', poe: ['oesMilenaCarcara', 'oesAmora', 'oesLhama'], tira: ['oesPedroTouro'] },
          mal: { estilo: 'Balde na mão: segura a água e solta a poeira.', poe: ['solRedemoinho', 'oesTatu', 'oesCoco'], tira: [] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 600 }, maoInicial: { mal: ['oesDuelo', 'oesEstilingue'] }, regra: 'O primeiro pingo foi do mal: começa com 600 de Paciência a mais e com Duelo ao Meio-Dia e Tiro de Estilingue na mão, além das 5 cartas.' },
      bem: { fim: 'choveu' },
      mal: { fim: 'nuvemNoBalde' },
    },
  },
  finais: {
    rodizioSoneca: { titulo: 'O Rodízio da Soneca', arte: 'carta-oeste-rede', texto: '{Heroi} pendura uma ampulheta no galho e organiza a fila: vinte minutos para cada um. Quem perdeu dorme primeiro. {vilao} deita dizendo que não está com sono e ronca antes do fim da frase. Lá no alto o sol escuta, boceja e escorrega um pouquinho. Pela primeira vez em cem anos, é meio-dia e um.' },
    sombraCercada: { titulo: 'A Sombra Cercada', arte: 'carta-oeste-carlos-cerca', texto: '{Vilao} deita na rede, dentro da cerca, com a escritura no peito, e dorme como nunca. Só que, quando alguém dorme, o sol volta a andar. E a sombra anda junto. {Vilao} acorda às quatro da tarde, bem passad{C:o|V:a} de um lado só. A sombra está do outro lado da cerca, com {heroi} dentro.' },
    umaHora: { titulo: 'Uma da Tarde', arte: 'carta-oeste-sino', texto: '{vilao} errou o tiro de estilingue, e a pedra acertou o relógio da igreja. O ponteiro solta um estalo e desce: uma da tarde. As sombras voltam para as casas, para os bancos e para debaixo dos chapéus, uma para cada um. {Heroi} pendura a rede na praça mesmo assim. Fica sendo de quem passar cansado.' },
    donoDaCidade: { titulo: 'A Cidade Tem Dono', arte: 'carta-oeste-virna-coronela', texto: 'A cidade é de {vilao}, com chave, banco e bandeira. A rede vai para o gabinete, na sombra. Na primeira soneca, batem à porta: é o aluguel do banco. Na segunda, é o cano da praça. Na terceira, é o sino. Quem manda na cidade atende a cidade. {Vilao} nunca mais dormiu, e {heroi} cochila no degrau da prefeitura.' },
    choveu: { titulo: 'Choveu', arte: 'carta-sincro-oeste-forro', texto: '{Heroi} conta uma piada, a nuvem ri e desaba. Chove no açude, na mina e na cidade fantasma. Chove tanto que a canoa flutua com a rede armada nela, e {heroi} e {vilao} passam a tarde dividindo o mesmo guarda-chuva. À noite, a primeira em cem anos, ninguém precisa mais de sombra. Todo mundo dorme com barulho de chuva.' },
    nuvemNoBalde: { titulo: 'A Nuvem no Balde', arte: 'carta-oeste-carlos-barao', texto: '{Vilao} laça a nuvem, amarra na ponta da rede e leva para onde quiser: uma sombra particular, com pingo e tudo. Dorme a tarde inteira. O problema é que nuvem presa fica triste, e nuvem triste chove. Em cima de {vilao}, todo dia, às três. {heroi} oferece uma toalha. A nuvem aceita antes.' },
  },
};
{
  const C = window.CAMPANHAS.oeste;
  C.montar = window.montarBaralho;
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) { for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva; if (!tem(C.capa)) C.capa = 'praia'; }
}
