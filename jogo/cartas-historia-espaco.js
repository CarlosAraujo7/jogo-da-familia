/* Duelo em Família · cartas do Modo História, campanha 2 ("O Controle do Ar-Condicionado", na Nave Família).
   Feitas para o duelo 1x1 com o termostato (as regras dele estão no motor.js, TERMO):
   - Bem (A Tripulação): junta Combustível, chama aliados, protege e devolve o ar para os 23 graus.
   - Mal (O Motim): toma o controle, puxa a temperatura para o seu lado, congela, cobra e desliga coisas.
   O Carlos sente frio (vilão: esquenta tudo) e a Virna sente calor (vilã: congela tudo).
   A arte de cada carta está em "foto"; enquanto a do Gemini não chega, vale a provisória de ferramentas/artes_espaco.py. */
Object.assign(window.CARTAS, {
  // ---------- os protagonistas, lado do mal ----------
  naveCarlosFornalha: { mundo: 'espaco', historia: true, nome: 'Carlos, o Almirante da Fornalha', tipo: 'parente', nivel: 7, atk: 2900, def: 2200, attr: 'estudo', papel: 'O Vilão', arte: '🔥', foto: 'carta-espaco-carlos-fornalha',
    hab: [{ quando: 'entrar', fx: 'termo', max: true, pega: true, texto: 'Ao entrar: pegou o controle e segurou o botão. O termostato vai a 37 graus.' }, { quando: 'sempre', fx: 'calor', n: 200, texto: 'No calor, ganha mais 200 de ATQ por nível.' }, { quando: 'ativar', fx: 'acordar', texto: 'Uma vez por turno: ninguém dorme com esse calor. Todos os Personagens do adversário ficam de cara para cima, em ataque.' }],
    sabor: 'Vinte e três graus é frio de velório. Trinta e sete é "quase agradável".' },
  naveVirnaZero: { mundo: 'espaco', historia: true, nome: 'Virna, a Imperatriz do Zero Absoluto', tipo: 'parente', nivel: 7, atk: 2800, def: 2600, attr: 'amor', papel: 'A Vilã', arte: '❄️', foto: 'carta-espaco-virna-zero',
    hab: [{ quando: 'entrar', fx: 'termo', max: true, pega: true, texto: 'Ao entrar: pegou o controle e segurou o botão. O termostato vai a 9 graus.' }, { quando: 'sempre', fx: 'geada', n: 100, texto: 'No frio, os Personagens do adversário perdem mais 100 de ATQ por nível.' }, { quando: 'ativar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Uma vez por turno: 1 Personagem do adversário congela e vira para baixo, em defesa.' }],
    sabor: 'Dorme de janela aberta no espaço. O espaço que se cubra.' },
  naveCarlosCasaco: { mundo: 'espaco', historia: true, nome: 'Carlos, de Casaco no Domingo', tipo: 'parente', nivel: 4, atk: 1700, def: 1300, attr: 'estudo', papel: 'O Motim', arte: '🧥', foto: 'carta-espaco-carlos-casaco',
    hab: { quando: 'entrar', fx: 'termo', d: 1, texto: 'Ao entrar: "tá frio aqui, hein?". O termostato esquenta 1 nível.' },
    sabor: 'Dois casacos, touca, luva e a certeza de que o problema é o ar.' },
  naveVirnaLeque: { mundo: 'espaco', historia: true, nome: 'Virna, de Leque em Punho', tipo: 'parente', nivel: 4, atk: 1500, def: 1700, attr: 'amor', papel: 'O Motim', arte: '🪭', foto: 'carta-espaco-virna-leque',
    hab: { quando: 'entrar', fx: 'termo', d: -1, texto: 'Ao entrar: "tá um forno isso aqui!". O termostato esfria 1 nível.' },
    sabor: 'O leque também serve para apontar culpados.' },
  // ---------- os dois cadetes, agora cada um na sua carta (juntos viram Sincro) ----------
  naveKaua: { mundo: 'espaco', historia: true, nome: 'Kauã, o Cadete Animado', tipo: 'parente', nivel: 3, atk: 1300, def: 1000, attr: 'resenha', papel: 'A Tripulação', arte: '🧑‍🚀', foto: 'carta-espaco-kaua',
    hab: { quando: 'entrar', fx: 'combustivel', n: 1, texto: 'Ao entrar: carregou a caixa certa. Junte 1 de Combustível.' },
    sabor: 'Primeiro dia de estágio. Já derrubou a gravidade.' },
  naveIan: { mundo: 'espaco', historia: true, nome: 'Ian, o Cadete de Ponta-Cabeça', tipo: 'parente', nivel: 3, atk: 900, def: 1500, attr: 'resenha', papel: 'A Tripulação', arte: '🙃', foto: 'carta-espaco-ian',
    hab: [{ quando: 'virar', fx: 'comprar', n: 1, texto: 'Ao ser virado: achou uma carta no teto (que para ele é o chão). Compre 1 carta.' }, { quando: 'defender', fx: 'enfraquecerAtacante', n: 500, texto: 'Quando for atacado em defesa: o atacante mirou no lado errado. Ele perde 500 de ATQ.' }],
    sabor: '"Quem está de cabeça para baixo são vocês."' },
  // ---------- truques e indiretas do bem ----------
  navePilhas: { mundo: 'espaco', historia: true, nome: 'As Pilhas do Controle', tipo: 'truque', sub: 'normal', arte: '🔋', foto: ['carta-espaco-pilhas', 'carta-espaco-venancio'], fx: 'combustivel', n: 2, mais: { fx: 'comprar', n: 1 },
    efeito: 'Junte 2 de Combustível e compre 1 carta.', sabor: 'Duas pilhas palito. A galáxia inteira atrás delas.' },
  naveVinteTres: { mundo: 'espaco', historia: true, nome: 'Vinte e Três Graus!', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '🌡️', foto: ['carta-espaco-vinte-tres', 'carta-espaco-briga-ar'], fx: 'termo', para: 0, pega: true, mais: { fx: 'curar', n: 500 },
    efeito: 'O termostato volta para 23 graus, o controle vem para a sua mão e você recupera 500 de Paciência. Dá para usar quando te atacarem.', sabor: 'O número que ninguém ama e todo mundo aguenta.' },
  naveManutencao: { mundo: 'espaco', historia: true, nome: 'Manutenção Programada', tipo: 'indireta', sub: 'normal', arte: '🛠️', foto: ['carta-espaco-manutencao', 'carta-espaco-paulo'], gatilho: 'ataque', fx: 'prender', mais: { fx: 'combustivel', n: 1 },
    efeito: 'Quando o adversário atacar: o ataque para, e quem atacou fica em manutenção (preso) até o fim do próximo turno dele. Junte 1 de Combustível.', sabor: 'O aviso estava no mural desde a decolagem.' },
  navePostos: { mundo: 'espaco', historia: true, nome: 'Tripulação, aos Seus Postos!', tipo: 'truque', sub: 'normal', arte: '📣', foto: ['carta-espaco-postos', 'lugar-espaco-ponte'], fx: 'chamarIguais',
    efeito: 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', sabor: 'Metade correu para o posto errado, mas correu.' },
  naveReentrada: { mundo: 'espaco', historia: true, nome: 'A Reentrada na Atmosfera', tipo: 'truque', sub: 'normal', arte: '☄️', foto: ['carta-espaco-reentrada', 'carta-espaco-tia-rejane'], fx: 'reviver', nivelMax: 8,
    efeito: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte.', sabor: 'Voltou inteiro, só um pouco defumado.' },
  navePasseio: { mundo: 'espaco', historia: true, nome: 'Conserto do Lado de Fora', tipo: 'truque', sub: 'rapida', arte: '🧑‍🔧', foto: ['carta-espaco-passeio', 'carta-espaco-descompressao'], fx: 'destruirFundoAdv', n: 2,
    efeito: 'Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', sabor: 'Apertou um parafuso. Soltaram-se outros dois.' },
  naveAtalho: { mundo: 'espaco', historia: true, nome: 'O Atalho da Milena', tipo: 'truque', sub: 'normal', arte: '🗺️', foto: ['carta-espaco-atalho', 'carta-espaco-milena-hiperespaco'], fx: 'semSacrificio', mais: { fx: 'comprar', n: 1 },
    efeito: 'Neste turno você pode invocar 1 Personagem sem sacrifício. Compre 1 carta.', sabor: '"Confia." Foi tudo o que ela disse antes da curva.' },
  naveCinto: { mundo: 'espaco', historia: true, nome: 'Apertem os Cintos', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '💺', foto: ['carta-espaco-cinto', 'carta-espaco-milena-piloto'], fx: 'blindar',
    efeito: 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', sabor: 'O Pedro já estava dormindo com o dele.' },
  // ---------- truques e indiretas do mal ----------
  naveNoMaximo: { mundo: 'espaco', historia: true, nome: 'Dedo Preso no Botão', tipo: 'truque', sub: 'normal', arte: '🎛️', foto: ['carta-espaco-no-maximo', 'carta-espaco-alien-ar'], fx: 'termo', max: true, pega: true, mais: { fx: 'comprar', n: 1 },
    efeito: 'O controle vem para a sua mão e o termostato vai ao máximo do seu gosto (37 graus para o Carlos, 9 para a Virna). Compre 1 carta.', sabor: '"Foi sem querer." Durou quarenta segundos.' },
  naveChoque: { mundo: 'espaco', historia: true, nome: 'Choque Térmico', tipo: 'indireta', sub: 'normal', arte: '🥶', foto: ['carta-espaco-choque', 'carta-espaco-briga-ar'], gatilho: 'invocacao', fx: 'adormecer',
    efeito: 'Quando o adversário invocar um Personagem: ele passa mal com a mudança de temperatura e fica virado para baixo, em defesa.', sabor: 'Saiu do corredor a trinta e entrou na sala a nove. O nariz ainda não se decidiu.' },
  naveMotim: { mundo: 'espaco', historia: true, nome: 'O Motim da Tripulação', tipo: 'truque', sub: 'normal', arte: '🏴‍☠️', foto: ['carta-espaco-motim', 'carta-espaco-heitor'], fx: 'controlar', alvo: 'parenteAdv4',
    efeito: 'Traga para o seu campo 1 Personagem de nível 4 ou menos do adversário (ele passa a lutar por você).', sabor: 'Mudou de lado por causa do ar. E do lanche.' },
  naveGravidade: { mundo: 'espaco', historia: true, nome: 'Desligaram a Gravidade', tipo: 'truque', sub: 'normal', arte: '🪐', foto: ['carta-espaco-gravidade', 'carta-espaco-cadetes'], fx: 'semBatalha',
    efeito: 'No próximo turno do adversário, ninguém dele ataca.', sabor: 'Difícil bater em alguém quando o sofá está passando na frente.' },
  naveSinal: { mundo: 'espaco', historia: true, nome: 'Sinal Perdido', tipo: 'indireta', sub: 'normal', arte: '📡', foto: ['carta-espaco-sinal', 'carta-espaco-tia-bibia'], gatilho: 'ativacao', fx: 'anularAtivacao', mais: { fx: 'descartarAtivador' },
    efeito: 'Quando o adversário ativar uma carta: anule. Ele fala sozinho no rádio e descarta 1 carta da mão.', sabor: '"Alô? Alô? Tá me ouvindo? Eu tô te ouvindo."' },
  naveConta: { mundo: 'espaco', historia: true, nome: 'A Conta de Luz da Nave', tipo: 'truque', sub: 'normal', arte: '🧾', foto: ['carta-espaco-conta', 'carta-espaco-tio-zene'], fx: 'cobranca', n: 200,
    efeito: 'O adversário perde 200 de Paciência para cada carta na mão dele.', sabor: 'O ar ligou sozinho o mês inteiro. A conta veio em nome de quem estava mais perto.' },
});

/* v166 · mais 22 cartas da nave, com efeitos variados (o que cada fx faz está no regras-historia.js) */
Object.assign(window.CARTAS, {
  naveCarlosHolograma: { mundo: 'espaco', historia: true, nome: 'Carlos, o Holograma', tipo: 'parente', nivel: 4, atk: 1000, def: 1000, attr: 'estudo', papel: 'A Tripulação', arte: '👤', foto: 'carta-espaco-carlos-holograma',
    hab: { quando: 'entrar', fx: 'copiarForca', alvo: 'parenteAdv', texto: 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.' }, sabor: 'Deixou o holograma na reunião e foi dormir.' },
  naveVirnaNavegadora: { mundo: 'espaco', historia: true, nome: 'Virna, a Navegadora das Estrelas', tipo: 'parente', nivel: 3, atk: 1200, def: 1500, attr: 'amor', papel: 'A Tripulação', arte: '🌌', foto: 'carta-espaco-virna-navegadora',
    hab: { quando: 'entrar', fx: 'espiarTopo', n: 3, texto: 'Ao entrar: traçou a rota. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' }, sabor: 'O mapa tem anos-luz. Ela dobrou em quatro e guardou no bolso.' },
  navePedroEscotilha: { mundo: 'espaco', historia: true, nome: 'Pedro, o Segura-Escotilha', tipo: 'parente', nivel: 4, atk: 900, def: 2100, attr: 'resenha', papel: 'A Tripulação', arte: '🚪', foto: 'carta-espaco-pedro-escotilha',
    hab: { quando: 'sempre', fx: 'provoca', texto: 'Enquanto ele estiver para cima, o adversário só pode atacar o Pedro.' }, sabor: 'A tranca quebrou. Ele virou a tranca.' },
  naveMilenaRe: { mundo: 'espaco', historia: true, nome: 'Milena, de Ré no Hiperespaço', tipo: 'parente', nivel: 4, atk: 1700, def: 1000, attr: 'bicho', papel: 'A Tripulação', arte: '🚀', foto: 'carta-espaco-milena-re',
    hab: { quando: 'venceu', fx: 'atropelar', texto: 'Quando ela vence uma batalha: não deu para frear. O adversário perde a metade do ATQ de quem caiu.' }, sabor: 'O retrovisor ficou em outra galáxia.' },
  // ---------- Truques ----------
  navePiloto: { mundo: 'espaco', historia: true, nome: 'Piloto Automático', tipo: 'truque', sub: 'normal', arte: '🕹️', foto: 'carta-espaco-piloto-automatico', fx: 'bis', alvo: 'parenteMeu',
    efeito: '1 Personagem seu pode atacar duas vezes neste turno.', sabor: 'O primeiro ataque foi ele. O segundo foi o computador.' },
  naveSucata: { mundo: 'espaco', historia: true, nome: 'Sucata Reaproveitada', tipo: 'truque', sub: 'normal', arte: '♻️', foto: 'carta-espaco-sucata', fx: 'bazar', k: 3, n: 2,
    efeito: 'Devolva 3 Personagens do seu Cemitério para o baralho e compre 2 cartas.', sabor: 'Era uma geladeira. Agora é um propulsor. Ainda gela.' },
  naveRadio: { mundo: 'espaco', historia: true, nome: 'Rádio Grampeado', tipo: 'truque', sub: 'normal', arte: '📡', foto: 'carta-espaco-radio-grampeado', fx: 'espiarMao',
    efeito: 'Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.', sabor: '"Alguém está ouvindo?" Estavam todos.' },
  naveDrones: { mundo: 'espaco', historia: true, nome: 'Drones de Reparo', tipo: 'truque', sub: 'normal', arte: '🤖', foto: 'carta-espaco-drones', fx: 'fichas', qualFicha: 'drone', n: 2,
    efeito: 'Entram no seu campo 2 fichas Drone (1 estrela, ATQ 400, DEF 1000), em defesa. Servem de sacrifício.', sabor: 'Consertam tudo, menos o ar-condicionado.' },
  naveFolga: { mundo: 'espaco', historia: true, nome: 'Folga em Marte', tipo: 'truque', sub: 'normal', arte: '🪐', foto: 'carta-espaco-folga-marte', fx: 'ferias', alvo: 'parenteAdv',
    efeito: '1 Personagem do adversário sai do campo, perde o próximo turno do dono e volta no turno seguinte dele.', sabor: 'Sem sinal, sem sombra e sem reclamação.' },
  navePanela: { mundo: 'espaco', historia: true, nome: 'Panela de Pressão da Cantina', tipo: 'truque', sub: 'normal', arte: '🍲', foto: 'carta-espaco-panela', fx: 'bomba', alvo: 'parenteAdv', n: 500,
    efeito: 'Escolha 1 Personagem do adversário: no fim do próximo turno dele, a panela estoura. Ele vai para o Cemitério e o dono perde 500 de Paciência.', sabor: 'O feijão estava quase no ponto. A válvula, também.' },
  naveMaquina: { mundo: 'espaco', historia: true, nome: 'A Máquina de Lanches', tipo: 'truque', sub: 'normal', arte: '🥤', foto: 'carta-espaco-maquina-lanches', fx: 'cardapio',
    ops: [{ id: 'barra', nome: 'Barrinha de Energia', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'cha', nome: 'Chá de Camomila', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'surpresa', nome: 'Botão sem Nome', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }],
    efeito: 'Escolha 1: o seu Personagem mais forte ganha 800 de ATQ neste turno; ou recupere 1000 de Paciência; ou compre 1 carta.', sabor: 'Engoliu a moeda. Devolveu um biscoito de 2041.' },
  // ---------- Indiretas ----------
  naveOxigenio: { mundo: 'espaco', historia: true, nome: 'Oxigênio Contado', tipo: 'indireta', sub: 'continua', gatilho: 'ataque', arte: '🫧', foto: 'carta-espaco-oxigenio', fx: 'catraca', taxa: 300, prazo: 3,
    efeito: 'Quando o adversário atacar: fica no campo por 3 turnos dele. Cada ataque custa 300 de Paciência para quem ataca.', sabor: 'Respire com moderação.' },
  naveLimite: { mundo: 'espaco', historia: true, nome: 'Limite de Carga', tipo: 'indireta', sub: 'continua', gatilho: 'ataque', arte: '⚖️', foto: 'carta-espaco-limite-carga', fx: 'teto', altura: 5, prazo: 2,
    efeito: 'Quando um Personagem de 5 estrelas ou mais atacar: a rampa apita e ele para. Fica no campo por 2 turnos do adversário: ninguém de 5 estrelas ou mais dele ataca.', sabor: 'A placa diz quatro estrelas. A placa manda.' },
  naveCapsula: { mundo: 'espaco', historia: true, nome: 'Cápsula de Fuga', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', arte: '🛟', foto: 'carta-espaco-capsula', fx: 'voltaJa',
    efeito: 'Quando um Personagem seu for para o Cemitério: ele volta para o campo e fica até o fim do seu próximo turno.', sabor: 'Cabe um. Foram três e a gata.' },
  naveClone: { mundo: 'espaco', historia: true, nome: 'O Clone do Laboratório', tipo: 'indireta', sub: 'normal', gatilho: 'invocacao', minAtk: 1000, arte: '🧬', foto: 'carta-espaco-clone', fx: 'copiaPirata',
    efeito: 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', sabor: 'O original reclama do ar. O clone também.' },
  naveAirbag: { mundo: 'espaco', historia: true, nome: 'O Airbag da Nave', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🎈', foto: 'carta-espaco-airbag', fx: 'semDano', mais: { fx: 'comprar', n: 1 },
    efeito: 'Quando o adversário atacar: neste turno você não perde Paciência em batalha. Compre 1 carta.', sabor: 'Abriu com o espirro da Tia Rejane. Mas abriu.' },
  naveCaixaPreta: { mundo: 'espaco', historia: true, nome: 'A Caixa-Preta', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', soBatalha: true, arte: '📼', foto: 'carta-espaco-caixa-preta', fx: 'comprar', n: 2,
    efeito: 'Quando um Personagem seu cair em batalha: compre 2 cartas.', sabor: 'Tem 40 horas de gravação. 39 são sobre o ar.' },
  naveEco: { mundo: 'espaco', historia: true, nome: 'O Eco no Corredor B', tipo: 'indireta', sub: 'normal', gatilho: 'ativacao', arte: '🔊', foto: 'carta-espaco-eco', fx: 'eco',
    efeito: 'Quando o adversário ativar um Truque: o mesmo efeito acontece para você também.', sabor: 'Corredor B. ...dor B. ...or B.' },
  naveRota: { mundo: 'espaco', historia: true, nome: 'Rota Recalculada', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🧭', foto: 'carta-espaco-rota', fx: 'desviarAtaque',
    efeito: 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', sabor: '"Faça o retorno na próxima lua."' },
  navePorta: { mundo: 'espaco', historia: true, nome: 'A Porta Automática', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', soDireto: true, arte: '🚪', foto: 'carta-espaco-porta', fx: 'entraNaFrente', nivelMax: 4,
    efeito: 'Quando o adversário atacar direto: a porta abre e 1 Personagem de até 4 estrelas entra da sua mão, em defesa, e recebe o golpe.', sabor: 'Ele só ia pegar um copo de água.' },
  naveHoraExtra: { mundo: 'espaco', historia: true, nome: 'Hora Extra sem Aviso', tipo: 'indireta', sub: 'normal', gatilho: 'fimTurno', arte: '🕚', foto: 'carta-espaco-hora-extra', fx: 'cansar',
    efeito: 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', sabor: 'O ponto não bate. Quem bate é o cansaço.' },
  naveReembolso: { mundo: 'espaco', historia: true, nome: 'O Reembolso Galáctico', tipo: 'indireta', sub: 'normal', gatilho: 'dano', arte: '💳', foto: 'carta-espaco-reembolso', fx: 'troco', n: 1500,
    efeito: 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', sabor: 'Protocolo 4.815.162. Guarde este número.' },
});
window.FICHAS = Object.assign(window.FICHAS || {}, {
  drone: { mundo: 'espaco', nome: 'Drone de Reparo', nivel: 1, atk: 400, def: 1000, attr: 'estudo', arte: '🤖', foto: 'carta-espaco-drone', sabor: 'Bip. Bip. Consertado. Bip.' },
});
// v166 · na campanha, estas duas deixam de só anular o ataque (as outras mesas não mudam)
(() => {
  const M = (id, o) => { if (window.CARTAS[id]) window.CARTAS[id].naHistoria = o; };
  M('espEscudo', { fx: 'escudar', alvo: 'parenteMeu', mais: null, efeito: 'Ponha um escudo em 1 Personagem seu. O escudo fica nele até o próximo ataque: esse ataque para, e o escudo se desfaz. Virado no campo, dá para usar na hora em que te atacarem.' });
  M('espBrigaAr', { fx: 'anularAtaque', mais: { fx: 'termo', d: 1, meu: true }, efeito: 'Quando o adversário atacar você: todo mundo parou para discutir. O ataque para, e o termostato muda 1 nível para o seu gosto.' });
})();

/* Sincros da campanha 2 (dois Personagens seus com as mesmas estrelas; ver cartas-historia.js) */
Object.assign(window.SINCROS, {
  sincNaveTripulacao: { mundo: 'espaco', historia: true, lado: 'bem', nome: 'A Tripulação da Nave Família', tipo: 'parente', nivel: 4, atk: 2400, def: 2100, attr: 'familia', papel: 'Sincro', arte: '🚀', foto: 'carta-sincro-nave-tripulacao',
    hab: { quando: 'entrar', fx: 'combustivel', n: 2, mais: { fx: 'comprar', n: 1 }, texto: 'Ao entrar: todo mundo no seu posto, pela primeira vez na viagem. Junte 2 de Combustível e compre 1 carta.' },
    sabor: 'A foto oficial. Levaram quarenta minutos para todo mundo olhar para a frente.' },
  sincNaveTenentes: { mundo: 'espaco', historia: true, lado: 'bem', nome: 'Kauã e Ian, Promovidos a Tenentes', tipo: 'parente', nivel: 3, atk: 1900, def: 1900, attr: 'resenha', papel: 'Sincro', arte: '🎖️', foto: ['carta-sincro-nave-tenentes', 'carta-espaco-cadetes'],
    hab: { quando: 'entrar', fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: arrumaram a carga, inclusive a dos outros. Mande 1 carta da fila de trás do adversário para o Cemitério.' },
    sabor: 'A promoção foi por falta de concorrência.' },
  sincNaveGemeos: { mundo: 'espaco', historia: true, lado: 'mal', nome: 'Os Gêmeos do Quente e do Frio', tipo: 'parente', nivel: 4, atk: 2500, def: 1600, attr: 'resenha', papel: 'Sincro', arte: '👽', foto: 'carta-sincro-nave-gemeos',
    hab: { quando: 'entrar', fx: 'termo', d: 1, meu: true, mais: { fx: 'descartarAdv', n: 1 }, texto: 'Ao entrar: um aperta, o outro confere. O termostato muda 1 nível para o seu gosto e o adversário descarta 1 carta.' },
    sabor: 'Brigam pela temperatura desde o ovo.' },
  sincNaveGatos: { mundo: 'espaco', historia: true, lado: 'mal', nome: 'A Frota dos Gatos', tipo: 'parente', nivel: 3, atk: 2000, def: 1600, attr: 'bicho', papel: 'Sincro', arte: '🐈', foto: 'carta-sincro-nave-gatos',
    hab: { quando: 'entrar', fx: 'devolver', alvo: 'parenteAdv', texto: 'Ao entrar: empurrou da mesa, olhando nos seus olhos. 1 Personagem do adversário volta para a mão.' },
    sabor: 'Nove vidas cada um. Façam as contas.' },
});

/* Efeitos que só valem no Modo História (habHist), como na campanha 1: ao ser virado, em defesa e rápidos */
(() => {
  const H = (id, ...L) => { if (window.CARTAS[id]) window.CARTAS[id].habHist = L; };
  H('espCarlosCientista', { quando: 'rapido', gatilho: 'invocacao', fx: 'enfraquecerInvocado', n: 500, minAtk: 1500, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele invocar um Personagem de ATQ 1500 ou mais, o Carlos acha o ponto fraco. O invocado perde 500 de ATQ até o fim do turno.' });
  H('espVirnaCapita', { quando: 'rapido', gatilho: 'ataque', fx: 'enfraquecerAtacante', n: 600, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): "Fogo de alerta!". Quando ele atacar, o atacante perde 600 de ATQ.' });
  H('espVirnaFrota', { quando: 'ativar', fx: 'invocarDoBaralho', nivelMax: 3, texto: 'Uma vez por turno: chamou reforço pelo rádio. Um Personagem de nível 3 ou menos vem do baralho direto para o campo.' });
  H('espCarlotinho', { quando: 'defender', fx: 'curar', n: 500, texto: 'Quando for atacado em defesa: serviu um café no meio da briga. Recupere 500 de Paciência.' });
  H('espLucymar', { quando: 'defender', fx: 'danoTodos', n: 400, texto: 'Quando for atacada em defesa: ligou para a mãe de quem atacou. O adversário perde 400 de Paciência.' });
  H('espGataMae', { quando: 'virar', fx: 'destruir', alvo: 'parenteAdv', texto: 'Ao ser virada: alguém interrompeu a soneca imperial. Mande 1 Personagem do adversário para o Cemitério.' });
  H('espCaique', { quando: 'virar', fx: 'comprar', n: 1, texto: 'Ao ser virado: chegou carta da Terra. Compre 1 carta.' });
  H('espRejane', { quando: 'defender', fx: 'enfraquecerAtacante', n: 600, texto: 'Quando for atacada em defesa: a torcida vaiou. O atacante perde 600 de ATQ.' });
  H('espRosely', { quando: 'virar', fx: 'curar', n: 800, texto: 'Ao ser virada: saiu almoço. Recupere 800 de Paciência.' });
  H('espPlacido', { quando: 'rapido', gatilho: 'ataque', fx: 'anularAtaque', texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele atacar, entra o comercial e o ataque para no meio.' });
  H('espGoodEnd', { quando: 'rapido', gatilho: 'livre', fx: 'buff', alvo: 'parenteMeu', n: 500, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): em resposta a qualquer jogada dele, 1 Personagem seu ganha 500 de ATQ até o fim do turno.' });
})();
/* v177 · fora da campanha da nave não existe termostato: nos outros duelos, estas cartas fazem outra coisa com a mesma graça */
(() => {
  const F = (id, x) => { CARTAS[id].foraDaHistoria = x; };
  F('naveCarlosFornalha', { hab: [{ quando: 'entrar', fx: 'buffTodos', n: 500, texto: 'Ao entrar: segurou o botão do calor. Todos os seus Personagens ganham 500 de ATQ até o fim do turno.' }, { quando: 'ativar', fx: 'acordar', texto: 'Uma vez por turno: ninguém dorme com esse calor. Todos os Personagens do adversário ficam de cara para cima, em ataque.' }] });
  F('naveVirnaZero', { hab: [{ quando: 'entrar', fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: segurou o botão do frio. Os Personagens do adversário perdem 500 de ATQ até o fim do turno.' }, { quando: 'ativar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Uma vez por turno: 1 Personagem do adversário congela e vira para baixo, em defesa.' }] });
  F('naveCarlosCasaco', { hab: [{ quando: 'entrar', fx: 'curar', n: 600, texto: 'Ao entrar: "tá frio aqui, hein?". Fechou o casaco: recupere 600 de Paciência.' }] });
  F('naveVirnaLeque', { hab: [{ quando: 'entrar', fx: 'enfraquecer', n: 600, alvo: 'parenteAdv', texto: 'Ao entrar: "tá um forno isso aqui!". A ventania do leque tira 600 de ATQ de 1 Personagem do adversário até o fim do turno.' }] });
  F('naveVinteTres', { fx: 'curar', n: 1000, mais: null, efeito: 'Todo mundo concordou com a temperatura: recupere 1000 de Paciência. Dá para usar quando te atacarem.' });
  F('naveNoMaximo', { fx: 'buff', n: 700, alvo: 'parenteMeu', mais: { fx: 'comprar', n: 1 }, efeito: '1 Personagem seu ganha 700 de ATQ até o fim do turno. Compre 1 carta.' });
  F('espBrigaAr', { fx: 'anularAtaque', mais: null, efeito: 'Quando o adversário atacar você: todo mundo parou para discutir. O ataque para.' });
})();
