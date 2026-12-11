/* INFA Lab app: fresh pages first, saved copies only when offline. Version d4262fd262 */
const V = 'infa-d4262fd262', CORE = ['/', '/offline.html', '/app.css', '/logo-lab.webp', '/logo.png', '/icon-192.png', '/shop-themes.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function fresh(req) {   // network first, keep a copy, fall back to the copy (or the offline page)
  return fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; })
    .catch(() => caches.match(req).then(m => m || (req.mode === 'navigate' ? caches.match('/offline.html') : Response.error())));
}
function reuse(req) {   // show the saved copy now, refresh it in the background
  return caches.match(req).then(m => {
    const net = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; }).catch(() => m);
    return m || net;
  });
}
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;            // Supabase, WhatsApp, fonts: straight to the network
  if (/\.(bin|mp4|webm)$/.test(u.pathname)) return;                             // big videos: the browser handles them
  if (req.mode === 'navigate' || /\.(json|html)$/.test(u.pathname) || u.pathname.startsWith('/account/')) { e.respondWith(fresh(req)); return; }
  if (/\.(css|js|png|jpe?g|webp|svg|ico|woff2?)$/.test(u.pathname)) { e.respondWith(reuse(req)); return; }
});
