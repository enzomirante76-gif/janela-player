// Guarda o app para abrir sem internet. Vídeos e listas nunca são guardados.
const CACHE = 'janela-player-6';
const APP = ['./', 'app.js', 'm3u.js', 'demo.js', 'canais.js', 'filmes.js', 'manifest.webmanifest', 'icone-192.png'];
const CDN = /^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = e.request.url, nosso = u.startsWith(self.registration.scope);
  if (e.request.method !== 'GET' || !(nosso || CDN.test(u))) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: nosso }).then(r => r || Response.error())));
});
