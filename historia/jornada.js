/* v179 · A JORNADA: o que liga as três campanhas numa história só (pedido do Carlos, 27/12/2026).
   v180 · A LENDA: em toda era o Carlos e a Virna ressurgem, um do lado do bem e o outro do lado do mal, brigando por uma relíquia (que é sempre uma
   briga de domingo: a senha do wi-fi, o controle do ar, a última música, o último pudim). Não existe última era: para entrar uma nova, ponha o id dela em
   "ordem", o nome em "mundos", as três casas em "casas" e a passagem a partir da era anterior em "passagens". O resto se ajusta sozinho.
   Aqui ficam só os textos e os dados: o tabuleiro (onde fica cada casa), as casas do caminho (uma escolha entre um capítulo e outro), as passagens de um
   mundo para o outro e o epílogo. Quem desenha e conduz é o historia.js.
   Marcas nos textos, as mesmas das campanhas: {heroi} {vilao} {Heroi} {Vilao} {C:texto|V:texto}.
   Efeito das casas (soma no próximo duelo, ver montarDuelo): { pac: n, quem } e { mao: 'id da carta', quem }, com quem = todos, venceu, perdeu, bem ou mal
   (venceu e perdeu olham para o último duelo). */
window.JORNADA = {
  titulo: 'A Lenda do Domingo',
  resumo: 'Em toda era, os dois ressurgem: um do lado do bem, o outro do lado do mal, e uma relíquia no meio. Muda o mundo e muda a roupa. A teimosia é a mesma.',
  ordem: ['fantasia', 'espaco', 'musica', 'heroi', 'ninja'],
  proxima: 'Toda era acaba, e sempre vem outra. A próxima ainda não foi contada.',
  mundos: {
    fantasia: { nome: 'O Reino', era: 'Primeira era', reliquia: 'A Senha', des: 'pergaminho' },
    espaco: { nome: 'A Nave', era: 'Segunda era', reliquia: 'O Controle', des: 'controle' },
    musica: { nome: 'A Turnê', era: 'Terceira era', reliquia: 'O Microfone', des: 'microfone' },
    heroi: { nome: 'Russópolis', era: 'Quarta era', reliquia: 'O Último Pudim', des: 'pudim' },
    ninja: { nome: 'A Vila do Cafezinho', era: 'Quinta era', reliquia: 'O Bule', des: 'bule' },
  },
  // o lugar de cada capítulo no tabuleiro, em % (largura, altura)
  lugar: { 1: [[12, 48]], 2: [[35, 27], [35, 69]], 3: [[58, 16], [58, 47], [58, 78]], 4: [[81, 16], [81, 47], [81, 78]] },

  prologo: [
    { bg: 'varanda', rostos: ['vitoria', 'vitoria'], titulo: 'Domingo, sete da noite', texto: 'A família inteira já jantou. Na mesa ficaram o Carlos, a Virna e a briga de todo domingo: quem sabe a senha do wi-fi, quem manda no ar-condicionado e quem escolhe a última música.' },
    { bg: 'varanda', rostos: ['susto', 'susto'], titulo: 'Domingo, sete e um', texto: 'No fundo do armário apareceu um tabuleiro antigo, sem caixa e sem instruções. Os dois põem a mão nele ao mesmo tempo, porque ninguém ia deixar o outro começar.' },
    { bg: 'varanda', fenda: 'historia-taverna', titulo: 'O tabuleiro puxa de volta', texto: 'O tabuleiro se abre no meio e puxa os dois para dentro. Lá dentro a briga é bem mais velha do que eles pensavam: em toda era, alguém guarda uma relíquia e alguém quer tomar. Quem voltar com mais relíquias manda no domingo.' },
  ],

  /* As casas do caminho: uma entre cada capítulo e o seguinte. A escolha vale para o próximo duelo. */
  casas: {
    fantasia: [
      { ico: 'panela', titulo: 'A Panela no Meio da Estrada', texto: 'A Tia Rosely montou um fogareiro na beira da estrada. Tem caldo para um ou para os dois, e ela só serve depois que alguém decidir.',
        a: { nome: 'Caldo para quem apanhou', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'O caldo levanta qualquer um. Até o orgulho volta para o lugar.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Caldo para todo mundo', texto: 'Os dois começam o próximo duelo com 500 de Paciência a mais.', depois: 'Os dois comem em silêncio, cada um olhando para a colher do outro.', ef: [{ pac: 500, quem: 'todos' }] } },
      { ico: 'mapa', titulo: 'A Placa com Duas Setas', texto: 'Uma placa torta aponta dois caminhos para o mesmo lugar. Embaixo, alguém escreveu a carvão: "os dois demoram".',
        a: { nome: 'O caminho com mapa', texto: 'Os dois começam o próximo duelo com O Mapa Rabiscado na mão, além das 5 cartas.', depois: 'Metade do mapa é mancha de café. A outra metade está certa.', ef: [{ mao: 'histMapa', quem: 'todos' }] },
        b: { nome: 'O caminho da taverna', texto: 'Quem perdeu o último duelo começa o próximo com O Cardápio da Taverna na mão, além das 5 cartas.', depois: 'É mais longe, mas ninguém chega com fome.', ef: [{ mao: 'histCardapio', quem: 'perdeu' }] } },
      { ico: 'barril', titulo: 'A Última Noite antes da Torre', texto: 'Acampamento, fogueira e dois sacos de dormir, um de cada lado. O Good End oferece uma bênção da guilda. Uma só, porque a segunda é paga.',
        a: { nome: 'Dividir a bênção', texto: 'Os dois começam o próximo duelo com Bênção da Guilda na mão, além das 5 cartas.', depois: 'A bênção sai pela metade para cada um. O Good End cobra inteira.', ef: [{ mao: 'histBencao', quem: 'todos' }] },
        b: { nome: 'Dormir mais cedo', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Quem apanhou dormiu melhor. Quem venceu ficou acordado, comemorando.', ef: [{ pac: 1000, quem: 'perdeu' }] } },
    ],
    espaco: [
      { ico: 'maquina', titulo: 'A Máquina de Lanches do Corredor', texto: 'A máquina engoliu a ficha e não soltou nada. Dá para chutar ou dá para reclamar no rádio com o Paulo Solares.',
        a: { nome: 'Chutar a máquina', texto: 'Os dois começam o próximo duelo com A Máquina de Lanches na mão, além das 5 cartas.', depois: 'Caiu um lanche para cada lado. Ninguém vai contar para o Paulo.', ef: [{ mao: 'naveMaquina', quem: 'todos' }] },
        b: { nome: 'Reclamar no rádio', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'O Paulo pede desculpa por quarenta minutos. Descansa os ouvidos de quem só ficou escutando.', ef: [{ pac: 800, quem: 'perdeu' }] } },
      { ico: 'pilha', titulo: 'Sucata na Rota', texto: 'Um container à deriva bate de leve no casco. Lá dentro tem pilha usada, um sofá e um rádio que ainda chia.',
        a: { nome: 'Ficar com as pilhas', texto: 'Quem perdeu o último duelo começa o próximo com As Pilhas do Controle na mão, além das 5 cartas.', depois: 'São pilhas usadas, mas com fé ainda dão para um duelo.', ef: [{ mao: 'navePilhas', quem: 'perdeu' }] },
        b: { nome: 'Sentar no sofá', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Cabem dois, um em cada ponta, sem encostar o braço.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'xicara', titulo: 'O Café do Carlotinho', texto: 'Seis em ponto. O Carlotinho traz café para os dois lados da briga e deixa a porta aberta, como sempre.',
        a: { nome: 'Tomar o café', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Estava frio. Mas foi com carinho.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Fechar a porta', texto: 'Os dois começam o próximo duelo com Apertem os Cintos na mão, além das 5 cartas.', depois: 'A porta fecha, a pressão volta e todo mundo senta.', ef: [{ mao: 'naveCinto', quem: 'todos' }] } },
    ],
    musica: [
      { ico: 'sanduiche', titulo: 'O Posto da Estrada', texto: 'A van para vinte minutos. Dá para comer alguma coisa ou para ensaiar no estacionamento, entre dois caminhões.',
        a: { nome: 'Comer', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'O sanduíche era de anteontem, mas resolveu.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Ensaiar', texto: 'Os dois começam o próximo duelo com Canta Comigo! na mão, além das 5 cartas.', depois: 'Os caminhoneiros aplaudiram os dois. Isso não ajudou em nada.', ef: [{ mao: 'bandaCoro', quem: 'todos' }] } },
      { ico: 'vinil', titulo: 'A Loja de Discos', texto: 'Uma loja aberta às onze da noite. O dono só vende para quem souber cantar o lado B.',
        a: { nome: 'Levar o disco', texto: 'Quem perdeu o último duelo começa o próximo com Um, Dois, Três e... na mão, além das 5 cartas.', depois: 'O lado B era melhor que o lado A. É sempre assim.', ef: [{ mao: 'bandaContagem', quem: 'perdeu' }] },
        b: { nome: 'Só ouvir', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Três minutos sem ninguém disputar nada. Recorde da turnê.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'cadeira', titulo: 'Cinco Minutos para Entrar', texto: 'Alguém bate na porta: "Cinco minutos!". Dá tempo de uma coisa só.',
        a: { nome: 'Respirar fundo', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Inspira, expira e esquece o que o outro disse na van.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Afinar tudo', texto: 'Os dois começam o próximo duelo com A Última Música na mão, além das 5 cartas.', depois: 'Tudo afinado, menos os ânimos.', ef: [{ mao: 'bandaUltima', quem: 'todos' }] } },
    ],
    heroi: [
      { ico: 'pastel', titulo: 'A Barraca do Pastel', texto: 'Perseguição também dá fome. A Tia Rosely montou a barraca no único telhado plano da cidade, e o óleo já está quente.',
        a: { nome: 'Pastel para quem apanhou', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Queimou a língua. Mesmo assim, melhorou.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Pastel para os dois', texto: 'Os dois começam o próximo duelo com 500 de Paciência a mais.', depois: 'Trégua de quatro mordidas. Um pediu queijo, o outro pediu queijo também e ficou irritado com isso.', ef: [{ pac: 500, quem: 'todos' }] } },
      { ico: 'gibi', titulo: 'A Banca de Jornal', texto: 'O jornal da tarde já saiu com a briga da manhã. O jornaleiro só tem mais um exemplar, e uma máscara que sobrou do carnaval.',
        a: { nome: 'Comprar o jornal', texto: 'Os dois começam o próximo duelo com Saiu na Primeira Página na mão, além das 5 cartas.', depois: 'A foto pegou os dois de costas. Cada um jura que é o da esquerda.', ef: [{ mao: 'cidManchete', quem: 'todos' }] },
        b: { nome: 'Levar a máscara', texto: 'Quem perdeu o último duelo começa o próximo com Cadê Minha Máscara? na mão, além das 5 cartas.', depois: 'Era de coelho. Serviu.', ef: [{ mao: 'cidMascara', quem: 'perdeu' }] } },
      { ico: 'holofote', titulo: 'O Holofote da Varanda', texto: 'A Dona Lucymar deixou o holofote aceso a noite toda, apontado para o céu. Tem um banquinho do lado e um bilhete: "descansem ou chamem ajuda, mas apaguem a luz".',
        a: { nome: 'Descansar no banquinho', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Cochilou de capa e tudo. Acordou com a capa do avesso.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Chamar ajuda', texto: 'Os dois começam o próximo duelo com O Sinal no Céu na mão, além das 5 cartas.', depois: 'A ajuda veio para os dois lados. Ninguém apagou a luz.', ef: [{ mao: 'cidSinal', quem: 'todos' }] } },
    ],
    ninja: [
      { ico: 'tigela', titulo: 'O Balcão da Tia Rosely', texto: 'O balcão tem dois bancos e uma panela que não para. A Tia Rosely pergunta quem está com mais fome. Ninguém admite.',
        a: { nome: 'Lámen para quem apanhou', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Tomou o caldo direto da tigela. Ninguém julgou.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Lámen em dobro', texto: 'Os dois começam o próximo duelo com Lámen em Dobro na mão, além das 5 cartas.', depois: 'Cada um pediu para viagem. A embalagem é a mesma, e agora ninguém sabe qual é de quem.', ef: [{ mao: 'ninLamen', quem: 'todos' }] } },
      { ico: 'pergaminho', titulo: 'A Biblioteca Aberta', texto: 'A porta da biblioteca de pergaminhos ficou destrancada. Dá tempo de levar um, ou de tirar um cochilo entre as estantes, que é o que todo mundo faz.',
        a: { nome: 'Levar um pergaminho', texto: 'Quem perdeu o último duelo começa o próximo com O Pergaminho Secreto na mão, além das 5 cartas.', depois: 'Tinha uma receita de bolo do outro lado. Também ajudou.', ef: [{ mao: 'ninPergaminho', quem: 'perdeu' }] },
        b: { nome: 'Cochilar', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Um roncou, e o outro disse que não. O pergaminho em cima do rosto era o mesmo.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'xicarinha', titulo: 'A Última Xícara antes da Subida', texto: 'No pé da montanha tem um banco de pedra, uma chaleira velha e uma xícara só. Está limpa. Alguém deixou de propósito.',
        a: { nome: 'Dar a xícara para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Bebeu devagar, olhando a montanha. Devolveu a xícara. Isso surpreendeu os dois.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Um gole para cada um', texto: 'Os dois começam o próximo duelo com Café Dobrado na mão, além das 5 cartas.', depois: 'Era forte. Os dois subiram a montanha conversando muito rápido.', ef: [{ mao: 'vilaDobrado', quem: 'todos' }] } },
    ],
  },

  /* De um mundo para o outro. Cada passagem tem duas versões, conforme quem venceu o último duelo do mundo que ficou para trás. */
  passagens: {
    fantasia: {
      bem: [
        { bg: 'historia-trono', corpos: ['susto', 'susto'], titulo: 'A Senha tinha um segredo', texto: '{heroi} guarda a Senha. No verso do pergaminho, em letra miúda, havia mais uma linha: "Válida só nesta era". O chão de Russas estala bem embaixo dos dois.' },
        { bg: 'historia-trono', fenda: 'espaco-ponte', cair: true, titulo: 'A fenda', texto: 'O chão se abre. {heroi} estende a mão, {vilao} segura, e os dois caem juntos, ainda discutindo de quem foi a culpa.' },
        { bg: 'historia-estrada', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'Russas teve internet, sossego e domingo sem duelo. Mil anos. Dois mil. As lhamas aprenderam a ler, e a história da Senha virou canção de ninar.' },
        { bg: 'espaco-ponte', corpos: ['ataque', 'ataque'], mundo: 'espaco', titulo: 'Num futuro distante', texto: 'Longe da Terra, numa nave que obedece a quem segura o controle do ar, os dois acordam com outra roupa e a mesma teimosia. O bem e o mal ressurgem.' },
      ],
      mal: [
        { bg: 'historia-torre-sombria', corpos: ['susto', 'susto'], titulo: 'A Senha tinha um segredo', texto: '{vilao} guarda a Senha. No verso do pergaminho, em letra miúda, havia mais uma linha: "Válida só nesta era". O chão de Russas estala bem embaixo dos dois.' },
        { bg: 'historia-torre-sombria', fenda: 'espaco-ponte', cair: true, titulo: 'A fenda', texto: 'O chão se abre. {vilao} não solta a Senha, {heroi} não solta {vilao}, e os dois caem juntos, ainda discutindo de quem foi a culpa.' },
        { bg: 'historia-masmorra', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'Russas ficou offline. Mil anos. Dois mil. A tela de carregamento virou bandeira, e as crianças perguntavam aos avós como era o tal do sinal.' },
        { bg: 'espaco-ponte', corpos: ['ataque', 'ataque'], mundo: 'espaco', titulo: 'Num futuro distante', texto: 'Longe da Terra, numa nave que obedece a quem segura o controle do ar, os dois acordam com outra roupa e a mesma teimosia. O bem e o mal ressurgem.' },
      ],
    },
    espaco: {
      bem: [
        { bg: 'espaco-comando', corpos: ['susto', 'susto'], titulo: 'Um botão que ninguém tinha apertado', texto: '{heroi} guarda o Controle. Só então vê, embaixo da tampinha das pilhas, um botão sem nome. {vilao} diz para não apertar, e por isso {heroi} aperta.' },
        { bg: 'espaco-buraco', fenda: 'musica-garagem', cair: true, titulo: 'A nave dá ré no tempo', texto: 'As estrelas correm ao contrário, os pratos voltam para o armário e a Nave Família cai de costas dentro da fenda, com os dois agarrados no mesmo cinto.' },
        { bg: 'espaco-nebulosa', era: 'paz', titulo: 'E as eras passaram ao contrário, em paz', texto: 'Dois mil anos de volta, sem pressa e com vinte e três graus o caminho todo. A fenda só parou quando ouviu alguém afinando um violão.' },
        { bg: 'musica-garagem', corpos: ['ataque', 'ataque'], mundo: 'musica', titulo: 'Uma garagem, numa véspera de show', texto: 'A nave pousa entre a bicicleta e a máquina de lavar. Ninguém repara, porque a banda está ensaiando. No centro da garagem, a última relíquia: um microfone.' },
      ],
      mal: [
        { bg: 'espaco-posse', corpos: ['susto', 'susto'], titulo: 'Um botão que ninguém tinha apertado', texto: '{vilao} guarda o Controle. Só então vê, embaixo da tampinha das pilhas, um botão sem nome. {heroi} diz para não apertar, e por isso {vilao} aperta.' },
        { bg: 'espaco-buraco', fenda: 'musica-garagem', cair: true, titulo: 'A nave dá ré no tempo', texto: 'As estrelas correm ao contrário, os pratos voltam para o armário e a Nave Família cai de costas dentro da fenda, com os dois agarrados no mesmo cinto.' },
        { bg: 'espaco-buraco', era: 'trevas', titulo: 'E as eras passaram ao contrário, em trevas', texto: 'Dois mil anos de volta, no escuro e {C:suando|V:batendo o queixo} o caminho todo. A fenda só parou quando ouviu alguém afinando um violão.' },
        { bg: 'musica-garagem', corpos: ['ataque', 'ataque'], mundo: 'musica', titulo: 'Uma garagem, numa véspera de show', texto: 'A nave pousa entre a bicicleta e a máquina de lavar. Ninguém repara, porque a banda está ensaiando. No centro da garagem, a última relíquia: um microfone.' },
      ],
    },
    musica: {
      bem: [
        { bg: 'musica-palco', corpos: ['susto', 'susto'], titulo: 'A nota que não parava', texto: '{heroi} guarda o Microfone, e a última nota continua sozinha no ar, cada vez mais aguda. A praça tapa os ouvidos. O palco racha bem no meio.' },
        { bg: 'musica-palco', fenda: 'herCidade', cair: true, titulo: 'A fenda, de novo', texto: '{vilao} diz que foi afinação. {heroi} diz que foi o cabo. Os dois caem juntos, e desta vez já sabem o caminho.' },
        { bg: 'praia', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'A música virou lei, o domingo virou feriado e a van virou monumento. A paz foi tão comprida que ninguém mais lembrava para que servia um herói.' },
        { bg: 'herCidade', corpos: ['ataque', 'ataque'], mundo: 'heroi', titulo: 'Num futuro bem distante', texto: 'Russópolis, a cidade dos prédios sem fim. Ali se come em pílula, e só sobrou um pudim no mundo, guardado num museu. O alarme toca. O bem e o mal ressurgem, agora de capa.' },
      ],
      mal: [
        { bg: 'musica-apagao', corpos: ['susto', 'susto'], titulo: 'A nota que não parava', texto: '{vilao} guarda o Microfone, e a última nota continua sozinha no ar, cada vez mais aguda. As janelas tremem. O chão racha bem no meio.' },
        { bg: 'musica-apagao', fenda: 'herCidade', cair: true, titulo: 'A fenda, de novo', texto: '{vilao} não larga o Microfone nem caindo. {heroi} segura o fio, por segurança. Os dois já sabem o caminho.' },
        { bg: 'musica-condominio', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'O show não acabou nunca. Ninguém dormiu, ninguém cozinhou e as receitas se perderam uma por uma. A última a sumir foi a do pudim.' },
        { bg: 'herCidade', corpos: ['ataque', 'ataque'], mundo: 'heroi', titulo: 'Num futuro bem distante', texto: 'Russópolis, a cidade dos prédios sem fim. Ali se come em pílula, e só sobrou um pudim no mundo, guardado num museu. O alarme toca. O bem e o mal ressurgem, agora de capa.' },
      ],
    },
    heroi: {
      bem: [
        { bg: 'herCidade', corpos: ['susto', 'susto'], titulo: 'O cheiro que veio do prato', texto: '{heroi} raspa o prato, e embaixo da última gota de calda aparece uma rachadura fininha. Dela sobe um cheiro que ninguém em Russópolis conhecia: café passado na hora.' },
        { bg: 'herCidade', fenda: 'ninVila', cair: true, titulo: 'A fenda, com licença', texto: 'Depois da sobremesa vem o café. Isso é mais velho que qualquer era. {vilao} pula primeiro, {heroi} pula junto, e nenhum dos dois finge que foi sem querer.' },
        { bg: 'praia', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'Os prédios viraram morro, e o morro virou mata. A cidade desligou os despertadores, e o povo subiu a serra devagar, levando só uma muda de roupa, um coador e a receita do pudim.' },
        { bg: 'ninVila', corpos: ['ataque', 'ataque'], mundo: 'ninja', titulo: 'Num futuro tão distante que parece antigamente', texto: 'Atrás da terceira montanha, numa vila que não está em mapa nenhum, um bule de ferro nunca esvazia. Uma tábua range às três da manhã. O bem e o mal ressurgem, agora na ponta do pé.' },
      ],
      mal: [
        { bg: 'heroi-arranhaCeu', corpos: ['susto', 'susto'], titulo: 'O cheiro que veio do prato', texto: '{vilao} raspa o prato, e embaixo da última gota de calda aparece uma rachadura fininha. Dela sobe um cheiro que ninguém em Russópolis conhecia: café passado na hora.' },
        { bg: 'heroi-arranhaCeu', fenda: 'ninVila', cair: true, titulo: 'A fenda, com licença', texto: 'Depois da sobremesa vem o café. Isso é mais velho que qualquer era. {vilao} pula primeiro, {heroi} pula junto, e nenhum dos dois finge que foi sem querer.' },
        { bg: 'heroi-telhados', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'Sem pudim para dividir, a cidade foi ficando sem assunto, depois sem luz, depois sem ninguém. Os últimos moradores subiram a serra no escuro, um segurando na capa do outro.' },
        { bg: 'ninVila', corpos: ['ataque', 'ataque'], mundo: 'ninja', titulo: 'Num futuro tão distante que parece antigamente', texto: 'Atrás da terceira montanha, numa vila que não está em mapa nenhum, um bule de ferro nunca esvazia. Uma tábua range às três da manhã. O bem e o mal ressurgem, agora na ponta do pé.' },
      ],
    },
  },

  /* O fim por enquanto (aparece depois da última era que existe). {ganhou} e {perdeu} = quem ficou com mais e com menos relíquias; {mais} e {menos} = quantas.
     todas: um dos dois levou tudo; maioria: um ficou na frente; empate: a mesma quantia. */
  epilogo: {
    volta: { bg: 'ninVila', fenda: 'varanda', cair: true, titulo: 'O caminho de casa', texto: 'A última xícara fica vazia, e a fenda se abre uma vez mais. Do outro lado tem uma mesa posta, um tabuleiro e o cheiro do café.' },
    todas: { titulo: '{mais} a zero', texto: '{ganhou} volta com todas as relíquias e senta na cadeira boa. {perdeu} pede revanche antes de tirar o casaco. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    maioria: { titulo: '{mais} a {menos}', texto: '{ganhou} volta com mais relíquias e manda no domingo. {perdeu} volta com menos, mas com a que mais queria, e não empresta. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    empate: { titulo: '{mais} a {menos}', texto: 'Empate. Os dois mandam no domingo ao mesmo tempo, o que é a mesma coisa que ninguém mandar. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    fecho: [
      { bg: 'varanda', era: 'paz', titulo: 'E assim termina esta parte da lenda', texto: 'O tabuleiro se dobra sozinho e volta para o fundo do armário. Mas desta vez ficou uma casa em branco, depois da última.' },
      { bg: 'espaco-nebulosa', era: 'paz', titulo: 'Porque toda era acaba', texto: 'E, em algum lugar muito longe ou muito antes, já tem alguém guardando uma relíquia e alguém querendo tomar. Num outro domingo, eles ressurgem.' },
    ],
  },
};
