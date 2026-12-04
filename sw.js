const CACHE="romano-pwa-romano-20261204-service-detail-performance-01";
const CORE=["/","/index.html","/manifest.json","/icon.svg","/apple-touch-icon.png","/version.json"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("romano-pwa-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 if(new URL(req.url).origin!==self.location.origin)return;
 const isNavigation=req.mode==="navigate"||req.destination==="document";
 event.respondWith(
   fetch(req,{cache:"no-store"}).then(async res=>{
     const copy=res.clone();
     await caches.open(CACHE).then(c=>c.put(req,copy));
     return res;
   }).catch(()=>caches.match(req).then(x=>x||caches.match("/index.html")))
 );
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
 if(event.action==="accept_service"&&serviceId){
   base.searchParams.set("acceptService",serviceId);
 }
 const target=base.href;
 event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
   const existing=list.find(c=>c.url.startsWith(self.location.origin));
   if(existing){existing.focus();existing.navigate(target);return}
   return clients.openWindow(target);
 }));
});
self.addEventListener("notificationclose",()=>{});
self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")self.skipWaiting()});
