const CACHE = 'wine-journal-v157';
const ASSETS = [
  '.',
  'index.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'icon-180.png',
  'stone.jpg',
  'tag-texture.png',
  'intro-first.jpg',
  'icon-vintage.png',
  'icon-grape.png',
  'icon-grape-white.png',
  'icon-grape-red.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network first, but never kept waiting: the app's own files are checked with GitHub
// ('no-cache') so updates show on the next launch — and if GitHub hasn't answered
// within a moment, the copy on the phone is used straight away (no white wait on launch).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Video: let the browser fetch it itself (iPhones ask for it in pieces, which a copy can't answer)
  if (e.request.headers.has('range') || /\.mp4($|\?)/.test(e.request.url)) return;
  const sameSite = new URL(e.request.url).origin === self.location.origin;
  const request = sameSite
    ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : e.request;
  const network = fetch(request).then(r => {
    if (r.ok) {
      const clone = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
    }
    return r;
  });
  e.respondWith((async () => {
    const cached = sameSite ? await caches.match(e.request) : null;
    if (!cached) return network.catch(() => caches.match('index.html'));
    const quick = new Promise(res => setTimeout(() => res(null), 350));
    const first = await Promise.race([network.catch(() => null), quick]);
    return first || cached;      // fresh if GitHub answered quickly; otherwise the saved copy, instantly
  })());
});
