const version='le-shell-gpu-7-hardness-r7-web'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 await caches.delete('lighteditor-diffusion-70')
 await caches.delete('le-shell-14-web')
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.mode!=='navigate'||req.method!=='GET')return
 const path=new URL(req.url).pathname,base=new URL(self.registration.scope).pathname
 if(path!==base&&path!==base+'index.html')return
 e.respondWith((async()=>{
  const c=await caches.open(version).catch(()=>null)
  try{
   const r=await fetch(req)
   if(r.ok&&c)await c.put(self.registration.scope,r.clone()).catch(()=>{})
   return r
  }catch(err){
   const hit=await c?.match(self.registration.scope)
   if(hit)return hit
   throw err
  }
 })())
})
