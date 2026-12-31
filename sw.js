var V='sd-2';
var LIST=['./','index.html','theme.css','loader.js','stubs.js','logo.svg','font1.woff','manifest.json'];
'aa ab avj data data0 kr kvj mdj ppj pr rdc say say0 sb svj ttz umz up tt_ar tt_br tt_ek tt_kath tt_suk'.split(' ').forEach(function(n){LIST.push('d-'+n+'.js')});
for(var i=1;i<=64;i++)['rv','kr','say'].forEach(function(p){LIST.push('d-'+p+i+'.js')});
for(var k=0;k<8;k++)['sam','pada','krama'].forEach(function(p){LIST.push('d-tt_'+p+k+'.js')});
function saveAll(){return caches.open(V).then(function(c){return LIST.reduce(function(q,u){return q.then(function(){return c.match(u).then(function(h){return h||c.add(u)}).catch(function(){})})},Promise.resolve())})}
function page(r){if(!r||(r.headers.get('content-type')||'').indexOf('html')<0)return r;return r.text().then(function(t){return new Response(t.replace('</head>','<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#14606e"></head>'),{headers:{'content-type':'text/html; charset=utf-8'}})})}
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
var nav=q.mode==='navigate',key=nav?u.origin+u.pathname:q;
var net=caches.open(V).then(function(c){return fetch(q.url,{cache:'no-cache'}).then(function(r){if(r.ok)c.put(key,r.clone()).catch(function(){});return r})});
var res=net.catch(function(){return caches.match(key,{ignoreSearch:true}).then(function(h){return h||Response.error()})});
e.respondWith(nav?res.then(page):res);
if(nav&&u.search==='?app=1')e.waitUntil(res.then(saveAll))});
