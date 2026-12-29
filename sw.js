var V='sd-data-1';
var SHELL='sd-shell-1';
var BASE=new URL(self.registration.scope);
var SHELL_URLS=new Set([
  BASE.href,
  new URL('index.html',BASE).href,
  new URL('loader.js',BASE).href,
  new URL('stubs.js',BASE).href,
  new URL('theme.css',BASE).href,
  new URL('logo.svg',BASE).href
]);
self.addEventListener('fetch',function(ev){
  if(ev.request.method!=='GET')return;
  var url=new URL(ev.request.url);
  if(url.origin!==BASE.origin||url.search)return;
  var name=url.pathname.split('/').pop();
  if(name.indexOf('d-')===0&&name.slice(-3)==='.js'){
    ev.respondWith(caches.open(V).then(function(c){
      return c.match(ev.request).then(function(hit){
        return hit||fetch(ev.request).then(function(r){
          if(r.ok)c.put(ev.request,r.clone()).catch(function(){});
          return r;
        });
      });
    }));
    return;
  }
  if(!SHELL_URLS.has(url.href))return;
  var update=fetch(ev.request).then(function(r){
    if(r.ok)return caches.open(SHELL).then(function(c){return c.put(ev.request,r.clone())}).then(function(){return r});
    return r;
  });
  ev.waitUntil(update.catch(function(){}));
  ev.respondWith(caches.open(SHELL).then(function(c){
    return c.match(ev.request).then(function(hit){return hit||update});
  }).catch(function(){return update}));
});
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(ev){ev.waitUntil(self.clients.claim())});
