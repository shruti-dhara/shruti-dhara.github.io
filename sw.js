var V='sd-data-1';
self.addEventListener('fetch',function(ev){
if(ev.request.method!=='GET'||!/\/d-\w+\.js$/.test(new URL(ev.request.url).pathname))return;
ev.respondWith(caches.open(V).then(function(c){return c.match(ev.request).then(function(hit){
return hit||fetch(ev.request).then(function(r){if(r.ok)c.put(ev.request,r.clone()).catch(function(){});return r})})}))});
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(ev){ev.waitUntil(self.clients.claim())});
