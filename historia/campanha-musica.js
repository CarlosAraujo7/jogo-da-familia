/* Duelo em Família · Modo História, campanha 3: "Só Mais Uma" (a turnê da banda da família) · v178
   A banda vai fazer o último show da turnê, e só cabe mais uma música. O lado do bem quer tocar a música certa e ir para casa.
   O lado do mal tomou o microfone: o Carlos quer uma suíte de quatro horas com nota de rodapé; a Virna, um bis atrás do outro.
   O formato é o mesmo de campanha.js. Marcas no texto: {heroi} {vilao} {Heroi} {Vilao} e {C:...|V:...} (se o vilão é o Carlos ou a Virna).
   plateia: a regra desta campanha (motor.js, S.plateia). duelo.plateia = { n, lado }: com quem ela começa. */
window.CAMPANHAS.musica = {
  id: 'musica', comeca: 1100, mundo: 'musica', chave: 'duelo-historia-musica', capa: 'musica-palco', plateia: true,
  titulo: 'Só Mais Uma',
  subtitulo: 'A última noite da turnê da banda da família',
  resumo: 'A banda da família vai fazer o último show da turnê, e o alvará só deixa tocar mais uma música. Um quer a música certa e a van de volta para casa. O outro pegou o microfone, e não pretende devolver antes do sol nascer.',
  lema: { bem: 'Vai atrás do microfone para tocar a música certa e ir para casa.', mal: 'Tomou o microfone e não deixa o show acabar.' },
  papeis: {
    bem: { Carlos: 'Carlos, o Tecladista Erudito', Virna: 'Virna, a Voz Principal' },
    mal: { Carlos: 'Carlos, o Maestro da Suíte sem Fim', Virna: 'Virna, a Diva do Bis Eterno' },
  },
  regraNova: { titulo: 'A Plateia', texto: 'Cada Truque que você ativa e cada golpe que tira Paciência em batalha puxa a plateia 1 passo para o seu lado. São 3 passos para cada um. Quem começa o turno com ela toda do seu lado ganha um bis: escolhe 1 Truque do próprio Cemitério e põe na mão. Depois a plateia volta para o meio.',
    curto: 'Truques e golpes puxam a plateia. Quem começa o turno com ela toda (3 passos) recupera 1 Truque do Cemitério.' },
  baralhos: {
    bem: {
      Carlos: [['musCarlosTeclado', 2], ['bandaCarlosOuvido', 1]],
      Virna: [['musVirnaVoz', 2], ['bandaVirnaBanquinho', 1]],
      comum: [['musPedroBateria', 2], ['musMilenaGuitarra', 2], ['bandaPedroBaqueta', 1], ['bandaMilenaVan', 1], ['bandaPedroParede', 1], ['musRoadies', 1], ['musGuitarra', 1],
        ['musSetlist', 1], ['musPassagem', 1], ['bandaCoro', 1], ['bandaContagem', 1], ['bandaUltima', 1], ['bandaCorda', 1]],
      sorteio: {
        pessoas: [8, ['musPlacido', 'musRosely', 'musLucymar', 'musPaulo', 'musCaique', 'musVenancio', 'musRejane', 'musRoadies', 'musGataMae', 'musCarlotinho', 'bandaCarlosOuvido', 'bandaVirnaBanquinho', 'bandaPedroParede', 'bandaMilenaVan']],
        truques: [8, ['musMicrofonia', 'musBis', 'musLanche', 'musPassagem', 'musGaragem', 'bandaAcustico', 'bandaProtetor', 'bandaAutografos', 'bandaVinil', 'bandaCoro', 'bandaContagem']],
        indiretas: [6, ['musTocaRaul', 'musCaboSolto', 'musAcabouLuz', 'bandaCorda', 'bandaMosh', 'bandaCarona', 'bandaPlayback', 'bandaVaia', 'bandaFilaBanheiro']],
      },
    },
    mal: {
      Carlos: [['bandaCarlosPartitura', 3]],
      Virna: [['bandaVirnaMicrofone', 3]],
      comum: [['bandaHeitorLista', 2], ['bandaBibiaCritica', 2], ['musAmora', 1], ['musVizinho', 2], ['musVenancio', 1], ['musCaique', 1],
        ['musSetlist', 1], ['bandaRodape', 1], ['bandaMedley', 1], ['bandaRemix', 1], ['bandaCortina', 1], ['musSindico', 1]],
      sorteio: {
        pessoas: [7, ['musBibia', 'musLucymar', 'musGataMae', 'musAmora', 'musPlacido', 'musCaique', 'musVenancio', 'musVizinho', 'musZene', 'bandaAmoraPiano', 'musCarlotinho']],
        truques: [7, ['musMicrofonia', 'musLanche', 'musPassagem', 'musBis', 'bandaIngresso', 'bandaFumaca', 'bandaVinil', 'bandaMedley', 'bandaAcustico', 'bandaAutografos']],
        indiretas: [6, ['musTocaRaul', 'musCaboSolto', 'musAcabouLuz', 'bandaPlayback', 'bandaDireitos', 'bandaVaia', 'bandaFilaBanheiro', 'bandaMosh', 'bandaCortina', 'bandaCarona']],
      },
    },
  },
  habilidades: {
    bem: {
      Carlos: { id: 'refrao', nome: 'Direto no Refrão', ico: '🎹', fx: 'recuperarTruque', mais: { fx: 'plateia', n: 1 }, texto: 'Escolha 1 Truque do seu Cemitério e ponha na mão. Puxe a plateia 1 passo.', fala: 'Pula a introdução. Direto no refrão!' },
      Virna: { id: 'coro', nome: 'Agora Só Vocês!', ico: '🎤', fx: 'plateia', n: 2, mais: { fx: 'curar', n: 800 }, texto: 'Puxe a plateia 2 passos e recupere 800 de Paciência.', fala: 'Agora só vocês! Mais alto!' },
    },
    mal: {
      Carlos: { id: 'rodape', nome: 'Pausa para Explicação', ico: '📜', fx: 'calar', mais: { fx: 'plateia', n: 1 }, texto: 'No próximo turno, o adversário não pode usar Truques. Puxe a plateia 1 passo.', fala: 'Um parêntese histórico. Sentem-se.' },
      Virna: { id: 'encore', nome: 'Eu Ouvi "Mais Uma"?', ico: '🔁', fx: 'bis', alvo: 'parenteMeu', texto: '1 Personagem seu pode atacar duas vezes neste turno.', fala: 'Eu ouvi "mais uma"? Eu ouvi!' },
    },
  },
  retratos: {
    bem: { Carlos: 'carta-musica-carlos-maestro', Virna: 'carta-musica-virna-vocal' },
    mal: { Carlos: 'carta-musica-carlos-suite', Virna: 'carta-musica-virna-encore' },
  },
  chefes: {
    bem: { Carlos: 'musCarlosOrquestra', Virna: 'musVirnaBis' },
    mal: { Carlos: 'bandaCarlosSuite', Virna: 'bandaVirnaEncore' },
  },
  regras: { adversarios: 1, jogadas: 0, invocacoes: 1, paciencia: 8000, pacGrupo: false, maoInicial: 5, compra: 1, vitimismo: false, maoVazia: false, limiteMao: 7, espacos: 5, apanhei: false, chegada: true, dado: true, mundo: 'musica', mundoRobos: 'musica' },
  inicio: 'garagem',
  capitulos: {
    // ---------- capítulo 1 ----------
    garagem: {
      n: 1, cenario: 'musica-garagem', titulo: 'Ensaio na Garagem', arte: 'lugar-musica-garagem', campo: null,
      abertura: [
        'Véspera do último show da turnê. A banda da família ensaia na garagem, entre a bicicleta e a máquina de lavar. O alvará é claro: amanhã, no Palco Principal, só cabe mais uma música.',
        'O papel da setlist passou de mão em mão a tarde inteira. {heroi} escreveu uma música só. {Vilao} virou o papel e continuou no verso, na parede e na tampa da máquina de lavar.',
        '"{C:É uma suíte. Quatro movimentos, quatro horas|V:É uma música só, com onze bis}", explica {vilao}, abraçando o microfone. {heroi} pluga o cabo no amplificador. Vai ser resolvido no ensaio.',
      ],
      falas: { bem: 'Uma música. Está escrito no alvará.', mal: '{C:Uma suíte é uma música só. Tecnicamente.|V:E o bis? Ninguém vive sem bis!}' },
      duelo: { evento: { fx: 'vizinho', nome: 'O Vizinho Bate na Parede', ico: '🧱', cada: 3, texto: 'Abaixa esse volume! O Personagem mais forte em ataque de cada lado vai para a defesa.' }, objetivos: ['sincro', 'bis'],
        tema: { bem: { estilo: 'Ensaio: cartas na mão e a banda se juntando.', poe: ['musGaragem', 'musCarlotinho', 'musLanche'], tira: [] },
          mal: { estilo: 'Barulho: enfraquece e não larga o microfone.', poe: ['musVizinho', 'musMicrofonia'], tira: [] } },
        reforco: { bem: ['bandaCorda'], mal: [] }, paciencia: { bem: 500 }, regra: 'A plateia são os vizinhos na calçada, e começa no meio. O bem começa com 500 de Paciência a mais (ensaiou).' },
      bem: { vai: 'passagem', ganha: { bem: ['bandaVinil'] }, texto: '{Heroi} desliga o disjuntor da garagem, e {vilao} canta sem luz e sem som até cansar. No silêncio, dá para ouvir o vizinho aplaudindo. Amanhã cedo tem passagem de som, e {vilao} já saiu na frente, com o microfone no bolso.' },
      mal: { vai: 'van', ganha: { mal: ['musVizinho'] }, texto: 'O vizinho desce de chinelo para reclamar, ouve o segundo bis e pede para entrar na banda. {Vilao} põe todo mundo na van, senta na frente e avisa que vai cantando até lá. São oito horas de estrada.' },
    },
    // ---------- capítulo 2 ----------
    passagem: {
      n: 2, cenario: 'musica-passagem', titulo: 'A Passagem de Som', arte: 'carta-musica-passagem-som', campo: null,
      abertura: [
        'Palco vazio, cadeiras vazias e dois quilômetros de cabo. O Paulo Solares prometeu chegar às oito com o técnico de som. O técnico de som é ele. São onze e meia.',
        '{vilao} já está no meio do palco, passando o som: "Um, dois. Um, dois. {C:Três quartos, em lá bemol|V:Eu te amo, Russas}." {heroi} acha uma tomada livre do outro lado e responde no volume dez.',
      ],
      falas: { bem: 'Teste, teste. Devolve o microfone. Teste.', mal: 'O som está ótimo. O problema é quem mais quer usar.' },
      duelo: { evento: { fx: 'cabo', nome: 'O Paulo Achou o Cabo', ico: '🔌', cada: 3, texto: 'Estava enrolado no pescoço dele. O último Truque do Cemitério de cada um volta para a mão (quem não tem compra 1 carta).' }, objetivos: ['truques', 'golpeao'],
        tema: { bem: { estilo: 'Crescendo: um Truque puxa o outro.', poe: ['musPaulo', 'musMicrofonia', 'bandaVinil'], tira: ['bandaPedroParede'] },
          mal: { estilo: 'Um, dois, um, dois: tudo em dobro.', poe: ['bandaMedley', 'musPassagem'], tira: ['musCaique'] } },
        reforco: { bem: [], mal: ['musVenancio'] }, maoInicial: { bem: ['musPassagem'], mal: ['musPassagem'] }, paciencia: { mal: 1000 }, regra: 'Todo mundo veio passar o som: os dois lados começam com Passagem de Som na mão, além das 5 cartas. O mal começa com 1000 de Paciência a mais (chegou primeiro).' },
      bem: { vai: 'camarim', ganha: { bem: ['musPaulo'] }, texto: 'O Paulo chega, pede desculpa e liga o cabo certo. No cabo errado estava {vilao}, cantando para o estacionamento. Sobra uma saída: a porta do camarim, que tem chave por dentro.' },
      mal: { vai: 'bar', ganha: { mal: ['bandaMedley'] }, texto: '{Vilao} passa o som, repassa e passa a ferro. Quando acaba, já é noite, e o dono da casa manda a banda esperar no bar da esquina. {vilao} vai na frente: bar tem palco, e palco é palco.' },
    },
    van: {
      n: 2, cenario: 'musica-van', titulo: 'A Van da Turnê', arte: 'carta-musica-milena-van', campo: null,
      abertura: [
        'A van da turnê tem nove lugares, onze pessoas, uma bateria montada e o ar quebrado. A Milena dirige. {vilao} canta em pé, segurando no banco, desde que saíram da garagem.',
        'Na terceira hora do {C:segundo movimento|V:mesmo refrão}, {heroi} pede para parar no posto. Não para ir ao banheiro. É para resolver isso antes da próxima curva.',
      ],
      falas: { bem: 'Ou você para de cantar, ou eu desço no acostamento.', mal: 'A estrada é longa, e o repertório também.' },
      duelo: { evento: { fx: 'malas', nome: 'A Van Fez a Curva', ico: '🎒', cada: 3, texto: 'As mochilas trocaram de dono: cada um passa 1 carta da mão, sorteada, para o outro.' }, objetivos: ['rapido', 'direto'],
        tema: { bem: { estilo: 'Pé na estrada: ataca por fora e não perde ninguém.', poe: ['bandaMilenaVan', 'bandaCarona', 'musRoadies'], tira: ['bandaPedroParede'] },
          mal: { estilo: 'Sem parada: cansa e cobra a viagem.', poe: ['bandaFilaBanheiro', 'bandaRodape'], tira: ['musVenancio'] } },
        reforco: { bem: ['bandaMilenaVan'], mal: [] }, plateia: { n: 1, lado: 'mal' }, regra: 'O banco de trás já decorou o refrão: a plateia começa 1 passo do lado do mal.' },
      bem: { vai: 'bar', ganha: { bem: ['bandaMilenaVan'] }, texto: 'A Milena freia, e o microfone rola até o pé de {heroi}. Em silêncio, a van chega duas horas antes. Dá tempo de jantar no Bar da Tia Rosely. {vilao} chega de carona, com fome e com outro microfone.' },
      mal: { vai: 'gravadora', ganha: { mal: ['bandaFilaBanheiro'] }, texto: 'Um carro preto emparelha com a van. Abre o vidro, e é o Good End, dono da maior gravadora da estrada: ouviu tudo pela janela e quer contrato. {vilao} já está passando de um carro para o outro.' },
    },
    // ---------- capítulo 3 ----------
    camarim: {
      n: 3, cenario: 'musica-camarim', titulo: 'O Camarim', arte: 'carta-musica-gata-mae', campo: null,
      abertura: [
        '{Vilao} se trancou no camarim com o microfone e uma lista de exigências: {C:quarenta estantes de partitura, um cravo afinado e silêncio|V:quarenta toalhas brancas, um ventilador só para o cabelo e aplauso}.',
        'A Gata Mãe ocupa a única cadeira. O Heitor guarda a porta, conferindo a lista. {heroi} não está na lista. {heroi} entra pela janela, em cima da mesa de frutas.',
      ],
      falas: { bem: 'Acabou o faniquito. Tem gente esperando lá fora.', mal: 'Bate antes de entrar. Eu estou me concentrando.' },
      duelo: { comeca: 200, evento: { fx: 'retoque', nome: 'O Retoque da Maquiagem', ico: '💄', cada: 3, texto: 'Pausa para o pó. Cada lado recupera 200 de Paciência por Personagem de cara para cima no campo (no mínimo 200).' }, objetivos: ['chefe', 'folga'],
        tema: { bem: { estilo: 'Entrada pela janela: campo cheio e coro.', poe: ['bandaAutografos', 'musGataMae', 'bandaCoro'], tira: ['bandaPedroBaqueta'] },
          mal: { estilo: 'Só com o nome na lista: enfraquece quem entra.', poe: ['bandaHeitorLista', 'bandaPlayback', 'musHeitor'], tira: ['musVizinho'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { mal: ['bandaHeitorLista'], bem: ['musGataMae'] }, regra: 'O Heitor já começa no campo do mal, na porta. A Gata Mãe começa no campo do bem: gostou das frutas.' },
      bem: { vai: 'palco', ganha: { bem: ['musGataMae'] }, texto: 'A Gata Mãe levanta, espreguiça e senta em cima do microfone. {vilao} pede, implora e oferece sachê. {heroi} coça a orelha certa. Agora é só subir a escada: o Palco Principal está logo ali.' },
      mal: { vai: 'apagao', ganha: { mal: ['musHeitor'] }, texto: '{Vilao} liga ao mesmo tempo {C:o cravo elétrico, as quarenta luminárias|V:o ventilador, as quarenta luzes do espelho} e o secador. O prédio inteiro faz "tuf". Quando a plateia entra, está tudo no escuro, e {vilao} acha até melhor.' },
    },
    bar: {
      n: 3, cenario: 'musica-bar', titulo: 'O Bar da Tia Rosely', arte: 'carta-musica-tia-rosely', campo: null,
      abertura: [
        'O Bar da Tia Rosely tem seis mesas, um palquinho de caixote e uma regra: quem canta não paga o couvert, e quem canta demais paga o de todo mundo.',
        '{vilao} está no caixote desde o pôr do sol. O Tio Zenê já vendeu o mesmo lugar três vezes. {heroi} pede um caldo, espera esfriar e sobe no caixote também. Cabe um e meio.',
      ],
      falas: { bem: 'Desce daí. O caldo está na mesa.', mal: 'Eu desço quando pararem de pedir. E eu não paro de pedir.' },
      duelo: { evento: { fx: 'comanda', nome: 'A Comanda Chegou', ico: '🧾', cada: 3, texto: 'A Tia Rosely cobra por cabeça: cada lado perde 150 de Paciência por Personagem que tem no campo.' }, objetivos: ['bis', 'folga'],
        tema: { bem: { estilo: 'Conta dividida: cura e poucos na mesa.', poe: ['musRosely', 'musLanche', 'bandaVirnaBanquinho'], tira: ['musRoadies'] },
          mal: { estilo: 'Couvert artístico: cobra de todo lado.', poe: ['musZene', 'bandaIngresso', 'bandaDireitos'], tira: ['musAmora'] } },
        reforco: { bem: [], mal: [] }, campoInicial: { bem: ['musRosely'], mal: ['musCaique'] }, regra: 'A Tia Rosely já começa no campo do bem. O Caíque começa no do mal, sofrendo na mesa do canto.' },
      bem: { vai: 'palco', ganha: { bem: ['musRosely'] }, texto: 'A Tia Rosely entrega a comanda para {vilao}: dezessete couverts e uma cadeira. Enquanto {vilao} procura a carteira, {heroi} atravessa a rua. O Palco Principal já está de luz acesa.' },
      mal: { vai: 'condominio', ganha: { mal: ['musZene'] }, texto: '{Vilao} não sai do bar: leva o bar junto. O caixote, as seis mesas e a caixa de som vão parar no pátio do prédio, embaixo de quarenta janelas. São onze da noite. Uma luz acende no terceiro andar.' },
    },
    gravadora: {
      n: 3, cenario: 'musica-gravadora', titulo: 'A Gravadora do Good End', arte: 'carta-musica-good-end', campo: null,
      abertura: [
        'A Gravadora do Good End tem discos de ouro até no banheiro. Na mesa de reunião, um contrato de oitenta páginas dá a {vilao} o direito de cantar para sempre. A banda aparece na página setenta e nove, como "outros".',
        'Good End oferece a caneta. {heroi} abre a porta do estúdio com o quadril, porque as mãos estão ocupadas com o amplificador.',
      ],
      falas: { bem: 'Lê a página setenta e nove antes de assinar.', mal: 'Eu já li. Eu escrevi a setenta e nove.' },
      duelo: { evento: { fx: 'contrato', nome: 'Assina Aqui, Por Favor', ico: '🖋️', cada: 3, texto: 'O Good End oferece 3 opções para cada um: veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' }, objetivos: ['golpeao', 'habilidade'],
        tema: { bem: { estilo: 'Banda independente: recupera e repete.', poe: ['bandaVinil', 'musBis', 'bandaAcustico'], tira: ['bandaMilenaVan'] },
          mal: { estilo: 'Letra miúda: anula, cobra e regrava o que é seu.', poe: ['musGoodEnd', 'bandaRemix', 'bandaDireitos'], tira: ['musVizinho', 'musCaique'] } },
        reforco: { bem: ['bandaAcustico'], mal: [] }, regra: 'O contrato está na mesa, já com uma caneta do lado. O bem trouxe a Versão Acústica no baralho.' },
      bem: { vai: 'apagao', ganha: { bem: ['bandaAcustico'] }, texto: '{Heroi} liga o amplificador na única tomada da sala, e a mesa de som, os discos de ouro e o quarteirão inteiro apagam juntos. No escuro ninguém assina nada. Mas o show é daqui a dez minutos.' },
      mal: { vai: 'condominio', ganha: { mal: ['musGoodEnd'] }, texto: 'Contrato assinado. A primeira turnê é no prédio do próprio Good End, no pátio, às onze da noite, com transmissão ao vivo. Ninguém avisou o síndico.' },
    },
    // ---------- capítulo 4 ----------
    palco: {
      n: 4, cenario: 'musica-palco', final: true, titulo: 'O Palco Principal', arte: 'lugar-musica-palco', campo: null,
      abertura: [
        'O Palco Principal, enfim. A praça está cheia até o coreto, a Tia Rejane trouxe o cartaz e a Dona Lucymar filma tudo com o dedo na frente. No telão, o relógio do alvará: cabe uma música.',
        'As cortinas abrem e tem dois no microfone. {vilao} segura de um lado, {heroi} segura do outro. A banda olha, a plateia prende a respiração, e o Pedro, por hábito, conta até quatro.',
      ],
      falas: { bem: 'Uma música. A certa. Vamos?', mal: 'Boa noite, Russas! {C:Peço que desliguem os celulares até amanhã.|V:Quem aí não tem hora para voltar?}' },
      duelo: { comeca: 1500, evento: { fx: 'raul', nome: 'Alguém Gritou "Toca Raul!"', ico: '🗣️', cada: 3, texto: 'A praça inteira se animou: a plateia anda 2 passos para o lado de quem está com menos Paciência.' }, objetivos: ['plateia', 'sincro'],
        tema: { bem: { estilo: 'A música certa: a banda completa e a plateia junto.', poe: ['musPalco', 'bandaCoro', 'musPlacido'], tira: ['bandaPedroParede'] },
          mal: { estilo: 'O show não pode parar: um golpe atrás do outro.', poe: ['musPalco', 'bandaMedley', 'musMicrofonia'], tira: ['musAmora'] } },
        reforco: { bem: [], mal: ['musVenancio'] }, paciencia: { mal: 1000 }, regra: 'Casa cheia: a plateia começa no meio. O mal começa com 1000 de Paciência a mais (já estava com o microfone).' },
      bem: { fim: 'musicaCerta' },
      mal: { fim: 'showSemFim' },
    },
    apagao: {
      n: 4, cenario: 'musica-apagao', final: true, titulo: 'Acabou a Luz', arte: 'carta-musica-acabou-luz', campo: null,
      abertura: [
        'Acabou a luz na praça, no palco e em mais três bairros. Mil pessoas acendem a lanterna do celular. Fica tão bonito que ninguém vai embora.',
        'No meio do escuro, a voz de {vilao}: "{C:Isto me lembra o segundo movimento, que é todo no escuro|V:Melhor assim, agora só se ouve a minha voz}." {heroi} senta na beira do palco, sem tomada e sem medo, e começa a tocar baixinho.',
      ],
      falas: { bem: 'Sem luz, sem som e sem desculpa. Do jeito que começou.', mal: 'Quem precisa de energia? Eu tenho fôlego.' },
      duelo: { evento: { fx: 'apagao', nome: 'Apagou de Novo', ico: '🔦', cada: 3, texto: 'A luz volta por um segundo e some. Todos os Personagens do campo (menos as fichas) viram para baixo, em defesa.' }, objetivos: ['habilidade', 'direto'],
        tema: { bem: { estilo: 'Voz e violão: cura e efeito de quem vira.', poe: ['bandaVirnaBanquinho', 'bandaCarlosOuvido', 'bandaAcustico'], tira: ['bandaMilenaVan'] },
          mal: { estilo: 'No escuro: esconde, vira e derruba a mão.', poe: ['bandaAmoraPiano', 'musAcabouLuz', 'bandaFumaca'], tira: ['musVenancio'] } },
        reforco: { bem: ['bandaCoro'], mal: [] }, paciencia: { mal: 500 }, regra: 'As lanternas estão acesas para os dois: a plateia começa no meio. O mal começa com 500 de Paciência a mais (não precisa de tomada).' },
      bem: { fim: 'lanternas' },
      mal: { fim: 'aCapela' },
    },
    condominio: {
      n: 4, cenario: 'musica-condominio', final: true, titulo: 'A Reunião de Condomínio', arte: 'carta-musica-sindico', campo: null,
      abertura: [
        'Pátio do prédio, onze e meia da noite. {Vilao} canta em cima da mesa de pingue-pongue, com quarenta janelas acesas em volta. Metade quer dormir. A outra metade está pedindo mais uma.',
        'O síndico desce de roupão e convoca uma reunião extraordinária ali mesmo, com ata. Item único: o barulho. {heroi} levanta a mão e pede a palavra. Vem com a banda inteira, de pantufa.',
      ],
      falas: { bem: 'Senhor síndico, eu trouxe uma proposta. É curta e tem refrão.', mal: 'Eu tenho procuração de vinte apartamentos e um solo.' },
      duelo: { comeca: 1500, evento: { fx: 'sindico', nome: 'O Síndico de Roupão', ico: '🩴', cada: 3, texto: 'Depois das dez, não! Quem está com a plateia do seu lado perde 300 de Paciência por passo, e ela volta para o meio. Se ela já está no meio, cada um perde 200.' }, objetivos: ['plateia', 'rapido'],
        tema: { bem: { estilo: 'De pantufa: protege, volta e fala baixo.', poe: ['bandaProtetor', 'bandaCarona', 'musLucymar'], tira: ['bandaMilenaVan'] },
          mal: { estilo: 'Abaixo-assinado: anula, cala e multa.', poe: ['musSindico', 'bandaRodape', 'musBibia'], tira: ['musVizinho'] } },
        reforco: { bem: ['musCarlotinho', 'bandaProtetor'], mal: ['musSindico'] }, plateia: { n: 1, lado: 'mal' }, paciencia: { mal: 500 }, regra: 'Vinte janelas já estão com o mal: a plateia começa 1 passo do lado dele, e ele tem 500 de Paciência a mais. Cuidado: quem tem a plateia paga a multa.' },
      bem: { fim: 'ata' },
      mal: { fim: 'serenata' },
    },
  },
  finais: {
    musicaCerta: { titulo: 'A Música Certa', arte: 'lugar-musica-palco', texto: '{Heroi} canta a primeira linha, e a praça responde a segunda. São três minutos e quarenta. No último acorde, {vilao} já está no coro, desafinando de emoção. O relógio do alvará para em zero, o Pedro joga a baqueta para cima e, pela primeira vez na turnê, pega. Na van, todo mundo dorme antes da rotatória. Final feliz.' },
    showSemFim: { titulo: '{C:A Suíte de Quatro Horas|V:O Décimo Primeiro Bis}', arte: 'carta-musica-carlos-orquestra', texto: '{Vilao} não solta o microfone. {C:No terceiro movimento, a plateia trouxe travesseiro. No quarto, café.|V:No sexto bis, a plateia trouxe cadeira. No nono, café.} Quando o sol nasce, sobram a Tia Rejane, o cartaz e um cachorro. Os três aplaudem de pé. {heroi} anota a data da revanche no verso da setlist, no único cantinho que sobrou.' },
    lanternas: { titulo: 'Mil Lanternas', arte: 'carta-musica-acabou-luz', texto: 'Sem microfone para disputar, não sobra briga. {Heroi} toca, mil pessoas cantam baixinho, e {vilao} senta do lado e faz a segunda voz. Quando a luz volta, a música acabou de acabar. Alguém pede mais uma. {vilao} olha para {heroi}, pensa bem e responde: "Outro dia."' },
    aCapela: { titulo: 'O Show no Escuro', arte: 'carta-musica-caique', texto: '{Vilao} canta sem luz até a bateria do último celular acabar. A companhia elétrica pede desculpa e, por educação, espera a música terminar para religar. Não termina. {heroi} volta para casa de vela na mão, assobiando o refrão, o que dá muita raiva.' },
    ata: { titulo: 'Aprovado por Unanimidade', arte: 'carta-musica-sindico', texto: 'Está na ata: uma música, das dez às dez e quatro, todo domingo, no pátio. {Heroi} toca a primeira ali mesmo, de pantufa. O síndico, emocionado, revela que já foi vocalista. {vilao} é eleito diretor cultural do prédio e passa a mandar em um mural de cortiça. Está felicíssimo {C:com o cargo|V:com o crachá}.' },
    serenata: { titulo: 'O Prédio Inteiro Canta', arte: 'carta-musica-vizinho', texto: 'Quarenta apartamentos votam, e dá vinte e um a dezenove pelo barulho. {Vilao} ganha um palco no pátio, holofote no playground e uma vaga de garagem para o ego. {heroi} se muda para o prédio ao lado. Dá para ouvir de lá também.' },
  },
};
window.CAMPANHAS.musica.montar = window.montarBaralho;
