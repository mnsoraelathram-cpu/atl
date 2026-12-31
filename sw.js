const C='atl14';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;const k=e.request.mode=='navigate'?'./':u.pathname;
e.respondWith(caches.open(C).then(async c=>{const old=await c.match(k),net=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(old&&k!='./'){e.waitUntil(net.catch(()=>{}));return old}return net.catch(()=>old||Response.error())}))});
