/* 深渊游戏库 Service Worker —— 页面壳 + 本地游戏离线缓存 */
const CACHE = 'abyss-shell-v28';
const SHELL = [
  './', './index.html', './2027.html',
  './games/tank-turmoil.html', './games/algorithm-arena.html', './games/cell-evolution.html',
  './games/weapon-battle.html', './games/shiroko-cat.html',
  './games/gravity-flip-mobile.html', './games/soku-mobile.html', './games/abyss-defender-mobile.html',
  './games/translation-engine.js', './games/mobile-controls.js',
  './games/2048/index.html', './games/2048/style/main.css', './games/2048/style/fonts/clear-sans.css',
  './games/2048/style/fonts/ClearSans-Regular-webfont.woff', './games/2048/style/fonts/ClearSans-Bold-webfont.woff', './games/2048/style/fonts/ClearSans-Light-webfont.woff',
  './games/2048/js/animframe_polyfill.js', './games/2048/js/bind_polyfill.js', './games/2048/js/classlist_polyfill.js', './games/2048/js/application.js', './games/2048/js/game_manager.js', './games/2048/js/grid.js', './games/2048/js/html_actuator.js', './games/2048/js/keyboard_input_manager.js', './games/2048/js/local_storage_manager.js', './games/2048/js/tile.js',
  './games/hextris/index.html', './games/hextris/style/style.css', './games/hextris/style/rrssb.css',
  './games/hextris/js/Block.js', './games/hextris/js/checking.js', './games/hextris/js/comboTimer.js', './games/hextris/js/Hex.js', './games/hextris/js/initialization.js', './games/hextris/js/input.js', './games/hextris/js/main.js', './games/hextris/js/math.js', './games/hextris/js/render.js', './games/hextris/js/save-state.js', './games/hextris/js/Text.js', './games/hextris/js/update.js', './games/hextris/js/view.js', './games/hextris/js/wavegen.js',
  './games/hextris/vendor/jquery.js', './games/hextris/vendor/hammer.min.js', './games/hextris/vendor/keypress.min.js', './games/hextris/vendor/js.cookie.js', './games/hextris/vendor/jsonfn.min.js', './games/hextris/vendor/rrssb.min.js', './games/hextris/vendor/sweet-alert.min.js',
  './games/hextris/images/btn_help.svg', './games/hextris/images/btn_pause.svg', './games/hextris/images/btn_restart.svg', './games/hextris/images/btn_resume.svg', './games/hextris/images/btn_back.svg', './games/hextris/images/icon_arrows.svg', './games/hextris/images/btn_share.svg', './games/hextris/images/android.png', './games/hextris/images/appstore.svg'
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
    const path = url.pathname;
    const isAppShell = /\/67nb\/(index\.html)?$/.test(path) || path === '/';
    if (isAppShell) {
      e.respondWith(
        fetch(req)
          .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
          .catch(() => caches.match('./index.html').then(hit => hit || new Response('离线缓存尚未准备好，请先联网打开一次网站。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })))
      );
    } else {
      e.respondWith(
        caches.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (res) {
            if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
            return res;
          }).catch(function () {
            return new Response('📴 离线缓存中还没有这个游戏页面，请先联网打开一次。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
          });
        })
      );
    }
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
