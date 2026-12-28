/* Duelo em Família · cartas do Modo História, campanha 4 ("O Último Pudim", em Russópolis, num futuro bem distante) · v180
   Regra da campanha: o Sinal no Céu (motor.js, S.sinal). Quem apanha acende o holofote; com 3 luzes, chega reforço.
   - Bem (A Liga do Bairro): protege, chama gente e volta mais forte depois de apanhar.
   - Mal (O Sindicato da Colher): capangas de lata, etiquetas em tudo e armadilhas de calda.
   As cartas "her..." (cartas-temas.js) completam os baralhos. Estas também entram nos duelos online e contra os robôs; lá não existe
   o Sinal, e vale o que está em foraDaHistoria (no fim). Em "foto", o 2º nome é a arte que entra enquanto a da carta não chega. */
(() => {
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, reserva, hab, sabor) => ({ mundo: 'heroi', historia: true, nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: [`carta-heroi-${foto}`, `carta-heroi-${reserva}`], hab, sabor });
  const T = (nome, sub, arte, foto, reserva, fx, efeito, sabor, op) => ({ mundo: 'heroi', historia: true, nome, tipo: 'truque', sub, arte, foto: [`carta-heroi-${foto}`, `carta-heroi-${reserva}`], fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, reserva, fx, efeito, sabor, op) => ({ mundo: 'heroi', historia: true, nome, tipo: 'indireta', sub: 'normal', gatilho, arte, foto: [`carta-heroi-${foto}`, `carta-heroi-${reserva}`], fx, efeito, sabor, ...op });
  const MAL = 'O Sindicato da Colher', BEM = 'A Liga do Bairro';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    cidCarlosCalda: P('Carlos, o Doutor Calda', 7, 2900, 2300, 'estudo', 'O Vilão', '🍮', 'carlos-calda', 'carlos-robo', [
      { quando: 'entrar', fx: 'fichas', qualFicha: 'colherobo', n: 2, texto: 'Ao entrar: "ataquem, meus talheres!". Entram no seu campo 2 fichas Colherobô (1 estrela, ATQ 600, DEF 700), em defesa.' },
      { quando: 'turno', fx: 'danoTodos', n: 200, texto: 'No começo do seu turno: mais uma etapa do plano. O adversário perde 200 de Paciência.' }], 'Quer dominar o mundo. Antes, quer a sobremesa.'),
    cidVirnaMadame: P('Virna, a Madame Pudim', 7, 2800, 2600, 'amor', 'A Vilã', '👑', 'virna-madame', 'virna-capa', [
      { quando: 'entrar', fx: 'curar', n: 800, texto: 'Ao entrar: sentou no trono. Recupere 800 de Paciência.' },
      { quando: 'ativar', fx: 'prender', alvo: 'parenteAdv', texto: 'Uma vez por turno: "esse aí é meu". 1 Personagem do adversário fica preso até o fim do próximo turno dele (não ataca, não muda de posição, não usa efeito).' }], 'Divide tudo. Menos o pudim, o trono e a opinião.'),
    cidCarlosPlano: P('Carlos e o Plano de 47 Etapas', 4, 1700, 1400, 'estudo', MAL, '📐', 'carlos-plano', 'plano', { quando: 'entrar', fx: 'espiarMao', texto: 'Ao entrar: isso já estava previsto na etapa 12. Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.' }, 'A etapa 1 é explicar as outras 46.'),
    cidVirnaEtiqueta: P('Virna, a Rainha da Etiqueta', 4, 1600, 1600, 'amor', MAL, '🏷️', 'virna-etiqueta', 'virna', { quando: 'entrar', fx: 'enfraquecer', alvo: 'parenteAdv', n: 600, texto: 'Ao entrar: etiquetou o que não era dela. 1 Personagem do adversário perde 600 de ATQ até o fim do turno.' }, 'O poste é dela. O banco também. Tem etiqueta.'),
    cidZeneCofre: P('Tio Zenê, Dentro do Cofre', 5, 1950, 2200, 'familia', MAL, '🪙', 'zene-cofre', 'tio-zene', { quando: 'rapido', gatilho: 'dano', fx: 'cofrinho', texto: 'Efeito rápido (1 vez por turno): quando você perder Paciência, recupere a metade do que perdeu e compre 1 carta.' }, 'Entrou para guardar uma moeda. Não achou motivo para sair.'),
    cidVenancioDuble: P('Venâncio, o Dublê de Vilão', 3, 1400, 900, 'resenha', MAL, '🤕', 'venancio-duble', 'venancio', { quando: 'sair', fx: 'comprar', n: 1, texto: 'Ao sair: caiu em cima das caixas, como combinado. Compre 1 carta.' }, 'Cobra por queda. Está rico.'),
    cidAmoraSuspeita: P('Amora, a Suspeita Número Um', 2, 800, 900, 'bicho', MAL, '🐈', 'amora-suspeita', 'amora', { quando: 'virar', fx: 'descartarAdv', n: 1, texto: 'Ao ser virada: lambeu a prova do crime. O adversário descarta 1 carta da mão, sorteada.' }, 'O bigode está sujo de caramelo. Ela nega.'),
    // ---------- os heróis ----------
    cidCarlosCapitao: P('Carlos, o Capitão Hipótese', 7, 2800, 2500, 'estudo', 'O Herói', '🧪', 'carlos-capitao', 'carlos', [
      { quando: 'entrar', fx: 'espiarTopo', n: 3, texto: 'Ao entrar: testou três ideias no ar. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' },
      { quando: 'sempre', fx: 'farol', n: 200, texto: 'Ganha 200 de ATQ por luz acesa no seu Sinal.' }], 'Voa. Em teoria, e agora também na prática.'),
    cidVirnaGuardia: P('Virna, a Guardiã de Russópolis', 7, 2700, 2700, 'amor', 'A Heroína', '🌇', 'virna-guardia', 'virna-capa', [
      { quando: 'entrar', fx: 'sinal', n: 1, mais: { fx: 'curar', n: 700 }, texto: 'Ao entrar: a cidade inteira olhou para cima. Acenda 1 luz do seu Sinal e recupere 700 de Paciência.' },
      { quando: 'ativar', fx: 'escudar', alvo: 'parenteMeu', texto: 'Uma vez por turno: ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.' }], 'Salva a cidade às seis. Às sete, janta.'),
    cidCarlosBicicleta: P('Carlos e a Bicicleta a Jato', 3, 1400, 1000, 'estudo', BEM, '🚲', 'carlos-bicicleta', 'carlos', { quando: 'sempre', fx: 'atacaDireto', texto: 'Freio é só uma sugestão: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dele).' }, 'O capacete é obrigatório. O guidão caiu na segunda esquina.'),
    cidVirnaRadio: P('Virna, na Central dos Heróis', 3, 1000, 1700, 'amor', BEM, '🎧', 'virna-radio', 'telefone', { quando: 'entrar', fx: 'sinal', n: 1, mais: { fx: 'curar', n: 300 }, texto: 'Ao entrar: "atenção, todas as capas". Acenda 1 luz do seu Sinal e recupere 300 de Paciência.' }, 'Coordena doze heróis e a lista do mercado.'),
    cidPedroMetro: P('Pedro, Segurando a Porta do Metrô', 4, 1100, 2200, 'resenha', BEM, '🚇', 'pedro-metro', 'pedro', { quando: 'sempre', fx: 'provoca', texto: 'Enquanto ele estiver para cima, o adversário só pode atacar o Pedro.' }, 'Era só para uma senhora entrar. Entraram quarenta.'),
    cidMilenaLhamamovel: P('Milena, no Lhamamóvel', 4, 1700, 1200, 'bicho', BEM, '🦙', 'milena-lhamamovel', 'lhama', { quando: 'causou', fx: 'comprar', n: 1, texto: 'Quando ela tira Paciência em batalha: voltou com o troco. Compre 1 carta.' }, 'De zero a cem em seis segundos. De cem a zero, no muro.'),
    // ---------- Truques ----------
    cidSinal: T('O Sinal no Céu', 'normal', '🔦', 'sinal', 'lucymar', 'sinal', 'Acenda 1 luz do seu Sinal e compre 1 carta.', 'Pediram um morcego. Só tinha molde de pudim.', { n: 1, mais: { fx: 'comprar', n: 1 } }),
    cidFatia: T('Fatias Rigorosamente Iguais', 'normal', '📏', 'fatia', 'lanche', 'dividir', 'Só se você tiver menos Paciência: o adversário perde a metade da diferença (até 1500) e você recupera o mesmo tanto.', 'Mediram com régua. Brigaram pela régua.', { n: 1500 }),
    cidCabine: T('A Cabine Apertada', 'normal', '☎️', 'cabine', 'telefone', 'maisUm', 'Neste turno você pode invocar mais 1 Personagem da mão.', 'Entrou de terno. Saiu herói, sem um sapato.'),
    cidMascara: T('Cadê Minha Máscara?', 'normal', '🎭', 'mascara', 'heitor', 'esquecer', 'Esconda a máscara de 1 Personagem do adversário: ele fica sem efeito enquanto estiver no campo e perde 400 de ATQ até o fim do turno.', 'Usou a de dormir. Dormiu.', { alvo: 'parenteAdv', n: 400 }),
    cidColher: T('A Colher do Destino', 'equip', '🥄', 'colher', 'capa', 'equipar', 'Equipe a um Personagem seu: ele ganha 600 de ATQ. Se ele sair do campo, o Equipamento vai junto.', 'Só quem merece consegue levantar. Ou quem está com fome.', { alvo: 'parenteMeu', equip: { atk: 600, def: 0 } }),
    cidManchete: T('Saiu na Primeira Página', 'normal', '📰', 'manchete', 'tia-bibia', 'espiarTopo', 'Veja as 4 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.', 'A foto é um borrão. O borrão deu entrevista.', { n: 4 }),
    cidTampa: T('Escudo de Tampa de Panela', 'rapida', '🛡️', 'tampa', 'campo-forca', 'escudar', 'Ponha um escudo em 1 Personagem seu. O escudo fica nele até o próximo ataque: esse ataque para, e o escudo se desfaz. Virado no campo, dá para usar na hora em que te atacarem.', 'A panela ficou descoberta. O feijão entendeu.', { gatilho: 'ataque', alvo: 'parenteMeu' }),
    cidSequestro: T('O Sequestro da Pelúcia', 'normal', '🧸', 'sequestro', 'carlotinho', 'emprestar', 'Pegue 1 Personagem para cima do adversário até o fim do turno. Ele pode atacar por você. No fim do turno, ele volta.', 'O resgate era um pudim. Ninguém pagou. A pelúcia adorou o passeio.', { alvo: 'parenteAdv' }),
    cidConta: T('A Conta dos Estragos', 'normal', '🧾', 'conta', 'paulo', 'cobranca', 'O adversário perde 200 de Paciência para cada carta na mão dele.', 'Dois prédios, um viaduto e a vitrine da padaria.', { n: 200 }),
    cidLata: T('O Abridor de Cofre', 'rapida', '🥫', 'lata', 'plano', 'destruirFundoAdv', 'Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', 'Abre lata, cofre e discussão.', { n: 2 }),
    cidMontagem: T('A Linha de Montagem', 'normal', '⚙️', 'montagem', 'robozinho', 'fichas', 'Entram no seu campo 2 fichas Colherobô (1 estrela, ATQ 600, DEF 700), em defesa. Servem de sacrifício.', 'Produz trezentos por hora. Duzentos e noventa são garfos.', { qualFicha: 'colherobo', n: 2 }),
    // ---------- Indiretas ----------
    cidLaser: I('O Corredor dos Lasers', 'ataque', '🔴', 'laser', 'venancio', 'catraca', 'Quando o adversário atacar: fica no campo por 3 turnos dele. Cada ataque custa 300 de Paciência para quem ataca.', 'A gata passou por baixo. Quatro vezes, de propósito.', { sub: 'continua', taxa: 300, prazo: 3 }),
    cidIdentidade: I('Identidade Secreta Revelada', 'invocacao', '😳', 'identidade', 'carlos', 'meiaForca', 'Quando o adversário invocar um Personagem de ATQ 1500 ou mais: todo mundo já sabia quem era. Ele fica com metade do ATQ e da DEF.', 'Abriu a camisa certa. O uniforme é que estava lavando.', { minAtk: 1500 }),
    cidDupla: I('Dupla Dinâmica de Bicicleta', 'destruido', '🚴', 'dupla', 'gemeos', 'invocarDoBaralho', 'Quando um Personagem seu for para o Cemitério: traga do baralho para o campo 1 Personagem de até 4 estrelas.', 'Um pedala e o outro faz a pose.', { nivelMax: 4 }),
    cidLenta: I('Em Câmera Lenta', 'ataque', '🎬', 'lenta', 'segundo', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Desviou de tudo. Menos do poste, no fim.'),
    cidCaldao: I('Pisou na Calda', 'ataque', '🍯', 'caldao', 'jaula', 'prender', 'Quando o adversário atacar: o ataque para, e quem atacou fica grudado (preso) até o fim do próximo turno dele.', 'As botas ficaram. Ele foi embora de meia.'),
    cidAlcapao: I('O Alçapão do Esconderijo', 'invocacao', '🕳️', 'alcapao', 'delegacia', 'devolverInvocado', 'Quando um adversário Invocar um Personagem: ele volta para a mão do dono.', 'Tinha um tapete em cima e um aviso embaixo do tapete.'),
    cidMulta: I('Multa por Voar sem Seta', 'invocacao', '🚦', 'multa', 'lucymar', 'pedagio', 'Quando o adversário invocar um Personagem: ele perde Paciência igual à metade do ATQ de quem entrou.', 'Recorreu. Voando. Levou outra.'),
    cidSosia: I('A Sósia Quase Perfeita', 'invocacao', '🪞', 'sosia', 'virna', 'copiaPirata', 'Quando o adversário invocar um Personagem de ATQ 1000 ou mais: entra no seu campo uma ficha igual a ele, com o mesmo ATQ e a mesma DEF.', 'Uma das duas é a verdadeira. As duas acham que sabem qual.', { minAtk: 1000 }),
    cidBoneco: I('Era um Boneco!', 'ataque', '🧵', 'boneco', 'pedro-mega', 'semDano', 'Quando o adversário atacar: neste turno você não perde Paciência em batalha. Compre 1 carta.', 'Bateu quinze minutos num saco de algodão.', { mais: { fx: 'comprar', n: 1 } }),
  });
  window.FICHAS = Object.assign(window.FICHAS || {}, {
    colherobo: { mundo: 'heroi', nome: 'Colherobô', nivel: 1, atk: 600, def: 700, attr: 'estudo', arte: '🥄', foto: ['carta-heroi-colherobo', 'carta-heroi-robozinho'], sabor: 'Obedece a tudo. Só não entra na lava-louças.' },
  });
  /* Sincros da campanha 4 (dois Personagens seus com as mesmas estrelas; ver cartas-historia.js) */
  const S = (lado, nome, nivel, atk, def, attr, arte, foto, reserva, hab, sabor) => ({ mundo: 'heroi', historia: true, lado, nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: [`carta-sincro-heroi-cid-${foto}`, `carta-sincro-heroi-${reserva}`], hab, sabor });
  window.SINCROS = Object.assign(window.SINCROS || {}, {
    sincCidDupla: S('bem', 'Pedro e Milena, Plantão da Madrugada', 4, 2500, 2000, 'resenha', '🚨', 'dupla', 'meninas', { quando: 'entrar', fx: 'sinal', n: 1, mais: { fx: 'comprar', n: 1 }, texto: 'Ao entrar: chegaram juntos e por ruas diferentes. Acenda 1 luz do seu Sinal e compre 1 carta.' }, 'Um quebra a porta. A outra pergunta se estava aberta.'),
    sincCidMerenda: S('bem', 'O Esquadrão da Merenda', 3, 1800, 2000, 'familia', '🥘', 'merenda', 'liga', { quando: 'entrar', fx: 'curar', n: 900, texto: 'Ao entrar: ninguém salva o mundo de barriga vazia. Recupere 900 de Paciência.' }, 'As três capas são toalhas de mesa. A do meio ainda tem molho.'),
    sincCidRobozao: S('mal', 'O Colherobô Gigante', 4, 2600, 1800, 'estudo', '🤖', 'robozao', 'porao', { quando: 'entrar', fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: pisou onde não devia. Mande 1 carta da fila de trás do adversário para o Cemitério.' }, 'Dez metros de altura. Mexe o café do bairro inteiro.'),
    sincCidSindicato: S('mal', 'O Sindicato dos Vilões', 3, 1900, 1800, 'familia', '🥸', 'sindicato', 'capangas', { quando: 'entrar', fx: 'danoTodos', n: 500, texto: 'Ao entrar: cobraram a mensalidade. O adversário perde 500 de Paciência.' }, 'A reunião é toda quinta. Tem ata, coxinha e risada maligna.'),
  });
  // fora da campanha não existe o Sinal: nos outros duelos, estas cartas fazem outra coisa com a mesma graça
  const F = (id, x) => { (CARTAS[id] || SINCROS[id]).foraDaHistoria = x; };
  F('cidCarlosCapitao', { hab: [{ quando: 'entrar', fx: 'espiarTopo', n: 3, texto: 'Ao entrar: testou três ideias no ar. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' }, { quando: 'sempre', fx: 'porAliado', n: 200, texto: 'Trabalho em equipe: ganha 200 de ATQ por cada outro Personagem para cima no seu campo.' }] });
  F('cidVirnaGuardia', { hab: [{ quando: 'entrar', fx: 'curar', n: 1000, texto: 'Ao entrar: a cidade inteira olhou para cima. Recupere 1000 de Paciência.' }, { quando: 'ativar', fx: 'escudar', alvo: 'parenteMeu', texto: 'Uma vez por turno: ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.' }] });
  F('cidVirnaRadio', { hab: { quando: 'entrar', fx: 'curar', n: 700, texto: 'Ao entrar: "atenção, todas as capas". Recupere 700 de Paciência.' } });
  F('cidSinal', { fx: 'espiarTopo', n: 3, mais: { fx: 'curar', n: 300 }, efeito: 'A ajuda está chegando: veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo. Recupere 300 de Paciência.' });
  F('sincCidDupla', { hab: { quando: 'entrar', fx: 'comprar', n: 2, texto: 'Ao entrar: chegaram juntos e por ruas diferentes. Compre 2 cartas.' } });
})();
