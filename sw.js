const CACHE="romano-pwa-20261214-mobile-v1";
const CORE=["/","/index.html","/manifest.json","/icon.svg","/apple-touch-icon.png","/version.json"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("romano-pwa-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 const navigation=req.mode==="navigate"||req.destination==="document";
 const staticAsset=/\.(?:css|js|mjs|png|jpe?g|webp|svg|ico|woff2?|ttf|otf)$/i.test(url.pathname);
 if(url.pathname==="/version.json")return;
 if(navigation){
  event.respondWith(fetch(req,{cache:"no-store"}).then(async response=>{
   if(response.ok){const cache=await caches.open(CACHE);await cache.put("/index.html",response.clone());}
   return response;
  }).catch(async()=>await caches.match(req)||await caches.match("/index.html")));
  return;
 }
 if(staticAsset&&!url.search){
  event.respondWith((async()=>{
   try{
    const response=await fetch(req,{cache:"no-store"});
    if(response.ok){const cache=await caches.open(CACHE);await cache.put(req,response.clone());}
    return response;
   }catch(_){
    const cached=await caches.match(req);
    if(cached)return cached;
    throw new Error("Recurso indisponível sem ligação à internet.");
   }
  })());
 }
});
self.addEventListener("push",event=>{
 let data={};
 try{data=event.data?.json()||{}}catch(e){data={body:event.data?.text()||"Nueva alerta"}}
 const n=data.notification||data;
 const title=n.title||data.title||"ROMANO PROPERTY CARE";
 const options={body:n.body||data.body||"Nueva alerta",icon:n.icon||data.icon||"/icon.svg",badge:n.badge||data.badge||"/icon.svg",tag:n.tag||data.tag||"romano-alert",renotify:true,requireInteraction:true,data:{url:n.navigate||data.url||"/"},silent:n.silent===true,vibrate:[200,100,200]};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const base=new URL(event.notification.data?.url||"/",self.location.origin);
 const serviceId=event.notification.data?.service_id||null;
 if(event.action==="accept_service"&&serviceId)base.searchParams.set("acceptService",serviceId);
 const target=base.href;
 event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
  const existing=list.find(client=>client.url.startsWith(self.location.origin));
  if(existing){existing.focus();existing.navigate(target);return;}
  return clients.openWindow(target);
 }));
});
self.addEventListener("notificationclose",()=>{});
self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")self.skipWaiting()});