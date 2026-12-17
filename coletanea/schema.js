/* ============================================================================
 *  O QUE CADA ABA PERGUNTA
 *  Para mudar uma pergunta ou acrescentar um campo, é só editar aqui.
 *  Tipos de campo: text, textarea, ref (liga a outro item).
 * ==========================================================================*/
(function () {
  'use strict';

  /** Primeira linha do texto, para usar como título na lista. */
  function primeiraLinha(s) {
    const l = String(s || '').trim().split('\n')[0].trim();
    return l.length > 70 ? l.slice(0, 67) + '…' : l;
  }

  window.SCHEMA = {
    ordem: ['historias', 'pessoas', 'arquivos', 'respostas'],
    comAudio: ['historias', 'pessoas'],

    colecoes: {
      historias: {
        nome: 'Histórias', um: 'história', novo: 'Contar uma história', icone: '📖',
        titulo: function (it) { return primeiraLinha(it.texto); },
        sub: function (it) { return it.autor ? 'por ' + it.autor : ''; },
        vazio: 'Conte as histórias da família do jeito que vier. Pode ser escrevendo ou por áudio.',
        campos: [
          { k: 'texto', l: 'A história', t: 'textarea', req: true, enorme: true, semRotulo: true,
            ph: 'Conte do jeito que vocês contam na mesa: quem, onde, o que aconteceu…\n\nA primeira linha vira o título na lista.' },
        ],
      },

      pessoas: {
        nome: 'Pessoas', um: 'pessoa', novo: 'Nova pessoa', icone: '👤', titulo: 'nome',
        sub: function (it) { return primeiraLinha(it.texto); },
        vazio: 'Quem é quem na família: quem é, o jeito, as manias.',
        campos: [
          { k: 'nome', l: 'Nome', t: 'text', req: true, ph: 'Ex.: Tio Josenê' },
          { k: 'texto', l: 'Sobre a pessoa', t: 'textarea', enorme: true,
            ph: 'Quem é na família, características, personalidade, manias, bordões…' },
        ],
      },

      respostas: {
        nome: 'Perguntas', um: 'respostas', novo: 'Responder', icone: '❓', titulo: function (it) { return 'Respostas de ' + (it.jogador || '?'); },
        vazio: 'Perguntas rápidas para Carlos, Virna, Pedro e Milena.',
        campos: [], // a tela é própria (perguntas.js)
      },

      arquivos: {
        nome: 'Fotos', um: 'foto', novo: 'Enviar fotos', icone: '📷', titulo: 'descricao',
        sub: function (it, nomes) { return nomes(it.pessoas); },
        vazio: 'Fotos, prints, áudios, vídeos. Tudo fica guardado no Drive.',
        campos: [
          { k: 'descricao', l: 'Descrição', t: 'textarea', grande: true, ph: 'O que é essa foto? Quem aparece, onde foi, qual a história por trás…' },
          { k: 'pessoas', l: 'Quem aparece?', t: 'ref', col: 'pessoas', multi: true },
        ],
      },
    },

    /* Exemplo, para mostrar o espírito da coisa. Pode ser apagado. */
    exemplos: {
      historias: [
        { id: 'exemplo-epiphany', texto: 'O dia do Epifany\n\nO Pedro (Antonio Pedro Lima Epifanio) saiu para jantar com a Milena. Deu o nome "Antonio Epifanio" para a comanda, e escreveram "Antonio Epifany", estilo Tiffany. O apelido nunca mais saiu.' },
      ],
      pessoas: [],
    },
  };
})();
