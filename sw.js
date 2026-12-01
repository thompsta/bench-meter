const CACHE='bench-meter-v1.3.2';
const SHELL=[
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/redline-hero.webp",
  "./styles/base.css",
  "./styles/visual.css",
  "./src/storage.js",
  "./src/program.js",
  "./src/views.js",
  "./src/data.js",
  "./src/updates.js"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k!==CACHE&&(k.startsWith('bench-meter-')||k==='setpoint-v1')).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){e.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)return response;throw Error('Network response unavailable')}catch{return (await caches.open(CACHE)).match('./index.html')}})());return}
e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r)})())});
