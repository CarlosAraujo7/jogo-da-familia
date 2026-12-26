/* Duelo em Família · baralhos que fazem sentido (v171).
   Depois de sortear, confere o que cada carta pede (buscar alguém, chamar um parceiro, "com a Virna no campo", fortalecer
   um tipo...) e garante que isso exista no próprio baralho. O que falta entra no lugar das cartas mais soltas; o que não tem
   como ser atendido sai. Usado na mesa de 3 e 4 pessoas do computador e no Modo História; as outras mesas não passam por aqui.
   Carregar depois das cartas. No terminal: node ferramentas/baralhos_teste.js */
(() => {
  const PAPEL = { Carlos: 'O Dono da Casa', Virna: 'Grande Amor', Pedro: 'O Hóspede', Milena: 'Prima' }, QUATRO = Object.keys(PAPEL);
  const C = id => window.CARTAS[id];
  const pessoa = (c, n) => c.nome.includes(n) || (!!PAPEL[n] && c.papel === PAPEL[n]);
  const cita = (c, L) => L.some(n => pessoa(c, n));
  const gente = c => c.tipo === 'parente';
  const efeitos = c => [c, ...[].concat(c.hab || []), ...[].concat(c.habHist || []), ...[].concat(c.mais || []), ...[].concat(c.hab || []).flatMap(h => [].concat(h.mais || [])), ...(c.lugar ? [c.lugar, ...[].concat(c.lugar.mais || [])] : [])];
  const valeNaHistoria = c => c.naHistoria ? { ...c, ...c.naHistoria } : c;
  /* o que a carta pede: [{ q: serve esta?, n: quantas no baralho, o: o quê (texto) }] */
  function pede(id, op = {}) {
    if (!C(id)) return [];
    const c = valeNaHistoria(C(id)), L = [], combo = op.mesa && (window.COMBOS_MESA || {})[id];
    const todos = combo ? [...efeitos(c), combo] : efeitos(c);
    for (const h of todos) {
      const N = h.nomes, quem = N && N.join(' ou ');
      if (h.fx === 'buscar' && (N || h.attr)) L.push({ q: x => (h.qualquer || gente(x)) && (!N || cita(x, N)) && (!h.puro || !cita(x, QUATRO)) && (!h.attr || x.attr === h.attr), n: op.mesa ? 2 : 1, o: `busca ${quem || h.attr}`, cita: N });
      if (h.fx === 'chamarNome') L.push({ q: x => gente(x) && cita(x, N) && (x.nivel || 4) <= (h.nivelMax || 6), n: 3, o: `chama ${quem}`, cita: N });
      if (h.fx === 'chamarPar') L.push({ q: x => gente(x) && cita(x, N) && x.nivel === h.nivel, n: 1, o: `chama ${quem} de ${h.nivel}`, cita: N });
      if (h.fx === 'casal' && !(op.rival && N.every(n => n === op.rival))) L.push({ q: x => gente(x) && cita(x, N), n: op.mesa ? 2 : 1, o: `com ${quem}`, cita: N });
      if (h.fx === 'porAliado' || (h.fx === 'aura' && h.quando) || h.fx === 'protegeAttr') { if (N) L.push({ q: x => gente(x) && cita(x, N), n: 2, o: `fortalece ${quem}`, cita: N }); else if (h.attr) L.push({ q: x => gente(x) && x.attr === h.attr, n: 3, o: `fortalece ${h.attr}` }); }
      if (h.fx === 'buffAttr') L.push({ q: x => gente(x) && x.attr === (h.attrBuff || h.alvoAttr), n: 6, o: `fortalece ${h.attrBuff || h.alvoAttr}` });
      if (h.fx === 'invocarDoBaralho' && h.attr) L.push({ q: x => gente(x) && x.attr === h.attr && x.nivel <= (h.nivelMax || 4), n: 4, o: `traz ${h.attr}` });
      if (['hiperespaco', 'buracoNegro', 'porCombustivel'].includes(h.fx)) L.push({ q: x => efeitos(x).some(y => y.fx === 'combustivel'), n: 4, o: 'gasta Combustível' });
      if (h.fx === 'cartorio') L.push({ q: x => gente(x) && pessoa(x, 'Carlos'), n: 2, o: 'casa o Carlos' }, { q: x => gente(x) && pessoa(x, 'Virna'), n: 2, o: 'casa a Virna' });
      if (h.fx === 'trio') for (const n of N) L.push({ q: x => gente(x) && pessoa(x, n), n: 2, o: `trio com ${n}`, cita: [n] });
    }
    const A = c.lugar && c.aura; if (A || (c.sub === 'continua' && c.aura)) { const a = c.aura; if (a.nomes) L.push({ q: x => gente(x) && cita(x, a.nomes), n: 2, o: `fortalece ${a.nomes.join(' ou ')}`, cita: a.nomes }); else if (a.attr) L.push({ q: x => gente(x) && x.attr === a.attr, n: 6, o: `fortalece ${a.attr}` }); }
    if (c.equip && c.equip.nomes) L.push({ q: x => gente(x) && cita(x, c.equip.nomes), n: 2, o: `equipa ${c.equip.nomes.join(' ou ')}`, cita: c.equip.nomes });
    return L;
  }
  // o que cada carta do baralho pede e não tem
  function falhas(lista, op) {
    const F = [];
    lista.forEach((id, i) => { for (const p of pede(id, op)) { const tem = lista.filter((x, j) => j !== i && x !== id && p.q(C(x))).length; if (tem < p.n) F.push({ i, id, ...p, tem }); } });
    return F;
  }
  /* pool: de onde podem vir as cartas novas. fixas: quantas do começo da lista não podem sair. rnd: sorteio com semente. */
  function arrumar(lista, pool, { fixas = 0, rnd = Math.random, mesa = false, rival = '' } = {}) {
    const L = [...lista], op = { mesa, rival }, conta = id => L.filter(x => x === id).length, banidas = new Set();
    pool = [...new Set(pool)].filter(id => C(id));
    const lacos = L.map(() => 0);
    for (let volta = 0; volta < 160; volta++) {
      const F = falhas(L, op); if (!F.length) break;
      // primeiro o que mais gente pede
      const f = F[Math.floor(rnd() * Math.min(3, F.length))], cand = pool.filter(id => id !== f.id && !banidas.has(id) && f.q(C(id)) && conta(id) < 2);
      lacos.fill(0); L.forEach((id, i) => { for (const p of pede(id, op)) L.forEach((x, j) => { if (j !== i && x !== id && p.q(C(x))) { lacos[j]++; lacos[i] += .5; } }); });
      const melhor = cand.map(id => ({ id, v: F.filter(g => g.q(C(id))).length * 2 - pede(id, op).filter(p => L.filter(x => x !== id && p.q(C(x))).length < p.n).length * 1.5 + rnd() })).sort((a, b) => b.v - a.v)[0];
      // sai a carta mais solta do mesmo grupo (Personagem por Personagem, magia por magia), nunca quem fez o pedido
      const grupo = x => gente(C(x)) ? (C(x).nivel >= 5 ? 2 : 1) : 0;
      const saida = quem => L.map((id, i) => ({ i, id, v: lacos[i] + rnd() * .4 + (quem != null && grupo(id) !== quem ? 50 : 0) })).filter(x => x.i >= fixas && x.i !== f.i && !f.q(C(x.id))).sort((a, b) => a.v - b.v)[0];
      if (melhor && volta < 110) { const s = saida(grupo(melhor.id)); if (s) { L[s.i] = melhor.id; continue; } }
      if (f.i < fixas) { banidas.add(f.id); if (F.every(g => g.i < fixas)) break; continue; }
      // sem como atender: quem pediu sai, e entra alguém do mesmo grupo que não peça nada em falta
      banidas.add(f.id);
      const livre = pool.filter(id => !banidas.has(id) && conta(id) < 2 && grupo(id) === grupo(f.id) && pede(id, op).every(p => L.filter(x => x !== id && p.q(C(x))).length >= p.n));
      if (livre.length) L[f.i] = livre[Math.floor(rnd() * livre.length)]; else break;
    }
    return L;
  }
  window.Baralhos = { arrumar, falhas, pede };
  // "uma das gatinhas" e "a Lhama de Guerra" são só elas (e não o Pedro com a Gata Mãe ou a Milena em cima da lhama)
  for (const id of ['virnaAmora', 'fantMilenaDomadora']) { const c = window.CARTAS[id], h = c && [].concat(c.hab).find(x => x.fx === 'buscar'); if (h) h.puro = true; }
  if (window.CARTAS.ronronar) window.CARTAS.ronronar.puro = true;
})();
