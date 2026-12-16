/* ============================================================================
 *  O QUE CADA ABA PERGUNTA
 *  Para mudar uma pergunta ou acrescentar um campo, é só editar aqui.
 *  Tipos de campo: text, textarea, ref (liga a outro item), arquivo (uma foto).
 * ==========================================================================*/
(function () {
  'use strict';

  window.SCHEMA = {
    ordem: ['historias', 'pessoas', 'arquivos'],
    comAudio: ['historias', 'pessoas'],

    colecoes: {
      historias: {
        nome: 'Histórias', um: 'história', novo: 'Contar uma história', icone: '📖', titulo: 'titulo',
        sub: function (it, nomes) { return [nomes(it.pessoas), it.quando].filter(Boolean).join(' · '); },
        vazio: 'Conte as histórias da família: o dia em que…, aquela vez que… Pode ser por áudio.',
        campos: [
          { k: 'titulo', l: 'Nome da história', t: 'text', req: true, ph: 'Ex.: O dia do Epiphany' },
          { k: 'pessoas', l: 'Quem estava?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'onde', l: 'Onde foi?', t: 'text', ph: 'Ex.: no McDonald\'s, na casa da vó' },
          { k: 'quando', l: 'Quando foi?', t: 'text', ph: 'Ex.: Natal de 2019' },
          { k: 'aconteceu', l: 'O que aconteceu?', t: 'textarea', grande: true, ph: 'Conte do jeito que vocês contam na mesa.' },
          { k: 'frase', l: 'A frase que ficou', t: 'text', ph: 'Ex.: "Pedido para… Epiphany?"' },
          { k: 'transcricao', l: 'Transcrição dos áudios', t: 'textarea', dica: 'Preenchida sozinha quando alguém grava um áudio.' },
        ],
      },

      pessoas: {
        nome: 'Pessoas', um: 'pessoa', novo: 'Nova pessoa', icone: '👤', titulo: 'nome',
        sub: function (it) { return it.quem_e || ''; },
        vazio: 'Quem é quem na família: o jeito, as manias, os bordões.',
        campos: [
          { k: 'foto', l: 'Foto', t: 'arquivo' },
          { k: 'nome', l: 'Nome', t: 'text', req: true, ph: 'Ex.: Josenê' },
          { k: 'apelidos', l: 'Apelidos', t: 'text', ph: 'Ex.: Tio Josenê' },
          { k: 'quem_e', l: 'Quem é na família?', t: 'text', ph: 'Ex.: tio da Virna, irmão da sogra' },
          { k: 'jeito', l: 'Como ela é?', t: 'textarea', grande: true, ph: 'Manias, bordões, o que todo mundo sabe sobre ela…' },
          { k: 'limites', l: 'O que NÃO zoar', t: 'textarea', dica: 'Opcional. Isso é respeitado depois, na hora de criar as cartas.' },
          { k: 'transcricao', l: 'Transcrição dos áudios', t: 'textarea', dica: 'Preenchida sozinha quando alguém grava um áudio.' },
        ],
      },

      arquivos: {
        nome: 'Fotos', um: 'foto', novo: 'Enviar fotos', icone: '📷', titulo: 'descricao',
        sub: function (it, nomes) { return nomes(it.pessoas); },
        vazio: 'Fotos, prints, áudios, vídeos. Tudo fica guardado no Drive.',
        campos: [
          { k: 'descricao', l: 'Descrição', t: 'text', ph: 'Ex.: Tio Josenê conferindo a conta' },
          { k: 'pessoas', l: 'Quem aparece?', t: 'ref', col: 'pessoas', multi: true },
          { k: 'historia', l: 'De qual história?', t: 'ref', col: 'historias' },
        ],
      },
    },

    /* Exemplos, para mostrar o espírito da coisa. Podem ser editados ou apagados. */
    exemplos: {
      pessoas: [
        { id: 'exemplo-josene', nome: 'Josenê', apelidos: 'Tio Josenê', quem_e: 'Tio',
          jeito: 'Muito mão segura, penoso com dinheiro, ganancioso. Recebe muito e acha que sempre é pouco. Bordão: "Tá caro."' },
        { id: 'exemplo-epifanio', nome: 'Antônio Pedro Linho Epifânio', apelidos: 'Epifânio, Epiphany', quem_e: 'Amigo da família',
          jeito: 'Desde o McDonald\'s, nunca mais escapou do apelido.' },
      ],
      historias: [
        { id: 'exemplo-epiphany', titulo: 'O dia do Epiphany', pessoas: ['exemplo-epifanio'], onde: 'McDonald\'s',
          aconteceu: 'O Epifânio foi pedir no McDonald\'s. Na hora de dizer o nome para o pedido, escreveram "Epiphany", estilo Tiffany. O apelido nunca mais saiu.',
          frase: '"Pedido para… Epiphany?"' },
      ],
    },
  };
})();
