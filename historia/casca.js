/* Trocar de página sem sair da tela cheia (pedido do Carlos, 20/12/2026).
   O navegador sai da tela cheia sempre que a página muda. Então, no computador e em tela cheia, a página de cima
   fica parada como "casca" e as próximas (menu → história → duelo) abrem num quadro por cima dela, ocupando tudo.
   O endereço da barra acompanha a página de dentro, e recarregar abre a página certa direto.
   Fora da tela cheia, ou no celular, a troca de página é a de sempre. */
(() => {
  const fino = matchMedia('(pointer: fine)').matches;
  // os sons da casca: guarda cada AudioContext para calar a página de baixo quando o quadro abre
  const ctxs = [];
  for (const k of ['AudioContext', 'webkitAudioContext']) {
    const Orig = window[k];
    if (!Orig || Orig.__casca) continue;
    const Novo = function (...a) { const c = new Orig(...a); ctxs.push(c); return c; };
    Novo.prototype = Orig.prototype; Novo.__casca = true;
    window[k] = Novo;
  }
  let quadro = null;
  const calar = () => {
    for (const c of ctxs) { try { c.resume = () => Promise.resolve(); c.suspend(); } catch (e) { } }
    document.querySelectorAll('audio,video').forEach(m => { try { m.pause(); } catch (e) { } });
  };
  // abre o endereço no quadro (só na página de cima)
  const abrirNoQuadro = url => {
    const abs = new URL(url, location.href);
    if (!quadro) {
      quadro = document.createElement('iframe');
      quadro.className = 'casca-quadro';
      quadro.allow = 'autoplay; fullscreen; keyboard-map';
      quadro.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;margin:0;z-index:2147483646;background:#0b0d12;display:block';
      quadro.addEventListener('load', () => {
        try { const w = quadro.contentWindow; history.replaceState(null, '', w.location.href); document.title = w.document.title; w.focus(); } catch (e) { }
      });
      document.body.append(quadro);
      document.documentElement.style.overflow = 'hidden';
      calar();
    }
    // v141: a página pode ter sumido aos poucos antes de trocar (a história escurece o corpo antes do duelo):
    // o quadro mora dentro dela, então ela volta a aparecer, senão o duelo roda escondido numa tela preta
    for (const el of [document.documentElement, document.body]) { try { el.getAnimations().forEach(x => x.cancel()); el.style.opacity = ''; } catch (e) { } }
    quadro.src = abs.href;
  };
  const deCima = window.top === window;
  const cima = (() => { try { return deCima ? window : (window.top.__casca ? window.top : null); } catch (e) { return null; } })();
  window.irPara = url => {
    const abs = new URL(url, location.href);
    if (abs.origin !== location.origin) { location.href = abs.href; return; }
    if (!deCima && cima) { cima.__casca(abs.href); return; }
    if (deCima && fino && document.fullscreenElement) { abrirNoQuadro(abs.href); return; }
    location.href = abs.href;
  };
  if (deCima) window.__casca = abrirNoQuadro;
  // links do próprio site também passam por aqui
  addEventListener('click', ev => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    if (/[?&]sala\b/.test(location.search) && !deCima) return; // v176: dentro da sala online, quem cuida dos links é a própria página
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const abs = new URL(a.getAttribute('href'), location.href);
    if (abs.origin !== location.origin || (abs.pathname === location.pathname && abs.search === location.search && abs.hash)) return;
    if ((!deCima && cima) || (deCima && fino && document.fullscreenElement)) { ev.preventDefault(); window.irPara(abs.href); }
  }, true);
  /* v181 · o botão direito do mouse volta, como no Master Duel: fecha a janela de cima, cancela a escolha ou, sem nada aberto,
     vai para a tela anterior (window.voltarTela, de cada página). Vale o mesmo que o Esc. No toque longo do celular não faz nada. */
  let ultimo = 'mouse';
  addEventListener('pointerdown', ev => { ultimo = ev.pointerType; }, true);
  addEventListener('contextmenu', ev => {
    if (ev.target.closest && ev.target.closest('input[type="text"], input:not([type]), textarea')) return;
    ev.preventDefault();
    if ((ev.pointerType || ultimo) !== 'mouse') return;
    const livre = document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    if (livre && window.voltarTela) window.voltarTela();
  });
  // dentro do quadro: um clique quando a casca saiu da tela cheia volta para ela
  if (!deCima && cima) {
    window.__dentroDaCasca = true;
    const voltar = () => {
      try {
        const d = cima.document;
        if (!d.fullscreenElement && d.documentElement.requestFullscreen) d.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => { });
      } catch (e) { }
    };
    addEventListener('pointerdown', voltar, true);
    addEventListener('keydown', ev => { if (ev.key !== 'F11') voltar(); }, true);
  }
})();
