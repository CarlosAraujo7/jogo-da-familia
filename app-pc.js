/* No computador, o site vira um app só (jogo e Modo História) ao instalar pelo Chrome ou Edge:
   este script troca o manifesto do celular (que só vale dentro de jogo/) pelo do site inteiro.
   No celular nada muda. Uso: <script src="../app-pc.js"></script> no <head>. */
(function () {
  var pc = matchMedia('(pointer: fine)').matches && Math.max(screen.width, screen.height) >= 1000;
  if (!pc) return;
  var base = document.currentScript.src.replace(/app-pc\.js.*$/, '');
  var link = document.querySelector('link[rel="manifest"]');
  if (!link) { link = document.createElement('link'); link.rel = 'manifest'; document.head.appendChild(link); }
  link.href = base + 'app-pc.webmanifest?v=1';
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(base + 'sw-pc.js', { scope: base }).catch(function () {});
})();
