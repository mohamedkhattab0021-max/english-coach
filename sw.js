const CACHE = 'etkalem-v4';
const CORE = [
  './', './index.html', './style.css', './app.js', './data.js', './config.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch', e=>{
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isMedia = url.origin === location.origin &&
    /\/(img-|sent-|narr-|phon-)/.test(url.pathname);
  if (isMedia){
    // الفيديوهات والصوت والصور: cache-first (بتتخزن بعد أول تشغيل فتشتغل بدون نت)
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  // باقي الملفات: cache-first مع تحديث في الخلفية
  e.respondWith(caches.match(e.request).then(hit=>{
    const fresh = fetch(e.request).then(res=>{
      if (res.ok){
        const copy = res.clone();
        caches.open(CACHE).then(c=>c.put(e.request, copy));
      }
      return res;
    }).catch(()=>hit);
    return hit || fresh;
  }));
});
