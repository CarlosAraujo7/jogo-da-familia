/* Cartas da família (primeira leva), tiradas das histórias da Coletânea.
   Regras de nome: só Carlos, Virna, Pedro e Milena aparecem com o nome real; o resto usa o apelido de easter egg.
   foto: nome do arquivo da arte (sem extensão), ou uma lista: vale a primeira que estiver no aparelho.
   As artes carta-* são feitas para a carta (veja acervo/PROMPTS-ARTE.txt); as de número são as das fotos. As artes NÃO ficam no repositório: cada um carrega as suas
   no aparelho, pela tela inicial. Sem a arte, a carta mostra o emoji de "arte".
   precisaFoto: a carta ainda espera uma foto que combine com a história (lista em docs/FOTOS-PARA-CARTAS.md).
   Efeitos (fx) que o motor entende: comprar, curar, buff, dano, coroa, cem, tigrinho, resgatar, lugar,
   attr: atributo do Personagem (veja ATRIBUTOS lá embaixo). Lugar: bonus.attr diz quem ele fortalece.
   anularAtaque, destruirAtacante, destruirInvocado, anularAtivacao, destruir,
   enfraquecer, enfraquecerAtacante, acelerar, controlar (alvo parenteAdv4 = nível 4 ou menos). n = quanto. */
window.CARTAS = {
  // ---------- Personagens (monstros) ----------
  carlosPesquisador: { nome: 'Carlos, o Pesquisador', tipo: 'parente', nivel: 4, atk: 1700, def: 1300, attr: 'estudo', papel: 'O Dono da Casa', arte: '📑', foto: '56', sabor: 'Mais de 25 artigos publicados. Nenhum horário fixo para almoçar.' },
  carlosCoelho:      { nome: 'Carlos, o Coelho Fashion', tipo: 'parente', nivel: 3, atk: 1300, def: 900, attr: 'resenha', papel: 'O Dono da Casa', arte: '🐰', foto: '118', sabor: 'Óculos vermelho, orelhinha de coelho e cara de chefe da máfia.' },
  carlosRede:        { nome: 'Carlos na Rede', tipo: 'parente', nivel: 2, atk: 400, def: 1900, attr: 'amor', papel: 'O Dono da Casa', arte: '🧸', foto: '108', sabor: 'Abraçado no ursinho. Nada no mundo acorda esse homem.' },
  carlosPaz:         { nome: 'Carlos, o Pacificador', tipo: 'parente', nivel: 3, atk: 1100, def: 1400, attr: 'resenha', papel: 'O Dono da Casa', arte: '✌️', foto: '110', sabor: 'Paz e amor. E um notebook gamer do lado.' },
  carlosRebelde:     { nome: 'Carlos do Ensino Médio', tipo: 'parente', nivel: 2, atk: 900, def: 600, attr: 'estudo', papel: 'O Dono da Casa', arte: '📵', foto: '119', sabor: '"Proibido uso de celulares em sala de aula." Ele leu. No celular.' },
  virnaCupido:       { nome: 'Virna, a Cupido', tipo: 'parente', nivel: 4, atk: 1500, def: 1500, attr: 'amor', papel: 'Grande Amor', arte: '💘', foto: '51', sabor: 'Bate o pé: quem juntou o Pedro e a Milena foi ela.' },
  virnaCega:         { nome: 'Virna, a Ratinha Cega', tipo: 'parente', nivel: 2, atk: 700, def: 1200, attr: 'amor', papel: 'Grande Amor', arte: '🕶️', foto: '121', sabor: 'Óculos escuros dentro de casa. A claridade não perdoa.' },
  virnaAmora:        { nome: 'Virna e a Amora', tipo: 'parente', nivel: 3, atk: 1200, def: 1200, attr: 'bicho', papel: 'Grande Amor', arte: '🐈', foto: '106', sabor: 'Chegou a gatinha nova. Agora são duas mandando na casa.' },
  pedroEpifany:      { nome: 'Antonio Epifany', tipo: 'parente', nivel: 4, atk: 1600, def: 1200, attr: 'amor', papel: 'O Hóspede', arte: '🧾', foto: 'carta-pedro-epifany', precisaFoto: true, sabor: 'Deu o nome "Antonio Epifanio" na comanda. Voltou "Epifany". Ficou.' },
  pedroDeterminado:  { nome: 'Pedro, o Determinado', tipo: 'parente', nivel: 4, atk: 1800, def: 1000, attr: 'resenha', papel: 'O Hóspede', arte: '💪', foto: '117', sabor: 'Tríceps na polia. Não reclama. Não fala. Só treina.' },
  pedroVolei:        { nome: 'Pedro no Vôlei', tipo: 'parente', nivel: 3, atk: 1300, def: 800, attr: 'resenha', papel: 'O Hóspede', arte: '🏐', foto: '104', sabor: 'Evita conflito em casa. Na quadra, corta sem dó.' },
  milena:            { nome: 'Milena, a Compreensiva', tipo: 'parente', nivel: 4, atk: 1600, def: 1400, attr: 'amor', papel: 'Prima', arte: '👗', foto: '66', sabor: 'Super compreensiva. Até falarem dela.' },
  tioZene:           { nome: 'Tio Zenê, o Mão de Vaca', tipo: 'parente', nivel: 7, atk: 2600, def: 2400, attr: 'familia', papel: 'Tio', arte: '💰', foto: '105-tio-zene', sabor: 'Condomínio próprio, casas de aluguel e dor no peito para gastar R$ 10. Acena com uma piscadinha.' },
  tiaRosely:         { nome: 'Tia Rosely', tipo: 'parente', nivel: 4, atk: 1100, def: 1900, attr: 'familia', papel: 'Tia', arte: '🥟', foto: '105-tia-rosely', sabor: 'Um amor de pessoa. O que puder fazer para ajudar, ela faz.' },
  tiaBibia:          { nome: 'Tia Bibia', tipo: 'parente', nivel: 3, atk: 1000, def: 1300, attr: 'familia', papel: 'Tia', arte: '❓', foto: '112-tia-bibia', sabor: '"A família veio visitar? Tá gostando da moradia? E a faculdade?" Toda vez.' },
  tiaRejane:         { nome: 'Tia Rejane', tipo: 'parente', nivel: 3, atk: 1100, def: 1500, attr: 'familia', papel: 'Tia', arte: '🎂', foto: '113-tia-rejane', sabor: 'A mãe da Milena. Orgulhosa e sorridente em toda foto.' },
  lucymar:           { nome: 'Dona Lucymar, a Vigia', tipo: 'parente', nivel: 5, atk: 1600, def: 2200, attr: 'familia', papel: 'Sogra', arte: '🌙', foto: '062-lucymar', sabor: 'De madrugada, chega bem pertinho só para ver se a filha está respirando.' },
  paulo:             { nome: 'Paulo Solares, Duas Caras', tipo: 'parente', nivel: 5, atk: 2000, def: 1000, attr: 'estudo', papel: 'Orientador', arte: '🎭', foto: '039-paulo', sabor: 'Responde na hora quando você publica. Some na hora da carta de recomendação.' },
  goodEnd:           { nome: 'Good End, o Orientador Pai', tipo: 'parente', nivel: 6, atk: 2100, def: 2100, attr: 'estudo', papel: 'Orientador', arte: '🎓', foto: 'carta-good-end', precisaFoto: true, sabor: 'Bancou praticamente a viagem inteira para o congresso. Outra vivência.' },
  heitor:            { nome: 'Heitor, o Irmão Mais Velho', tipo: 'parente', nivel: 4, atk: 1500, def: 1300, attr: 'familia', papel: 'Irmão', arte: '🧔', foto: '077-heitor', sabor: 'Irmão mais velho do Carlos. De preto, de óculos e de muque.' },
  gataMae:           { nome: 'Gata Mãe', tipo: 'parente', nivel: 2, atk: 800, def: 900, attr: 'bicho', papel: 'Pet', arte: '🐈‍⬛', foto: '63', sabor: 'O nome dela é, literalmente, Gata Mãe.' },
  amora:             { nome: 'Amora, a Chefinha', tipo: 'parente', nivel: 1, atk: 300, def: 700, attr: 'bicho', papel: 'Pet', arte: '🫐', foto: '106-amora', sabor: 'Acabou de chegar e já olha todo mundo de cima.' },

  // ---------- Truques (magias) ----------
  grandeAmor:  { nome: 'Grande Amor, Vem Aqui!', tipo: 'truque', sub: 'normal', arte: '💞', foto: ['carta-grande-amor', '48'], fx: 'curar', n: 1000, efeito: 'Recupere 1000 de Paciência.', sabor: 'Ninguém nesta casa chama o outro pelo nome.' },
  grupoChaves: { nome: 'Grupo Chaves', tipo: 'truque', sub: 'normal', arte: '🔑', foto: ['carta-grupo-chaves', '54'], fx: 'comprar', n: 2, efeito: 'Compre 2 cartas.', sabor: 'Criado para uma dúvida sobre a chave de casa. Virou o grupo oficial dos quatro.' },
  aniversario: { nome: 'Aniversário do Carlos', tipo: 'truque', sub: 'normal', arte: '🎂', foto: '107', fx: 'curar', n: 700, efeito: 'Recupere 700 de Paciência.', sabor: 'Um bolo, duas garrafas e muita pose. Festa épica.' },
  cemReais:    { nome: 'Qualquer R$ 100 Já Ajuda', tipo: 'truque', sub: 'normal', arte: '💵', foto: ['carta-cem-reais', '097-tia-rosely'], fx: 'cem', n: 100, efeito: 'Cada adversário perde 100 de Paciência, e você recupera 100 por cada um.', sabor: '"É bom assim mesmo, que qualquer R$ 100 já ajuda." Com a faculdade de R$ 10.000.' },
  tigrinho:    { nome: 'Devolução do Tigrinho', tipo: 'truque', sub: 'rapida', arte: '🐯', foto: ['carta-tigrinho', '35'], fx: 'tigrinho', n: 500, alvo: 'jogadorAdv', efeito: '1 adversário perde 500 de Paciência e você recupera 500.', sabor: 'O grupo das dívidas virou o grupo das finanças do mês.' },
  marmita:     { nome: 'Marmita pro Mendigo', tipo: 'truque', sub: 'normal', arte: '🍱', foto: 'carta-marmita', precisaFoto: true, fx: 'resgatar', efeito: 'Traga de volta para a mão o Personagem mais forte do seu Cemitério.', sabor: '"Se vier algum mendigo querendo comida, isso aqui já ajuda." Era o resto do prato de um cliente.' },
  osHomi:      { nome: 'Os Homi', tipo: 'truque', sub: 'rapida', arte: '🐰', foto: '114', fx: 'buff', n: 700, alvo: 'parenteMeu', gatilho: 'ataque', efeito: '1 Personagem seu ganha 700 de ATQ até o fim do turno. Virada no campo, dá para usar quando te atacarem.', sabor: 'Um de orelhinha de coelho, o outro fazendo pose. Dupla imbatível.' },
  marieLuci:   { nome: '"Meu Nome É Marie Lucí"', tipo: 'truque', sub: 'rapida', arte: '☎️', foto: ['carta-marie-luci', '62'], fx: 'dano', n: 500, alvo: 'jogadorAdv', efeito: '1 adversário perde 500 de Paciência.', sabor: 'Ligaram da revendedora. Ela caprichou na apresentação.' },
  batman:      { nome: 'O Batman nos Vingadores', tipo: 'truque', sub: 'normal', arte: '🦇', foto: 'carta-batman', precisaFoto: true, fx: 'coroa', n: 700, efeito: 'O jogador com a Coroa (mais Paciência) perde 700. Se a Coroa for sua, não acontece nada.', sabor: '"Esse daí não vai participar de Vingadores: Doutor Destino não." Disse a Planeta, super séria.' },

  // ---------- Lugares ----------
  carneCara:     { nome: 'Valoriza o Teu Gordinho', tipo: 'truque', sub: 'lugar', arte: '👕', foto: '65', fx: 'lugar', bonus: { attr: 'amor', def: 500 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 500 de DEF.', sabor: 'Porque a carne tá cara.' },
  churrascoMato: { nome: 'Churrasco no Mato', tipo: 'truque', sub: 'lugar', arte: '🔥', foto: '14', fx: 'lugar', bonus: { attr: 'resenha', atk: 300 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 300 de ATQ.', sabor: 'Na casa antiga do Pedro, no meio do mato.' },
  academia:      { nome: 'Estamos de Volta', tipo: 'truque', sub: 'lugar', arte: '🏋️', foto: '116', fx: 'lugar', bonus: { attr: 'resenha', atk: 400, def: -200 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 400 de ATQ e perdem 200 de DEF.', sabor: 'A academia roxa recebe os dois de volta. De novo.' },
  quinzeAnos:    { nome: 'Festa de 15 Anos', tipo: 'truque', sub: 'lugar', arte: '🎈', foto: '120', fx: 'lugar', bonus: { attr: 'familia', atk: 200, def: 200 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo ganham 200 de ATQ e ganham 200 de DEF.', sabor: 'Balão roxo até o teto e os irmãos fazendo muque.' },

  // ---------- Indiretas (armadilhas) ----------
  lixo:         { nome: 'Proibido Jogar Lixo', tipo: 'indireta', sub: 'resposta', arte: '🚯', foto: '115', gatilho: 'ativacao', fx: 'anularAtivacao', efeito: 'Quando um adversário ativar um Truque ou Indireta: anule a ativação e mande a carta para o Cemitério.', sabor: 'Ele mesmo segurou a placa. Fiscal da rua.' },
  quartinho:    { nome: 'O Quartinho Secreto', tipo: 'indireta', sub: 'normal', arte: '📼', foto: 'carta-quartinho', precisaFoto: true, gatilho: 'ataque', fx: 'anularAtaque', efeito: 'Quando um adversário atacar você: anule o ataque.', sabor: 'Na locadora pirata, quando vinha a polícia, sumia tudo: atrás da parede, debaixo do colchão.' },
  tapuru:       { nome: 'O Tapuru', tipo: 'indireta', sub: 'normal', arte: '🐛', foto: 'carta-tapuru', precisaFoto: true, gatilho: 'invocacao', fx: 'destruirInvocado', efeito: 'Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ: mande esse Personagem para o Cemitério.', sabor: 'A primeira vez que a Virna viu um. O nojo foi lendário.' },
  milimovel:    { nome: 'Milimóvel Estressado', tipo: 'indireta', sub: 'normal', arte: '🚗', foto: 'carta-milimovel', precisaFoto: true, gatilho: 'ataque', fx: 'destruirAtacante', efeito: 'Quando um adversário atacar você: mande o Personagem que atacou para o Cemitério.', sabor: 'Estressada, a Milena dirige rápido e xingando. Sai da frente.' },
  cacaPalavras: { nome: 'Dava Para Vender', tipo: 'indireta', sub: 'normal', arte: '🔠', foto: 'carta-caca-palavras', precisaFoto: true, gatilho: 'livre', fx: 'dano', n: 600, alvo: 'jogadorAdv', efeito: 'A qualquer momento: 1 adversário perde 600 de Paciência.', sabor: 'Ganhou um caça-palavras feito à mão. Nem agradeceu: "Bem que dava para vender."' },

  // ---------- Personagens (uma carta por arte, leva 2) ----------
  caboAltoSanto: { nome: 'Os Caba de Alto Santo', tipo: 'parente', nivel: 4, atk: 1500, def: 1500, attr: 'bicho', papel: 'Dupla', arte: '🐶', foto: '2', sabor: 'Carlos, Pedro e um cachorrinho branco que adotou os dois.' },
  carlosEsquerda: { nome: 'Carlos, da Esquerda Racial', tipo: 'parente', nivel: 3, atk: 1400, def: 800, attr: 'resenha', papel: 'O Dono da Casa', arte: '🧢', foto: '3', sabor: 'Boné: "Lula ladrão, roubou meu coração".' },
  carlosEmo: { nome: 'Carlos, Era Emo', tipo: 'parente', nivel: 2, atk: 900, def: 700, attr: 'estudo', papel: 'O Dono da Casa', arte: '🖤', foto: '4', sabor: 'Cabelo na cara e tristeza no coração. Era só uma fase.' },
  duplaEM: { nome: 'Dupla do Ensino Médio', tipo: 'parente', nivel: 3, atk: 1200, def: 1000, attr: 'estudo', papel: 'Dupla', arte: '🕶️', foto: '6', sabor: 'Farda da escola e óculos escuros. Os mais estilosos do recreio.' },
  genioFranja: { nome: 'O Gênio da Franja', tipo: 'parente', nivel: 2, atk: 1000, def: 500, attr: 'estudo', papel: 'O Dono da Casa', arte: '🤓', foto: '7', sabor: 'Franja puxada no rosto e os óculos em cima do cabelo.' },
  bebeGigante: { nome: 'O Bebê Gigante', tipo: 'parente', nivel: 1, atk: 600, def: 1400, attr: 'familia', papel: 'O Dono da Casa', arte: '👶', foto: '9', sabor: 'Bebê, mas já do tamanho de uma criança de 5 anos.' },
  trioFormatura: { nome: 'Trio da Formatura', tipo: 'parente', nivel: 4, atk: 1500, def: 1300, attr: 'estudo', papel: 'Amigos', arte: '🎓', foto: '11', sabor: 'Carlos, Abelardo e Guimarino. Formados e arrumados.' },
  pedroMilgrau: { nome: 'Pedro Milgrau, o Número 1', tipo: 'parente', nivel: 4, atk: 1700, def: 900, attr: 'estudo', papel: 'O Hóspede', arte: '🕶️', foto: '13', sabor: 'Óculos milgrau. Ninguém segura.' },
  carlosFilhotes: { nome: 'Carlos, o Protetor dos Filhotes', tipo: 'parente', nivel: 3, atk: 800, def: 1600, attr: 'bicho', papel: 'O Dono da Casa', arte: '🐱', foto: '19', sabor: 'Gatinho branco no colo. Coração mole.' },
  pedroErmitao: { nome: 'Pedro, o Ermitão da Pandemia', tipo: 'parente', nivel: 3, atk: 700, def: 1700, attr: 'resenha', papel: 'O Hóspede', arte: '🧔', foto: '20', sabor: 'A barba cresceu junto com a quarentena.' },
  calourosRussas: { nome: 'Os Calouros de Russas', tipo: 'parente', nivel: 3, atk: 1100, def: 1100, attr: 'estudo', papel: 'Amigos', arte: '🎒', foto: '23', sabor: 'Carlos e Breno, começo da faculdade.' },
  bebeCarlos: { nome: 'Bebê Carlos', tipo: 'parente', nivel: 1, atk: 300, def: 500, attr: 'familia', papel: 'O Dono da Casa', arte: '🍼', foto: '24', sabor: 'Tudo começou aqui.' },
  carlinhosObra: { nome: 'Carlinhos da Obra', tipo: 'parente', nivel: 2, atk: 800, def: 800, attr: 'familia', papel: 'O Dono da Casa', arte: '🧱', foto: '25', sabor: 'Carlos criança, pronto para o serviço.' },
  carlosCareca: { nome: 'Carlos Careca', tipo: 'parente', nivel: 3, atk: 1300, def: 700, attr: 'resenha', papel: 'O Dono da Casa', arte: '🥚', foto: '26', sabor: 'Raspou tudo. Mais aerodinâmico.' },
  pedroLencol: { nome: 'Pedro, o Herói do Lençol', tipo: 'parente', nivel: 3, atk: 1400, def: 600, attr: 'resenha', papel: 'O Hóspede', arte: '🦸', foto: '29', sabor: 'Lençol no pescoço vira capa. Pronto para salvar o dia.' },
  pedroSono: { nome: 'Pedro, o Sono Invencível', tipo: 'parente', nivel: 2, atk: 300, def: 2000, attr: 'estudo', papel: 'O Hóspede', arte: '💤', foto: '30', sabor: 'Dormiu sentado na cadeira em Russas. Nada acorda.' },
  duplaRussas: { nome: 'Dupla de Russas', tipo: 'parente', nivel: 4, atk: 1600, def: 1200, attr: 'resenha', papel: 'Dupla', arte: '🏠', foto: '33', sabor: 'Os dois na época da faculdade em Russas.' },
  superman: { nome: 'O Superman e o Boné Vermelho', tipo: 'parente', nivel: 4, atk: 1600, def: 1400, attr: 'resenha', papel: 'Dupla', arte: '🦸', foto: '35', sabor: 'Pose de heróis. Um de Superman, o outro de boné vermelho.' },
  pedroGata: { nome: 'Pedro e a Gata Mãe', tipo: 'parente', nivel: 3, atk: 1000, def: 1400, attr: 'bicho', papel: 'O Hóspede', arte: '🐈‍⬛', foto: '37', sabor: 'A Gata Mãe escolhe o colo. Hoje foi o do Pedro.' },
  carlotinho: { nome: 'Carlotinho', tipo: 'parente', nivel: 1, atk: 500, def: 1000, attr: 'bicho', papel: 'Pelúcia', arte: '🐶', foto: '41', sabor: 'O cachorrinho de pelúcia, de fantasia no Dia das Bruxas, no suporte ao cliente.' },
  carlosGala: { nome: 'Carlos, Modo Galã', tipo: 'parente', nivel: 5, atk: 2000, def: 1500, attr: 'amor', papel: 'O Dono da Casa', arte: '✨', foto: '43', sabor: '"Carlos lindo." Não sou eu que estou dizendo.' },
  pedroTrex: { nome: 'Pedro e o T-Rex de Shopping', tipo: 'parente', nivel: 5, atk: 2100, def: 1200, attr: 'resenha', papel: 'O Hóspede', arte: '🦖', foto: '44', sabor: 'Foto com o dinossauro. Dá para ver quem é o mais perigoso.' },
  virnaGata: { nome: 'Virna e a Gata Mãe', tipo: 'parente', nivel: 3, atk: 1100, def: 1300, attr: 'bicho', papel: 'Grande Amor', arte: '🐈‍⬛', foto: '45', sabor: 'Virna, a Gata Mãe e a paz de um colo quentinho.' },
  virnaSorriso: { nome: 'Virna, o Sorriso', tipo: 'parente', nivel: 3, atk: 1200, def: 1300, attr: 'amor', papel: 'Grande Amor', arte: '😊', foto: '52', sabor: 'Um sorriso desses desarma qualquer briga.' },
  carlosPosCongresso: { nome: 'Carlos, Pós-Congresso', tipo: 'parente', nivel: 3, atk: 1500, def: 300, attr: 'estudo', papel: 'O Dono da Casa', arte: '🪞', foto: '57', sabor: 'Apresentou o artigo de dia. De noite, foto no espelho.' },
  virnaEmCasa: { nome: 'Virna na Casa da Mãe', tipo: 'parente', nivel: 4, atk: 1500, def: 1300, attr: 'familia', papel: 'Grande Amor', arte: '🏡', foto: '61', sabor: 'Na casa da Dona Lucymar, quem manda é a filha.' },
  casalGala: { nome: 'Pedro e Milena de Gala', tipo: 'parente', nivel: 6, atk: 2200, def: 2000, attr: 'amor', papel: 'Casal', arte: '💍', foto: '67', sabor: 'No casamento da amiga do Pedro. Os mais bem-vestidos da festa.' },
  carlosCavanhaque: { nome: 'Carlos Cavanhaque', tipo: 'parente', nivel: 3, atk: 1300, def: 1000, attr: 'resenha', papel: 'O Dono da Casa', arte: '🧔', foto: '68', sabor: 'Tirou a barba e deixou só o cavanhaque. Ousado.' },
  kaua: { nome: 'Kauã', tipo: 'parente', nivel: 3, atk: 1200, def: 1000, attr: 'resenha', papel: 'Amigos', arte: '🎒', foto: '72', sabor: 'O amigo do ensino médio.' },
  marcelino: { nome: 'Marcelino', tipo: 'parente', nivel: 3, atk: 1300, def: 900, attr: 'resenha', papel: 'Amigos', arte: '🍔', foto: '82', sabor: 'Sempre comendo. Sempre feliz.' },
  kauaCareca: { nome: 'Kauã Careca', tipo: 'parente', nivel: 2, atk: 1000, def: 600, attr: 'resenha', papel: 'Amigos', arte: '🥚', foto: '87', sabor: 'Também raspou. Virou moda.' },
  carlosReuniao: { nome: 'Carlos, Mestrando em Reunião', tipo: 'parente', nivel: 4, atk: 1400, def: 1600, attr: 'estudo', papel: 'O Dono da Casa', arte: '💻', foto: '90', sabor: 'Câmera ligada, microfone mudo.' },
  virnaTalento: { nome: 'Virna, Talento Fora da Curva', tipo: 'parente', nivel: 5, atk: 1900, def: 1600, attr: 'estudo', papel: 'Grande Amor', arte: '🏆', foto: '93', sabor: 'Novata destaque da empresa. Chegou chegando.' },
  placido: { nome: 'Plácido, o Roqueiro', tipo: 'parente', nivel: 4, atk: 1700, def: 800, attr: 'resenha', papel: 'Artista', arte: '🎸', foto: '95', sabor: 'Voz de rock e cabelo ao vento.' },
  ian: { nome: 'Ian', tipo: 'parente', nivel: 3, atk: 1200, def: 1100, attr: 'resenha', papel: 'Amigos', arte: '🙂', foto: '96', sabor: 'Parceiro de foto do Carlos.' },
  agenteSecreto: { nome: 'Carlos, Agente Secreto', tipo: 'parente', nivel: 4, atk: 1600, def: 1100, attr: 'resenha', papel: 'O Dono da Casa', arte: '🕶️', foto: '98', sabor: 'Com esses óculos, ninguém reconhece. Será?' },
  venancio: { nome: 'Venâncio', tipo: 'parente', nivel: 3, atk: 1300, def: 900, attr: 'resenha', papel: 'Amigos', arte: '💎', foto: '099-venancio', sabor: 'Fantasiado de The Sims. O diamante verde em cima da cabeça.' },
  gusmao: { nome: 'Gusmão', tipo: 'parente', nivel: 3, atk: 1200, def: 1200, attr: 'resenha', papel: 'Amigos', arte: '🙂', foto: '103', sabor: 'Amigo do Carlos e do Pedro.' },
  carlosGraduado: { nome: 'Grande Amor, Formado', tipo: 'parente', nivel: 6, atk: 2300, def: 1800, attr: 'amor', papel: 'Casal', arte: '🎓', foto: '81', sabor: 'Carlos e Virna na colação de grau. Valeu cada noite sem dormir.' },

  // ---------- Truques (leva 2) ----------
  amigoOculto: { nome: 'Presente de Amigo Oculto', tipo: 'truque', sub: 'normal', arte: '🐔', foto: '1', fx: 'enfraquecer', n: 500, alvo: 'parenteAdv', efeito: '1 Personagem de um adversário perde 500 de ATQ até o fim do turno.', sabor: 'Abriu o presente na frente de todo mundo. Arrependimento imediato.' },
  alistamento: { nome: 'Alistamento Obrigatório', tipo: 'truque', sub: 'normal', arte: '🪖', foto: '5', fx: 'buff', n: 500, alvo: 'parenteMeu', efeito: '1 Personagem seu ganha 500 de ATQ até o fim do turno.', sabor: 'Pedro e Carlos indo fazer a reservista. Sentido!' },
  alunoDestaque: { nome: 'Aluno Destaque', tipo: 'truque', sub: 'normal', arte: '🏅', foto: '12', fx: 'buff', n: 1000, alvo: 'parenteMeu', efeito: '1 Personagem seu ganha 1000 de ATQ até o fim do turno.', sabor: 'Todo mundo mordendo a medalha.' },
  chacara: { nome: 'Resenha na Chácara', tipo: 'truque', sub: 'normal', arte: '🌙', foto: '16', fx: 'curar', n: 800, efeito: 'Recupere 800 de Paciência.', sabor: 'Pedro e Carlos, à noite, na chácara.' },
  milkshake: { nome: 'Um Milkshake, Dois Canudos', tipo: 'truque', sub: 'normal', arte: '🥤', foto: '17', fx: 'curar', n: 500, efeito: 'Recupere 500 de Paciência.', sabor: 'Carlos e o Kauã dividindo um milkshake.' },
  doacao: { nome: 'Doação de Sangue', tipo: 'truque', sub: 'normal', arte: '🩸', foto: '28', fx: 'curar', n: 700, efeito: 'Recupere 700 de Paciência.', sabor: 'Doou sangue e ganhou o lanche. Negócio justo.' },
  recemChegado: { nome: 'Recém-Chegado', tipo: 'truque', sub: 'normal', arte: '👶', foto: '31', fx: 'comprar', n: 1, efeito: 'Compre 1 carta.', sabor: 'O primeiro colo, ainda na maternidade.' },
  projetoVerao: { nome: 'Projeto Verão', tipo: 'truque', sub: 'normal', arte: '💪', foto: '32', fx: 'buff', n: 600, alvo: 'parenteMeu', efeito: '1 Personagem seu ganha 600 de ATQ até o fim do turno.', sabor: 'Pedro e Carlos na academia. O verão vem aí.' },
  motoPais: { nome: 'Os Pais na Moto', tipo: 'truque', sub: 'rapida', arte: '🏍️', foto: '34', fx: 'acelerar', n: 300, alvo: 'parenteMeu', efeito: '1 Personagem seu ganha 300 de ATQ até o fim do turno e, se já atacou, pode atacar de novo.', sabor: 'Os pais do Carlos, jovens, na moto. Velocidade de família.' },
  conserto: { nome: 'Conserto Solidário', tipo: 'truque', sub: 'normal', arte: '🔧', foto: '38', fx: 'resgatar', efeito: 'Traga de volta para a mão o Personagem mais forte do seu Cemitério.', sabor: 'Pararam na rua para consertar a bicicleta de uma senhorinha.' },
  shopping: { nome: 'Passeio no Shopping', tipo: 'truque', sub: 'normal', arte: '🛍️', foto: '46', fx: 'comprar', n: 2, efeito: 'Compre 2 cartas.', sabor: 'Carlos e Virna no shopping. Só olhando. Juro.' },
  espetinho: { nome: 'Noite do Espetinho', tipo: 'truque', sub: 'normal', arte: '🍢', foto: '47', fx: 'curar', n: 600, efeito: 'Recupere 600 de Paciência.', sabor: 'Carlos e Virna e um espeto em cada mão.' },
  malasProntas: { nome: 'Malas Prontas', tipo: 'truque', sub: 'normal', arte: '🧳', foto: '55', fx: 'comprar', n: 2, efeito: 'Compre 2 cartas.', sabor: 'Preparando a viagem para o congresso em Belo Horizonte.' },
  lancheMerecido: { nome: 'Lanche Merecido', tipo: 'truque', sub: 'normal', arte: '🍟', foto: '58', fx: 'curar', n: 500, efeito: 'Recupere 500 de Paciência.', sabor: 'Virna no Bob’s. Merecido.' },
  banho: { nome: 'Banho de Emergência', tipo: 'truque', sub: 'normal', arte: '🛁', foto: '59', fx: 'destruir', alvo: 'parenteAdv', efeito: 'Mande 1 Personagem de um adversário para o Cemitério.', sabor: 'A Gata Mãe fugiu e voltou cheia de graxa. Ninguém escapou do banho.' },
  tosa: { nome: 'Tosa Higiênica', tipo: 'truque', sub: 'normal', arte: '✂️', foto: '70', fx: 'enfraquecer', n: 700, alvo: 'parenteAdv', efeito: '1 Personagem de um adversário perde 700 de ATQ até o fim do turno.', sabor: 'Carlos e Pedro na missão mais delicada da casa: a bundinha da Gata Mãe.' },
  ronronar: { nome: 'Ronronar da Amora', tipo: 'truque', sub: 'normal', arte: '🫐', foto: '71', fx: 'curar', n: 500, efeito: 'Recupere 500 de Paciência.', sabor: 'Virna e a Amora. Paz instantânea.' },
  pizzaria: { nome: 'Kauã da Pizzaria', tipo: 'truque', sub: 'rapida', arte: '🍕', foto: '74', fx: 'buff', n: 500, alvo: 'parenteMeu', efeito: '1 Personagem seu ganha 500 de ATQ até o fim do turno.', sabor: 'Uma fatia de pizza resolve qualquer duelo.' },
  lancheRede: { nome: 'Lanche na Rede', tipo: 'truque', sub: 'normal', arte: '🥪', foto: '75', fx: 'curar', n: 400, efeito: 'Recupere 400 de Paciência.', sabor: 'Carlos e Marcelino comendo.' },
  gargalo: { nome: 'Virada no Gargalo', tipo: 'truque', sub: 'rapida', arte: '🍾', foto: '78', fx: 'dano', n: 400, alvo: 'jogadorAdv', efeito: '1 adversário perde 400 de Paciência.', sabor: 'Carlos e Pedro em Russas. Sem copo.' },
  caronaChuva: { nome: 'Carona na Chuva', tipo: 'truque', sub: 'rapida', arte: '🌧️', foto: '79', fx: 'buff', n: 600, alvo: 'parenteMeu', gatilho: 'ataque', efeito: '1 Personagem seu ganha 600 de ATQ até o fim do turno. Virada no campo, dá para usar quando te atacarem.', sabor: 'Carlos levou o Pedro nas costas no dia de chuva em Russas.' },
  sorvete: { nome: 'Sorvete a Dois', tipo: 'truque', sub: 'normal', arte: '🍨', foto: '80', fx: 'curar', n: 700, efeito: 'Recupere 700 de Paciência.', sabor: 'Carlos e Virna na sorveteria.' },
  parabensMesinha: { nome: 'Parabéns na Mesinha', tipo: 'truque', sub: 'normal', arte: '🎉', foto: '88', fx: 'cem', n: 100, efeito: 'Cada adversário perde 100 de Paciência, e você recupera 100 por cada um.', sabor: 'Pedro, Carlos e Marcelino no aniversário.' },
  coracaozinho: { nome: 'Coraçãozinho', tipo: 'truque', sub: 'normal', arte: '🫶', foto: '89', fx: 'curar', n: 600, efeito: 'Recupere 600 de Paciência.', sabor: 'Carlos e Marcelino fazendo coraçãozinho.' },
  calouradaSims: { nome: 'Calourada dos Sims', tipo: 'truque', sub: 'normal', arte: '💎', foto: '99', fx: 'controlar', alvo: 'parenteAdv4', efeito: 'Tome o controle de 1 Personagem de nível 4 ou menos de um adversário. Ele fica no seu campo, mas só ataca a partir do seu próximo turno.', sabor: 'Pedro, Carlos e Venâncio fantasiados de The Sims. Agora você controla os bonequinhos.' },
  artigoAceito: { nome: 'Artigo Aceito', tipo: 'truque', sub: 'normal', arte: '📄', foto: '101', fx: 'comprar', n: 2, efeito: 'Compre 2 cartas.', sabor: 'Congresso em Maceió. Mais um para a conta dos 25.' },
  aguaGelada: { nome: 'Água Gelada', tipo: 'truque', sub: 'rapida', arte: '🧊', foto: '102', fx: 'curar', n: 500, efeito: 'Recupere 500 de Paciência.', sabor: 'Carlos e Davino. Calor do Ceará.' },
  forro: { nome: 'Forró da Família', tipo: 'truque', sub: 'normal', arte: '💃', foto: '111', fx: 'cem', n: 150, efeito: 'Cada adversário perde 150 de Paciência, e você recupera 150 por cada um.', sabor: 'Dona Lucymar e Tia Bibia dançando. Ninguém fica parado.' },
  pePnaEstrada: { nome: 'Pé na Estrada', tipo: 'truque', sub: 'normal', arte: '🚌', foto: '109', fx: 'resgatar', efeito: 'Traga de volta para a mão o Personagem mais forte do seu Cemitério.', sabor: 'Carlos e Virna de ônibus. Quem ficou para trás vem junto.' },

  // ---------- Lugares (leva 2) ----------
  biblioteca: { nome: 'Biblioteca da Escola', tipo: 'truque', sub: 'lugar', arte: '📚', foto: '8', fx: 'lugar', bonus: { attr: 'estudo', def: 300 }, efeito: 'Lugar. Seus Personagens 🎓 Estudo em campo ganham 300 de DEF.', sabor: 'Pedro e Jônatas estudando. Ou fingindo.' },
  familiaAltoSanto: { nome: 'A Família de Alto Santo', tipo: 'truque', sub: 'lugar', arte: '👨‍👩‍👧‍👦', foto: '10', fx: 'lugar', bonus: { attr: 'familia', atk: 100, def: 300 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo ganham 100 de ATQ e ganham 300 de DEF.', sabor: 'Todo mundo junto na foto.' },
  comercio: { nome: 'O Comércio da Família', tipo: 'truque', sub: 'lugar', arte: '🏪', foto: '15', fx: 'lugar', bonus: { attr: 'familia', atk: 100, def: 200 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo ganham 100 de ATQ e ganham 200 de DEF.', sabor: 'Atrás do balcão, de olho em tudo (e na criança subindo no pilar).' },
  politica: { nome: 'Época de Política em Alto Santo', tipo: 'truque', sub: 'lugar', arte: '📣', foto: '18', fx: 'lugar', bonus: { attr: 'resenha', atk: 500, def: -300 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 500 de ATQ e perdem 300 de DEF.', sabor: 'Carro de som, bandeira e muita resenha.' },
  redeSoneca: { nome: 'A Rede da Soneca', tipo: 'truque', sub: 'lugar', arte: '🛏️', foto: '22', fx: 'lugar', bonus: { attr: 'bicho', atk: -100, def: 400 }, efeito: 'Lugar. Seus Personagens 🐾 Bicho em campo perdem 100 de ATQ e ganham 400 de DEF.', sabor: 'Carlos na rede com a Gata Mãe. Ninguém se mexe.' },
  casaRussas: { nome: 'A Casa de Russas', tipo: 'truque', sub: 'lugar', arte: '🏠', foto: '27', fx: 'lugar', bonus: { attr: 'estudo', atk: 300, def: 100 }, efeito: 'Lugar. Seus Personagens 🎓 Estudo em campo ganham 300 de ATQ e ganham 100 de DEF.', sabor: 'A república da faculdade.' },
  festaRussas: { nome: 'Festa na Casa de Russas', tipo: 'truque', sub: 'lugar', arte: '🍻', foto: '36', fx: 'lugar', bonus: { attr: 'resenha', atk: 600, def: -400 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 600 de ATQ e perdem 400 de DEF.', sabor: 'Quando a festa começa, a defesa vai embora.' },
  natalRussas: { nome: 'Natal em Russas', tipo: 'truque', sub: 'lugar', arte: '🎄', foto: '40', fx: 'lugar', bonus: { attr: 'resenha', atk: 100, def: 300 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 100 de ATQ e ganham 300 de DEF.', sabor: 'Natal na antiga casa de Russas.' },
  praia: { nome: 'A Praia', tipo: 'truque', sub: 'lugar', arte: '🏖️', foto: '48', fx: 'lugar', bonus: { attr: 'amor', atk: 100, def: 400 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 100 de ATQ e ganham 400 de DEF.', sabor: 'Carlos e Virna na praia. Sol, vento e paz.' },
  lanchonete: { nome: 'A Lanchonete de Sempre', tipo: 'truque', sub: 'lugar', arte: '🍔', foto: '50', fx: 'lugar', bonus: { attr: 'amor', atk: 200, def: 300 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 200 de ATQ e ganham 300 de DEF.', sabor: 'Os quatro na lanchonete de sempre.' },
  casaLucymar: { nome: 'Casa da Dona Lucymar', tipo: 'truque', sub: 'lugar', arte: '🏡', foto: '60', fx: 'lugar', bonus: { attr: 'familia', atk: -200, def: 600 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo perdem 200 de ATQ e ganham 600 de DEF.', sabor: 'Aqui a vigia nunca dorme.' },
  rodizio: { nome: 'O Rodízio', tipo: 'truque', sub: 'lugar', arte: '🍖', foto: '64', fx: 'lugar', bonus: { attr: 'amor', atk: 300, def: 100 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 300 de ATQ e ganham 100 de DEF.', sabor: 'Pode trazer mais. Pode trazer tudo.' },
  natalCasa: { nome: 'Natal em Casa', tipo: 'truque', sub: 'lugar', arte: '🎄', foto: '69', fx: 'lugar', bonus: { attr: 'amor', atk: 200, def: 300 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 200 de ATQ e ganham 300 de DEF.', sabor: 'Pedro e Milena montaram a árvore.' },
  resenha: { nome: 'A Resenha dos Amigos', tipo: 'truque', sub: 'lugar', arte: '🍺', foto: '73', fx: 'lugar', bonus: { attr: 'resenha', atk: 400, def: -100 }, efeito: 'Lugar. Seus Personagens 🍻 Resenha em campo ganham 400 de ATQ e perdem 100 de DEF.', sabor: 'Kauã, Kalebe e Carlos. Só mais uma.' },
  colacao: { nome: 'Colação de Grau', tipo: 'truque', sub: 'lugar', arte: '🎓', foto: '76', fx: 'lugar', bonus: { attr: 'estudo', atk: 300, def: 300 }, efeito: 'Lugar. Seus Personagens 🎓 Estudo em campo ganham 300 de ATQ e ganham 300 de DEF.', sabor: 'O dia da conquista, com o pai e a mãe do lado.' },
  natalAmor: { nome: 'Natal do Grande Amor', tipo: 'truque', sub: 'lugar', arte: '🎁', foto: '92', fx: 'lugar', bonus: { attr: 'amor', atk: 200, def: 200 }, efeito: 'Lugar. Seus Personagens 💘 Amor em campo ganham 200 de ATQ e ganham 200 de DEF.', sabor: 'Carlos e Virna no Natal.' },
  niverVirna: { nome: 'Aniversário da Virna', tipo: 'truque', sub: 'lugar', arte: '🎂', foto: '105', fx: 'lugar', bonus: { attr: 'familia', atk: 300, def: 200 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo ganham 300 de ATQ e ganham 200 de DEF.', sabor: 'Os 25 anos da Virna, com os tios.' },
  niverFamilia: { nome: 'Aniversário em Família', tipo: 'truque', sub: 'lugar', arte: '🍰', foto: '112', fx: 'lugar', bonus: { attr: 'familia', def: 400 }, efeito: 'Lugar. Seus Personagens 🏠 Família em campo ganham 400 de DEF.', sabor: 'Bolo, parabéns e as tias todas.' },

  // ---------- Indiretas (leva 2) ----------
  bocaDormente: { nome: 'Boca Dormente', tipo: 'indireta', sub: 'normal', arte: '🦷', foto: '42', gatilho: 'ataque', fx: 'enfraquecerAtacante', n: 800, efeito: 'Quando um adversário atacar você: o Personagem que atacou perde 800 de ATQ.', sabor: 'Saiu do dentista sem sentir metade do rosto.' },
  fotoFeia: { nome: 'Foto Feia Sem Autorização', tipo: 'indireta', sub: 'normal', arte: '📸', foto: '91', gatilho: 'ataque', fx: 'anularAtaque', efeito: 'Quando um adversário atacar você: anule o ataque.', sabor: 'Carlos apertando o nariz da Virna na foto. Ela travou de raiva.' },
  filtroPanico: { nome: 'Filtro do Pânico', tipo: 'indireta', sub: 'normal', arte: '😱', foto: '100', gatilho: 'ataque', fx: 'enfraquecerAtacante', n: 1000, efeito: 'Quando um adversário atacar você: o Personagem que atacou perde 1000 de ATQ.', sabor: 'Um filtro desses assusta qualquer um.' },
};

/* Atributos dos Personagens. Cada Lugar fortalece só os Personagens do seu atributo, e só os de quem jogou o Lugar. */
window.ATRIBUTOS = { resenha: '🍻 Resenha', amor: '💘 Amor', familia: '🏠 Família', estudo: '🎓 Estudo', bicho: '🐾 Bicho' };

/* Baralho sorteado com um atributo principal: uns 55% de Personagens (a maioria do atributo principal),
   20% de Truques, 12% de Indiretas e 10% de Lugares, quase todos do atributo principal.
   Cada carta entra no máximo 2 vezes. Devolve a lista de códigos; o atributo fica em lista.attr. */
window.montarBaralho = function (tamanho, attr) {
  tamanho = tamanho || 30;
  const ids = Object.keys(CARTAS);
  const at = attr || Object.keys(ATRIBUTOS)[Math.floor(Math.random() * 5)];
  const de = f => ids.filter(id => f(CARTAS[id]));
  const doAt = c => c.attr === at || (c.bonus && c.bonus.attr === at);
  const grupos = [
    [de(c => c.sub === 'lugar' && doAt(c)), .1],
    [de(c => c.tipo === 'parente' && c.nivel <= 4 && doAt(c)), .3],
    [de(c => c.tipo === 'parente' && c.nivel <= 4 && !doAt(c)), .15],
    [de(c => c.tipo === 'parente' && c.nivel >= 5), .1],
    [de(c => c.tipo === 'truque' && c.sub !== 'lugar'), .2],
    [de(c => c.tipo === 'indireta'), .12],
  ];
  const cont = {}, out = [];
  const pega = (L, n) => {
    for (let k = 0, tent = 0; k < n && tent < 500 && L.length; tent++) {
      const id = L[Math.floor(Math.random() * L.length)];
      if ((cont[id] || 0) >= 2) continue;
      cont[id] = (cont[id] || 0) + 1; out.push(id); k++;
    }
  };
  for (const [L, p] of grupos) pega(L, Math.max(1, Math.round(tamanho * p)));
  pega(de(c => c.tipo === 'parente' && c.nivel <= 4), tamanho - out.length);
  const lista = out.slice(0, tamanho);
  lista.attr = at;
  return lista;
};
