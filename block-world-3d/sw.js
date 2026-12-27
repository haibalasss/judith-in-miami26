const C='bw3d-r17',F=['./','manifest.json','icon.png'];
const get=u=>fetch(new Request(u,{cache:'no-cache'}));
// phones that already have a new enough game are never refreshed from here: they take the new one the next time they open it
let first=true;const old=async()=>{const k=(await caches.keys()).filter(x=>x.startsWith(C.split('-')[0]+'-')&&x!=C);const n=k.map(x=>+(x.match(/-r?(\d+)/)||[])[1]||0);first=!n.length||Math.min(...n)<8;return first};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(old).then(o=>o?skipWaiting():0)));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bw3d-')&&x!=C).map(x=>caches.delete(x)))).then(()=>first?clients.claim():0)));
// with internet: always the newest game. No internet, or a slow one: the saved copy, and the new one is kept for next time
async function page(e){const old=await caches.match('./'),net=get('./').then(async r=>{if(!r.ok||r.redirected&&!r.url.includes('/block-world'))throw 0;const t=await r.clone().text();if(!t.includes('Block World')||!t.includes('</html>'))throw 0;const c=await caches.open(C);await c.put('./',r.clone());return r});e.waitUntil(net.catch(()=>{}));
 if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])}
addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||u.includes('?u='))return;if(e.request.mode=='navigate')e.respondWith(page(e));else if(u.startsWith(registration.scope))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
