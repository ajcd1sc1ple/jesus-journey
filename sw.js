/* The Jesus Journey — service worker */
const VERSION = 'jj-v1.0.0';
const PRECACHE = [
  "./",
  "index.html",
  "app.css",
  "app.js",
  "data/days.js",
  "manifest.webmanifest",
  "fonts/fraunces-italic.woff2",
  "fonts/fraunces-normal.woff2",
  "fonts/inter-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "img/d1-card.webp",
  "img/d1-hero.webp",
  "img/d1-music.webp",
  "img/d10-hero.webp",
  "img/d2-card.webp",
  "img/d2-hero.webp",
  "img/d2-music.webp",
  "img/d3-card.webp",
  "img/d3-hero.webp",
  "img/d3-music.webp",
  "img/d4-card.webp",
  "img/d4-hero.webp",
  "img/d4-music.webp",
  "img/d5-card.webp",
  "img/d5-hero.webp",
  "img/d5-music.webp",
  "img/d6-card.webp",
  "img/d6-hero.webp",
  "img/d6-music.webp",
  "img/d7-card.webp",
  "img/d7-hero.webp",
  "img/d7-music.webp",
  "img/d8-card.webp",
  "img/d8-hero.webp",
  "img/d8-music.webp",
  "img/d9-card.webp",
  "img/d9-hero.webp",
  "img/d9-music.webp",
  "img/g1-0.webp",
  "img/g1-1.webp",
  "img/g1-2.webp",
  "img/g1-3.webp",
  "img/g1-4.webp",
  "img/g1-5.webp",
  "img/g1-6.webp",
  "img/g2-0.webp",
  "img/g2-1.webp",
  "img/g2-2.webp",
  "img/g2-3.webp",
  "img/g2-4.webp",
  "img/g2-5.webp",
  "img/g2-6.webp",
  "img/g3-0.webp",
  "img/g3-1.webp",
  "img/g3-2.webp",
  "img/g3-3.webp",
  "img/g3-4.webp",
  "img/g4-0.webp",
  "img/g4-1.webp",
  "img/g4-2.webp",
  "img/g4-3.webp",
  "img/g4-4.webp",
  "img/g5-0.webp",
  "img/g5-1.webp",
  "img/g5-2.webp",
  "img/g5-3.webp",
  "img/g5-4.webp",
  "img/g6-0.webp",
  "img/g6-1.webp",
  "img/g6-2.webp",
  "img/g6-3.webp",
  "img/g6-4.webp",
  "img/g7-0.webp",
  "img/g7-1.webp",
  "img/g7-2.webp",
  "img/g7-3.webp",
  "img/g7-4.webp",
  "img/g8-0.webp",
  "img/g8-1.webp",
  "img/g8-2.webp",
  "img/g8-3.webp",
  "img/g8-4.webp",
  "img/g9-0.webp",
  "img/g9-1.webp",
  "img/g9-2.webp",
  "img/g9-3.webp"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // videos & other origins go straight to the network

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.status === 200 && res.type === 'basic') {
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const shell = (await cache.match('index.html')) || (await cache.match('./'));
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
