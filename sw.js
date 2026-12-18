// App shell only. scripts/study.js saves the catalog and all quizzes in device storage.
const scope = self.registration.scope;
const prefix = 'future-pharmacist:' + scope;
const cacheName = prefix + 'ui-10';
const shell = [
  'index.html', 'style.css', 'scripts/study.js?v=10', 'manifest.json', 'manifest.json?v=10',
  'assets/app-mark-v10.svg', 'assets/app-icon-v10-48.png', 'assets/app-icon-v10-180.png',
  'assets/app-icon-v10-192.png', 'assets/app-icon-v10-512.png',
  'scripts/figures.js?v=9', 'assets/figures.css', 'assets/molecules.svg',
  'assets/physical.svg', 'assets/microbiology-questions.svg',
  'assets/reactions.css', 'scripts/mascots.js', 'scripts/reactions.js', 'assets/applause.mp3',
  'assets/alexandria.woff2', 'assets/jakarta.woff2', 'assets/bow.svg', 'assets/study.svg',
  'assets/physiology.svg', 'assets/physical_pharmacy.svg', 'assets/organic_chemistry.svg', 'assets/microbiology.svg'
].map(path => new URL(path,scope).href);

async function saveShell() {
  const cache = await caches.open(cacheName);
  await cache.addAll(shell.map(url => new Request(url, { cache: 'reload' })));
}

self.addEventListener('install', event => {
  event.waitUntil(saveShell().then(() => self.skipWaiting()));
});

// A registered worker alone is not proof that every asset is still on disk.
self.addEventListener('message', event => {
  if (event.data !== 'check-shell' || !event.ports[0]) return;
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const saved = new Set((await cache.keys()).map(request => request.url));
    const missing = shell.filter(url => !saved.has(url));
    if (missing.length) await cache.addAll(missing);
    event.ports[0].postMessage(true);
  })().catch(() => event.ports[0].postMessage(false)));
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
  if (request.mode === 'navigate') url.search = '';
  url.hash = '';
  const key = url.href === scope ? shell[0] : url.href;
  if (!shell.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate' && self.navigator.onLine !== false) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      try {
        const response = await fetch(request, { signal: controller.signal });
        if (response.ok) return response;
      } catch { /* Fall back to the installed interface. */ }
      finally { clearTimeout(timer); }
    }
    return await cache.match(key) || fetch(request);
  })());
});
