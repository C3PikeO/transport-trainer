// Offline support for the Transport rules trainer (GitHub Pages).
// Pages: network first, so updates arrive when online; the cached copy is used offline.
// Icons and other files: cache first.
const V="trainer-v5";
const CORE=["./","index.html","manifest.webmanifest","icon-192.png?v=2","icon-512.png?v=2","apple-touch-icon.png?v=2","favicon-64.png?v=2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||/\.mp3$/.test(u.pathname)||/\/idle\//.test(u.pathname)||/version\.json$/.test(u.pathname))return; // audio: browser cache + ?v= versions
 if(r.mode==="navigate"){
  e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put("index.html",c));return res}).catch(()=>caches.match("index.html").then(m=>m||caches.match("./"))));
  return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
