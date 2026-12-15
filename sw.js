// Keep the interface available offline. Catalog and quiz freshness are handled in app.js.
const scope = self.registration.scope;
const prefix = 'future-pharmacist:' + scope;
const cacheName = prefix + 'ui-2';
const shell = [
  'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.jpg',
  'assets/alexandria.woff2', 'assets/jakarta.woff2', 'assets/bow.svg', 'assets/study.svg',
  'assets/physiology.svg', 'assets/physical_pharmacy.svg', 'assets/organic_chemistry.svg', 'assets/microbiology.svg'
].map(path => new URL(path,scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shell.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === scope ? shell[0] : url.href;
  if (!shell.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok || response.status < 500) return response;
      } catch { /* Fall back to the installed interface. */ }
    }
    return await cache.match(key) || fetch(request);
  })());
});
