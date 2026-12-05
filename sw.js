/* Offline support: the app shell opens from cache and refreshes in the background. */
const V = "mia-v5";
const SHELL = ["./", "index.html", "style.css", "keywest-content.js", "data.js", "info.js", "scenes.js", "app.js", "food-picks.js", "food.js", "stories.js", "discover.js", "games.js", "prefetch.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== "rt").map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const netFirst = req => fetch(req).then(r => { const c = r.clone(); caches.open("rt").then(x => x.put(req, c)); return r; }).catch(() => caches.match(req));
const cacheFirst = req => caches.match(req).then(h => h || fetch(req).then(r => { const c = r.clone(); caches.open("rt").then(x => x.put(req, c)); return r; }));
/* Site files: network first (fresh after every update), the saved copy after 2.5s or when offline */
const fresh = req => new Promise(resolve => {
  let done = false;
  const fallback = () => caches.match(req, { ignoreSearch: true }).then(h => { if (!done && h) { done = true; resolve(h); } });
  const timer = setTimeout(fallback, 2500);
  fetch(req, { cache: "no-cache" }).then(r => {
    clearTimeout(timer); const c = r.clone(); caches.open(V).then(x => x.put(req, c));
    if (!done) { done = true; resolve(r); }
  }).catch(() => { clearTimeout(timer); caches.match(req, { ignoreSearch: true }).then(h => { if (!done) { done = true; resolve(h || Response.error()); } }); });
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.pathname.endsWith("food-live.json") || u.hostname === "api.open-meteo.com") return e.respondWith(netFirst(req));
  if (/(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|tile\.openstreetmap\.org|upload\.wikimedia\.org|api\.openverse\.org|live\.staticflickr\.com)$/.test(u.hostname)) return e.respondWith(cacheFirst(req));
  if (u.origin === location.origin) return e.respondWith(fresh(req));
});
