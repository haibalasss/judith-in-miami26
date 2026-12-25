const C='bw3d-10',F=['./','manifest.json','icon.png'];
const get=u=>fetch(new Request(u,{cache:'no-cache'}));
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bw3d-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// with internet: always the newest game. No internet, or a slow one: the saved copy, and the new one is kept for next time
async function page(e){const old=await caches.match('./'),net=get('./').then(async r=>{if(!r.ok||r.redirected&&!r.url.includes('/block-world'))throw 0;const t=await r.clone().text();if(!t.includes('Block World')||!t.includes('</html>'))throw 0;const c=await caches.open(C);await c.put('./',r.clone());return r});e.waitUntil(net.catch(()=>{}));
 if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])}
addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||u.includes('?u='))return;if(e.request.mode=='navigate')e.respondWith(page(e));else if(u.startsWith(registration.scope))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
