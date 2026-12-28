/* Duelo em Família · medidores e explicações (v181).
   O que se junta e se gasta durante o duelo aparece no painel de cada um (Combustível, Truques do turno), em todo duelo, e
   abre uma explicação ao clicar. A carta que mexe com uma dessas coisas diz, no painel dela, o que é e quanto vale agora.
   Uso: MD = Medidores(T); MD.depois() a cada desenho da mesa; MD.explica(carta) no painel; MD.ver(qual, idDoJogador). */
window.Medidores = function (T) {
  const { M, mesa, esc, img } = T, S = () => T.S(), eu = () => S().jogadores[T.eu()];
  const MAX = 9, G = ['combustivel', 'hiperespaco', 'buracoNegro', 'porCombustivel'];
  const efs = c => [c, ...[].concat(c.hab || []), ...[].concat(c.habHist || [])].flatMap(h => [h, ...[].concat(h.mais || [])]).concat(c.lugar ? [c.lugar, ...[].concat(c.lugar.mais || [])] : []);
  const usa = (c, F) => efs(c).some(h => F.includes(h.fx));
  const comb = P => P.combustivel || 0, truques = P => { const L = S().setlist; return L && L.turno === S().turno ? L[P.id] || 0 : 0; };
  // o seu aparece quando você tem Combustível ou alguma carta à vista que mexe com ele; o dos outros, só quando já juntaram ou está no campo (a mão é segredo)
  const aVista = (P, f) => [...P.monstros, ...P.fundo.filter(c => c && (!c.moita || P.id === T.eu())), ...(P.id === T.eu() ? P.mao : [])].filter(Boolean).some(f);
  const mostraComb = P => !P.fora && (comb(P) > 0 || !!(S().historia || {}).combustivel || aVista(P, c => usa(c, G)));
  const mostraTruq = P => !P.fora && P.id === T.eu() && S().vez === P.id && aVista(P, c => c.crescendo);
  const tracos = (n, max) => `<span class="md-tr">${Array.from({ length: max }, (_, i) => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</span>`;
  const chipComb = P => `<button class="cap-comb medidor" data-acao="medidor" data-qual="combustivel" data-quem="${P.id}" title="Combustível: ${comb(P)} de ${MAX}. Clique para saber para que serve" aria-label="Combustível: ${comb(P)} de ${MAX}. Ver para que serve">${img('tubo')}<span class="md-nome">Combustível</span><b>${comb(P)}</b>${tracos(comb(P), MAX)}</button>`;
  const chipTruq = P => `<button class="md-truq medidor" data-acao="medidor" data-qual="crescendo" data-quem="${P.id}" title="Truques usados neste turno: ${truques(P)}. Clique para saber para que serve" aria-label="Truques usados neste turno: ${truques(P)}. Ver para que serve">${T.ic('som')}<span class="md-nome">Truques no turno</span><b>${truques(P)}</b></button>`;
  function depois() {
    const s = S(); if (!s || s.fim) return;
    for (const P of s.jogadores) {
      const pac = mesa.querySelector(`[data-pac="${P.id}"]`), pn = pac && pac.closest('.meu-info, .op-cab'); if (!pn) continue;
      pn.querySelectorAll('.medidores').forEach(e => e.remove());
      const h = (mostraComb(P) ? chipComb(P) : '') + (mostraTruq(P) ? chipTruq(P) : '');
      if (h) pn.insertAdjacentHTML('beforeend', `<span class="medidores">${h}</span>`);
    }
  }
  /* o que cada coisa é, em uma frase, e quanto vale agora para a carta que está aberta */
  const n = (h, p) => h.n || p;
  function conta(c, P) {
    const k = comb(P), L = [];
    for (const h of efs(c)) {
      if (h.fx === 'combustivel') L.push(`Junta ${n(h, 1)}: você ficaria com ${Math.min(MAX, k + n(h, 1))}.`);
      if (h.fx === 'hiperespaco') L.push(k ? `Usada agora, tira ${n(h, 400)} x ${k} = ${n(h, 400) * k} de cada adversário e zera o seu tanque.` : 'Agora não faria nada: o tanque está vazio. Junte Combustível antes de usar.');
      if (h.fx === 'buracoNegro') L.push(k >= 2 ? `Dá para usar: gasta 2 e sobram ${k - 2}.` : `Ainda não dá: precisa de 2, e você tem ${k}.`);
      if (h.fx === 'porCombustivel') L.push(`Ganha ${h.n} x ${k} = ${h.n * k} de ATQ agora. O Combustível não é gasto.`);
    }
    return L;
  }
  function explica(c) {
    if (!S() || !S().jogadores) return '';
    const L = [], P = S().jogadores[c.dono] || eu(), minha = P.id === T.eu(), bloco = (ico, tit, x, agora = []) => L.push(`<div class="fm-expl"><span class="fe-ic">${ico}</span><p><b>${tit}</b> ${x}${agora.map(a => `<em>${esc(a)}</em>`).join('')}</p></div>`);
    if (usa(c, G)) bloco(img('tubo'), `Combustível: ${comb(P)} de ${MAX}`, `É um tanque que fica guardado de um turno para o outro. Umas cartas enchem; outras gastam para causar um efeito forte.`, minha ? conta(c, P) : []);
    if (c.crescendo) bloco(T.ic('som'), `Crescendo: ${truques(P)} Truque${truques(P) === 1 ? '' : 's'} neste turno`, `Cada Truque que você ativa antes desta carta, no mesmo turno, soma ${c.crescendo}.`, minha ? [`Usada agora, vale ${(c.n || 0) + c.crescendo * (truques(P))}.`] : []);
    if (/\bfichas?\b/i.test([c.efeito, c.resumo, ...[].concat(c.hab || []).map(h => h.texto)].join(' '))) bloco(T.ic('pessoa'), 'Ficha', 'É um Personagem extra, que não vem do baralho. Ataca, defende e serve de sacrifício, mas não entra em Sincro e some quando sai do campo.');
    return L.join('');
  }
  function ver(qual, id) {
    const P = S().jogadores[id] || eu(), meu = P.id === T.eu(), k = comb(P);
    const minhas = [...S().todas.values()].filter(c => c.dono === T.eu() && !c.ficha && (qual === 'combustivel' ? usa(c, G) : c.crescendo)), vistas = new Map();
    for (const c of minhas) { const v = vistas.get(c.id); if (!v || (!P.mao.includes(v) && P.mao.includes(c))) vistas.set(c.id, c); }
    const onde = c => P.mao.includes(c) ? 'na mão' : P.monstros.includes(c) || P.fundo.includes(c) ? 'no campo' : P.cemiterio.includes(c) ? 'no Cemitério' : (P.extra || []).includes(c) ? 'no extra' : 'no baralho';
    const grupo = (tit, L) => L.length ? `<section><h4>${tit}</h4><div class="md-cartas">${L.map(c => `<div data-ver-carta="${c.uid}">${T.htmlCarta(c, { solta: true })}<small>${meu ? onde(c) : ''}</small></div>`).join('')}</div></section>` : '';
    const V = [...vistas.values()], enche = V.filter(c => usa(c, ['combustivel'])), gasta = V.filter(c => !enche.includes(c));
    T.som('abrir');
    T.abrirCamada(`<div class="fundo-escuro"><div class="painel md-jan"><h3>${qual === 'combustivel' ? `Combustível ${meu ? '' : 'de ' + esc(P.nome.split(/[ ,]/)[0])}` : 'Crescendo'}</h3>
      ${qual === 'combustivel' ? `<div class="md-grande">${img('tubo')}<b>${k}<small> de ${MAX}</small></b>${tracos(k, MAX)}</div>
      <p>O tanque é de cada jogador e fica guardado de um turno para o outro. Sozinho ele não faz nada: serve para as cartas que gastam ou que ficam mais fortes com ele.</p>
      ${meu ? grupo('Enchem o tanque', enche) + grupo('Usam o Combustível', gasta) : ''}`
      : `<div class="md-grande">${T.ic('som')}<b>${truques(P)}<small> Truque${truques(P) === 1 ? '' : 's'} neste turno</small></b></div>
      <p>Cartas com Crescendo ficam mais fortes a cada Truque que você ativa no mesmo turno. Use os outros Truques primeiro e deixe a de Crescendo para o fim. No próximo turno a conta recomeça.</p>
      ${meu ? grupo('Suas cartas com Crescendo', V) : ''}`}</div></div>`);
  }
  return { depois, explica, ver };
};
