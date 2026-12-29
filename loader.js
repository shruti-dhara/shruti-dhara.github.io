(function(){var box=document.getElementById('ld'),state=0,pick=-1;
var all=function(){return [].slice.call(document.querySelectorAll('#out *'))};
var G={rv:'data rdc ab up aa sb pr',sv:'svj',ky:'pr',sy:'kvj mdj',av:'avj ppj',up:'up'};
var ORDER=['rv','sv','ky','sy','av','up'],ALL='data rdc ab up aa sb kr pr say svj avj kvj mdj ppj umz ttz'.split(' ');
var want=sessionStorage.getItem('veda'),have=[],key=null,full=true;sessionStorage.removeItem('veda');
window.need=function(i){var el=document.getElementById(i);if(el)return Promise.resolve(el);
box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';
return new Promise(function(ok,no){var s=document.createElement('script');s.src='d-'+i+'.js';
s.onload=function(){box.hidden=true;have.push(i);ok(document.getElementById(i))};
s.onerror=function(){box.hidden=true;s.remove();no(new Error('load failed'))};document.body.appendChild(s)})};
function fill(to,from){if(to.length===5&&typeof to[3]==='string'){to[3]=from[3];to[4]=from[4]}else to.forEach(function(x,i){if(Array.isArray(x))fill(x,from[i])})}
function rest(){var s=document.createElement('script');s.src='d-data.js';
s.onload=function(){var e=document.querySelectorAll('[id="data"]');fill(A,JSON.parse(e[e.length-1].textContent));full=true;box.hidden=true};
s.onerror=function(){s.remove();setTimeout(rest,5000)};document.body.appendChild(s)}
['click','change','keydown'].forEach(function(t){document.addEventListener(t,function(ev){if(ev.isTrusted&&state===2&&!full){ev.preventDefault();ev.stopPropagation();box.hidden=false;box.textContent='शेषमण्डलानि आनीयन्ते…'}},true)});
function group(t){var c=t.closest&&t.closest('.vcard');return c?ORDER[[].indexOf.call(document.querySelectorAll('#out .vcard'),c)]:null}
function load(g){if(state)return;if(g&&G[g])key=['vcard',ORDER.indexOf(g)];if(state)return;state=1;box.hidden=false;have=g&&G[g]?G[g].split(' '):ALL.slice();if(g==='rv'){full=false;have[0]='data1'}var n=0,bad=false;
var msg=function(){box.textContent='ग्रन्थाः आनीयन्ते… '+n+'/'+have.length};msg();
have.forEach(function(i){var s=document.createElement('script');s.src='d-'+i+'.js';s.async=false;
s.onload=function(){n++;msg();if(n===have.length&&!bad)run()};
s.onerror=function(){bad=true;box.textContent='Could not load the texts. Check your connection and reload.'};
document.body.appendChild(s)})}
function run(){if(!full)have.push('data');Object.keys(window.STUBS).forEach(function(i){if(have.indexOf(i)<0){var s=document.createElement('script');s.type='application/json';s.id=i;s.textContent=window.STUBS[i];document.body.appendChild(s)}});
document.querySelectorAll('script[data-app]').forEach(function(o){var s=document.createElement('script');s.textContent=o.textContent;document.body.appendChild(s)});
state=2;box.hidden=true;if(!full)rest();setTimeout(function(){var e=key&&document.querySelectorAll('#out .'+key[0])[key[1]];if(e)e.click()},100)}
function hit(ev){var g=group(ev.target);
if(state===2){var need=g?G[g].split(' '):ev.target.closest('.gsopen,#vvb')?ALL:null;
if(need&&need.some(function(i){return have.indexOf(i)<0})){ev.preventDefault();ev.stopPropagation();sessionStorage.setItem('veda',g||'all');location.hash='';location.reload()}return}
var t=ev.target.closest('#out button,#out a,header button,header select,header h1');if(!t)return;
ev.preventDefault();ev.stopPropagation();var c=t.classList[0];
if(c&&t.closest('#out'))key=[c,[].indexOf.call(document.querySelectorAll('#out .'+c),t)];
load(g)}
document.addEventListener('click',hit,true);
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' ')hit(ev)},true);
if(want==='all')key=['gsopen',0];if(want)load(want);else if(location.hash.length>1)load()})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
(function(){var f=document.getElementById('ft');if(f)f.insertAdjacentHTML('afterbegin','<p><a href="parayana.html" style="display:inline-block;padding:10px 20px;border:1px solid #fff;border-radius:24px;color:#fff;text-decoration:none">ऋग्वेदपारायणम् · Rigveda Parayana</a></p>')})();
