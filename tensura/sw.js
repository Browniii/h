// 離線快取：App shell 與資料檔（官方圖片為跨網域，交由瀏覽器快取）
const V = 'tsb-v5';
const FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'data/images.js', 'data/entities.js', 'data/works.js', 'data/volumes.js', 'data/pages-v01.js', 'data/timeline.js', 'data/graphs.js', 'data/static.js', 'data/entities-v11.js', 'data/pages-v11.js', 'data/lib-vol.js', 'data/vol-12.js', 'data/vol-13.js', 'data/vol-14.js', 'data/vol-15.js', 'data/vol-16.js', 'data/vol-17.js', 'data/vol-18.js', 'data/vol-19.js', 'data/vol-20.js', 'data/vol-21.js', 'data/vol-22.js', 'data/vol-23.js', 'data/entities-extra.js', 'data/patches.js', 'data/images-wiki.js', 'manifest.webmanifest', 'img/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
