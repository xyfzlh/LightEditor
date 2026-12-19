const name='lighteditor-diffusion-70';
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(!u.href.startsWith(self.registration.scope)||e.request.method!=='GET')return;
 const key=u.href.split('?')[0].replace(/index\.html$/,'');
 e.respondWith((async()=>{
 const c=await caches.open(name),old=await c.match(key);
 if(old&&key.endsWith('.bin'))return old;
 try{const r=await fetch(e.request);if(r.ok)await c.put(key,r.clone()).catch(()=>{});return r}catch(err){if(old)return old;throw err}
 })())
};
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./manifest.webmanifest'])));

self.addEventListener('activate',e=>e.waitUntil(caches.delete('lighteditor-mobile-1')));
