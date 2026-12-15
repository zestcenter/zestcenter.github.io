/* Zest App service worker – fast start + works offline:
   pages & posts: network, but fall back to the saved copy if the network is slow (2.5 s) or off
   scripts, images, video covers, fonts: saved copy first
   App code lives in a versioned cache (replaced on each update); posts, gallery and pictures live in a
   separate data cache that survives updates, so everything seen once still shows with the net off. */
const CACHE = 'zest-app-v314';
const DATA = 'zest-data-1';
const CORE = ['/', '/centreinfo/', '/manifest.webmanifest', '/data.js?v=1', '/infocard.js?v=4', '/zestai.js?v=15', '/i18n.js?v=41', '/gate.js?v=40', '/notify.js?v=43', '/drawer.js?v=78', '/app.js?v=149', '/prime.js?v=42', '/library.js?v=25', '/medical.js?v=23', '/corner.js?v=19', '/gallery.js?v=11', '/popup.js?v=9', '/media/logowhite-450.webp', '/media/logo-43befde6bc-v2.webp', '/icons/icon-192.png', '/icons/icon-512.png',
  '/img/hero/gallery.svg', '/img/photo/info.webp?v=1', '/img/photo/me.webp?v=1', '/img/photo/prime.webp?v=1', '/img/photo/zest.webp?v=1', '/img/photo/students.webp?v=1', '/img/photo/library.webp?v=1', '/img/photo/money.webp?v=1', '/img/photo/revision.webp?v=1'];
const WAIT = 2500;
const MAX_DATA = 300;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== DATA).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

let trimT = 0;
function trim() { clearTimeout(trimT); trimT = setTimeout(() => caches.open(DATA).then(c => c.keys().then(k => { const extra = k.length - MAX_DATA; for (let i = 0; i < extra; i++) c.delete(k[i]); })).catch(() => {}), 4000); }
const put = (req, res, store) => { if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(store || CACHE).then(x => x.put(req, c)).then(() => { if (store === DATA) trim(); }).catch(() => {}); } return res; };
const saved = req => caches.match(req, { ignoreVary: true });

/* network, but answer from the saved copy if the network is slower than WAIT */
function netOrSaved(req, fallback, store) {
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const t = setTimeout(() => saved(req).then(finish), WAIT);
    fetch(req, { cache: 'no-cache' })
      .then(res => { clearTimeout(t); put(req, res, store); finish(res); if (!done) resolve(res); })
      .catch(() => { clearTimeout(t); saved(req).then(r => r || (fallback ? fallback() : undefined)).then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}

/* saved copy first, update in the background */
function savedFirst(req, store, cors) {
  return saved(req).then(r => {
    const get = cors ? fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' })).catch(() => fetch(req)) : fetch(req);
    const net = get.then(res => put(req, res, store)).catch(() => r);
    return r || net;
  });
}

/* app data files (zestforpeace.com/data/*.json): network first, saved copy when offline or slow; one saved copy per file */
function dataFile(req, url) {
  const key = url.origin + url.pathname;
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const t = setTimeout(() => caches.match(key).then(finish), WAIT);
    fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' }))
      .then(res => { clearTimeout(t); if (res.ok) { const c = res.clone(); caches.open(DATA).then(x => x.put(key, c)).catch(() => {}); } finish(res); })
      .catch(() => { clearTimeout(t); caches.match(key).then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}

/* pictures from other ZEST addresses (zestforpeace.com photos, Supabase storage, YouTube covers) */
const PIC_HOSTS = ['zestforpeace.com', 'www.zestforpeace.com', 'zestcenter.github.io', 'i.ytimg.com', 'img.youtube.com'];

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;

  // ZEST posts & gallery from Supabase (kept for offline)
  if (url.hostname.endsWith('supabase.co')) {
    if (url.pathname.includes('/storage/v1/object/public/')) { e.respondWith(savedFirst(req, DATA, true)); return; }
    if (url.pathname.startsWith('/rest/v1/posts') || url.pathname.startsWith('/rest/v1/gallery')) { e.respondWith(netOrSaved(req, null, DATA)); return; }
    return;
  }
  // Google fonts
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(savedFirst(req, DATA)); return; }
  // app data files
  if (/^(www\.)?zestforpeace\.com$/.test(url.hostname) && url.pathname.startsWith('/data/')) { e.respondWith(dataFile(req, url)); return; }
  // pictures from other ZEST addresses
  if (!same) {
    if (PIC_HOSTS.indexOf(url.hostname) >= 0 && (req.destination === 'image' || /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(url.pathname))) { e.respondWith(savedFirst(req, DATA, true)); return; }
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(netOrSaved(req, () => caches.match(url.pathname.startsWith('/centreinfo') ? '/centreinfo/' : url.pathname.startsWith('/zest-admin') ? '/zest-admin-r01pm/' : '/')));
    return;
  }
  if (/\.(mp4|webm)$/i.test(url.pathname)) return; // video: browser handles
  if (/^\/(media|icons|img)\//.test(url.pathname) || /\.(png|jpe?g|webp|gif|svg|woff2?)$/i.test(url.pathname)) { e.respondWith(savedFirst(req, DATA)); return; }
  if (url.search.includes('v=')) {
    e.respondWith(savedFirst(req));
    return;
  }
  e.respondWith(netOrSaved(req));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Zest App', {
    body: d.body || 'New update from ZEST',
    badge: '/icons/badge-96.png', /* ZEST doves shape for the small icon on the left (Android shows it as a silhouette) */
    tag: d.tag || 'zest',
    renotify: true,
    data: { url: d.url || '/centreinfo/' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/centreinfo/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
