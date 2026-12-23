// Con internet usa siempre lo último; sin internet, lo que se guardó con el botón «Guardar para usar sin internet».
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const k=u.origin+u.pathname.replace(/\/$/,'/index.html');
 e.respondWith(fetch(e.request).then(async r=>{if(r.status===200){const c=await caches.open('bio');if(await c.match(k))e.waitUntil(c.put(k,r.clone()).catch(()=>{}))}return r}).catch(async x=>{const c=await caches.open('bio'),g=await c.match(k);if(g)return g;throw x}))});
