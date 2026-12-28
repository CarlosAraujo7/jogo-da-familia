/* Duelo em Família · Modo História, campanha 4: "O Último Pudim" (Russópolis, num futuro bem distante) · v180
   No futuro se come em pílula, e só sobrou um pudim no mundo, guardado num museu. O lado do bem quer dividir em fatias iguais.
   O lado do mal quer inteiro: o Carlos para um plano de 47 etapas; a Virna porque é dela.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   sinal: a regra desta campanha (motor.js, S.sinal). duelo.sinal = { bem, mal }: com quantas luzes cada lado começa.
   reserva: o cenário que entra enquanto o do capítulo (cenario) não está pintado. */
window.CAMPANHAS.heroi = {
  id: 'heroi', comeca: 1100, mundo: 'heroi', chave: 'duelo-historia-heroi', capa: 'herCidade', sinal: true,
  titulo: 'O Último Pudim',
  subtitulo: 'Russópolis, num futuro bem distante',
  resumo: 'No futuro se come em pílula, e só sobrou um pudim no mundo. Ele mora num museu, embaixo de uma redoma, com três alarmes. Uma pessoa quer cortar em fatias iguais. A outra quer inteiro, e já está no telhado.',
  lema: { bem: 'Vai atrás do último pudim para dividir em fatias iguais.', mal: 'Quer o último pudim inteiro, e já tem a colher.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Capitão Hipótese', Virna: 'Virna, a Guardiã de Russópolis' },
    mal: { Carlos: 'Carlos, o Doutor Calda', Virna: 'Virna, a Madame Pudim' },
  },
  regraNova: { titulo: 'O Sinal no Céu', texto: 'Cada lado tem um holofote com 3 luzes. Acende 1 quando um Personagem seu é destruído e quando você perde Paciência em batalha. Quem começa o turno com as 3 acesas chama reforço: compra 1 carta, e os seus Personagens ganham 400 de ATQ até o fim do turno. Depois as luzes se apagam.',
    curto: 'Quem apanha acende luz. Com 3 acesas no começo do turno: compre 1 carta e +400 de ATQ nos seus Personagens.' },
  baralhos: {
    bem: {
      Carlos: [['herCarlos', 2], ['cidCarlosBicicleta', 1]],
      Virna: [['herVirna', 2], ['cidVirnaRadio', 1]],
      comum: [['herPedro', 1], ['herMilena', 2], ['cidPedroMetro', 1], ['cidMilenaLhamamovel', 2], ['herAmora', 1], ['herLhama', 1], ['herPedroMega', 1],
        ['cidSinal', 1], ['herSubstancia', 1], ['cidTampa', 1], ['cidDupla', 1], ['cidLenta', 1], ['herPlano', 1]],
      sorteio: {
        pessoas: [8, ['herRosely', 'herLucymar', 'herPaulo', 'herCaique', 'herGemeos', 'herGataMae', 'herCarlotinho', 'herBibia', 'herGoodEnd', 'cidCarlosBicicleta', 'cidVirnaRadio', 'cidPedroMetro', 'herPedro', 'herAmora']],
        truques: [8, ['cidFatia', 'cidCabine', 'cidMascara', 'cidManchete', 'cidColher', 'herTelefone', 'herCapa', 'herLanche', 'herOnibus', 'herRasante', 'herPorao', 'cidTampa']],
        indiretas: [6, ['cidBoneco', 'cidLaser', 'cidIdentidade', 'cidMulta', 'herSegundo', 'herJaula', 'herDelegacia', 'herTroco', 'cidDupla']],
      },
    },
    mal: {
      Carlos: [['cidCarlosPlano', 3]],
      Virna: [['cidVirnaEtiqueta', 3]],
      comum: [['cidVenancioDuble', 2], ['cidAmoraSuspeita', 1], ['herHeitor', 1], ['cidZeneCofre', 1], ['herVenancio', 1], ['herGataMae', 1], ['herCaique', 1],
        ['cidMontagem', 1], ['cidLata', 1], ['cidSequestro', 1], ['cidCaldao', 1], ['cidAlcapao', 1], ['herDiscurso', 1]],
      sorteio: {
        pessoas: [7, ['herZene', 'herBibia', 'herPaulo', 'herGoodEnd', 'herCarlotinho', 'herVenancio', 'herCaique', 'herHeitor', 'cidZeneCofre', 'cidAmoraSuspeita', 'herGataMae']],
        truques: [7, ['cidConta', 'cidColher', 'cidMascara', 'cidManchete', 'cidCabine', 'herPlano', 'herFolga', 'herLanche', 'cidMontagem', 'cidLata']],
        indiretas: [6, ['cidSosia', 'cidMulta', 'cidLaser', 'cidIdentidade', 'herBotao', 'herJaula', 'herDelegacia', 'herTroco', 'cidCaldao', 'cidAlcapao']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'eureca', nome: 'Eureca, de Novo!', ico: '💡', fx: 'espiarTopo', n: 3, mais: { fx: 'sinal', n: 1 }, texto: 'Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo. Acenda 1 luz do seu Sinal.', fala: 'Eureca! De novo! Agora vai!' },
      Virna: { id: 'ninguem', nome: 'Ninguém Fica para Trás', ico: '🤝', fx: 'reviver', nivelMax: 4, mais: { fx: 'curar', n: 300 }, texto: 'Traga do seu Cemitério para o campo o Personagem mais forte de até 4 estrelas. Recupere 300 de Paciência.', fala: 'Levanta. A gente ainda não jantou.' },
    },
    mal: {
      Carlos: { id: 'etapa', nome: 'Etapa 32: A Risada', ico: '🦹', fx: 'enfraquecerTodos', n: 600, mais: { fx: 'danoTodos', n: 400 }, texto: 'Os Personagens do adversário perdem 600 de ATQ até o fim do turno, e ele perde 400 de Paciência.', fala: 'Etapa 32: a risada. Ha. Ha. Ha.' },
      Virna: { id: 'etiqueta', nome: 'Isso É Meu', ico: '🏷️', fx: 'emprestar', alvo: 'parenteAdv', texto: 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você.', fala: 'Está vendo a etiqueta? É meu.' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-heroi-carlos-capitao', Virna: 'carta-heroi-virna-guardia' },
    mal: { Carlos: 'carta-heroi-carlos-calda', Virna: 'carta-heroi-virna-madame' },
  },
  chefes: {
    bem: { Carlos: 'cidCarlosCapitao', Virna: 'cidVirnaGuardia' },
    mal: { Carlos: 'cidCarlosCalda', Virna: 'cidVirnaMadame' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'heroi', mundoRobos: 'heroi' },
  inicio: 'museu',
  capitulos: {
    // ---------- capítulo 1 ----------
    museu: {
      n: 1, cenario: 'heroi-museu', reserva: 'musica-gravadora', titulo: 'O Museu das Sobremesas', arte: 'carta-heroi-laser', campo: null,
      abertura: [
        'Russópolis, num futuro bem distante. O café da manhã é uma pílula, o almoço é outra, e o jantar é a mesma do almoço. No Museu das Sobremesas, embaixo de uma redoma, mora o último pudim do mundo.',
        'Meia-noite. O Venâncio, o vigia, está invisível, e por isso ninguém reparou que ele dormiu. {Vilao} desce do teto por uma corda, de cabeça para baixo, já com {C:o guardanapo no pescoço|V:a colher na mão}.',
        '"{C:É pela ciência. A ciência está com fome|V:Eu só vim buscar o que é meu}", explica {vilao}, girando na corda. {heroi} acende a lanterna na porta. O pudim treme um pouquinho. Pudim sempre treme.',
      ],
      falas: { bem: 'Devolve. Isso dá doze fatias.', mal: '{C:Dá uma. Eu fiz a conta.|V:Dá uma. A minha.}' },
      duelo: { evento: { fx: 'laser', nome: 'O Alarme Disparou', ico: '🚨', cada: 3, texto: 'Os lasers acendem. Quem tem mais Personagens no campo perde 400 de Paciência. Se der empate, cada um perde 200.' }, objetivos: ['sincro', 'reforco'],
        tema: { bem: { estilo: 'Ronda da noite: protege e chama ajuda.', poe: ['herLucymar', 'cidTampa', 'herSegundo'], tira: [] },
          mal: { estilo: 'Pé de meia: entra, vira e leva.', poe: ['cidAmoraSuspeita', 'cidLaser'], tira: [] } },
        reforco: { bem: ['cidLenta'], mal: [] }, paciencia: { mal: 1400 }, regra: 'Os holofotes começam apagados. O mal começa com 1400 de Paciência a mais (veio de corda e chegou descansado).' },
      bem: { vai: 'telhados', ganha: { bem: ['cidManchete'] }, texto: '{Heroi} corta a corda, e {vilao} cai em cima de uma torta de gesso do século vinte. A redoma rola pela janela e para no telhado do vizinho. Os dois olham para a janela. A janela só dá para um de cada vez.' },
      mal: { vai: 'metro', ganha: { mal: ['cidLaser'] }, texto: '{Vilao} sai pela porta da frente, com o pudim embaixo do braço, e ainda compra um chaveiro na lojinha. O último metrô da noite está fechando as portas. {heroi} chega correndo e entra pela metade.' },
    },
    // ---------- capítulo 2 ----------
    telhados: {
      n: 2, cenario: 'heroi-telhados', reserva: 'musica-condominio', titulo: 'Corrida nos Telhados', arte: 'carta-heroi-rasante', campo: null,
      abertura: [
        'Os telhados de Russópolis têm caixa-d\'água, antena e roupa no varal. {Vilao} corre pela beirada com a redoma nos braços. O pudim vai firme. {vilao}, nem tanto.',
        '{heroi} pula de um prédio para o outro e atravessa três varais. Chega do outro lado com uma ceroula na cabeça e toda a dignidade que sobrou.',
      ],
      falas: { bem: 'Para! Essa ceroula é de alguém!', mal: 'Combinou com a capa. Fica.' },
      duelo: { evento: { fx: 'vento', nome: 'Vento de Cobertura', ico: '🌬️', cada: 3, texto: 'O vento vira. O Personagem mais forte da mesa perde 500 de ATQ e o mais fraco ganha 500, até o fim do turno.' }, objetivos: ['direto', 'rapido'],
        tema: { bem: { estilo: 'Pé na telha: ataca por cima e não para.', poe: ['cidCarlosBicicleta', 'herRasante'], tira: [] },
          mal: { estilo: 'Fuga: desvia, volta e cansa.', poe: ['herVenancio', 'herDiscurso', 'cidSosia'], tira: ['cidZeneCofre'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { mal: ['herGataMae'] }, paciencia: { bem: 900 }, regra: 'A Gata Mãe já estava no telhado, dormindo na redoma: começa no campo do mal. O bem começa com 900 de Paciência a mais (a ceroula esquenta).' },
      bem: { vai: 'laboratorio', ganha: { bem: ['herGataMae'] }, texto: '{vilao} tropeça na Gata Mãe, que muda de lado na hora, e a redoma desce deslizando por uma calha, um toldo e uma janela de porão. Dentro do porão tem uma luz verde e um barulho de liquidificador. {heroi} conhece aquele barulho.' },
      mal: { vai: 'feira', ganha: { mal: ['herVenancio'] }, texto: '{Vilao} usa a ceroula de paraquedas e pousa no meio da feira, com o pudim intacto e trinta feirantes olhando. {heroi} desce pela escada. São dezoito andares.' },
    },
    metro: {
      n: 2, cenario: 'heroi-metro', reserva: 'espaco-maquinas', titulo: 'O Metrô sem Maquinista', arte: 'carta-heroi-pedro-metro', campo: null,
      abertura: [
        'O último metrô de Russópolis não tem maquinista desde que o maquinista descobriu isso. Ele corre, freia quando quer e anuncia as estações do ano: "próxima parada, outono".',
        '{Vilao} vai {C:sentado|V:sentada}, com o pudim no colo e o cinto do casaco passado em volta dele. {heroi} entra voando pelo vagão, segura na barra e fica na horizontal, como uma bandeira.',
      ],
      falas: { bem: 'Esse assento é preferencial!', mal: 'E eu prefiro. Qual é a dúvida?' },
      duelo: { evento: { fx: 'freio', nome: 'Freio de Emergência', ico: '🚇', cada: 3, texto: 'Alguém puxou a alavanca. Cada um compra 1 carta, e ninguém ataca neste turno.' }, objetivos: ['truques', 'golpeao'],
        tema: { bem: { estilo: 'Porta aberta: segura, protege e enche o vagão.', poe: ['cidPedroMetro', 'cidCabine', 'cidDupla'], tira: ['herLhama'] },
          mal: { estilo: 'Lugar marcado: etiqueta, prende e senta.', poe: ['cidCaldao', 'cidMascara'], tira: ['herGataMae'] } },
        reforco: { bem: ['cidPedroMetro'], mal: [] }, sinal: { bem: 1 }, regra: 'O bem já chegou apanhando da porta: começa com 1 luz acesa no Sinal.' },
      bem: { vai: 'feira', ganha: { bem: ['cidPedroMetro'] }, texto: 'O Pedro segura a porta na estação errada, e o pudim desce sozinho, escorregando pela plataforma. Sobe a escada rolante e sai no meio da feira. {vilao} aperta todos os botões. O metrô anuncia o inverno.' },
      mal: { vai: 'cofre', ganha: { mal: ['cidCaldao'] }, texto: '{Vilao} desce na Estação Banco Central e deposita o pudim no cofre mais seguro da cidade, com recibo. {heroi} passa direto e só consegue descer na primavera. Volta a pé, com pressa.' },
    },
    // ---------- capítulo 3 ----------
    laboratorio: {
      n: 3, cenario: 'herPorao', titulo: 'O Laboratório do Porão', arte: 'lugar-heroi-porao', campo: null,
      abertura: [
        'O laboratório fica embaixo de uma casa normal, com capacho e tudo. No meio dele tem uma máquina feita de geladeira e cano de cobre. Na placa: "Multiplicador de Sobremesa. Não testado. Nunca".',
        '{vilao} encaixa o pudim na máquina com muito cuidado e procura o botão. São quatrocentos botões. {heroi} cai pela janelinha, em cima da estante dos frascos, e quebra só os que tinham etiqueta.',
      ],
      falas: { bem: 'Não liga isso! Ninguém leu o manual!', mal: 'O manual foi a primeira coisa que ela multiplicou.' },
      duelo: { evento: { fx: 'frasco', nome: 'O Frasco sem Etiqueta', ico: '🧪', cada: 3, texto: 'O Personagem mais forte de cada lado bebe um gole. Pode ganhar 800 de ATQ ou perder 400, até o fim do turno.' }, objetivos: ['chefe', 'habilidade'],
        tema: { bem: { estilo: 'Ciência aplicada: experimenta e melhora.', poe: ['herSubstancia', 'herPorao', 'herCarlosRobo'], tira: ['cidMilenaLhamamovel'] },
          mal: { estilo: 'Produção em série: lata em cima de lata.', poe: ['cidMontagem', 'herPorao', 'herPlano'], tira: ['herCaique'] } },
        reforco: { bem: [], mal: [] }, paciencia: { mal: 500 }, regra: 'O porão tem duas saídas e nenhuma luz de emergência. O mal começa com 500 de Paciência a mais (conhece os degraus).' },
      bem: { vai: 'arranhaCeu', ganha: { bem: ['herSubstancia'] }, texto: 'A máquina engasga e, em vez de multiplicar o pudim, atira ele para cima. Ele sobe, sobe, e para na antena do prédio mais alto da cidade. Está começando a chover.' },
      mal: { vai: 'represa', ganha: { mal: ['cidMontagem'] }, texto: 'A máquina funciona, mas só com a calda. Ela sai pela porta, desce a rua, junta com a da outra rua e segue para a represa da cidade. {vilao} vai na frente, abrindo as torneiras.' },
    },
    feira: {
      n: 3, cenario: 'heroi-feira', reserva: 'herCidade', titulo: 'Briga na Feira', arte: 'carta-heroi-tia-rosely', campo: null,
      abertura: [
        'Na feira de Russópolis vende pílula sabor tomate, pílula sabor pastel e, na barraca da Tia Rosely, pastel. O fiscal finge que não vê, porque também quer um.',
        '{Vilao} sobe na banca de frutas com o pudim numa mão e {C:um megafone na outra|V:o cetro na outra}. {heroi} vem escorregando de barriga por cima das melancias. A Tia Bibia já está narrando.',
      ],
      falas: { bem: 'Desce da banca! A fruta é de quem trabalha!', mal: 'E o pudim é de quem está mais alto!' },
      duelo: { evento: { fx: 'pastel', nome: 'Pastel com o Óleo Quente', ico: '🥟', cada: 3, texto: 'Queima a língua, mas vale. Cada um perde 200 de Paciência e compra 1 carta.' }, objetivos: ['folga', 'sincro'],
        tema: { bem: { estilo: 'O bairro inteiro: gente, comida e cura.', poe: ['herRosely', 'herLanche', 'herGemeos'], tira: ['herPedroMega'] },
          mal: { estilo: 'Pechincha: cobra e não paga.', poe: ['cidConta', 'herTroco', 'cidMulta'], tira: [] } },
        reforco: { bem: [], mal: [] }, campoInicial: { bem: ['herRosely'], mal: ['cidVenancioDuble'] }, paciencia: { bem: 1500 }, sinal: { bem: 1 }, regra: 'A Tia Rosely começa no campo do bem, que tem 1500 de Paciência a mais (comeu pastel) e 1 luz acesa no Sinal. O Venâncio começa no do mal: já caiu em cima de duas barracas.' },
      bem: { vai: 'arranhaCeu', ganha: { bem: ['herRosely'] }, texto: 'Uma melancia bem mirada, e o pudim voa. Um pombo passa, pensa a mesma coisa que todo mundo e leva. O pombo mora no alto do arranha-céu. O tempo está fechando.' },
      mal: { vai: 'vulcao', ganha: { mal: ['cidConta'] }, texto: '{Vilao} foge numa caixa de tomate com rodinha, ladeira abaixo, até o limite da cidade. Lá tem um vulcão. Todo vilão tem um vulcão. Este é alugado.' },
    },
    cofre: {
      n: 3, cenario: 'heroi-cofre', reserva: 'espaco-camara', titulo: 'O Cofre do Banco Central', arte: 'carta-heroi-zene-cofre', campo: null,
      abertura: [
        'O cofre do Banco Central tem uma porta de nove toneladas, três senhas e o Tio Zenê, que entrou para guardar uma moeda em dois mil e pouco e ainda não saiu.',
        '{vilao} abraça o pudim em cima de uma montanha de sacos de dinheiro. {C:Está anotando tudo numa planilha|V:Já etiquetou metade}. A porta começa a fechar. {heroi} segura com as costas, e as nove toneladas reclamam.',
      ],
      falas: { bem: 'Sai daí antes que a porta feche!', mal: 'Fecha! Fecha que está ótimo aqui dentro!' },
      duelo: { evento: { fx: 'combinacao', nome: 'A Senha Mudou', ico: '🔐', cada: 3, texto: 'As gavetas abrem sozinhas. As 2 cartas do topo do baralho de cada um vão para o Cemitério. Quem achar um Personagem entre elas recupera 400 de Paciência.' }, objetivos: ['golpeao', 'apagado'],
        tema: { bem: { estilo: 'Resgate: traz de volta e segura a porta.', poe: ['cidPedroMetro', 'herPedroMega', 'cidBoneco'], tira: ['cidMilenaLhamamovel'] },
          mal: { estilo: 'Conta remunerada: rende enquanto apanha.', poe: ['herTroco', 'cidMontagem'], tira: [] } },
        reforco: { bem: ['cidBoneco'], mal: [] }, campoInicial: { bem: ['cidPedroMetro'], mal: ['cidZeneCofre'] }, paciencia: { bem: 300 }, regra: 'O Tio Zenê já está lá dentro: começa no campo do mal. O Pedro ajuda a segurar a porta: começa no campo do bem, que tem 300 de Paciência a mais (almoçou).' },
      bem: { vai: 'represa', ganha: { bem: ['cidBoneco'] }, texto: '{Heroi} puxa {vilao} pelo pé, e saem os dois, o pudim e o Tio Zenê, que volta correndo para dentro. Lá fora a rua está grudando. Alguém abriu a represa de calda, e o pudim já vai boiando.' },
      mal: { vai: 'vulcao', ganha: { mal: ['cidZeneCofre'] }, texto: 'A porta fecha com {heroi} do lado de fora. {vilao} sai pelo túnel dos fundos, que todo cofre decente tem, e vai parar num vulcão. Tem elevador, estacionamento e vista.' },
    },
    // ---------- capítulo 4 ----------
    arranhaCeu: {
      n: 4, cenario: 'heroi-arranhaCeu', reserva: 'musica-apagao', final: true, titulo: 'No Alto do Arranha-Céu', arte: 'lugar-heroi-cidade', campo: null,
      abertura: [
        'O prédio mais alto de Russópolis tem cento e onze andares, e o elevador só vai até o cem. Chove, venta e troveja, porque é o último capítulo e a cidade sabe disso.',
        '{vilao} está na ponta de uma gárgula, com o pudim erguido contra os raios. {heroi} aparece na outra ponta do terraço, sem fôlego e com a capa encharcada. Os dois têm uma frase pronta. Os dois esquecem.',
      ],
      falas: { bem: 'Fatias iguais. Eu trouxe a régua.', mal: '{C:Etapa quarenta e sete: comer!|V:Uma colherada. Das grandes.}' },
      duelo: { evento: { fx: 'raio', nome: 'O Raio Procura o Mais Alto', ico: '⚡', cada: 3, texto: 'O Personagem com mais estrelas no campo perde 1000 de ATQ até o fim do turno. Se tiver empate, todos os empatados perdem.' }, objetivos: ['reforco', 'chefe'],
        tema: { bem: { estilo: 'A cidade olhando: chama todo mundo e sobe junto.', poe: ['cidSinal', 'herCidade'], tira: [] },
          mal: { estilo: 'Última etapa: tudo de uma vez.', poe: ['herCidade', 'cidLata', 'cidSosia'], tira: ['cidAmoraSuspeita'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { mal: ['cidVenancioDuble'] }, paciencia: { mal: 1000 }, regra: 'Cento e onze andares de escada: o mal começa com 1000 de Paciência a mais (subiu de zepelim) e com o Venâncio no campo (veio pendurado).' },
      bem: { fim: 'fatiasIguais' },
      mal: { fim: 'colherada' },
    },
    represa: {
      n: 4, cenario: 'heroi-represa', reserva: 'espaco-nebulosa', final: true, titulo: 'A Represa de Calda', arte: 'carta-heroi-caldao', campo: null,
      abertura: [
        'Atrás do muro da represa não tem água. Tem calda, dourada, morna e até a borda. A cidade fica logo ali embaixo, e ninguém lá tem bota para isso.',
        '{vilao} põe as duas mãos na roda da válvula. O pudim boia no meio do lago, tranquilo, em casa. {heroi} chega surfando numa casca de coco e quase não erra o muro.',
      ],
      falas: { bem: 'Fecha essa válvula! A cidade vai virar cobertura!', mal: 'É o bairro mais doce que já existiu. De nada.' },
      duelo: { evento: { fx: 'calda', nome: 'A Onda de Calda', ico: '🌊', cada: 3, texto: 'A onda traz de volta o que tinha afundado. Cada um recupera 100 de Paciência por Personagem no próprio Cemitério (até 800).' }, objetivos: ['folga', 'direto'],
        tema: { bem: { estilo: 'Mutirão de rodo: resiste e volta.', poe: ['cidMilenaLhamamovel', 'herCarlotinho', 'cidFatia'], tira: ['herAmora'] },
          mal: { estilo: 'Tudo grudando: prende e afunda.', poe: ['cidCaldao', 'herJaula', 'herGataMae'], tira: ['herVenancio'] } },
        reforco: { bem: [], mal: ['cidCaldao', 'herPedro', 'herMilena'] }, maoInicial: { mal: ['cidCaldao'] }, paciencia: { mal: 1300 }, sinal: { bem: 1, mal: 1 }, regra: 'As sirenes já tocaram: os dois começam com 1 luz acesa no Sinal. O mal começa com 1300 de Paciência a mais (tem bota) e com Pisou na Calda na mão, além das 5 cartas.' },
      bem: { fim: 'cidadeDoce' },
      mal: { fim: 'enchente' },
    },
    vulcao: {
      n: 4, cenario: 'heroi-vulcao', reserva: 'historia-covil', final: true, titulo: 'O Vulcão Alugado', arte: 'carta-heroi-carlos-plano', campo: null,
      abertura: [
        'O esconderijo fica dentro de um vulcão, com passarela de metal, cadeira giratória e uma placa na entrada: "Aluga-se. Bem localizado. Quente". O aluguel vence hoje.',
        '{vilao} gira a cadeira devagar, com o pudim no colo, fazendo carinho nele. {heroi} sai do duto de ventilação, com fuligem até a orelha. O vulcão arrota. Os três fingem que não ouviram.',
      ],
      falas: { bem: 'Acabou. E você está fazendo carinho num pudim.', mal: 'Fala baixo. Ele acabou de dormir.' },
      duelo: { evento: { fx: 'lava', nome: 'O Vulcão Arrotou', ico: '🌋', cada: 3, texto: 'Sobe um bafo quente. Cada um perde 300 de Paciência e acende 1 luz do próprio Sinal.' }, objetivos: ['habilidade', 'reforco'],
        tema: { bem: { estilo: 'Cavalaria: apanha, chama e volta com todo mundo.', poe: ['cidSinal', 'herPedroMega', 'cidDupla'], tira: ['herLhama'] },
          mal: { estilo: 'Em casa: alçapão, capanga e discurso.', poe: ['cidAlcapao', 'herDiscurso', 'cidMontagem'], tira: ['herCaique'] } },
        reforco: { bem: [], mal: ['cidAlcapao'] }, regra: 'O calor é igual para os dois, e o aluguel também vai ser.' },
      bem: { fim: 'receita' },
      mal: { fim: 'pudimGigante' },
    },
  },
  finais: {
    fatiasIguais: { titulo: 'Em Partes Iguais', arte: 'carta-heroi-fatia', texto: 'A chuva para. {Heroi} abre a régua em cima de uma mesinha, mede três vezes e corta. {vilao} confere com outra régua. Está certo. Os dois comem em silêncio, olhando o sol nascer em cima da cidade. É só uma fatia. É a melhor coisa que já aconteceu no futuro.' },
    colherada: { titulo: 'Uma Colherada Só', arte: 'carta-heroi-colher', texto: '{Vilao} fecha os olhos e come tudo em uma colherada. O raio cai, o trovão cai, e uma lágrima também. {heroi} fica com o prato, que ainda tem um pouquinho de calda na borda. {vilao} olha, pensa, e empresta a colher. Emprestar não é dividir.' },
    cidadeDoce: { titulo: 'A Cidade Mais Doce do Mundo', arte: 'carta-heroi-lanche', texto: '{Heroi} fecha a válvula com meio palmo de sobra. A calda que desceu dá na canela, e a cidade inteira sai de casa com pão na mão. Pela primeira vez em cem anos, ninguém toma a pílula do almoço. {vilao} é {C:condenado|V:condenada} a passar o rodo na avenida. Lambe o rodo quando ninguém vê.' },
    enchente: { titulo: 'Russópolis, a Veneza do Caramelo', arte: 'carta-heroi-caldao', texto: 'A calda sobe até o segundo andar e fica. {Vilao} passa de gôndola, remando com a colher, e cobra passagem. O turismo cresce muito. {heroi} acena de cima de um telhado, com calda até o joelho, esperando a próxima gôndola, que é da mesma empresa.' },
    receita: { titulo: 'A Receita no Verso', arte: 'carta-heroi-manchete', texto: 'Embaixo do pudim tinha um papelzinho dobrado: a receita. Três ovos, uma lata de leite condensado e paciência. {Heroi} mexe a panela no fogão de lava, e {vilao} quebra os ovos com um cuidado que ninguém conhecia. No fim do dia tem quarenta pudins na prateleira. O último pudim deixou de ser o último.' },
    pudimGigante: { titulo: 'O Pudim do Tamanho de um Estádio', arte: 'carta-heroi-carlos-calda', texto: 'O calor do vulcão fez o que nenhuma máquina conseguiu: o pudim cresceu. Cresceu até passar dos prédios e tremer com o vento. {Vilao} finca uma bandeirinha no topo e declara independência. Lá embaixo, {heroi} olha para cima, respira fundo e tira do bolso uma colherzinha. Vai levar um tempo.' },
  },
};
{
  const C = window.CAMPANHAS.heroi;
  C.montar = window.montarBaralho;
  // enquanto a pintura do lugar não existe, entra a reserva; o mesmo para o retrato e a arte de cada capítulo
  const tem = id => (window.CAMPOS_SITE || []).includes(id) || (window.CAMPOS_PC || []).includes(id);
  if (window.CAMPOS_SITE) for (const K of Object.values(C.capitulos)) if (K.reserva && !tem(K.cenario)) K.cenario = K.reserva;
  const arte = n => { const A = window.ARTES_SITE; if (!A || A.includes(n)) return n; const c = Object.values({ ...window.CARTAS, ...window.SINCROS }).find(x => Array.isArray(x.foto) && x.foto[0] === n); return c ? c.foto.find(f => A.includes(f)) || n : n; };
  for (const L of Object.values(C.retratos)) for (const q in L) L[q] = arte(L[q]);
  for (const K of [...Object.values(C.capitulos), ...Object.values(C.finais)]) K.arte = arte(K.arte);
}
