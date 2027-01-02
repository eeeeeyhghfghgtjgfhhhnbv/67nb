/* 深渊游戏库 Service Worker —— 按游戏按需缓存 v29
   规则：
   - 主站壳：联网优先，断网回退已缓存首页
   - 游戏页：联网优先并写入缓存（带游戏路径标记）；断网仅返回完全匹配的缓存
   - 同源静态资源：联网优先并更新缓存；断网回退缓存
   不再预缓存所有游戏，只有玩家联网打开过的游戏才会被缓存。
*/
const CACHE = 'abyss-shell-v29';
const SHELL = ['./', './index.html'];

function gameCacheRequest(url) {
  return new Request(url.origin + url.pathname);
}

async function markGameHtml(res, path) {
  const buf = await res.clone().arrayBuffer();
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.set('X-Abyss-Game-Path', path);
  return new Response(buf, { status: res.status, statusText: res.statusText, headers: headers });
}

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
      return;
    }

    // 游戏页：只有精确路径且带正确标记的缓存才可离线使用
    const canonical = gameCacheRequest(url);
    e.respondWith(
      fetch(req).then(async function (res) {
        if (res && res.ok) {
          try {
            const marked = await markGameHtml(res, path);
            const c = await caches.open(CACHE);
            await c.put(canonical, marked.clone());
            return marked;
          } catch (err) {
            return res;
          }
        }
        return res;
      }).catch(async function () {
        const c = await caches.open(CACHE);
        const hit = await c.match(canonical);
        if (hit && hit.headers.get('X-Abyss-Game-Path') === path) return hit;
        return new Response('该游戏未缓存', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      })
    );
    return;
  }

  // 同源资源：联网优先并更新缓存，断网使用缓存
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || new Response('', { status: 504 });
      });
    })
  );
});
