/* 深渊游戏库 Service Worker —— 页面壳 + 本地游戏离线缓存 */
const CACHE = 'abyss-shell-v27';
const SHELL = [
  './', './index.html', './2027.html',
  './games/tank-turmoil.html', './games/algorithm-arena.html', './games/cell-evolution.html',
  './games/weapon-battle.html', './games/shiroko-cat.html',
  './games/2048/index.html', './games/hextris/index.html',
  './games/gravity-flip-mobile.html', './games/soku-mobile.html', './games/abyss-defender-mobile.html',
  './games/translation-engine.js', './games/mobile-controls.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return fetch(u, { cache: 'reload' }).then(function (r) {
          if (r && r.ok) return c.put(u, r);
        }).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html').then(hit => hit || new Response('离线缓存尚未准备好，请先联网打开一次网站。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return new Response('', { status: 504 }); });
    })
  );
});
