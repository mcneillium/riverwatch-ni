// Riverwatch NI offline support. The page and icons come from the cache first; data.js (the
// readings and outlooks) comes from the network first, so the newest outlook shows when online and
// the last one shows offline. The app's own stale banner says how old it is.
const CACHE = "riverwatch-v11";
const SHELL = ["./", "./index.html", "./data.js", "./privacy.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.endsWith("/data.js") || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    e.respondWith(fetch(e.request, {cache: "no-store"})
      .then(r => { if (!r.ok) return caches.match(e.request, {ignoreSearch: true}).then(hit => hit || r);   // never save a server error page
        const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
