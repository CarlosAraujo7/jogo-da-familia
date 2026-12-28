/* Duelo em Família · cartas do Modo História, campanha 5 ("O Bule Sem Fundo", na Vila Oculta do Cafezinho) · v181
   Esta era não tem regra própria: cada carta faz o que está escrito nela, na história e em todos os outros duelos.
   - Bem (O Time do Café Coado): força, atalho pelo alto e café para todo mundo.
   - Mal (O Clã da Meia-Noite): não dorme, espia a mão dos outros e conta as xícaras.
   As cartas "nin..." (cartas-temas.js) completam os baralhos. Em "foto", o 2º nome é a arte que entra enquanto a da carta não chega. */
(() => {
  const F = (a, b) => [`carta-ninja-${a}`, /^lugar-/.test(b) ? b : `carta-ninja-${b}`], base = { mundo: 'ninja', historia: true };
  const P = (nome, nivel, atk, def, attr, papel, arte, foto, reserva, hab, sabor, op) => ({ ...base, nome, tipo: 'parente', nivel, atk, def, attr, papel, arte, foto: F(foto, reserva), hab, sabor, ...op });
  const T = (nome, sub, arte, foto, reserva, fx, efeito, sabor, op) => ({ ...base, nome, tipo: 'truque', sub, arte, foto: F(foto, reserva), fx, efeito, sabor, ...op });
  const I = (nome, gatilho, arte, foto, reserva, fx, efeito, sabor, op) => ({ ...base, nome, tipo: 'indireta', sub: 'normal', gatilho, arte, foto: F(foto, reserva), fx, efeito, sabor, ...op });
  const MAL = 'O Clã da Meia-Noite', BEM = 'O Time do Café Coado';
  Object.assign(window.CARTAS, {
    // ---------- os vilões ----------
    vilaCarlosInsone: P('Carlos, o Ninja que Não Dorme', 7, 2900, 2300, 'estudo', 'O Vilão', '☕', 'carlos-insone', 'carlos-clones', [
      { quando: 'entrar', fx: 'fichas', qualFicha: 'clone', n: 2, texto: 'Ao entrar: um lê, dois viram a página. Entram no seu campo 2 fichas Clone do Carlos (1 estrela, ATQ 600, DEF 600), em defesa.' },
      { quando: 'turno', fx: 'danoTodos', n: 200, texto: 'No começo do seu turno: mais um capítulo em voz alta. O adversário perde 200 de Paciência.' }], 'Faltam só dois mil pergaminhos. Ele cochila no próximo.'),
    vilaVirnaXicaras: P('Virna, a Senhora das Xícaras', 7, 2800, 2600, 'amor', 'A Vilã', '🫖', 'virna-xicaras', 'virna-olho', [
      { quando: 'entrar', fx: 'enfraquecerTodos', n: 500, texto: 'Ao entrar: olhou para quem não devolveu. Os Personagens do adversário perdem 500 de ATQ até o fim do turno.' },
      { quando: 'ativar', fx: 'dano', n: 500, alvo: 'jogadorAdv', texto: 'Uma vez por turno: cobrou uma xícara. O adversário perde 500 de Paciência.' }], 'Emprestou doze. Voltaram três, e uma era de outra pessoa.'),
    vilaCarlosNoites: P('Carlos, na Terceira Garrafa Térmica', 4, 1800, 1200, 'estudo', MAL, '🥱', 'carlos-noites', 'carlos', { quando: 'causou', fx: 'comprar', n: 1, texto: 'Quando ele tira Paciência em batalha: aproveitou e leu mais uma página. Compre 1 carta.' }, 'Está ótimo. Só pisca um olho de cada vez.'),
    vilaVirnaInventario: P('Virna, Contando as Xícaras', 4, 1500, 1700, 'amor', MAL, '📋', 'virna-inventario', 'virna', { quando: 'entrar', fx: 'espiarMao', texto: 'Ao entrar: "deixa eu ver o que tem aí". Veja a mão do adversário e mande 1 carta dela para o fundo do baralho dele.' }, 'Conferiu o armário da vila inteira. Com a vila dormindo.'),
    vilaHeitorTelhado: P('Heitor, de Olho no Telhado', 4, 1700, 1600, 'familia', MAL, '🌘', 'heitor-telhado', 'heitor', { quando: 'rapido', gatilho: 'invocacao', fx: 'enfraquecerInvocado', n: 600, texto: 'Efeito rápido (1 vez por turno): quando o adversário invocar um Personagem, ele perde 600 de ATQ até o fim do turno.' }, 'Foi contratado para vigiar. Vigia melhor quem contratou.'),
    vilaCarlotinhoEspiao: P('Carlotinho, o Espião de Pelúcia', 2, 500, 1500, 'bicho', MAL, '🧸', 'carlotinho-espiao', 'carlotinho', { quando: 'virar', fx: 'descartarAdv', n: 1, texto: 'Ao ser virado: ouviu tudo da prateleira. O adversário descarta 1 carta da mão, sorteada.' }, 'Ninguém desconfia de quem não pisca.'),
    // ---------- os heróis ----------
    vilaCarlosMestre: P('Carlos, o Mestre do Coador', 7, 2800, 2500, 'estudo', 'O Herói', '🧑‍🏫', 'carlos-mestre', 'carlos', [
      { quando: 'entrar', fx: 'espiarTopo', n: 4, texto: 'Ao entrar: leu o fundo da xícara. Veja as 4 cartas do topo do seu baralho, fique com 1 e ponha as outras no fundo.' },
      { quando: 'sempre', fx: 'aura', atk: 300, texto: 'Aula prática: seus outros Personagens ganham 300 de ATQ.' }], 'Cinquenta anos de estudo. O segredo era a água não ferver.'),
    vilaVirnaBule: P('Virna, a Guardiã do Bule', 7, 2700, 2700, 'amor', 'A Heroína', '🫖', 'virna-bule', 'virna', [
      { quando: 'entrar', fx: 'curar', n: 1200, texto: 'Ao entrar: serviu todo mundo. Recupere 1200 de Paciência.' },
      { quando: 'ativar', fx: 'escudar', alvo: 'parenteMeu', texto: 'Uma vez por turno: ponha um escudo em 1 Personagem seu, que fica até o próximo ataque contra ele.' }], 'Nunca derramou uma gota. Já derramou gente.'),
    vilaCarlosSelos: P('Carlos, Decorando os Doze Selos', 3, 1300, 1300, 'estudo', BEM, '🤞', 'carlos-selos', 'carlos', { quando: 'entrar', fx: 'recuperarTruque', texto: 'Ao entrar: agora lembrou a ordem. Traga 1 Truque do seu Cemitério de volta para a mão.' }, 'No sétimo selo os dedos deram nó. Pediu ajuda com o cotovelo.'),
    vilaVirnaLanterna: P('Virna, Acendendo as Lanternas', 3, 1000, 1800, 'amor', BEM, '🏮', 'virna-lanterna', 'virna', { quando: 'turno', fx: 'curar', n: 300, texto: 'No começo do seu turno: acendeu mais uma. Recupere 300 de Paciência.' }, 'Quarenta e duas lanternas. Ela sabe qual é a que falha.'),
    vilaPedroTronco: P('Pedro, Contra o Tronco de Treino', 4, 1900, 1000, 'resenha', BEM, '🪵', 'pedro-tronco', 'pedro', { quando: 'sempre', fx: 'perfura', texto: 'Mão de martelo: quando ele ataca um Personagem em defesa, a força que sobra vira dano.' }, 'O tronco pediu para trocar de turma.'),
    vilaMilenaPipa: P('Milena, na Pipa Gigante', 4, 1600, 1400, 'bicho', BEM, '🪁', 'milena-pipa', 'milena', { quando: 'sempre', fx: 'atacaDireto', texto: 'Veio pelo alto: pode atacar direto mesmo com gente na frente (nesse caso, tira metade do ATQ dela).' }, 'Quem segura a linha é a lhama. Por enquanto.'),
    // ---------- Truques ----------
    vilaBule: T('O Bule Sem Fundo', 'normal', '🫖', 'bule', 'lamen', 'curar', 'Recupere 600 de Paciência e compre 1 carta.', 'Já serviu a vila inteira. Continua cheio e continua quente.', { n: 600, mais: { fx: 'comprar', n: 1 } }),
    vilaDobrado: T('Café Dobrado', 'normal', '☕', 'dobrado', 'folego', 'bis', '1 Personagem seu pode atacar duas vezes neste turno.', 'Piscou às nove da manhã. A próxima é na quinta.', { alvo: 'parenteMeu' }),
    vilaXicaraTrocada: T('Essa Xícara Era Minha', 'normal', '🍵', 'xicara-trocada', 'copiei', 'roubarCemiterio', 'Invocação Especial: o Personagem mais forte (até 6 estrelas) do Cemitério do adversário vem lutar por você.', 'Tinha o nome embaixo. Ninguém olha embaixo.', { nivelMax: 6 }),
    vilaVento: T('Vento na Varanda', 'rapida', '🍃', 'vento', 'telhados', 'destruirFundoAdv', 'Mande para o Cemitério até 2 cartas da fila de trás do adversário (primeiro as viradas).', 'Levou os segredos e uma toalha.', { n: 2 }),
    vilaPassagem: T('A Porta de Papel', 'normal', '🚪', 'porta-papel', 'barreira', 'devolver', 'Mande 1 Personagem do adversário de volta para a mão dele.', 'Era de correr. Ele empurrou.', { alvo: 'parenteAdv' }),
    vilaChamada: T('Chamada Oral', 'normal', '📣', 'chamada', 'lugar-ninja-treino', 'chamarIguais', 'Invocação Especial: traga do baralho 1 Personagem (até 4 estrelas) com as mesmas estrelas de um Personagem seu para cima. Bom para fazer Sincro.', 'Responderam "presente". Dois eram clones.'),
    vilaSilencio: T('Silêncio na Biblioteca de Pergaminhos', 'rapida', '🤫', 'silencio', 'pergaminho', 'calar', 'Rápido: o adversário não pode usar Truques no próximo turno dele (ou no resto deste, se for a vez dele).', 'O "shhh" foi mais alto que a conversa.', { gatilho: 'ativacao' }),
    // ---------- Indiretas ----------
    vilaTapete: I('O Tapete Escorregou', 'ataque', '🧶', 'tapete', 'armadilha', 'desviarAtaque', 'Quando o adversário atacar: o golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.', 'Atravessou a sala deitado. Chegou primeiro.'),
    vilaCafeRequentado: I('Café Requentado', 'cura', '😖', 'requentado', 'lamen', 'xarope', 'Quando o adversário recuperar Paciência: a cura vira dano. Ele perde essa quantia em vez de ganhar.', 'Era de terça. Hoje é domingo.'),
    vilaMesmaTecnica: I('Já Vi Essa Técnica', 'ativacao', '👀', 'mesma-tecnica', 'copiei', 'eco', 'Quando o adversário ativar um Truque: o mesmo efeito acontece para você também.', 'Anotou no guardanapo e fez igual.'),
    vilaSonoAcumulado: I('Sono Acumulado', 'fimTurno', '😴', 'sono', 'folego', 'cansar', 'No fim do turno do adversário: quem atacou vai para a defesa e fica preso até o fim do próximo turno dele.', 'Três semanas de sono chegaram juntas.'),
    vilaConvidado: I('Entra, Já Estava Coando', 'invocacao', '🙇', 'convidado', 'lugar-ninja-vila', 'trocarDono', 'Quando o adversário invocar um Personagem de ATQ 1500 ou mais: troque o seu Personagem mais fraco por ele.', 'Veio brigar. Ficou para o segundo bule.', { minAtk: 1500 }),
  });
  /* Sincros da campanha 5 (dois Personagens seus com as mesmas estrelas) */
  const S = (lado, nome, nivel, atk, def, attr, arte, foto, reserva, hab, sabor) => ({ ...base, lado, nome, tipo: 'parente', nivel, atk, def, attr, papel: 'Sincro', arte, foto: [`carta-sincro-ninja-vila-${foto}`, `carta-sincro-ninja-${reserva}`], hab, sabor });
  window.SINCROS = Object.assign(window.SINCROS || {}, {
    sincVilaDupla: S('bem', 'Pedro e Milena, Missão com Lanche', 4, 2500, 2000, 'resenha', '🍙', 'dupla', 'time', { quando: 'entrar', fx: 'buffTodos', n: 400, texto: 'Ao entrar: chegaram com fome. Seus Personagens ganham 400 de ATQ até o fim do turno.' }, 'A missão era sigilosa. O salgadinho fazia barulho.'),
    sincVilaCoador: S('bem', 'A Roda do Café Coado', 3, 1800, 2000, 'familia', '☕', 'coador', 'recuperacao', { quando: 'entrar', fx: 'curar', n: 900, texto: 'Ao entrar: tem para todo mundo. Recupere 900 de Paciência.' }, 'A conversa começou às três. A janta esfriou.'),
    sincVilaClones: S('mal', 'O Exército da Meia-Noite', 4, 2600, 1800, 'estudo', '🌑', 'clones', 'time', { quando: 'entrar', fx: 'destruirFundoAdv', n: 1, texto: 'Ao entrar: vieram pelo telhado. Mande 1 carta da fila de trás do adversário para o Cemitério.' }, 'Ninguém dorme no clã. Dá para ver nas olheiras.'),
    sincVilaCobranca: S('mal', 'A Comissão das Xícaras', 3, 1900, 1800, 'familia', '🧾', 'cobranca', 'recuperacao', { quando: 'entrar', fx: 'danoTodos', n: 500, texto: 'Ao entrar: passaram de porta em porta. O adversário perde 500 de Paciência.' }, 'Aceitam xícara, pires ou explicação.'),
  });
})();
