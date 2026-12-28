/* Kunjabon Service Worker — fast offline-friendly mobile shell. */
'use strict';
const CACHE_VERSION = 'kunjabon-v20261228-1';
const SHELL_CACHE = CACHE_VERSION + '-shell';
const ASSET_CACHE = CACHE_VERSION + '-assets';

const CORE_SHELL = [
  '/',
  '/index.html',
  '/offline.html',
  '/fonts.css',
  '/styles.css',
  '/story.css',
  '/sections.css',
  '/locale.js',
  '/script.js',
  '/journey.js',
  '/catalog.js',
  '/faq.js',
  '/home-slider.js',
  '/assets/kunjabon-icon.svg',
  '/assets/icon-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache =>
      Promise.allSettled(
        CORE_SHELL.map(url =>
          fetch(url, { cache: 'reload' }).then(res => (res.ok ? cache.put(url, res) : null)).catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key.startsWith('kunjabon-') && key !== SHELL_CACHE && key !== ASSET_CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function isCacheableResponse(res) {
  return res && res.status === 200 && res.type === 'basic';
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache the service worker itself.
  if (url.pathname === '/sw.js') return;

  // HTML navigations: network-first, fallback to cached page or offline.html.
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (isCacheableResponse(res)) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then(cache => cache.put(url.pathname, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached =
            (await caches.match(req)) ||
            (await caches.match(url.pathname)) ||
            (await caches.match(url.pathname + '.html')) ||
            (await caches.match('/offline.html'));
          return cached || Response.error();
        })
    );
    return;
  }

  // Fonts, images, icons: cache-first for fast low-end mobile performance.
  if (/\.(?:woff2|webp|png|jpg|jpeg|svg|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(async cache => {
        const cached = await cache.match(url.pathname);
        if (cached) return cached;
        const res = await fetch(req);
        if (isCacheableResponse(res)) cache.put(url.pathname, res.clone());
        return res;
      })
    );
    return;
  }

  // CSS/JS/Manifest: stale-while-revalidate (instant load + background refresh).
  if (/\.(?:css|js|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async cache => {
        const cached = (await cache.match(req)) || (await cache.match(url.pathname));
        const networkPromise = fetch(req)
          .then(res => {
            if (isCacheableResponse(res)) {
              cache.put(req, res.clone());
              cache.put(url.pathname, res.clone());
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })
    );
  }
});
