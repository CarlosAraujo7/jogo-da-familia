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
  histMuralha: { mundo: 'fantasia', historia: true, nome: 'A Muralha da Guilda', tipo: 'indireta', sub: 'normal', arte: '🏰', foto: 'carta-historia-muralha', gatilho: 'ataque', fx: 'anularAtaque', mais: { fx: 'curar', n: 800 },
    efeito: 'Quando um adversário atacar você: anule o ataque e recupere 800 de Paciência.', sabor: 'Feita de pedra, teimosia e das cadeiras da taverna.' },
  histPortal: { mundo: 'fantasia', historia: true, nome: 'O Portal de Volta para Casa', tipo: 'truque', sub: 'normal', arte: '🌀', foto: 'carta-historia-portal', fx: 'devolver', alvo: 'parenteAdv',
    efeito: 'Mande 1 Personagem do adversário de volta para a mão dele.', sabor: '"Vai pra casa, que amanhã tem aula."' },
  // ---------- truques e indiretas do mal ----------
  histRitual: { mundo: 'fantasia', historia: true, nome: 'O Ritual da Senha', tipo: 'truque', sub: 'normal', arte: '🕯️', foto: 'carta-historia-ritual', fx: 'semSacrificio', mais: { fx: 'comprar', n: 1 },
    efeito: 'Neste turno você pode invocar 1 Personagem sem sacrifício. Compre 1 carta.', sabor: 'Velas, um círculo no chão e o roteador no meio.' },
  histRugido: { mundo: 'fantasia', historia: true, nome: 'O Rugido do Dragão', tipo: 'truque', sub: 'normal', arte: '🐲', foto: 'carta-historia-rugido', fx: 'destruirTodosAdv', mais: { fx: 'perder', n: 1000 },
    efeito: 'Mande para o Cemitério todos os Personagens do adversário. Você perde 1000 de Paciência (o dragão cobra).', sabor: 'Um rugido só. O boleto veio junto.' },
  histFeitico: { mundo: 'fantasia', historia: true, nome: 'Feitiço da Coroa', tipo: 'truque', sub: 'normal', arte: '🔮', foto: 'carta-historia-feitico', fx: 'controlar', alvo: 'parenteAdv4',
    efeito: 'Traga para o seu campo 1 Personagem de nível 4 ou menos do adversário (ele passa a lutar por você).', sabor: 'Ele piscou, e já estava do outro lado da mesa.' },
  histCela: { mundo: 'fantasia', historia: true, nome: 'A Cela da Masmorra', tipo: 'indireta', sub: 'normal', arte: '⛓️', foto: 'carta-historia-cela', gatilho: 'ataque', fx: 'destruirAtacante',
    efeito: 'Quando um adversário atacar você: o chão abre. Mande o Personagem que atacou para o Cemitério.', sabor: 'O Pedro era o guarda. Dormiu, e a cela ficou com fome.' },
});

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
  sincMalConselho: { mundo: 'fantasia', historia: true, lado: 'mal', nome: 'O Conselho das Sombras', tipo: 'parente', nivel: 3, atk: 1900, def: 1400, attr: 'estudo', papel: 'Sincro', arte: '🕯️', foto: 'carta-sincro-conselho-sombras',
    hab: { quando: 'entrar', fx: 'dano', n: 800, alvo: 'jogadorAdv', texto: 'Ao entrar: decidiram tudo numa reunião que podia ser um e-mail. O adversário perde 800 de Paciência.' },
    sabor: 'A ata tem 40 páginas. Ninguém leu.' },
};

