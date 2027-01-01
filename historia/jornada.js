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
  ordem: ['fantasia', 'espaco', 'musica', 'heroi', 'ninja', 'mar', 'oeste', 'neve', 'pedra', 'olimpo'],
  proxima: 'Toda era acaba, e sempre vem outra. A próxima ainda não foi contada.',
  mundos: {
    fantasia: { nome: 'O Reino', era: 'Primeira era', reliquia: 'A Senha', des: 'pergaminho' },
    espaco: { nome: 'A Nave', era: 'Segunda era', reliquia: 'O Controle', des: 'controle' },
    musica: { nome: 'A Turnê', era: 'Terceira era', reliquia: 'O Microfone', des: 'microfone' },
    heroi: { nome: 'Russópolis', era: 'Quarta era', reliquia: 'O Último Pudim', des: 'pudim' },
    ninja: { nome: 'A Vila do Cafezinho', era: 'Quinta era', reliquia: 'O Bule', des: 'bule' },
    mar: { nome: 'O Mar de Domingo', era: 'Sexta era', reliquia: 'O Pote de Sorvete', des: 'potesorvete' },
    oeste: { nome: 'O Oeste do Meio-Dia', era: 'Sétima era', reliquia: 'A Última Rede', des: 'redesombra' },
    neve: { nome: 'O Inverno de Cem Domingos', era: 'Oitava era', reliquia: 'O Último Cobertor', des: 'cobertor' },
    pedra: { nome: 'A Idade da Segunda-Feira', era: 'Nona era', reliquia: 'A Pedra do Domingo', des: 'pedradomingo' },
    olimpo: { nome: 'O Olimpo da Louça Suja', era: 'Décima era', reliquia: 'A Esponja de Ouro', des: 'esponjaouro' },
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
    mar: [
      { ico: 'peixefrito', titulo: 'A Chapa da Tia Rosely', texto: 'A Tia Rosely acendeu a chapa em cima de um barril, no meio do nada. Tem peixe para quem pedir, e ela já está olhando para quem está com cara de fome.',
        a: { nome: 'Peixe para quem apanhou', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Comeu com espinha e tudo. Disse que preferia assim.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Caldo para viagem', texto: 'Os dois começam o próximo duelo com Caldo de Peixe na mão, além das 5 cartas.', depois: 'Cada um levou o seu numa garrafa térmica. As garrafas são iguais. Lá vem.', ef: [{ mao: 'marCaldo', quem: 'todos' }] } },
      { ico: 'mapa', titulo: 'A Garrafa que Bateu no Casco', texto: 'Uma garrafa bate três vezes no casco, com educação. Dentro tem um papel dobrado. Do lado tem um tronco bem largo, bom para deitar.',
        a: { nome: 'Abrir a garrafa', texto: 'Quem perdeu o último duelo começa o próximo com O Mapa do Tesouro na mão, além das 5 cartas.', depois: 'Metade era mapa, metade era lista de feira. As duas ajudaram.', ef: [{ mao: 'marMapa', quem: 'perdeu' }] },
        b: { nome: 'Deitar no tronco', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Boiaram uma hora, um em cada ponta. Ninguém virou o tronco de propósito.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'lampiao', titulo: 'A Última Noite no Convés', texto: 'O mar ficou liso e cheio de estrela. Amanhã alguém abre o pote. O Pedro ronca no ritmo das ondas, e sobrou uma rede só.',
        a: { nome: 'A rede para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Dormiu feito pedra. O outro ficou no chão, contando estrela, e gostou.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Acertar as velas', texto: 'Os dois começam o próximo duelo com Vento a Favor na mão, além das 5 cartas.', depois: 'Os dois puxaram a mesma corda para o mesmo lado. Foi a primeira vez em seis eras.', ef: [{ mao: 'marVento', quem: 'todos' }] } },
    ],
    oeste: [
      { ico: 'caldocana', titulo: 'O Balcão da Tia Rosely', texto: 'Na beira do nada tem um balcão, dois bancos e a Tia Rosely espremendo cana. Ela olha para quem está com a cara mais vermelha e empurra um copo.',
        a: { nome: 'Caldo para quem apanhou', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Bebeu num gole só. O gelo ficou para o jumento.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Rapadura para viagem', texto: 'Os dois começam o próximo duelo com Rapadura de Bolso na mão, além das 5 cartas.', depois: 'Derreteu nos dois bolsos. Ninguém reclamou, só ficou grudento.', ef: [{ mao: 'oesRapadura', quem: 'todos' }] } },
      { ico: 'cactoduro', titulo: 'O Cacto com Correio', texto: 'Alguém espetou uma carta num cacto, bem na altura dos olhos. Do outro lado dele cai uma tirinha de sombra, da largura de um braço.',
        a: { nome: 'Pegar a carta', texto: 'Quem perdeu o último duelo começa o próximo com O Cartaz de Procura-se na mão, além das 5 cartas.', depois: 'Foram três espinhos por palavra. A letra era da Tia Bibia.', ef: [{ mao: 'oesCartaz', quem: 'perdeu' }] },
        b: { nome: 'Revezar a tirinha', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Primeiro o braço esquerdo, depois o direito. Os dois saíram listrados.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'chapeucouro', titulo: 'A Última Parada antes do Morro', texto: 'Os cavalos bebem água e a lhama bebe do cantil de alguém. Tem uma manta estendida entre duas cadeiras. Embaixo dela cabe uma pessoa, encolhida.',
        a: { nome: 'A manta para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Fechou os olhos por um minuto. Jurou que não dormiu, com a marca da cadeira no rosto.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Apertar as selas', texto: 'Os dois começam o próximo duelo com Galope de Jumento na mão, além das 5 cartas.', depois: 'Cada um conferiu a sela do outro. Por educação, e por desconfiança.', ef: [{ mao: 'oesGalope', quem: 'todos' }] } },
    ],
    neve: [
      { ico: 'panela', titulo: 'A Panela no Meio da Neve', texto: 'No meio do nada tem uma panela fervendo em cima de um caixote, e a Tia Rosely de concha na mão. Sobraram duas tigelas. Uma está cheia até a boca. A outra tem mais caldo do que sopa.',
        a: { nome: 'A cheia para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Embaçou o rosto inteiro. Quando desembaçou, a tigela estava limpa.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Trocar por chocolate', texto: 'Os dois começam o próximo duelo com Chocolate Quente na mão, além das 5 cartas.', depois: 'Dois bigodes iguais. Nenhum dos dois avisou o outro.', ef: [{ mao: 'nevChocolate', quem: 'todos' }] } },
      { ico: 'pinguim', titulo: 'A Fila que Ninguém Sabe', texto: 'Trinta pinguins em fila, em silêncio, olhando para a frente. Não dá para ver o começo. O último olha para trás, dá um passinho para o lado e oferece o lugar.',
        a: { nome: 'Entrar na fila', texto: 'Quem perdeu o último duelo começa o próximo com A Mochila da Expedição na mão, além das 5 cartas.', depois: 'Eram três horas de espera. No fim, davam uma mochila e um tapinha nas costas.', ef: [{ mao: 'nevMochila', quem: 'perdeu' }] },
        b: { nome: 'Esquentar no meio deles', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Quentinho. Cheirava a peixe, mas quentinho.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'fogueirinha', titulo: 'A Última Noite antes do Alto', texto: 'O fogo é pequeno, e a madeira acabou. Os dois sentam perto demais e fingem que é por causa do vento. Tem uma meia seca só. É grande, dá para os dois pés de uma pessoa.',
        a: { nome: 'A meia para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Pôs os dois pés numa meia só e dormiu feito sereia.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Encerar o trenó', texto: 'Os dois começam o próximo duelo com Ladeira Abaixo na mão, além das 5 cartas.', depois: 'Ficou tão liso que o trenó foi embora sozinho. Correram atrás, rindo.', ef: [{ mao: 'nevDescida', quem: 'todos' }] } },
    ],
    pedra: [
      { ico: 'panela', titulo: 'O Primeiro Caldo do Mundo', texto: 'A Tia Rosely acabou de inventar a panela e está muito satisfeita. Dentro dela tem água, uma pedra e um salzinho. Ela procura alguém para provar, e olha para quem está com menos cor no rosto.',
        a: { nome: 'O caldo para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Tomou tudo e lambeu a pedra. Pediu a receita. É a pedra.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Esperar a costela', texto: 'Os dois começam o próximo duelo com Costela Maior que a Mesa na mão, além das 5 cartas.', depois: 'Cada um pegou uma ponta. Encontraram-se no meio, mastigando, sem se olhar.', ef: [{ mao: 'pedCostela', quem: 'todos' }] } },
      { ico: 'ovopintado', titulo: 'O Ovo no Meio do Caminho', texto: 'Tem um ovo parado bem no meio da trilha, do tamanho de uma poltrona. Ele está quentinho e balança de leve. De um lado tem uma bolsa esquecida. Do outro, uma sombra boa.',
        a: { nome: 'Procurar o dono da bolsa', texto: 'Quem perdeu o último duelo começa o próximo com A Bolsa Cheia de Pedra na mão, além das 5 cartas.', depois: 'O dono era o ovo. Ele deixou levar, por educação.', ef: [{ mao: 'pedBolsa', quem: 'perdeu' }] },
        b: { nome: 'Encostar um pouquinho', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Um de cada lado, costas no ovo. Ele parou de balançar. Dormiram os três.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'maotinta', titulo: 'A Última Parede antes do Fim', texto: 'Uma parede lisa, uma cuia de tinta e ninguém por perto. Tem marca de mão de gente que passou ali faz muito tempo. Duas delas, lado a lado, têm exatamente o tamanho das mãos dos dois.',
        a: { nome: 'Um descanso para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Encostou a mão na marca antiga e ficou ali um tempo. Serviu certinho.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Pintar uma manada', texto: 'Os dois começam o próximo duelo com Estouro da Manada na mão, além das 5 cartas.', depois: 'Um fez as pernas, o outro fez os chifres. Tem um bicho ali com seis de cada.', ef: [{ mao: 'pedEstouro', quem: 'todos' }] } },
    ],
    olimpo: [
      { ico: 'anforagrega', titulo: 'A Ambrosia da Tia Rosely', texto: 'No meio da escadaria tem uma mesinha, uma ânfora e a Tia Rosely servindo ambrosia em potinho de sorvete. Ela jura que quem come fica imortal. Depois olha bem para os dois e enche mais um dos potes.',
        a: { nome: 'O pote cheio para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 800 de Paciência a mais.', depois: 'Raspou o fundo com o dedo. Ficou imortal até a hora da janta.', ef: [{ pac: 800, quem: 'perdeu' }] },
        b: { nome: 'Dividir um cacho', texto: 'Os dois começam o próximo duelo com Uva na Boca na mão, além das 5 cartas.', depois: 'Um jogava e o outro pegava com a boca. Acertaram três, contando com a do olho.', ef: [{ mao: 'oliUva', quem: 'todos' }] } },
      { ico: 'pilhapratos', titulo: 'A Coluna que Balança', texto: 'Uma das colunas do caminho não é coluna. É prato, até lá em cima. Um senhor de mármore a segura com o ombro e pede, sem mexer a boca, que alguém fique no lugar dele só um minutinho.',
        a: { nome: 'Segurar um minutinho', texto: 'Quem perdeu o último duelo começa o próximo com A Ânfora sem Fundo na mão, além das 5 cartas.', depois: 'Foram duas horas. Ele voltou com uma ânfora de presente e outra cor de mármore.', ef: [{ mao: 'oliAnfora', quem: 'perdeu' }] },
        b: { nome: 'Segurar os dois juntos', texto: 'Os dois começam o próximo duelo com 600 de Paciência a mais.', depois: 'Ombro com ombro, sem falar nada. Quase deu para gostar um do outro.', ef: [{ pac: 600, quem: 'todos' }] } },
      { ico: 'sandaliaalada', titulo: 'O Último Degrau', texto: 'A escadaria tem mil degraus, e o último é mais alto que os outros. Todo mundo tropeça ali. Tem uma almofada no chão, bem no lugar da queda, e um par de sandálias que tenta ir embora sozinho.',
        a: { nome: 'A almofada para quem perdeu', texto: 'Quem perdeu o último duelo começa o próximo com 1000 de Paciência a mais.', depois: 'Caiu de propósito, para aproveitar. Ficou ali olhando as nuvens passarem por baixo.', ef: [{ pac: 1000, quem: 'perdeu' }] },
        b: { nome: 'Ensaiar o grito', texto: 'Os dois começam o próximo duelo com Todos com a Mão no Escudo na mão, além das 5 cartas.', depois: 'O eco respondeu afinado. Eles, não.', ef: [{ mao: 'oliHino', quem: 'todos' }] } },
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
    ninja: {
      bem: [
        { bg: 'ninVila', corpos: ['susto', 'susto'], titulo: 'A xícara que não enchia', texto: '{heroi} serve a vila inteira e sobra uma xícara, a menor. O bule vira, vira, e ela não enche nunca. No fundo dela dá para ouvir o mar.' },
        { bg: 'ninVila', fenda: 'marPorto', cair: true, titulo: 'A fenda, no fundo da xícara', texto: '{vilao} chega o olho perto para ver melhor. {heroi} chega também. A xícara dá um gole ao contrário, e os dois escorregam para dentro dela, um segurando no roupão do outro.' },
        { bg: 'praia', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'O bule nunca parou de servir. O café desceu a serra, encheu os vales e virou mar. Com o tempo clareou, ganhou peixe e ganhou sal. As montanhas viraram ilhas, e os vizinhos passaram a se visitar de barco.' },
        { bg: 'marPorto', corpos: ['ataque', 'ataque'], mundo: 'mar', titulo: 'Numa manhã de vento e domingo', texto: 'Num porto que cheira a peixe frito, a rede traz um mapa velho. No mapa, um X. Embaixo do X, um pote de sorvete que ninguém abre faz cem anos. O bem e o mal ressurgem, agora de chapéu.' },
      ],
      mal: [
        { bg: 'ninja-montanha', corpos: ['susto', 'susto'], titulo: 'A xícara que não enchia', texto: '{vilao} serve só para si, na menor xícara da vila. O bule vira, vira, e ela não enche nunca. No fundo dela dá para ouvir o mar.' },
        { bg: 'ninja-montanha', fenda: 'marPorto', cair: true, titulo: 'A fenda, no fundo da xícara', texto: '{vilao} enfia o braço para ver onde vai o café. {heroi} segura pela manga. A xícara dá um gole ao contrário, e os dois escorregam para dentro dela, reclamando.' },
        { bg: 'ninja-cachoeira', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'Ninguém fechou o bule. O café cobriu a vila, depois o mercado, depois os mil degraus do templo. Quem sabia nadar nadou. Quem não sabia dormir ficou de vigia. Das montanhas só sobraram as pontas.' },
        { bg: 'marPorto', corpos: ['ataque', 'ataque'], mundo: 'mar', titulo: 'Numa manhã de vento e domingo', texto: 'Num porto que cheira a peixe frito, a rede traz um mapa velho. No mapa, um X. Embaixo do X, um pote de sorvete que ninguém abre faz cem anos. O bem e o mal ressurgem, agora de chapéu.' },
      ],
    },
    mar: {
      bem: [
        { bg: 'marPorto', corpos: ['susto', 'susto'], titulo: 'O pote lavado tinha um furinho', texto: '{heroi} lava o pote e põe para secar no cais. Bem no fundo tem um furinho, do tamanho de um grão de arroz. O mar chega perto, curioso, e começa a escorrer por ele.' },
        { bg: 'marPorto', fenda: 'oesBodega', cair: true, titulo: 'A fenda, no fundo do pote', texto: '{vilao} põe o dedo no furo. {heroi} avisa que não é assim. O pote faz barulho de ralo, e os dois descem rodando junto com a água, um dizendo "eu avisei" até o fim.' },
        { bg: 'marIlha', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'O mar foi embora devagar, sem brigar com ninguém. Os barcos ficaram parados e viraram casas. As ilhas viraram morros, os peixes viraram história, e no lugar das ondas cresceu mandacaru.' },
        { bg: 'oesCaatinga', corpos: ['ataque', 'ataque'], mundo: 'oeste', titulo: 'Num meio-dia que não acaba', texto: 'O sol gostou da vista e parou bem no alto. É meio-dia faz cem anos, e no Oeste inteiro sobrou uma sombra só, com uma rede só. O bem e o mal ressurgem, agora de bota.' },
      ],
      mal: [
        { bg: 'mar-gruta', corpos: ['susto', 'susto'], titulo: 'O pote guardado tinha um furinho', texto: '{vilao} tranca o pote no armário e escuta um barulhinho a noite inteira. Bem no fundo tem um furo, do tamanho de um grão de arroz. O mar está passando por ele.' },
        { bg: 'mar-gruta', fenda: 'oesBodega', cair: true, titulo: 'A fenda, no fundo do pote', texto: '{vilao} tampa o furo com chiclete. {heroi} entra pela janela e avisa que não vai segurar. Não segura. O pote faz barulho de ralo, e os dois descem rodando com a água, cada um culpando o chiclete.' },
        { bg: 'mar-naufragio', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'O mar sumiu numa noite só. Os barcos tombaram onde estavam, e quem morava em ilha acordou em cima de um morro. Depois veio a poeira. Depois vieram as cercas, e cada pedaço de sombra ganhou um dono.' },
        { bg: 'oesCaatinga', corpos: ['ataque', 'ataque'], mundo: 'oeste', titulo: 'Num meio-dia que não acaba', texto: 'O sol gostou da vista e parou bem no alto. É meio-dia faz cem anos, e no Oeste inteiro sobrou uma sombra só, com uma rede só. O bem e o mal ressurgem, agora de bota.' },
      ],
    },
    oeste: {
      bem: [
        { bg: 'oeste-juazeiro', corpos: ['susto', 'susto'], titulo: 'O sol pediu a vez', texto: 'A fila da rede anda, um por um, até sobrar o último: o sol. Ele está em pé faz cem anos. {heroi} dá um tapinha na rede. Ele se deita, suspira e apaga.' },
        { bg: 'oeste-juazeiro', fenda: 'nevCabana', cair: true, titulo: 'A fenda, embaixo da rede', texto: '{vilao} lembra que ninguém pôs o despertador. {heroi} estica o braço para cutucar o sol, a rede vira, e os dois caem do outro lado dela. Do outro lado está frio.' },
        { bg: 'oesCaatinga', era: 'paz', titulo: 'E muitas eras se passaram, de paz', texto: 'O sol dormiu um domingo, depois dois, depois dez. O açude encheu, depois endureceu. O mandacaru ganhou um gorro branco. Ninguém reclamou no começo, porque era bonito.' },
        { bg: 'nevTrilha', corpos: ['ataque', 'ataque'], mundo: 'neve', titulo: 'Num inverno de cem domingos', texto: 'Neva faz cem domingos, e no mundo inteiro sobrou um cobertor só, com um retalho de cada era. Ele cobre a cabeça e descobre o pé. O bem e o mal ressurgem, agora de luva.' },
      ],
      mal: [
        { bg: 'oeste-acude', corpos: ['susto', 'susto'], titulo: 'A nuvem ficou sentida', texto: '{vilao} amarra a única nuvem do Oeste num mourão, só para fazer sombra. A nuvem não diz nada. Fica cinza, depois fica escura, e no fim da tarde começa a chorar bem miudinho, e branco.' },
        { bg: 'oeste-acude', fenda: 'nevCabana', cair: true, titulo: 'A fenda, no meio do floco', texto: '{heroi} desamarra o nó e pede desculpa por todo mundo. Tarde demais. Um floco do tamanho de uma mesa cai no meio dos dois, racha o chão, e lá se vão eles, um segurando a corda e o outro segurando o chapéu.' },
        { bg: 'oeste-fantasma', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas', texto: 'A nuvem chamou as primas. Elas taparam o sol, e ele aproveitou para dormir. A neve cobriu as cercas, depois as portas, depois as placas. Quem tinha lenha trancou. Quem tinha cobertor não contou para ninguém.' },
        { bg: 'nevTrilha', corpos: ['ataque', 'ataque'], mundo: 'neve', titulo: 'Num inverno de cem domingos', texto: 'Neva faz cem domingos, e no mundo inteiro sobrou um cobertor só, com um retalho de cada era. Ele cobre a cabeça e descobre o pé. O bem e o mal ressurgem, agora de luva.' },
      ],
    },
    neve: {
      bem: [
        { bg: 'neve-pico', corpos: ['susto', 'susto'], titulo: 'Embaixo da neve tinha uma parede', texto: 'A neve derrete, e atrás dela aparece uma parede de pedra cheia de risquinhos. {heroi} conta: um para cada domingo, de trás para a frente. {vilao} segue com o dedo até o primeiro. Antes dele não tem mais nenhum.' },
        { bg: 'neve-pico', fenda: 'pedCaverna', cair: true, titulo: 'A fenda, no primeiro risco', texto: '{vilao} encosta o dedo no primeiro risco, só para ver se a tinta sai. Sai. A parede faz um barulho de coisa muito velha, abre-se ali mesmo, e os dois caem para dentro. Desta vez não é para a frente. É para trás.' },
        { bg: 'nevTrilha', era: 'paz', titulo: 'E muitas eras se passaram, ao contrário', texto: 'A neve subiu para as nuvens. O sertão virou mar, o mar virou vapor. As cidades desceram tijolo por tijolo, e os cafés voltaram para o pé. No fim sobrou uma fogueira. Depois, nem ela.' },
        { bg: 'pedVale', corpos: ['ataque', 'ataque'], mundo: 'pedra', titulo: 'Numa segunda-feira sem fim', texto: 'O mundo é novo em folha, e todo dia é segunda. Ninguém reclama, porque ninguém conhece outra coisa. Até que aparece uma pedra com seis riscos e um sol. O bem e o mal ressurgem pela primeira vez, agora de pele de onça.' },
      ],
      mal: [
        { bg: 'neve-palacio', corpos: ['susto', 'susto'], titulo: 'O último floco', texto: '{vilao} se ajeita no quentinho e escuta um "crec" bem fino, por baixo de tudo. O gelo está rachando de baixo para cima. No fundo da rachadura não tem água nem terra. Tem um risquinho de tinta, e depois outro, e outro.' },
        { bg: 'neve-palacio', fenda: 'pedCaverna', cair: true, titulo: 'A fenda, por baixo do gelo', texto: '{heroi} avisa para não pular em cima. {vilao} já pulou. Os dois descem por uma parede cheia de riscos, um para cada domingo que já existiu, cada vez mais apagados. O último está quase sumindo. Embaixo dele não tem nada escrito.' },
        { bg: 'neve-lago', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas e ao contrário', texto: 'O frio foi ficando mais velho. Os nomes sumiram das placas, depois as placas, depois as letras. Os mapas encolheram até caber numa mão. No fim, alguém apagou a fogueira, porque ainda não tinham inventado.' },
        { bg: 'pedVale', corpos: ['ataque', 'ataque'], mundo: 'pedra', titulo: 'Numa segunda-feira sem fim', texto: 'O mundo é novo em folha, e todo dia é segunda. Ninguém reclama, porque ninguém conhece outra coisa. Até que aparece uma pedra com seis riscos e um sol. O bem e o mal ressurgem pela primeira vez, agora de pele de onça.' },
      ],
    },
    pedra: {
      bem: [
        { bg: 'pedVale', corpos: ['susto', 'susto'], titulo: 'O primeiro almoço acabou', texto: 'Foi o melhor domingo do mundo, até porque só teve esse. A tribo inteira dorme na grama, de barriga para cima. {heroi} vai guardar as cuias e para. São muitas cuias. {vilao}, de repente, também está dormindo.' },
        { bg: 'pedCaverna', fenda: 'oliSalao', cair: true, titulo: 'A fenda, atrás da pilha', texto: 'Amanhã a gente lava, dizem todos. No dia seguinte tem mais um prato, e mais outro. A pilha encosta no teto da caverna, faz "crec" e abre um buraco para o céu. {heroi} sobe para ver. {vilao} sobe para dizer que não foi {C:ele|V:ela}.' },
        { bg: 'pedra-circulo', era: 'paz', titulo: 'E muitas eras se passaram', texto: 'Inventaram a escrita, e a primeira coisa escrita foi um bilhete: "quem sujou, lave". Inventaram a roda, o barco e a desculpa. A pilha continuou subindo. Nasceu grama em cima dela, depois nuvem em volta.' },
        { bg: 'oliSalao', corpos: ['ataque', 'ataque'], mundo: 'olimpo', titulo: 'No alto de um monte de pratos', texto: 'O monte ganhou colunas, tronos e um nome: Olimpo. Lá em cima mora a Esponja de Ouro, e quem segura a esponja decide de quem é a vez. Ninguém encostou nela até hoje. O bem e o mal ressurgem mais uma vez, agora de toga e de avental.' },
      ],
      mal: [
        { bg: 'pedra-vulcao', corpos: ['susto', 'susto'], titulo: 'Sobrou para alguém', texto: '{vilao} ficou com o domingo inteiro e almoçou como quem é {C:dono|V:dona} do mundo. Agora olha para a mesa. Olha para um lado, olha para o outro. A tribo toda foi trabalhar. Pela primeira vez na história, alguém diz: "depois eu lavo".' },
        { bg: 'pedra-vulcao', fenda: 'oliSalao', cair: true, titulo: 'A fenda, no fundo da panela', texto: 'O depois não chega. A louça sobe, entope o vulcão e treme. {heroi} avisa que aquilo vai cair. {vilao} encosta um prato a mais, bem de leve, só para provar que não cai. O chão se abre com barulho de talher.' },
        { bg: 'pedra-piche', era: 'trevas', titulo: 'E muitas eras se passaram, de trevas e gordura', texto: 'Cidades inteiras se mudaram para não ter que lavar. Impérios caíram por causa de uma travessa. A pilha passou das árvores, dos morros e das nuvens, e de noite dava para ouvi-la escorregar um pouquinho.' },
        { bg: 'oliSalao', corpos: ['ataque', 'ataque'], mundo: 'olimpo', titulo: 'No alto de um monte de pratos', texto: 'O monte ganhou colunas, tronos e um nome: Olimpo. Lá em cima mora a Esponja de Ouro, e quem segura a esponja decide de quem é a vez. Ninguém encostou nela até hoje. O bem e o mal ressurgem mais uma vez, agora de toga e de avental.' },
      ],
    },
  },

  /* O fim por enquanto (aparece depois da última era que existe). {ganhou} e {perdeu} = quem ficou com mais e com menos relíquias; {mais} e {menos} = quantas.
     todas: um dos dois levou tudo; maioria: um ficou na frente; empate: a mesma quantia. */
  epilogo: {
    volta: { bg: 'oliSalao', fenda: 'varanda', cair: true, titulo: 'O caminho de casa', texto: 'No fundo do último prato dá para ver o próprio rosto. Atrás dele aparecem uma mesa posta, um tabuleiro e o vapor do café. Um dos dois encosta o dedo, e o prato ondula feito água. O outro pergunta se do lado de lá também tem louça. Tem. É domingo.' },
    todas: { titulo: '{mais} a zero', texto: '{ganhou} volta com todas as relíquias e senta na cadeira boa. {perdeu} pede revanche antes de tirar o casaco. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    maioria: { titulo: '{mais} a {menos}', texto: '{ganhou} volta com mais relíquias e manda no domingo. {perdeu} volta com menos, mas com a que mais queria, e não empresta. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    empate: { titulo: '{mais} a {menos}', texto: 'Empate. Os dois mandam no domingo ao mesmo tempo, o que é a mesma coisa que ninguém mandar. Na cozinha, ninguém percebeu nada: passaram-se quatro minutos.' },
    fecho: [
      { bg: 'varanda', era: 'paz', titulo: 'E assim termina esta parte da lenda', texto: 'O tabuleiro se dobra sozinho e volta para o fundo do armário. Mas desta vez ficou uma casa em branco, depois da última.' },
      { bg: 'espaco-nebulosa', era: 'paz', titulo: 'Porque toda era acaba', texto: 'E, em algum lugar muito longe ou muito antes, já tem alguém guardando uma relíquia e alguém querendo tomar. Num outro domingo, eles ressurgem.' },
    ],
  },
};
