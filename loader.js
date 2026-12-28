(function(){var box=document.getElementById('ld'),state=0,pick=-1;
var all=function(){return [].slice.call(document.querySelectorAll('#out *'))};
var G={rv:'data rdc ab up aa sb pr',sv:'svj',ky:'ttz umz',sy:'kvj mdj umz ttz',av:'avj ppj umz',up:'umz up ttz'};
var ORDER=['rv','sv','ky','sy','av','up'],ALL='data rdc ab up aa sb kr pr say svj avj kvj mdj ppj umz ttz'.split(' ');
var want=sessionStorage.getItem('veda'),have=[];sessionStorage.removeItem('veda');
window.need=function(i){var el=document.getElementById(i);if(el)return Promise.resolve(el);
box.hidden=false;box.textContent='ग्रन्थाः आनीयन्ते…';
return new Promise(function(ok,no){var s=document.createElement('script');s.src='d-'+i+'.js';
s.onload=function(){box.hidden=true;have.push(i);ok(document.getElementById(i))};
s.onerror=function(){box.hidden=true;s.remove();no(new Error('load failed'))};document.body.appendChild(s)})};
function group(t){var c=t.closest&&t.closest('.vcard');return c?ORDER[[].indexOf.call(document.querySelectorAll('#out .vcard'),c)]:null}
function load(g){if(state)return;state=1;box.hidden=false;have=g&&G[g]?G[g].split(' '):ALL;var n=0,bad=false;
var msg=function(){box.textContent='ग्रन्थाः आनीयन्ते… '+n+'/'+have.length};msg();
have.forEach(function(i){var s=document.createElement('script');s.src='d-'+i+'.js';s.async=false;
s.onload=function(){n++;msg();if(n===have.length&&!bad)run()};
s.onerror=function(){bad=true;box.textContent='Could not load the texts. Check your connection and reload.'};
document.body.appendChild(s)})}
function run(){Object.keys(window.STUBS).forEach(function(i){if(have.indexOf(i)<0){var s=document.createElement('script');s.type='application/json';s.id=i;s.textContent=window.STUBS[i];document.body.appendChild(s)}});
document.querySelectorAll('script[data-app]').forEach(function(o){var s=document.createElement('script');s.textContent=o.textContent;document.body.appendChild(s)});
state=2;box.hidden=true;setTimeout(function(){var e=want?document.querySelectorAll('#out .vcard')[ORDER.indexOf(want)]:all()[pick];if(e){if(/INPUT|SELECT/.test(e.tagName))e.focus();else e.click()}},100)}
function hit(ev){var g=group(ev.target);
if(state===2){var need=g?G[g].split(' '):ev.target.closest('.gsopen,#vvb')?ALL:null;
if(need&&need.some(function(i){return have.indexOf(i)<0})){ev.preventDefault();ev.stopPropagation();sessionStorage.setItem('veda',g||'all');location.hash='';location.reload()}return}
ev.preventDefault();ev.stopPropagation();pick=all().indexOf(ev.target);load(g)}
document.addEventListener('click',hit,true);
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' ')hit(ev)},true);
if(want)load(want);else if(location.hash.length>1)load()})();
