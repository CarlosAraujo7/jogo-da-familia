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
  H('fantPlacido', { quando: 'rapido', gatilho: 'ataque', fx: 'anularAtaque', texto: 'Efeito rápido (1 vez por turno, na vez do adversário): quando ele atacar, para o ataque no meio do caminho.' });
  H('fantGoodEnd', { quando: 'rapido', gatilho: 'livre', fx: 'buff', alvo: 'parenteMeu', n: 500, texto: 'Efeito rápido (1 vez por turno, na vez do adversário): em resposta a qualquer jogada dele, 1 Personagem seu ganha 500 de ATQ até o fim do turno.' });
  H('fantRosely', { quando: 'virar', fx: 'comprar', n: 1, texto: 'Ao ser virada: achou uma carta embaixo do balcão. Compre 1 carta.' });
})();
