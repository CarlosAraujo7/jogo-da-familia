/* v166 · Os nomes de verdade no lugar dos apelidos, só na hora de mostrar (pedido do Carlos em 24/12/2026).
   Este repositório é público, então as cartas e as histórias são escritas com apelidos. A tabela apelido -> nome fica em
   jogo/nomes-reais.js, que está no .gitignore e só existe no computador do Carlos. Sem ela (no site), o jogo mostra os apelidos.
   Carregue depois dos arquivos de dados e antes do código: a troca acontece uma vez, nos textos das cartas e das campanhas.
   Ids, nomes de arquivo e regras não mudam. Texto escrito direto no código passa por nomeReal('...'). */
(function () {
  const aqui = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  const PULA = new Set(['id', 'foto', 'fotoB', 'fotoH', 'fx', 'tipo', 'sub', 'quando', 'gatilho', 'alvo', 'attr', 'mundo', 'cenario', 'capa', 'arte']);
  let re = null, tabela = new Map();
  const nomeReal = s => (re && typeof s === 'string' ? s.replace(re, m => tabela.get(m)) : s);
  function tudo(o, visto) {
    if (!re || !o || typeof o !== 'object' || visto.has(o)) return;
    visto.add(o);
    for (const k of Object.keys(o)) {
      if (PULA.has(k)) continue;
      const v = o[k];
      if (typeof v === 'string') { const n = nomeReal(v); if (n !== v) o[k] = n; } else tudo(v, visto);
    }
  }
  window.nomeReal = nomeReal;
  window.usaNomes = L => { // chamada pelo jogo/nomes-reais.js: [['apelido', 'nome'], ...]
    tabela = new Map(L);
    const e = [...tabela.keys()].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    re = e.length ? new RegExp(`(?<!\\p{L})(?:${e.join('|')})(?!\\p{L})`, 'gu') : null;
    const visto = new WeakSet();
    for (const k of ['CARTAS', 'FICHAS', 'SINCROS', 'FALAS_HIST', 'CAMPANHAS', 'OBJETIVOS']) tudo(window[k], visto);
  };
  // só procura a tabela em casa: no site o arquivo não existe e o pedido daria erro no console
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) document.write(`<script src="${aqui}nomes-reais.js?t=${Date.now()}"><\/script>`);
})();
