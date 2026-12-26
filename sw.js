// Zuerst das Netz, ohne Netz oder bei einem Fehler der Adresse (etwa nach einem Umzug) die letzte gespeicherte Fassung. So bleibt nie eine alte Version hängen.
const C='angekommen-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('angekommen-')&&k!==C)await caches.delete(k);await self.clients.claim();
 const c=await caches.open(C);await Promise.all(['./','manifest.webmanifest','brezi-192.png'].map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{})))})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),S=self.registration.scope;
 if(r.method!=='GET'||!r.url.startsWith(S)||u.pathname.endsWith('version.json'))return;const key=r.mode==='navigate'?S:u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),netz=fetch(r).then(async x=>{if(x.ok)await c.put(key,x.clone()).catch(()=>{});return x});
  const alt=await c.match(key);if(!alt)return netz;netz.catch(()=>{});
  return Promise.race([netz.then(x=>x.ok?x:alt,()=>alt),new Promise(f=>setTimeout(()=>f(alt),6000))])})())});
