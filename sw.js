self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method==='GET'&&(r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname))){
    e.respondWith(fetch(r,{cache:'no-store'}));
  }
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c)return c.focus()}
    if(self.clients.openWindow)return self.clients.openWindow('./');
  }));
});
