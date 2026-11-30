const CN="illko-1.40";const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CN).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CN).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin!==location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&/jsdelivr/.test(u.host)){const cl=res.clone();caches.open(CN).then(c=>c.put(r,cl));}return res;})));return;}
  if(u.pathname.endsWith("version.json"))return;
  if(r.mode==="navigate"){e.respondWith(caches.match("./index.html").then(m=>m||fetch(r)));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));});
