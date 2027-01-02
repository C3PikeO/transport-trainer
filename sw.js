// Offline support and quick starts (GitHub Pages).
// The app itself: the phone's own copy opens straight away, and the newest one is fetched behind it for next time. games.js spots a new version and asks for it ("fresh").
// Icons and other files: the phone's copy first.
const V="trainer-v7";
const CORE=["./","index.html","manifest.webmanifest","icon-192.png?v=3","icon-512.png?v=3","apple-touch-icon.png?v=3","favicon-64.png?v=3"];
const HOME=new URL("./",self.location).href;
const keep=(r,res)=>{const c=res.clone();return caches.open(V).then(x=>x.put(r,c))};
// the page again from the server. Only costs a few hundred bytes when nothing has changed
const page=()=>fetch(HOME,{cache:"no-cache",credentials:"same-origin"}).then(res=>res.ok?keep("index.html",res).then(()=>res):res);
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{const d=e.data||{};
 if(d.t==="fresh")e.waitUntil(page().then(()=>caches.match("index.html")).then(r=>r.text()).then(t=>e.ports[0].postMessage(t.includes('VERNOW="'+d.v+'"')?1:0)).catch(()=>e.ports[0].postMessage(0)));
 if(d.t==="keep")e.waitUntil(caches.open(V).then(c=>Promise.all((d.u||[]).map(u=>c.match(u).then(m=>m||c.add(u)).catch(()=>{})))))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||/\.mp3$/.test(u.pathname)||/\/idle\//.test(u.pathname)||/version\.json$/.test(u.pathname))return; // audio: browser cache + ?v= versions
 if(r.mode==="navigate"){
  const p=u.origin+u.pathname;
  if(p!==HOME&&p!==HOME+"index.html")return;
  const net=page();e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match("index.html").then(m=>m||net.catch(()=>caches.match("./"))));
  return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)keep(r,res);return res})));
});
