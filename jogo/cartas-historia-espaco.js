/* Duelo em Família · cartas do Modo História, campanha 2 ("O Controle do Ar-Condicionado", na Nave Família).
   Feitas para o duelo 1x1 com o termostato (as regras dele estão no motor.js, TERMO):
   - Bem (A Tripulação): junta Combustível, chama aliados, protege e devolve o ar para os 23 graus.
   - Mal (O Motim): toma o controle, puxa a temperatura para o seu lado, congela, cobra e desliga coisas.
   O Carlos sente frio (vilão: esquenta tudo) e a Virna sente calor (vilã: congela tudo).
   A arte de cada carta está em "foto"; enquanto a do Gemini não chega, vale a provisória de ferramentas/artes_espaco.py. */
Object.assign(window.CARTAS, {
  // ---------- os protagonistas, lado do mal ----------
  naveCarlosFornalha: { mundo: 'espaco', historia: true, nome: 'Carlos, o Almirante da Fornalha', tipo: 'parente', nivel: 7, atk: 2500, def: 2000, attr: 'estudo', papel: 'O Vilão', arte: '🔥', foto: 'carta-espaco-carlos-fornalha',
    hab: [{ quando: 'entrar', fx: 'termo', max: true, pega: true, texto: 'Ao entrar: pegou o controle e segurou o botão. O termostato vai a 37 graus.' }, { quando: 'sempre', fx: 'calor', n: 200, texto: 'No calor, ganha mais 200 de ATQ por nível.' }, { quando: 'ativar', fx: 'acordar', texto: 'Uma vez por turno: ninguém dorme com esse calor. Todos os Personagens do adversário ficam de cara para cima, em ataque.' }],
    sabor: 'Vinte e três graus é frio de velório. Trinta e sete é "quase agradável".' },
  naveVirnaZero: { mundo: 'espaco', historia: true, nome: 'Virna, a Imperatriz do Zero Absoluto', tipo: 'parente', nivel: 7, atk: 2400, def: 2400, attr: 'amor', papel: 'A Vilã', arte: '❄️', foto: 'carta-espaco-virna-zero',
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
  naveManutencao: { mundo: 'espaco', historia: true, nome: 'Manutenção Programada', tipo: 'indireta', sub: 'normal', arte: '🛠️', foto: ['carta-espaco-manutencao', 'carta-espaco-paulo'], gatilho: 'ataque', fx: 'anularAtaque', mais: { fx: 'combustivel', n: 2 },
    efeito: 'Quando um adversário atacar você: anule o ataque e junte 2 de Combustível.', sabor: 'O aviso estava no mural desde a decolagem.' },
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
