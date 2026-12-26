var C='trainingslog-v1';
var CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
/* Netz zuerst, ohne Netz aus dem Speicher */
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok||r.type==='opaque'){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp);});}
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||Response.error();});}));
});
