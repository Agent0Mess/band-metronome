// Keeps a copy of the app on the device, so that it opens without internet.
// The saved copy opens at once. A newer version is fetched in the background, and the app says when it is ready.
const CACHE = 'band-metronome-2';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const path = f => new URL(f, location).pathname;
// The instrument sounds are large and never change under these names, so they are saved on first use and not fetched again.
const HOME = path('./'), SOUNDS = [path('sounds-1.json'), path('drums-1.json')], SAVED = new Set([...FILES.map(path), ...SOUNDS]);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(n => n.startsWith('band-metronome-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

async function refresh(cache, key, saved, page) {
  const fresh = await fetch(key, {cache: 'no-cache'});
  if (!fresh.ok) return fresh;
  const changed = saved && key === HOME && await saved.text() !== await fresh.clone().text();
  await cache.put(key, fresh.clone());
  if (changed) {
    // The page that is just opening can only be reached once it is there.
    for (let i = 0; i < 20 && page && !await self.clients.get(page); i++) await new Promise(r => setTimeout(r, 300));
    for (const c of await self.clients.matchAll({type: 'window'})) c.postMessage('new version');
  }
  return fresh;
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Each file is saved under its own address only. Everything else on the site loads as usual.
  const key = url.pathname === HOME + 'index.html' ? HOME : url.pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin || !SAVED.has(key)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(key);
    if (!saved) return refresh(cache, key);
    if (!SOUNDS.includes(key)) e.waitUntil(refresh(cache, key, saved.clone(), e.resultingClientId).catch(() => {}));
    return saved;
  })());
});
