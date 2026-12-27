/* Duelo em Família · cartas do Modo História, campanha 3 ("Só Mais Uma", a turnê da banda da família) · v178
   Regra da campanha: a Plateia (motor.js, S.plateia). Cada Truque e cada golpe puxa a plateia; toda do seu lado, ela dá um bis.
   - Bem (A Banda): toca a música certa, chama a plateia para cantar, protege e volta do Cemitério.
   - Mal (O Show Sem Fim): alonga, cobra, cala e repete.
   Estas cartas também entram nos duelos online e contra os robôs. Lá não existe Plateia: vale o que está em foraDaHistoria (no fim).
   A arte de cada carta está em "foto"; o 2º nome da lista é a arte que entra enquanto a dela não chega. */
Object.assign(window.CARTAS, {
  // ---------- os vilões ----------
  bandaCarlosSuite: { mundo: 'musica', historia: true, nome: 'Carlos, o Maestro da Suíte sem Fim', tipo: 'parente', nivel: 7, atk: 2500, def: 2200, attr: 'estudo', papel: 'O Vilão', arte: '🎼', foto: ['carta-musica-carlos-suite', 'carta-musica-carlos-orquestra'],
    hab: [{ quando: 'entrar', fx: 'plateia', n: 2, texto: 'Ao entrar: pediu silêncio com a batuta. Puxe a plateia 2 passos.' }, { quando: 'turno', fx: 'danoTodos', n: 300, texto: 'No começo do seu turno: "e agora, o próximo movimento". O adversário perde 300 de Paciência.' }],
    sabor: 'A suíte tem quatro horas. O intervalo tem partitura própria.' },
  bandaVirnaEncore: { mundo: 'musica', historia: true, nome: 'Virna, a Diva do Bis Eterno', tipo: 'parente', nivel: 7, atk: 2400, def: 2400, attr: 'amor', papel: 'A Vilã', arte: '👑', foto: ['carta-musica-virna-encore', 'carta-musica-virna-bis'],
    hab: [{ quando: 'sempre', fx: 'palmas', n: 200, texto: 'Ganha 200 de ATQ por passo da plateia do seu lado.' }, { quando: 'ativar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Uma vez por turno: "sai da minha luz". 1 Personagem do adversário vira para baixo, em defesa.' }],
    sabor: 'Já se despediu do público onze vezes. Hoje.' },
  bandaCarlosPartitura: { mundo: 'musica', historia: true, nome: 'Carlos, o Revisor de Partituras', tipo: 'parente', nivel: 4, atk: 1700, def: 1400, attr: 'estudo', papel: 'O Show Sem Fim', arte: '📝', foto: ['carta-musica-carlos-partitura', 'carta-musica-carlos-maestro'],
    hab: { quando: 'entrar', fx: 'descartarAdv', n: 1, texto: 'Ao entrar: "isso aqui está em outro tom". O adversário descarta 1 carta da mão, sorteada.' },
    sabor: 'Corrigiu o "Parabéns pra Você". De caneta vermelha.' },
  bandaVirnaMicrofone: { mundo: 'musica', historia: true, nome: 'Virna, Dona do Microfone', tipo: 'parente', nivel: 4, atk: 1600, def: 1600, attr: 'amor', papel: 'O Show Sem Fim', arte: '🎙️', foto: ['carta-musica-virna-microfone', 'carta-musica-virna-vocal'],
    hab: { quando: 'entrar', fx: 'plateia', n: 1, mais: { fx: 'curar', n: 500 }, texto: 'Ao entrar: "mais uma?". Puxe a plateia 1 passo e recupere 500 de Paciência.' },
    sabor: 'O microfone tem fio de vinte metros. Ela já deu a volta no quarteirão.' },
  bandaHeitorLista: { mundo: 'musica', historia: true, nome: 'Heitor, com a Lista de Convidados', tipo: 'parente', nivel: 4, atk: 1500, def: 1800, attr: 'familia', papel: 'O Show Sem Fim', arte: '📋', foto: ['carta-musica-heitor-lista', 'carta-musica-heitor'],
    hab: { quando: 'rapido', gatilho: 'invocacao', fx: 'enfraquecerInvocado', n: 600, texto: 'Efeito rápido (1 vez por turno): quando o adversário invocar um Personagem, ele não acha o nome na lista. Quem entrou perde 600 de ATQ até o fim do turno.' },
    sabor: '"Com H ou sem H?" A fila andou meio metro em uma hora.' },
  bandaBibiaCritica: { mundo: 'musica', historia: true, nome: 'Tia Bibia, a Crítica Musical', tipo: 'parente', nivel: 3, atk: 1000, def: 1500, attr: 'familia', papel: 'O Show Sem Fim', arte: '🖊️', foto: ['carta-musica-bibia-critica', 'carta-musica-tia-bibia'],
    hab: { quando: 'defender', fx: 'enfraquecerAtacante', n: 600, texto: 'Quando for atacada em defesa: "achei fraquinho". Quem atacou perde 600 de ATQ.' },
    sabor: 'Deu nota sete. Para o Beethoven.' },
  bandaAmoraPiano: { mundo: 'musica', historia: true, nome: 'Amora, Passeando no Piano', tipo: 'parente', nivel: 2, atk: 700, def: 1000, attr: 'bicho', papel: 'O Show Sem Fim', arte: '🎹', foto: ['carta-musica-amora-piano', 'carta-musica-amora'],
    hab: { quando: 'virar', fx: 'descartarAdv', n: 1, texto: 'Ao ser virada: pisou em todas as teclas. O adversário descarta 1 carta da mão, sorteada.' },
    sabor: 'O crítico chamou de "jazz experimental".' },
  // ---------- a banda ----------
  bandaCarlosOuvido: { mundo: 'musica', historia: true, nome: 'Carlos, que Tirou de Ouvido', tipo: 'parente', nivel: 3, atk: 1300, def: 1300, attr: 'estudo', papel: 'A Banda', arte: '🎸', foto: ['carta-musica-carlos-ouvido', 'carta-musica-carlos-maestro'],
    hab: { quando: 'entrar', fx: 'espiarTopo', n: 3, texto: 'Ao entrar: achou a música em três tentativas. Veja as 3 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' },
    sabor: 'São três acordes. Ele explicou por quarenta minutos.' },
  bandaVirnaBanquinho: { mundo: 'musica', historia: true, nome: 'Virna, de Banquinho e Voz', tipo: 'parente', nivel: 3, atk: 1000, def: 1700, attr: 'amor', papel: 'A Banda', arte: '🪑', foto: ['carta-musica-virna-banquinho', 'carta-musica-virna-vocal'],
    hab: { quando: 'turno', fx: 'curar', n: 300, texto: 'No começo do seu turno: uma baixinha, só com voz. Recupere 300 de Paciência.' },
    sabor: 'Até o garçom parou para ouvir.' },
  bandaPedroParede: { mundo: 'musica', historia: true, nome: 'Pedro, a Parede de Amplificadores', tipo: 'parente', nivel: 4, atk: 1000, def: 2200, attr: 'resenha', papel: 'A Banda', arte: '🔊', foto: ['carta-musica-pedro-parede', 'carta-musica-pedro-bateria'],
    hab: { quando: 'sempre', fx: 'provoca', texto: 'Enquanto ele estiver para cima, o adversário só pode atacar o Pedro.' },
    sabor: 'Carregou doze caixas. Dormiu encostado na décima terceira.' },
  bandaPedroBaqueta: { mundo: 'musica', historia: true, nome: 'Pedro, Atrás da Baqueta', tipo: 'parente', nivel: 3, atk: 1500, def: 900, attr: 'resenha', papel: 'A Banda', arte: '🥢', foto: ['carta-musica-pedro-baqueta', 'carta-musica-pedro-solo'],
    hab: { quando: 'causou', fx: 'comprar', n: 1, texto: 'Quando ele tira Paciência em batalha: a baqueta voltou. Compre 1 carta.' },
    sabor: 'Girou a baqueta no dedo. Ela girou para a fila F.' },
  bandaMilenaVan: { mundo: 'musica', historia: true, nome: 'Milena, no Volante da Van', tipo: 'parente', nivel: 4, atk: 1600, def: 1100, attr: 'bicho', papel: 'A Banda', arte: '🚐', foto: ['carta-musica-milena-van', 'carta-musica-milena-guitarra'],
    hab: { quando: 'sempre', fx: 'atacaDireto', texto: 'Foi pelo acostamento: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).' },
    sabor: 'O show era às nove. Chegaram às sete, sem um retrovisor.' },
  // ---------- Truques ----------
  bandaUltima: { mundo: 'musica', historia: true, nome: 'A Última Música', tipo: 'truque', sub: 'normal', arte: '🌟', foto: ['carta-musica-ultima', 'lugar-musica-palco'], fx: 'buffTodos', n: 300, crescendo: 100, mais: { fx: 'curar', n: 300 },
    efeito: 'Seus Personagens ganham 300 de ATQ até o fim do turno e você recupera 300 de Paciência. Crescendo: +100 em cada um por Truque que você já ativou neste turno.', sabor: 'Dessa vez é a última mesmo. Todo mundo jurou.' },
  bandaCoro: { mundo: 'musica', historia: true, nome: 'Canta Comigo!', tipo: 'truque', sub: 'normal', arte: '🙌', foto: ['carta-musica-coro', 'carta-sincro-mus-grade'], fx: 'plateia', n: 1, mais: { fx: 'comprar', n: 1 },
    efeito: 'Puxe a plateia 1 passo (além do passo deste Truque) e compre 1 carta.', sabor: 'Ninguém sabia a letra. Cantaram o "ô ô ô" com muita emoção.' },
  bandaContagem: { mundo: 'musica', historia: true, nome: 'Um, Dois, Três e...', tipo: 'truque', sub: 'normal', arte: '🥁', foto: ['carta-musica-contagem', 'carta-musica-pedro-bateria'], fx: 'chamarIguais',
    efeito: 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', sabor: 'Cada um entrou num número diferente.' },
  bandaAcustico: { mundo: 'musica', historia: true, nome: 'Versão Acústica', tipo: 'truque', sub: 'normal', arte: '🪕', foto: ['carta-musica-acustico', 'lugar-musica-garagem'], fx: 'esquecer', alvo: 'parenteAdv', n: 400,
    efeito: 'Tire da tomada 1 Personagem do adversário: ele fica sem efeito enquanto estiver no campo e perde 400 de ATQ até o fim do turno.', sabor: 'Sem pedal, sem caixa e sem coragem.' },
  bandaProtetor: { mundo: 'musica', historia: true, nome: 'Protetor de Ouvido', tipo: 'truque', sub: 'rapida', gatilho: 'ataque', arte: '👂', foto: ['carta-musica-protetor', 'carta-musica-vizinho'], fx: 'blindar',
    efeito: 'Rápido (dá para usar quando te atacarem): neste turno, seus Personagens não vão para o Cemitério, nem em batalha nem por efeito.', sabor: '"O quê?" "Eu disse que funciona!" "O QUÊ?"' },
  bandaAutografos: { mundo: 'musica', historia: true, nome: 'A Fila do Autógrafo', tipo: 'truque', sub: 'normal', arte: '🖋️', foto: ['carta-musica-autografos', 'carta-musica-tia-rejane'], fx: 'fichas', qualFicha: 'fa', n: 2,
    efeito: 'Entram no seu campo 2 fichas Fã da Fila (1 estrela, ATQ 500, DEF 800), em defesa. Servem de sacrifício.', sabor: 'A caneta acabou no terceiro. A fila, não.' },
  bandaVinil: { mundo: 'musica', historia: true, nome: 'O Vinil Riscado', tipo: 'truque', sub: 'normal', arte: '💿', foto: ['carta-musica-vinil', 'carta-musica-setlist'], fx: 'recuperarTruque',
    efeito: 'Escolha 1 Truque do seu Cemitério (menos outro Vinil) e ponha na mão.', sabor: 'Repete, pete, pete, pete o refrão.' },
  bandaFumaca: { mundo: 'musica', historia: true, nome: 'A Máquina de Fumaça', tipo: 'truque', sub: 'normal', arte: '🌫️', foto: ['carta-musica-fumaca', 'carta-musica-roadies'], fx: 'semBatalha',
    efeito: 'No próximo turno do adversário, ninguém dele ataca.', sabor: 'O botão emperrou. O guitarrista ainda não foi encontrado.' },
  bandaMedley: { mundo: 'musica', historia: true, nome: 'O Medley que Não Acaba', tipo: 'truque', sub: 'normal', arte: '🔁', foto: ['carta-musica-medley', 'carta-musica-pedro-solo'], fx: 'bis', alvo: 'parenteMeu',
    efeito: '1 Personagem seu pode atacar duas vezes neste turno.', sabor: 'Emendou uma na outra. E a outra na primeira.' },
  bandaRodape: { mundo: 'musica', historia: true, nome: 'A Nota de Rodapé da Partitura', tipo: 'truque', sub: 'normal', arte: '📜', foto: ['carta-musica-rodape', 'carta-musica-carlos-orquestra'], fx: 'calar',
    efeito: 'No próximo turno, o adversário não pode usar Truques.', sabor: '"Ver compasso 812. Se chegar lá."' },
  bandaIngresso: { mundo: 'musica', historia: true, nome: 'Ingresso a Preço de Ouro', tipo: 'truque', sub: 'normal', arte: '🎫', foto: ['carta-musica-ingresso', 'carta-musica-tio-zene'], fx: 'cobranca', n: 200,
    efeito: 'O adversário perde 200 de Paciência para cada carta na mão dele.', sabor: 'Taxa de conveniência, taxa da taxa e meia-entrada pela metade do palco.' },
  bandaRemix: { mundo: 'musica', historia: true, nome: 'Remix sem Autorização', tipo: 'truque', sub: 'normal', arte: '🎛️', foto: ['carta-musica-remix', 'carta-musica-venancio'], fx: 'roubarCemiterio', nivelMax: 6,
    efeito: 'Invocação Especial: traga para o seu campo o Personagem mais forte (até 6 estrelas) do Cemitério do adversário.', sabor: 'É a mesma música, mas com um "tunts" embaixo.' },
  // ---------- Indiretas ----------
  bandaCorda: { mundo: 'musica', historia: true, nome: 'A Corda Arrebentou', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🎸', foto: ['carta-musica-corda', 'carta-musica-guitarra'], fx: 'prender',
    efeito: 'Quando o adversário atacar: o ataque para, e quem atacou fica trocando a corda (preso) até o fim do próximo turno dele.', sabor: 'A sobressalente também era a mi.' },
  bandaMosh: { mundo: 'musica', historia: true, nome: 'A Plateia Jogou de Volta', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🤘', foto: ['carta-musica-mosh', 'carta-musica-milena-mosh'], fx: 'desviarAtaque',
    efeito: 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', sabor: 'Pulou na plateia. A plateia não aceitou devolução. Aceitou arremesso.' },
  bandaCarona: { mundo: 'musica', historia: true, nome: 'Cabe Mais Um na Van', tipo: 'indireta', sub: 'normal', gatilho: 'destruido', arte: '🚐', foto: ['carta-musica-carona', 'carta-musica-roadies'], fx: 'voltaJa',
    efeito: 'Quando um Personagem seu for para o Cemitério: ele volta para o campo e fica até o fim do seu próximo turno.', sabor: 'Foi no colo da caixa de som.' },
  bandaPlayback: { mundo: 'musica', historia: true, nome: 'Era Playback!', tipo: 'indireta', sub: 'normal', gatilho: 'invocacao', arte: '😶', foto: ['carta-musica-playback', 'carta-musica-acabou-luz'], fx: 'meiaForca', minAtk: 1500,
    efeito: 'Quando o adversário invocar um Personagem de ATQ 1500 ou mais: descobriram o playback. Ele fica com metade do ATQ e da DEF.', sabor: 'O microfone caiu. A voz continuou.' },
  bandaCortina: { mundo: 'musica', historia: true, nome: 'Fecha a Cortina!', tipo: 'indireta', sub: 'normal', gatilho: 'ataque', arte: '🎭', foto: ['carta-musica-cortina', 'lugar-musica-palco'], fx: 'encerrarBatalha', mais: { fx: 'comprar', n: 1 },
    efeito: 'Quando o adversário atacar: a cortina desce. O ataque para, a Batalha dele acaba e você compra 1 carta.', sabor: 'Prendeu a peruca do vocalista. Aplaudiram de pé.' },
  bandaDireitos: { mundo: 'musica', historia: true, nome: 'Direitos Autorais', tipo: 'indireta', sub: 'normal', gatilho: 'ativacao', arte: '©️', foto: ['carta-musica-direitos', 'carta-musica-good-end'], fx: 'cheque', n: 1000,
    efeito: 'Quando o adversário ativar um Truque: ou ele paga 1000 de Paciência, ou o Truque é anulado.', sabor: 'O assobio também está registrado.' },
  bandaVaia: { mundo: 'musica', historia: true, nome: 'A Vaia Voltou', tipo: 'indireta', sub: 'normal', gatilho: 'dano', arte: '👎', foto: ['carta-musica-vaia', 'carta-musica-toca-raul'], fx: 'troco', n: 1500,
    efeito: 'Quando você perder Paciência: o adversário perde a mesma quantia (até 1500).', sabor: 'Vaiaram o show. O show vaiou de volta, afinado.' },
  bandaFilaBanheiro: { mundo: 'musica', historia: true, nome: 'A Fila do Banheiro', tipo: 'indireta', sub: 'continua', gatilho: 'ataque', arte: '🚻', foto: ['carta-musica-fila-banheiro', 'carta-musica-sindico'], fx: 'catraca', taxa: 300, prazo: 3,
    efeito: 'Quando o adversário atacar: fica no campo por 3 turnos dele. Cada ataque custa 300 de Paciência para quem ataca.', sabor: 'Perdeu três músicas e a dignidade.' },
});
window.FICHAS = Object.assign(window.FICHAS || {}, {
  fa: { mundo: 'musica', nome: 'Fã da Fila', nivel: 1, atk: 500, def: 800, attr: 'resenha', arte: '🙋', foto: ['carta-musica-fa', 'carta-musica-tia-rejane'], sabor: 'Está na fila desde terça. O show é no sábado.' },
});

/* Sincros da campanha 3 (dois Personagens seus com as mesmas estrelas; ver cartas-historia.js) */
Object.assign(window.SINCROS, {
  sincBandaCompleta: { mundo: 'musica', historia: true, lado: 'bem', nome: 'A Banda da Família, Completa', tipo: 'parente', nivel: 4, atk: 2400, def: 2100, attr: 'familia', papel: 'Sincro', arte: '🎶', foto: ['carta-sincro-banda-completa', 'carta-sincro-mus-bis'],
    hab: { quando: 'entrar', fx: 'plateia', n: 2, mais: { fx: 'comprar', n: 1 }, texto: 'Ao entrar: os quatro no mesmo tom, pela primeira vez. Puxe a plateia 2 passos e compre 1 carta.' },
    sabor: 'Tocaram a mesma música. Ao mesmo tempo. Tem vídeo.' },
  sincBandaVan: { mundo: 'musica', historia: true, lado: 'bem', nome: 'O Coral do Banco de Trás', tipo: 'parente', nivel: 3, atk: 1900, def: 1900, attr: 'resenha', papel: 'Sincro', arte: '🚐', foto: ['carta-sincro-banda-van', 'carta-musica-roadies'],
    hab: { quando: 'entrar', fx: 'curar', n: 900, texto: 'Ao entrar: cantaram a viagem inteira. Recupere 900 de Paciência.' },
    sabor: 'Oito horas de estrada, um CD só.' },
  sincBandaFilarmonica: { mundo: 'musica', historia: true, lado: 'mal', nome: 'A Filarmônica das Quatro Horas', tipo: 'parente', nivel: 4, atk: 2500, def: 1800, attr: 'estudo', papel: 'Sincro', arte: '🎻', foto: ['carta-sincro-banda-filarmonica', 'carta-musica-carlos-orquestra'],
    hab: { quando: 'entrar', fx: 'semBatalha', texto: 'Ao entrar: ninguém levanta antes do fim do movimento. No próximo turno do adversário, ninguém dele ataca.' },
    sabor: 'O triângulo toca uma vez, na terceira hora. Ele não pode dormir.' },
  sincBandaFaClube: { mundo: 'musica', historia: true, lado: 'mal', nome: 'O Fã-Clube Inconformado', tipo: 'parente', nivel: 3, atk: 2000, def: 1600, attr: 'resenha', papel: 'Sincro', arte: '📢', foto: ['carta-sincro-banda-fa-clube', 'carta-sincro-mus-grade'],
    hab: { quando: 'entrar', fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: invadiram o palco atrás de lembrança. Mande 1 carta da fila de trás do adversário para o Cemitério.' },
    sabor: 'O show acabou? Quem decidiu isso?' },
});

/* fora da campanha da banda não existe Plateia: nos outros duelos, estas cartas fazem outra coisa com a mesma graça */
(() => {
  const F = (id, x) => { CARTAS[id].foraDaHistoria = x; };
  F('bandaCarlosSuite', { hab: [{ quando: 'entrar', fx: 'enfraquecerTodos', n: 400, texto: 'Ao entrar: pediu silêncio com a batuta. Os Personagens do adversário perdem 400 de ATQ até o fim do turno.' }, { quando: 'turno', fx: 'danoTodos', n: 300, texto: 'No começo do seu turno: "e agora, o próximo movimento". O adversário perde 300 de Paciência.' }] });
  F('bandaVirnaEncore', { hab: [{ quando: 'entrar', fx: 'recuperarTruque', texto: 'Ao entrar: "mais uma!". Escolha 1 Truque do seu Cemitério e ponha na mão.' }, { quando: 'ativar', fx: 'congelar', alvo: 'parenteAdv', texto: 'Uma vez por turno: "sai da minha luz". 1 Personagem do adversário vira para baixo, em defesa.' }] });
  F('bandaVirnaMicrofone', { hab: [{ quando: 'entrar', fx: 'curar', n: 800, texto: 'Ao entrar: "mais uma?". Recupere 800 de Paciência.' }] });
  F('bandaCoro', { fx: 'curar', n: 600, mais: { fx: 'comprar', n: 1 }, efeito: 'Todo mundo cantou junto: recupere 600 de Paciência e compre 1 carta.' });
})();
