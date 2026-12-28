/* Os nomes de verdade no lugar dos apelidos, na hora de mostrar (pedidos do Carlos em 24/12/2026).
   As cartas e as histórias continuam escritas com os apelidos: ids, artes, regras e testes dependem deles. A troca acontece aqui, uma vez,
   nos textos das cartas e das campanhas. Carregue depois dos arquivos de dados e antes do código.
   NOMES: os que o Carlos liberou para o GitHub e o site em 24/12/2026. Nome novo só entra aqui com o sim dele.
   jogo/nomes-reais.js: os que ainda não podem ser publicados. Está no .gitignore e só existe no computador do Carlos; no site, essas pessoas ficam com o apelido.
   Texto escrito direto no código passa por nomeReal('...'). */
(function () {
  const NOMES = [
    ['Zenê', 'Josenê'], ['Rosely', 'Roseane'], ['Bibia', 'Bebea'], ['Rejane', 'Regina'], ['Lucymar', 'Mary Lucy'], ['Anamary', 'Anne Meire'],
    ['Heitor', 'Victor'], ['Carlito', 'Carlão'], ['Seu Plácido', 'Seu Plínio'], ['Plácido Júnior', 'Plínio Filho'], ['Plácido', 'Plínio Filho'], ['Good End', 'Bonfim'], ['Paulo Solares', 'Pablo Soares'],
    ['Camélia', 'Camila'], ['Nilo', 'Danúbio'], ['Josineide', 'Joaneide'], ['Jordélia', 'Jordana'], ['Chiquinho', 'Chaguinha'], ['Karolyanne', 'Kerlyanne'], ['Duda', 'Dani'],
    ['Caíque', 'Caio'], ['Venâncio', 'Vinícius'], ['Breno', 'Bruno'], ['Kauã', 'Kauê'], ['Kalebe', 'Kaleo'], ['Marcelino', 'Marcello'], ['Jônatas', 'Jonas'], ['Ian', 'Yan'],
    ['Gusmão', 'Gustavo'], ['Davino', 'Davi'], ['Abelardo', 'Abílio'], ['Guimarino', 'Guimarães']
  ];
  const aqui = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  const PULA = new Set(['id', 'foto', 'fotoB', 'fotoH', 'fx', 'tipo', 'sub', 'quando', 'gatilho', 'alvo', 'attr', 'mundo', 'cenario', 'capa', 'arte', 'bg', 'ico', 'mao', 'quem', 'des']);
  const tabela = new Map();
  let re = null;
  const nomeReal = s => (re && typeof s === 'string' ? s.replace(re, (m, antes, n) => antes + tabela.get(n)) : s);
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
  window.usaNomes = L => { // [['apelido', 'nome'], ...]: soma à tabela e troca os textos que já carregaram
    for (const [a, n] of L) tabela.set(a, n);
    const e = [...tabela.keys()].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    re = e.length ? new RegExp(`(^|[^\\p{L}])(${e.join('|')})(?!\\p{L})`, 'gu') : null; // sem (?<!): iPhone antigo não entende
    const visto = new WeakSet();
    for (const k of ['CARTAS', 'FICHAS', 'SINCROS', 'FUSOES', 'FUSOES_MESA', 'COMBOS_MESA', 'DECKS_PRONTOS', 'FALAS_HIST', 'CAMPANHAS', 'OBJETIVOS', 'JORNADA']) tudo(window[k], visto);
  };
  window.usaNomes(NOMES);
  // a tabela privada só é procurada em casa: no site o arquivo não existe e o pedido daria erro no console
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) document.write(`<script src="${aqui}nomes-reais.js?t=${Date.now()}"><\/script>`);
})();
