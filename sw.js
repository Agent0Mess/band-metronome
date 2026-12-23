// Keeps a copy of the app on the device, so that it opens without internet.
// The saved copy opens at once. A newer version is fetched in the background and shows the next time.
const CACHE = 'band-metronome-2';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const path = f => new URL(f, location).pathname;
const HOME = path('./'), SAVED = new Set(FILES.map(path));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(n => n.startsWith('band-metronome-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Each file is saved under its own address only. Everything else on the site loads as usual.
  const key = url.pathname === HOME + 'index.html' ? HOME : url.pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin || !SAVED.has(key)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(key);
    const fresh = fetch(key, {cache: 'no-cache'}).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  })());
});
