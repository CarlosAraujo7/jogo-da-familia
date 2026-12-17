/* Cartas da família (primeira leva), tiradas das histórias da Coletânea.
   Regras de nome: só Carlos, Virna, Pedro e Milena aparecem com o nome real; o resto usa o apelido de easter egg.
   foto: nome do arquivo da arte (sem extensão), ou uma lista: vale a primeira que estiver no aparelho.
   As artes carta-* são feitas para a carta (veja acervo/PROMPTS-ARTE.txt); as de número são as das fotos. As artes NÃO ficam no repositório: cada um carrega as suas
   no aparelho, pela tela inicial. Sem a arte, a carta mostra o emoji de "arte".
   precisaFoto: a carta ainda espera uma foto que combine com a história (lista em docs/FOTOS-PARA-CARTAS.md).
   Efeitos (fx) que o motor entende: comprar, curar, buff, dano, coroa, cem, tigrinho, resgatar, lugar,
   anularAtaque, destruirAtacante, destruirInvocado, anularAtivacao, destruir. n = quanto. */
window.CARTAS = {
  // ---------- Parentes (monstros) ----------
  carlosPesquisador: { nome: 'Carlos, o Pesquisador', tipo: 'parente', nivel: 4, atk: 1700, def: 1300, temp: '🔥', papel: 'O Dono da Casa', arte: '📑', foto: '56', sabor: 'Mais de 25 artigos publicados. Nenhum horário fixo para almoçar.' },
  carlosCoelho:      { nome: 'Carlos, o Coelho Fashion', tipo: 'parente', nivel: 3, atk: 1300, def: 900, temp: '😎', papel: 'O Dono da Casa', arte: '🐰', foto: '118', sabor: 'Óculos vermelho, orelhinha de coelho e cara de chefe da máfia.' },
  carlosRede:        { nome: 'Carlos na Rede', tipo: 'parente', nivel: 2, atk: 400, def: 1900, temp: '😴', papel: 'O Dono da Casa', arte: '🧸', foto: '108', sabor: 'Abraçado no ursinho. Nada no mundo acorda esse homem.' },
  carlosPaz:         { nome: 'Carlos, o Pacificador', tipo: 'parente', nivel: 3, atk: 1100, def: 1400, temp: '😇', papel: 'O Dono da Casa', arte: '✌️', foto: '110', sabor: 'Paz e amor. E um notebook gamer do lado.' },
  carlosRebelde:     { nome: 'Carlos do Ensino Médio', tipo: 'parente', nivel: 2, atk: 900, def: 600, temp: '😏', papel: 'O Dono da Casa', arte: '📵', foto: '119', sabor: '"Proibido uso de celulares em sala de aula." Ele leu. No celular.' },
  virnaCupido:       { nome: 'Virna, a Cupido', tipo: 'parente', nivel: 4, atk: 1500, def: 1500, temp: '💘', papel: 'Grande Amor', arte: '💘', foto: '51', sabor: 'Bate o pé: quem juntou o Pedro e a Milena foi ela.' },
  virnaCega:         { nome: 'Virna, a Ratinha Cega', tipo: 'parente', nivel: 2, atk: 700, def: 1200, temp: '🕶️', papel: 'Grande Amor', arte: '🕶️', foto: '121', sabor: 'Óculos escuros dentro de casa. A claridade não perdoa.' },
  virnaAmora:        { nome: 'Virna e a Amora', tipo: 'parente', nivel: 3, atk: 1200, def: 1200, temp: '😇', papel: 'Grande Amor', arte: '🐈', foto: '106', sabor: 'Chegou a gatinha nova. Agora são duas mandando na casa.' },
  pedroEpifany:      { nome: 'Antonio Epifany', tipo: 'parente', nivel: 4, atk: 1600, def: 1200, temp: '🧾', papel: 'O Hóspede', arte: '🧾', foto: ['carta-pedro-epifany', '49'], precisaFoto: true, sabor: 'Deu o nome "Antonio Epifanio" na comanda. Voltou "Epifany". Ficou.' },
  pedroDeterminado:  { nome: 'Pedro, o Determinado', tipo: 'parente', nivel: 4, atk: 1800, def: 1000, temp: '🔥', papel: 'O Hóspede', arte: '💪', foto: '117', sabor: 'Tríceps na polia. Não reclama. Não fala. Só treina.' },
  pedroVolei:        { nome: 'Pedro no Vôlei', tipo: 'parente', nivel: 3, atk: 1300, def: 800, temp: '🏐', papel: 'O Hóspede', arte: '🏐', foto: '104', sabor: 'Evita conflito em casa. Na quadra, corta sem dó.' },
  milena:            { nome: 'Milena, a Compreensiva', tipo: 'parente', nivel: 4, atk: 1600, def: 1400, temp: '🙂', papel: 'Prima', arte: '👗', foto: '66', sabor: 'Super compreensiva. Até falarem dela.' },
  tioZene:           { nome: 'Tio Zenê, o Mão de Vaca', tipo: 'parente', nivel: 7, atk: 2600, def: 2400, temp: '😉', papel: 'Tio', arte: '💰', foto: '105-tio-zene', sabor: 'Condomínio próprio, casas de aluguel e dor no peito para gastar R$ 10. Acena com uma piscadinha.' },
  tiaRosely:         { nome: 'Tia Rosely', tipo: 'parente', nivel: 4, atk: 1100, def: 1900, temp: '😇', papel: 'Tia', arte: '🥟', foto: '105-tia-rosely', sabor: 'Um amor de pessoa. O que puder fazer para ajudar, ela faz.' },
  tiaBibia:          { nome: 'Tia Bibia', tipo: 'parente', nivel: 3, atk: 1000, def: 1300, temp: '❓', papel: 'Tia', arte: '❓', foto: '112-tia-bibia', sabor: '"A família veio visitar? Tá gostando da moradia? E a faculdade?" Toda vez.' },
  tiaRejane:         { nome: 'Tia Rejane', tipo: 'parente', nivel: 3, atk: 1100, def: 1500, temp: '🙂', papel: 'Tia', arte: '🎂', foto: '113-tia-rejane', sabor: 'A mãe da Milena. Orgulhosa e sorridente em toda foto.' },
  lucymar:           { nome: 'Dona Lucymar, a Vigia', tipo: 'parente', nivel: 5, atk: 1600, def: 2200, temp: '👀', papel: 'Sogra', arte: '🌙', foto: '062-lucymar', sabor: 'De madrugada, chega bem pertinho só para ver se a filha está respirando.' },
  paulo:             { nome: 'Paulo Solares, Duas Caras', tipo: 'parente', nivel: 5, atk: 2000, def: 1000, temp: '🎭', papel: 'Orientador', arte: '🎭', foto: '039-paulo', sabor: 'Responde na hora quando você publica. Some na hora da carta de recomendação.' },
  goodEnd:           { nome: 'Good End, o Orientador Pai', tipo: 'parente', nivel: 6, atk: 2100, def: 2100, temp: '😇', papel: 'Orientador', arte: '🎓', foto: 'carta-good-end', precisaFoto: true, sabor: 'Bancou praticamente a viagem inteira para o congresso. Outra vivência.' },
  heitor:            { nome: 'Heitor, o Irmão Mais Velho', tipo: 'parente', nivel: 4, atk: 1500, def: 1300, temp: '🙂', papel: 'Irmão', arte: '🧔', foto: '077-heitor', sabor: 'Irmão mais velho do Carlos. De preto, de óculos e de muque.' },
  gataMae:           { nome: 'Gata Mãe', tipo: 'parente', nivel: 2, atk: 800, def: 900, temp: '😼', papel: 'Pet', arte: '🐈‍⬛', foto: '63', sabor: 'O nome dela é, literalmente, Gata Mãe.' },
  amora:             { nome: 'Amora, a Chefinha', tipo: 'parente', nivel: 1, atk: 300, def: 700, temp: '😒', papel: 'Pet', arte: '🫐', foto: '106-amora', sabor: 'Acabou de chegar e já olha todo mundo de cima.' },

  // ---------- Truques (magias) ----------
  grandeAmor:  { nome: 'Grande Amor, Vem Aqui!', tipo: 'truque', sub: 'normal', arte: '💞', foto: ['carta-grande-amor', '48'], fx: 'curar', n: 1000, efeito: 'Recupere 1000 de Paciência.', sabor: 'Ninguém nesta casa chama o outro pelo nome.' },
  grupoChaves: { nome: 'Grupo Chaves', tipo: 'truque', sub: 'normal', arte: '🔑', foto: ['carta-grupo-chaves', '54'], fx: 'comprar', n: 2, efeito: 'Compre 2 cartas.', sabor: 'Criado para uma dúvida sobre a chave de casa. Virou o grupo oficial dos quatro.' },
  aniversario: { nome: 'Aniversário do Carlos', tipo: 'truque', sub: 'normal', arte: '🎂', foto: '107', fx: 'curar', n: 700, efeito: 'Recupere 700 de Paciência.', sabor: 'Um bolo, duas garrafas e muita pose. Festa épica.' },
  cemReais:    { nome: 'Qualquer R$ 100 Já Ajuda', tipo: 'truque', sub: 'normal', arte: '💵', foto: ['carta-cem-reais', '097-tia-rosely'], fx: 'cem', n: 100, efeito: 'Cada adversário perde 100 de Paciência, e você recupera 100 por cada um.', sabor: '"É bom assim mesmo, que qualquer R$ 100 já ajuda." Com a faculdade de R$ 10.000.' },
  tigrinho:    { nome: 'Devolução do Tigrinho', tipo: 'truque', sub: 'rapida', arte: '🐯', foto: ['carta-tigrinho', '35'], fx: 'tigrinho', n: 500, alvo: 'jogadorAdv', efeito: '1 adversário perde 500 de Paciência e você recupera 500.', sabor: 'O grupo das dívidas virou o grupo das finanças do mês.' },
  marmita:     { nome: 'Marmita pro Mendigo', tipo: 'truque', sub: 'normal', arte: '🍱', foto: 'carta-marmita', precisaFoto: true, fx: 'resgatar', efeito: 'Traga de volta para a mão o Parente mais forte do seu Cemitério.', sabor: '"Se vier algum mendigo querendo comida, isso aqui já ajuda." Era o resto do prato de um cliente.' },
  osHomi:      { nome: 'Os Homi', tipo: 'truque', sub: 'rapida', arte: '🐰', foto: '114', fx: 'buff', n: 700, alvo: 'parenteMeu', gatilho: 'ataque', efeito: '1 Parente seu ganha 700 de ATQ até o fim do turno. Virada no campo, dá para usar quando te atacarem.', sabor: 'Um de orelhinha de coelho, o outro fazendo pose. Dupla imbatível.' },
  marieLuci:   { nome: '"Meu Nome É Marie Lucí"', tipo: 'truque', sub: 'rapida', arte: '☎️', foto: ['carta-marie-luci', '62'], fx: 'dano', n: 500, alvo: 'jogadorAdv', efeito: '1 adversário perde 500 de Paciência.', sabor: 'Ligaram da revendedora. Ela caprichou na apresentação.' },
  batman:      { nome: 'O Batman nos Vingadores', tipo: 'truque', sub: 'normal', arte: '🦇', foto: 'carta-batman', precisaFoto: true, fx: 'coroa', n: 700, efeito: 'O jogador com a Coroa (mais Paciência) perde 700. Se a Coroa for sua, não acontece nada.', sabor: '"Esse daí não vai participar de Vingadores: Doutor Destino não." Disse a Planeta, super séria.' },

  // ---------- Lugares ----------
  carneCara:     { nome: 'Valoriza o Teu Gordinho', tipo: 'truque', sub: 'lugar', arte: '👕', foto: '65', fx: 'lugar', bonus: { def: 500 }, efeito: 'Lugar. Todos os Parentes em campo ganham 500 de DEF.', sabor: 'Porque a carne tá cara.' },
  churrascoMato: { nome: 'Churrasco no Mato', tipo: 'truque', sub: 'lugar', arte: '🔥', foto: '14', fx: 'lugar', bonus: { atk: 300 }, efeito: 'Lugar. Todos os Parentes em campo ganham 300 de ATQ.', sabor: 'Na casa antiga do Pedro, no meio do mato.' },
  academia:      { nome: 'Estamos de Volta', tipo: 'truque', sub: 'lugar', arte: '🏋️', foto: '116', fx: 'lugar', bonus: { atk: 400, def: -200 }, efeito: 'Lugar. Todos os Parentes em campo ganham 400 de ATQ e perdem 200 de DEF.', sabor: 'A academia roxa recebe os dois de volta. De novo.' },
  quinzeAnos:    { nome: 'Festa de 15 Anos', tipo: 'truque', sub: 'lugar', arte: '🎈', foto: '120', fx: 'lugar', bonus: { atk: 200, def: 200 }, efeito: 'Lugar. Todos os Parentes em campo ganham 200 de ATQ e 200 de DEF.', sabor: 'Balão roxo até o teto e os irmãos fazendo muque.' },

  // ---------- Indiretas (armadilhas) ----------
  lixo:         { nome: 'Proibido Jogar Lixo', tipo: 'indireta', sub: 'resposta', arte: '🚯', foto: '115', gatilho: 'ativacao', fx: 'anularAtivacao', efeito: 'Quando um adversário ativar um Truque ou Indireta: anule a ativação e mande a carta para o Cemitério.', sabor: 'Ele mesmo segurou a placa. Fiscal da rua.' },
  quartinho:    { nome: 'O Quartinho Secreto', tipo: 'indireta', sub: 'normal', arte: '📼', foto: 'carta-quartinho', precisaFoto: true, gatilho: 'ataque', fx: 'anularAtaque', efeito: 'Quando um adversário atacar você: anule o ataque.', sabor: 'Na locadora pirata, quando vinha a polícia, sumia tudo: atrás da parede, debaixo do colchão.' },
  tapuru:       { nome: 'O Tapuru', tipo: 'indireta', sub: 'normal', arte: '🐛', foto: 'carta-tapuru', precisaFoto: true, gatilho: 'invocacao', fx: 'destruirInvocado', efeito: 'Quando um adversário Invocar um Parente com 1500 ou mais de ATQ: mande esse Parente para o Cemitério.', sabor: 'A primeira vez que a Virna viu um. O nojo foi lendário.' },
  milimovel:    { nome: 'Milimóvel Estressado', tipo: 'indireta', sub: 'normal', arte: '🚗', foto: 'carta-milimovel', precisaFoto: true, gatilho: 'ataque', fx: 'destruirAtacante', efeito: 'Quando um adversário atacar você: mande o Parente que atacou para o Cemitério.', sabor: 'Estressada, a Milena dirige rápido e xingando. Sai da frente.' },
  cacaPalavras: { nome: 'Dava Para Vender', tipo: 'indireta', sub: 'normal', arte: '🔠', foto: 'carta-caca-palavras', precisaFoto: true, gatilho: 'livre', fx: 'dano', n: 600, alvo: 'jogadorAdv', efeito: 'A qualquer momento: 1 adversário perde 600 de Paciência.', sabor: 'Ganhou um caça-palavras feito à mão. Nem agradeceu: "Bem que dava para vender."' },
};

/* Baralho sorteado: uns 55% de Parentes (mais dos fracos), 25% de Truques, 15% de Indiretas e uns Lugares.
   Cada carta entra no máximo 2 vezes. */
window.montarBaralho = function (tamanho) {
  tamanho = tamanho || 30;
  const ids = Object.keys(CARTAS);
  const de = f => ids.filter(id => f(CARTAS[id]));
  const grupos = [
    [de(c => c.tipo === 'parente' && c.nivel <= 4), .45],
    [de(c => c.tipo === 'parente' && c.nivel >= 5), .1],
    [de(c => c.tipo === 'truque' && c.sub !== 'lugar'), .25],
    [de(c => c.tipo === 'indireta'), .15],
    [de(c => c.sub === 'lugar'), .05],
  ];
  const cont = {}, out = [];
  const pega = (L, n) => {
    for (let k = 0, tent = 0; k < n && tent < 500; tent++) {
      const id = L[Math.floor(Math.random() * L.length)];
      if ((cont[id] || 0) >= 2) continue;
      cont[id] = (cont[id] || 0) + 1; out.push(id); k++;
    }
  };
  for (const [L, p] of grupos) pega(L, Math.max(1, Math.round(tamanho * p)));
  pega(grupos[0][0], tamanho - out.length);
  return out.slice(0, tamanho);
};
