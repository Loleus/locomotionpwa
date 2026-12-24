/* LOCOBOTS service worker — template filled by scripts/gen-sw.mjs.

   FULL-OFFLINE strategy (the wozzle model): every file of the build is
   PRECACHED at install — after the app is installed the game never needs
   the network, so nothing can interrupt play.

   - navigation (index.html): network-FIRST with a timeout — a refresh gets
     the newest build whenever the network answers; the copy is the offline
     fallback (5 s, so an offline start never hangs);
   - everything else (hashed assets, gfx, fonts, icons): cache-FIRST from
     this version's cache, network only on a cache miss;
   - one cache per build (`locobots-<BUILD>`), old caches removed on activate
     — the two versions never mix files.
   All URLs are relative to this file — works at any address / subfolder. */
const BUILD = 'd50f1b4b039b';
const CACHE_PREFIX = 'locobots-';
const CACHE = CACHE_PREFIX + BUILD;
const ASSETS = ["./assets/Locomotion-DcZvpafD.sid","./assets/c64TileSource-BjPifQ-0.js","./assets/index-C1LLl8WY.css","./assets/index-JzVWGatL.js","./assets/sidTrainWorker-BUZCIRLj.js","./build.json","./favicon.ico","./fonts/Outfit-OFL.txt","./fonts/Squada-One-OFL.txt","./fonts/Yarin-Regular.woff2","./fonts/chelsea-market-latin-400-normal.woff2","./fonts/chelsea-market-latin-ext-400-normal.woff2","./fonts/outfit-latin-300-normal.woff2","./fonts/squada-one-latin-400-normal.woff2","./gfx/c64/boards/board_A1.png","./gfx/c64/boards/board_A2.png","./gfx/c64/boards/board_A3.png","./gfx/c64/boards/board_B1.png","./gfx/c64/boards/board_B2.png","./gfx/c64/boards/board_B3.png","./gfx/c64/boards/board_C1.png","./gfx/c64/boards/board_C2.png","./gfx/c64/boards/board_C3.png","./gfx/c64/boards/board_D1.png","./gfx/c64/boards/board_D2.png","./gfx/c64/boards/board_D3.png","./gfx/c64/boards/board_E1.png","./gfx/c64/boards/board_E2.png","./gfx/c64/boards/board_E3.png","./gfx/c64/boards/board_F1.png","./gfx/c64/boards/board_F2.png","./gfx/c64/boards/board_F3.png","./gfx/c64/boards/board_G1.png","./gfx/c64/boards/board_G2.png","./gfx/c64/boards/board_G3.png","./gfx/c64/boards/board_H1.png","./gfx/c64/boards/board_H2.png","./gfx/c64/boards/board_H3.png","./gfx/c64/boards/board_I1.png","./gfx/c64/boards/board_I2.png","./gfx/c64/boards/board_I3.png","./gfx/c64/boards/board_J1.png","./gfx/c64/boards/board_J2.png","./gfx/c64/boards/board_J3.png","./gfx/c64/boards/board_K1.png","./gfx/c64/boards/board_K2.png","./gfx/c64/boards/board_K3.png","./gfx/c64/boards/board_L1.png","./gfx/c64/boards/board_L2.png","./gfx/c64/boards/board_L3.png","./gfx/c64/editor-empty-board.png","./gfx/c64/fonts/intro-title-24px.png","./gfx/c64/hiscore/background.png","./gfx/c64/hiscore/font.json","./gfx/c64/hiscore/info-bar-fill.png","./gfx/c64/hiscore/info-bar-frame-ink.png","./gfx/c64/hiscore/score-window-fill.png","./gfx/c64/hiscore/score-window-outline-ink.png","./gfx/c64/intro/intro-final-screen-source-candidate.png","./gfx/c64/intro/intro-logo-source-candidate.png","./gfx/c64/intro/intro-text-01-ink.png","./gfx/c64/intro/intro-text-01-mask.png","./gfx/c64/intro/intro-text-02-ink.png","./gfx/c64/intro/intro-text-02-mask.png","./gfx/c64/logo-brand.png","./gfx/c64/logo.png","./gfx/c64/menu-circle-tile.png","./gfx/c64/menu-title-logo.png","./gfx/c64/switches/switch_A1.png","./gfx/c64/switches/switch_A2.png","./gfx/c64/switches/switch_A3.png","./gfx/c64/switches/switch_B1.png","./gfx/c64/switches/switch_B2.png","./gfx/c64/switches/switch_B3.png","./gfx/c64/switches/switch_C1.png","./gfx/c64/switches/switch_C2.png","./gfx/c64/switches/switch_C3.png","./gfx/c64/switches/switch_D1.png","./gfx/c64/switches/switch_D2.png","./gfx/c64/switches/switch_D3.png","./gfx/c64/switches/switch_E1.png","./gfx/c64/switches/switch_E2.png","./gfx/c64/switches/switch_E3.png","./gfx/c64/switches/switch_F1.png","./gfx/c64/switches/switch_F2.png","./gfx/c64/switches/switch_F3.png","./gfx/c64/switches/switch_G1.png","./gfx/c64/switches/switch_G2.png","./gfx/c64/switches/switch_G3.png","./gfx/c64/switches/switch_H1.png","./gfx/c64/switches/switch_H2.png","./gfx/c64/switches/switch_H3.png","./gfx/c64/switches/switch_I1.png","./gfx/c64/switches/switch_I2.png","./gfx/c64/switches/switch_I3.png","./gfx/c64/switches/switch_J1.png","./gfx/c64/switches/switch_J2.png","./gfx/c64/switches/switch_J3.png","./gfx/c64/switches/switch_K1.png","./gfx/c64/switches/switch_K2.png","./gfx/c64/switches/switch_K3.png","./gfx/c64/switches/switch_L1.png","./gfx/c64/switches/switch_L2.png","./gfx/c64/switches/switch_L3.png","./gfx/c64/tiles/tiles_1.png","./gfx/c64/tiles/tiles_2.png","./gfx/c64/tiles/tiles_3.png","./gfx/c64/tiles/tiles_4.png","./gfx/c64/tiles/tiles_5.png","./gfx/c64/tiles/tiles_6.png","./gfx/c64/title-card-wordmark-source.png","./gfx/ground-A.jpg","./gfx/ground-B.jpg","./gfx/ground-C.jpg","./gfx/ground-D.jpg","./gfx/ground-E.jpg","./gfx/ground-F.jpg","./gfx/ground-G.jpg","./gfx/ground-H.jpg","./gfx/ground-I.jpg","./gfx/ground-J.jpg","./gfx/ground-K.jpg","./gfx/ground-L.jpg","./gfx/robots/robot-frames.png","./gfx/tiles/tile-0.png","./gfx/tiles/tile-1.png","./gfx/tiles/tile-10.png","./gfx/tiles/tile-11.png","./gfx/tiles/tile-12.png","./gfx/tiles/tile-2.png","./gfx/tiles/tile-3.png","./gfx/tiles/tile-4.png","./gfx/tiles/tile-5.png","./gfx/tiles/tile-6.png","./gfx/tiles/tile-7.png","./gfx/tiles/tile-8.png","./gfx/tiles/tile-9.png","./gfx/tiles/tile-i-cross.png","./gfx/tiles/tile-i-es.png","./gfx/tiles/tile-i-ew.png","./gfx/tiles/tile-i-ne.png","./gfx/tiles/tile-i-ns.png","./gfx/tiles/tile-i-st-e.png","./gfx/tiles/tile-i-st-n.png","./gfx/tiles/tile-i-st-s.png","./gfx/tiles/tile-i-st-w.png","./gfx/tiles/tile-i-sw.png","./gfx/tiles/tile-i-t-esw.png","./gfx/tiles/tile-i-t-nes.png","./gfx/tiles/tile-i-t-new.png","./gfx/tiles/tile-i-t-nsw.png","./gfx/tiles/tile-i-wn.png","./gfx/tiles/tileset.png","./gfx/tiles/y-0.png","./gfx/tiles/y-1.png","./gfx/tiles/y-10.png","./gfx/tiles/y-11.png","./gfx/tiles/y-2.png","./gfx/tiles/y-3.png","./gfx/tiles/y-4.png","./gfx/tiles/y-5.png","./gfx/tiles/y-6.png","./gfx/tiles/y-7.png","./gfx/tiles/y-8.png","./gfx/tiles/y-9.png","./gfx/tiles/yatlas.png","./icons/apple-touch-icon.png","./icons/favicon-16.png","./icons/favicon-32.png","./icons/favicon-48.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable.png","./index.html","./manifest.webmanifest","./screenshot.png"];
const SHELL = './index.html';
const NAVIGATION_TIMEOUT_MS = 5000;

self.addEventListener('install', (event) => {
  // a version installs in full or not at all; then it takes over open pages
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(removeOldCaches().then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!/^https?:$/.test(url.protocol) || url.origin !== self.location.origin) return;
  const buildIdentity = new URL('./build.json', self.registration.scope);
  event.respondWith(request.mode === 'navigate' ? networkFirst(request)
    : url.pathname === buildIdentity.pathname ? networkFirstBuild(request) : cacheFirst(request));
});

async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })));
}

async function removeOldCaches() {
  const names = await caches.keys();
  await Promise.all(
    names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE).map((name) => caches.delete(name)),
  );
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await withTimeout(fetch(request, { cache: 'no-store' }), NAVIGATION_TIMEOUT_MS);
    if (response.ok && response.type === 'basic') cache.put(SHELL, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(SHELL);
    if (cached) return cached;
    throw error;
  }
}

// The build stamp must bypass the old worker's precache to detect a newer
// deployment. Keep a single canonical cached copy for offline starts.
async function networkFirstBuild(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await withTimeout(fetch(request, { cache: 'no-store' }), NAVIGATION_TIMEOUT_MS);
    if (response.ok && response.type === 'basic') await cache.put('./build.json', response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match('./build.json');
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') cache.put(request, response.clone());
  return response;
}
