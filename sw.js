self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Vuelta al deporte',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Vuelta al deporte',{body:d.body||'',tag:d.tag||undefined,icon:'icon-180.png',badge:'icon-180.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
