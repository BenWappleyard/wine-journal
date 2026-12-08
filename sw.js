const CACHE = 'wine-journal-v100';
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

// Network first: always try for the latest version, keep a copy for offline use.
// The app's own files are checked with GitHub every time ('no-cache'), so an update
// shows up on the next launch instead of after the phone's 10-minute copy expires.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Video: let the browser fetch it itself (iPhones ask for it in pieces, which a copy can't answer)
  if (e.request.headers.has('range') || /\.mp4($|\?)/.test(e.request.url)) return;
  const sameSite = new URL(e.request.url).origin === self.location.origin;
  const request = sameSite
    ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : e.request;
  e.respondWith(
    fetch(request).then(r => {
      if (r.ok) {
        const clone = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
      }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
