function P(n){var r='rigveda/',y='yajurveda/',t=y+'taittiriya/',m={rdc:r+'other',pr:r+'pratishakhya',ab:r+'brahmana',aa:r+'aranyaka',sb:r+'bhashya',up:r+'bhashya',svj:'samaveda/samhita',kvj:y+'shukla/kanva',mdj:y+'shukla/madhyandina',avj:'atharvaveda/shaunaka',ppj:'atharvaveda/paippalada',umz:'upanishad',tt_br:t+'brahmana',tt_ar:t+'aranyaka'},d=m[n];
if(!d){if(/^data\d*$/.test(n))d=r+'samhita';else if(/^rv\d+$/.test(n))d=r+'pada';else if(/^kr\d*$/.test(n))d=r+'krama';else if(/^say\d*$/.test(n))d=r+'bhashya';else if(/^tt_sam\d*$/.test(n))d=t+'samhita';else if(/^tt_pada\d*$/.test(n))d=t+'pada';else if(/^tt_krama\d*$/.test(n))d=t+'krama';else if(/^(tt_|ttz)/.test(n))d=t+'other';else return 'd-'+n+'.js'}
return 'data/'+d+'/d-'+n+'.js'}
var V='sd-3';
var LIST=['./','index.html','theme.css','loader.js','stubs.js','logo.svg','font1.woff','manifest.json','base.css','extra.css','app1.js','app2.js','app3.js','app4.js','suggestion.html'];
'aa ab avj data data0 kr kvj mdj ppj pr rdc say say0 sb svj ttz umz up tt_ar tt_br tt_ek tt_kath tt_suk'.split(' ').forEach(function(n){LIST.push(P(n))});
for(var i=1;i<=64;i++)['rv','kr','say'].forEach(function(p){LIST.push(P(p+i))});
for(var k=0;k<8;k++)['sam','pada','krama'].forEach(function(p){LIST.push(P('tt_'+p+k))});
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
