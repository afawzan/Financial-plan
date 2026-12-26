const C="khutati-me-v22";const F=["./","index.html","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("khutati-me")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* Network first, bypassing the browser's HTTP cache (GitHub Pages caches pages for 10 minutes), so a new version shows on the next open. The cache is only for offline. */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const same=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(same?new Request(e.request,{cache:"no-store"}):e.request).then(r=>{const cp=r.clone();if(same&&r.ok)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
