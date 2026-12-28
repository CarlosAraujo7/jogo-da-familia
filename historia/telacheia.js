/* Modo História no computador: tudo em tela cheia, sempre (pedido do Carlos, 20/12/2026).
   O navegador só deixa entrar em tela cheia depois de um clique ou tecla, e sai dela ao trocar de página.
   Então: a cada clique ou tecla fora da tela cheia, entra de novo; o Esc fica preso (Keyboard Lock, no Chrome)
   e, enquanto não está em tela cheia, um aviso discreto pede um clique. */
(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  // dentro do quadro da casca (casca.js), a tela cheia que vale é a da página de cima
  let D = document;
  try { if (window.__dentroDaCasca) D = window.top.document; } catch (e) { }
  const d = D.documentElement;
  if (!d.requestFullscreen) return;
  let aviso = null, negado = !D.fullscreenEnabled, some = 0; // negado: este navegador não abre em tela cheia (não adianta pedir o clique)
  const travarEsc = () => { try { navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(['Escape']).catch(() => {}); } catch (e) {} };
  const entrar = () => {
    if (D.fullscreenElement) return;
    d.requestFullscreen({ navigationUI: 'hide' }).then(travarEsc, () => { negado = true; if (aviso) aviso.hidden = true; });
  };
  const mostrarAviso = () => {
    if (D.fullscreenElement || negado) { if (aviso) aviso.hidden = true; return; }
    if (!aviso) {
      aviso = document.createElement('div');
      aviso.className = 'aviso-telacheia';
      aviso.textContent = 'Clique para jogar em tela cheia';
      aviso.style.cssText = 'position:fixed;left:50%;' + (/\/historia\//.test(location.pathname) ? 'bottom:16px;' : 'top:14px;') + 'translate:-50% 0;z-index:99999;padding:8px 16px;border-radius:6px;background:rgba(10,12,16,.82);color:#e9e3d2;font:600 14px/1.3 system-ui,sans-serif;border:1px solid rgba(232,192,106,.5);pointer-events:none';
      document.body.append(aviso);
    }
    aviso.hidden = false; clearTimeout(some); some = setTimeout(() => { aviso.hidden = true; }, 5000); // o aviso sai sozinho para não cobrir a página; o clique continua valendo
  };
  addEventListener('pointerdown', entrar, true);
  addEventListener('keydown', ev => { if (ev.key !== 'F11') entrar(); }, true);
  D.addEventListener('fullscreenchange', () => { if (D.fullscreenElement) travarEsc(); mostrarAviso(); });
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', mostrarAviso); else mostrarAviso();
})();
