/* Coinmarket Cap service worker — installable app shell only.
   API, Clerk/auth, account, trade, admin and market requests always use
   the network and are never cached. Only the public shell and static
   assets are cached, so installed Dashboard/Admin shortcuts stay current. */
const CACHE_NAME = 'coinmarket-cap-pwa-v3';
const SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-512-maskable.png',
  '/apple-touch-icon.png',
  '/favicon.svg',
  '/logo.svg'
];
const STATIC_ASSET = /\.(?:css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept or cache API/auth/admin data. This includes Clerk's
  // proxy routes and every account, dashboard, trade and admin request.
  if (
    url.pathname.startsWith('/api/')
    || url.pathname.startsWith('/__clerk')
    || url.pathname.includes('/clerk')
  ) return;

  // Navigations are network-first. The cached public shell is only an
  // offline fallback; signed-in data is fetched fresh by the app itself.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(async () => (await caches.match('/index.html')) || caches.match('/'))
    );
    return;
  }

  // Cache only known static asset types. Other same-origin GETs go direct
  // to the network, avoiding stale prices, profiles or admin responses.
  if (!STATIC_ASSET.test(url.pathname)) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
      return cached || network;
    })
  );
});
