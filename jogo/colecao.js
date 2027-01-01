/* Duelo em Família · a coleção (v181): a tela de Cartas (organizada por tipo e estrelas, com busca e filtros), a dos Baralhos
   prontos e a janela de escolher baralho do menu. A lista só desenha as cartas que estão perto da tela: antes eram 565 de uma vez.
   Uso: CO = Colecao(T); CO.tela(); CO.escolher(titulo, atual, { robos }) → Promise(id ou null); CO.nome(id); CO.cartao(id). */
window.Colecao = function (T) {
  const { esc, ic, inicio } = T;
  const MUNDO = { familia: ['Família', 'As cartas da vida real', 'carlosPesquisador'], fantasia: ['Reino', 'Reino, dragão e masmorra', 'fantCarlosMago'], musica: ['Música', 'A turnê da banda', 'musCarlosTeclado'], espaco: ['Nave', 'A nave da família', 'espVirnaCapita'], ninja: ['Ninja', 'A vila oculta', 'ninCarlos'], heroi: ['Heroínas', 'Capa, café e pudim', 'herVirna'], mar: ['Piratas', 'O Mar de Domingo', 'marCarlos'], oeste: ['Faroeste', 'O sertão do meio-dia', 'oesCarlos'], neve: ['Inverno', 'Iglu, sopa e cobertor', 'nevCarlos'], pedra: ['Pré-História', 'Clava, caverna e dinossauro', 'pedCarlos'], olimpo: ['Olimpo', 'Toga, coluna e louça', 'oliCarlos'] };
  const LIVRES = { mistura: ['Mistura', 'Cartas de todos os mundos, sorteadas na hora', 'grupoChaves'], surpresa: ['Surpresa', 'Sorteia um mundo na hora', 'histDado'], proprio: ['Cada um com o seu', 'O robô da Virna joga com o baralho da Virna, e assim por diante', 'tiaBibia'] };
  const mundos = () => Object.keys(MUNDO).filter(m => window.mundoPronto(m)), D = id => (window.DECKS_PRONTOS || {})[id];
  const existe = (id, robos) => !!D(id) || id === 'mistura' || id === 'surpresa' || (robos && id === 'proprio') || mundos().includes(id);
  const dados = id => D(id) ? [D(id).nome, D(id).desc, D(id).capa] : LIVRES[id] || MUNDO[id] || MUNDO.familia;
  const nome = id => dados(id)[0];
  const capa = id => { const c = CARTAS[dados(id)[2]], f = c && T.arteDe(c); return f ? `<img src="${T.urlArte(f, false)}" alt="" loading="lazy" decoding="async">` : ic('cartas'); };
  const ladrilho = (id, on) => `<button class="dk${on ? ' on' : ''}" data-dk="${id}"${on ? ' aria-current="true"' : ''}><i>${capa(id)}</i><span><b>${esc(nome(id))}</b><small>${esc(dados(id)[1])}</small></span></button>`;
  const grupos = robos => [['Sorteados', [...(robos ? ['proprio'] : []), 'mistura', 'surpresa']], ...Decks.GRUPOS.map(([g, t]) => [t, Object.keys(DECKS_PRONTOS).filter(id => D(id).grupo === g)]), ['De um mundo', mundos()]];
  const lista = (atual, robos) => grupos(robos).map(([t, L]) => `<section class="dk-g"><h3>${t}</h3><div class="dk-l">${L.map(id => ladrilho(id, id === atual)).join('')}</div></section>`).join('');
  // no menu: o baralho escolhido, com a capa; o clique abre a janela
  const cartao = (k, id, extra = '') => `<button class="dk dk-meu" data-escolhe="${k}"><i>${capa(id)}</i><span><b>${esc(nome(id))}</b><small>${esc(dados(id)[1])}</small>${extra}</span><em>Trocar</em></button>`;
  function escolher(titulo, atual, { robos = false } = {}) {
    return new Promise(res => {
      const d = document.createElement('div'); d.className = 'dk-jan'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', titulo);
      d.innerHTML = `<div class="dk-cx"><header><h2>${esc(titulo)}</h2><button class="bt" data-x>Fechar</button></header><div class="dk-rola">${lista(atual, robos)}</div></div>`;
      document.body.append(d); const on = d.querySelector('.dk.on'); if (on) { on.scrollIntoView({ block: 'center' }); on.focus({ preventScroll: true }); }
      const fim = v => { d.remove(); removeEventListener('keydown', tecla, true); res(v); };
      const tecla = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); fim(null); } }; addEventListener('keydown', tecla, true);
      d.onclick = e => { const b = e.target.closest('[data-dk]'); if (b) return fim(b.dataset.dk); if (e.target === d || e.target.closest('[data-x]')) fim(null); };
    });
  }

  /* ===== a tela ===== */
  const E = { aba: 'cartas', tipo: 'todas', mundo: '', quem: '', attr: '', ordem: 'tipo', busca: '', carta: '', deck: '', rola: 0 };
  const TIPOS = [['todas', 'Todas'], ['parente', 'Personagens'], ['truque', 'Truques'], ['equip', 'Equipamentos'], ['lugar', 'Lugares'], ['indireta', 'Indiretas'], ['sincro', 'Sincros'], ['fusao', 'Fusões']];
  const tipoDe = c => c.sincro ? 'sincro' : c.fusao ? 'fusao' : c.tipo === 'truque' ? (c.sub === 'lugar' ? 'lugar' : c.sub === 'equip' ? 'equip' : 'truque') : c.tipo;
  let cat = null; const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function catalogo() {
    if (cat) return cat; cat = {};
    const pondo = (O, mais) => { for (const [id, c] of Object.entries(O || {})) { const x = { ...c, ...mais, id, uid: 'g-' + id, dono: 0, buffAtk: 0 }; if (c.ficha || !T.arteDe(x)) continue; x.gal = { tipo: tipoDe(x), mundo: c.mundo === 'mesa' || !c.mundo ? 'familia' : c.mundo, txt: semAcento([c.nome, c.efeito, c.resumo, c.papel, ...[].concat(c.hab || []).map(h => h.texto)].join(' ')) }; cat[id] = x; } };
    pondo(CARTAS); pondo(window.SINCROS, { sincro: true }); pondo({ ...window.FUSOES, ...window.FUSOES_MESA }, { fusao: true });
    return cat;
  }
  const PAPEL = { Carlos: 'O Dono da Casa', Virna: 'Grande Amor', Pedro: 'O Hóspede', Milena: 'Prima' };
  // as pessoas da busca rápida: os quatro e quem tem baralho (os nomes já vêm trocados pelo nomes.js)
  const pessoas = () => [...new Set(Object.values(DECKS_PRONTOS).filter(d => d.grupo === 'pessoas').flatMap(d => d.gente))];
  const eh = (c, n) => ` ${c.nome} `.replace(/[,.!?:]/g, " ").includes(` ${n} `) || (!!PAPEL[n] && c.papel === PAPEL[n]);
  const nomeOrdem = (a, b) => a.nome.localeCompare(b.nome, 'pt');
  const plural = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;
  function agrupa(L) {
    const G = new Map(), poe = (k, c) => { if (!G.has(k)) G.set(k, []); G.get(k).push(c); }, ordTipo = TIPOS.map(t => t[0]), est = c => c.nivel || 0;
    if (E.ordem === 'nome') { L.sort(nomeOrdem); for (const c of L) poe((semAcento(c.nome.replace(/^["“']/, ''))[0] || '#').toUpperCase(), c); return [...G].sort((a, b) => a[0].localeCompare(b[0])); }
    if (E.ordem === 'atk') { for (const c of L.filter(c => c.tipo === 'parente').sort((a, b) => b.atk - a.atk || nomeOrdem(a, b))) poe(c.atk >= 3000 ? 'ATQ 3000 ou mais' : `ATQ ${Math.floor(c.atk / 500) * 500} a ${Math.floor(c.atk / 500) * 500 + 499}`, c); return [...G]; }
    if (E.ordem === 'mundo') { const M = Object.keys(MUNDO); L.sort((a, b) => M.indexOf(a.gal.mundo) - M.indexOf(b.gal.mundo) || ordTipo.indexOf(a.gal.tipo) - ordTipo.indexOf(b.gal.tipo) || est(b) - est(a) || nomeOrdem(a, b)); for (const c of L) poe(MUNDO[c.gal.mundo][0], c); return [...G]; }
    L.sort((a, b) => ordTipo.indexOf(a.gal.tipo) - ordTipo.indexOf(b.gal.tipo) || est(b) - est(a) || (b.atk || 0) - (a.atk || 0) || nomeOrdem(a, b));
    for (const c of L) { const t = TIPOS.find(t => t[0] === c.gal.tipo)[1]; poe(c.gal.tipo === 'parente' ? `${t} de ${plural(est(c), 'estrela')}` : t, c); }
    return [...G];
  }
  const filtra = () => { const q = semAcento(E.busca.trim()).split(/\s+/).filter(Boolean); return Object.values(catalogo()).filter(c => (!E.mundo || c.gal.mundo === E.mundo) && (!E.quem || eh(c, E.quem)) && (!E.attr || c.attr === E.attr || c.alvoAttr === E.attr) && q.every(p => c.gal.txt.includes(p))); };

  // desenha só o que está perto da tela, umas poucas por quadro, e esvazia o que ficou longe
  let olho = null, fila = [], rodando = false;
  function enche() { rodando = false; const t0 = performance.now(); while (fila.length && performance.now() - t0 < 7) { const e = fila.shift(); if (e.perto && !e.firstElementChild) e.innerHTML = T.htmlCarta(catalogo()[e.dataset.gal], { solta: true }) + (e.dataset.n ? `<i class="xt-n">${e.dataset.n}x</i>` : ''); } if (fila.length) pede(); }
  const pede = () => { if (!rodando) { rodando = true; requestAnimationFrame(enche); } };
  function vigia(raiz) {
    if (olho) olho.disconnect(); fila = [];
    olho = new IntersectionObserver(L => { for (const { target: e, isIntersecting: v } of L) { e.perto = v; if (v) { if (!e.firstElementChild) fila.push(e); } else if (e.firstElementChild) e.textContent = ''; } pede(); }, { root: raiz, rootMargin: '700px 0px' });
    raiz.querySelectorAll('.cl-c').forEach(e => olho.observe(e));
  }
  const casa = (c, n) => `<button class="cl-c${c.id === E.carta ? ' on' : ''}" data-gal="${c.id}"${n > 1 ? ` data-n="${n}"` : ''} aria-label="${esc(c.nome)}"></button>`;
  const grade = (tit, L, n) => `<section class="cl-g"><h3>${esc(tit)} <i>${n ?? L.length}</i></h3><div class="cl-l">${L.map(x => Array.isArray(x) ? casa(x[0], x[1]) : casa(x)).join('')}</div></section>`;

  function pintaCartas() {
    const base = filtra(), L = E.tipo === 'todas' ? base : base.filter(c => c.gal.tipo === E.tipo), G = agrupa([...L]), cx = inicio.querySelector('.cl-rola');
    inicio.querySelectorAll('[data-tipo]').forEach(b => { const t = b.dataset.tipo; b.classList.toggle('on', t === E.tipo); b.querySelector('i').textContent = t === 'todas' ? base.length : base.filter(c => c.gal.tipo === t).length; });
    cx.innerHTML = G.length ? G.map(([t, X]) => grade(t, X)).join('') : `<p class="cl-nada">Nenhuma carta com esses filtros. <button class="link" data-limpa>Limpar os filtros</button></p>`;
    inicio.querySelector('[data-limpa-topo]').hidden = !(E.mundo || E.quem || E.attr || E.busca || E.tipo !== 'todas');
    vigia(cx);
    if (!L.some(c => c.id === E.carta)) E.carta = G.length ? G[0][1][0].id : ''; mostra(E.carta);
  }
  // a carta escolhida, inteira, na coluna da direita (no celular ela abre por cima)
  function mostra(id) {
    E.carta = id; inicio.querySelectorAll('.cl-c.on').forEach(e => e.classList.remove('on')); const e = inicio.querySelector(`.cl-c[data-gal="${CSS.escape(id)}"]`); if (e) e.classList.add('on');
    const a = inicio.querySelector('.cl-lado'), c = catalogo()[id]; if (!a) return; if (!c) { a.innerHTML = ''; return; }
    const em = Object.keys(DECKS_PRONTOS).filter(d => { const L = Decks.monta(d, 40); return L.includes(id) || L.extra.includes(id); });
    a.innerHTML = `<div class="cl-carta">${T.htmlCarta(c, { solta: true })}</div><div class="cl-txt"><b>${esc(c.nome)}</b>${T.texto(c)}</div><p class="cl-de">${esc(MUNDO[c.gal.mundo][0])}${c.historia ? ' · também no Modo História' : ''}</p>${em.length ? `<div class="cl-em"><small>Está nos baralhos</small>${em.map(d => `<button data-abre="${d}">${esc(nome(d))}</button>`).join('')}</div>` : ''}`;
  }
  const sel = (k, rot, ops) => `<label class="cl-sel"><span>${rot}</span><select data-sel="${k}">${ops.map(([v, r]) => `<option value="${esc(v)}"${E[k] === v ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select></label>`;
  function tela() {
    const T0 = [['cartas', 'Cartas'], ['baralhos', 'Baralhos']];
    T.palco(`<div class="cl ${E.aba}"><header class="cl-topo"><h1>Coleção</h1><nav>${T0.map(([k, r]) => `<button class="${E.aba === k ? 'on' : ''}" data-cl="${k}">${r}</button>`).join('')}</nav>
      ${E.aba === 'cartas' ? `<input type="search" placeholder="Buscar por nome ou efeito" aria-label="Buscar carta" value="${esc(E.busca)}">` : ''}</header>
      ${E.aba === 'cartas' ? `<div class="cl-filtros"><div class="cl-tipos">${TIPOS.map(([k, r]) => `<button data-tipo="${k}">${r} <i></i></button>`).join('')}</div>
        <div class="cl-sels">${sel('mundo', 'Mundo', [['', 'Todos'], ...mundos().map(m => [m, MUNDO[m][0]])])}${sel('quem', 'Quem', [['', 'Todo mundo'], ...pessoas().map(n => [n, n])])}${sel('attr', 'Atributo', [['', 'Todos'], ...Object.entries(ATRIBUTOS)])}${sel('ordem', 'Organizar por', [['tipo', 'Tipo e estrelas'], ['mundo', 'Mundo'], ['atk', 'ATQ'], ['nome', 'Nome']])}<button class="link" data-limpa-topo data-limpa hidden>Limpar</button></div></div>
      <div class="cl-corpo"><div class="cl-rola"></div><aside class="cl-lado"></aside></div>`
        : `<div class="cl-corpo"><div class="cl-rola"></div><aside class="cl-lado"></aside></div>`}</div>`);
    if (E.aba === 'cartas') pintaCartas(); else pintaBaralhos();
    inicio.querySelector('.cl-rola').scrollTop = E.rola;
  }
  function pintaBaralhos() {
    const cx = inicio.querySelector('.cl-rola'), lado = inicio.querySelector('.cl-lado');
    if (!E.deck) { cx.innerHTML = lista(T.cfg().mundo, false); lado.hidden = true; return; }
    const id = E.deck, d = D(id); lado.hidden = !d;
    const topo = `<div class="dk-topo"><i>${capa(id)}</i><div><h2>${esc(nome(id))}</h2><p>${esc(dados(id)[1])}</p>%</div><div class="dk-bts"><button class="bt forte" data-usa="${id}">${ic('play')} Jogar com este</button><button class="bt" data-volta-dk>Ver os outros</button></div></div>`;
    if (!d) { cx.innerHTML = topo.replace('%', '<p>As cartas são sorteadas a cada duelo.</p>'); return; }
    const L = Decks.monta(id, +T.cfg().baralho || 40), C = catalogo(), conta = new Map(), ex = new Map(); for (const x of L) conta.set(x, (conta.get(x) || 0) + 1); for (const x of L.extra) ex.set(x, (ex.get(x) || 0) + 1);
    const itens = [...conta].filter(([x]) => C[x]).map(([x, n]) => [C[x], n]).sort(([a], [b]) => (b.nivel || 0) - (a.nivel || 0) || (b.atk || 0) - (a.atk || 0) || nomeOrdem(a, b)), t = k => itens.filter(([c]) => k.includes(c.gal.tipo)), soma = X => X.reduce((n, x) => n + x[1], 0);
    const G = [['Personagens', t(['parente'])], ['Truques', t(['truque', 'equip', 'lugar'])], ['Indiretas', t(['indireta'])], ['Baralho extra', [...ex].filter(([x]) => C[x]).map(([x, n]) => [C[x], n])]].filter(g => g[1].length);
    cx.innerHTML = topo.replace('%', `<p class="dk-num">${L.length} cartas: ${G.slice(0, 3).map(([n, X]) => `${soma(X)} ${n}`).join(', ')}</p>`) + G.map(([n, X]) => grade(n, X, soma(X))).join('');
    vigia(cx); mostra(conta.has(E.carta) || ex.has(E.carta) ? E.carta : G[0][1][0][0].id);
  }
  const abre = id => { E.aba = 'baralhos'; E.deck = id; E.rola = 0; tela(); };
  // devolve true quando o clique era desta tela
  function clique(ev) {
    const q = s => ev.target.closest(s); let b; if (!inicio.querySelector('.cl')) return false;
    if (b = q('[data-cl]')) { E.aba = b.dataset.cl; E.deck = ''; E.rola = 0; tela(); return true; }
    if (b = q('[data-tipo]')) { E.tipo = b.dataset.tipo; pintaCartas(); inicio.querySelector('.cl-rola').scrollTop = 0; return true; }
    if (q('[data-limpa]')) { Object.assign(E, { tipo: 'todas', mundo: '', quem: '', attr: '', busca: '' }); E.rola = 0; tela(); return true; }
    if (b = q('[data-gal]')) { const ja = b.dataset.gal === E.carta; mostra(b.dataset.gal); if (ja || !inicio.querySelector('.cl-lado').offsetWidth) T.ampliar(catalogo()[E.carta]); return true; }
    if (q('.cl-carta')) { T.ampliar(catalogo()[E.carta]); return true; }
    if (b = q('[data-abre]')) { abre(b.dataset.abre); return true; }
    if (b = q('[data-dk]')) { abre(b.dataset.dk); return true; }
    if (q('[data-volta-dk]')) { E.deck = ''; E.rola = 0; tela(); return true; }
    if (b = q('[data-usa]')) { T.usar(b.dataset.usa); return true; }
    return false;
  }
  let esperaB = 0;
  inicio.addEventListener('input', ev => { if (ev.target.matches('.cl input[type="search"]')) { E.busca = ev.target.value; clearTimeout(esperaB); esperaB = setTimeout(pintaCartas, 140); } });
  inicio.addEventListener('change', ev => { const s = ev.target.closest('[data-sel]'); if (s) { E[s.dataset.sel] = s.value; pintaCartas(); inicio.querySelector('.cl-rola').scrollTop = 0; } });
  // voltar uma tela (botão direito): do baralho aberto para a lista; senão, para o menu
  const volta = () => { if (E.aba === 'baralhos' && E.deck) { E.deck = ''; E.rola = 0; tela(); return true; } return false; };
  return { mundos, tela, escolher, nome, cartao, existe, clique, volta, abre, dados };
};
