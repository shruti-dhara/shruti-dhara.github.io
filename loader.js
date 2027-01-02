function P(n){var r='rigveda/',y='yajurveda/',t=y+'taittiriya/',m={rdc:r+'other',pr:r+'pratishakhya',ab:r+'brahmana',aa:r+'aranyaka',sb:r+'bhashya',up:r+'bhashya',svj:'samaveda/samhita',kvj:y+'shukla/kanva',mdj:y+'shukla/madhyandina',avj:'atharvaveda/shaunaka',ppj:'atharvaveda/paippalada',umz:'upanishad',tt_br:t+'brahmana',tt_ar:t+'aranyaka'},d=m[n];
if(!d){if(/^data\d*$/.test(n))d=r+'samhita';else if(/^rv\d+$/.test(n))d=r+'pada';else if(/^kr\d*$/.test(n))d=r+'krama';else if(/^say\d*$/.test(n))d=r+'bhashya';else if(/^tt_sam\d*$/.test(n))d=t+'samhita';else if(/^tt_pada\d*$/.test(n))d=t+'pada';else if(/^tt_krama\d*$/.test(n))d=t+'krama';else if(/^(tt_|ttz)/.test(n))d=t+'other';else return 'd-'+n+'.js'}
return 'data/'+d+'/d-'+n+'.js'}
(function(){var box=document.getElementById('ld'),state=0,pick=-1;
var all=function(){return [].slice.call(document.querySelectorAll('#out *'))};
var G={rv:'pr',sv:'svj',ky:'pr',sy:'pr',av:'pr',up:'up'};
var T={3:'data rdc',4:'data rdc',10:'data rdc',5:'data rdc',6:'ab',8:'aa',11:'pr',9:'ab sb',7:'up',12:'data rdc ab up aa sb pr',21:'avj',22:'kvj',23:'mdj',24:'ppj'};
function lack(t){return (T[t]||'').split(' ').filter(function(i){return i&&have.indexOf(i)<0})}
var ORDER=['rv','sv','ky','sy','av','up'],ALL='data rdc ab up aa sb kr pr say svj avj kvj mdj ppj umz ttz'.split(' ');
var want=sessionStorage.getItem('veda'),have=[],key=null,full=true,cur='rv';sessionStorage.removeItem('veda');var saved=null;if(want&&want.charAt(0)==='{'){saved=JSON.parse(want);want=saved.v}
window.need=function(i){var el=document.getElementById(i);if(el)return Promise.resolve(el);
box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';
return new Promise(function(ok,no){var s=document.createElement('script');s.src=P(i);
s.onload=function(){box.hidden=true;have.push(i);ok(document.getElementById(i))};
s.onerror=function(){box.hidden=true;s.remove();no(new Error('load failed'))};document.body.appendChild(s)})};
var TK=['sam','pada','krama','br','kath','ar','ek','suk'],ttKey=null,fullNeed=window.need;
function get(n){return fetch(P('tt_'+n)).then(function(r){if(!r.ok)throw 0;return r.json()})}
var KS=['sam','pada','krama'];
function part(k){return KS.indexOf(k)<0?get(k):get(k+'0').catch(function(){return get(k)})}
function empty(c){var D=typeof TTD!=='undefined'&&TTD&&TTD[c],o={};if(D&&D.l)D.l.forEach(function(l,i){if(!l.length)o[parseInt(D.t[i])]=1});return Object.keys(o).map(function(k){return [c,k]})}
function emptyAll(){return KS.reduce(function(r,c){return r.concat(empty(c))},[])}
function kandas(ks,then){box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';
Promise.all(ks.map(function(x){return get(x[0]+x[1])})).then(function(v){v.forEach(function(p,n){p.forEach(function(x){TTD[ks[n][0]].l[x[0]]=x[1]})});box.hidden=true;then()}).catch(function(){box.textContent='Could not load the texts. Check your connection and reload.'})}
function hook(){var show=showTt,find=ttSearch;
showTt=function(c,i){var a=arguments,D=KS.indexOf(c)>=0&&TTD&&TTD[c];if(D&&D.l){var j=D.l[i]?i:0;if(!D.l[j].length){kandas([[c,parseInt(D.t[j])]],function(){show.apply(null,a)});return}}return show.apply(this,a)};
ttSearch=function(){var ks=KS.indexOf(ttCat)>=0?empty(ttCat):[];if(ks.length){kandas(ks,find);return}return find.apply(this,arguments)}}
window.need=function(i){var k=ttKey;if(i!=='ttz'||!k||document.getElementById(i))return fullNeed(i);
return part(k).then(function(v){var o={};TK.forEach(function(x){o[x]={}});o[k]=v;
return new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()}).then(function(b){var u=new Uint8Array(b),s='';for(var j=0;j<u.length;j+=32768)s+=String.fromCharCode.apply(null,u.subarray(j,j+32768));return {textContent:btoa(s)}}).catch(function(){return fullNeed(i)})};
function taitt(ev){var t=ev.target.closest('[data-t]'),n=t?t.dataset.t-30:-1,keys=[];
if(n>=0&&n<8){ttKey=TK[n];keys=[ttKey]}
else if(ev.target.closest('.gsopen,#gs,#gsall,#vvb')){ttKey=null;keys=TK}
else{var g=ev.target.closest('#tg');if(g){var x=g.textContent;keys=x.indexOf('क्रम')>=0?['krama']:x.indexOf('पद')>=0?['pada']:x.indexOf('संहिता')>=0?['sam']:[]}}
if(typeof TTD==='undefined'||!TTD)return;
var miss=keys.filter(function(k){return TTD[k]&&!Object.keys(TTD[k]).length}),ks=keys===TK?emptyAll():[];if(!miss.length&&!ks.length)return;
ev.preventDefault();ev.stopImmediatePropagation();var el=ev.target;box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';
Promise.all(miss.map(part)).then(function(v){miss.forEach(function(k,j){TTD[k]=v[j]});var more=keys===TK?emptyAll():[];if(more.length){kandas(more,function(){el.click()});return}box.hidden=true;el.click()}).catch(function(){box.textContent='Could not load the texts. Check your connection and reload.'})}
document.addEventListener('click',taitt,true);
function fill(to,from){if(to.length===5&&typeof to[3]==='string'){to[3]=from[3];to[4]=from[4]}else to.forEach(function(x,i){if(Array.isArray(x))fill(x,from[i])})}
var lazy=false,AD={},waiting=null;
function rest(then){if(full){if(then)then();return}if(waiting){if(then)waiting.push(then);return}waiting=then?[then]:[];if(then){box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…'}
var s=document.createElement('script');s.src=P('data');
s.onload=function(){var e=document.querySelectorAll('[id="data"]');fill(A,JSON.parse(e[e.length-1].textContent));full=true;box.hidden=true;var w=waiting;waiting=null;w.forEach(function(f){f()})};
s.onerror=function(){s.remove();var w=waiting;waiting=null;setTimeout(function(){rest();w.forEach(function(f){rest(f)})},5000)};document.body.appendChild(s)}
function J(n){return fetch(P(n)).then(function(r){if(!r.ok)throw 0;return r.json()})}
function copy(m){var e=typeof MAN!=='undefined'&&MAN&&MAN[m[0]+'.'+m[1]+'.'+m[2]];if(e){e[0]=m[3];e[1]=m[4]}}
function ens(l){return Promise.all(l.map(function(i){if(AD[i])return 0;return J('rv'+(i+1)).then(function(v){var n=0;A[i][2].forEach(function(vg){vg.forEach(function(m){m[3]=v[n][0];m[4]=v[n][1];copy(m);n++})});AD[i]=1})}))}
var sayPart=false,KD={},SD={},SA=null;
function adsOf(m,s){if(!SA){SA={};A.forEach(function(x,i){x[2].forEach(function(vg){vg.forEach(function(t){var k=t[0]+'.'+t[1],l=SA[k]||(SA[k]=[]);if(l.indexOf(i)<0)l.push(i)})})})}return SA[m+'.'+s]||[0]}
function pack(o){return new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer().then(function(b){var u=new Uint8Array(b),s='';for(var j=0;j<u.length;j+=32768)s+=String.fromCharCode.apply(null,u.subarray(j,j+32768));return {textContent:btoa(s)}})}
var baseNeed=window.need;
window.need=function(i){if(i!=='say'||!lazy||full||document.getElementById(i))return baseNeed(i);return J('say0').then(function(o){sayPart=true;return pack(o)}).catch(function(){return baseNeed(i)})};
function whole(then){rest(function(){A.forEach(function(x){x[2].forEach(function(vg){vg.forEach(copy)})});if(KD.on){KRD=null;KRIDX=null;KD={}}if(!sayPart){then();return}box.hidden=false;
baseNeed('say').then(function(el){var u=Uint8Array.from(atob(el.textContent),function(c){return c.charCodeAt(0)});return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).json()}).then(function(o){Object.keys(o).forEach(function(m){SAY[m]=o[m]});sayPart=false;box.hidden=true;then()})})}
function wait(p,then){box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';p.then(function(){box.hidden=true;then()},function(){whole(then)})}
function hookRv(){var sh=show,ss=showSay;
show=function(i){var a=arguments,x=this,ten=(0,eval)('T')===10;if(!A[i]||full||(AD[i]&&(!ten||KD[i]||(KRD&&!KD.on))))return sh.apply(x,a);
var p=[ens([+i])];if(ten&&(!KRD||KD.on))p.push(J('kr'+(+i+1)).then(function(v){var o=0;for(var k=0;k<i;k++)o+=A[k][2].length;KRD=KRD||[];v.forEach(function(t,n){KRD[o+n]=t});KD[i]=KD.on=1}));
wait(Promise.all(p),function(){sh.apply(x,a)})};
showSay=function(i){var a=arguments,p=SL[i];if(!p||full)return ss.apply(this,a);var ads=adsOf(p[0],p[1]),f=ads[0];
if((!sayPart||SD[f])&&ads.every(function(k){return AD[k]}))return ss.apply(this,a);
wait(Promise.all([ens(ads),!sayPart||SD[f]?0:J('say'+(f+1)).then(function(v){v.forEach(function(t){SAY[t[0]][t[1]]=t[2]});SD[f]=1})]),function(){ss.apply(null,a)})};
['showMv','search','krSearch','saySearch'].forEach(function(n){var f=window[n];if(typeof f==='function')window[n]=function(){var a=arguments;if(full&&!sayPart&&!KD.on)return f.apply(this,a);whole(function(){f.apply(null,a)})}})}
document.addEventListener('click',function(ev){if(!lazy||state!==2||(full&&!sayPart&&!KD.on))return;var t=ev.target.closest('[data-t]');
if((t&&[3,4,5,10].indexOf(+t.dataset.t)<0&&t.dataset.t<20)||ev.target.closest('.gsopen,#gs,#gsall,#vvb,a[href^="#"]')){ev.preventDefault();ev.stopImmediatePropagation();var el=ev.target;whole(function(){el.click()})}},true);
['click','change','keydown'].forEach(function(t){document.addEventListener(t,function(ev){if(ev.isTrusted&&state===2&&!full&&!lazy){ev.preventDefault();ev.stopPropagation();box.hidden=false;box.textContent='शेषमण्डलानि आनीयन्ते…'}},true)});
function group(t){var c=t.closest&&t.closest('.vcard');return c?ORDER[[].indexOf.call(document.querySelectorAll('#out .vcard'),c)]:null}
function load(g){if(state)return;cur=g||cur;if(g&&G[g])key=['vcard',ORDER.indexOf(g)];if(state)return;state=1;box.hidden=false;have=saved?saved.have:g&&G[g]?G[g].split(' '):ALL.slice();var d=have.indexOf('data');if(saved&&d>=0){full=false;lazy=true;have[d]='data0'}var n=0,bad=false;
var msg=function(){box.textContent='ग्रन्थाः आनीयन्ते… '+n+'/'+have.length};msg();
have.forEach(function(i){var s=document.createElement('script');s.src=P(i);s.async=false;
s.onload=function(){n++;msg();if(n===have.length&&!bad)run()};
s.onerror=function(){if(i==='data0'){lazy=false;have[d]='data1';s.src=P('data1');var t=document.createElement('script');t.src=s.src;t.async=false;t.onload=s.onload;document.body.appendChild(t);return}bad=true;box.textContent='Could not load the texts. Check your connection and reload.'};
document.body.appendChild(s)})}
function run(){if(!full)have.push('data');Object.keys(window.STUBS).forEach(function(i){if(have.indexOf(i)<0){var s=document.createElement('script');s.type='application/json';s.id=i;s.textContent=window.STUBS[i];document.body.appendChild(s)}});
document.querySelectorAll('script[data-app]').forEach(function(o){var s=document.createElement('script');s.textContent=o.textContent;document.body.appendChild(s)});
hook();state=2;box.hidden=true;if(lazy)hookRv();else if(!full)rest();setTimeout(function(){var e=key&&document.querySelectorAll('#out .'+key[0])[key[1]];if(e){e.click();if(saved)setTimeout(function(){var c=document.querySelector('#out .card[data-t="'+saved.t+'"]');if(c)c.click()},300)}},100)}
function hit(ev){var g=group(ev.target);
if(state===2){var tile=ev.target.closest('[data-t]'),miss=tile?lack(tile.dataset.t):[];
if(miss.length){ev.preventDefault();ev.stopPropagation();sessionStorage.setItem('veda',JSON.stringify({v:document.body.dataset.cur||cur,t:tile.dataset.t,have:have.filter(function(i){return i!=='data1'&&ALL.indexOf(i)>=0}).concat(miss)}));location.hash='';location.reload();return}var need=g?G[g].split(' '):ev.target.closest('.gsopen,#vvb')?ALL:null;
if(need&&need.some(function(i){return have.indexOf(i)<0})){ev.preventDefault();ev.stopPropagation();sessionStorage.setItem('veda',g||'all');location.hash='';location.reload()}return}
var t=ev.target.closest('#out button,#out a,header button,header select,header h1');if(!t)return;
ev.preventDefault();ev.stopPropagation();var c=t.classList[0];
if(c&&t.closest('#out'))key=[c,[].indexOf.call(document.querySelectorAll('#out .'+c),t)];
load(g)}
document.addEventListener('click',hit,true);
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' ')hit(ev)},true);
if(want==='all')key=['gsopen',0];if(want)load(want);else if(location.hash.length>1)load()})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
