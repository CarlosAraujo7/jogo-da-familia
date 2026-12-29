/* Duelo em Família · o Inverno de Cem Domingos (v185): neve, iglu e cobertor, para a campanha 8 ("O Cobertor Curto") e para todos os duelos.
   - nev...  : a coleção do mundo (o baralho "Inverno" do menu).
   - frio... : as cartas da campanha (historia: true), que também entram nos outros duelos.
   Este mundo não tem recurso próprio: cada carta faz o que está escrito nela.
   O nome do Lugar é o do cenário dele (campos/nevCabana, campos/nevTrilha). Carregar depois de cartas-oeste.js e antes de cartas-mesa.js.
   Pedidos das artes: PARTE 23 de acervo/PROMPTS-HISTORIA.txt. */
(() => {
  window.MUNDOS_PC.neve = window.MUNDOS.neve = 'O Inverno de Cem Domingos';
  const h = (quando, fx, texto, op = {}) => ({ quando, fx, ...op, texto });
  const adv = { alvo: 'parenteAdv' }, meu = { alvo: 'parenteMeu' };
  const casal = (nome, n) => h('sempre', 'casal', `Com ${nome === 'Zenê' ? 'o Tio Zenê' : nome === 'Carlos' || nome === 'Pedro' ? 'o ' + nome : 'a ' + nome} no seu campo, ganha ${n} de ATQ e DEF.`, { nomes: [nome], n });
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, hab, sabor, op) => ({ mundo: 'neve', nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: `carta-neve-${foto}`, hab, sabor, ...op });
  const T = (nome, sub, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'neve', nome, tipo: 'truque', sub, arte, foto: `${sub === 'lugar' ? 'lugar' : 'carta'}-neve-${foto}`, fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, fx, efeito, sabor, op) => ({ mundo: 'neve', nome, tipo: 'indireta', sub: gatilho === 'ativacao' ? 'resposta' : 'normal', gatilho, arte, foto: `carta-neve-${foto}`, fx, efeito, sabor, ...op });
  const EXP = 'A Expedição', VILA = 'A Vila', BICHO = 'Mascotes';
  Object.assign(window.FICHAS, {
    pinguim: { mundo: 'neve', nome: 'Pinguim Perdido', nivel: 1, atk: 500, def: 700, attr: 'bicho', arte: '🐧', foto: 'carta-neve-pinguim', sabor: 'Entrou na fila errada. Ficou pela sopa.' },
  });
  Object.assign(window.CARTAS, {
    /* ================= a coleção ================= */
    nevCarlos: P('Carlos, o Explorador de Pantufa', 4, 1500, 1500, 'estudo', EXP, '🧭', 'carlos', h('entrar', 'espiarTopo', 'Ao entrar: consultou o mapa, com luva. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'Leu quarenta livros sobre neve. Nenhum falava da pantufa.'),
    nevVirna: P('Virna, a Tricoteira Relâmpago', 4, 1500, 1700, 'amor', EXP, '🧶', 'virna', h('rapido', 'enfraquecerInvocado', 'Efeito rápido (1 vez por turno): quando o adversário invocar um Personagem, ela enfia um gorro até o nariz dele. Ele perde 600 de ATQ até o fim do turno.', { gatilho: 'invocacao', n: 600 }), 'Fez um cachecol enquanto você lia esta carta.'),
    nevPedro: P('Pedro, o Quebra-Gelo', 4, 1800, 1200, 'resenha', EXP, '⛏️', 'pedro', h('venceu', 'temperar', 'Esquentou: quando vence uma batalha, ganha 300 de ATQ enquanto estiver no campo.', { n: 300 }), 'Quebrou o gelo com uma piada. Depois, com a testa.'),
    nevMilena: P('Milena, no Trenó sem Freio', 4, 1600, 1300, 'bicho', EXP, '🛷', 'milena', h('sempre', 'atacaDireto', 'Desceu por fora: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).'), 'Xingou o trânsito. Estava sozinha na montanha.'),
    nevCarlosGelo: P('Carlos e a Biblioteca de Gelo', 6, 2100, 2200, 'estudo', EXP, '📚', 'carlos-biblioteca', [h('entrar', 'recuperarTruque', 'Ao entrar: descongelou uma página com o bafo. Traga 1 Truque do seu Cemitério de volta para a mão.'), casal('Virna', 500)], 'Proibido fazer silêncio perto da avalanche. Digo, barulho.'),
    nevVirnaUrso: P('Virna e o Urso de Meia', 6, 2200, 2300, 'amor', EXP, '🐻‍❄️', 'virna-urso', [h('ativar', 'escudar', 'Uma vez por turno: ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.', meu), casal('Carlos', 500)], 'São quatro patas. Ela tricotou cinco meias, por garantia.'),
    nevPedroAvalanche: P('Pedro contra a Avalanche', 6, 2400, 1800, 'resenha', EXP, '🏔️', 'pedro-avalanche', [h('sempre', 'escudoTurno', 'Na primeira vez, em cada turno, que ele iria para o Cemitério, ele não vai.'), casal('Milena', 500)], 'Contou como cardio.'),
    nevMilenaMamute: P('Milena e o Mamute de Franja', 7, 2900, 2300, 'bicho', EXP, '🦣', 'milena-mamute', [h('entrar', 'destruirFundoAdv', 'Ao entrar: o mamute passou pelo quintal. Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', { n: 2 }), casal('Pedro', 500)], 'Ele não enxerga nada. Ela corta a franja só no domingo.'),
    nevZene: P('Tio Zenê, o Dono da Lenha', 6, 2300, 2100, 'familia', VILA, '🪵', 'tio-zene', [h('sempre', 'maoCheia', 'Mão de Vaca: ganha 100 de ATQ por cada carta na sua mão.', { n: 100 }), h('entrar', 'danoTodos', 'Ao entrar: cobrou pela fumaça. Cada adversário perde 300.', { n: 300 })], 'Vende a lenha por graveto. O fósforo é à parte.', { chama: ['Rosely'] }),
    nevRosely: P('Tia Rosely, a Sopa das Seis', 3, 800, 1600, 'familia', VILA, '🍲', 'tia-rosely', [h('entrar', 'cem', 'Ao entrar: qualquer cem já ajuda. Cada adversário perde 100 e você recupera 100 por cada um.', { n: 100 }), casal('Zenê', 600)], 'A sopa ferve às seis. Às seis e dois já é picolé.'),
    nevBibia: P('Tia Bibia, a Previsão do Tempo', 3, 1000, 1500, 'familia', VILA, '🌨️', 'tia-bibia', h('turno', 'danoTodos', 'No começo do seu turno: anunciou mais neve. Cada adversário perde 100.', { n: 100 }), 'Amanhã, frio. E a faculdade, como é que tá?'),
    nevLucymar: P('Dona Lucymar, a Fiscal do Casaco', 4, 1000, 2000, 'familia', VILA, '🧥', 'lucymar', h('sempre', 'aura', 'Ninguém sai sem casaco: seus Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ.', { nomes: ['Virna'], def: 700, atk: 200 }), 'Três casacos por cima. Um por baixo, só por precaução.'),
    nevHeitor: P('Heitor, o Guarda da Geleira', 5, 2250, 1800, 'familia', VILA, '🧊', 'heitor', h('sempre', 'porAliado', 'Irmão mais velho: ganha 400 de ATQ por cada Carlos no seu campo.', { nomes: ['Carlos'], n: 400 }), 'Interrogou um boneco de neve. O boneco não colaborou.'),
    nevPaulo: P('Paulo Solares, o Carteiro do Degelo', 4, 1500, 1500, 'estudo', VILA, '📬', 'paulo', [h('entrar', 'comprar', 'Ao entrar: entregou as cartas do inverno passado. Compre 2 cartas.', { n: 2 }), h('sair', 'descartarMeu', 'Ao sair: uma delas era de outro endereço. Você descarta 1 aleatória.', { n: 1 })], 'Entrega assim que derreter.'),
    nevGoodEnd: P('Good End, o Chefe da Expedição', 6, 2200, 2200, 'estudo', VILA, '🎿', 'good-end', h('sempre', 'aura', 'Pagou a passagem de todo mundo: seus outros Personagens 🎓 Estudo ganham 500 de ATQ.', { attr: 'estudo', atk: 500 }), 'Emprestou as luvas. Está aplaudindo com as mãos no bolso.'),
    nevCaique: P('Caíque, o Último do Iglu', 3, 1200, 900, 'amor', VILA, '🛖', 'caique', h('sempre', 'sozinho', 'Se for o único Personagem no seu campo, ganha 800 de ATQ.', { n: 800 }), 'Fez uma lareira para dois. Queimou só de um lado.'),
    nevVenancio: P('Venâncio, o Falso Pinguim', 4, 1000, 1000, 'resenha', VILA, '🥸', 'venancio', h('entrar', 'copiarForca', 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.', adv), 'Já faz três semanas. Os outros pinguins elegeram ele síndico.'),
    nevGemeos: P('Kauã e Ian, a Fábrica de Bolas de Neve', 3, 1200, 1200, 'resenha', VILA, '👬', 'gemeos', h('entrar', 'buscar', 'Ao entrar: abriram o estoque. Busque no baralho a Pilha de Bolas de Neve.', { nomes: ['Pilha de Bolas de Neve'], qualquer: true }), 'Um faz a bola. O outro é o teste de qualidade.'),
    nevLhama: P('A Lhama de Cachecol', 3, 1300, 1200, 'bicho', BICHO, '🦙', 'lhama', casal('Milena', 400), 'O cachecol é de lhama. Ela prefere não comentar.', { chama: ['Milena'] }),
    nevAmora: P('Amora, a Dona do Aquecedor', 3, 1100, 1200, 'bicho', BICHO, '🐈‍⬛', 'amora', h('entrar', 'enfraquecer', 'Ao entrar: tomou o lugar mais quente. 1 Personagem de adversário perde 500 de ATQ até o fim do turno.', { n: 500, ...adv }), 'O aquecedor é para os dois. Ela ocupa os dois lugares.', { chama: ['Virna'] }),
    nevGataMae: P('Gata Mãe, o Cobertor que Ronrona', 4, 900, 2100, 'bicho', BICHO, '🐾', 'gata-mae', h('sair', 'voltarMao', 'Sete vidas: quando vai para o Cemitério, volta para a sua mão.'), 'Esquenta o pé da cama. O dono do pé não pode se mexer.'),
    nevCarlotinho: P('Carlotinho, o Boneco de Neve', 4, 900, 2100, 'bicho', BICHO, '⛄', 'carlotinho', h('sempre', 'provoca', 'Enquanto ele estiver para cima, o adversário só pode atacar o Carlotinho.'), 'Puseram uma cenoura no nariz dele. Ele ficou, por educação.'),
    // truques
    nevMochila: T('A Mochila da Expedição', 'normal', '🎒', 'mochila', 'comprar', 'Compre 2 cartas.', 'Tem corda, bússola, sanduíche e um maiô. Vai que.', { n: 2 }),
    nevBolas: T('Pilha de Bolas de Neve', 'normal', '⚪', 'bolas-neve', 'enfraquecer', '1 Personagem do adversário perde 800 de ATQ até o fim do turno.', 'Uma delas tem uma pedra dentro. Ninguém lembra qual.', { n: 800, ...adv }),
    nevCachecol: T('O Cachecol de Três Metros', 'equip', '🧣', 'cachecol', 'equipar', 'Equipe a um Personagem seu: ele ganha 500 de ATQ. Se for um Pedro, ganha 900. Se ele sair do campo, o Equipamento vai junto.', 'Dá quatro voltas no pescoço e uma no poste.', { ...meu, alvoAttr: 'resenha', equip: { atk: 500, nomes: ['Pedro'], atkNome: 900 } }),
    nevChocolate: T('Chocolate Quente', 'rapida', '☕', 'chocolate', 'curar', 'Recupere 800 de Paciência.', 'O bigode de chocolate é parte do tratamento.', { n: 800 }),
    nevQuebraGelo: T('"E Esse Frio, Hein?"', 'normal', '💬', 'quebra-gelo', 'quedaBraco', '1 Personagem do adversário perde 600 de ATQ, e o seu mais forte ganha 600, até o fim do turno.', 'Três horas de conversa. O assunto foi um só.', { n: 600, ...adv }),
    nevPoste: T('A Língua no Poste', 'normal', '👅', 'lingua-poste', 'prender', '1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', 'Avisaram para não lamber. Foi por isso que lambeu.', adv),
    nevDescida: T('Ladeira Abaixo', 'normal', '🛷', 'ladeira', 'buffTodos', 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', 'Subir levou a manhã inteira. Descer levou o vizinho.', { n: 500 }),
    nevAbraco: T('Abraço de Pinguim', 'normal', '🐧', 'abraco-pinguim', 'chamarIguais', 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', 'Quem está no meio não sai. Quem está fora empurra.'),
    nevCabana: T('A Cabana da Última Brasa', 'lugar', '🛖', 'cabana', 'lugar', 'Fica no campo. Em todo turno seu, cabe mais um perto do fogo: ganhe 250 de Paciência.', 'A brasa é do tamanho de uma moeda. A família inteira está em volta.', { alvoAttr: 'familia', lugar: { cada: 1, fx: 'curar', n: 250, texto: 'cabe mais um perto do fogo: ganhe 250 de Paciência.' } }),
    nevTrilha: T('A Trilha das Pegadas', 'lugar', '👣', 'trilha', 'lugar', 'Fica no campo. A cada 2 turnos seus, achou alguma coisa que caiu do bolso de alguém: compre 1 carta.', 'Seguiu as pegadas o dia inteiro. Eram as próprias.', { alvoAttr: 'bicho', lugar: { cada: 2, fx: 'comprar', n: 1, texto: 'achou alguma coisa que caiu do bolso de alguém: compre 1 carta.' } }),
    // indiretas
    nevOculos: I('Embaçou o Óculos', 'ataque', '👓', 'oculos-embacado', 'anularAtaque', 'Quando um adversário atacar você: entrou no quentinho e não viu mais nada. Anule o ataque.', 'Pediu desculpa para um cabideiro.'),
    nevGeloFino: I('O Gelo Era Fino', 'invocacao', '🕳️', 'gelo-fino', 'destruirInvocado', 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', 'Tinha uma placa. A placa também afundou.', { minAtk: 1500 }),
    nevEscorregao: I('Escorregou na Calçada', 'ataque', '🧊', 'escorregao', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Tentou se segurar em alguém. Conseguiu.'),
    nevCasaco: I('Voltou para Pegar o Casaco', 'invocacao', '🚪', 'pegar-casaco', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Pôs o pé para fora. O pé votou contra.'),
    nevMeia: I('Pisou na Neve de Meia', 'fimTurno', '🧦', 'meia-molhada', 'cansar', 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', 'O dia acabou ali. O resto foi só reclamação.'),
    nevEspirro: I('Espirro na Hora H', 'ativacao', '🤧', 'espirro', 'anularAtivacao', 'Quando um adversário ativar um Truque ou Indireta: anule a ativação.', '"Saúde!", disse todo mundo. Ninguém lembra o que ele ia fazer.'),
  });
  window.DECKS.neve = [
    ['nevCarlos', 2], ['nevVirna', 2], ['nevPedro', 2], ['nevMilena', 2], ['nevCarlosGelo', 1], ['nevVirnaUrso', 1], ['nevPedroAvalanche', 1], ['nevMilenaMamute', 1],
    ['nevZene', 1], ['nevRosely', 1], ['nevBibia', 1], ['nevLucymar', 1], ['nevHeitor', 1], ['nevPaulo', 1], ['nevGoodEnd', 1], ['nevCaique', 1], ['nevVenancio', 1], ['nevGemeos', 1],
    ['nevLhama', 1], ['nevAmora', 1], ['nevGataMae', 1], ['nevCarlotinho', 1],
    ['nevMochila', 2], ['nevBolas', 2], ['nevCachecol', 1], ['nevChocolate', 2], ['nevQuebraGelo', 1], ['nevPoste', 1], ['nevDescida', 1], ['nevAbraco', 1], ['nevCabana', 1], ['nevTrilha', 1],
    ['nevOculos', 2], ['nevGeloFino', 1], ['nevEscorregao', 1], ['nevCasaco', 1], ['nevMeia', 1], ['nevEspirro', 2],
  ];
  const chama = (nome, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel: 4, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de 4 estrelas (1 vez por turno).` });
  Object.assign(window.COMBOS_TEMAS, { nevCarlos: chama('Pedro', 'Ao entrar: atolou até o joelho.'), nevPedro: chama('Carlos', 'Ao entrar: precisava de plateia.'), nevVirna: chama('Milena', 'Ao entrar: tinha um gorro do tamanho da prima.'), nevMilena: chama('Virna', 'Ao entrar: passou e puxou a prima para o trenó.') });

  /* ================= as cartas da campanha 8 =================
     Bem (A Roda da Fogueira): junta gente, aquece e traz de volta quem ficou para trás.
     Mal (A Corte do Casulo): puxa o cobertor, congela e hiberna. */
  const H = { historia: true }, BEM = 'A Roda da Fogueira', MAL = 'A Corte do Casulo';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    frioCarlosConde: P('Carlos, o Conde do Casulo', 7, 2900, 2300, 'estudo', 'O Vilão', '🌯', 'carlos-conde', [
      h('entrar', 'devolver', 'Ao entrar: puxou o cobertor de uma vez. 1 Personagem do adversário volta para a mão.', adv),
      h('causou', 'comprar', 'Quando ele tira Paciência em batalha: deu mais uma volta no cobertor. Compre 1 carta.', { n: 1 })], 'Está todo enrolado. Para atacar, ele rola.', H),
    frioVirnaImperatriz: P('Virna, a Imperatriz do Pé Gelado', 7, 2800, 2600, 'amor', 'A Vilã', '🦶', 'virna-imperatriz', [
      h('entrar', 'congelar', 'Ao entrar: encostou o pé nas costas de alguém. 1 Personagem do adversário congela e vira para baixo, em defesa.', adv),
      h('turno', 'danoTodos', 'No começo do seu turno: encostou o outro pé. O adversário perde 200 de Paciência.', { n: 200 })], 'O pé dela chega antes. Três segundos antes.', H),
    frioCarlosBurrito: P('Carlos, Enrolado até o Nariz', 4, 1700, 1300, 'estudo', MAL, '🥟', 'carlos-enrolado', h('sair', 'comprar', 'Ao sair: caiu uma carta de dentro do cobertor. Compre 1 carta.', { n: 1 }), 'Não acha os braços desde terça.', H),
    frioVirnaPe: P('Virna, Procurando Onde Esquentar o Pé', 4, 1600, 1600, 'amor', MAL, '🧦', 'virna-pe', h('entrar', 'enfraquecer', 'Ao entrar: achou uma canela. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.', { n: 600, ...adv }), 'Tem meia. Diz que com meia não é a mesma coisa.', H),
    frioZeneMolhada: P('Tio Zenê, Vendendo Lenha Molhada', 5, 2250, 1900, 'familia', MAL, '🪵', 'zene-lenha', h('turno', 'danoTodos', 'No começo do seu turno: cobrou a secagem. O adversário perde 200 de Paciência.', { n: 200 }), 'Não pega fogo. Mas é lenha, ele garante.', H),
    frioHeitorFita: P('Heitor, Medindo o Cobertor', 4, 1500, 1900, 'familia', MAL, '📏', 'heitor-fita', h('defender', 'enfraquecerAtacante', 'Quando for atacado em defesa: passou do limite da fita. O atacante perde 600 de ATQ.', { n: 600 }), 'Um metro e doze para cada lado. Pé conta como corpo.', H),
    // ---------- os heróis ----------
    frioCarlosGuardiao: P('Carlos, o Guardião da Fogueira', 7, 2700, 2500, 'estudo', 'O Herói', '🔥', 'carlos-heroi', [
      h('entrar', 'invocarDoBaralho', 'Ao entrar: abriu espaço na roda. Um Personagem de até 3 estrelas vem do baralho direto para o campo.', { nivelMax: 3 }),
      h('sempre', 'aura', 'Perto do fogo: seus outros Personagens ganham 200 de ATQ e 200 de DEF.', { atk: 200, def: 200 })], 'Não deixa apagar. Nem para dormir, nem para ir ao banheiro.', H),
    frioVirnaCostureira: P('Virna, a Costureira do Inverno', 7, 2700, 2700, 'amor', 'A Heroína', '🪡', 'virna-heroi', [
      h('entrar', 'resgatar', 'Ao entrar: costurou de volta quem tinha se soltado. Traga para a mão o Personagem mais forte do seu Cemitério.'),
      h('turno', 'curar', 'No começo do seu turno: mais um retalho na colcha. Recupere 400 de Paciência.', { n: 400 })], 'Cada ponto é um lugar a mais.', H),
    frioCarlosBrasa: P('Carlos, Assoprando a Brasa', 3, 1200, 1400, 'estudo', BEM, '🌬️', 'carlos-brasa', h('entrar', 'espiarTopo', 'Ao entrar: clareou um pouquinho. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', { n: 3 }), 'Assoprou por uma hora. Quem esquentou foi ele.', H),
    frioVirnaMeias: P('Virna, com Meias para Todos', 3, 1100, 1700, 'amor', BEM, '🧦', 'virna-meias', h('entrar', 'curar', 'Ao entrar: um par para cada pé. Recupere 600 de Paciência.', { n: 600 }), 'Nenhum par combina. Todos os pés estão quentes.', H),
    frioPedroTora: P('Pedro, com a Tora nas Costas', 4, 1900, 1000, 'resenha', BEM, '🪓', 'pedro-tora', h('venceu', 'atropelar', 'Quando ele vence uma batalha: virou de lado sem avisar. O adversário perde a metade do ATQ de quem caiu.'), 'Trouxe a árvore inteira. O ninho veio junto, com o dono.', H),
    frioMilenaPinguins: P('Milena, no Comboio dos Pinguins', 4, 1500, 1300, 'bicho', BEM, '🐧', 'milena-pinguins', h('entrar', 'fichas', 'Ao entrar: um deles gostou da carona. Entra no seu campo 1 ficha Pinguim Perdido (1 estrela, ATQ 500, DEF 700), em defesa.', { qualFicha: 'pinguim', n: 1 }), 'Todos em fila, todos de cinto. Ela é a única reclamando.', H),
    // ---------- Truques ----------
    frioCobertor: T('O Último Cobertor', 'normal', '🛏️', 'cobertor', 'cardapio', 'Decida o que cobrir e escolha 1: recupere 1000 de Paciência; ou o seu Personagem mais forte ganha 800 de ATQ neste turno; ou compre 1 carta.', 'Tem um retalho de cada era. O da ponta é de bota de couro.', { ...H, ops: [{ id: 'corpo', nome: 'Cobrir o Corpo', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'pe', nome: 'Cobrir o Pé', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'cabeca', nome: 'Cobrir a Cabeça', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }] }),
    frioPinguins: T('A Fila dos Pinguins', 'normal', '🐧', 'fila-pinguins', 'fichas', 'Entram no seu campo 2 fichas Pinguim Perdido (1 estrela, ATQ 500, DEF 700), em defesa. Servem de sacrifício.', 'Ninguém sabe do que é a fila. Está andando.', { ...H, qualFicha: 'pinguim', n: 2 }),
    frioPuxao: T('Puxão de Cobertor', 'normal', '💤', 'puxao', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', 'Foi dormindo. Voltou com frio e sem entender.', { ...H, ...adv }),
    frioBolsa: T('A Bolsa de Água Quente', 'rapida', '♨️', 'bolsa-quente', 'blindar', 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', 'Passou de pé em pé. Chegou morna no último.', { ...H, gatilho: 'ataque' }),
    frioHiberna: T('Hibernação', 'normal', '🐻', 'hibernacao', 'ferias', '1 Personagem do adversário sai do campo, perde o próximo turno do dono e volta no turno seguinte dele.', 'Pôs o despertador para a primavera. Apertou soneca.', { ...H, ...adv }),
    frioFogo: T('Volta pra Perto do Fogo', 'normal', '🔥', 'perto-do-fogo', 'reviver', 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte (até 5 estrelas).', 'Chegou duro que nem um picolé. Derreteu falando.', { ...H, nivelMax: 5 }),
    // ---------- Indiretas ----------
    frioCurto: I('O Cobertor É Curto', 'invocacao', '🦶', 'cobertor-curto', 'meiaForca', 'Quando o adversário invocar um Personagem: cobriu a cabeça e descobriu o pé. Ele fica com metade do ATQ enquanto estiver no campo.', 'Encolheu as pernas. Descobriu o ombro.', H),
    frioNevasca: I('Nevou Tudo de Uma Vez', 'ataque', '🌨️', 'nevou', 'encerrarBatalha', 'Quando o adversário atacar: caiu a neve do telhado. O ataque para, e a Batalha dele acaba.', 'Só ficou o gorro de fora. O gorro continuou brigando.', H),
    frioBoneco: I('O Boneco de Neve se Mexeu', 'invocacao', '⛄', 'boneco-mexeu', 'copiaPirata', 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', 'Ficou igualzinho. Até a cenoura ficou ofendida.', { ...H, minAtk: 1000 }),
    frioEfeito: I('Efeito Bola de Neve', 'dano', '⚪', 'efeito-bola', 'troco', 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', 'Começou pequena, no alto do morro. Quem jogou mora embaixo.', { ...H, n: 1500 }),
    frioUrso: I('Sono de Urso', 'invocacao', '😴', 'sono-urso', 'adormecer', 'Quando o adversário invocar um Personagem: ele pega no sono e fica virado para baixo, em defesa.', 'Entrou na caverna para se esconder. Já tinha gente roncando.', H),
  });
  /* Sincros: dois Personagens seus com as mesmas estrelas. lado: só na campanha; pede e mesa: só fora dela. */
  const S = (nome, nivel, atk, def, attr, arte, foto, hab, sabor, op) => ({ mundo: 'neve', nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: `carta-sincro-neve-${foto}`, hab, sabor, ...op });
  const bem = { ...H, lado: 'bem' }, mal = { ...H, lado: 'mal' };
  Object.assign(window.SINCROS, {
    sincFrioTreno: S('Pedro e Milena, o Trenó a Dois', 4, 2500, 2000, 'resenha', '🛷', 'treno', h('entrar', 'destruirFundoAdv', 'Ao entrar: passaram por dentro da cerca. Mande 1 carta da fila de trás do adversário para o Cemitério.', { n: 1 }), 'Um pesa e o outro grita. É assim que ele pega velocidade.', bem),
    sincFrioRoda: S('A Roda da Fogueira', 3, 1800, 2000, 'familia', '🔥', 'roda', h('entrar', 'curar', 'Ao entrar: contaram a mesma história de sempre. Recupere 900 de Paciência.', { n: 900 }), 'A frente está quente. As costas mandam lembranças.', bem),
    sincFrioFiscais: S('Os Fiscais do Calor', 4, 2600, 1800, 'familia', '🌡️', 'fiscais', h('entrar', 'devolver', 'Ao entrar: confiscaram a manta. 1 Personagem do adversário volta para a mão.', adv), 'Medem a temperatura da sopa. E cobram a diferença.', mal),
    sincFrioIglu: S('O Iglu com Lareira Dentro', 3, 1700, 2300, 'amor', '🧊', 'iglu-luxo', h('entrar', 'danoTodos', 'Ao entrar: cobrou a visita. O adversário perde 500 de Paciência.', { n: 500 }), 'Muito aconchegante. Está pingando.', mal),
    sincNevAmigos: S('Carlos e Pedro, Dois no Mesmo Casaco', 4, 2500, 2000, 'resenha', '🧥', 'amigos', h('entrar', 'comprar', 'Ao entrar: um usou a manga esquerda, o outro a direita. Compre 1 carta.', { n: 1 }), 'Para coçar o nariz, precisa de votação.', { mesa: true, pede: ['Carlos', 'Pedro'] }),
    sincNevPrimas: S('Virna e Milena, Campeãs da Guerra de Neve', 4, 2400, 2200, 'amor', '❄️', 'primas', h('entrar', 'enfraquecerTodos', 'Ao entrar: atacaram do alto do iglu. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.', { n: 500 }), 'Uma mira. A outra já jogou.', { mesa: true, pede: ['Virna', 'Milena'] }),
  });
})();
