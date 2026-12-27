// Funcionamiento sin cobertura. Al cambiar cualquier archivo, sube el número de versión.
const V='animalex-v1',IM='animalex-img';
const BASE=['./','index.html','app.js','datos.js','geo.js','mapa.js','fotos.js','manifest.webmanifest','img/carta-cm.webp','img/pergamino.webp','img/piel-n.webp','img/piel-r.webp','img/tapa.webp','img/mapa/s.webp','img/mapa/t.webp','img/icono-192.png',...['fell-sc','fell','fell-it','courier','courier-b','franklin','serif','serif-it'].map(f=>`fuentes/${f}.woff`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('animalex-')&&n!==V&&n!==IM).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const plazo=(p,ms)=>new Promise((ok,no)=>{const t=setTimeout(no,ms);p.then(r=>{clearTimeout(t);ok(r)},no)});
// Safari pide el vídeo por trozos: si está guardado, se le sirve el trozo que pide
async function trozo(r,rg){const b=await r.blob(),m=/bytes=(\d*)-(\d*)/.exec(rg);if(!m)return new Response(b,{headers:{'Content-Type':'video/mp4'}});let a=m[1]?+m[1]:b.size-+m[2],z=m[1]&&m[2]?+m[2]:b.size-1;z=Math.min(z,b.size-1);if(a>z)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${b.size}`}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':String(z-a+1)}})}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.endsWith('.mp4'))return e.respondWith((async()=>{const c=await caches.match(u.href,{cacheName:IM});return c?q.headers.get('range')?trozo(c,q.headers.get('range')):c:fetch(q)})());
 // Imágenes y letras: primero lo guardado. Página y código: primero la red, por si hay versión nueva
 if(/\.(webp|png|woff)$/.test(u.pathname))return e.respondWith((async()=>{const c=await caches.match(q);if(c)return c;const r=await fetch(q);if(r.status===200){const k=r.clone();e.waitUntil(caches.open(IM).then(c=>c.put(q,k)).catch(()=>0))}return r})());
 e.respondWith((async()=>{try{const r=await plazo(fetch(q),4000);if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(q,k)).catch(()=>0))}return r}catch{return await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'?await caches.match('./'):null)||fetch(q)}})())});
