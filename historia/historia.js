/* Duelo em Família · Modo História: as páginas (escolha da campanha, capa, lados, capítulo, mapa, galeria e finais).
   As campanhas ficam em campanha.js e campanha-espaco.js; o duelo acontece em ../jogo/?historia e volta para cá com o resultado.
   Guardado no navegador: a campanha em andamento (C.chave), as estrelas e a galeria (C.chave + '-galeria', que não zeram
   quando se começa de novo) e qual campanha está aberta (duelo-historia-campanha). */
(() => {
  const app = document.getElementById('app'), fundo = document.getElementById('fundo');
  // campanha com emObras só aparece no navegador de quem está montando (localStorage 'duelo-dev')
  const TODAS = Object.values(window.CAMPANHAS).filter(K => !K.emObras || localStorage.getItem('duelo-dev')), QUAL = 'duelo-historia-campanha';
  const SITE = new Set(window.ARTES_SITE || []), LARGOS = new Set(window.CAMPOS_PC || []), CORPOS = new Set(window.CORPOS || []), CENAS = new Set(window.CENAS || []), VIDEOS = new Set(window.CENAS_VIDEO || []);
  const PC = matchMedia('(min-width: 1000px) and (pointer: fine)').matches;
  const cv = window.CAMPOS_V || 1, ev = window.CENAS_V || 1;
  let C, E, G; // a campanha aberta, o andamento dela, a galeria dela
  /* v176 · na sala online (../jogo abre esta página num quadro, com ?sala): SALA fala com a mesa. Quem criou a sala conduz, e cada
     página que ele abre aparece também no outro aparelho (CONV = o convidado, que só acompanha). O andamento tem chave própria. */
  const SALA = /[?&]sala\b/.test(location.search) && window.parent !== window ? window.parent.__campanha : null, CONV = !!SALA && !SALA.host;
  const chaveDe = K => K.chave + (SALA ? '-online' : '');
  const mostrou = (pag, mais = {}) => { if (SALA && !CONV) SALA.mostrar({ pag, id: C && C.id, E, ...mais }); };

  /* ---------- guardar e ler ---------- */
  const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || padrao; } catch (e) { return padrao; } };
  const salvar = () => localStorage.setItem(chaveDe(C), JSON.stringify(E));
  // v166: o sorteio do baralho. A página mostra o baralho deste sorteio, o duelo usa o mesmo, e cada "Duelar" já deixa pronto o próximo
  const novoSorteio = () => Math.random().toString(36).slice(2, 10);
  const andamento = K => { const e = ler(chaveDe(K), null); if (e) { if (SALA) e.eu = SALA.eu; e.ganhos = e.ganhos || { bem: [], mal: [] }; e.trilha = e.trilha || []; e.eu = e.eu || e.bem; if (e.cap && !K.capitulos[e.cap]) e.cap = K.inicio; } return e; };
  function galeriaDe(K) {
    const g = Object.assign({ est: {}, obj: {}, cenas: [], finais: [] }, ler(K.chave + '-galeria', {})), e = andamento(K);
    // quem já jogava antes da galeria existir não perde o que viu
    if (e) { const v = e.bem === 'Carlos' ? 'c' : 'v'; for (const t of e.trilha) marca(g.cenas, `${t.cap}-${v}`); if (e.cap) marca(g.cenas, `${e.cap}-${v}`); if (e.fim) marca(g.finais, `${e.fim}-${v}`); }
    return g;
  }
  const marca = (L, x) => { if (!L.includes(x)) L.push(x); };
  const salvarG = () => localStorage.setItem(C.chave + '-galeria', JSON.stringify(G));
  function usar(id) {
    C = TODAS.find(K => K.id === id) || TODAS[0]; E = andamento(C); if (E && !E.semente) { E.semente = novoSorteio(); salvar(); } G = galeriaDe(C); salvarG();
    document.documentElement.dataset.mundo = C.mundo; localStorage.setItem(QUAL, C.id);
  }

  /* ---------- ajudantes ---------- */
  const ARTE = f => `../jogo/artes/${f}.jpg`;
  const fotoDe = id => { const c = CARTAS[id]; return (c && [].concat(c.fotoH || [], c.foto || []).find(f => SITE.has(f))) || null; };
  // a arte de uma carta (ou o emoji, enquanto a arte não chega)
  const imgCarta = (id, cls = '') => { const f = fotoDe(id); return f ? `<img class="${cls}" src="${ARTE(f)}" alt="">` : `<div class="${cls} emoji">${(CARTAS[id] || {}).arte || '❔'}</div>`; };
  const retrato = (lado, nome, K = C) => { const id = (K.chefes[lado] || {})[nome]; return fotoDe(id) ? ARTE(fotoDe(id)) : ARTE(K.retratos[lado][nome]); };
  // o rosto do duelista em traje (o mesmo do painel do duelo); sem ele, a arte da carta enquadrada no rosto
  const ROSTOS_ = new Set(window.ROSTOS || []);
  const rosto = (lado, nome, j = 'calma', K = C) => { const n = `${K.mundo === 'fantasia' ? '' : K.mundo + '-'}${nome.toLowerCase()}-${lado}-${j}`; return ROSTOS_.has(n) ? `<img class="rosto" src="../jogo/reacoes/rosto-${n}.webp?v=${cv}" alt="">` : `<img class="rosto da-carta" src="${retrato(lado, nome, K)}" alt="">`; };
  const outro = n => n === 'Carlos' ? 'Virna' : 'Carlos';
  // ícones de traço, iguais em qualquer computador (os emojis mudam de desenho e de tamanho)
  const IC = { jogar: '<path d="M5 19 18.5 5.5M18.5 5.5h-4M18.5 5.5v4M19 19 5.5 5.5M5.5 5.5h4M5.5 5.5v4M4 15.5 8.5 20M20 15.5 15.5 20"/>', novo: '<path d="M19 12a7 7 0 1 1-2.2-5.1M19 4v4h-4"/>', mapa: '<path d="M9 5 4 7v12l5-2 6 2 5-2V5l-5 2-6-2ZM9 5v12M15 7v12"/>', galeria: '<path d="M4 5h16v14H4ZM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9.2h.1"/>', trocar: '<path d="M4 9h14M14.5 5.5 18 9l-3.5 3.5M20 15H6M9.500 11.500 6 15l3.500 3.500"/>', sair: '<path d="M10 6 4.500 11.500 10 17M5 11.500h10a4.500 4.500 0 0 1 0 9h-1"/>', cartas: '<path d="M7 7.500 15.500 5l3.500 11.500L10.500 19ZM7 9l-2.500.8 3 9.200 2.500-.8"/>' };
  const ico = k => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const nomeLado = l => l === 'bem' ? 'O Bem' : 'O Mal';
  /* as marcas dos textos: {C:texto|V:texto} muda conforme quem está do lado do mal; {heroi} {vilao} = o nome; {Heroi} {Vilao} = o título */
  const txt = s => marcas(esc(s)); // para escrever na página
  // sem escapar: para o que a mesa escreve como texto puro (as falas do cara a cara)
  function marcas(s) {
    const bem = E ? E.bem : 'Carlos', mal = outro(bem);
    return String(s).replace(/\{C:([^|{}]*)\|V:([^{}]*)\}/g, (_, c, v) => (mal === 'Carlos' ? c : v))
      .replace(/\{heroi\}/g, bem).replace(/\{vilao\}/g, mal).replace(/\{Heroi\}/g, C.papeis.bem[bem]).replace(/\{Vilao\}/g, C.papeis.mal[mal]);
  }
  const ladoDe = nome => nome === E.bem ? 'bem' : 'mal';
  const quemDe = lado => lado === 'bem' ? E.bem : outro(E.bem);
  const versao = (bem = E ? E.bem : 'Carlos') => bem === 'Carlos' ? 'c' : 'v';
  const cenarioUrl = id => LARGOS.has(id) ? `../jogo/campos/pc/${id}.jpg?v=${cv}` : `../jogo/campos/${id}.jpg?v=${cv}`;
  const temCenario = id => (window.CAMPOS_SITE || []).includes(id) || LARGOS.has(id);
  const fundoDe = f => { fundo.style.backgroundImage = `url("${f}")`; };
  // o desenho de corpo inteiro (a fantasia guarda sem o mundo no nome; as outras campanhas, com ele)
  const corpoDe = (quem, lado, j = 'ataque', K = C) => { const n = x => `corpo-${K.mundo === 'fantasia' ? '' : K.mundo + '-'}${quem.toLowerCase()}-${lado}-${x}`; return [j, 'ataque'].map(n).find(x => CORPOS.has(x)) || null; };
  // quem já olha para a direita no desenho não precisa ser espelhado quando fica à esquerda
  const OLHA_DIREITA = new Set(['corpo-virna-bem-ataque']);
  const corpoImg = (quem, lado, K = C, cls = '') => { const a = corpoDe(quem, lado, 'ataque', K); return `<img class="${cls}${a && OLHA_DIREITA.has(a) ? ' dir' : ''}" src="${a ? `../jogo/reacoes/${a}.webp` : retrato(lado, quem, K)}" alt="">`; };
  const estrelas = (n, de = 3) => Array.from({ length: de }, (_, i) => `<span class="est ${i < n ? 'on' : ''}">★</span>`).join('');
  const total = (g, K) => Object.values(g.est).reduce((a, b) => a + b, 0) + ' / ' + Object.keys(K.capitulos).length * 3;
  // o convidado só abre o que é dele (mapa, galeria e baralhos); o resto é de quem conduz
  const on = (k, f) => { const b = app.querySelector(`[data-ir="${k}"]`); if (!b) return; if (CONV && !['mapa', 'galeria', 'baralhos'].includes(k)) { b.remove(); return; } b.onclick = f; };
  const oOutro = SALA ? 'online' : 'robô';
  const online = cls => SALA ? '' : `<a class="${cls}" href="../jogo/?online=historia">Jogar online</a>`;
  const praMesa = SALA ? (CONV ? 'Sair da sala' : 'Voltar para a sala') : 'Ir para a mesa de sempre';

  /* ---------- a cena do capítulo: a pintada (com vídeo, se tiver) ou, enquanto ela não existe, a montada com o cenário e os dois ---------- */
  function cenaHtml(cap, bem, { fim = false, video = true, cls = '' } = {}) {
    const K = fim ? C.finais[cap] : C.capitulos[cap], v = versao(bem), n = `cena-${fim ? 'fim-' : ''}${cap}-${v}`;
    if (CENAS.has(n)) {
      const vid = video && VIDEOS.has(n);
      return `<div class="cena-cap ${cls}${vid ? ' com-video' : ''}">${vid ? `<video src="../jogo/cenas/${n}.mp4?v=${ev}" poster="../jogo/cenas/${n}.jpg?v=${ev}" autoplay muted loop playsinline></video>` : `<img src="../jogo/cenas/${n}.jpg?v=${ev}" alt="">`}</div>`;
    }
    const cen = fim ? K.cenario || Object.values(C.capitulos).filter(x => x.bem.fim === cap || x.mal.fim === cap).map(x => x.cenario)[0] : K.cenario;
    if (!cen || !temCenario(cen)) return '';
    return `<div class="cena-cap montada ${cls}"><div class="bg" style="background-image:url('${cenarioUrl(cen)}')"></div>${corpoImg(bem, 'bem', C, 'h')}${corpoImg(outro(bem), 'mal', C, 'v')}</div>`;
  }

  /* ---------- o baralho de um lado neste capítulo ---------- */
  const baralho = (lado, cap = E.cap) => C.montar(lado, quemDe(lado), cap, E.ganhos[lado] || [], E.semente); // v143: o mesmo para a página e o teste
  function listaBaralho(lado) {
    const { base, novas } = baralho(lado), cont = new Map(), nova = new Set(novas);
    for (const id of [...base, ...novas]) if (CARTAS[id]) cont.set(id, (cont.get(id) || 0) + 1);
    const grupo = f => [...cont].filter(([id]) => f(CARTAS[id])).sort((a, b) => (CARTAS[b[0]].nivel || 0) - (CARTAS[a[0]].nivel || 0));
    const li = ([id, n]) => `<li class="${nova.has(id) ? 'nova' : ''}" data-carta="${id}" tabindex="0">${n > 1 ? n + '× ' : ''}${esc(CARTAS[id].nome)}${nova.has(id) ? '\u00a0✦' : ''}</li>`;
    const soma = [...cont.values()].reduce((a, b) => a + b, 0);
    return `<div><h4 style="color:${lado === 'bem' ? '#9cc8ff' : '#ff9a9f'}">${nomeLado(lado)} · ${esc(quemDe(lado))} · ${soma} cartas</h4><ul>${grupo(c => c.tipo === 'parente').map(li).join('')}</ul><ul style="margin-top:6px;opacity:.85">${grupo(c => c.tipo !== 'parente').map(li).join('')}</ul></div>`;
  }

  // v166: a carta por inteiro ao lado da lista (o mesmo texto que ela tem na mesa da história)
  const SUBTIPO = { normal: 'Normal', rapida: 'Rápido', lugar: 'Lugar', resposta: 'de Resposta', equip: 'de Equipamento', continua: 'Contínuo' };
  function vitrine(id) {
    const c = { ...CARTAS[id], ...(CARTAS[id].naHistoria || {}) }, gente = c.tipo === 'parente', n = c.nivelHist || c.nivel || 4;
    const tipo = gente ? `Personagem · ${n} ${n > 1 ? 'estrelas' : 'estrela'}` : `${c.tipo === 'indireta' ? 'Indireta' : 'Truque'} ${SUBTIPO[c.sub] || 'Normal'}`.replace('Indireta Contínuo', 'Indireta Contínua');
    const H = gente ? [].concat(c.hab || [], c.habHist || []) : [], chama = [].concat(c.chama || [], ...H.filter(h => h.fx === 'casal').map(h => h.nomes || []))[0];
    const T = gente ? H.map(h => h.texto).filter(Boolean) : [c.efeito];
    if (chama) T.unshift(`Invocação Especial: com ${chama} no seu campo, ${n >= 5 ? 'entra da mão sem sacrifício e' : 'pode entrar da mão'} sem gastar a invocação do turno.`);
    return `<div class="vt vt-${c.tipo}">${imgCarta(id, 'vt-arte')}<div class="vt-tx"><b>${esc(c.nome)}</b><small>${tipo}${gente ? ` · ATQ ${c.atk} · DEF ${c.def}` : ''}</small>${T.map(t => `<p>${esc(t)}</p>`).join('') || '<p>Sem efeito.</p>'}${c.sabor ? `<i>${esc(c.sabor)}</i>` : ''}</div></div>`;
  }
  function verBaralhos(K) {
    const d = janela('baralhos', `<div class="q"><div class="topo"><div><div class="sub">Capítulo ${K.n} · ${txt(K.titulo)}</div><h2>Os baralhos deste duelo</h2></div><button class="bt fino" data-x>Fechar</button></div><p class="nota-nova"><b>✦</b> cartas próprias deste capítulo. Metade de cada baralho é sorteada: no próximo duelo vêm outras.</p><div class="com-vitrine"><div class="cartas">${listaBaralho('bem')}${listaBaralho('mal')}</div><aside class="vitrine" aria-live="polite"></aside></div></div>`);
    const V = d.querySelector('.vitrine'); let agora = '';
    const mostra = li => { if (!li || li.dataset.carta === agora) return; agora = li.dataset.carta; d.querySelectorAll('li.ve').forEach(x => x.classList.remove('ve')); li.classList.add('ve'); V.innerHTML = vitrine(agora); };
    d.addEventListener('mouseover', e => mostra(e.target.closest('[data-carta]'))); d.addEventListener('focusin', e => mostra(e.target.closest('[data-carta]')));
    mostra(d.querySelector('li.nova') || d.querySelector('[data-carta]'));
  }

  /* ================= escolher a campanha ================= */
  function campanhas() {
    const N = ['Campanha 1', 'Campanha 2', 'Campanha 3'];
    app.innerHTML = `<section class="campanhas"><div class="topo"><span>Modo História</span><nav>${online('')}<a href="../jogo/">${praMesa}</a></nav></div>
      ${TODAS.map((K, i) => {
        const e = andamento(K), g = galeriaDe(K), bem = e ? e.bem : (i % 2 ? 'Virna' : 'Carlos');
        const onde = e && e.fim ? 'Terminada' : e && e.cap ? `Capítulo ${K.capitulos[e.cap].n} de 4` : 'Ainda não começou';
        return `<button class="cartaz" data-c="${K.id}" data-mundo="${K.mundo}"><div class="bg" style="background-image:url('${cenarioUrl(K.capa)}')"></div>
          <div class="duo">${corpoImg(bem, 'bem', K)}${corpoImg(outro(bem), 'mal', K)}</div>
          <div class="tx"><div class="num">${N[i] || ''}</div><h2>${esc(K.titulo)}</h2><p>${esc(K.resumo)}</p>
          <div class="pe"><span>${esc(onde)}</span><span><b>★</b> ${total(g, K)}</span><span>${new Set(g.finais.map(x => x.replace(/-[cv]$/, ''))).size} de ${Object.keys(K.finais).length} finais</span></div></div></button>`;
      }).join('')}</section>`;
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (CONV) return; usar(b.dataset.c); capa(); });
    mostrou('campanhas');
  }

  /* ================= capa ================= */
  let poeira = null;
  // v151: a capa do computador, como a tela inicial de um jogo (cena em tela cheia, os dois se encarando e o menu)
  function capaPC() {
    const bem = E ? E.bem : 'Carlos', mal = outro(bem);
    const capCena = E && E.cap ? E.cap : (E && E.fim ? null : C.inicio);
    // o cenário do capítulo, sem gente (os dois aparecem de corpo inteiro na frente)
    const bg = cenarioUrl((capCena && C.capitulos[capCena].cenario) || C.capa);
    const feitos = E ? E.trilha.length : 0, etapas = 4;
    const barra = Array.from({ length: etapas }, (_, i) => `<i class="${E && E.trilha[i] ? E.trilha[i].venceu : (E && E.cap && i === feitos ? 'agora' : '')}"></i>`).join('');
    const nCap = E && E.cap ? C.capitulos[E.cap].n : 0, tem = E && (E.cap || E.fim), nFins = Object.keys(C.finais).length;
    app.innerHTML = `<section class="capa-pc"><div class="bg" style="background-image:url('${bg}')"></div><div class="vinheta"></div><canvas class="po"></canvas>
      <div class="chao"></div>
      <div class="duo"><div class="p bem">${corpoImg(bem, 'bem')}<span class="nome">${esc(C.papeis.bem[bem])}</span></div><div class="x">×</div><div class="p mal">${corpoImg(mal, 'mal')}<span class="nome">${esc(C.papeis.mal[mal])}</span></div></div>
      <div class="esq"><div class="selo entra">Duelo em Família · Modo História</div><h1 class="entra">${esc(C.titulo)}</h1><div class="sub2 entra">${esc(C.resumo)}</div>
        <nav>
          ${tem ? `<button class="forte" data-ir="continuar"><span class="ic">${ico('jogar')}</span><span>Continuar<small>${E.fim ? 'Ver o final: ' + txt(C.finais[E.fim].titulo) : 'Capítulo ' + nCap + ' · ' + txt(C.capitulos[E.cap].titulo)}</small></span></button>` : `<button class="forte" data-ir="nova"><span class="ic">${ico('jogar')}</span><span>Começar a campanha<small>Capítulo 1 · ${txt(C.capitulos[C.inicio].titulo)}</small></span></button>`}
          ${tem ? `<button data-ir="nova"><span class="ic">${ico('novo')}</span><span>Começar de novo<small>As estrelas e a galeria ficam</small></span></button>` : ''}
          <button data-ir="mapa"><span class="ic">${ico('mapa')}</span><span>Mapa e estrelas<small>★ ${total(G, C)} · ${nFins} finais</small></span></button>
          <button data-ir="galeria"><span class="ic">${ico('galeria')}</span><span>Galeria<small>As cenas que você já viu</small></span></button>
          ${TODAS.length > 1 ? `<button data-ir="campanhas"><span class="ic">${ico('trocar')}</span><span>Trocar de campanha<small>${TODAS.filter(K => K !== C).map(K => esc(K.titulo)).join(' · ')}</small></span></button>` : ''}
          ${SALA ? '' : `<a class="fino" href="../jogo/?online=historia"><span class="ic">${ico('trocar')}</span><span>Jogar online, Carlos e Virna</span></a>`}
          <a class="fino" href="../jogo/"><span class="ic">${ico('sair')}</span><span>${praMesa}</span></a>
        </nav>
        <div class="progresso entra">${barra}<span>${E && E.fim ? 'Campanha terminada' : tem ? `Capítulo ${nCap} de ${etapas}` : 'Campanha nova'}${E && tem ? ` · ${esc(E.eu)} joga do lado ${E.eu === E.bem ? 'do Bem' : 'do Mal'}` : ''}</span></div></div>
    </section>`;
    botoesCapa(); on('mapa', mapa); on('galeria', galeria); on('campanhas', campanhas);
    ligarPoeira(app.querySelector('canvas.po'));
  }
  function botoesCapa() {
    on('nova', () => escolha(E ? E.bem : 'Carlos', E ? E.eu : 'Carlos'));
    on('continuar', () => E.fim ? final() : capitulo());
  }
  // poeira e brasas subindo devagar (na nave, estrelas paradas passando devagar para o lado), sem piscar
  function ligarPoeira(tela) {
    if (poeira) cancelAnimationFrame(poeira);
    const cx = tela.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), nave = C.mundo === 'espaco';
    const tam = () => { tela.width = innerWidth * dpr; tela.height = innerHeight * dpr; };
    tam(); addEventListener('resize', tam);
    const P = Array.from({ length: nave ? 46 : 70 }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .004 + Math.random() * .012, d: Math.random() * 6.28, q: Math.random() < .35 }));
    let t0 = performance.now();
    const passo = agora => {
      if (!tela.isConnected) { poeira = null; removeEventListener('resize', tam); return; }
      const dt = Math.min(.05, (agora - t0) / 1000); t0 = agora;
      cx.clearRect(0, 0, tela.width, tela.height);
      for (const p of P) {
        if (nave) { p.x -= p.v * dt * 1.6; p.y += Math.sin(p.d += dt * .3) * .00015; if (p.x < -.02) { p.x = 1.02; p.y = Math.random(); } }
        else { p.y -= p.v * dt * 6; p.d += dt * .4; p.x += Math.sin(p.d) * .0004; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } }
        const x = p.x * tela.width, y = p.y * tela.height, r = p.r * dpr * (p.q ? 1.4 : 1), a = nave ? .7 : Math.min(1, (1 - p.y) * 3) * Math.min(1, p.y * 4);
        const g = cx.createRadialGradient(x, y, 0, x, y, r * 3);
        g.addColorStop(0, nave ? `rgba(215,228,236,${(p.q ? .45 : .26) * a})` : p.q ? `rgba(255,190,110,${.7 * a})` : `rgba(240,225,200,${.35 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = g; cx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
      }
      poeira = requestAnimationFrame(passo);
    };
    poeira = requestAnimationFrame(passo);
  }
  function capa() {
    mostrou('capa');
    if (PC) return capaPC();
    fundoDe(cenarioUrl(C.capa));
    app.innerHTML = `<section class="capa entra"><div>
      <div class="selo">Duelo em Família · Modo História</div>
      <h1>${esc(C.titulo)}</h1>
      <div class="sub">${esc(C.subtitulo)}</div>
      <div class="vs"><img class="a" src="${ARTE(C.retratos.bem.Carlos)}" alt=""><b>×</b><img class="b" src="${ARTE(C.retratos.bem.Virna)}" alt=""></div>
      <p>${esc(C.resumo)}</p>
      <div class="acoes" style="justify-content:center;margin-top:26px">
        ${E && (E.cap || E.fim) ? `<button class="bt forte" data-ir="continuar">Continuar · ${esc(E.fim ? 'ver o final' : 'Capítulo ' + C.capitulos[E.cap].n)}</button><button class="bt" data-ir="nova">Começar de novo</button>` : `<button class="bt forte" data-ir="nova">Começar a campanha</button>`}
        ${TODAS.length > 1 ? '<button class="bt fino" data-ir="campanhas">Trocar de campanha</button>' : ''}${online('bt fino')}<a class="bt fino" href="../jogo/">${praMesa}</a>
      </div></div></section>`;
    botoesCapa(); on('campanhas', campanhas);
  }

  /* ================= mapa da campanha =================
     Os capítulos por etapa, os caminhos do bem (azul) e do mal (vermelho), o que já foi jogado, as estrelas e os finais. */
  function janela(cls, html) {
    const d = document.createElement('div'); d.className = 'mapa ' + cls; d.innerHTML = html; document.body.append(d);
    const tecla = e => { if (e.key === 'Escape' && !document.querySelector('.ver-cena')) fechar(); };
    const fechar = () => { d.remove(); removeEventListener('keydown', tecla); };
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) fechar(); });
    addEventListener('keydown', tecla);
    return d;
  }
  function mapa() {
    const caps = Object.entries(C.capitulos), etapas = [1, 2, 3, 4].map(n => caps.filter(([, K]) => K.n === n));
    const foi = new Map((E ? E.trilha : []).map(t => [t.cap, t.venceu]));
    const no = (k, K) => `<div class="no ${foi.has(k) ? 'foi ' + foi.get(k) : ''} ${E && E.cap === k ? 'agora' : ''}" data-no="${k}"><img src="${ARTE(K.arte)}" alt=""><span><b>${txt(K.titulo)}</b><small>${foi.has(k) ? (foi.get(k) === 'bem' ? 'O Bem venceu' : 'O Mal venceu') : E && E.cap === k ? 'Você está aqui' : 'Capítulo ' + K.n}</small><span class="ests">${estrelas(G.est[k] || 0)}</span></span></div>`;
    const viu = new Set(G.finais.map(x => x.replace(/-[cv]$/, '')));
    const fins = Object.entries(C.finais).map(([k, F]) => `<div class="no final ${E && E.fim === k ? 'foi agora' : viu.has(k) ? 'foi' : ''}" data-no="fim-${k}"><img src="${ARTE(F.arte)}" alt=""><span><b>${txt(F.titulo)}</b></span></div>`).join('');
    const d = janela('', `<div class="q"><div class="topo"><div><div class="sub">${esc(C.titulo)} · ★ ${total(G, C)}</div><h2>Mapa da campanha</h2></div><button class="bt fino" data-x>Fechar</button></div>
      <div class="cols"><svg></svg>${etapas.map((L, i) => `<div class="col"><h4>Capítulo ${i + 1}</h4>${L.map(([k, K]) => no(k, K)).join('')}</div>`).join('')}<div class="col"><h4>Finais</h4>${fins}</div></div>
      <div class="leg"><span style="--c:var(--bem)">Se o Bem vencer</span><span style="--c:var(--mal)">Se o Mal vencer</span><span style="--c:var(--ouro2)">Caminho que você fez</span></div></div>`);
    // as linhas entre os capítulos
    requestAnimationFrame(() => {
      const cols = d.querySelector('.cols'), svg = d.querySelector('svg'), b0 = cols.getBoundingClientRect(), z = b0.width / cols.offsetWidth || 1; // z: a janela cresce em tela grande
      const pt = (k, esq) => { const r = d.querySelector(`[data-no="${k}"]`).getBoundingClientRect(); return [((esq ? r.left : r.right) - b0.left) / z, (r.top - b0.top + r.height / 2) / z]; };
      const ouro = getComputedStyle(document.documentElement).getPropertyValue('--ouro2').trim();
      let h = '';
      for (const [k, K] of caps) for (const lado of ['bem', 'mal']) {
        const S = K[lado], alvo = S.fim ? `fim-${S.fim}` : S.vai;
        const [x1, y1] = pt(k, false), [x2, y2] = pt(alvo, true), mx = (x1 + x2) / 2, dy = lado === 'bem' ? -4 : 4, fez = foi.get(k) === lado;
        h += `<path d="M${x1},${y1 + dy} C${mx},${y1 + dy} ${mx},${y2 + dy} ${x2},${y2 + dy}" fill="none" stroke="${fez ? ouro : lado === 'bem' ? '#4a9bff' : '#ff4a55'}" stroke-width="${fez ? 3.5 : 2}" stroke-opacity="${fez ? 1 : .45}"/>`;
      }
      svg.innerHTML = h;
    });
  }

  /* ================= galeria: as cenas dos capítulos e dos finais que já apareceram, nas duas versões ================= */
  function galeria() {
    const quem = { c: 'Carlos no Bem', v: 'Virna no Bem' };
    const item = (k, K, v, fim) => {
      const abriu = (fim ? G.finais : G.cenas).includes(`${k}-${v}`), bem = v === 'c' ? 'Carlos' : 'Virna';
      if (!abriu) return `<div class="g fechada"><span>${fim ? 'Final' : 'Capítulo ' + K.n}<br>ainda não visto</span></div>`;
      const n = `cena-${fim ? 'fim-' : ''}${k}-${v}`;
      return `<button class="g" data-ver="${k}" data-v="${v}" data-fim="${fim ? 1 : ''}">${CENAS.has(n) ? `<img src="../jogo/cenas/${n}.jpg?v=${ev}" alt="" loading="lazy">` : `<div class="bg" style="background-image:url('${ARTE(K.arte)}')"></div>`}<span>${txt2(K.titulo, bem)}</span></button>`;
    };
    const caps = Object.entries(C.capitulos).sort((a, b) => a[1].n - b[1].n), fins = Object.entries(C.finais);
    const n = G.cenas.length + G.finais.length, de = (caps.length + fins.length) * 2;
    const bloco = v => `<h3>${quem[v]}</h3><div class="grade">${caps.map(([k, K]) => item(k, K, v)).join('')}${fins.map(([k, K]) => item(k, K, v, true)).join('')}</div>`;
    const d = janela('galeria', `<div class="q"><div class="topo"><div><div class="sub">${esc(C.titulo)} · ${n} de ${de}</div><h2>Galeria</h2></div><button class="bt fino" data-x>Fechar</button></div>${bloco('c')}${bloco('v')}</div>`);
    d.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => verCena(b.dataset.ver, b.dataset.v === 'c' ? 'Carlos' : 'Virna', !!b.dataset.fim));
  }
  // o texto na versão de quem está no bem (a galeria mostra as duas)
  function txt2(s, bem) { const era = E; E = { ...(E || {}), bem }; const r = txt(s); E = era; return r; }
  function verCena(k, bem, fim) {
    const K = fim ? C.finais[k] : C.capitulos[k], d = document.createElement('div'); d.className = 'ver-cena';
    d.innerHTML = `<figure>${cenaHtml(k, bem, { fim }) || `<div class="cena-cap"><img src="${ARTE(K.arte)}" alt=""></div>`}<figcaption>${txt2(K.titulo, bem)}<small>${txt2(fim ? K.texto : K.abertura[0], bem)}</small></figcaption></figure>`;
    document.body.append(d);
    const fechar = () => { d.remove(); removeEventListener('keydown', tecla, true); }, tecla = e => { if (e.key === 'Escape') { e.stopPropagation(); fechar(); } };
    d.onclick = e => { if (!e.target.closest('video')) fechar(); }; addEventListener('keydown', tecla, true);
  }

  /* ================= quem fica de cada lado ================= */
  function escolha(bem = 'Carlos', eu = 'Carlos') {
    if (SALA) eu = SALA.eu;
    mostrou('escolha', { bem });
    const mal = outro(bem);
    fundoDe(cenarioUrl(C.capa));
    const hab = (lado, nome) => { const h = C.habilidades && C.habilidades[lado][nome]; return h ? `<small class="l-hab"><b>${desenhoDe(h.id, h.ico)} ${esc(h.nome)}</b>${esc(h.texto)}</small>` : ''; };
    const painel = (lado, nome) => `<div class="lado ${lado}"><img src="${retrato(lado, nome)}" alt=""><div class="l-tx"><div class="tit">${nomeLado(lado)} · <span class="robo">${nome === eu ? 'você' : oOutro}</span></div><b>${esc(C.papeis[lado][nome])}</b><small>${esc(C.lema[lado])}</small>${hab(lado, nome)}</div></div>`;
    app.innerHTML = `<div class="sub">${esc(C.titulo)}</div><h1 class="tit-lados">Quem fica de que lado?</h1>
      <div class="cx entra escolha"><div class="lados">${painel('bem', bem)}<div class="troca"><button class="bt" data-ir="trocar" title="Trocar os lados" aria-label="Trocar os lados">${ico('trocar')}</button></div>${painel('mal', mal)}</div>
        ${SALA ? '' : `<div class="eu">Você joga com <button class="${eu === 'Carlos' ? 'on' : ''}" data-eu="Carlos">Carlos</button><button class="${eu === 'Virna' ? 'on' : ''}" data-eu="Virna">Virna</button><span style="opacity:.7">· o outro lado é do robô</span></div>`}
        <p class="regra">Cada capítulo é um duelo 1×1 <b>sem limite de jogadas</b> (só 1 Invocação Normal por turno, como no Yu-Gi-Oh). Quem vence decide para onde a história vai, e cada vitória põe cartas novas no baralho daquele lado.${C.regraNova ? ` <b>${esc(C.regraNova.titulo)}:</b> ${esc(C.regraNova.texto)}` : ''}</p>
        <div class="acoes" style="justify-content:center"><button class="bt forte" data-ir="comecar">Começar</button><button class="bt fino" data-ir="capa">Voltar</button></div></div>`;
    on('trocar', () => escolha(mal, eu));
    app.querySelectorAll('[data-eu]').forEach(b => b.onclick = () => escolha(bem, b.dataset.eu));
    on('comecar', () => comecar(bem, eu));
    on('capa', capa);
  }
  function comecar(bem, eu) { E = { bem, eu, cap: C.inicio, trilha: [], ganhos: { bem: [], mal: [] }, semente: novoSorteio() }; salvar(); capitulo(); }

  /* ================= capítulo ================= */
  const trilha = () => `<div class="trilha">${E.trilha.map(t => `<i class="${t.venceu}">${C.capitulos[t.cap].n}. ${txt(C.capitulos[t.cap].titulo)}</i><em>›</em>`).join('')}${E.cap ? `<i class="agora">${C.capitulos[E.cap].n}. ${txt(C.capitulos[E.cap].titulo)}</i>` : ''}</div>`;
  // a linha das estrelas: vencer e os objetivos do capítulo
  const linhasObj = (cap, feitos) => [['vencer', 'Vença o duelo'], ...(C.capitulos[cap].duelo.objetivos || []).map(o => [o, OBJETIVOS[o].texto])]
    .map(([k, t]) => `<li class="${feitos.includes(k) ? 'on' : ''}"><span class="est ${feitos.includes(k) ? 'on' : ''}">★</span> ${esc(t)}</li>`).join('');
  // v163: o desenho de cada acontecimento e habilidade (o mesmo da mesa, em jogo/golpes), no lugar dos emojis
  const desenho = (nome, reserva = '') => { const u = (window.GOLPES_ART || []).includes(nome) ? `../jogo/golpes/${nome}.webp?v=${window.GOLPES_V || 1}` : (window.GOLPES_SVG || {})[nome]; return u ? `<img class="des" src="${u}" alt="">` : reserva; };
  const desenhoDe = (x, reserva) => desenho((window.ICONE_CAP || {})[x], reserva);
  function fatos(K) {
    const d = K.duelo, V = d.evento, f = (ico, tit, corpo, extra = '') => `<div class="fato"><h4><i>${ico}</i>${esc(tit)}${extra ? `<small>${esc(extra)}</small>` : ''}</h4>${corpo}</div>`;
    return `<div class="fatos">${f(desenho('pergaminho', '📜'), 'Neste duelo', esc(d.regra))}${V ? f(desenhoDe(V.fx, V.ico), V.nome, esc(V.texto), `a cada ${V.cada} turnos`) : ''}${C.regraNova && d.termostato ? f(desenhoDe('termo', '🌡️'), C.regraNova.titulo, esc(K.n > 1 && C.regraNova.curto || C.regraNova.texto)) : ''}${f('★', 'Estrelas do capítulo', `<ul>${linhasObj(E.cap, G.obj[E.cap] || [])}</ul>`)}</div>`;
  }
  function capitulo() {
    const K = C.capitulos[E.cap], bem = E.bem, mal = outro(bem);
    fundoDe(temCenario(K.cenario) ? cenarioUrl(K.cenario) : ARTE(K.arte));
    marca(G.cenas, `${E.cap}-${versao()}`); salvarG();
    const duelista = (lado, nome) => { const h = C.habilidades && C.habilidades[lado][nome], b = baralho(lado); return `<div class="duelista ${lado}">${rosto(lado, nome)}<span><b>${esc(C.papeis[lado][nome])}</b><small>${nomeLado(lado)} · ${nome === E.eu ? 'você' : oOutro}</small>${b.estilo ? `<i class="estilo">${esc(b.estilo)}</i>` : ''}${h ? `<span class="hab" title="Uma vez por duelo. Carrega quando você perde 2000 de Paciência.">${desenhoDe(h.id, h.ico)} <b>${esc(h.nome)}${/[?!]"?$/.test(h.nome) ? "" : ":"}</b> ${esc(h.texto)}</span>` : ''}</span></div>`; };
    const cena = cenaHtml(E.cap, bem);
    app.innerHTML = `${trilha()}<div class="cx cap entra${cena ? ' com-cena' : ''}"><div class="lado-cena">${cena || `<img class="arte" src="${ARTE(K.arte)}" alt="">`}${fatos(K)}</div>
      <div><div class="sub">Capítulo ${K.n}${K.final ? ' · o último duelo' : ''}</div><h2>${txt(K.titulo)}</h2>
        ${K.abertura.map(p => `<p>${txt(p)}</p>`).join('')}
        <div class="duelistas cheio">${duelista('bem', bem)}${duelista('mal', mal)}</div>
        <div class="acoes"><button class="bt forte" data-ir="duelar">${ico('jogar')} Duelar</button><button class="bt fino" data-ir="baralhos">${ico('cartas')} Ver os baralhos</button><button class="bt fino" data-ir="capa">Sair</button>${/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !CONV ? '<button class="bt fino teste" data-ir="teste" title="Pula o duelo, para testar a história">Marcar o resultado</button>' : ''}</div>
      </div></div>`;
    on('teste', () => { const d = janela('marcar', `<div class="q"><div class="topo"><div><div class="sub">Para testar a história</div><h2>Quem venceu este duelo?</h2></div><button class="bt fino" data-x>Fechar</button></div><div class="acoes"><button class="bt" data-v="bem">${esc(bem)} (o Bem)</button><button class="bt" data-v="mal">${esc(mal)} (o Mal)</button></div></div>`); d.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { d.remove(); venceu(b.dataset.v); }); });
    on('duelar', duelar); on('capa', capa);
    mostrou('capitulo');
    on('baralhos', () => verBaralhos(K));
    scrollTo({ top: 0, behavior: 'smooth' });
  }
  // monta o duelo do capítulo (montarDuelo, o mesmo do teste do terminal) e abre a mesa; no fim o jogo volta para cá com o resultado
  function duelar() {
    const K = C.capitulos[E.cap], quando = Date.now(), ult = E.trilha[E.trilha.length - 1], mal = outro(E.bem);
    const perdeu = ult ? (ult.venceu === 'bem' ? 'mal' : 'bem') : 'bem';
    if (SALA && !SALA.pode) { avisar('A outra pessoa não está na sala. Volte para a sala e espere ela entrar.'); return; }
    const doDuelo = E.semente; E.duelo = quando; E.semente = novoSorteio(); salvar();
    const H = { ...montarDuelo(C, { cap: E.cap, bem: E.bem, eu: E.eu, ganhos: E.ganhos, perdeu, semente: doDuelo }), quando, campanha: C.id,
      titulo: txt(K.titulo),
      abertura: (K.abertura || []).map(txt), // v128: a história contada em legendas na cena de abertura do duelo
      // v161: a apresentação cara a cara antes dos dados (o papel de cada um e o que cada um diz)
      papeis: { [E.bem]: C.papeis.bem[E.bem], [mal]: C.papeis.mal[mal] }, falas: { bem: K.falas ? marcas(K.falas.bem) : '', mal: K.falas ? marcas(K.falas.mal) : '' },
      retratos: { [E.bem]: C.retratos.bem[E.bem], [mal]: C.retratos.mal[mal] },
      objetivos: ['Vença o duelo', ...(K.duelo.objetivos || []).map(o => OBJETIVOS[o].texto)], objetivosId: K.duelo.objetivos || [] };
    if (SALA) { mostrou('capitulo'); SALA.duelar(H); return; } // a mesa manda o duelo para os dois aparelhos
    sessionStorage.setItem('duelo-historia-duelo', JSON.stringify(H));
    sessionStorage.removeItem('duelo-historia-resultado');
    document.body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).onfinish = () => { (window.irPara ? irPara('../jogo/?historia') : (location.href = '../jogo/?historia')); };
  }

  /* ================= depois do duelo ================= */
  // r = o resumo que a mesa mandou (só existe quando o duelo foi jogado)
  function venceu(lado, r) {
    const cap = E.cap, K = C.capitulos[cap], S = K[lado], meu = ladoDe(E.eu) === lado;
    let placar = '';
    if (r) {
      const feitos = meu ? ['vencer', ...(K.duelo.objetivos || []).filter(o => OBJETIVOS[o].ok(r))] : [];
      if (meu) { G.est[cap] = Math.max(G.est[cap] || 0, feitos.length); G.obj[cap] = [...new Set([...(G.obj[cap] || []), ...feitos])]; salvarG(); }
      placar = `<div class="placar-est"><div class="es">${estrelas(feitos.length, 1 + (K.duelo.objetivos || []).length)}</div><ul>${linhasObj(cap, feitos)}</ul></div>`;
    }
    E.trilha.push({ cap, venceu: lado }); E.duelo = null; if (SALA) contado = E.trilha.length;
    if (S.fim) { E.cap = null; E.fim = S.fim; salvar(); return final(placar); }
    const ganhou = (S.ganha || {})[lado] || [];
    E.ganhos[lado].push(...ganhou);
    E.cap = S.vai; salvar();
    app.innerHTML = `${trilha()}<div class="cx entra"><div class="sub">Capítulo ${K.n} · ${txt(K.titulo)}</div><h2 class="vitoria-tit ${lado}">${lado === 'bem' ? 'O Bem venceu' : 'O Mal venceu'}</h2>
      <div class="resultado ${lado}">${txt(S.texto)}</div>${placar}
      ${ganhou.length ? `<div class="ganhou">${ganhou.map(id => imgCarta(id, 'mini')).join('')}<div><div class="sub">${nomeLado(lado)} ganhou</div><b style="font:700 19px/1.3 var(--f-tit)">${ganhou.map(id => esc(CARTAS[id].nome)).join(', ')}</b><div style="color:var(--txt2);font-size:16px">Fica no baralho até o fim da campanha.</div></div></div>` : ''}
      <div class="acoes"><button class="bt forte" data-ir="prox">Próximo capítulo: ${txt(C.capitulos[S.vai].titulo)}</button><button class="bt fino" data-ir="mapa">Ver o mapa</button></div></div>`;
    fundoDe(temCenario(K.cenario) ? cenarioUrl(K.cenario) : ARTE(K.arte));
    on('prox', capitulo); on('mapa', mapa);
    mostrou('venceu', { lado });
  }
  function final(placar = '') {
    const F = C.finais[E.fim], ultimo = E.trilha[E.trilha.length - 1];
    fundoDe(ARTE(F.arte));
    marca(G.finais, `${E.fim}-${versao()}`); salvarG();
    const cena = cenaHtml(E.fim, E.bem, { fim: true, cls: 'cena-fim' }); // v131: a cena do final (só Carlos e Virna)
    app.innerHTML = `${trilha()}<div class="cx fim entra">${cena || `<img src="${ARTE(F.arte)}" alt="">`}<div class="f-tx"><div class="sub">Fim da campanha · ${new Set(G.finais.map(x => x.replace(/-[cv]$/, ''))).size} de ${Object.keys(C.finais).length} finais vistos</div><h2 class="vitoria-tit ${ultimo ? ultimo.venceu : ''}">${txt(F.titulo)}</h2><p>${txt(F.texto)}</p>${placar}
      <div class="acoes"><button class="bt forte" data-ir="denovo">Jogar de novo</button><button class="bt" data-ir="trocar">Trocar os lados</button>${TODAS.length > 1 ? '<button class="bt" data-ir="campanhas">Outra campanha</button>' : ''}<button class="bt fino" data-ir="mapa">Mapa</button><button class="bt fino" data-ir="capa">Capa</button></div></div></div>`;
    on('denovo', () => comecar(E.bem, E.eu));
    on('trocar', () => escolha(outro(E.bem), E.eu));
    on('campanhas', campanhas); on('mapa', mapa); on('capa', capa);
    mostrou('final');
  }

  /* ================= na sala online ================= */
  function avisar(t) { const d = document.createElement('div'); d.className = 'aviso-sala'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 4200); }
  // as estrelas de um duelo que já passou, sem abrir a página dele (o outro aparelho andou na frente)
  function creditar(x) {
    const K = TODAS.find(k => k.id === x.campanha), c = K && K.capitulos[x.cap]; if (!c || x.venceu !== SALA.eu) return;
    const g = galeriaDe(K), f = ['vencer', ...(c.duelo.objetivos || []).filter(o => OBJETIVOS[o].ok(x.r))];
    g.est[x.cap] = Math.max(g.est[x.cap] || 0, f.length); g.obj[x.cap] = [...new Set([...(g.obj[x.cap] || []), ...f])];
    localStorage.setItem(K.chave + '-galeria', JSON.stringify(g));
  }
  // o convidado abre a página que chegou
  let contado = 0; // quantos duelos já têm a página do resultado aberta aqui (com as estrelas de quem está neste aparelho)
  function acompanhar(m) {
    if (/^(venceu|final)$/.test(m.pag) && m.E && contado === m.E.trilha.length) return;
    const pag = { campanhas, capa, escolha: () => escolha(m.bem), capitulo, venceu: () => paginaVenceu(m.lado), final: () => final() }[m.pag];
    if (!pag) return;
    document.querySelectorAll('.mapa, .ver-cena').forEach(d => d.remove());
    if (m.E && m.id) { const K = TODAS.find(k => k.id === m.id); if (K) localStorage.setItem(chaveDe(K), JSON.stringify(m.E)); }
    if (m.id) usar(m.id); if (!m.E) E = null;
    pag();
  }
  // a página do resultado, a partir do andamento já contado
  function paginaVenceu(lado) {
    const t = E.trilha.pop(); E.ganhos[lado].splice(E.ganhos[lado].length - ((C.capitulos[t.cap][lado].ganha || {})[lado] || []).length);
    E.cap = t.cap; venceu(lado);
  }
  function naSala() {
    document.documentElement.classList.add('na-sala');
    // o link "Ir para a mesa" vira a volta para a sala (a página não pode trocar: a conexão mora na de cima)
    addEventListener('click', ev => { const a = ev.target.closest('a[href="../jogo/"]'); if (a) { ev.preventDefault(); ev.stopImmediatePropagation(); SALA.sair(); } }, true);
    const R = SALA.resultados(), m = SALA.estado, ult = R.pop();
    R.forEach(creditar);
    usar((ult && ult.campanha) || (m && m.id) || localStorage.getItem(QUAL) || TODAS[0].id);
    SALA.escutar(acompanhar);
    const conta = ult && E && E.cap === ult.cap && (CONV || E.duelo === ult.quando);
    if (CONV) {
      const adiante = m && m.E && E && m.E.trilha.length > E.trilha.length && m.pag !== 'venceu' && m.pag !== 'final'; // quem conduz já passou da página do resultado
      if (conta && !adiante) return venceu(ult.lado, ult.r);
      if (ult) creditar(ult);
      if (m) return acompanhar(m);
      app.innerHTML = '<div class="cx entra"><h2>Esperando a história começar…</h2></div>'; return;
    }
    if (conta) return venceu(ult.lado, ult.r);
    if (m && m.pag === 'capitulo' && E && E.cap) return capitulo();
    return campanhas();
  }
  if (SALA) { naSala(); return; }

  /* ================= começo: abre a campanha certa e, se voltou da mesa, aplica o resultado ================= */
  const res = JSON.parse(sessionStorage.getItem('duelo-historia-resultado') || 'null');
  sessionStorage.removeItem('duelo-historia-resultado');
  const pedida = new URLSearchParams(location.search).get('campanha'), guardada = localStorage.getItem(QUAL);
  const comecou = TODAS.filter(K => andamento(K));
  usar((res && res.campanha) || (TODAS.some(K => K.id === pedida) ? pedida : guardada || (comecou[0] || TODAS[0]).id));
  if (E && res && E.cap && res.cap === E.cap && res.quando === E.duelo && (res.lado === 'bem' || res.lado === 'mal')) venceu(res.lado, res.r);
  else if (E && E.cap && E.duelo && !pedida) capitulo();
  else if (TODAS.length > 1 && !comecou.length && !pedida && !guardada) campanhas(); // primeira vez no Modo História: escolhe a campanha
  else capa();
})();
