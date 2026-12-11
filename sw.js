// Iko offline cache: the blossoms, textures and code are kept on the phone after the first visit, so the
// home screen opens at once; the page itself is fetched fresh when the network answers quickly.
const V = 'iko-v36';
const CORE = ['three.module.min.js', 'vendor/meshopt_decoder.module.js', 'scan_lite.mesh.gz', 'sakura_scene.json',
  'tex_scan0.webp', 'tex_scan1.webp', 'tex_scan2.webp', 'tex_scan3.webp', 'tex_bark.webp', 'tex_bark_nor.webp', 'tex_petal.webp'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || /\.(mp4|m4a)$|nocturne|crickets|cicadas/.test(u.pathname) || req.headers.has('range')) return;
  if (req.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html')) {
    // fresh when the network is quick, the cached page when it isn't
    e.respondWith((async () => {
      const cache = await caches.open(V), net = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
      const hit = await cache.match(req);
      if (!hit) return net;
      return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), 2500))]);
    })());
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok && r.type === 'basic') { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; })));
});
