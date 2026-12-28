/* Duelo em Família · o Mar de Domingo (v182): o mundo dos piratas, para a campanha 6 ("Sorvete ou Feijão?") e para todos os duelos.
   - mar...  : a coleção do mundo (o baralho "Piratas" do menu).
   - onda... : as cartas da campanha (historia: true), que também entram nos outros duelos.
   Este mundo não tem recurso próprio: cada carta faz o que está escrito nela.
   O nome do Lugar é o do cenário dele (campos/marPorto, campos/marIlha). Carregar depois de cartas-temas.js e antes de cartas-mesa.js.
   Pedidos das artes: PARTE 20 de acervo/PROMPTS-HISTORIA.txt. */
(() => {
  window.MUNDOS_PC.mar = window.MUNDOS.mar = 'O Mar de Domingo';
  const h = (quando, fx, texto, op = {}) => ({ quando, fx, ...op, texto });
  const adv = { alvo: 'parenteAdv' }, meu = { alvo: 'parenteMeu' };
  const casal = (nome, n) => h('sempre', 'casal', `Com ${nome === 'Zenê' ? 'o Tio Zenê' : nome === 'Carlos' || nome === 'Pedro' ? 'o ' + nome : 'a ' + nome} no seu campo, ganha ${n} de ATQ e DEF.`, { nomes: [nome], n });
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, hab, sabor, op) => ({ mundo: 'mar', nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: `carta-mar-${foto}`, hab, sabor, ...op });
  const T = (nome, sub, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'mar', nome, tipo: 'truque', sub, arte, foto: `${sub === 'lugar' ? 'lugar' : 'carta'}-mar-${foto}`, fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'mar', nome, tipo: 'indireta', sub: gatilho === 'ativacao' ? 'resposta' : 'normal', gatilho, arte, foto: `carta-mar-${foto}`, fx, efeito, sabor, ...op });
  const TRIP = 'A Tripulação', PORTO = 'O Porto', BICHO = 'Mascotes';
  Object.assign(window.FICHAS, {
    colherinha: { mundo: 'mar', nome: 'Colherzinha de Sorvete', nivel: 1, atk: 500, def: 500, attr: 'familia', arte: '🥄', foto: 'carta-mar-colherinha', sabor: 'Chegou antes do sorvete. Está pronta desde ontem.' },
  });
  Object.assign(window.CARTAS, {
    /* ================= a coleção ================= */
    marCarlos: P('Carlos, o Navegador do Mapa', 4, 1500, 1500, 'estudo', TRIP, '🧭', 'carlos', h('entrar', 'espiarTopo', 'Ao entrar: virou o mapa de lado. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'O mapa estava de cabeça para baixo. O navio também foi.'),
    marVirna: P('Virna, a Imediata do Navio', 4, 1400, 1700, 'amor', TRIP, '⚓', 'virna', h('entrar', 'curar', 'Ao entrar: distribuiu colete e protetor solar. Recupere 700 de Paciência.', { n: 700 }), 'Conta a tripulação de hora em hora. Sempre sobra um.'),
    marPedro: P('Pedro, o Canhoneiro', 4, 1800, 1200, 'resenha', TRIP, '💣', 'pedro', h('sempre', 'perfura', 'Braço de canhão: quando ele ataca um Personagem em defesa, a força que sobra vira dano.'), 'O canhão quebrou em março. Ele joga a bala com a mão.'),
    marMilena: P('Milena, a Vigia da Gávea', 4, 1600, 1300, 'bicho', TRIP, '🔭', 'milena', h('entrar', 'enfraquecer', 'Ao entrar: viu primeiro. 1 Personagem de adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'Gritou "terra à vista". Era um cardume.'),
    marCarlosLivros: P('Carlos e a Biblioteca que Afundou', 6, 2100, 2200, 'estudo', TRIP, '📚', 'carlos-livros', [h('entrar', 'recuperarTruque', 'Ao entrar: secou uma página no varal. Traga 1 Truque do seu Cemitério de volta para a mão.'), casal('Virna', 500)], 'Salvou os livros primeiro. Depois lembrou do bote.'),
    marVirnaTempestade: P('Virna, a Capitã da Tempestade', 6, 2300, 2100, 'amor', TRIP, '🌩️', 'virna-tempestade', [h('entrar', 'enfraquecerTodos', 'Ao entrar: mandou o vento sossegar. Os Personagens dos adversários perdem 400 de ATQ até o fim do turno.', { n: 400 }), casal('Carlos', 500)], 'O trovão pediu licença antes de fazer barulho.'),
    marPedroAncora: P('Pedro e a Âncora de Academia', 6, 2400, 1800, 'resenha', TRIP, '🏋️', 'pedro-ancora', [h('sempre', 'escudoTurno', 'Na primeira vez, em cada turno, que ele iria para o Cemitério, ele não vai.'), casal('Milena', 500)], 'Três séries de doze. O navio saiu do lugar na segunda.'),
    marMilenaPolvo: P('Milena e o Polvo de Estimação', 7, 3000, 2200, 'bicho', TRIP, '🐙', 'milena-polvo', [h('entrar', 'devolver', 'Ao entrar: o polvo abraçou um. 1 Personagem de adversário volta para a mão.', adv), casal('Pedro', 500)], 'Oito braços, todos pedindo carinho ao mesmo tempo.'),
    marZene: P('Tio Zenê, o Pirata Avarento', 6, 2300, 2100, 'familia', PORTO, '🦜', 'tio-zene', [h('sempre', 'maoCheia', 'Mão de Vaca: ganha 100 de ATQ por cada carta na sua mão.', { n: 100 }), h('entrar', 'danoTodos', 'Ao entrar: cobrou pelo uso do mar. Cada adversário perde 300.', { n: 300 })], 'Pirata desde o tempo da locadora.', { chama: ['Rosely'] }),
    marRosely: P('Tia Rosely, a Cozinheira de Bordo', 3, 800, 1600, 'familia', PORTO, '🍲', 'tia-rosely', [h('entrar', 'cem', 'Ao entrar: qualquer cem já ajuda. Cada adversário perde 100 e você recupera 100 por cada um.', { n: 100 }), casal('Zenê', 600)], 'Peixe na segunda, peixe na terça, surpresa na quarta. Era peixe.'),
    marBibia: P('Tia Bibia, a Rádio do Convés', 3, 1000, 1500, 'familia', PORTO, '📯', 'tia-bibia', h('turno', 'danoTodos', 'No começo do seu turno: perguntou da família de novo. Cada adversário perde 100.', { n: 100 }), 'As notícias chegam antes do navio.'),
    marLucymar: P('Dona Lucymar, o Farol da Costa', 4, 1000, 2000, 'familia', PORTO, '🗼', 'lucymar', h('sempre', 'aura', 'De olho no mar: seus Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ.', { nomes: ['Virna'], def: 700, atk: 200 }), 'Acende a luz às dez. É para voltar às dez.'),
    marHeitor: P('Heitor, o Corsário Desconfiado', 5, 2250, 1800, 'familia', PORTO, '🏴‍☠️', 'heitor', h('sempre', 'porAliado', 'Irmão mais velho: ganha 400 de ATQ por cada Carlos no seu campo.', { nomes: ['Carlos'], n: 400 }), 'Revistou o próprio barco. Achou suspeito.'),
    marPaulo: P('Paulo Solares, o Cartógrafo Atrasado', 4, 1500, 1500, 'estudo', PORTO, '🗺️', 'paulo', [h('entrar', 'comprar', 'Ao entrar: trouxe os mapas do mês passado. Compre 2 cartas.', { n: 2 }), h('sair', 'descartarMeu', 'Ao sair: levou um seu por engano. Você descarta 1 aleatória.', { n: 1 })], 'Terminou de desenhar a ilha. A ilha já tinha afundado.'),
    marGoodEnd: P('Good End, o Almirante', 6, 2200, 2200, 'estudo', PORTO, '🎖️', 'good-end', h('sempre', 'aura', 'Ordem no convés: seus outros Personagens 🎓 Estudo ganham 500 de ATQ.', { attr: 'estudo', atk: 500 }), 'Pagou a passagem da tripulação inteira. Só de ida, por enquanto.'),
    marCaique: P('Caíque, o Náufrago', 3, 1200, 900, 'amor', PORTO, '🏝️', 'caique', h('sempre', 'sozinho', 'Se for o único Personagem no seu campo, ganha 800 de ATQ.', { n: 800 }), 'Passou três barcos. Ele disse que estava bem ali.'),
    marVenancio: P('Venâncio, o Falso Capitão', 4, 1000, 1000, 'resenha', PORTO, '🥸', 'venancio', h('entrar', 'copiarForca', 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.', adv), 'O chapéu convenceu todo mundo. O papagaio era um espanador.'),
    marGemeos: P('Kauã e Ian, os Grumetes', 3, 1200, 1200, 'resenha', PORTO, '🪣', 'gemeos', h('entrar', 'buscar', 'Ao entrar: estava embaixo do balde. Busque no baralho O Mapa do Tesouro.', { nomes: ['Mapa do Tesouro'], qualquer: true }), 'Um esfrega o convés. O outro passa por cima.'),
    marLhama: P('A Lhama Marinheira', 3, 1300, 1200, 'bicho', BICHO, '🦙', 'lhama', casal('Milena', 400), 'Não enjoa. Cospe por esporte.', { chama: ['Milena'] }),
    marAmora: P('Amora, a Gata de Bordo', 3, 1100, 1200, 'bicho', BICHO, '🐈‍⬛', 'amora', h('entrar', 'enfraquecer', 'Ao entrar: deitou em cima do leme. 1 Personagem de adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'Caça ratos, peixes e o dedão do capitão.', { chama: ['Virna'] }),
    marGataMae: P('Gata Mãe, a Dona do Convés', 4, 900, 2100, 'bicho', BICHO, '🐟', 'gata-mae', h('sair', 'voltarMao', 'Sete vidas: quando vai para o Cemitério, volta para a sua mão.'), 'Caiu no mar uma vez. O mar pediu desculpa.'),
    marCarlotinho: P('Carlotinho, a Figura de Proa', 4, 900, 2100, 'bicho', BICHO, '🧸', 'carlotinho', h('sempre', 'provoca', 'Enquanto ele estiver para cima, o adversário só pode atacar o Carlotinho.'), 'Vai na frente do navio. Leva a primeira onda e a última.'),
    // truques
    marMapa: T('O Mapa do Tesouro', 'normal', '🗺️', 'mapa', 'comprar', 'Compre 2 cartas.', 'O X marca o lugar. A gordura de pastel também.', { n: 2 }),
    marBala: T('Bala de Canhão', 'normal', '💥', 'bala', 'enfraquecer', '1 Personagem do adversário perde 800 de ATQ até o fim do turno.', 'Passou raspando. O penteado não voltou.', { n: 800, ...adv }),
    marLuneta: T('A Luneta da Família', 'equip', '🔭', 'luneta', 'equipar', 'Equipe a um Personagem seu: ele ganha 500 de ATQ. Se for uma Milena, ganha 900. Se ele sair do campo, o Equipamento vai junto.', 'Dá para ver a casa da tia. E o que ela está cozinhando.', { ...meu, alvoAttr: 'bicho', equip: { atk: 500, nomes: ['Milena'], atkNome: 900 } }),
    marCaldo: T('Caldo de Peixe', 'rapida', '🍵', 'caldo', 'curar', 'Recupere 800 de Paciência.', 'Levanta marinheiro, náufrago e visita.', { n: 800 }),
    marCorda: T('Abordagem pela Corda', 'normal', '🪢', 'corda', 'diretoAgora', '1 Personagem seu pode atacar direto neste turno, mesmo com gente na frente (tira metade do ATQ dele).', 'Bonito na ida. Na volta, bateu no mastro.', meu),
    marRede: T('Rede de Pesca', 'normal', '🕸️', 'rede', 'prender', '1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', 'Veio junto uma bota, um siri e uma reclamação.', adv),
    marVento: T('Vento a Favor', 'normal', '⛵', 'vento', 'buffTodos', 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', 'O navio foi. Os chapéus foram antes.', { n: 500 }),
    marPorto: T('O Porto de Domingo', 'lugar', '🛶', 'porto', 'lugar', 'Fica no campo. Em todo turno seu, peixe frito na beira do cais: ganhe 250 de Paciência.', 'Todo barco chega para o almoço.', { alvoAttr: 'familia', lugar: { cada: 1, fx: 'curar', n: 250, texto: 'peixe frito na beira do cais: ganhe 250 de Paciência.' } }),
    marIlha: T('A Ilha do X', 'lugar', '❌', 'ilha', 'lugar', 'Fica no campo. A cada 2 turnos seus, cavou mais um buraco: compre 1 carta.', 'O X é grande. O problema é que são quarenta.', { alvoAttr: 'estudo', lugar: { cada: 2, fx: 'comprar', n: 1, texto: 'cavou mais um buraco: compre 1 carta.' } }),
    // indiretas
    marOnda: I('Onda na Cara', 'ataque', '🌊', 'onda', 'anularAtaque', 'Quando um adversário atacar você: veio uma onda do nada. Anule o ataque.', 'Abriu a boca para gritar. Engoliu um camarão.'),
    marTubarao: I('Tem Tubarão Aí', 'invocacao', '🦈', 'tubarao', 'destruirInvocado', 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', 'Avisaram. Ele achou que era boia.', { minAtk: 1500 }),
    marBandeira: I('A Bandeira Trocada', 'ataque', '🏁', 'bandeira', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Atirou no inimigo. Era o primo.'),
    marMare: I('A Maré Levou', 'invocacao', '🏖️', 'mare', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Dormiu na boia. Acordou no outro estado.'),
    marEnjoo: I('Enjoo de Mar', 'ataque', '🤢', 'enjoo', 'enfraquecerAtacante', 'Quando um adversário atacar você: o convés balançou. O Personagem que atacou perde 800 de ATQ até o fim do turno.', 'Ficou da cor da bandeira do vizinho.', { n: 800 }),
    marGarrafa: I('Mensagem na Garrafa', 'ativacao', '🍾', 'garrafa', 'anularAtivacao', 'Quando um adversário ativar um Truque ou Indireta: anule a ativação.', 'Dizia: "não faça isso". Chegou na hora certa.'),
  });
  window.DECKS.mar = [
    ['marCarlos', 2], ['marVirna', 2], ['marPedro', 2], ['marMilena', 2], ['marCarlosLivros', 1], ['marVirnaTempestade', 1], ['marPedroAncora', 1], ['marMilenaPolvo', 1],
    ['marZene', 1], ['marRosely', 1], ['marBibia', 1], ['marLucymar', 1], ['marHeitor', 1], ['marPaulo', 1], ['marGoodEnd', 1], ['marCaique', 1], ['marVenancio', 1], ['marGemeos', 1],
    ['marLhama', 1], ['marAmora', 1], ['marGataMae', 1], ['marCarlotinho', 1],
    ['marMapa', 2], ['marBala', 2], ['marLuneta', 1], ['marCaldo', 2], ['marCorda', 1], ['marRede', 1], ['marVento', 2], ['marPorto', 1], ['marIlha', 1],
    ['marOnda', 2], ['marTubarao', 1], ['marBandeira', 1], ['marMare', 1], ['marEnjoo', 1], ['marGarrafa', 2],
  ];
  const chama = (nome, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel: 4, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de 4 estrelas (1 vez por turno).` });
  Object.assign(window.COMBOS_TEMAS, { marCarlos: chama('Pedro', 'Ao entrar: precisava de alguém para remar.'), marPedro: chama('Carlos', 'Ao entrar: perguntou para que lado era.'), marVirna: chama('Milena', 'Ao entrar: chamou a prima no convés.'), marMilena: chama('Virna', 'Ao entrar: gritou lá de cima.') });

  /* ================= as cartas da campanha 6 =================
     Bem (A Tripulação da Boa Colher): divide tudo, chama reforço e cuida de quem caiu.
     Mal (Os Donos do Freezer): cava o quintal dos outros, congela e guarda só para si. */
  const H = { historia: true }, BEM = 'A Tripulação da Boa Colher', MAL = 'Os Donos do Freezer';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    ondaCarlosCapitao: P('Carlos, o Capitão que Cava', 7, 2900, 2300, 'estudo', 'O Vilão', '⛏️', 'carlos-capitao', [
      h('entrar', 'destruirFundoAdv', 'Ao entrar: cavou no quintal dos outros. Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', { n: 2 }),
      h('causou', 'comprar', 'Quando ele tira Paciência em batalha: achou alguma coisa no buraco. Compre 1 carta.', { n: 1 })], 'Trinta e nove buracos. O mapa dizia "não cave".', H),
    ondaVirnaRainha: P('Virna, a Rainha dos Sete Freezers', 7, 2800, 2600, 'amor', 'A Vilã', '👑', 'virna-rainha', [
      h('entrar', 'enfraquecerTodos', 'Ao entrar: abriu as sete portas. Os Personagens do adversário perdem 400 de ATQ até o fim do turno.', { n: 400 }),
      h('ativar', 'congelar', 'Uma vez por turno: 1 Personagem do adversário congela e vira para baixo, em defesa.', adv)], 'Cada pote tem etiqueta, data e alarme.', H),
    ondaCarlosBuraco: P('Carlos, no Buraco Errado', 4, 1700, 1300, 'estudo', MAL, '🕳️', 'carlos-buraco', h('sair', 'comprar', 'Ao sair: mandou um bilhete lá do fundo. Compre 1 carta.', { n: 1 }), 'Cavou tanto que saiu no quintal da vizinha.', H),
    ondaVirnaEtiqueta: P('Virna, Etiquetando o Mar', 4, 1600, 1600, 'amor', MAL, '🏷️', 'virna-etiqueta', h('rapido', 'enfraquecerInvocado', 'Efeito rápido (1 vez por turno): quando o adversário invocar um Personagem, ela cola uma etiqueta nele. Ele perde 800 de ATQ até o fim do turno.', { gatilho: 'invocacao', n: 800 }), 'Colou o nome dela numa baleia. A baleia aceitou.', H),
    ondaZeneFreezer: P('Tio Zenê, Alugando o Freezer', 5, 2250, 1900, 'familia', MAL, '🧊', 'zene-freezer', h('turno', 'danoTodos', 'No começo do seu turno: venceu a diária do freezer. O adversário perde 200 de Paciência.', { n: 200 }), 'Cobra por prateleira. A luz é à parte.', H),
    ondaHeitorAncora: P('Heitor, de Guarda no Pote', 4, 1500, 1900, 'familia', MAL, '🫙', 'heitor-pote', h('defender', 'enfraquecerAtacante', 'Quando for atacado em defesa: pediu a senha do pote. O atacante perde 600 de ATQ.', { n: 600 }), 'Ninguém encosta no pote. Nem quem mandou guardar.', H),
    // ---------- os heróis ----------
    ondaCarlosCartografo: P('Carlos, o Capitão da Boa Colher', 7, 2700, 2500, 'estudo', 'O Herói', '🥄', 'carlos-heroi', [
      h('entrar', 'invocarDoBaralho', 'Ao entrar: chamou a tripulação. Um Personagem de até 3 estrelas vem do baralho direto para o campo.', { nivelMax: 3 }),
      h('sempre', 'aura', 'Todo mundo rema: seus outros Personagens ganham 200 de ATQ e 200 de DEF.', { atk: 200, def: 200 })], 'Leva uma colher para cada um. E uma de reserva.', H),
    ondaVirnaFarol: P('Virna, a Capitã do Farol', 7, 2700, 2700, 'amor', 'A Heroína', '🏮', 'virna-heroi', [
      h('entrar', 'resgatar', 'Ao entrar: acendeu o farol. Traga para a mão o Personagem mais forte do seu Cemitério.'),
      h('turno', 'curar', 'No começo do seu turno: chegou mais um barco em casa. Recupere 400 de Paciência.', { n: 400 })], 'Nenhum barco se perde enquanto ela está acordada.', H),
    ondaCarlosBinoculo: P('Carlos, com a Luneta ao Contrário', 3, 1200, 1400, 'estudo', BEM, '🔍', 'carlos-luneta', h('entrar', 'espiarMao', 'Ao entrar: viu tudo pequenininho. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.'), '"Estão longe!", disse ele. Estavam do lado.', H),
    ondaVirnaColete: P('Virna, Distribuindo os Coletes', 3, 1100, 1700, 'amor', BEM, '🦺', 'virna-colete', h('entrar', 'escudar', 'Ao entrar: apertou bem a fivela. Ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.', meu), 'Um tamanho só. Serve em todo mundo, à força.', H),
    ondaPedroRemo: P('Pedro, Remando Sozinho', 4, 1900, 1000, 'resenha', BEM, '🚣', 'pedro-remo', h('venceu', 'temperar', 'Mais uma remada: quando vence uma batalha, ganha 300 de ATQ enquanto estiver no campo.', { n: 300 }), 'O navio tinha vela. Ninguém avisou.', H),
    ondaMilenaGolfinho: P('Milena, em Pé no Golfinho', 4, 1700, 1300, 'bicho', BEM, '🐬', 'milena-golfinho', h('sempre', 'atacaDireto', 'Veio pela água: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).'), 'O golfinho queria passear. Ela queria chegar.', H),
    // ---------- Truques ----------
    ondaPote: T('O Pote de Sorvete Lendário', 'normal', '🍨', 'pote', 'cardapio', 'Abra a tampa e escolha 1: recupere 1000 de Paciência; ou o seu Personagem mais forte ganha 800 de ATQ neste turno; ou compre 1 carta.', 'O rótulo diz sorvete. O rótulo já mentiu antes.', { ...H, ops: [{ id: 'sorvete', nome: 'Era Sorvete!', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'feijao', nome: 'Era Feijão!', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'costura', nome: 'Era Linha de Costura!', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }] }),
    ondaColheres: T('Colher para Todo Mundo', 'normal', '🥄', 'colheres', 'fichas', 'Entram no seu campo 2 fichas Colherzinha de Sorvete (1 estrela, ATQ 500, DEF 500), em defesa. Servem de sacrifício.', 'Ninguém abriu o pote ainda. Já tem fila.', { ...H, qualFicha: 'colherinha', n: 2 }),
    ondaMotim: T('Motim no Convés', 'normal', '✊', 'motim', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', 'Exigiam sobremesa. A causa era justa.', { ...H, ...adv }),
    ondaBoia: T('A Boia de Patinho', 'rapida', '🦆', 'boia', 'blindar', 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', 'Salvou seis adultos e a dignidade de nenhum.', { ...H, gatilho: 'ataque' }),
    ondaPrancha: T('Anda na Prancha!', 'normal', '🪵', 'prancha', 'devolver', 'Mande 1 Personagem do adversário de volta para a mão dele.', 'Pediu para ir de meia. Escorregou no primeiro passo.', { ...H, ...adv }),
    ondaNaufragio: T('Sobreviveu ao Naufrágio', 'normal', '🛟', 'naufragio', 'reviver', 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 5 estrelas).', 'Voltou agarrado numa porta. Cabiam dois.', { ...H, nivelMax: 5 }),
    // ---------- Indiretas ----------
    ondaTampa: I('A Tampa Não Encaixa', 'invocacao', '🫙', 'tampa', 'meiaForca', 'Quando o adversário invocar um Personagem: a tampa era de outro pote. Ele fica com metade do ATQ enquanto estiver no campo.', 'São onze potes e nove tampas. Nenhuma combina.', H),
    ondaRedemoinho: I('O Redemoinho', 'ataque', '🌀', 'redemoinho', 'encerrarBatalha', 'Quando o adversário atacar: o navio dele começou a rodar. O ataque para, e a Batalha dele acaba.', 'Deu catorze voltas. Desceu perguntando o preço.', H),
    ondaColherada: I('Só Uma Colherada', 'dano', '😋', 'colherada', 'cofrinho', 'Quando você perder Paciência: recupere a metade do que perdeu e compre 1 carta.', 'A colher era de servir arroz.', H),
    ondaSoSobrou: I('Só Sobrou o de Passas', 'destruido', '🍇', 'passas', 'destruir', 'Quando um Personagem seu for para o Cemitério: leve junto 1 Personagem do adversário.', 'Ninguém escolhe. Alguém sempre fica com ele.', { ...H, ...adv }),
    ondaPapagaio: I('O Papagaio Repetiu', 'ativacao', '🦜', 'papagaio', 'eco', 'Quando o adversário ativar um Truque: o mesmo efeito acontece para você também.', 'Repetiu o plano inteiro. Em voz alta. Na hora errada.', { ...H, sub: 'normal' }),
  });
  /* Sincros: dois Personagens seus com as mesmas estrelas. lado: só na campanha; pede e mesa: só fora dela. */
  const S = (nome, nivel, atk, def, attr, arte, foto, hab, sabor, op) => ({ mundo: 'mar', nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: `carta-sincro-mar-${foto}`, hab, sabor, ...op });
  const bem = { ...H, lado: 'bem' }, mal = { ...H, lado: 'mal' };
  Object.assign(window.SINCROS, {
    sincOndaRemada: S('Pedro e Milena, a Remada Sincronizada', 4, 2500, 2000, 'resenha', '🚣', 'remada', h('entrar', 'devolver', 'Ao entrar: passaram por cima da marola. 1 Personagem do adversário volta para a mão.', adv), 'Um rema para lá. O outro rema para cá. O barco roda bonito.', bem),
    sincOndaRancho: S('O Rancho do Convés', 3, 1800, 2000, 'familia', '🍲', 'rancho', h('entrar', 'curar', 'Ao entrar: tocou o sino do almoço. Recupere 900 de Paciência.', { n: 900 }), 'Até o inimigo veio com prato.', bem),
    sincOndaEsqueletos: S('A Tripulação de Pijama', 4, 2600, 1800, 'familia', '👻', 'pijama', h('entrar', 'destruirFundoAdv', 'Ao entrar: vieram de madrugada, de meia. Mande 1 carta da fila de trás do adversário para o Cemitério.', { n: 1 }), 'Assaltaram a geladeira do navio. Era a deles.', mal),
    sincOndaFreezer: S('O Freezer Blindado', 3, 1700, 2300, 'amor', '🧊', 'freezer', h('entrar', 'danoTodos', 'Ao entrar: a porta fechou no dedo de alguém. O adversário perde 500 de Paciência.', { n: 500 }), 'Sete cadeados. A chave está dentro.', mal),
    sincMarAmigos: S('Carlos e Pedro, Dois no Mesmo Bote', 4, 2500, 2000, 'resenha', '🛶', 'amigos', h('entrar', 'comprar', 'Ao entrar: um remou, o outro leu o mapa. Compre 1 carta.', { n: 1 }), 'O bote era para um. Eles também não sabiam.', { mesa: true, pede: ['Carlos', 'Pedro'] }),
    sincMarPrimas: S('Virna e Milena, Terror dos Sete Mares', 4, 2400, 2200, 'amor', '🏴‍☠️', 'primas', h('entrar', 'enfraquecerTodos', 'Ao entrar: olharam para o mesmo lado. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.', { n: 500 }), 'O oitavo mar soube e ficou quieto.', { mesa: true, pede: ['Virna', 'Milena'] }),
  });
})();
