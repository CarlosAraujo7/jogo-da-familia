/* Duelo em Família · cartas dos duelos fora da história (v169; desde a v175, em qualquer aparelho).
   O Modo História não usa nada daqui (mas as cartas dele entram nos baralhos daqui: veja cartasDaHistoria).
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
    sincFamAmigos: S('familia', 'Carlos e Pedro, os Caba de Alto Santo', 4, 2500, 2000, 'resenha', '🤜', { foto: 'carta-sincro-fam-amigos' }, { fx: 'devolver', alvo: 'parenteAdv', texto: 'Ao entrar: um distrai e o outro resolve. 1 Personagem do adversário volta para a mão.' }, 'Amigos desde o Ensino Médio. A piscadinha veio junto.', amigos),
    sincFamPrimas: S('familia', 'Virna e Milena, as Primas Grudadas', 4, 2400, 2200, 'familia', '👭', { foto: 'carta-sincro-fam-primas' }, { fx: 'curar', n: 800, mais: { fx: 'comprar', n: 1 }, texto: 'Ao entrar: uma conta e a outra completa. Recupere 800 de Paciência e compre 1 carta.' }, 'Mexeu com uma, a outra já está sabendo.', primas),
    sincFamXiaomi: S('familia', 'O Time Xiaomi', 3, 2100, 1700, 'estudo', '📱', { foto: 'carta-sincro-fam-xiaomi' }, { fx: 'comprar', n: 1, texto: 'Ao entrar: configurou tudo do jeito dele. Compre 1 carta.' }, '"Faz a mesma coisa e custou a metade."', amigos),
    sincFamIphone: S('familia', 'O Time iPhone', 3, 2000, 1900, 'amor', '🤳', { foto: 'carta-sincro-fam-iphone' }, { fx: 'enfraquecer', n: 700, alvo: 'parenteAdv', texto: 'Ao entrar: a foto ficou melhor. 1 Personagem do adversário perde 700 de ATQ até o fim do turno.' }, '"Manda por AirDrop." Metade da casa não tem.', primas),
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
    sincMusGrade: S('musica', 'A Galera da Grade', 3, 1900, 1700, 'resenha', '🙌', { foto: 'carta-sincro-mus-grade' }, { fx: 'enfraquecer', n: 600, alvo: 'parenteAdv', texto: 'Ao entrar: gritaram mais alto que o som. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.' }, 'Chegaram cedo. Ninguém tira dali.'),
    // ---- espaço
    sincEspAmigos: S('espaco', 'Carlos e Pedro, Dupla de Manutenção', 4, 2500, 2000, 'estudo', '🔧', { foto: 'carta-sincro-esp-amigos' }, { fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: sobrou um parafuso, e não era deles. Mande 1 carta da fila de trás de um adversário para o Cemitério.' }, 'Funcionou. Ninguém pergunta como.', amigos),
    sincEspPrimas: S('espaco', 'Virna e Milena, Comando e Curva', 4, 2400, 2200, 'amor', '🛸', { foto: 'carta-sincro-esp-primas' }, { fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: uma mandou virar e a outra virou com tudo. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.' }, '"Devagar!" "Estou devagar!"', primas),
  });
  window.FUSOES_MESA = {
    copiloto: { uniao: true, nome: 'Milena ao Volante, Carlos de Copiloto', tipo: 'parente', nivel: 7, atk: 2800, def: 2300, attr: 'resenha', papel: 'Dupla da Casa', arte: '🚗', foto: 'carta-fusao-copiloto', materiais: [['Carlos'], ['Milena']], hab: { quando: 'entrar', fx: 'danoTodos', n: 500, texto: 'Ao entrar: passou no amarelo. Cada adversário perde 500.' }, sabor: 'O copiloto freia com o pé. Do lado dele não tem freio.' },
    guardasChave: { uniao: true, nome: 'Virna e Pedro, os Guardas da Chave', tipo: 'parente', nivel: 7, atk: 2500, def: 2800, attr: 'familia', papel: 'Dupla da Casa', arte: '🗝️', foto: 'carta-fusao-guardas-chave', materiais: [['Virna'], ['Pedro', 'Epifany']], hab: { quando: 'entrar', fx: 'curar', n: 1000, texto: 'Ao entrar: a chave estava no bolso. Recupere 1000 de Paciência.' }, sabor: 'Uma cópia com cada um. As duas ficaram dentro de casa.' },
  };
  /* v183: mais Fusões. As sem "mundo" valem em qualquer baralho que tenha os dois; as com "mundo" pedem os dois daquele lugar ("deOnde" é o que a janela diz).
     Só aparece no baralho extra a Fusão cujos Personagens estão no baralho da pessoa (temGente, no motor.js). */
  const F = (nome, nivel, atk, def, attr, arte, foto, materiais, hab, sabor, x = {}) => ({ uniao: true, nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Dupla da Casa', arte, foto: `carta-fusao-${foto}`, materiais: materiais.map(m => [].concat(m)), hab, sabor, ...x });
  const casal = (mundo, deOnde) => ({ uniao: false, papel: 'Casal', mundo, deOnde });
  Object.assign(window.FUSOES_MESA, {
    donosCantinho: F('Zenê e Rosely, os Donos do Cantinho', 7, 2600, 2600, 'familia', '🏪', 'cantinho', ['Zenê', 'Rosely'], { quando: 'entrar', fx: 'danoTodos', n: 400, texto: 'Ao entrar: passaram a conta de todo mundo. Cada adversário perde 400.' }, 'Ela dá o desconto. Ele tira.'),
    bancaDefesa: F('Good End e Paulo Solares, a Banca Completa', 7, 2500, 2500, 'estudo', '🎓', 'banca', ['Good End', 'Paulo Solares'], { quando: 'entrar', fx: 'comprar', n: 2, texto: 'Ao entrar: pediram só uns ajustes. Compre 2 cartas.' }, 'Um chegou na hora. O outro está estacionando.'),
    tiasGrupo: F('Bibia e Rejane, as Donas do Grupo', 6, 2200, 2400, 'resenha', '📱', 'tias', ['Bibia', 'Rejane'], { quando: 'entrar', fx: 'espiarMao', texto: 'Ao entrar: já sabiam de tudo. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.' }, 'Bom dia com flor às cinco e quarenta.'),
    milenaTropa: F('Milena, Montada na Lhama', 6, 2500, 1900, 'bicho', '🦙', 'lhama', ['Milena', 'Lhama'], { quando: 'sempre', fx: 'atacaDireto', texto: 'A lhama pula: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).' }, 'Freio não tem. Cuspe, tem.'),
    carlosPelucia: F('Carlos e o Carlotinho, Tal Pai, Tal Pelúcia', 6, 2200, 2500, 'bicho', '🧸', 'pelucia', ['Carlos', 'Carlotinho'], { quando: 'sempre', fx: 'escudoTurno', texto: 'Abraço fofo: na primeira vez, em cada turno, que eles iriam para o Cemitério, eles não vão.' }, 'A mesma barriga. Um dos dois é lavável.'),
    fantFeitico: F('Carlos e Virna, o Feitiço a Quatro Mãos', 7, 2500, 2500, 'amor', '✨', 'feitico', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'destruir', alvo: 'parenteAdv', texto: 'Ao entrar: um lê e a outra aponta. Mande 1 Personagem do adversário para o Cemitério.' }, 'Ele leu a página. Ela leu a letra miúda.', casal('fantasia', 'do Reino')),
    musCozinha: F('Pedro e Milena, o Barulho do Prédio', 7, 2600, 2200, 'resenha', '🥁', 'barulho', [['Pedro', 'Epifany'], 'Milena'], { quando: 'entrar', fx: 'buffTodos', n: 400, texto: 'Ao entrar: contaram até três e começaram no dois. Seus Personagens ganham 400 de ATQ até o fim do turno.' }, 'O síndico já ligou duas vezes.', casal('musica', 'da Turnê')),
    espTregua: F('Carlos e Virna, a Trégua dos 23 Graus', 7, 2500, 2600, 'amor', '🌡️', 'tregua', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Ao entrar: nem quente, nem frio. 1 Personagem do adversário vira para baixo, em defesa.' }, 'Durou onze minutos. Está no diário de bordo.', casal('espaco', 'da Nave')),
    ninPortoes: F('Pedro e Milena, os Oito Portões da Lhama', 7, 2400, 2000, 'bicho', '🌀', 'portoes', [['Pedro', 'Epifany'], 'Milena'], { quando: 'sempre', fx: 'duasVezes', texto: 'Um golpe dele, um coice dela: podem atacar duas vezes em cada turno.' }, 'O oitavo portão emperra. Ela chuta.', casal('ninja', 'da Vila')),
    herTelhado: F('Virna e Amora, a Patrulha do Telhado', 6, 2300, 2300, 'bicho', '🌙', 'telhado', ['Virna', 'Amora'], { quando: 'entrar', fx: 'devolver', alvo: 'parenteAdv', texto: 'Ao entrar: miaram do alto. 1 Personagem do adversário volta para a mão.' }, 'Uma combate o crime. A outra derruba os vasos.', { mundo: 'heroi', deOnde: 'de Russópolis' }),
    marPote: F('Carlos e Virna, Duas Colheres e um Pote', 7, 2500, 2700, 'amor', '🍨', 'pote', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'curar', n: 1200, texto: 'Ao entrar: era sorvete mesmo. Recupere 1200 de Paciência.' }, 'O último foi dividido. A colher maior, não.', casal('mar', 'do Mar')),
    oesRedeDois: F('Carlos e Virna, Dois na Mesma Rede', 7, 2500, 2600, 'amor', '🌳', 'rede-dois', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'semBatalha', texto: 'Ao entrar: pediram silêncio. No próximo turno do adversário, ninguém dele ataca.' }, 'O gancho rangeu. Eles fingiram que era o vento.', casal('oeste', 'do Oeste')),
    nevConchinha: F('Carlos e Virna, a Conchinha', 7, 2500, 2600, 'amor', '🛌', 'conchinha', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'buffTodos', n: 500, texto: 'Ao entrar: esquentou para todo mundo. Seus Personagens ganham 500 de ATQ até o fim do turno.' }, 'Ele está com frio no pé. Ela sabe por quê.', casal('neve', 'do Inverno')),
    pedMaos: F('Carlos e Virna, as Mãos na Parede', 7, 2500, 2600, 'amor', '🖐️', 'maos-parede', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'escudar', alvo: 'parenteMeu', texto: 'Ao entrar: ficou para sempre. Ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.' }, 'A dele é a maior. A dela é a que está por cima.', casal('pedra', 'da Pré-História')),
    oliAbraco: F('Carlos e Virna, a Estátua do Abraço', 7, 2500, 2600, 'amor', '🏛️', 'estatua-abraco', ['Carlos', 'Virna'], { quando: 'entrar', fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: todo mundo parou para olhar. Os Personagens dos adversários perdem 500 de ATQ até o fim do turno.' }, 'Era para ser uma pose de herói. Ele cochichou alguma coisa e ela riu.', casal('olimpo', 'do Olimpo')),
  });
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
  window.DUPLAS_MESA = { familia: [['carlosPesquisador', 2], ['pedroGamer', 2], ['virnaEmCasa', 2], ['milenaLhamas', 2], ['carlosCavanhaque', 1], ['pedroVolei', 1], ['virnaSorriso', 1], ['milenaIphone', 1], ['carlosRede', 1], ['pedroSono', 1]],
    // v183: a mesma garantia para os mundos que venciam menos
    ...Object.fromEntries([['heroi', 'her', ['Carlos', 'Pedro', 'Virna', 'Milena']], ['musica', 'mus', ['CarlosTeclado', 'PedroBateria', 'VirnaVoz', 'MilenaGuitarra']], ['espaco', 'esp', ['CarlosCientista', 'PedroMaquinas', 'VirnaCapita', 'MilenaPiloto']]].map(([m, p, L]) => [m, L.map(x => [p + x, 2])])) };
  window.comDuplas = (lista, mundo) => {
    const D = window.DUPLAS_MESA[mundo] || [];
    const L = [...lista], doPar = new Set(D.map(x => x[0]));
    for (const [id, n] of D) for (let falta = n - L.filter(x => x === id).length; falta > 0; falta--) {
      const k = L.findIndex(x => CARTAS[x].tipo === 'parente' && CARTAS[x].nivel <= 4 && !doPar.has(x)); if (k < 0) break;
      L[k] = id;
    }
    // v171: e o que cada carta pede (quem ela busca, chama ou fortalece) precisa estar no baralho
    const B = window.Baralhos, pool = window.DECKS[mundo] ? [...window.DECKS[mundo].map(x => x[0]), ...window.cartasDaHistoria(mundo)] : Object.keys(CARTAS).filter(id => !CARTAS[id].mundo);
    const N = B ? B.arrumar([...L.filter(x => doPar.has(x)), ...L.filter(x => !doPar.has(x))], pool, { fixas: L.filter(x => doPar.has(x)).length, mesa: true }) : L;
    N.attr = lista.attr; N.mundo = lista.mundo;
    return N;
  };
  /* v172 · Mistura: cartas de todos os mundos no mesmo baralho, com o cuidado de ele funcionar.
     1. cada um dos quatro entra com 2 cartas de 4 estrelas e 1 de 3 (de mundos diferentes), para sempre haver dupla e par de estrelas;
     2. o resto é sorteado passando por todos os mundos, uma carta de cada por vez;
     3. Baralhos.arrumar troca o que pede algo que não veio; 4. o baralho extra leva Sincros de vários mundos, uma de cada receita. */
  // monta algumas vezes e fica com a que tem menos pedido sem resposta (quase sempre a primeira já serve)
  window.baralhoMistura = tamanho => {
    let m = null, nota = 1e9; for (let k = 0; k < 6 && nota > 0; k++) { const L = misturar(tamanho), F = window.Baralhos ? window.Baralhos.falhas(L, { mesa: true }) : [], v = F.reduce((n, f) => n + (f.tem ? 1 : 4), 0); if (v < nota) { nota = v; m = L; } }
    return m;
  };
  const misturar = tamanho => {
    const n = tamanho || 40, r = Math.random, B = window.Baralhos, C = window.CARTAS;
    const mix = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
    const pronto = m => !window.mundoPronto || window.mundoPronto(m), mundo = id => C[id].mundo === 'mesa' ? 'familia' : C[id].mundo || 'familia';
    const daHist = new Set(window.cartasDaHistoria()), todas = Object.keys(C).filter(id => (!C[id].historia || daHist.has(id)) && !C[id].ficha && pronto(mundo(id)));
    const sai = [], tem = id => sai.includes(id);
    for (const p of ['Carlos', 'Virna', 'Pedro', 'Milena']) for (const [nivel, q] of [[4, 2], [3, 1]]) {
      const usados = new Set();
      for (let k = 0; k < q; k++) { const L = mix(todas.filter(id => C[id].tipo === 'parente' && C[id].nivel === nivel && C[id].nome.startsWith(p) && !tem(id))), id = L.find(x => !usados.has(mundo(x))) || L[0]; if (id) { usados.add(mundo(id)); sai.push(id); } }
    }
    const fixas = sai.length, roda = (serve, q) => {
      const P = {}; for (const id of mix(todas.filter(id => serve(C[id]) && !tem(id)))) (P[mundo(id)] = P[mundo(id)] || []).push(id);
      for (let ms = mix(Object.keys(P)), k = 0; q > 0 && ms.length; k++) { const m = ms[k % ms.length], id = P[m].pop(); if (id) { sai.push(id); q--; } else ms = ms.filter(x => x !== m); }
    };
    roda(c => c.tipo === 'parente' && c.nivel <= 4, Math.max(0, Math.round(n * .43) - fixas));
    roda(c => c.tipo === 'parente' && c.nivel >= 5, Math.round(n * .12));
    roda(c => c.tipo === 'indireta', Math.round(n * .15));
    roda(c => c.tipo === 'truque' && c.sub === 'lugar', Math.round(n * .05));
    roda(c => c.tipo === 'truque' && c.sub !== 'lugar', n - sai.length);
    const L = B ? B.arrumar(sai, todas, { fixas, mesa: true }) : sai, cont = {};
    for (const id of L) if (C[id].tipo === 'parente') cont[C[id].attr] = (cont[C[id].attr] || 0) + 1;
    L.attr = Object.keys(cont).sort((a, b) => cont[b] - cont[a])[0] || 'familia'; L.mundo = 'mistura';
    // baralho extra: de cada receita (quem pede + estrelas), 2 das de 4 estrelas e 1 das outras
    const G = {}; for (const [id, s] of Object.entries(window.SINCROS)) if (!s.lado && pronto(s.mundo || 'fantasia')) (G[(s.pede || []).join('+') + s.nivel] = G[(s.pede || []).join('+') + s.nivel] || []).push(id);
    L.extra = Object.values(G).flatMap(g => mix(g).slice(0, window.SINCROS[g[0]].nivel === 4 ? 2 : 1));
    return L;
  };
})();
