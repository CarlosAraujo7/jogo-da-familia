/* ============================================================================
 *  O QUE CADA ABA PERGUNTA
 *  Para mudar uma pergunta, acrescentar um campo ou uma opção, é só editar aqui.
 *  Tipos de campo: text, textarea, select, number, ref (liga a outro item), arquivo (uma foto).
 * ==========================================================================*/
(function () {
  'use strict';

  const LADOS = ['Lado do Carlos', 'Lado da Virna', 'Os Agregados', 'Pets e Criaturas'];
  const PAPEIS = ['Tio/Tia', 'Primo/Prima', 'Vô/Vó', 'Pai/Mãe', 'Sogro/Sogra', 'Cunhado/Cunhada', 'Irmão/Irmã', 'Agregado', 'Amigo/Amiga', 'Criança', 'Pet'];
  const TEMPERAMENTOS = ['💰 Pão-duro', '🗣️ Fofoqueiro', '🎭 Dramático', '😴 Folgado', '🔥 Esquentado', '😇 Santinho'];
  const TIPOS_CARTA = ['Parente Normal', 'Parente de Efeito', 'Casamento', 'Mutreta', 'Indireta', 'Lugar'];
  const ehParente = function (it) { return /^Parente|^Casamento/.test(it.tipo || ''); };
  const temSubtipo = function (it) { return it.tipo === 'Mutreta' || it.tipo === 'Indireta'; };

  window.SCHEMA = {
    LADOS: LADOS, PAPEIS: PAPEIS, TEMPERAMENTOS: TEMPERAMENTOS, TIPOS_CARTA: TIPOS_CARTA,
    ordem: ['pessoas', 'historias', 'lugares', 'cartas', 'arquivos'],
    comAudio: ['pessoas', 'historias', 'lugares'],

    colecoes: {
      pessoas: {
        nome: 'Pessoas', um: 'pessoa', novo: 'Nova pessoa', icone: '👤', titulo: 'nome',
        sub: function (it) { return [it.parentesco, it.lado].filter(Boolean).join(' · '); },
        filtro: { k: 'lado', op: LADOS },
        vazio: 'Comece pelas pessoas: quem é quem, as manias, os bordões. Daqui saem as cartas.',
        campos: [
          { k: 'foto', l: 'Foto principal', t: 'arquivo' },
          { k: 'nome', l: 'Nome', t: 'text', req: true, ph: 'Ex.: Josenê' },
          { k: 'apelidos', l: 'Apelidos', t: 'text', ph: 'Ex.: Tio Josenê, Zezé', dica: 'Separe por vírgula.' },
          { k: 'lado', l: 'De que lado da mesa?', t: 'select', op: LADOS },
          { k: 'parentesco', l: 'Quem é essa pessoa na família?', t: 'text', ph: 'Ex.: tio da Virna, irmão da sogra' },
          { k: 'papel', l: 'Papel na família (para a carta)', t: 'select', op: PAPEIS },
          { k: 'temperamento', l: 'Temperamento principal', t: 'select', op: TEMPERAMENTOS, dica: 'O "elemento" da carta dela.' },
          { k: 'personalidade', l: 'Como ela é?', t: 'textarea', ph: 'O que todo mundo sabe sobre essa pessoa?' },
          { k: 'manias', l: 'Manias e exageros', t: 'textarea', ph: 'O que ela faz SEMPRE?', dica: 'É daqui que nasce o efeito da carta.' },
          { k: 'bordoes', l: 'Bordões e frases famosas', t: 'textarea', ph: 'Ex.: "Tá caro."' },
          { k: 'poder', l: 'Se fosse personagem de anime, qual seria o poder?', t: 'textarea', ph: 'Ex.: invoca moedas e nunca gasta nenhuma' },
          { k: 'fraqueza', l: 'Ponto fraco', t: 'textarea' },
          { k: 'lado_bom', l: 'O lado bom dessa mania', t: 'textarea', dica: 'Toda carta zoada tem uma versão em que a mania salva o dia.' },
          { k: 'zoeira', l: 'Pode zoar?', t: 'select', op: ['Pode zoar à vontade', 'Com moderação', 'Perguntar antes'] },
          { k: 'limites', l: 'O que NÃO zoar', t: 'textarea', dica: 'Isso é respeitado na hora de criar as cartas.' },
          { k: 'transcricao', l: 'Transcrição dos áudios', t: 'textarea', dica: 'Preenchida sozinha quando alguém grava um áudio.' },
        ],
      },

      historias: {
        nome: 'Histórias', um: 'história', novo: 'Nova história', icone: '📖', titulo: 'titulo',
        sub: function (it, nomes) { return nomes(it.pessoas); },
        filtro: { k: 'fama', op: ['Lenda da família', 'Clássico', 'Recente'] },
        vazio: 'Conte as histórias: o dia em que…, aquela vez que… Uma história boa vira 3 ou 4 cartas.',
        campos: [
          { k: 'titulo', l: 'Nome da história', t: 'text', req: true, ph: 'Ex.: O dia do Epiphany' },
          { k: 'pessoas', l: 'Quem estava?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'lugar', l: 'Onde foi?', t: 'ref', col: 'lugares' },
          { k: 'quando', l: 'Quando foi?', t: 'text', ph: 'Ex.: Natal de 2019, numa sexta qualquer' },
          { k: 'aconteceu', l: 'O que aconteceu?', t: 'textarea', req: true, grande: true, ph: 'Conte do jeito que vocês contam na mesa.' },
          { k: 'graca', l: 'Por que é engraçado?', t: 'textarea' },
          { k: 'frase', l: 'A frase que ficou', t: 'text', ph: 'Ex.: "Pedido para… Epiphany?"' },
          { k: 'ideias', l: 'Ideias de carta', t: 'textarea', dica: 'A pessoa naquele momento (Parente), o que ela fez (Mutreta), a resposta (Indireta), o lugar.' },
          { k: 'fama', l: 'Quão famosa é?', t: 'select', op: ['Lenda da família', 'Clássico', 'Recente'] },
          { k: 'transcricao', l: 'Transcrição dos áudios', t: 'textarea', dica: 'Preenchida sozinha quando alguém grava um áudio.' },
        ],
      },

      lugares: {
        nome: 'Lugares', um: 'lugar', novo: 'Novo lugar', icone: '🏠', titulo: 'nome',
        sub: function (it) { return it.descricao || ''; },
        vazio: 'Onde a treta acontece? A lanchonete, a casa da vó, o grupo do WhatsApp…',
        campos: [
          { k: 'foto', l: 'Foto', t: 'arquivo' },
          { k: 'nome', l: 'Nome do lugar', t: 'text', req: true, ph: 'Ex.: A Lanchonete' },
          { k: 'descricao', l: 'Que lugar é esse?', t: 'textarea' },
          { k: 'acontece', l: 'O que sempre acontece lá?', t: 'textarea' },
          { k: 'frequentadores', l: 'Quem vive por lá?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'ideia_efeito', l: 'Ideia de efeito da carta de Lugar', t: 'textarea', dica: 'O Lugar fica no meio da mesa e vale para todo mundo.' },
          { k: 'transcricao', l: 'Transcrição dos áudios', t: 'textarea', dica: 'Preenchida sozinha quando alguém grava um áudio.' },
        ],
      },

      cartas: {
        nome: 'Cartas', um: 'carta', novo: 'Nova carta', icone: '🃏', titulo: 'nome',
        sub: function (it) { return [it.tipo, it.status].filter(Boolean).join(' · '); },
        filtro: { k: 'tipo', op: TIPOS_CARTA },
        vazio: 'Ideias de carta. Pode ser só o nome e a ideia; os números a gente ajusta depois.',
        campos: [
          { k: 'nome', l: 'Nome da carta', t: 'text', req: true, ph: 'Ex.: Tio Josenê, o Mão-de-Vaca' },
          { k: 'tipo', l: 'Tipo', t: 'select', op: TIPOS_CARTA, req: true },
          { k: 'subtipo', l: 'Subtipo', t: 'select', op: ['Normal', 'Rápida', 'Contínua', 'Equipamento', 'Resposta'], se: temSubtipo },
          { k: 'status', l: 'Situação', t: 'select', op: ['Ideia', 'Rascunho', 'Pronta para testar', 'Aprovada'] },
          { k: 'raridade', l: 'Raridade', t: 'select', op: ['Comum', 'Rara', 'Super Rara', 'Lendária'] },
          { k: 'pessoas', l: 'Baseada em quem?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'historia', l: 'Baseada em qual história?', t: 'ref', col: 'historias' },
          { k: 'nivel', l: 'Nível (1 a 12)', t: 'number', min: 1, max: 12, step: 1, se: ehParente },
          { k: 'temperamento', l: 'Temperamento', t: 'select', op: TEMPERAMENTOS, se: ehParente },
          { k: 'papel', l: 'Papel na família', t: 'select', op: PAPEIS, se: ehParente },
          { k: 'lado', l: 'Lado da mesa', t: 'select', op: LADOS, se: ehParente },
          { k: 'atq', l: 'ATQ', t: 'number', min: 0, max: 5000, step: 100, se: ehParente, meio: true },
          { k: 'def', l: 'DEF', t: 'number', min: 0, max: 5000, step: 100, se: ehParente, meio: true },
          { k: 'arquetipo', l: 'Arquétipo', t: 'text', ph: 'Ex.: Mão-de-Vaca, Apelidados' },
          { k: 'efeito', l: 'Efeito (a regra)', t: 'textarea', ph: 'Ex.: Uma vez por turno: descarte 1 carta para…' },
          { k: 'sabor', l: 'Texto de sabor (a piada)', t: 'textarea', ph: 'Ex.: Recebeu o 13º e ainda acha que tá apertado.' },
          { k: 'arte', l: 'Arte', t: 'arquivo' },
          { k: 'arte_desc', l: 'Descrição da arte', t: 'textarea', ph: 'Quem / pose / exagero / cenário / estilo anime de duelo' },
        ],
      },

      arquivos: {
        nome: 'Arquivos', um: 'arquivo', novo: 'Novo arquivo', icone: '📷', titulo: 'descricao',
        sub: function (it, nomes) { return nomes(it.pessoas); },
        vazio: 'Fotos, prints, áudios, vídeos. Tudo fica guardado no Drive.',
        campos: [
          { k: 'descricao', l: 'Descrição', t: 'text', ph: 'Ex.: Tio Josenê conferindo a conta' },
          { k: 'pessoas', l: 'Quem aparece?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'historia', l: 'De qual história?', t: 'ref', col: 'historias' },
          { k: 'lugar', l: 'Onde?', t: 'ref', col: 'lugares' },
        ],
      },
    },

    /* Exemplos, para mostrar o espírito da coisa. Podem ser editados ou apagados. */
    exemplos: {
      pessoas: [
        { id: 'exemplo-josene', nome: 'Josenê', apelidos: 'Tio Josenê', parentesco: 'Tio', papel: 'Tio/Tia', temperamento: '💰 Pão-duro',
          personalidade: 'Muito mão segura, penoso com dinheiro, ganancioso.', manias: 'Recebe muito dinheiro e acha que sempre é pouco.', bordoes: '"Tá caro."',
          poder: 'Aura dourada de Ganância. Moedas orbitam em volta dele e nunca saem.', lado_bom: 'Quando todo mundo precisa, é ele que tem guardado.', zoeira: 'Com moderação' },
        { id: 'exemplo-epifanio', nome: 'Antônio Pedro Linho Epifânio', apelidos: 'Epifânio, Epiphany', lado: 'Os Agregados', parentesco: 'Amigo da família', papel: 'Amigo/Amiga', temperamento: '🎭 Dramático',
          manias: 'Desde o McDonald\'s, nunca mais escapou do apelido.', bordoes: '"É EPIFÂNIO."', zoeira: 'Pode zoar à vontade' },
      ],
      lugares: [
        { id: 'exemplo-lanchonete', nome: 'A Lanchonete', descricao: 'Onde parte da família trabalha.', acontece: 'Correria, pedido errado, cliente chato.',
          ideia_efeito: 'Na Preparação, cada jogador pode descartar 1 carta para comprar 1 ("o pedido saiu").' },
        { id: 'exemplo-mcdonalds', nome: 'O McDonald\'s da Fatídica Noite', descricao: 'O lugar onde nasceu o Epiphany.',
          ideia_efeito: 'Todo Parente Invocado tem o nome trocado para "Epiphany" até o fim do turno.' },
      ],
      historias: [
        { id: 'exemplo-epiphany', titulo: 'O dia do Epiphany', pessoas: ['exemplo-epifanio'], lugar: 'exemplo-mcdonalds', fama: 'Lenda da família',
          aconteceu: 'O Epifânio foi pedir no McDonald\'s. Na hora de dizer o nome para o pedido, escreveram "Epiphany", estilo Tiffany.',
          graca: 'O apelido nunca mais saiu.', frase: '"Pedido para… Epiphany?"',
          ideias: 'Parente: Epiphany, a Diva do Balcão. Mutreta: Escreveram Errado no Copo. Lugar: O McDonald\'s da Fatídica Noite.' },
      ],
      cartas: [
        { id: 'exemplo-carta-josene', nome: 'Tio Josenê, o Mão-de-Vaca', tipo: 'Parente de Efeito', status: 'Rascunho', raridade: 'Comum', pessoas: ['exemplo-josene'],
          nivel: 4, temperamento: '💰 Pão-duro', papel: 'Tio/Tia', atq: 1500, def: 1800, arquetipo: 'Mão-de-Vaca',
          efeito: 'Sempre que qualquer jogador comprar cartas fora da Fase de Compra ou ganhar Paciência, coloque 1 Moeda nesta carta. Ela ganha 200 de ATQ por Moeda.\nUma vez por turno: remova 2 Moedas para comprar 1 carta.',
          sabor: 'Recebeu o 13º, as férias e a herança da tia. Ainda acha que tá apertado.',
          arte_desc: 'Quem: Tio Josenê. Pose: braços cruzados, segurando a carteira. Exagero: aura dourada, moedas flutuando, olhos em cifrão. Cenário: a Lanchonete à noite. Estilo: anime de duelo.' },
        { id: 'exemplo-carta-epiphany', nome: 'Epiphany, a Diva do Balcão', tipo: 'Parente de Efeito', status: 'Rascunho', raridade: 'Rara', pessoas: ['exemplo-epifanio'], historia: 'exemplo-epiphany',
          nivel: 4, temperamento: '🎭 Dramático', papel: 'Amigo/Amiga', lado: 'Os Agregados', atq: 1700, def: 1100, arquetipo: 'Apelidados',
          efeito: 'Revelação: escolha 1 Parente de um adversário; até o fim do próximo turno, o nome dele passa a ser "Epiphany" e ele perde o efeito.',
          sabor: 'O nome estava errado. A diva estava certa.',
          arte_desc: 'Quem: Epifânio. Pose: diva, mão na cintura, copo do McDonald\'s escrito "Epiphany". Exagero: unhas feitas, cabelo ao vento, brilho. Estilo: anime de duelo.' },
        { id: 'exemplo-carta-copo', nome: 'Escreveram Errado no Copo', tipo: 'Mutreta', subtipo: 'Rápida', status: 'Ideia', raridade: 'Comum', historia: 'exemplo-epiphany', arquetipo: 'Apelidados',
          efeito: 'Escolha 1 Parente no campo. Até o fim do turno, o nome dele passa a ser "Epiphany".', sabor: '"Nome para o pedido?" — "Epifânio." — "Epiphany, perfeito."' },
        { id: 'exemplo-carta-tacaro', nome: '"Tá Caro."', tipo: 'Mutreta', subtipo: 'Normal', status: 'Ideia', raridade: 'Comum', pessoas: ['exemplo-josene'], arquetipo: 'Mão-de-Vaca',
          efeito: 'O adversário escolhido não pode ativar Mutretas até o fim do próximo turno dele.' },
      ],
    },
  };
})();
