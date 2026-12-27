/* Duelo em Família · cartas do Modo História (campanha "A Senha Perdida do Reino").
   Feitas para o duelo 1x1, sem limite de jogadas: efeitos maiores, combos e dois estilos de baralho.
   - Bem (A Guilda): chama aliados, cura, protege e traz gente de volta.
   - Mal (A Coroa Partida): destrói, enfraquece, rouba e cobra caro.
   Sem arte ainda: a carta mostra o emoji até a arte chegar (o nome da arte já está em "foto"). */
Object.assign(window.CARTAS, {
  // ---------- os protagonistas, lado do bem ----------
  histCarlosGuardiao: { mundo: 'fantasia', historia: true, nome: 'Carlos, Guardião da Senha', tipo: 'parente', nivel: 7, atk: 2500, def: 2500, attr: 'estudo', papel: 'O Herói', arte: '🛡️', foto: 'carta-historia-carlos-guardiao',
    hab: [{ quando: 'entrar', fx: 'invocarDoBaralho', nivelMax: 4, texto: 'Ao entrar: chamou a guilda. Um Personagem de nível 4 ou menos vem do baralho direto para o campo.' }, { quando: 'sempre', fx: 'casal', nomes: ['Virna'], n: 500, texto: 'Com a Virna no seu campo, ganha 500 de ATQ e DEF.' }],
    sabor: 'Decorou a senha do reino. Os 63 caracteres. Com maiúsculas.' },
  histVirnaSantuario: { mundo: 'fantasia', historia: true, nome: 'Virna, a Luz do Santuário', tipo: 'parente', nivel: 7, atk: 2400, def: 2600, attr: 'amor', papel: 'A Heroína', arte: '✨', foto: 'carta-historia-virna-santuario',
    hab: [{ quando: 'entrar', fx: 'curar', n: 1500, texto: 'Ao entrar: a luz do santuário. Recupere 1500 de Paciência.' }, { quando: 'ativar', fx: 'reviver', nivelMax: 4, texto: 'Uma vez por turno: traga do seu Cemitério para o campo o Personagem mais forte de nível 4 ou menos.' }],
    sabor: 'Ninguém fica para trás. Nem o Pedro, que dormiu na batalha.' },
  // ---------- os protagonistas, lado do mal ----------
  histCarlosProibido: { mundo: 'fantasia', historia: true, nome: 'Carlos, o Arquimago Proibido', tipo: 'parente', nivel: 7, atk: 2400, def: 2000, attr: 'estudo', papel: 'O Vilão', arte: '📕', foto: 'carta-historia-carlos-proibido',
    hab: [{ quando: 'entrar', fx: 'destruir', alvo: 'parenteAdv', texto: 'Ao entrar: leu o capítulo proibido em voz alta. Mande 1 Personagem do adversário para o Cemitério.' }],
    sabor: 'Pegou o grimório na biblioteca do reino e nunca devolveu. A multa já passa de mil moedas.' },
  histVirnaCoroa: { mundo: 'fantasia', historia: true, nome: 'Virna, a Feiticeira da Coroa Partida', tipo: 'parente', nivel: 7, atk: 2500, def: 2100, attr: 'amor', papel: 'A Vilã', arte: '👑', foto: 'carta-historia-virna-coroa',
    hab: [{ quando: 'entrar', fx: 'enfraquecerTodos', n: 600, texto: 'Ao entrar: olhar da coroa. Os Personagens do adversário perdem 600 de ATQ até o fim do turno.' }, { quando: 'ativar', fx: 'dano', n: 600, alvo: 'jogadorAdv', texto: 'Uma vez por turno: um raio da coroa. O adversário perde 600 de Paciência.' }],
    sabor: 'A coroa rachou na primeira briga. Ela gostou mais assim.' },
  // ---------- figurantes novos ----------
  histPedroSentinela: { mundo: 'fantasia', historia: true, nome: 'Pedro, Sentinela Acordado', tipo: 'parente', nivel: 4, atk: 1500, def: 2100, attr: 'familia', papel: 'O Grupo', arte: '⚔️', foto: 'carta-historia-pedro-sentinela',
    hab: { quando: 'sempre', fx: 'protegeAttr', attr: 'estudo', texto: 'Enquanto ele estiver no campo, seus Personagens 📚 Estudo não são destruídos em batalha.' },
    sabor: 'Acordou. Ninguém sabe por quanto tempo, então aproveita.' },
  histMilenaBatedora: { mundo: 'fantasia', historia: true, nome: 'Milena, Batedora das Lhamas', tipo: 'parente', nivel: 3, atk: 1300, def: 900, attr: 'bicho', papel: 'O Grupo', arte: '🦙', foto: 'carta-historia-milena-batedora',
    hab: { quando: 'entrar', fx: 'buscar', texto: 'Ao entrar: foi na frente ver a estrada. Busque 1 Personagem no baralho.' },
    sabor: 'Chegou antes de todo mundo, tirou foto e postou.' },
  histGuardaCoroa: { mundo: 'fantasia', historia: true, nome: 'Guarda da Coroa Partida', tipo: 'parente', nivel: 4, atk: 1700, def: 1200, attr: 'familia', papel: 'O Reino', arte: '🪖', foto: 'carta-historia-guarda-coroa',
    hab: { quando: 'sair', fx: 'dano', n: 500, alvo: 'jogadorAdv', texto: 'Quando for para o Cemitério: grita "volto com os primos!". O adversário perde 500 de Paciência.' },
    sabor: 'Trabalha por pão e por um lugar na foto oficial.' },
  // ---------- o objeto da campanha ----------
  histPergaminhoSenha: { mundo: 'fantasia', historia: true, nome: 'O Pergaminho da Senha', tipo: 'truque', sub: 'lugar', fx: 'lugar', arte: '📜', foto: 'carta-historia-pergaminho-senha',
    lugar: { cada: 1, fx: 'curar', n: 400, texto: 'quem tem a senha tem tudo: recupere 400 de Paciência.' },
    efeito: 'Fica no campo. Em todo turno seu, quem tem a senha tem tudo: recupere 400 de Paciência.', sabor: 'Escrita à mão, com uma letra que só a Tia Rosely entende.' },
  // ---------- truques e indiretas do bem ----------
  histOracao: { mundo: 'fantasia', historia: true, nome: 'A Oração da Clériga', tipo: 'truque', sub: 'normal', arte: '🙏', foto: 'carta-historia-oracao', fx: 'reviver', nivelMax: 8,
    efeito: 'Invocação Especial: traga do seu Cemitério para o campo o Personagem mais forte.', sabor: '"Levanta, que a janta tá pronta."' },
  histVassourada: { mundo: 'fantasia', historia: true, nome: 'A Vassourada da Tia Rosely', tipo: 'truque', sub: 'rapida', arte: '🧹', foto: 'carta-historia-vassourada', fx: 'destruirFundoAdv', n: 2,
    efeito: 'Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', sabor: 'Varreu a taverna inteira. As armadilhas foram junto.' },
  histBencao: { mundo: 'fantasia', historia: true, nome: 'Bênção da Guilda', tipo: 'truque', sub: 'rapida', arte: '🌟', foto: 'carta-historia-bencao', fx: 'buffTodos', n: 500,
    efeito: 'Todos os seus Personagens ganham 500 de ATQ até o fim do turno.', sabor: 'O Grão-Mestre ergueu a caneca. O grupo inteiro sentiu.' },
  histMuralha: { mundo: 'fantasia', historia: true, nome: 'A Muralha da Guilda', tipo: 'indireta', sub: 'normal', arte: '🏰', foto: 'carta-historia-muralha', gatilho: 'ataque', fx: 'viraCura',
    efeito: 'Quando o adversário atacar: o golpe bate na muralha, e o dano desta batalha vira Paciência para você.', sabor: 'Feita de pedra, teimosia e das cadeiras da taverna.' },
  histPortal: { mundo: 'fantasia', historia: true, nome: 'O Portal de Volta para Casa', tipo: 'truque', sub: 'normal', arte: '🌀', foto: 'carta-historia-portal', fx: 'devolver', alvo: 'parenteAdv',
    efeito: 'Mande 1 Personagem do adversário de volta para a mão dele.', sabor: '"Vai pra casa, que amanhã tem aula."' },
  // ---------- truques e indiretas do mal ----------
  histRitual: { mundo: 'fantasia', historia: true, nome: 'O Ritual da Senha', tipo: 'truque', sub: 'normal', arte: '🕯️', foto: 'carta-historia-ritual', fx: 'semSacrificio', mais: { fx: 'comprar', n: 1 },
    efeito: 'Neste turno você pode invocar 1 Personagem sem sacrifício. Compre 1 carta.', sabor: 'Velas, um círculo no chão e o roteador no meio.' },
  histRugido: { mundo: 'fantasia', historia: true, nome: 'O Rugido do Dragão', tipo: 'truque', sub: 'normal', arte: '🐲', foto: 'carta-historia-rugido', fx: 'destruirTodosAdv', mais: { fx: 'perder', n: 1000 },
    efeito: 'Mande para o Cemitério todos os Personagens do adversário. Você perde 1000 de Paciência (o dragão cobra).', sabor: 'Um rugido só. O boleto veio junto.' },
  histFeitico: { mundo: 'fantasia', historia: true, nome: 'Feitiço da Coroa', tipo: 'truque', sub: 'normal', arte: '🔮', foto: 'carta-historia-feitico', fx: 'controlar', alvo: 'parenteAdv4',
    efeito: 'Traga para o seu campo 1 Personagem de nível 4 ou menos do adversário (ele passa a lutar por você).', sabor: 'Ele piscou, e já estava do outro lado da mesa.' },
  histCela: { mundo: 'fantasia', historia: true, nome: 'A Cela da Masmorra', tipo: 'indireta', sub: 'normal', arte: '⛓️', foto: 'carta-historia-cela', gatilho: 'ataque', fx: 'prender',
    efeito: 'Quando o adversário atacar: a grade cai e o ataque para. Quem atacou fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).', sabor: 'O Pedro era o guarda. Dormiu em cima da chave.' },
  // ---------- v142: cartas novas, com jogadas mais variadas (pedido do Carlos, 21/12/2026) ----------
  // lado do bem (A Guilda): protege, segura a batalha, chama gente e prepara Sincros
  histEspelho: { mundo: 'fantasia', historia: true, nome: 'O Espelho da Torre', tipo: 'indireta', sub: 'normal', arte: '🪞', foto: 'carta-historia-espelho', gatilho: 'ataque', fx: 'refletir',
    efeito: 'Quando um adversário atacar você: anule o ataque. Quem atacou perde metade do ATQ do atacante.', sabor: 'A Dona Lucymar limpa esse espelho todo dia. Ele devolve até indireta.' },
  histHoraJanta: { mundo: 'fantasia', historia: true, nome: 'Hora da Janta!', tipo: 'indireta', sub: 'normal', arte: '🍲', foto: 'carta-historia-hora-janta', gatilho: 'ataque', fx: 'encerrarBatalha',
    efeito: 'Quando um adversário atacar você: anule o ataque e a Batalha dele acaba (ninguém mais ataca neste turno).', sabor: '"A janta tá na mesa!" Ninguém discute com essa frase. Nem dragão.' },
  histCancaoNinar: { mundo: 'fantasia', historia: true, nome: 'A Canção de Ninar da Taverna', tipo: 'indireta', sub: 'normal', arte: '🎵', foto: 'carta-historia-cancao-ninar', gatilho: 'invocacao', fx: 'adormecer',
    efeito: 'Quando o adversário invocar um Personagem: ele pega no sono e fica virado para baixo, em defesa.', sabor: 'O Plácido tocou baixinho. O Pedro dormiu primeiro, como sempre.' },
  histAbraco: { mundo: 'fantasia', historia: true, nome: 'Abraço em Grupo', tipo: 'truque', sub: 'rapida', arte: '🫂', foto: 'carta-historia-abraco', fx: 'abraco', n: 200,
    efeito: 'Seus Personagens para cima ganham 200 de ATQ para cada Personagem seu no campo, até o fim do turno.', sabor: 'Quanto mais gente, mais apertado. E mais forte.' },
  histFamilia: { mundo: 'fantasia', historia: true, nome: 'Ninguém Mexe com a Minha Família', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '🛡️', foto: 'carta-historia-familia', fx: 'blindar',
    efeito: 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', sabor: 'A Virna falou uma vez só. Foi o suficiente.' },
  histTrocaPlantao: { mundo: 'fantasia', historia: true, nome: 'A Troca de Plantão', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '🔄', foto: 'carta-historia-troca-plantao', fx: 'trocarAD', alvo: 'parenteQualquer',
    efeito: 'Rápido (dá para usar quando te atacarem): o ATQ e a DEF de 1 Personagem para cima trocam até o fim do turno. Serve no seu e no do adversário.', sabor: 'O guarda virou cozinheiro, o cozinheiro virou guarda. A janta saiu armada.' },
  histMutirao: { mundo: 'fantasia', historia: true, nome: 'O Mutirão da Guilda', tipo: 'truque', sub: 'normal', arte: '🧱', foto: 'carta-historia-mutirao', fx: 'chamarIguais',
    efeito: 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', sabor: 'Chamou um, vieram dois. Um trouxe farofa.' },
  histMilenaArqueira: { mundo: 'fantasia', historia: true, nome: 'Milena, Arqueira da Guilda', tipo: 'parente', nivel: 3, atk: 1200, def: 1000, attr: 'bicho', papel: 'O Grupo', arte: '🏹', foto: 'carta-historia-milena-arqueira',
    hab: { quando: 'ativar', fx: 'flechas', n: 300, alvo: 'jogadorAdv', texto: 'Uma vez por turno: chuva de flechas. O adversário perde 300 de Paciência para cada Personagem seu no campo.' },
    sabor: 'Acerta qualquer alvo. Desde que não esteja no celular.' },
  // lado do mal (A Coroa Partida): rouba, trava, cobra e pune
  histLabia: { mundo: 'fantasia', historia: true, nome: 'A Lábia da Coroa', tipo: 'indireta', sub: 'normal', arte: '🗝️', foto: 'carta-historia-labia', gatilho: 'ataque', fx: 'roubarAtacante',
    efeito: 'Quando um adversário atacar você: anule o ataque. O atacante passa para o seu campo até o fim do seu próximo turno.', sabor: '"Pensa bem: aqui tem plano de saúde e Wi-Fi."' },
  histPedagio: { mundo: 'fantasia', historia: true, nome: 'O Pedágio do Reino', tipo: 'indireta', sub: 'normal', arte: '🪙', foto: 'carta-historia-pedagio', gatilho: 'invocacao', fx: 'pedagio',
    efeito: 'Quando o adversário invocar um Personagem: ele perde Paciência igual à metade do ATQ de quem entrou.', sabor: 'Entrar é de graça. Ficar é que custa.' },
  histMulta: { mundo: 'fantasia', historia: true, nome: 'A Multa da Biblioteca', tipo: 'indireta', sub: 'normal', arte: '📚', foto: 'carta-historia-multa', gatilho: 'ativacao', fx: 'anularAtivacao', mais: { fx: 'descartarAtivador' },
    efeito: 'Quando o adversário ativar uma carta: anule. Ele paga a multa e descarta 1 carta da mão.', sabor: 'O livro atrasou trinta anos. A multa está no nome do bisneto.' },
  histToque: { mundo: 'fantasia', historia: true, nome: 'Toque de Recolher', tipo: 'truque', sub: 'normal', arte: '🔔', foto: 'carta-historia-toque', fx: 'semBatalha',
    efeito: 'No próximo turno do adversário, ninguém dele ataca.', sabor: 'Depois das dez, só a coroa fica acordada.' },
  histBrecho: { mundo: 'fantasia', historia: true, nome: 'A Necromancia de Brechó', tipo: 'truque', sub: 'normal', arte: '🧥', foto: 'carta-historia-brecho', fx: 'roubarCemiterio', nivelMax: 6,
    efeito: 'Invocação Especial: o Personagem mais forte (até 6 estrelas) do Cemitério do adversário vem lutar por você.', sabor: 'Usado, mas em ótimo estado. Ainda tem a etiqueta do outro lado.' },
  histEmprestimo: { mundo: 'fantasia', historia: true, nome: 'O Empréstimo Sem Volta', tipo: 'truque', sub: 'normal', arte: '🤝', foto: 'carta-historia-emprestimo', fx: 'emprestar', alvo: 'parenteAdv',
    efeito: 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', sabor: '"Só até sexta." Era a sexta de três anos atrás.' },
  histDesafio: { mundo: 'fantasia', historia: true, nome: 'Desafio no Corredor', tipo: 'truque', sub: 'normal', arte: '⚔️', foto: 'carta-historia-desafio', fx: 'desafio', alvo: 'parenteAdv',
    efeito: 'Escolha 1 Personagem do adversário: ele e o seu Personagem mais forte medem o ATQ. O mais fraco vai para o Cemitério (empate: os dois).', sabor: 'Corredor estreito, dois orgulhos largos.' },
  histVenancioCobrador: { mundo: 'fantasia', historia: true, nome: 'Venâncio, Cobrador da Coroa', tipo: 'parente', nivel: 4, atk: 1500, def: 1300, attr: 'familia', papel: 'O Reino', arte: '🧾', foto: 'carta-historia-venancio-cobrador',
    hab: { quando: 'turno', fx: 'cobranca', n: 150, texto: 'No começo de cada turno seu: cobra a taxa da mão cheia. O adversário perde 150 de Paciência por carta na mão.' },
    sabor: 'Cobra até o ar que você respira. Com juros de lua cheia.' },
});

/* v166 · mais 67 cartas do reino (pedido do Carlos, 24/12/2026: "bem mais" cartas, com efeitos variados mesmo, e as pessoas novas).
   Cada uma faz uma coisa diferente: ver o topo do baralho, bomba, férias, ficha, isca, cópia, eco, troca de dono, contínua com prazo...
   O que cada fx faz está no regras-historia.js. "foto" ainda pode ser uma montagem (ver acervo/CLAUDE.md). */
Object.assign(window.CARTAS, {
  // ---------- pessoas novas da Guilda, da Coroa e do reino ----------
  histJosineide: { mundo: 'fantasia', historia: true, nome: 'Josineide, a Maga do Grande Cristal', tipo: 'parente', nivel: 4, atk: 1500, def: 1700, attr: 'estudo', papel: 'A Guilda', arte: '🔮', foto: 'carta-historia-josineide',
    hab: { quando: 'entrar', fx: 'espiarTopo', n: 3, texto: 'Ao entrar: olhou no cristal. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' }, sabor: 'O cristal mostra o futuro. Ela só queria saber o fim da novela.' },
  histSeuPlacido: { mundo: 'fantasia', historia: true, nome: 'Seu Plácido, o Cavaleiro de Aço', tipo: 'parente', nivel: 5, atk: 2200, def: 1900, attr: 'familia', papel: 'O Reino', arte: '🛡️', foto: 'carta-historia-seu-placido',
    hab: { quando: 'sempre', fx: 'perfura', texto: 'Fúria de Aço: quando ele ataca alguém em defesa, a diferença entre o ATQ dele e a DEF também tira Paciência.' }, sabor: 'O filho toca alaúde. Ele toca espada.' },
  histJordelia: { mundo: 'fantasia', historia: true, nome: 'Jordélia, a Arqueira da Mata', tipo: 'parente', nivel: 3, atk: 1400, def: 1000, attr: 'resenha', papel: 'A Guilda', arte: '🏹', foto: 'carta-historia-jordelia',
    hab: { quando: 'sempre', fx: 'atacaDireto', texto: 'Chuva de Flechas: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).' }, sabor: 'Acertou a maçã. E o chapéu. E a placa da taverna.' },
  histNilo: { mundo: 'fantasia', historia: true, nome: 'Nilo, o Curandeiro das Poções', tipo: 'parente', nivel: 3, atk: 1000, def: 1700, attr: 'amor', papel: 'A Guilda', arte: '⚗️', foto: 'carta-historia-nilo',
    hab: { quando: 'entrar', fx: 'recuperarTruque', texto: 'Ao entrar: achou o frasco certo. Traga 1 Truque do seu Cemitério de volta para a mão.' }, sabor: 'A azul cura. A verde também. A marrom é café.' },
  histCamelia: { mundo: 'fantasia', historia: true, nome: 'Camélia, a Paladina Dourada', tipo: 'parente', nivel: 6, atk: 2200, def: 2300, attr: 'amor', papel: 'O Reino', arte: '❄️', foto: 'carta-historia-camelia',
    hab: [{ quando: 'entrar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Ao entrar: Nevasca! 1 Personagem do adversário vira para baixo, em defesa.' },
      { quando: 'sempre', fx: 'escudoTurno', texto: 'Armadura dourada: na primeira vez, em cada turno, que ela iria para o Cemitério, ela não vai.' }], sabor: 'Brilha tanto que o dragão pediu óculos escuros.' },
  histDuda: { mundo: 'fantasia', historia: true, nome: 'Duda, a Vidente das Estrelas', tipo: 'parente', nivel: 2, atk: 1100, def: 900, attr: 'resenha', papel: 'A Guilda', arte: '🔮', foto: 'carta-historia-duda',
    hab: { quando: 'causou', fx: 'comprar', n: 1, texto: 'Quando ela tira Paciência em batalha: as estrelas já tinham avisado. Compre 1 carta.' }, sabor: 'As estrelas disseram que ia chover. Choveu dentro da taverna.' },
  histChiquinho: { mundo: 'fantasia', historia: true, nome: 'Chiquinho, o Andarilho', tipo: 'parente', nivel: 4, atk: 1400, def: 1100, attr: 'resenha', papel: 'O Reino', arte: '🕶️', foto: 'carta-historia-chiquinho',
    hab: { quando: 'sempre', fx: 'duasVezes', texto: 'Rajada de Golpes: pode atacar duas vezes em cada turno.' }, sabor: 'Chegou sem avisar, contou três histórias e já estava na porta.' },
  histKarolyanne: { mundo: 'fantasia', historia: true, nome: 'Karolyanne, a Feiticeira dos Meteoros', tipo: 'parente', nivel: 6, atk: 2300, def: 1600, attr: 'estudo', papel: 'A Coroa Partida', arte: '☄️', foto: 'carta-historia-karolyanne',
    hab: { quando: 'ativar', fx: 'descartaDestroi', alvo: 'parenteAdv', texto: '1 vez por turno: descarte 1 carta da mão e mande 1 Personagem do adversário para o Cemitério.' }, sabor: 'O meteoro cai onde ela olha. Melhor não olhar de volta.' },
  histAnamary: { mundo: 'fantasia', historia: true, nome: 'Tia Anamary, a Nobre das Moedas', tipo: 'parente', nivel: 5, atk: 2000, def: 1900, attr: 'familia', papel: 'O Reino', arte: '🪙', foto: 'carta-historia-anamary',
    hab: { quando: 'sempre', fx: 'semResposta', texto: 'Revoada Dourada: quando ela ataca, o adversário não pode responder.' }, sabor: 'Jogou as moedas para o alto. Ninguém mais prestou atenção em nada.' },
  histCarlito: { mundo: 'fantasia', historia: true, nome: 'Carlito, o Ferreiro da Forja', tipo: 'parente', nivel: 5, atk: 2000, def: 1800, attr: 'familia', papel: 'O Reino', arte: '⚒️', foto: 'carta-historia-carlito',
    hab: { quando: 'venceu', fx: 'temperar', n: 400, texto: 'Golpe da Forja: quando vence uma batalha, ganha 400 de ATQ enquanto estiver no campo.' }, sabor: 'Bateu no ferro enquanto estava quente. E depois também.' },
  histPlacidoBardo: { mundo: 'fantasia', historia: true, nome: 'Plácido, o Bardo do Acorde Final', tipo: 'parente', nivel: 5, atk: 1900, def: 1600, attr: 'resenha', papel: 'A Guilda', arte: '🎼', foto: 'carta-historia-placido-bardo',
    hab: { quando: 'entrar', fx: 'bis', alvo: 'parenteMeu', texto: 'Ao entrar: Acorde Final. 1 Personagem seu pode atacar duas vezes neste turno.' }, sabor: 'A corda arrebentou no refrão. Ele chamou de estilo.' },
  // ---------- os quatro e a família, com papéis novos ----------
  histVirnaCupido: { mundo: 'fantasia', historia: true, nome: 'Virna, a Cupido da Guilda', tipo: 'parente', nivel: 3, atk: 1200, def: 1400, attr: 'amor', papel: 'A Guilda', arte: '💘', foto: 'carta-historia-virna-cupido',
    hab: { quando: 'entrar', fx: 'cupido', alvo: 'parenteAdv', texto: 'Ao entrar: flechou 1 Personagem do adversário. Os dois ficam amarrados: se um for para o Cemitério, o outro vai junto.' }, sabor: 'Já juntou metade do reino. A outra metade está na fila.' },
  histPedroIsca: { mundo: 'fantasia', historia: true, nome: 'Pedro, o Escudo da Taverna', tipo: 'parente', nivel: 4, atk: 900, def: 2100, attr: 'familia', papel: 'A Guilda', arte: '🧱', foto: 'carta-historia-pedro-escudo',
    hab: { quando: 'sempre', fx: 'provoca', texto: 'Enquanto ele estiver para cima, o adversário só pode atacar o Pedro.' }, sabor: 'Alguém gritou "segura!". Ele segurou.' },
  histMilenaCarroceira: { mundo: 'fantasia', historia: true, nome: 'Milena, Carroceira sem Freio', tipo: 'parente', nivel: 4, atk: 1700, def: 1000, attr: 'bicho', papel: 'A Guilda', arte: '🛞', foto: 'carta-historia-milena-carroceira',
    hab: { quando: 'venceu', fx: 'atropelar', texto: 'Quando ela vence uma batalha: não deu para frear. O adversário perde a metade do ATQ de quem caiu.' }, sabor: '"A lhama sabe o caminho." A lhama não sabia.' },
  histCarlosDisfarce: { mundo: 'fantasia', historia: true, nome: 'Carlos, o Mestre dos Disfarces', tipo: 'parente', nivel: 4, atk: 1000, def: 1000, attr: 'estudo', papel: 'A Guilda', arte: '🥸', foto: 'carta-historia-carlos-disfarce',
    hab: { quando: 'entrar', fx: 'copiarForca', alvo: 'parenteAdv', texto: 'Ao entrar: escolha 1 Personagem do adversário. Ele fica com o mesmo ATQ e a mesma DEF, enquanto estiver no campo.' }, sabor: 'O bigode é falso. A confiança, não.' },
  histCarlotinhoBolso: { mundo: 'fantasia', historia: true, nome: 'Carlotinho de Bolso', tipo: 'parente', nivel: 1, atk: 300, def: 300, attr: 'bicho', papel: 'A Guilda', arte: '🧸', foto: 'carta-historia-carlotinho-bolso',
    hab: { quando: 'mao', gatilho: 'ataque', soDireto: true, fx: 'semDano', texto: 'Da mão: quando o adversário atacar direto, descarte esta carta. Neste turno você não perde Paciência em batalha.' }, sabor: 'Cabe no bolso. Segura um dragão.' },
  histAmoraVidas: { mundo: 'fantasia', historia: true, nome: 'Amora, Sete Vidas', tipo: 'parente', nivel: 1, atk: 300, def: 900, attr: 'bicho', papel: 'A Guilda', arte: '🐈', foto: 'carta-historia-amora-vidas',
    hab: { quando: 'renascer', fx: 'voltar', texto: 'Sete vidas: se você começar a vez sem nenhum Personagem no campo, ela volta do Cemitério, em defesa.' }, sabor: 'Caiu de pé. De novo.' },
  histBibiaInquisidora: { mundo: 'fantasia', historia: true, nome: 'Tia Bibia, a Grande Inquisidora', tipo: 'parente', nivel: 4, atk: 1500, def: 1500, attr: 'familia', papel: 'O Reino', arte: '❓', foto: 'carta-historia-bibia-inquisidora',
    hab: { quando: 'entrar', fx: 'espiarMao', texto: 'Ao entrar: fez as perguntas de sempre. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.' }, sabor: '"E os estudos? E o namoro? E essa carta aí?"' },
  histZeneCofre: { mundo: 'fantasia', historia: true, nome: 'Tio Zenê, o Guardião do Cofre', tipo: 'parente', nivel: 5, atk: 1700, def: 2200, attr: 'familia', papel: 'O Reino', arte: '🔐', foto: 'carta-historia-zene-cofre',
    hab: { quando: 'rapido', gatilho: 'dano', fx: 'cofrinho', texto: 'Efeito rápido (1 vez por turno): quando você perder Paciência, recupere a metade do que perdeu e compre 1 carta.' }, sabor: 'Nenhuma moeda sai daqui sem recibo.' },
  histHeitorFiscal: { mundo: 'fantasia', historia: true, nome: 'Heitor, o Fiscal do Portão', tipo: 'parente', nivel: 4, atk: 1700, def: 1500, attr: 'familia', papel: 'O Reino', arte: '📋', foto: 'carta-historia-heitor-fiscal',
    hab: { quando: 'rapido', gatilho: 'invocacao', soEspecial: true, fx: 'meiaForca', texto: 'Efeito rápido (1 vez por turno): quando o adversário fizer uma Invocação Especial ou Sincro, quem entrou fica com metade do ATQ e da DEF.' }, sabor: 'Sem o nome na lista, entra pela metade.' },
  histLucymarDormir: { mundo: 'fantasia', historia: true, nome: 'Dona Lucymar e a Hora de Dormir', tipo: 'parente', nivel: 4, atk: 1200, def: 2000, attr: 'familia', papel: 'O Reino', arte: '🕯️', foto: 'carta-historia-lucymar-dormir',
    hab: { quando: 'ativar', fx: 'prender', alvo: 'parenteAdv', texto: '1 vez por turno: mandou 1 Personagem do adversário para a cama. Ele fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).' }, sabor: 'Já passou das dez. No reino inteiro.' },

  // ---------- Truques ----------
  histMapa: { mundo: 'fantasia', historia: true, nome: 'O Mapa Rabiscado', tipo: 'truque', sub: 'normal', arte: '🗺️', foto: 'carta-historia-mapa', fx: 'espiarTopo', n: 5,
    efeito: 'Veja as 5 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', sabor: 'O X marca o lugar. O resto é mancha de molho.' },
  histCardapio: { mundo: 'fantasia', historia: true, nome: 'O Cardápio da Taverna', tipo: 'truque', sub: 'normal', arte: '📜', foto: 'carta-historia-cardapio', fx: 'cardapio',
    ops: [{ id: 'prato', nome: 'Prato do Guerreiro', texto: 'O seu Personagem mais forte ganha 800 de ATQ até o fim do turno.', fx: 'buff', n: 800, alvo: 'forte' }, { id: 'caldo', nome: 'Caldo da Tia', texto: 'Recupere 1000 de Paciência.', fx: 'curar', n: 1000 }, { id: 'viagem', nome: 'Quentinha para Viagem', texto: 'Compre 1 carta.', fx: 'comprar', n: 1 }],
    efeito: 'Escolha 1: o seu Personagem mais forte ganha 800 de ATQ neste turno; ou recupere 1000 de Paciência; ou compre 1 carta.', sabor: 'O garçom recomenda tudo. O garçom é primo do cozinheiro.' },
  histNinhada: { mundo: 'fantasia', historia: true, nome: 'Ninhada de Lhamas', tipo: 'truque', sub: 'normal', arte: '🦙', foto: 'carta-historia-ninhada', fx: 'fichas', qualFicha: 'lhaminha', n: 2,
    efeito: 'Entram no seu campo 2 fichas Lhaminha (1 estrela, ATQ 500, DEF 700), em defesa. Servem de sacrifício.', sabor: 'Vieram duas. Já tem disputa pelo nome.' },
  histBarril: { mundo: 'fantasia', historia: true, nome: 'O Barril que Não Era de Suco', tipo: 'truque', sub: 'normal', arte: '🛢️', foto: 'carta-historia-barril', fx: 'bomba', alvo: 'parenteAdv', n: 500,
    efeito: 'Escolha 1 Personagem do adversário: no fim do próximo turno dele, o barril estoura. Ele vai para o Cemitério e o dono perde 500 de Paciência.', sabor: 'Tic, tac. O garçom jurou que era a tampa.' },
  histTudoNada: { mundo: 'fantasia', historia: true, nome: 'Tudo ou Nada', tipo: 'truque', sub: 'normal', arte: '🎲', foto: 'carta-historia-tudo-nada', fx: 'tudoNada', alvo: 'parenteMeu',
    efeito: 'O ATQ de 1 Personagem seu dobra até o fim do turno. Depois, ele vai para o Cemitério.', sabor: '"Confia." Foi a última coisa que ele disse.' },
  histMaisUma: { mundo: 'fantasia', historia: true, nome: 'Mais Uma! Mais Uma!', tipo: 'truque', sub: 'normal', arte: '👏', foto: 'carta-historia-mais-uma', fx: 'bis', alvo: 'parenteMeu',
    efeito: '1 Personagem seu pode atacar duas vezes neste turno.', sabor: 'A plateia pediu bis. O adversário, não.' },
  histFaxina: { mundo: 'fantasia', historia: true, nome: 'Faxina de Sexta-Feira', tipo: 'truque', sub: 'normal', arte: '🧹', foto: 'carta-historia-faxina', fx: 'faxina',
    efeito: 'Todas as cartas de trás, dos dois lados, voltam para a mão de quem jogou.', sabor: 'Embaixo do tapete tinha quatro armadilhas e um pé de meia.' },
  histBazar: { mundo: 'fantasia', historia: true, nome: 'O Bazar da Guilda', tipo: 'truque', sub: 'normal', arte: '🏪', foto: 'carta-historia-bazar', fx: 'bazar', k: 3, n: 2,
    efeito: 'Devolva 3 Personagens do seu Cemitério para o baralho e compre 2 cartas.', sabor: 'Usado, lavado e quase sem mordida.' },
  histEncomenda: { mundo: 'fantasia', historia: true, nome: 'A Encomenda Chegou!', tipo: 'truque', sub: 'normal', arte: '📦', foto: 'carta-historia-encomenda', fx: 'encomenda', custo: 800, n: 5,
    efeito: 'Pague 800 de Paciência: veja 5 cartas do seu baralho, escolha 1 para a mão e embaralhe.', sabor: 'O pombo cobra na entrega. E não dá troco.' },
  histSilencio: { mundo: 'fantasia', historia: true, nome: 'Silêncio na Biblioteca!', tipo: 'truque', sub: 'rapida', gatilho: 'ativacao', arte: '🤫', foto: 'carta-historia-silencio', fx: 'calar',
    efeito: 'Rápido: o adversário não pode usar Truques no próximo turno dele (ou no resto deste, se for a vez dele).', sabor: 'Psiu. PSIU!' },
  histCaraCoroa: { mundo: 'fantasia', historia: true, nome: 'Cara ou Coroa', tipo: 'truque', sub: 'normal', arte: '🪙', foto: 'carta-historia-cara-coroa', fx: 'caraCoroa', n: 500,
    efeito: 'Jogue a moeda. Cara: o Personagem mais forte do adversário vai para o Cemitério (se não tiver ninguém, ele perde 1000 de Paciência). Coroa: você perde 500 de Paciência.', sabor: 'A moeda é do Tio Zenê. Ele quer de volta.' },
  histDivide: { mundo: 'fantasia', historia: true, nome: 'Divide a Conta!', tipo: 'truque', sub: 'normal', arte: '🧾', foto: 'carta-historia-divide-conta', fx: 'dividir', n: 1500,
    efeito: 'Só se você tiver menos Paciência: o adversário perde a metade da diferença (até 1500) e você recupera o mesmo tanto.', sabor: 'Quem pediu a entrada que pague a entrada.' },
  histTrazMais: { mundo: 'fantasia', historia: true, nome: 'Traz Mais Um!', tipo: 'truque', sub: 'normal', arte: '🪑', foto: 'carta-historia-traz-mais', fx: 'maisUm',
    efeito: 'Neste turno você pode invocar mais 1 Personagem da mão.', sabor: 'Onde sentam cinco, sentam seis.' },
  histFerias: { mundo: 'fantasia', historia: true, nome: 'Uma Semana na Praia', tipo: 'truque', sub: 'normal', arte: '🏖️', foto: 'carta-historia-ferias', fx: 'ferias', alvo: 'parenteAdv',
    efeito: '1 Personagem do adversário sai do campo, perde o próximo turno do dono e volta no turno seguinte dele.', sabor: 'Voltou vermelho, sem a chave e com um colar de concha.' },
  histImitacao: { mundo: 'fantasia', historia: true, nome: 'Imitação Barata', tipo: 'truque', sub: 'normal', arte: '🎭', foto: 'carta-historia-imitacao', fx: 'imitar', alvo: 'parenteMeu',
    efeito: 'O ATQ de 1 Personagem seu fica igual ao do Personagem mais forte do adversário até o fim do turno.', sabor: 'De longe, é idêntico.' },
  histQuedaBraco: { mundo: 'fantasia', historia: true, nome: 'Queda de Braço', tipo: 'truque', sub: 'normal', arte: '💪', foto: 'carta-historia-queda-braco', fx: 'quedaBraco', alvo: 'parenteAdv', n: 600,
    efeito: '1 Personagem do adversário perde 600 de ATQ, e o seu mais forte ganha 600, até o fim do turno.', sabor: 'A mesa também perdeu.' },
  histMartelo: { mundo: 'fantasia', historia: true, nome: 'O Martelo do Carlito', tipo: 'truque', sub: 'equip', arte: '🔨', foto: 'carta-historia-martelo-carlito', fx: 'equipar', alvo: 'parenteMeu', equip: { atk: 300, perfura: true },
    efeito: 'Equipe a um Personagem seu: ele ganha 300 de ATQ e atravessa a defesa (contra quem está em defesa, a diferença também tira Paciência).', sabor: 'Se o primeiro golpe não resolver, era para ser o segundo.' },
  histUniao: { mundo: 'fantasia', historia: true, nome: 'A União dos Pequenos', tipo: 'truque', sub: 'continua', arte: '🧥', foto: 'carta-historia-uniao-pequenos', fx: 'ficar', aura: { atk: 600, def: 400, ate: 3 },
    efeito: 'Fica no campo. Os seus Personagens de até 3 estrelas ganham 600 de ATQ e 400 de DEF.', sabor: 'Um em cima do outro, embaixo de um sobretudo só.' },
  histFechadura: { mundo: 'fantasia', historia: true, nome: 'Espiar pela Fechadura', tipo: 'truque', sub: 'normal', arte: '🗝️', foto: 'carta-historia-fechadura', fx: 'espiarMao',
    efeito: 'Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.', sabor: '"Eu só ia bater na porta."' },
  histAmigoSecreto: { mundo: 'fantasia', historia: true, nome: 'Amigo Secreto da Guilda', tipo: 'truque', sub: 'normal', arte: '🎁', foto: 'carta-historia-amigo-secreto', fx: 'amigoSecreto',
    efeito: 'Cada um escolhe 1 carta da própria mão e dá para o outro. Depois, os dois compram 1 carta.', sabor: 'Valor máximo: dez moedas. Ganhou uma meia. Uma.' },
  histGrupo: { mundo: 'fantasia', historia: true, nome: 'O Grupo da Família', tipo: 'truque', sub: 'normal', arte: '💬', foto: 'carta-historia-grupo', fx: 'grupo',
    efeito: 'Compre 1 carta. Com dois dos quatro (Carlos, Virna, Pedro ou Milena) para cima no seu campo, compre 2.', sabor: '312 mensagens não lidas. 300 são bom dia.' },
  histCapa: { mundo: 'fantasia', historia: true, nome: 'A Capa do Herói (Alugada)', tipo: 'truque', sub: 'equip', arte: '🧣', foto: 'carta-historia-capa', fx: 'equipar', alvo: 'parenteMeu', equip: { atk: 200, def: 300, protege: true },
    efeito: 'Equipe a um Personagem seu: ele ganha 200 de ATQ e 300 de DEF. Se ele fosse para o Cemitério, a capa vai no lugar.', sabor: 'Devolver até segunda, lavada.' },
  histGrita: { mundo: 'fantasia', historia: true, nome: 'Grita que Ele Vem!', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '📣', foto: 'carta-historia-grita', fx: 'provocar', alvo: 'parenteMeu', n: 800,
    efeito: 'Rápido (dá para usar quando te atacarem): 1 Personagem seu ganha 800 de DEF e chama a briga para si. No turno do adversário, ele só pode atacar esse.', sabor: 'Funciona com dragão, ladrão e cobrador.' },
  histTelhado: { mundo: 'fantasia', historia: true, nome: 'O Atalho pelo Telhado', tipo: 'truque', sub: 'normal', arte: '🏚️', foto: 'carta-historia-telhado', fx: 'diretoAgora', alvo: 'parenteMeu',
    efeito: '1 Personagem seu pode atacar direto neste turno, mesmo com gente na frente (tira metade do ATQ dele).', sabor: 'Três telhas quebradas e um gato ofendido.' },
  histEsqueceu: { mundo: 'fantasia', historia: true, nome: 'Esqueceu o que Ia Dizer', tipo: 'truque', sub: 'normal', arte: '💭', foto: 'carta-historia-esqueceu', fx: 'esquecer', alvo: 'parenteAdv', n: 400,
    efeito: '1 Personagem do adversário perde os efeitos enquanto estiver no campo e 400 de ATQ neste turno.', sabor: '"Era importante. Era... era sobre o quê?"' },
  histGuardas: { mundo: 'fantasia', historia: true, nome: 'Chamem a Guarda!', tipo: 'truque', sub: 'normal', arte: '💂', foto: 'carta-historia-guardas', fx: 'fichas', qualFicha: 'guardinha', n: 2,
    efeito: 'Entram no seu campo 2 fichas Guarda Sonolento (2 estrelas, ATQ 700, DEF 900), em defesa. Servem de sacrifício.', sabor: 'Dos doze, dois estavam acordados. Mais ou menos.' },

  // ---------- Indiretas ----------
  histErrou: { mundo: 'fantasia', historia: true, nome: 'Errou de Alvo', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🎯', foto: 'carta-historia-errou', fx: 'desviarAtaque',
    efeito: 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', sabor: '"Eu falei esquerda." "A minha ou a sua?"' },
  histTambemQuero: { mundo: 'fantasia', historia: true, nome: 'Também Quero!', tipo: 'indireta', sub: 'normal', gatilho: 'compra', arte: '🙋', foto: 'carta-historia-tambem-quero', fx: 'tambemCompro',
    efeito: 'Quando o adversário comprar cartas por um efeito: compre a mesma quantidade (até 3).', sabor: 'Se tem para um, tem para todos. Regra da casa.' },
  histXarope: { mundo: 'fantasia', historia: true, nome: 'Trocaram o Xarope', tipo: 'indireta', sub: 'normal', gatilho: 'cura', arte: '🧪', foto: 'carta-historia-xarope', fx: 'xarope',
    efeito: 'Quando o adversário recuperar Paciência: a cura vira dano. Ele perde essa quantia em vez de ganhar.', sabor: 'O rótulo dizia "melhoras". A letra miúda dizia outra coisa.' },
  histMexeu: { mundo: 'fantasia', historia: true, nome: 'Mexeu com Um, Mexeu com Todos', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', arte: '👨‍👩‍👧‍👦', foto: 'carta-historia-mexeu', fx: 'invocarDoBaralho', nivelMax: 4,
    efeito: 'Quando um Personagem seu for para o Cemitério: traga do baralho para o campo 1 Personagem de até 4 estrelas.', sabor: 'Virou a esquina com a família inteira.' },
  histCaiJunto: { mundo: 'fantasia', historia: true, nome: 'Se Eu Caio, Você Cai', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', arte: '🪂', foto: 'carta-historia-cai-junto', fx: 'destruir', alvo: 'parenteAdv',
    efeito: 'Quando um Personagem seu for para o Cemitério: leve junto 1 Personagem do adversário.', sabor: 'Segurou no casaco do outro na hora H.' },
  histTroco: { mundo: 'fantasia', historia: true, nome: 'O Troco na Mesma Moeda', tipo: 'indireta', sub: 'normal', gatilho: 'dano', arte: '💰', foto: 'carta-historia-troco', fx: 'troco', n: 1500,
    efeito: 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', sabor: 'Contado, conferido e devolvido.' },
  histCofrinho: { mundo: 'fantasia', historia: true, nome: 'Quebraram o Cofrinho', tipo: 'indireta', sub: 'normal', gatilho: 'dano', arte: '🐷', foto: 'carta-historia-cofrinho', fx: 'cofrinho',
    efeito: 'Quando você perder Paciência: recupere a metade do que perdeu e compre 1 carta.', sabor: 'Três moedas, um botão e um bilhete: "devo dez".' },
  histDeixa: { mundo: 'fantasia', historia: true, nome: 'Deixa que Eu Levo!', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', soDireto: true, arte: '🦸', foto: 'carta-historia-deixa', fx: 'entraNaFrente', nivelMax: 4,
    efeito: 'Quando o adversário atacar direto: 1 Personagem de até 4 estrelas pula da sua mão para o campo, em defesa, e recebe o golpe.', sabor: 'Disse que era só um arranhão. Eram sete.' },
  histCansaco: { mundo: 'fantasia', historia: true, nome: 'Bateu o Cansaço', tipo: 'indireta', sub: 'normal', gatilho: 'fimTurno', arte: '🥱', foto: 'carta-historia-cansaco', fx: 'cansar',
    efeito: 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', sabor: 'A armadura pesa mais depois do almoço.' },
  histCatraca: { mundo: 'fantasia', historia: true, nome: 'A Catraca da Ponte', tipo: 'indireta', sub: 'continua', gatilho: 'ataque', arte: '🚧', foto: 'carta-historia-catraca', fx: 'catraca', taxa: 300, prazo: 3,
    efeito: 'Quando o adversário atacar: fica no campo por 3 turnos dele. Cada ataque custa 300 de Paciência para quem ataca.', sabor: 'Passa devagar. Ela aperta.' },
  histCabeca: { mundo: 'fantasia', historia: true, nome: 'Cuidado com a Cabeça!', tipo: 'indireta', sub: 'continua', gatilho: 'ataque', arte: '🪵', foto: 'carta-historia-cabeca', fx: 'teto', altura: 5, prazo: 2,
    efeito: 'Quando um Personagem de 5 estrelas ou mais atacar: ele bate a cabeça e para. Fica no campo por 2 turnos do adversário: ninguém de 5 estrelas ou mais dele ataca.', sabor: 'A porta foi feita para gente de até quatro estrelas.' },
  histCincoMinutos: { mundo: 'fantasia', historia: true, nome: 'Só Mais Cinco Minutinhos', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', arte: '⏰', foto: 'carta-historia-cinco-minutos', fx: 'voltaJa',
    efeito: 'Quando um Personagem seu for para o Cemitério: ele volta para o campo e fica até o fim do seu próximo turno.', sabor: 'Cinco minutos, no relógio do Pedro.' },
  histDado: { mundo: 'fantasia', historia: true, nome: 'O Dado do Mestre', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🎲', foto: 'carta-historia-dado', fx: 'dadoMestre',
    efeito: 'Quando o adversário atacar, role 1 dado. 1: nada. 2 ou 3: o atacante perde metade do ATQ. 4 ou 5: o ataque para. 6: para, e metade do golpe volta nele.', sabor: '"Rola de novo." "Não."' },
  histEco: { mundo: 'fantasia', historia: true, nome: 'O Eco da Torre', tipo: 'indireta', sub: 'normal', gatilho: 'ativacao', arte: '🔔', foto: 'carta-historia-eco', fx: 'eco',
    efeito: 'Quando o adversário ativar um Truque: o mesmo efeito acontece para você também.', sabor: 'Tem alguém aí? ...tem alguém aí?' },
  histPirata: { mundo: 'fantasia', historia: true, nome: 'Cópia Pirata', tipo: 'indireta', sub: 'normal', gatilho: 'invocacao', minAtk: 1000, arte: '📼', foto: 'carta-historia-pirata', fx: 'copiaPirata',
    efeito: 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', sabor: 'Gravada por cima de outra. No meio aparece um casamento.' },
  histPressa: { mundo: 'fantasia', historia: true, nome: 'Com Pressa Sai Malfeito', tipo: 'indireta', sub: 'normal', gatilho: 'invocacao', soEspecial: true, arte: '⏳', foto: 'carta-historia-pressa', fx: 'meiaForca',
    efeito: 'Quando o adversário fizer uma Invocação Especial ou Sincro: quem entrou fica com metade do ATQ e da DEF.', sabor: 'Veio sem uma bota. Ninguém quis avisar.' },
  histCavaleiroNegro: { mundo: 'fantasia', historia: true, nome: 'A Emboscada do Cavaleiro Negro', tipo: 'indireta', sub: 'normal', gatilho: 'fimTurno', arte: '🌑', foto: 'carta-historia-cavaleiro-negro', fx: 'contraAtaque',
    efeito: 'No fim do turno do adversário: o seu Personagem mais forte sai da sombra e ataca.', sabor: 'Estava atrás da cortina desde terça.' },
  histVelas: { mundo: 'fantasia', historia: true, nome: 'Apagaram as Velas', tipo: 'indireta', sub: 'normal', gatilho: 'fimTurno', arte: '🕯️', foto: 'carta-historia-velas', fx: 'apagaTudo',
    efeito: 'No fim do turno do adversário: todos os Personagens do campo, dos dois lados, viram para baixo, em defesa.', sabor: 'Alguém cantou parabéns e soprou.' },
  histFigurinha: { mundo: 'fantasia', historia: true, nome: 'Troca de Figurinhas', tipo: 'indireta', sub: 'normal', gatilho: 'invocacao', minAtk: 1500, arte: '🔁', foto: 'carta-historia-figurinha', fx: 'trocarDono',
    efeito: 'Quando o adversário invocar um Personagem de ATQ 1500 ou mais: troque o seu Personagem mais fraco por ele.', sabor: 'Deu uma repetida e levou a brilhante.' },
  histCheque: { mundo: 'fantasia', historia: true, nome: 'Cheque Sem Fundo', tipo: 'indireta', sub: 'normal', gatilho: 'ativacao', arte: '🖋️', foto: 'carta-historia-cheque', fx: 'cheque', n: 1000,
    efeito: 'Quando o adversário ativar um Truque: ele escolhe. Ou paga 1000 de Paciência, ou o Truque é anulado.', sabor: 'O banco do reino pediu para ligar amanhã.' },
  histHeranca: { mundo: 'fantasia', historia: true, nome: 'A Herança do Baú', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', soBatalha: true, arte: '🗃️', foto: 'carta-historia-heranca', fx: 'comprar', n: 2,
    efeito: 'Quando um Personagem seu cair em batalha: compre 2 cartas.', sabor: 'Deixou um baú, uma dívida e a receita do molho.' },
});

/* v166 · fichas: Personagens que entram por efeito. Não vão para o baralho, não servem para a Sincro e somem ao sair do campo. */
window.FICHAS = Object.assign(window.FICHAS || {}, {
  lhaminha: { mundo: 'fantasia', nome: 'Lhaminha', nivel: 1, atk: 500, def: 700, attr: 'bicho', arte: '🦙', foto: 'carta-historia-lhaminha', sabor: 'Cabe no colo. Cospe igual às grandes.' },
  guardinha: { mundo: 'fantasia', nome: 'Guarda Sonolento', nivel: 2, atk: 700, def: 900, attr: 'familia', arte: '💂', foto: 'carta-historia-guardinha', sabor: 'De pé, de elmo e de olhos fechados.' },
  bau: { mundo: 'fantasia', nome: 'O Baú que Morde', nivel: 3, atk: 1000, def: 1800, attr: 'resenha', arte: '🧰', foto: 'carta-historia-bau-morde', sabor: 'Tinha dente demais para ser baú.' },
  copia: { mundo: 'fantasia', nome: 'Cópia Pirata', nivel: 4, atk: 0, def: 0, attr: 'resenha', arte: '📼', sabor: 'A imagem treme um pouco. O soco, não.' },
});

/* v166 · na história, estas cartas antigas fazem outra coisa (as outras mesas continuam como sempre). Antes, quase toda resposta a um
   ataque era "anule o ataque" ou "destrua quem atacou"; agora cada uma tem a sua. */
(() => {
  const M = (id, o) => { if (window.CARTAS[id]) window.CARTAS[id].naHistoria = o; };
  M('fantEscudo', { fx: 'semDano', mais: { fx: 'comprar', n: 1 }, efeito: 'Quando o adversário atacar você: o escudo segura. Neste turno você não perde Paciência em batalha. Compre 1 carta.' });
  M('fantBauFalso', { fx: 'bauVira', mais: null, efeito: 'Quando o adversário atacar: o baú abre a boca, entra no campo como Personagem (ATQ 1000, DEF 1800) e recebe o golpe.' });
  M('fantCarruagem', { fx: 'devolverAtacante', mais: { fx: 'revidar', n: 300 }, efeito: 'Quando o adversário atacar: a carruagem não freou. Quem atacou volta para a mão do dono, que perde 300 de Paciência.' });
  M('fantReforcos', { fx: 'reforcoFrente', mais: null, nivelMax: 4, attr: null, efeito: 'Quando o adversário atacar: 1 Personagem de até 4 estrelas vem do seu baralho, em defesa, e recebe o golpe.' });
})();

/* Sincro (Modo História): ficam no baralho extra de cada lado. Dois Personagens seus para cima com as MESMAS
   estrelas vão para o Cemitério e entra a Sincro dessas estrelas (v137, pedido do Carlos: a Sincro NÃO soma as
   estrelas; 4 + 4 dá uma Sincro de 4 estrelas, mais forte que os dois e com efeito ao entrar).
   Sem arte ainda: mostram o emoji até a arte chegar (o nome da arte já está em "foto"). */
window.SINCROS = {
  // ---------- lado do bem (A Guilda) ----------
  sincBemDupla: { mundo: 'fantasia', historia: true, lado: 'bem', nome: 'Pedro e Milena, a Dupla da Estrada', tipo: 'parente', nivel: 4, atk: 2400, def: 2000, attr: 'familia', papel: 'Sincro', arte: '🤝', foto: 'carta-sincro-dupla-estrada',
    hab: { quando: 'entrar', fx: 'buscar', texto: 'Ao entrar: um foi na frente e o outro lembrou do mapa. Busque 1 Personagem no baralho.' },
    sabor: 'Um acorda o outro. Às vezes.' },
  sincBemCoral: { mundo: 'fantasia', historia: true, lado: 'bem', nome: 'O Coral da Taverna', tipo: 'parente', nivel: 3, atk: 1900, def: 1800, attr: 'familia', papel: 'Sincro', arte: '🎶', foto: 'carta-sincro-coral-taverna',
    hab: { quando: 'entrar', fx: 'curar', n: 1000, texto: 'Ao entrar: todo mundo cantando junto (e desafinado). Recupere 1000 de Paciência.' },
    sabor: 'Ninguém sabe a letra. Todo mundo sabe o refrão.' },
  // ---------- lado do mal (A Coroa Partida) ----------
  sincMalExercito: { mundo: 'fantasia', historia: true, lado: 'mal', nome: 'O Exército da Coroa Partida', tipo: 'parente', nivel: 4, atk: 2500, def: 1600, attr: 'familia', papel: 'Sincro', arte: '⚔️', foto: 'carta-sincro-exercito-coroa',
    hab: { quando: 'entrar', fx: 'destruir', alvo: 'parenteAdv', texto: 'Ao entrar: marcharam juntos, pela primeira vez no passo. Mande 1 Personagem do adversário para o Cemitério.' },
    sabor: 'Dois guardas viraram um exército. A conta do rancho também.' },
  sincMalConselho: { mundo: 'fantasia', historia: true, lado: 'mal', nome: 'O Conselho das Sombras', tipo: 'parente', nivel: 4, atk: 2300, def: 1500, attr: 'estudo', papel: 'Sincro', arte: '🕯️', foto: 'carta-sincro-conselho-sombras',
    hab: { quando: 'entrar', fx: 'dano', n: 800, alvo: 'jogadorAdv', texto: 'Ao entrar: decidiram tudo numa reunião que podia ser um e-mail. O adversário perde 800 de Paciência.' },
    sabor: 'A ata tem 40 páginas. Ninguém leu.' },
  // v140: Sincros de 1 e 2 estrelas (mais fracas), com Personagens que no Modo História têm 1 ou 2 estrelas (nivelHist)
  sincBemSoneca: { mundo: 'fantasia', historia: true, lado: 'bem', nome: 'A Soneca da Guilda', tipo: 'parente', nivel: 1, atk: 1100, def: 1500, attr: 'familia', papel: 'Sincro', arte: '💤', foto: 'carta-sincro-soneca-guilda',
    hab: { quando: 'entrar', fx: 'curar', n: 600, texto: 'Ao entrar: todo mundo deitou "só cinco minutinhos". Recupere 600 de Paciência.' },
    sabor: 'Ninguém lembra quem dormiu primeiro.' },
  sincBemTaverna: { mundo: 'fantasia', historia: true, lado: 'bem', nome: 'A Taverna Cheia', tipo: 'parente', nivel: 2, atk: 1600, def: 1500, attr: 'familia', papel: 'Sincro', arte: '🍻', foto: 'carta-sincro-taverna-cheia',
    hab: { quando: 'entrar', fx: 'comprar', n: 1, texto: 'Ao entrar: alguém sempre traz uma novidade para a mesa. Compre 1 carta.' },
    sabor: 'Tem gato no balcão, tem gato no barril, tem gato no chapéu.' },
  sincMalMadrugada: { mundo: 'fantasia', historia: true, lado: 'mal', nome: 'O Turno da Madrugada', tipo: 'parente', nivel: 1, atk: 1100, def: 1600, attr: 'familia', papel: 'Sincro', arte: '🌙', foto: 'carta-sincro-turno-madrugada',
    hab: { quando: 'entrar', fx: 'dano', n: 400, alvo: 'jogadorAdv', texto: 'Ao entrar: os dois roncaram tão alto que acordaram o reino. O adversário perde 400 de Paciência.' },
    sabor: 'Dois vigias, zero olhos abertos.' },
  sincMalFofoca: { mundo: 'fantasia', historia: true, lado: 'mal', nome: 'A Fofoca do Reino', tipo: 'parente', nivel: 2, atk: 1700, def: 1200, attr: 'familia', papel: 'Sincro', arte: '🗣️', foto: 'carta-sincro-fofoca-reino',
    hab: { quando: 'entrar', fx: 'enfraquecer', n: 600, alvo: 'parenteAdv', texto: 'Ao entrar: espalharam um boato. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.' },
    sabor: 'Ninguém sabe quem começou. Todo mundo sabe o final.' },
};


/* v140 · efeitos que só valem no Modo História (habHist): ao ser virado (como o FLIP do Yu-Gi-Oh) e quando for
   atacado em defesa. As outras mesas continuam com as cartas como sempre. */
(() => {
  const H = (id, ...L) => { if (window.CARTAS[id]) window.CARTAS[id].habHist = L; };
  H('fantPedroSono', { quando: 'defender', fx: 'enfraquecerAtacante', n: 800, texto: 'Quando for atacado em defesa: acordou assustado e caiu em cima do atacante. Ele perde 800 de ATQ.' });
  H('fantGataMae', { quando: 'virar', fx: 'destruir', alvo: 'parenteAdv', texto: 'Ao ser virada: acordou do cochilo no portão e expulsou o intruso. Mande 1 Personagem do adversário para o Cemitério.' });
  H('fantCarlotinho', { quando: 'defender', fx: 'curar', n: 500, texto: 'Quando for atacado em defesa: é fofo demais para apanhar. Recupere 500 de Paciência.' });
  H('fantLucymar', { quando: 'defender', fx: 'danoTodos', n: 400, texto: 'Quando for atacada em defesa: a Vigia toca o sino da torre. O adversário perde 400 de Paciência.' });
  H('fantCarlosRede', { quando: 'virar', fx: 'curar', n: 800, texto: 'Ao ser virado: acordou da soneca descansado. Recupere 800 de Paciência.' });
  H('histPedroSentinela', { quando: 'virar', fx: 'comprar', n: 1, texto: 'Ao ser virado: acordou no susto e achou um bilhete no bolso. Compre 1 carta.' });
  H('fantBibia', { quando: 'virar', fx: 'danoTodos', n: 300, texto: 'Ao ser virada: "e o namoro?". O adversário perde 300 de Paciência.' });
  H('fantRejane', { quando: 'defender', fx: 'enfraquecerAtacante', n: 600, texto: 'Quando for atacada em defesa: reclamou bem alto. O atacante perde 600 de ATQ.' });
  // estrelas próprias do Modo História (os mais fracos descem para 1 e 2 estrelas e servem de material para as Sincros pequenas)
  const N = (id, n) => { if (window.CARTAS[id]) window.CARTAS[id].nivelHist = n; };
  N('fantCarlosRede', 1); N('fantPedroSono', 1); N('fantAmora', 2); N('fantRosely', 2); N('fantRejane', 2);
  // v147 · efeitos rápidos de Personagem (respondem na vez do adversário, 1 vez por turno, com a carta para cima)
  H('fantVirnaCleriga', { quando: 'rapido', gatilho: 'ataque', fx: 'enfraquecerAtacante', n: 600, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele atacar, a Clériga ergue a mão e o atacante perde 600 de ATQ.' });
  H('fantMilenaDomadora', { quando: 'rapido', gatilho: 'invocacao', fx: 'adormecer', minAtk: 1500, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele invocar um Personagem de ATQ 1500 ou mais, ela assobia e o invocado pega no sono (vira para baixo, em defesa).' });
  if (window.CARTAS.fantPlacido) Object.assign(window.CARTAS.fantPlacido, { fotoH: 'carta-historia-placido' }); // o visual novo dele, só no Modo História
  H('fantPlacido', { quando: 'rapido', gatilho: 'ataque', fx: 'anularAtaque', texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele atacar, para o ataque no meio do caminho.' });
  H('fantGoodEnd', { quando: 'rapido', gatilho: 'livre', fx: 'buff', alvo: 'parenteMeu', n: 500, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): em resposta a qualquer jogada dele, 1 Personagem seu ganha 500 de ATQ até o fim do turno.' });
  H('fantRosely', { quando: 'virar', fx: 'comprar', n: 1, texto: 'Ao ser virada: achou uma carta embaixo do balcão. Compre 1 carta.' });
})();
