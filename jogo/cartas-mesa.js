/* Duelo em Família · cartas da mesa de 3 e 4 pessoas no computador (v169).
   Só entram nessa mesa: o celular, o online, o 1x1 e o Modo História não usam nada daqui.
   - Sincros de amigos (Carlos e Pedro), de primas (Virna e Milena) e de quem estiver por perto;
     "pede" são os nomes que os materiais precisam ter (um de cada). Com "juntos" (a Reunião do Grupo Chaves), os quatro
     precisam estar no campo, de qualquer estrela, e uma carta de dupla vale pelos dois.
   - Fusões das duas duplas que faltavam; "uniao" troca a palavra Casar por Juntar.
   - COMBOS_MESA: o efeito a mais que cada um ganha aqui. Todos chamam um parceiro das mesmas estrelas. */
(() => {
  const amigos = ['Carlos', 'Pedro'], primas = ['Virna', 'Milena'];
  const S = (mundo, nome, nivel, atk, def, attr, arte, retrato, hab, sabor, pede, juntos) => ({ mundo, mesa: true, nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, ...retrato, hab: { quando: 'entrar', ...hab }, sabor, ...(pede && { pede }), ...(juntos && { juntos }) });
  Object.assign(window.SINCROS = window.SINCROS || {}, {
    // ---- família
    sincFamAmigos: S('familia', 'Carlos e Pedro, os Caba de Alto Santo', 4, 2500, 2000, 'resenha', '🤜', { foto: 'carta-sincro-fam-amigos' }, { fx: 'devolver', alvo: 'parenteAdv', texto: 'Ao entrar: um distrai e o outro resolve. 1 Personagem de adversário volta para a mão.' }, 'Amigos desde o Ensino Médio. A piscadinha veio junto.', amigos),
    sincFamPrimas: S('familia', 'Virna e Milena, as Primas Grudadas', 4, 2400, 2200, 'familia', '👭', { foto: 'carta-sincro-fam-primas' }, { fx: 'curar', n: 800, mais: { fx: 'comprar', n: 1 }, texto: 'Ao entrar: uma conta e a outra completa. Recupere 800 de Paciência e compre 1 carta.' }, 'Mexeu com uma, a outra já está sabendo.', primas),
    sincFamXiaomi: S('familia', 'O Time Xiaomi', 3, 2100, 1700, 'estudo', '📱', { foto: 'carta-sincro-fam-xiaomi' }, { fx: 'comprar', n: 1, texto: 'Ao entrar: configurou tudo do jeito dele. Compre 1 carta.' }, '"Faz a mesma coisa e custou a metade."', amigos),
    sincFamIphone: S('familia', 'O Time iPhone', 3, 2000, 1900, 'amor', '🤳', { foto: 'carta-sincro-fam-iphone' }, { fx: 'enfraquecer', n: 700, alvo: 'parenteAdv', texto: 'Ao entrar: a foto ficou melhor. 1 Personagem de adversário perde 700 de ATQ até o fim do turno.' }, '"Manda por AirDrop." Metade da casa não tem.', primas),
    sincFamQuatro: S('familia', 'A Reunião do Grupo Chaves', 8, 3800, 3200, 'familia', '🔑', { foto: 'carta-sincro-fam-reuniao' }, { fx: 'comprar', n: 2, mais: { fx: 'curar', n: 1000 }, texto: 'Ao entrar: os quatro na mesma sala, e com a chave. Compre 2 cartas e recupere 1000 de Paciência.' }, 'O grupo era só para falar da chave.', ['Carlos', 'Virna', 'Pedro', 'Milena'], true),
    sincFamTurma: S('familia', 'A Turma da Resenha', 3, 1900, 1600, 'resenha', '🍻', { foto: 'carta-sincro-fam-turma' }, { fx: 'danoTodos', n: 300, texto: 'Ao entrar: a risada passou do volume. Cada adversário perde 300.' }, 'Era para ser só um cafezinho.'),
    sincFamCochilo: S('familia', 'O Cochilo Depois do Almoço', 2, 1700, 1700, 'familia', '😴', { foto: 'carta-sincro-fam-cochilo' }, { fx: 'curar', n: 700, texto: 'Ao entrar: ninguém acorda ninguém. Recupere 700 de Paciência.' }, 'Só cinco minutinhos. Escureceu.'),
    // ---- fantasia
    sincFantAmigos: S('fantasia', 'Carlos e Pedro, Irmãos de Guilda', 4, 2500, 2000, 'estudo', '⚔️', { foto: 'carta-sincro-fant-amigos' }, { fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: magia de um lado e martelo do outro. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.' }, 'Um lê o mapa. O outro carrega quem lê o mapa.', amigos),
    sincFantPrimas: S('fantasia', 'Virna e Milena, Primas do Reino', 4, 2400, 2200, 'amor', '🌸', { foto: 'carta-sincro-fant-primas' }, { fx: 'curar', n: 1000, texto: 'Ao entrar: bênção de uma, assobio da outra. Recupere 1000 de Paciência.' }, 'A lhama só obedece às duas juntas.', primas),
    // ---- música
    sincMusAmigos: S('musica', 'Carlos e Pedro, o Dueto da Garagem', 4, 2500, 1900, 'resenha', '🎹', { foto: 'carta-sincro-mus-amigos' }, { fx: 'comprar', n: 1, texto: 'Ao entrar: acharam o tom. Compre 1 carta.' }, 'O ensaio era às oito. Começou às dez.', amigos),
    sincMusPrimas: S('musica', 'Virna e Milena, Vozes de Família', 4, 2400, 2200, 'amor', '🎤', { foto: 'carta-sincro-mus-primas' }, { fx: 'curar', n: 900, texto: 'Ao entrar: a segunda voz entrou na hora. Recupere 900 de Paciência.' }, 'Uma afina, a outra quebra a guitarra.', primas),
    sincMusBis: S('musica', 'O Bis Mais Pedido', 4, 2300, 2000, 'amor', '🎇', { foto: 'carta-sincro-mus-bis' }, { fx: 'danoTodos', n: 400, texto: 'Ao entrar: "mais uma! mais uma!". Cada adversário perde 400.' }, 'O último bis foi há três músicas.'),
    sincMusGrade: S('musica', 'A Galera da Grade', 3, 1900, 1700, 'resenha', '🙌', { foto: 'carta-sincro-mus-grade' }, { fx: 'enfraquecer', n: 600, alvo: 'parenteAdv', texto: 'Ao entrar: gritaram mais alto que o som. 1 Personagem de adversário perde 600 de ATQ até o fim do turno.' }, 'Chegaram cedo. Ninguém tira dali.'),
    // ---- espaço
    sincEspAmigos: S('espaco', 'Carlos e Pedro, Dupla de Manutenção', 4, 2500, 2000, 'estudo', '🔧', { foto: 'carta-sincro-esp-amigos' }, { fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: sobrou um parafuso, e não era deles. Mande 1 carta da fila de trás de um adversário para o Cemitério.' }, 'Funcionou. Ninguém pergunta como.', amigos),
    sincEspPrimas: S('espaco', 'Virna e Milena, Comando e Curva', 4, 2400, 2200, 'amor', '🛸', { foto: 'carta-sincro-esp-primas' }, { fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: uma mandou virar e a outra virou com tudo. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.' }, '"Devagar!" "Estou devagar!"', primas),
  });
  window.FUSOES_MESA = {
    copiloto: { uniao: true, nome: 'Milena ao Volante, Carlos de Copiloto', tipo: 'parente', nivel: 7, atk: 2800, def: 2300, attr: 'resenha', papel: 'Dupla da Casa', arte: '🚗', foto: 'carta-fusao-copiloto', materiais: [['Carlos'], ['Milena']], hab: { quando: 'entrar', fx: 'danoTodos', n: 500, texto: 'Ao entrar: passou no amarelo. Cada adversário perde 500.' }, sabor: 'O copiloto freia com o pé. Do lado dele não tem freio.' },
    guardasChave: { uniao: true, nome: 'Virna e Pedro, os Guardas da Chave', tipo: 'parente', nivel: 7, atk: 2500, def: 2800, attr: 'familia', papel: 'Dupla da Casa', arte: '🗝️', foto: 'carta-fusao-guardas-chave', materiais: [['Virna'], ['Pedro', 'Epifany']], hab: { quando: 'entrar', fx: 'curar', n: 1000, texto: 'Ao entrar: a chave estava no bolso. Recupere 1000 de Paciência.' }, sabor: 'Uma cópia com cada um. As duas ficaram dentro de casa.' },
  };
  // carta que só existe nesta mesa (o "mundo" próprio a deixa fora dos sorteios de sempre)
  Object.assign(window.CARTAS, {
    milenaIphone: { mundo: 'mesa', nome: 'Milena, a Fotógrafa do Rolê', tipo: 'parente', nivel: 3, atk: 1300, def: 1100, attr: 'amor', papel: 'Prima', arte: '📸', foto: 'carta-milena-iphone', hab: [], sabor: 'Tirou quarenta. Uma prestou, e foi a primeira.' },
  });
  const chama = (nome, nivel, texto) => ({ quando: 'entrar', fx: 'chamarPar', nomes: [nome], nivel, texto: `${texto} Chame da mão ou do baralho, em defesa, 1 ${nome} de ${nivel} estrelas (1 vez por turno).` });
  window.COMBOS_MESA = {
    carlosPesquisador: chama('Pedro', 4, 'Ao entrar: "vem cá ver isso".'), pedroGamer: chama('Carlos', 4, 'Ao entrar: faltava um na partida.'),
    virnaEmCasa: chama('Milena', 4, 'Ao entrar: a prima mora ali do lado.'), milenaLhamas: chama('Virna', 4, 'Ao entrar: "prima, olha essa!".'),
    carlosCavanhaque: chama('Pedro', 3, 'Ao entrar: pediu opinião sobre o cavanhaque.'), pedroVolei: chama('Carlos', 3, 'Ao entrar: faltava um no time.'),
    virnaSorriso: chama('Milena', 3, 'Ao entrar: "tira uma foto minha?".'), milenaIphone: chama('Virna', 3, 'Ao entrar: "vai, faz a pose".'),
    carlosRede: chama('Pedro', 2, 'Ao entrar: cabe mais um cochilando.'), pedroSono: chama('Carlos', 2, 'Ao entrar: não vai dormir sozinho.'),
    fantCarlosMago: chama('Pedro', 4, 'Ao entrar: precisava de escolta.'), fantPedroPaladino: chama('Carlos', 4, 'Ao entrar: precisava de um mapa.'),
    fantVirnaCleriga: chama('Milena', 4, 'Ao entrar: chamou a prima.'), fantMilenaDomadora: chama('Virna', 4, 'Ao entrar: chamou a prima.'),
    musCarlosTeclado: chama('Pedro', 4, 'Ao entrar: pediu o ritmo.'), musPedroBateria: chama('Carlos', 4, 'Ao entrar: pediu a melodia.'),
    musVirnaVoz: chama('Milena', 4, 'Ao entrar: pediu a segunda voz.'), musMilenaGuitarra: chama('Virna', 4, 'Ao entrar: pediu o vocal.'),
    espCarlosCientista: chama('Pedro', 4, 'Ao entrar: chamou a manutenção.'), espPedroMaquinas: chama('Carlos', 4, 'Ao entrar: pediu os cálculos.'),
    espVirnaCapita: chama('Milena', 4, 'Ao entrar: chamou a piloto.'), espMilenaPiloto: chama('Virna', 4, 'Ao entrar: pediu a rota.'),
  };
  Object.assign(window.COMBOS_MESA, window.COMBOS_TEMAS || {}); // v171: os temas novos (cartas-temas.js)
  /* Todo baralho da Família desta mesa leva as mesmas duplas (o resto continua sorteado), para ninguém ficar sem parceiro */
  window.DUPLAS_MESA = { familia: [['carlosPesquisador', 2], ['pedroGamer', 2], ['virnaEmCasa', 2], ['milenaLhamas', 2], ['carlosCavanhaque', 1], ['pedroVolei', 1], ['virnaSorriso', 1], ['milenaIphone', 1], ['carlosRede', 1], ['pedroSono', 1]] };
  window.comDuplas = (lista, mundo) => {
    const D = window.DUPLAS_MESA[mundo] || [];
    const L = [...lista], doPar = new Set(D.map(x => x[0]));
    for (const [id, n] of D) for (let falta = n - L.filter(x => x === id).length; falta > 0; falta--) {
      const k = L.findIndex(x => CARTAS[x].tipo === 'parente' && CARTAS[x].nivel <= 4 && !doPar.has(x)); if (k < 0) break;
      L[k] = id;
    }
    // v171: e o que cada carta pede (quem ela busca, chama ou fortalece) precisa estar no baralho
    const B = window.Baralhos, pool = window.DECKS[mundo] ? window.DECKS[mundo].map(x => x[0]) : Object.keys(CARTAS).filter(id => !CARTAS[id].mundo);
    const N = B ? B.arrumar([...L.filter(x => doPar.has(x)), ...L.filter(x => !doPar.has(x))], pool, { fixas: L.filter(x => doPar.has(x)).length, mesa: true }) : L;
    N.attr = lista.attr; N.mundo = lista.mundo;
    return N;
  };
})();
