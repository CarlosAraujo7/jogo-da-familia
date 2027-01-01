/* Duelo em Família · Modo História: a entrada, quem é quem, o tabuleiro da jornada, as cenas e a galeria (v179).
   As campanhas ficam em campanha.js, campanha-espaco.js e campanha-musica.js, e o que liga uma à outra, em jornada.js; o duelo acontece em ../jogo/?historia e volta para cá com o resultado.
   Guardado no navegador: a campanha em andamento (C.chave), as estrelas e a galeria (C.chave + '-galeria', que não zeram
   quando se começa de novo) e qual campanha está aberta (duelo-historia-campanha). */
(() => {
  const app = document.getElementById('app'), fundo = document.getElementById('fundo');
  // campanha com emObras só aparece no navegador de quem está montando (localStorage 'duelo-dev')
  const TODAS = Object.values(window.CAMPANHAS).filter(K => !K.emObras || localStorage.getItem('duelo-dev')), QUAL = 'duelo-historia-campanha';
  const SITE = new Set(window.ARTES_SITE || []), LARGOS = new Set(window.CAMPOS_PC || []), CORPOS = new Set(window.CORPOS || []), CENAS = new Set(window.CENAS || []), VIDEOS = new Set(window.CENAS_VIDEO || []);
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
  const papelDe = (nome, lado, comArtigo) => { const v = nome === 'Virna', p = lado === 'bem' ? (v ? 'Heroína' : 'Herói') : v ? 'Vilã' : 'Vilão'; return comArtigo ? `${v ? 'a' : 'o'} ${p.toLowerCase()}` : p; };
  const ladoDe = nome => nome === E.bem ? 'bem' : 'mal';
  const quemDe = lado => lado === 'bem' ? E.bem : outro(E.bem);
  const versao = (bem = E ? E.bem : 'Carlos') => bem === 'Carlos' ? 'c' : 'v';
  const RESERVAS = window.CAMPOS_RESERVA || {}, cenarioUrl = i => { const id = !temCenario(i) && RESERVAS[i] || i; return LARGOS.has(id) ? `../jogo/campos/pc/${id}.jpg?v=${cv}` : `../jogo/campos/${id}.jpg?v=${cv}`; };
  const temCenario = id => (window.CAMPOS_SITE || []).includes(id) || LARGOS.has(id);
  const fundoDe = f => { fundo.style.backgroundImage = `url("${f}")`; };
  // o desenho de corpo inteiro (a fantasia guarda sem o mundo no nome; as outras campanhas, com ele)
  const corpoDe = (quem, lado, j = 'ataque', K = C) => { const n = x => `corpo-${K.mundo === 'fantasia' ? '' : K.mundo + '-'}${quem.toLowerCase()}-${lado}-${x}`; return [j, 'ataque'].map(n).find(x => CORPOS.has(x)) || null; };
  // quem já olha para a direita no desenho não precisa ser espelhado quando fica à esquerda
  const OLHA_DIREITA = new Set(['corpo-virna-bem-ataque']);
  const corpoImg = (quem, lado, K = C, cls = '') => { const a = corpoDe(quem, lado, 'ataque', K); return `<img class="${cls}${!a ? ' dir da-carta' : OLHA_DIREITA.has(a) ? ' dir' : ''}" src="${a ? `../jogo/reacoes/${a}.webp` : retrato(lado, quem, K)}" alt="">`; };
  const estrelas = (n, de = 3) => Array.from({ length: de }, (_, i) => `<span class="est ${i < n ? 'on' : ''}">★</span>`).join('');
  // o convidado só abre o que é dele (mapa, galeria e baralhos); o resto é de quem conduz
  const on = (k, f) => { const b = app.querySelector(`[data-ir="${k}"]`); if (!b) return; if (CONV && !['galeria', 'baralhos', 'volta'].includes(k)) { b.remove(); return; } b.onclick = f; };
  const oOutro = SALA ? 'online' : 'robô';
  const online = cls => SALA ? '' : `<a class="${cls}" href="../jogo/?online=historia">Jogar online</a>`;
  const praMesa = SALA ? (CONV ? 'Sair da sala' : 'Voltar para a sala') : 'Ir para a mesa de sempre';

  // v163: o desenho de cada acontecimento e habilidade (o mesmo da mesa, em jogo/golpes), no lugar dos emojis
  const desenho = (nome, reserva = '') => { const u = (window.GOLPES_ART || []).includes(nome) ? `../jogo/golpes/${nome}.webp?v=${window.GOLPES_V || 1}` : (window.GOLPES_SVG || {})[nome]; return u ? `<img class="des" src="${u}" alt="">` : reserva; };
  const desenhoDe = (x, reserva) => desenho((window.ICONE_CAP || {})[x], reserva);
  const cortina = document.getElementById('cortina');
  const fecharTudo = () => document.querySelectorAll('.mapa').forEach(d => d.remove());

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

  // v181: botão direito do mouse sem janela aberta (casca.js) = o "Voltar" da tela
  window.voltarTela = () => { if (cenaViva) return; const b = app.querySelector('[data-ir="titulo"]') || app.querySelector('.tit a[href="../jogo/"]'); if (b) b.click(); };
  function janela(cls, html) {
    const d = document.createElement('div'); d.className = 'mapa ' + cls; d.innerHTML = html; document.body.append(d);
    const tecla = e => { if (e.key === 'Escape' && !cenaViva && d === [...document.querySelectorAll('.mapa')].pop()) { e.preventDefault(); fechar(); } };
    const fechar = () => { d.remove(); removeEventListener('keydown', tecla); };
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) fechar(); });
    addEventListener('keydown', tecla);
    return d;
  }
  /* ================= a jornada (v179) =================
     As campanhas são uma lenda só, uma era depois da outra (textos em jornada.js), e sempre cabe mais uma: a ordem é JO.ordem, e nada aqui
     conta com um número certo de eras. A relíquia de cada era é de quem venceu o último duelo dela. */
  const JO = window.JORNADA, chaveJ = 'duelo-jornada' + (SALA ? '-online' : '');
  // v181: a Paciência que o lado do mal ganha por jogar primeiro aparece escrita (antes só se via no duelo)
  const compensa = d => { const n = d.comeca != null ? d.comeca : C.comeca || 0; return n > 0 ? ` O mal joga primeiro, sem atacar no 1º turno: por isso ganha ${n} de Paciência.` : ''; };
  const MUNDOS = JO.ordem.map(id => TODAS.find(K => K.id === id)).filter(Boolean);
  const reliquia = K => { const e = andamento(K), t = e && e.fim && e.trilha[e.trilha.length - 1]; return t ? { lado: t.venceu, quem: t.venceu === 'bem' ? e.bem : outro(e.bem) } : null; };
  const contas = () => { const r = { Carlos: 0, Virna: 0 }; for (const K of MUNDOS) { const x = reliquia(K); if (x) r[x.quem]++; } return r; };
  const faltam = () => MUNDOS.filter(K => !reliquia(K));
  const seguinte = () => { const i = MUNDOS.indexOf(C); return MUNDOS.slice(i + 1).find(K => !reliquia(K)) || faltam()[0] || null; };
  const viu = () => ler(chaveJ, { vistos: [] }), marcarVisto = x => { const j = viu(); marca(j.vistos, x); localStorage.setItem(chaveJ, JSON.stringify(j)); };
  const nomeM = K => (JO.mundos[K.id] || {}).nome || K.titulo, relM = K => JO.mundos[K.id].reliquia;
  const seloReliquia = K => { const x = reliquia(K), m = JO.mundos[K.id]; return `<span class="reliq ${x ? `tem ${x.quem === 'Carlos' ? 'dele' : 'dela'}` : ''}" title="${esc(m.reliquia)}: ${x ? `com ${x.quem}` : 'em disputa'}">${desenho(m.des, '★')}<span><b>${esc(m.reliquia)}</b><small>${x ? `com ${x.quem}` : 'em disputa'}</small></span></span>`; };

  /* ================= as cenas =================
     Um tocador só: uma folha preta com duas camadas de imagem que se cruzam e uma legenda. A imagem é decodificada antes de entrar (sem piscar).
     v180: a cena corre sozinha, no tempo de ler cada frase (a barrinha embaixo mostra quanto falta), e fecha no fim. Clique, Enter, espaço ou
     seta adiantam uma frase; "Pausar" (ou P) segura; Esc ou "Pular" sai. Com a aba escondida, o tempo para.
     quadro = { img, video } (pintada) ou { bg, corpos, rostos, fenda, cair, era } (montada) + { titulo, texto }; chave = quando a imagem é a mesma do anterior */
  let cenaViva = null;
  const pronta = u => u ? new Promise(ok => { const i = new Image(), t = setTimeout(ok, 2500); i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => { clearTimeout(t); ok(); }); i.onerror = () => { clearTimeout(t); ok(); }; i.src = u; }) : Promise.resolve();
  const urlDe = q => [q.img, q.bg && cenarioUrl(q.bg), q.fenda && cenarioUrl(q.fenda)].filter(Boolean);
  function figuras(q) {
    const K = q.mundo ? TODAS.find(x => x.id === q.mundo) || C : C, bem = E ? E.bem : 'Carlos', um = (l, j) => { const quem = l === 'bem' ? bem : outro(bem), a = corpoDe(quem, l, j, K); return a ? `<img class="fig ${l}${OLHA_DIREITA.has(a) ? ' dir' : ''}" src="../jogo/reacoes/${a}.webp?v=${cv}" alt="">` : q.corpos ? `<img class="fig ${l} dir da-carta" src="${retrato(l, quem, K)}" alt="">` : ''; };
    if (q.cair) return `<div class="caindo">${um('bem', 'susto')}${um('mal', 'susto')}</div>`;
    if (q.corpos) return `<div class="corpos">${um('bem', q.corpos[0])}${um('mal', q.corpos[1])}</div>`;
    if (q.rostos) return `<div class="quadros">${['Carlos', 'Virna'].map((n, i) => `<figure><img src="../jogo/reacoes/casa-${n.toLowerCase()}-${q.rostos[i]}.jpg?v=${cv}" alt=""><figcaption>${n}</figcaption></figure>`).join('')}</div>`;
    return '';
  }
  // o rasgo: um contorno irregular de cima a baixo, por onde se vê o outro mundo
  const rasgo = larg => { const L = [], R = []; for (let i = 0; i <= 12; i++) { const y = i / 12 * 100, m = 50 + Math.sin(i * 2.1) * 5 + (i % 2 ? 3 : -3), w = larg * Math.sin(Math.PI * (.12 + .76 * i / 12)) * (i % 2 ? 1 : .72); L.push(`${(m - w).toFixed(1)}% ${y.toFixed(1)}%`); R.unshift(`${(m + w).toFixed(1)}% ${y.toFixed(1)}%`); } return `polygon(${[...L, ...R].join(',')})`; };
  const LER = t => Math.max(3400, 1500 + t.length * 52); // ms na tela para uma frase com tantas letras
  function tocar(quadros) {
    if (cenaViva) cenaViva.fechar(true);
    return new Promise(res => {
      const d = document.createElement('div'); d.className = 'fita'; d.tabIndex = -1;
      d.innerHTML = `<div class="ft-tela"></div><div class="ft-leg"><h2></h2><p></p></div><div class="ft-pe"><span class="ft-pontos">${quadros.map(() => '<i></i>').join('')}</span><span class="ft-dica">Clique para adiantar</span><span class="ft-bts"><button class="ft-pausa" aria-pressed="false">Pausar</button><button class="ft-pular">Pular</button></span></div>`;
      document.body.append(d);
      const tela = d.querySelector('.ft-tela'), leg = d.querySelector('.ft-leg'), P = [...d.querySelectorAll('.ft-pontos i')], bP = d.querySelector('.ft-pausa'); let i = -1, livre = false, acabou = false, chave = null, parada = false, foi = 0, dura = 0, antes = 0, rel = 0;
      const enche = (n, p) => P[n].style.setProperty('--p', p);
      // o relógio da frase: conta só com a cena à vista e sem pausa
      const anda = agora => { if (acabou) return; rel = requestAnimationFrame(anda); const dt = Math.min(120, agora - (antes || agora)); antes = agora; if (!livre || parada || document.hidden) return; foi += dt; enche(i, Math.min(1, foi / dura)); if (foi >= dura) vai(i + 1); };
      const pausa = () => { parada = !parada; bP.textContent = parada ? 'Continuar' : 'Pausar'; bP.setAttribute('aria-pressed', parada); const v = d.querySelector('.ft-cam:last-child video'); if (v) parada ? v.pause() : v.play().catch(() => { }); };
      const fechar = (ja = false) => { if (acabou) return; acabou = true; if (cenaViva === V) cenaViva = null; removeEventListener('keydown', tecla, true); cancelAnimationFrame(rel); d.classList.add('sai'); if (ja) d.remove(); else setTimeout(() => d.remove(), 520); if (!ja) res(); };
      const V = cenaViva = { fechar };
      async function vai(n) {
        if (n >= quadros.length) return fechar();
        livre = false; const q = quadros[n]; i = n; leg.classList.remove('on'); d.classList.toggle('com-era', !!q.era);
        const k = q.chave || q.img || JSON.stringify([q.bg, q.corpos, q.rostos, q.fenda, q.era]);
        await Promise.all([...urlDe(q).map(pronta), new Promise(r => setTimeout(r, n ? 240 : 0))]); if (acabou) return;
        if (k !== chave) {
          chave = k; const c = document.createElement('div'); c.className = `ft-cam${q.era ? ' era-' + q.era : ''}${q.fenda ? ' tem-fenda' : ''}`;
          c.innerHTML = q.img ? `<img class="borrao" src="${q.img}" alt=""><img class="inteira" src="${q.img}" alt="">${q.video ? `<video class="inteira" src="${q.video}" muted loop playsinline preload="auto"></video>` : ''}` : `<div class="bg" style="background-image:url('${cenarioUrl(q.bg)}')"></div>${q.fenda ? `<div class="rasgo"><div class="fenda"><div style="background-image:url('${cenarioUrl(q.fenda)}')"></div></div></div>` : ''}${figuras(q)}`;
          await Promise.all([...c.querySelectorAll('img')].map(x => x.decode ? x.decode().catch(() => { }) : 0)); if (acabou) return;
          tela.append(c); void c.offsetWidth; c.classList.add('on'); setTimeout(() => { [...tela.children].forEach(x => { if (x !== c && x.compareDocumentPosition(c) & 4) x.remove(); }); }, 900);
          const f = c.querySelector('.fenda'); if (f) f.animate([{ clipPath: rasgo(0) }, { clipPath: rasgo(20) }], { duration: 1500, delay: 350, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' });
          const v = c.querySelector('video'); if (v) { v.addEventListener('playing', () => v.classList.add('on'), { once: true }); v.play().catch(() => { }); }
        }
        leg.querySelector('h2').textContent = q.titulo || ''; leg.querySelector('h2').hidden = !q.titulo; leg.querySelector('p').textContent = q.texto; leg.classList.add('on');
        P.forEach((x, j) => enche(j, j < n ? 1 : 0)); foi = 0; dura = LER((q.titulo || '') + q.texto) + (q.fenda || q.cair ? 900 : 0); livre = true;
      }
      const passa = () => { if (livre && !acabou) vai(i + 1); };
      const tecla = e => { if (acabou) return; if (e.key === 'Escape' && !e.isTrusted) e.preventDefault(); /* botão direito: não pula a cena */ else if (e.key === 'Escape') fechar(); else if (e.target.closest && e.target.closest('.ft-bts') && /^(Enter| )$/.test(e.key)) return; else if (/^p$/i.test(e.key)) pausa(); else if (/^(Enter| |ArrowRight)$/.test(e.key)) { if (!e.repeat) passa(); } else return; e.preventDefault(); e.stopImmediatePropagation(); };
      d.addEventListener('click', e => { if (e.target.closest('.ft-pular')) fechar(); else if (e.target.closest('.ft-pausa')) pausa(); else if (parada) pausa(); else passa(); }); addEventListener('keydown', tecla, true); d.focus({ preventScroll: true }); requestAnimationFrame(() => d.classList.add('on')); vai(0); rel = requestAnimationFrame(anda);
    });
  }
  const escrever = L => L.map(q => ({ ...q, titulo: q.titulo && marcas(q.titulo), texto: marcas(q.texto) }));
  // a cena de um capítulo ou de um final: a mesma pintura, uma frase depois da outra
  function quadrosDe(k, bem, fim) {
    const K = fim ? C.finais[k] : C.capitulos[k], n = `cena-${fim ? 'fim-' : ''}${k}-${versao(bem)}`, T = fim ? [K.texto] : K.abertura, cen = K.cenario || (Object.values(C.capitulos).find(x => x.bem.fim === k || x.mal.fim === k) || {}).cenario || C.capa;
    const base = CENAS.has(n) ? { img: `../jogo/cenas/${n}.jpg?v=${ev}`, video: VIDEOS.has(n) ? `../jogo/cenas/${n}.mp4?v=${ev}` : '' } : { bg: cen, corpos: ['ataque', 'ataque'] };
    return escrever(T.map((t, i) => ({ ...base, titulo: i ? '' : K.titulo, texto: t })));
  }
  const cenas = {
    prologo: () => tocar(escrever(JO.prologo)),
    capitulo: k => { marca(G.cenas, `${k}-${versao()}`); salvarG(); return tocar(quadrosDe(k, E.bem)); },
    // o que mudou depois do duelo: quem venceu comemora, quem perdeu sente, e a história segue
    resultado: () => { const t = E.trilha[E.trilha.length - 1], K = C.capitulos[t.cap], b = t.venceu === 'bem'; return tocar(escrever([{ bg: K.cenario, corpos: b ? ['vitoria', 'dor'] : ['dor', 'vitoria'], titulo: `${quemDe(t.venceu)} venceu`, texto: K[t.venceu].texto }])); },
    final: k => { marca(G.finais, `${k}-${versao()}`); salvarG(); return tocar(quadrosDe(k, E.bem, true)); },
    passagem: () => { const p = JO.passagens[C.id], r = reliquia(C); return p && r ? tocar(escrever(p[r.lado].slice(1))) : Promise.resolve(); }, // da era que acabou para a seguinte (o 1º quadro é o texto do portal)
    // o fim por enquanto: quem ficou com mais relíquias manda no domingo, e o tabuleiro mostra uma casa em branco (a próxima era)
    epilogo: semVolta => {
      const n = contas(), g = n.Carlos > n.Virna ? 'Carlos' : 'Virna', p = outro(g), X = JO.epilogo, q = n[g] === n[p] ? X.empate : n[p] ? X.maioria : X.todas, R = ['Carlos', 'Virna'].map(x => n[g] === n[p] ? 'susto' : x === g ? 'vitoria' : 'dor');
      const f = s => s.replace(/\{ganhou\}/g, g).replace(/\{perdeu\}/g, p).replace(/\{mais\}/g, n[g]).replace(/\{menos\}/g, n[p]).replace(/\{eras\}/g, MUNDOS.length);
      return tocar(escrever([...(semVolta ? [] : [X.volta]), { bg: 'varanda', rostos: R, titulo: f(q.titulo), texto: f(q.texto) }, ...X.fecho]));
    },
  };
  // toca aqui e, na sala, também no outro aparelho
  const cena = (qual, k) => { mostrou('cena', { qual, k }); return cenas[qual](k); };

  /* ================= a entrada: sempre a mesma tela, com um botão grande que diz o que vai acontecer ================= */
  let poeira = null;
  function ligarPoeira(tela) {
    if (poeira) cancelAnimationFrame(poeira);
    const cx = tela.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), tam = () => { tela.width = innerWidth * dpr; tela.height = innerHeight * dpr; }; tam(); addEventListener('resize', tam);
    const P = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .004 + Math.random() * .01, d: Math.random() * 6.28 })); let t0 = performance.now();
    const passo = agora => {
      if (!tela.isConnected) { poeira = null; removeEventListener('resize', tam); return; }
      const dt = Math.min(.05, (agora - t0) / 1000); t0 = agora; cx.clearRect(0, 0, tela.width, tela.height);
      for (const p of P) { p.y -= p.v * dt * 5; p.d += dt * .4; p.x += Math.sin(p.d) * .0003; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } cx.fillStyle = `rgba(240,225,200,${.3 * Math.min(1, (1 - p.y) * 3) * Math.min(1, p.y * 4)})`; cx.beginPath(); cx.arc(p.x * tela.width, p.y * tela.height, p.r * dpr, 0, 7); cx.fill(); }
      poeira = requestAnimationFrame(passo);
    };
    poeira = requestAnimationFrame(passo);
  }
  function titulo() {
    fecharTudo();
    const comecou = MUNDOS.some(K => andamento(K)), acabou = !faltam().length, bem = E ? E.bem : 'Carlos', K = E && E.cap && C.capitulos[E.cap], n = contas();
    const forte = !comecou ? ['Começar a história', 'Primeiro, quem fica do lado do bem e quem fica do lado do mal'] : acabou ? ['Rever o fim desta lenda', n.Carlos === n.Virna ? `Empate: ${n.Carlos} relíquias para cada um` : `${n.Carlos > n.Virna ? 'Carlos' : 'Virna'} está na frente: ${Math.max(n.Carlos, n.Virna)} a ${Math.min(n.Carlos, n.Virna)}`]
      : K ? ['Continuar', `${nomeM(C)} · Capítulo ${K.n}: ${txt(K.titulo)}`] : E && E.fim ? ['Continuar', seguinte() ? `A caminho de: ${nomeM(seguinte())}` : ''] : ['Continuar', `${nomeM(C)} · escolher os lados`];
    app.innerHTML = `<section class="tit"><div class="tit-bg" style="background-image:url('${cenarioUrl(K ? K.cenario : C.capa)}')"></div><canvas></canvas>
      <div class="tit-duo">${corpoImg(bem, 'bem', C, 'bem')}${corpoImg(outro(bem), 'mal', C, 'mal')}</div>
      <div class="tit-tx"><div class="sub">Modo História · Carlos contra Virna</div><h1>${esc(JO.titulo)}</h1><p>${esc(JO.resumo)}</p>
        <div class="tit-rel">${MUNDOS.map(seloReliquia).join('')}</div>
        <button class="bt forte" data-ir="principal">${ico('jogar')}<span>${esc(forte[0])}<small>${forte[1]}</small></span></button>
        <nav>${online('bt fino')}<button class="bt fino" data-ir="galeria">${ico('galeria')} Galeria</button>${comecou ? `<button class="bt fino" data-ir="zerar">${ico('novo')} Começar do zero</button>` : ''}<a class="bt fino" href="../jogo/">${ico('sair')} ${SALA ? praMesa : 'Voltar para o menu'}</a></nav></div></section>`;
    ligarPoeira(app.querySelector('canvas'));
    on('principal', () => acabou ? fimDaJornada() : E ? E.fim ? portal() : tabuleiro(E.casa ? 'casa' : 'cap') : escolha());
    on('galeria', galeria); on('zerar', zerar);
    mostrou('titulo');
  }
  function zerar() {
    const d = janela('marcar', `<div class="q"><h2>Começar do zero?</h2><p>Todas as eras voltam ao começo. As estrelas e a galeria continuam guardadas.</p><div class="acoes"><button class="bt forte" data-sim>Começar do zero</button><button class="bt" data-x>Voltar</button></div></div>`);
    d.querySelector('[data-sim]').onclick = () => { d.remove(); for (const K of TODAS) localStorage.removeItem(chaveDe(K)); localStorage.removeItem(chaveJ); usar(MUNDOS[0].id); escolha(); };
  }
  async function fimDaJornada(semVolta) { await cena('epilogo', semVolta); titulo(); }

  /* ================= quem é quem: duas perguntas ================= */
  function escolha(bem, eu) {
    fecharTudo();
    const antes = MUNDOS.map(andamento).filter(Boolean).pop(); bem = bem || (E || antes || {}).bem || 'Carlos'; eu = SALA ? SALA.eu : eu || (E || antes || {}).eu || 'Carlos';
    const outraEra = MUNDOS.indexOf(C) > 0 || !!E, heroi = eu === bem;
    fundoDe(cenarioUrl(C.capa));
    const cartao = nome => { const l = nome === bem ? 'bem' : 'mal', h = C.habilidades && C.habilidades[l][nome]; return `<div class="qm ${l}"><div class="qm-fig">${corpoImg(nome, l)}</div><div><div class="sub">${papelDe(nome, l)} · ${nome === eu ? 'você' : oOutro}</div><b>${esc(C.papeis[l][nome])}</b><p>${esc(C.lema[l])}</p>${h ? `<p class="qm-hab">${desenhoDe(h.id, h.ico)} <b>${esc(h.nome)}${/[!?.]$/.test(h.nome) ? '' : '.'}</b> ${esc(h.texto)}</p>` : ''}</div></div>`; };
    const perg = (tit, k, ops) => `<div class="perg"><span>${tit}</span>${ops.map(([v, t, on]) => `<button class="${on ? 'on' : ''}" aria-pressed="${on}" data-${k}="${v}">${t}</button>`).join('')}</div>`;
    app.innerHTML = `<section class="quem"><div class="sub">${esc(nomeM(C))} · ${esc(C.titulo)}</div><h1>${outraEra ? 'Quem é quem nesta era?' : 'Quem é quem?'}</h1>
      <div class="pergs">${SALA ? '' : perg('Você joga com', 'eu', ['Carlos', 'Virna'].map(n => [n, n, n === eu]))}${perg(SALA ? 'Você é' : 'E será', 'papel', [['bem', papelDe(eu, 'bem', 1), heroi], ['mal', papelDe(eu, 'mal', 1), !heroi]])}</div>
      <div class="qms">${cartao(bem)}${cartao(outro(bem))}</div>
      <p class="quem-nota">O lado do mal sempre começa o duelo. Quem vencer decide o caminho no tabuleiro.${C.regraNova ? ` <b>${esc(C.regraNova.titulo)}:</b> ${esc(C.regraNova.texto)}` : ''}</p>
      <div class="acoes"><button class="bt forte" data-ir="comecar">${ico('jogar')} Entrar no tabuleiro</button><button class="bt fino" data-ir="titulo">Voltar</button></div></section>`;
    app.querySelectorAll('[data-eu]').forEach(b => b.onclick = () => { if (!CONV) escolha(heroi ? b.dataset.eu : outro(b.dataset.eu), b.dataset.eu); });
    app.querySelectorAll('[data-papel]').forEach(b => b.onclick = () => { if (!CONV) escolha(b.dataset.papel === 'bem' ? eu : outro(eu), eu); });
    on('comecar', () => comecar(bem, eu)); on('titulo', titulo);
    mostrou('escolha', { bem });
  }
  async function comecar(bem, eu) {
    const ant = MUNDOS[MUNDOS.indexOf(C) - 1], r = ant && reliquia(ant);
    E = { bem, eu, cap: C.inicio, trilha: [], ganhos: { bem: [], mal: [] }, semente: novoSorteio(), bonus: r ? [{ pac: 500, quem: r.quem === bem ? 'bem' : 'mal' }] : [] }; salvar();
    if (C === MUNDOS[0] && !viu().vistos.includes('prologo')) { marcarVisto('prologo'); await cena('prologo'); }
    chegar();
  }
  // chegou a uma casa de capítulo: a cena toca por cima do tabuleiro já pronto e, no fim dela, está o painel com o "Duelar"
  async function chegar() { tabuleiro('cap'); await cena('capitulo', E.cap); mostrou('tabuleiro', { modo: 'cap' }); }

  /* ================= o tabuleiro ================= */
  const lugarDe = k => { const n = C.capitulos[k].n, L = Object.keys(C.capitulos).filter(x => C.capitulos[x].n === n); return JO.lugar[n][L.indexOf(k)]; };
  const RELIQ = [94, 47];
  const curva = (a, b, t) => { const m = (a[0] + b[0]) / 2, u = 1 - t, B = (p0, p1, p2, p3) => u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3; return [B(a[0], m, m, b[0]), B(a[1], a[1], b[1], b[1])]; };
  const desvio = p => [p[0], p[1] + 10]; // os peões pisam na frente do lugar
  const casaDe = () => { const c = E && E.casa; return c ? { ...c, ...JO.casas[C.id][C.capitulos[c.de].n - 1] } : null; };
  function ondeEstao() {
    if (!E) return desvio(lugarDe(C.inicio));
    if (E.casa) return desvio(curva(lugarDe(E.casa.de), lugarDe(E.casa.para), .5));
    if (E.cap) return desvio(lugarDe(E.cap));
    const u = E.trilha[E.trilha.length - 1]; return u ? desvio(lugarDe(u.cap)) : desvio(lugarDe(C.inicio));
  }
  let placarUlt = '', modoAgora = '';
  function tabuleiro(modo = 'cap', { cap = null, lado = null, parado = false } = {}) {
    if (!E) return escolha();
    modoAgora = modo;
    const ja = app.querySelector('.tab');
    // o mesmo tabuleiro continua na tela: só o painel e as marcas mudam
    if (!ja || ja.dataset.c !== C.id) { fecharTudo(); app.innerHTML = `<section class="tab" data-c="${C.id}"><header class="tab-topo"></header><div class="tab-rolo"><div class="tab-mapa"></div></div><aside class="tab-lado"></aside></section>`; }
    desenharTopo(); desenharMapa(); painel(modo, { cap, lado, parado });
    if (modo !== 'no') mostrou('tabuleiro', { modo, lado });
  }
  function desenharTopo() {
    const h = app.querySelector('.tab-topo');
    h.innerHTML = `<button class="bt fino" data-ir="titulo">${ico('sair')} <span>Sair</span></button><nav>${MUNDOS.map((K, i) => {
      const e = andamento(K), x = reliquia(K), m = JO.mundos[K.id];
      return `<button data-mundo-i="${K.id}" title="${esc(nomeM(K))}" aria-label="${esc(nomeM(K))}" class="${K === C ? 'on' : ''}" ${K === C ? 'aria-current="true"' : ''}>${desenho(m.des, '★')}<span><b>${esc(nomeM(K))}</b><small>${x ? `${esc(m.reliquia)} com ${x.quem}` : e && e.cap ? `Capítulo ${K.capitulos[e.cap].n} de 4` : e ? 'A caminho' : esc(m.era)}</small></span></button>`; }).join('')}<span class="vem" title="${esc(JO.proxima)}"><b>?</b></span></nav><button class="bt fino" data-ir="galeria">${ico('galeria')} <span>Galeria</span></button>`;
    const nv = h.querySelector('nav'), at = h.querySelector('nav .on'); if (nv.scrollWidth > nv.clientWidth) nv.scrollLeft = at.offsetLeft - nv.offsetLeft - (nv.clientWidth - at.offsetWidth) / 2;
    h.querySelectorAll('[data-mundo-i]').forEach(b => b.onclick = () => { if (CONV || b.dataset.mundoI === C.id) return; const K = TODAS.find(x => x.id === b.dataset.mundoI); usar(K.id); if (E) tabuleiro(E.casa ? 'casa' : E.fim ? 'fim' : 'cap'); else escolha(); });
    on('titulo', titulo); on('galeria', galeria);
  }
  function desenharMapa() {
    const M = app.querySelector('.tab-mapa'), foi = new Map(E.trilha.map(t => [t.cap, t.venceu])), caps = Object.entries(C.capitulos), agora = E.casa ? null : E.cap;
    const cam = (a, b, cls) => { const m = (a[0] + b[0]) / 2; return `<path class="${cls}" d="M${a[0]},${a[1]} C${m},${a[1]} ${m},${b[1]} ${b[0]},${b[1]}"/>`; };
    let fio = '', casas = '';
    for (const [k, K] of caps) for (const l of ['bem', 'mal']) {
      const S = K[l], a = lugarDe(k), b = S.vai ? lugarDe(S.vai) : RELIQ, fez = foi.get(k) === l, perto = k === agora;
      fio += cam(a, b, fez ? 'feito' : `${l}${perto ? ' perto' : ''}`);
      if (S.vai && (fez || perto)) { const p = curva(a, b, .5), c = JO.casas[C.id][K.n - 1], pend = E.casa && E.casa.de === k; casas += `<div class="tab-casa ${fez && !pend ? 'foi' : ''}" style="left:${p[0]}%;top:${p[1]}%" title="${fez ? esc(c.titulo) : 'Uma parada no caminho'}">${fez ? desenho(c.ico, '?') : '?'}</div>`; }
    }
    const no = ([k, K]) => {
      const p = lugarDe(k), v = foi.get(k), est = G.est[k] || 0, cls = k === agora ? 'agora' : v ? 'foi ' + v : 'longe';
      return `<button class="tab-no ${cls}" data-no="${k}" style="left:${p[0]}%;top:${p[1]}%"><span class="lugar" style="background-image:url('${cenarioUrl(K.cenario)}')"></span><span class="placa"><b>${txt(K.titulo)}</b><small>${v ? `${quemDe(v)} venceu` : k === agora ? 'Vocês estão aqui' : `Capítulo ${K.n}`}${est ? ` · ${'★'.repeat(est)}` : ''}</small></span></button>`;
    };
    const x = reliquia(C), tab = `tab-${C.mundo}`;
    M.innerHTML = `<div class="tab-fundo${temCenario(tab) ? ' pintado' : ''}" style="background-image:url('${cenarioUrl(temCenario(tab) ? tab : C.capa)}')"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${fio}</svg>${caps.map(no).join('')}${casas}
      <${x ? 'button data-portal title="Ir para o portal"' : 'div'} class="tab-reliq ${x ? 'tem ' + x.lado : ''}" style="left:${RELIQ[0]}%;top:${RELIQ[1]}%">${x && moldura(C) ? `<span class="tab-aro">${moldura(C)}${desenho(JO.mundos[C.id].des, '★')}</span>` : desenho(JO.mundos[C.id].des, '★')}<b>${x ? 'O portal' : esc(relM(C))}</b></${x ? 'button' : 'div'}>
      ${['bem', 'mal'].map(l => `<div class="peao ${l}" data-p="${l}">${rosto(l, quemDe(l))}<b>${quemDe(l)}</b></div>`).join('')}
      <div class="tab-leg"><span class="b">Se ${esc(E.bem)} vencer</span><span class="m">Se ${esc(outro(E.bem))} vencer</span><span class="f">Caminho feito</span></div>`;
    M.querySelectorAll('[data-no]').forEach(b => b.onclick = () => { if (andando || CONV) return; const k = b.dataset.no; if (k === E.cap && !E.casa) return tabuleiro('cap'); painel('no', { cap: k }); });
    const bp = M.querySelector('[data-portal]'); if (bp) bp.onclick = () => { if (!CONV) portal(); };
    porPeoes(ondeEstao()); rolar(ondeEstao(), false);
  }
  const porPeoes = p => app.querySelectorAll('.peao').forEach(e => { e.style.left = p[0] + '%'; e.style.top = p[1] + '%'; });
  // no celular o tabuleiro é mais largo que a tela e acompanha os peões
  function rolar(p, macio = true) { const r = app.querySelector('.tab-rolo'), m = r && r.firstElementChild; if (r && m.offsetWidth > r.clientWidth + 2) r.scrollTo({ left: m.offsetWidth * p[0] / 100 - r.clientWidth / 2, behavior: macio ? 'smooth' : 'auto' }); }
  let andando = false;
  // os dois andam pelo caminho, de t0 a t1 (0,5 = a casa do meio)
  function andar(de, para, t0, t1) {
    const a = lugarDe(de), b = lugarDe(para), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1500; andando = true; app.querySelector('.tab').classList.add('andando');
    return new Promise(ok => { const ini = performance.now(), passo = agora => { const u = D ? Math.min(1, (agora - ini) / D) : 1, e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, p = desvio(curva(a, b, t0 + (t1 - t0) * e)); if (!app.querySelector('.tab')) { andando = false; return ok(false); } porPeoes(p); rolar(p, false); app.querySelectorAll('.peao').forEach((x, i) => { x.style.setProperty('--pulo', `${-Math.abs(Math.sin(u * 5 * Math.PI + i * .7)) * 7 * (u < 1 ? 1 : 0)}px`); }); if (u < 1) requestAnimationFrame(passo); else { andando = false; const T = app.querySelector('.tab'); T && T.classList.remove('andando'); ok(true); } }; requestAnimationFrame(passo); });
  }

  /* o painel ao lado do tabuleiro: diz onde os dois estão e o que fazer agora (um botão grande por vez) */
  // a linha das estrelas: vencer e os objetivos do capítulo
  const linhasObj = (cap, feitos) => [['vencer', 'Vença o duelo'], ...(C.capitulos[cap].duelo.objetivos || []).map(o => [o, OBJETIVOS[o].texto])].map(([k, t]) => `<li class="${feitos.includes(k) ? 'on' : ''}"><span class="est ${feitos.includes(k) ? 'on' : ''}">★</span> ${esc(t)}</li>`).join('');
  const efTexto = b => b.mao ? `${(CARTAS[b.mao] || {}).nome} na mão` : `+${b.pac} de Paciência`;
  function bonusAgora() {
    if (!E.bonus || !E.bonus.length) return ''; const u = E.trilha[E.trilha.length - 1], quem = b => b.quem === 'todos' ? 'Os dois' : b.quem === 'bem' || b.quem === 'mal' ? quemDe(b.quem) : u ? quemDe((b.quem === 'venceu') === (u.venceu === 'bem') ? 'bem' : 'mal') : '';
    return `<div class="fato bonus"><h4><i>${ico('cartas')}</i>Trazido do caminho</h4>${E.bonus.map(b => `${esc(quem(b))}: ${esc(efTexto(b))}`).join('<br>')}</div>`;
  }
  // o botão que se aperta sozinho: enche no tempo de ler o painel; rolar, tocar no painel ou abrir uma janela cancela
  let relS = 0;
  function sozinho(k, dura) {
    cancelAnimationFrame(relS); const b = app.querySelector(`[data-ir="${k}"]`), L = app.querySelector('.tl-corpo'); if (!b || CONV) return;
    let foi = 0, antes = 0; const para = () => { cancelAnimationFrame(relS); b.classList.remove('enche'); L.removeEventListener('wheel', para); L.removeEventListener('pointerdown', para); };
    b.classList.add('enche'); L.addEventListener('wheel', para, { passive: true }); L.addEventListener('pointerdown', para);
    const passo = t => { if (!b.isConnected || b.closest('.espera')) return; if (document.querySelector('.mapa')) return para(); foi += document.hidden || cenaViva ? 0 : Math.min(120, t - (antes || t)); antes = t; b.style.setProperty('--p', Math.min(1, foi / dura)); if (foi >= dura) { para(); b.click(); } else relS = requestAnimationFrame(passo); };
    relS = requestAnimationFrame(passo);
  }
  function painel(modo, { cap = null, lado = null, parado = false } = {}) {
    const L = app.querySelector('.tab-lado'), local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    const por = (corpo, pe) => { L.innerHTML = `<div class="tl-corpo">${corpo}</div><div class="tl-pe">${pe}</div>`; L.firstChild.scrollTop = 0; L.classList.remove('mudou'); void L.offsetWidth; L.classList.add('mudou'); };
    const mini = (k, bem, fim) => { const n = `cena-${fim ? 'fim-' : ''}${k}-${versao(bem)}`; return CENAS.has(n) ? `<button class="tl-cena" data-rever aria-label="Rever a cena"><img src="../jogo/cenas/${n}.jpg?v=${ev}" alt=""><span>${ico('galeria')} Rever a cena</span></button>` : ''; };
    const rever = (k, fim) => { const b = L.querySelector('[data-rever]'); if (b) b.onclick = () => tocar(quadrosDe(k, E.bem, fim)); };
    if (modo === 'cap') {
      const K = C.capitulos[E.cap], d = K.duelo, V = d.evento, mal = outro(E.bem), f = (ic, tit, corpo, x = '') => `<div class="fato"><h4><i>${ic}</i>${esc(tit)}${x ? `<small>${esc(x)}</small>` : ''}</h4>${corpo}</div>`;
      const dl = (l, nome) => { const h = C.habilidades && C.habilidades[l][nome], b = baralho(l); return `<div class="tl-duel ${l}">${rosto(l, nome)}<span><b>${esc(C.papeis[l][nome])}</b><small>${papelDe(nome, l)}${l === 'bem' ? '' : ', começa o duelo'} · ${nome === E.eu ? 'você' : oOutro}</small>${b.estilo ? `<em>${esc(b.estilo)}</em>` : ''}${h ? `<span class="hab">${desenhoDe(h.id, h.ico)} <b>${esc(h.nome)}${/[?!]"?$/.test(h.nome) ? '' : ':'}</b> ${esc(h.texto)}</span>` : ''}</span></div>`; };
      por(`<div class="sub">Capítulo ${K.n} de 4${K.final ? ` · vale ${esc(relM(C))}` : ''}</div><h2>${txt(K.titulo)}</h2>${mini(E.cap, E.bem)}${f(desenho('pergaminho', '★'), 'Neste duelo', esc(d.regra) + compensa(d))}${V ? f(desenhoDe(V.fx, V.ico), V.nome, esc(V.texto), `a cada ${V.cada} turnos`) : ''}${C.regraNova && d.termostato ? f(desenhoDe('termo', '★'), C.regraNova.titulo, esc(K.n > 1 && C.regraNova.curto || C.regraNova.texto)) : ''}${bonusAgora()}
        <div class="tl-duels">${dl('mal', mal)}${dl('bem', E.bem)}</div>${f('★', 'Estrelas do capítulo', `<ul>${linhasObj(E.cap, G.obj[E.cap] || [])}</ul>`)}`,
        CONV ? '<p class="tl-espera">Quem criou a sala começa o duelo.</p><button class="bt fino" data-ir="baralhos">Ver os baralhos</button>' : `<button class="bt forte" data-ir="duelar">${ico('jogar')} Duelar</button><button class="bt fino" data-ir="baralhos">${ico('cartas')} Ver os baralhos</button>${local ? '<button class="bt fino teste" data-ir="teste">Marcar o resultado</button>' : ''}`);
      rever(E.cap); on('duelar', duelar); on('baralhos', () => verBaralhos(K));
      on('teste', () => { const j = janela('marcar', `<div class="q"><div class="sub">Para testar a história</div><h2>Quem venceu este duelo?</h2><div class="acoes"><button class="bt" data-v="bem">${esc(E.bem)}, ${papelDe(E.bem, 'bem', 1)}</button><button class="bt" data-v="mal">${esc(mal)}, ${papelDe(mal, 'mal', 1)}</button><button class="bt fino" data-x>Fechar</button></div></div>`); j.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { j.remove(); venceu(b.dataset.v); }); });
    } else if (modo === 'resultado') {
      const t = E.trilha[E.trilha.length - 1], K = C.capitulos[t.cap], S = K[t.venceu], g = (S.ganha || {})[t.venceu] || [];
      por(`<div class="sub">Capítulo ${K.n} · ${txt(K.titulo)}</div><h2 class="vence ${t.venceu}">${quemDe(t.venceu)} venceu</h2><p class="tl-hist">${txt(S.texto)}</p>${placarUlt}${g.length ? `<div class="ganhou">${g.map(id => imgCarta(id, 'mini')).join('')}<div><div class="sub">${quemDe(t.venceu)} ganhou</div><b>${g.map(id => esc(CARTAS[id].nome)).join(', ')}</b><small>Fica no baralho até o fim desta era.</small></div></div>` : ''}`,
        CONV ? '<p class="tl-espera">Quem criou a sala segue o caminho.</p>' : `<button class="bt forte" data-ir="seguir">Seguir o caminho</button><p class="tl-nota">Próxima parada: ${txt(C.capitulos[S.vai].titulo)}</p>`);
      on('seguir', seguir); if (!parado) sozinho('seguir', 7000);
    } else if (modo === 'casa') {
      const c = casaDe(); if (!c) return painel('cap');
      const op = (k, o) => `<button class="tl-op" data-op="${k}" ${CONV ? 'disabled' : ''}><b>${esc(o.nome)}</b><span>${esc(o.texto)}</span></button>`;
      por(`<div class="sub">Uma parada no caminho</div><div class="tl-ico">${desenho(c.ico, '')}</div><h2>${esc(c.titulo)}</h2><p class="tl-hist">${esc(c.texto)}</p><div class="tl-ops">${op('a', c.a)}${op('b', c.b)}</div>`, CONV ? '<p class="tl-espera">Quem criou a sala escolhe por vocês dois.</p>' : '<p class="tl-nota">A escolha vale para o próximo duelo.</p>');
      if (!CONV) L.querySelectorAll('[data-op]').forEach(b => b.onclick = () => escolherCasa(b.dataset.op));
    } else if (modo === 'casa-feita') {
      const c = casaDe(), o = c[lado]; por(`<div class="sub">${esc(c.titulo)}</div><div class="tl-ico">${desenho(c.ico, '')}</div><h2>${esc(o.nome)}</h2><p class="tl-hist">${esc(o.depois)}</p>${bonusAgora()}`, CONV ? '' : `<button class="bt forte" data-ir="seguir2">Continuar andando</button><p class="tl-nota">Próxima parada: ${txt(C.capitulos[c.para].titulo)}</p>`);
      on('seguir2', chegarDaCasa); sozinho('seguir2', 5200);
    } else if (modo === 'fim') {
      const F = C.finais[E.fim], r = reliquia(C);
      por(`<div class="sub">O fim desta era</div><h2 class="vence ${r.lado}">${txt(F.titulo)}</h2>${mini(E.fim, E.bem, true)}<div class="tl-reliq">${desenho(JO.mundos[C.id].des, '★')}<span><b>${esc(relM(C))}</b> ficou com ${r.quem}</span></div>${placarUlt}<p class="tl-hist">${txt(F.texto)}</p>`,
        CONV ? '<p class="tl-espera">Quem criou a sala segue a história.</p>' : `<button class="bt forte" data-ir="portal">Ir para o portal</button><button class="bt fino" data-ir="denovo">${ico('novo')} Jogar esta era de novo</button>`);
      rever(E.fim, true); on('portal', portal); on('denovo', () => escolha(E.bem, E.eu));
    } else { // um lugar qualquer do tabuleiro
      const K = C.capitulos[cap], t = E.trilha.find(x => x.cap === cap), de = Object.entries(C.capitulos).flatMap(([k, x]) => ['bem', 'mal'].filter(l => x[l].vai === cap).map(l => `<li>Se ${quemDe(l)} vencer em ${txt(x.titulo)}</li>`));
      por(`<div class="sub">Capítulo ${K.n}</div><h2>${txt(K.titulo)}</h2>${t ? mini(cap, E.bem) : ''}${t ? `<p class="tl-hist">${txt(K[t.venceu].texto)}</p>` : `<div class="fato"><h4>Como se chega aqui</h4><ul>${de.join('')}</ul></div>`}<div class="fato"><h4><i>★</i>Estrelas do capítulo</h4><ul>${linhasObj(cap, G.obj[cap] || [])}</ul></div>`, `<button class="bt" data-ir="volta">Voltar para onde estamos</button>`);
      if (t) rever(cap); on('volta', () => tabuleiro(modoAgora === 'no' ? 'cap' : modoAgora, { lado }));
    }
  }

  /* ================= o caminho entre um capítulo e outro ================= */
  async function seguir() {
    const c = E.casa; if (!c || andando) return; mostrou('andar', { de: c.de, para: c.para, t: [0, .5], modo: 'casa' });
    porPeoes(desvio(lugarDe(c.de))); app.querySelector('.tab-lado').classList.add('espera'); await andar(c.de, c.para, 0, .5); app.querySelector('.tab-lado').classList.remove('espera'); tabuleiro('casa');
  }
  function escolherCasa(k) { const c = casaDe(); if (!c || E.casa.fez) return; E.casa.fez = k; E.bonus = [...(E.bonus || []), ...c[k].ef]; salvar(); tabuleiro('casa-feita', { lado: k }); }
  async function chegarDaCasa() {
    const c = E.casa; if (!c || andando) return; mostrou('andar', { de: c.de, para: c.para, t: [.5, 1], modo: 'cap' });
    app.querySelector('.tab-lado').classList.add('espera'); await andar(c.de, c.para, .5, 1); app.querySelector('.tab-lado').classList.remove('espera'); E.casa = null; salvar(); chegar();
  }
  // de um mundo para o outro: a fenda, as eras e quem é quem na próxima (ou o epílogo, depois do último)
  const paraFrente = prox => MUNDOS.indexOf(prox) > MUNDOS.indexOf(C); // faltando só uma era antiga, o portal volta até ela, sem a cena da passagem
  async function passar() {
    const prox = seguinte(); if (!prox) return fimDaJornada(true);
    if (paraFrente(prox)) await cena('passagem');
    const { bem, eu } = E; usar(prox.id); if (E) tabuleiro(E.casa ? 'casa' : E.fim ? 'fim' : 'cap'); else escolha(bem, eu);
  }

  /* v186 · o fim de cada era: um portal com a cara dela, por onde se vê a próxima. O desenho e os movimentos ficam no portal.js */
  const moldura = K => (window.PORTAIS || {})[K.mundo] ? `<img class="pt-aro" src="../jogo/ui/portal-${K.mundo}.webp?v=${cv}" alt="">` : '';
  function portal() {
    const r = E && reliquia(C); if (!r) return tabuleiro('cap');
    fecharTudo(); modoAgora = 'portal';
    const prox = seguinte(), p = JO.passagens[C.id], q = !prox ? JO.epilogo.volta : paraFrente(prox) && p ? p[r.lado][0] : { bg: C.capa, titulo: 'Uma era ficou para trás', texto: 'O portal se abre de novo, para uma história que ainda não terminou.' };
    const nome = prox ? nomeM(prox) : 'O caminho de casa', M = (window.PORTAIS || {})[C.mundo] || { x: 50, y: 50, r: 40 };
    app.innerHTML = `<section class="pt" data-c="${C.id}"><div class="pt-bg" style="background-image:url('${cenarioUrl(q.bg)}')"></div>${figuras({ corpos: ['susto', 'susto'] })}<canvas class="pt-ar" aria-hidden="true"></canvas>
      <header class="pt-topo"><button class="bt fino" data-ir="titulo">${ico('sair')} <span>Sair</span></button><span class="pt-rel">${desenho(JO.mundos[C.id].des, '★')}<span><b>${esc(relM(C))}</b> ficou com ${r.quem}</span></span><button class="bt fino" data-ir="tabuleiro">${ico('mapa')} <span>Ver o tabuleiro</span></button></header>
      <div class="pt-tx"><h1>${txt(q.titulo)}</h1><p>${txt(q.texto)}</p></div>
      <button class="pt-porta${moldura(C) ? '' : ' sem-aro'}" ${CONV ? 'aria-disabled="true"' : ''} aria-label="Atravessar o portal: ${esc(nome)}"><span class="pt-dentro"><canvas style="left:${M.x}%;top:${M.y}%;width:${M.r * 2}%"></canvas>${moldura(C)}</span></button>
      <div class="pt-placa"><small>${prox ? esc(JO.mundos[prox.id].era) : 'Fim desta parte da lenda'}</small><b>${esc(nome)}</b><span>${CONV ? 'Quem criou a sala atravessa primeiro' : (matchMedia('(pointer: coarse)').matches ? 'Toque' : 'Clique') + ' no portal para atravessar'}</span></div><div class="pt-breu"></div></section>`;
    on('titulo', titulo); on('tabuleiro', () => tabuleiro('fim'));
    PORTAL.ligar(app.querySelector('.pt'), { mundo: C.mundo, url: cenarioUrl(prox ? prox.capa : 'varanda'), ir: CONV ? null : passar });
    mostrou('portal');
  }

  // monta o duelo do capítulo (montarDuelo, o mesmo do teste do terminal) e abre a mesa; no fim o jogo volta para cá com o resultado
  function duelar() {
    const K = C.capitulos[E.cap], quando = Date.now(), ult = E.trilha[E.trilha.length - 1], mal = outro(E.bem);
    const perdeu = ult ? (ult.venceu === 'bem' ? 'mal' : 'bem') : 'bem';
    if (SALA && !SALA.pode) { avisar('A outra pessoa não está na sala. Volte para a sala e espere ela entrar.'); return; }
    const doDuelo = E.semente; E.duelo = quando; E.semente = novoSorteio(); salvar();
    const H = { ...montarDuelo(C, { cap: E.cap, bem: E.bem, eu: E.eu, ganhos: E.ganhos, perdeu, semente: doDuelo, bonus: E.bonus || [] }), quando, campanha: C.id,
      titulo: txt(K.titulo),
      // v161: a apresentação cara a cara (o papel de cada um e o que cada um diz)
      papeis: { [E.bem]: C.papeis.bem[E.bem], [mal]: C.papeis.mal[mal] }, falas: { bem: K.falas ? marcas(K.falas.bem) : '', mal: K.falas ? marcas(K.falas.mal) : '' },
      retratos: { [E.bem]: C.retratos.bem[E.bem], [mal]: C.retratos.mal[mal] },
      objetivos: ['Vença o duelo', ...(K.duelo.objetivos || []).map(o => OBJETIVOS[o].texto)], objetivosId: K.duelo.objetivos || [] };
    if (SALA) { mostrou('capitulo'); SALA.duelar(H); return; } // a mesa manda o duelo para os dois aparelhos
    sessionStorage.setItem('duelo-historia-duelo', JSON.stringify(H));
    sessionStorage.removeItem('duelo-historia-resultado');
    cortina.classList.remove('abre'); setTimeout(() => (window.irPara ? irPara('../jogo/?historia') : (location.href = '../jogo/?historia')), 380);
  }

  /* ================= depois do duelo ================= */
  // r = o resumo que a mesa mandou (só existe quando o duelo foi jogado)
  async function venceu(lado, r) {
    const cap = E.cap, K = C.capitulos[cap], S = K[lado], meu = ladoDe(E.eu) === lado; placarUlt = '';
    if (r) {
      const feitos = meu ? ['vencer', ...(K.duelo.objetivos || []).filter(o => OBJETIVOS[o].ok(r))] : [];
      if (meu) { G.est[cap] = Math.max(G.est[cap] || 0, feitos.length); G.obj[cap] = [...new Set([...(G.obj[cap] || []), ...feitos])]; salvarG(); }
      placarUlt = `<div class="placar-est"><div class="es">${estrelas(feitos.length, 1 + (K.duelo.objetivos || []).length)}</div><ul>${linhasObj(cap, feitos)}</ul></div>`;
    }
    E.trilha.push({ cap, venceu: lado }); E.duelo = null; E.bonus = []; E.casa = null; if (SALA) contado = E.trilha.length;
    if (S.fim) { E.cap = null; E.fim = S.fim; salvar(); tabuleiro('fim'); mostrou('final'); await cenas.final(E.fim); if (modoAgora === 'fim') portal(); return; }
    E.ganhos[lado].push(...((S.ganha || {})[lado] || [])); E.cap = S.vai; E.casa = { de: cap, para: S.vai }; salvar();
    tabuleiro('resultado', { parado: true }); mostrou('venceu', { lado }); porPeoes(desvio(lugarDe(cap)));
    await cenas.resultado(); if (modoAgora === 'resultado' && E.casa && E.casa.de === cap) sozinho('seguir', 7000);
  }

  /* ================= galeria: as cenas dos capítulos e dos finais que já apareceram, nas duas versões ================= */
  function galeria() { galeriaDoMundo(C); }
  // vê a galeria de qualquer mundo sem mexer no andamento aberto
  function galeriaDoMundo(K0) {
    const era = [C, E, G]; C = K0; E = andamento(C); G = galeriaDe(C);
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
    const d = janela('galeria', `<div class="q"><div class="topo"><div><div class="sub">${esc(C.titulo)} · ${n} de ${de}</div><h2>Galeria</h2></div><nav class="abas">${MUNDOS.map(K => `<button class="${K === C ? 'on' : ''}" data-gm="${K.id}">${esc(nomeM(K))}</button>`).join('')}</nav><button class="bt fino" data-x>Fechar</button></div>${bloco('c')}${bloco('v')}</div>`);
    [C, E, G] = era;
    d.querySelectorAll('[data-gm]').forEach(b => b.onclick = () => { d.remove(); galeriaDoMundo(TODAS.find(K => K.id === b.dataset.gm)); });
    d.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => { const antes = [C, E]; C = K0; E = { ...(E || {}), bem: b.dataset.v === 'c' ? 'Carlos' : 'Virna' }; const q = quadrosDe(b.dataset.ver, E.bem, !!b.dataset.fim); [C, E] = antes; tocar(q); });
  }
  // o texto na versão de quem está no bem (a galeria mostra as duas)
  function txt2(s, bem) { const era = E; E = { ...(E || {}), bem }; const r = txt(s); E = era; return r; }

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
    const pag = { titulo, escolha: () => escolha(m.bem), capitulo: () => tabuleiro('cap'), tabuleiro: () => tabuleiro(m.modo, { lado: m.lado }), portal, cena: () => { if (E && !app.querySelector('.tab, .pt')) tabuleiro(E.casa ? 'casa' : E.fim ? 'fim' : 'cap'); cenas[m.qual](m.k); },
      andar: async () => { if (!app.querySelector('.tab')) tabuleiro('casa'); await andar(m.de, m.para, ...m.t); }, venceu: () => paginaVenceu(m.lado), final: () => { tabuleiro('fim'); cenas.final(E.fim); } }[m.pag];
    if (!pag) return;
    fecharTudo(); if (cenaViva) cenaViva.fechar(true);
    if (m.E && m.id) { const K = TODAS.find(k => k.id === m.id); if (K) localStorage.setItem(chaveDe(K), JSON.stringify(m.E)); }
    if (m.id) usar(m.id); if (!m.E) E = null;
    pag();
  }
  // a página do resultado, a partir do andamento já contado
  function paginaVenceu(lado) {
    if (E.fim) return tabuleiro('fim'); const t = E.trilha.pop(); E.ganhos[lado].splice(E.ganhos[lado].length - ((C.capitulos[t.cap][lado].ganha || {})[lado] || []).length);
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
      const adiante = m && m.E && E && m.E.trilha.length > E.trilha.length && !/^(venceu|final)$/.test(m.pag); // quem conduz já passou da página do resultado
      if (conta && !adiante) return venceu(ult.lado, ult.r);
      if (ult) creditar(ult);
      if (m) return acompanhar(m);
      app.innerHTML = '<div class="cx entra"><h2>Esperando a história começar…</h2></div>'; return;
    }
    if (conta) return venceu(ult.lado, ult.r);
    if (m && m.pag === 'capitulo' && E && E.cap) return tabuleiro('cap');
    return titulo();
  }
  // a página aparece quando está pronta: a cortina preta do carregamento (e a da volta do duelo) abre uma vez só
  const abrir = () => { const L = [...document.images].slice(0, 12); Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, ...L.map(x => x.decode ? x.decode().catch(() => { }) : 0)]), new Promise(r => setTimeout(r, 1400))]).then(() => cortina.classList.add('abre')); };
  addEventListener('pageshow', e => { if (e.persisted) cortina.classList.add('abre'); });
  if (SALA) { naSala(); abrir(); return; }

  /* ================= começo: vindo do menu, sempre a entrada; voltando da mesa, direto o resultado (ou o tabuleiro, se saiu no meio) ================= */
  const res = JSON.parse(sessionStorage.getItem('duelo-historia-resultado') || 'null'), busca = new URLSearchParams(location.search);
  sessionStorage.removeItem('duelo-historia-resultado');
  const pedida = busca.get('campanha'), guardada = localStorage.getItem(QUAL), aberto = MUNDOS.find(K => { const e = andamento(K); return e && (e.cap || e.casa); });
  usar((res && res.campanha) || (TODAS.some(K => K.id === pedida) ? pedida : TODAS.some(K => K.id === guardada) && andamento(TODAS.find(K => K.id === guardada)) ? guardada : (aberto || MUNDOS[0]).id));
  if (E && res && E.cap && res.cap === E.cap && res.quando === E.duelo && (res.lado === 'bem' || res.lado === 'mal')) venceu(res.lado, res.r);
  else if (busca.has('volta') && E) E.fim ? portal() : tabuleiro(E.casa ? 'casa' : 'cap');
  else titulo();
  if (busca.has('volta')) history.replaceState(null, '', location.pathname);
  abrir();
})();
