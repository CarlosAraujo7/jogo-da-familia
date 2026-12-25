/* Service worker do app: sempre tenta a rede primeiro (para pegar versão nova)
   e só usa o que guardou quando estiver sem internet. */
const CACHE = 'duelo-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // artes e cenários têm versão no endereço: o que já foi guardado vale, sem esperar a rede
  if (/\/(artes|campos|icones)\//.test(new URL(req.url).pathname)) {
    e.respondWith(caches.match(req).then(g => g || fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    })));
    return;
  }
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
