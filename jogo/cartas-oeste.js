/* Duelo em Família · o Oeste do Meio-Dia (v184): o faroeste do sertão, para a campanha 7 ("A Última Rede na Sombra") e para todos os duelos.
   - oes...  : a coleção do mundo (o baralho "Faroeste" do menu).
   - sol...  : as cartas da campanha (historia: true), que também entram nos outros duelos.
   Este mundo não tem recurso próprio: cada carta faz o que está escrito nela. Aqui ninguém usa arma de fogo: é estilingue, laço e coco.
   O nome do Lugar é o do cenário dele (campos/oesBodega, campos/oesCaatinga). Carregar depois de cartas-mar.js e antes de cartas-mesa.js.
   Pedidos das artes: PARTE 22 de acervo/PROMPTS-HISTORIA.txt. */
(() => {
  window.MUNDOS_PC.oeste = window.MUNDOS.oeste = 'O Oeste do Meio-Dia';
  const h = (quando, fx, texto, op = {}) => ({ quando, fx, ...op, texto });
  const adv = { alvo: 'parenteAdv' }, meu = { alvo: 'parenteMeu' };
  const casal = (nome, n) => h('sempre', 'casal', `Com ${nome === 'Zenê' ? 'o Tio Zenê' : nome === 'Carlos' || nome === 'Pedro' ? 'o ' + nome : 'a ' + nome} no seu campo, ganha ${n} de ATQ e DEF.`, { nomes: [nome], n });
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, hab, sabor, op) => ({ mundo: 'oeste', nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: `carta-oeste-${foto}`, hab, sabor, ...op });
  const T = (nome, sub, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'oeste', nome, tipo: 'truque', sub, arte, foto: `${sub === 'lugar' ? 'lugar' : 'carta'}-oeste-${foto}`, fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'oeste', nome, tipo: 'indireta', sub: gatilho === 'ativacao' ? 'resposta' : 'normal', gatilho, arte, foto: `carta-oeste-${foto}`, fx, efeito, sabor, ...op });
  const BANDO = 'O Bando', CIDADE = 'A Cidade', BICHO = 'Mascotes';
  Object.assign(window.FICHAS, {
    tatuzinho: { mundo: 'oeste', nome: 'Tatuzinho', nivel: 1, atk: 400, def: 800, attr: 'bicho', arte: '🦔', foto: 'carta-oeste-tatuzinho', sabor: 'Virou bola. A reunião continua sem ele.' },
  });
  Object.assign(window.CARTAS, {
    /* ================= a coleção ================= */
    oesCarlos: P('Carlos, o Xerife sem Cavalo', 4, 1500, 1500, 'estudo', BANDO, '⭐', 'carlos', h('entrar', 'comprar', 'Ao entrar: leu o regulamento em voz alta. Compre 1 carta.', { n: 1 }), 'O cavalo pediu transferência. Ele assinou.'),
    oesVirna: P('Virna, a Vaqueira de Óculos', 4, 1600, 1500, 'amor', BANDO, '🤠', 'virna', h('entrar', 'escudar', 'Ao entrar: emprestou o chapéu. Ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.', meu), 'Enxerga boi perdido a dois quilômetros. Os óculos, não acha.'),
    oesPedro: P('Pedro, o Domador de Jumento', 4, 1800, 1200, 'resenha', BANDO, '🫏', 'pedro', h('venceu', 'atropelar', 'Quando ele vence uma batalha: o jumento não parou. O adversário perde a metade do ATQ de quem caiu.'), 'Oito segundos em cima. O jumento estava dormindo.'),
    oesMilena: P('Milena, a Laçadora', 4, 1500, 1400, 'bicho', BANDO, '🪢', 'milena', h('entrar', 'congelar', 'Ao entrar: laçou de primeira. 1 Personagem de adversário vira para baixo, em defesa.', adv), 'Mirou no bezerro. Trouxe o vizinho.'),
    oesCarlosMapa: P('Carlos e a Diligência de Livros', 6, 2200, 2100, 'estudo', BANDO, '📦', 'carlos-diligencia', [h('entrar', 'espiarTopo', 'Ao entrar: abriu um caixote. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), casal('Virna', 500)], 'Biblioteca itinerante. Atolou na letra C.'),
    oesVirnaBoiada: P('Virna, a Dona da Boiada', 6, 2300, 2100, 'amor', BANDO, '🐂', 'virna-boiada', [h('entrar', 'buffTodos', 'Ao entrar: tocou o berrante. Seus Personagens ganham 400 de ATQ até o fim do turno.', { n: 400 }), casal('Carlos', 500)], 'Sabe o nome de cada boi. O preferido é o Cláudio.'),
    oesPedroTouro: P('Pedro contra o Touro de Bigode', 6, 2400, 1800, 'resenha', BANDO, '🐃', 'pedro-touro', [h('entrar', 'bis', 'Ao entrar: levantou a poeira. 1 Personagem seu pode atacar duas vezes neste turno.', meu), casal('Milena', 500)], 'Empataram. Hoje treinam juntos.'),
    oesMilenaCarcara: P('Milena e o Carcará Gigante', 7, 2900, 2200, 'bicho', BANDO, '🦅', 'milena-carcara', [h('sempre', 'semResposta', 'Veio do sol: quando ela ataca, o adversário não pode responder.'), casal('Pedro', 500)], 'Pega, mata e devolve pedindo carinho.'),
    oesZene: P('Tio Zenê, o Dono do Banco', 6, 2300, 2100, 'familia', CIDADE, '🏦', 'tio-zene', [h('sempre', 'maoCheia', 'Mão de Vaca: ganha 100 de ATQ por cada carta na sua mão.', { n: 100 }), h('entrar', 'danoTodos', 'Ao entrar: cobrou a poeira da calçada. Cada adversário perde 300.', { n: 300 })], 'O cofre tem três moedas. Ele visita as três.', { chama: ['Rosely'] }),
    oesRosely: P('Tia Rosely, a Cozinha da Bodega', 3, 800, 1600, 'familia', CIDADE, '🍳', 'tia-rosely', [h('entrar', 'cem', 'Ao entrar: qualquer cem já ajuda. Cada adversário perde 100 e você recupera 100 por cada um.', { n: 100 }), casal('Zenê', 600)], 'Fiado só amanhã. Desde ontem.'),
    oesBibia: P('Tia Bibia, o Telégrafo', 3, 1000, 1500, 'familia', CIDADE, '📨', 'tia-bibia', h('turno', 'danoTodos', 'No começo do seu turno: mandou notícia para todo lado. Cada adversário perde 100.', { n: 100 }), 'Ponto. Ponto. Traço. E o casamento?'),
    oesLucymar: P('Dona Lucymar, a Juíza da Praça', 4, 1000, 2000, 'familia', CIDADE, '⚖️', 'lucymar', h('sempre', 'aura', 'A palavra final é dela: seus Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ.', { nomes: ['Virna'], def: 700, atk: 200 }), 'A sentença é voltar cedo para casa.'),
    oesHeitor: P('Heitor, o Caçador de Recompensas', 5, 2250, 1800, 'familia', CIDADE, '🪙', 'heitor', h('sempre', 'porAliado', 'Irmão mais velho: ganha 400 de ATQ por cada Carlos no seu campo.', { nomes: ['Carlos'], n: 400 }), 'Procurou o suspeito por três dias. Era a sombra dele.'),
    oesPaulo: P('Paulo Solares, o Maquinista Atrasado', 4, 1500, 1500, 'estudo', CIDADE, '🚂', 'paulo', [h('entrar', 'comprar', 'Ao entrar: trouxe a carga da semana passada. Compre 2 cartas.', { n: 2 }), h('sair', 'descartarMeu', 'Ao sair: levou uma mala sua. Você descarta 1 aleatória.', { n: 1 })], 'O trem das dez passa às três. De quinta.'),
    oesGoodEnd: P('Good End, o Prefeito', 6, 2200, 2200, 'estudo', CIDADE, '🎩', 'good-end', h('sempre', 'aura', 'Discurso na praça: seus outros Personagens 🎓 Estudo ganham 500 de ATQ.', { attr: 'estudo', atk: 500 }), 'Inaugurou a poeira. Cortou a fita.'),
    oesCaique: P('Caíque, o Cavaleiro Solitário', 3, 1200, 900, 'amor', CIDADE, '🌵', 'caique', h('sempre', 'sozinho', 'Se for o único Personagem no seu campo, ganha 800 de ATQ.', { n: 800 }), 'Abraçou um cacto. Disse que já teve abraço pior.'),
    oesVenancio: P('Venâncio, o Vendedor de Elixir', 4, 1000, 1000, 'resenha', CIDADE, '🧪', 'venancio', h('entrar', 'copiarForca', 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.', adv), 'Cura calvície, sogra e trem atrasado. É caldo de cana.'),
    oesGemeos: P('Kauã e Ian, os Procurados', 3, 1200, 1200, 'resenha', CIDADE, '👬', 'gemeos', h('entrar', 'buscar', 'Ao entrar: arrancaram da parede. Busque no baralho O Cartaz de Procura-se.', { nomes: ['Cartaz de Procura-se'], qualquer: true }), 'A recompensa é uma cocada. Um entregou o outro.'),
    oesLhama: P('A Lhama do Correio', 3, 1300, 1200, 'bicho', BICHO, '🦙', 'lhama', casal('Milena', 400), 'Entrega em dois dias. A carta chega úmida.', { chama: ['Milena'] }),
    oesAmora: P('Amora, a Gata da Bodega', 3, 1100, 1200, 'bicho', BICHO, '🐈‍⬛', 'amora', h('entrar', 'enfraquecer', 'Ao entrar: derrubou o copo olhando nos olhos. 1 Personagem de adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'O balcão é dela. O banco também.', { chama: ['Virna'] }),
    oesGataMae: P('Gata Mãe, a Lenda da Estrada', 4, 900, 2100, 'bicho', BICHO, '🐾', 'gata-mae', h('sair', 'voltarMao', 'Sete vidas: quando vai para o Cemitério, volta para a sua mão.'), 'Dizem que ela já foi vista em duas cidades. Nas duas, dormindo.'),
    oesCarlotinho: P('Carlotinho, o Espantalho', 4, 900, 2100, 'bicho', BICHO, '🧸', 'carlotinho', h('sempre', 'provoca', 'Enquanto ele estiver para cima, o adversário só pode atacar o Carlotinho.'), 'Não espantou ninguém. Os corvos levaram lanche para ele.'),
    // truques
    oesCartaz: T('O Cartaz de Procura-se', 'normal', '📜', 'cartaz', 'comprar', 'Compre 2 cartas.', 'O retrato não ajudou. Prenderam o pintor.', { n: 2 }),
    oesEstilingue: T('Tiro de Estilingue', 'normal', '🎯', 'estilingue', 'enfraquecer', '1 Personagem do adversário perde 800 de ATQ até o fim do turno.', 'Acertou o chapéu, o sino e a janela da prefeitura.', { n: 800, ...adv }),
    oesChapeu: T('O Chapéu de Couro', 'equip', '👒', 'chapeu', 'equipar', 'Equipe a um Personagem seu: ele ganha 500 de ATQ. Se for uma Virna, ganha 900. Se ele sair do campo, o Equipamento vai junto.', 'Passou de avó para neta. Nunca passou calor.', { ...meu, alvoAttr: 'amor', equip: { atk: 500, nomes: ['Virna'], atkNome: 900 } }),
    oesRapadura: T('Rapadura de Bolso', 'rapida', '🟫', 'rapadura', 'curar', 'Recupere 800 de Paciência.', 'É doce, mas não é mole. O dente confirma.', { n: 800 }),
    oesDuelo: T('Duelo ao Meio-Dia', 'normal', '🕛', 'duelo', 'desafio', 'Escolha 1 Personagem do adversário: ele e o seu Personagem mais forte medem o ATQ. O mais fraco vai para o Cemitério (empate: os dois).', 'Dez passos de costas. Um caiu no bebedouro no quarto.', adv),
    oesLaco: T('Laço Certeiro', 'normal', '🪢', 'laco', 'prender', '1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', 'Na terceira volta, laçou quem estava rindo.', adv),
    oesGalope: T('Galope de Jumento', 'normal', '💨', 'galope', 'buffTodos', 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', 'Ele só corre na volta para casa.', { n: 500 }),
    oesBando: T('Reúne o Bando!', 'normal', '🐎', 'bando', 'chamarIguais', 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', 'Assobiou uma vez. Vieram três cachorros e um primo.'),
    oesBodega: T('A Bodega do Meio-Dia', 'lugar', '🥤', 'bodega', 'lugar', 'Fica no campo. Em todo turno seu, caldo de cana gelado no balcão: ganhe 250 de Paciência.', 'A porta bate dos dois lados. Quem está no meio, apanha duas vezes.', { alvoAttr: 'familia', lugar: { cada: 1, fx: 'curar', n: 250, texto: 'caldo de cana gelado no balcão: ganhe 250 de Paciência.' } }),
    oesCaatinga: T('A Estrada de Poeira', 'lugar', '🏜️', 'caatinga', 'lugar', 'Fica no campo. A cada 2 turnos seus, passou um viajante com novidade: compre 1 carta.', 'Reta de quarenta quilômetros. Alguém errou a entrada.', { alvoAttr: 'estudo', lugar: { cada: 2, fx: 'comprar', n: 1, texto: 'passou um viajante com novidade: compre 1 carta.' } }),
    // indiretas
    oesPoeira: I('Poeira no Olho', 'ataque', '🌫️', 'poeira', 'anularAtaque', 'Quando um adversário atacar você: bateu um vento seco. Anule o ataque.', 'Chorou. Jurou que era a poeira. Era, dessa vez.'),
    oesTatu: I('Buraco de Tatu', 'invocacao', '🕳️', 'buraco-tatu', 'destruirInvocado', 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', 'Entrou pisando firme. Sumiu até o chapéu.', { minAtk: 1500 }),
    oesCoco: I('O Coco Voltou', 'ataque', '🥥', 'coco', 'refletir', 'Quando um adversário atacar você: anule o ataque. Quem atacou perde metade do ATQ do atacante.', 'Bateu na placa, no sino e na testa de quem jogou.'),
    oesPerdeuTrem: I('Perdeu o Trem', 'invocacao', '🚉', 'perdeu-trem', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Correu a plataforma inteira. Era o trem errado.'),
    oesMoleira: I('Sol na Moleira', 'fimTurno', '🥵', 'moleira', 'cansar', 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', 'Disse que aguentava sem chapéu. Aguentou seis minutos.'),
    oesSino: I('Bateu o Sino da Igreja', 'ativacao', '🔔', 'sino', 'anularAtivacao', 'Quando um adversário ativar um Truque ou Indireta: anule a ativação.', 'Todo mundo tirou o chapéu. Esqueceram a briga.'),
  });
  window.DECKS.oeste = [
    ['oesCarlos', 2], ['oesVirna', 2], ['oesPedro', 2], ['oesMilena', 2], ['oesCarlosMapa', 1], ['oesVirnaBoiada', 1], ['oesPedroTouro', 1], ['oesMilenaCarcara', 1],
    ['oesZene', 1], ['oesRosely', 1], ['oesBibia', 1], ['oesLucymar', 1], ['oesHeitor', 1], ['oesPaulo', 1], ['oesGoodEnd', 1], ['oesCaique', 1], ['oesVenancio', 1], ['oesGemeos', 1],
    ['oesLhama', 1], ['oesAmora', 1], ['oesGataMae', 1], ['oesCarlotinho', 1],
    ['oesCartaz', 2], ['oesEstilingue', 2], ['oesChapeu', 1], ['oesRapadura', 2], ['oesDuelo', 1], ['oesLaco', 1], ['oesGalope', 1], ['oesBando', 1], ['oesBodega', 1], ['oesCaatinga', 1],
    ['oesPoeira', 2], ['oesTatu', 1], ['oesCoco', 1], ['oesPerdeuTrem', 1], ['oesMoleira', 1], ['oesSino', 2],
  ];
  const chama = (nome, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel: 4, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de 4 estrelas (1 vez por turno).` });
  Object.assign(window.COMBOS_TEMAS, { oesCarlos: chama('Pedro', 'Ao entrar: nomeou um ajudante.'), oesPedro: chama('Carlos', 'Ao entrar: chamou a autoridade.'), oesVirna: chama('Milena', 'Ao entrar: assobiou para a prima.'), oesMilena: chama('Virna', 'Ao entrar: precisava de alguém com óculos.') });

  /* ================= as cartas da campanha 7 =================
     Bem (O Rodízio da Soneca): reveza, protege e chama reforço.
     Mal (A Companhia da Sombra): cerca, cobra e põe os outros para dormir no sol. */
  const H = { historia: true }, BEM = 'O Rodízio da Soneca', MAL = 'A Companhia da Sombra';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    solCarlosBarao: P('Carlos, o Barão da Sombra', 7, 2900, 2300, 'estudo', 'O Vilão', '🎩', 'carlos-barao', [
      h('entrar', 'devolver', 'Ao entrar: mostrou a escritura. 1 Personagem do adversário volta para a mão.', adv),
      h('causou', 'comprar', 'Quando ele tira Paciência em batalha: carimbou mais um terreno. Compre 1 carta.', { n: 1 })], 'Comprou a sombra. O sol não foi avisado.', H),
    solVirnaCoronela: P('Virna, a Coronela do Meio-Dia', 7, 2800, 2600, 'amor', 'A Vilã', '☀️', 'virna-coronela', [
      h('entrar', 'enfraquecerTodos', 'Ao entrar: mandou o sol esquentar. Os Personagens do adversário perdem 400 de ATQ até o fim do turno.', { n: 400 }),
      h('ativar', 'prender', 'Uma vez por turno: 1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', adv)], 'Aqui é meio-dia até ela mandar ser uma hora.', H),
    solCarlosCerca: P('Carlos, Cercando a Sombra', 4, 1700, 1300, 'estudo', MAL, '🚧', 'carlos-cerca', h('sair', 'comprar', 'Ao sair: deixou a escritura no bolso. Compre 1 carta.', { n: 1 }), 'A sombra andou. Ele mudou a cerca. A sombra andou.', H),
    solVirnaAluguel: P('Virna, Cobrando o Aluguel da Sombra', 4, 1600, 1600, 'amor', MAL, '🧾', 'virna-aluguel', h('turno', 'cobranca', 'No começo de cada turno seu: conta as cabeças. O adversário perde 150 de Paciência por carta na mão.', { n: 150 }), 'Meia sombra paga meia. Chapéu conta como cobertura.', H),
    solZeneGuarda: P('Tio Zenê, o Sócio Oculto', 5, 2250, 1900, 'familia', MAL, '🕶️', 'zene-socio', h('turno', 'danoTodos', 'No começo do seu turno: venceu a parcela. O adversário perde 200 de Paciência.', { n: 200 }), 'Ninguém sabe quem ele é. O chaveiro tem o nome.', H),
    solHeitorPorteira: P('Heitor, o Guarda da Porteira', 4, 1500, 1900, 'familia', MAL, '🚪', 'heitor-porteira', h('defender', 'enfraquecerAtacante', 'Quando for atacado em defesa: pediu documento com foto. O atacante perde 600 de ATQ.', { n: 600 }), 'É só uma porteira. Não tem cerca dos lados.', H),
    // ---------- os heróis ----------
    solCarlosXerife: P('Carlos, o Xerife da Soneca', 7, 2700, 2500, 'estudo', 'O Herói', '🌟', 'carlos-heroi', [
      h('entrar', 'invocarDoBaralho', 'Ao entrar: nomeou mais um ajudante. Um Personagem de até 3 estrelas vem do baralho direto para o campo.', { nivelMax: 3 }),
      h('sempre', 'aura', 'Cada um na sua vez: seus outros Personagens ganham 200 de ATQ e 200 de DEF.', { atk: 200, def: 200 })], 'A lei é clara: vinte minutos para cada um.', H),
    solVirnaSombra: P('Virna, a Vaqueira da Boa Sombra', 7, 2700, 2700, 'amor', 'A Heroína', '🌳', 'virna-heroi', [
      h('entrar', 'resgatar', 'Ao entrar: voltou para buscar quem ficou no sol. Traga para a mão o Personagem mais forte do seu Cemitério.'),
      h('turno', 'curar', 'No começo do seu turno: passou a cabaça de água. Recupere 400 de Paciência.', { n: 400 })], 'Onde ela para o cavalo, cabe mais um.', H),
    solCarlosCantil: P('Carlos, Contando os Goles', 3, 1200, 1400, 'estudo', BEM, '🫗', 'carlos-cantil', h('entrar', 'espiarTopo', 'Ao entrar: fez a conta da água. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'Dois goles para cada um. Ele errou a conta e ficou com um.', H),
    solVirnaChapeus: P('Virna, com Chapéu para Todos', 3, 1100, 1700, 'amor', BEM, '👒', 'virna-chapeus', h('entrar', 'curar', 'Ao entrar: um chapéu para cada cabeça. Recupere 600 de Paciência.', { n: 600 }), 'O tamanho era um só. O jumento ficou ótimo.', H),
    solPedroVagao: P('Pedro, Empurrando o Trem', 4, 1900, 1000, 'resenha', BEM, '🚃', 'pedro-vagao', h('venceu', 'temperar', 'Pegou embalo: quando vence uma batalha, ganha 300 de ATQ enquanto estiver no campo.', { n: 300 }), 'O trem quebrou às duas. Chegou às três, correndo.', H),
    solMilenaLhama: P('Milena, no Galope da Lhama', 4, 1700, 1300, 'bicho', BEM, '🦙', 'milena-lhama', h('sempre', 'atacaDireto', 'Cortou pela caatinga: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).'), 'O freio da lhama é a vontade dela.', H),
    // ---------- Truques ----------
    solRede: T('A Última Rede na Sombra', 'normal', '🛏️', 'rede', 'cardapio', 'Deite e escolha 1: recupere 1000 de Paciência; ou o seu Personagem mais forte ganha 800 de ATQ neste turno; ou compre 1 carta.', 'Balança sozinha, mesmo sem vento. Está chamando.', { ...H, ops: [{ id: 'soneca', nome: 'Uma Soneca', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'embalo', nome: 'Sair no Embalo', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'embaixo', nome: 'Olhar Embaixo', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }] }),
    solTatus: T('Dois Tatus de Plantão', 'normal', '🦔', 'tatus', 'fichas', 'Entram no seu campo 2 fichas Tatuzinho (1 estrela, ATQ 400, DEF 800), em defesa. Servem de sacrifício.', 'Um cava. O outro finge que cava.', { ...H, qualFicha: 'tatuzinho', n: 2 }),
    solAssalto: T('Assalto ao Trem do Meio-Dia', 'normal', '🚂', 'assalto', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', '"Mãos ao alto!" O trem inteiro se espreguiçou.', { ...H, ...adv }),
    solGuardaSol: T('O Guarda-Sol de Praia', 'rapida', '⛱️', 'guarda-sol', 'blindar', 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', 'A praia fica a quarenta léguas. O guarda-sol não sabe.', { ...H, gatilho: 'ataque' }),
    solForaDaCidade: T('Fora da Cidade até o Pôr do Sol', 'normal', '🌇', 'fora-da-cidade', 'ferias', '1 Personagem do adversário sai do campo, perde o próximo turno do dono e volta no turno seguinte dele.', 'O sol não se põe aqui. Ninguém pensou nessa parte.', { ...H, ...adv }),
    solMiragem: T('Não Era Miragem', 'normal', '🫠', 'miragem', 'reviver', 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 5 estrelas).', 'Veio andando do horizonte. Trazia até o troco.', { ...H, nivelMax: 5 }),
    // ---------- Indiretas ----------
    solSesta: I('Bateu a Sesta', 'invocacao', '😴', 'sesta', 'adormecer', 'Quando o adversário invocar um Personagem: ele pega no sono e fica virado para baixo, em defesa.', 'Desceu do cavalo dormindo. O cavalo também.', H),
    solRedemoinho: I('O Redemoinho de Poeira', 'ataque', '🌪️', 'redemoinho', 'encerrarBatalha', 'Quando o adversário atacar: a poeira subiu. O ataque para, e a Batalha dele acaba.', 'Quando baixou, estavam todos de chapéu trocado.', H),
    solTroco: I('O Troco em Rapadura', 'dano', '🪙', 'troco', 'troco', 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', 'Não tinha moeda. Tinha pontaria.', { ...H, n: 1500 }),
    solEspinho: I('Caiu em Cima do Cacto', 'destruido', '🌵', 'cacto', 'destruir', 'Quando um Personagem seu for para o Cemitério: leve junto 1 Personagem do adversário.', 'Procurou onde segurar. Achou.', { ...H, ...adv }),
    solPlaca: I('A Placa Virada', 'ataque', '🪧', 'placa', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Seguiu a seta. Invadiu a própria casa.', H),
  });
  /* Sincros: dois Personagens seus com as mesmas estrelas. lado: só na campanha; pede e mesa: só fora dela. */
  const S = (nome, nivel, atk, def, attr, arte, foto, hab, sabor, op) => ({ mundo: 'oeste', nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: `carta-sincro-oeste-${foto}`, hab, sabor, ...op });
  const bem = { ...H, lado: 'bem' }, mal = { ...H, lado: 'mal' };
  Object.assign(window.SINCROS, {
    sincSolDiligencia: S('Pedro e Milena, a Diligência sem Freio', 4, 2500, 2000, 'resenha', '🐎', 'diligencia', h('entrar', 'destruirFundoAdv', 'Ao entrar: passou por cima da cerca. Mande 1 carta da fila de trás do adversário para o Cemitério.', { n: 1 }), 'Um segura as rédeas. A outra soltou as rédeas.', bem),
    sincSolForro: S('O Forró da Bodega', 3, 1800, 2000, 'familia', '🪗', 'forro', h('entrar', 'curar', 'Ao entrar: arrastaram as mesas. Recupere 900 de Paciência.', { n: 900 }), 'Começou às oito. É meio-dia. Ninguém entende.', bem),
    sincSolCobradores: S('Os Cobradores da Sombra', 4, 2600, 1800, 'familia', '💼', 'cobradores', h('entrar', 'devolver', 'Ao entrar: despejo imediato. 1 Personagem do adversário volta para a mão.', adv), 'Vieram os três. A sombra deu para um.', mal),
    sincSolCofre: S('O Cofre com Cadeira de Balanço', 3, 1700, 2300, 'amor', '🔒', 'cofre', h('entrar', 'danoTodos', 'Ao entrar: cobrou pela visita. O adversário perde 500 de Paciência.', { n: 500 }), 'Dentro tem uma rede dobrada e um ventilador.', mal),
    sincOesAmigos: S('Carlos e Pedro, Dois num Jumento Só', 4, 2500, 2000, 'resenha', '🫏', 'amigos', h('entrar', 'comprar', 'Ao entrar: um guiou, o outro segurou a mala. Compre 1 carta.', { n: 1 }), 'O jumento pediu para descer.', { mesa: true, pede: ['Carlos', 'Pedro'] }),
    sincOesPrimas: S('Virna e Milena, as Mais Procuradas', 4, 2400, 2200, 'amor', '📜', 'primas', h('entrar', 'enfraquecerTodos', 'Ao entrar: a cidade fechou as janelas. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.', { n: 500 }), 'O crime: levaram a sobremesa inteira. As duas confirmam.', { mesa: true, pede: ['Virna', 'Milena'] }),
  });
})();
