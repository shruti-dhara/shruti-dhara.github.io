(function(){
var U='https://claude.ai/artifact/Xzi4pTDJMtJJLt1cFAeoFM',o=document.getElementById('out'),p=document.getElementById('vvp'),tm;
function el(t,x,f){var e=document.createElement(t);e.textContent=x;if(f){e.type='button';e.onclick=function(v){v.stopPropagation();f()}}return e}
function say(t){var m=document.getElementById('vvm');m.textContent=t;m.hidden=false;clearTimeout(tm);tm=setTimeout(function(){m.hidden=true},1800)}
function load(){try{return JSON.parse(localStorage.getItem('rv-marks'))||[]}catch(e){return[]}}
function save(l){try{localStorage.setItem('rv-marks',JSON.stringify(l));return true}catch(e){return false}}
function all(){return[].slice.call(o.querySelectorAll('.mantra'))}
function info(m){var i=all().indexOf(m),h=o.querySelector('.hd h2'),v=m.closest('.varga'),r=v&&v.querySelector('.ref b'),t='';
if(h)t=[].map.call(h.childNodes,function(n){return n.textContent}).join(' · ');if(r)t+=' · '+r.textContent;
var c=m.cloneNode(true),b=c.querySelector('.vvt');if(b)b.remove();c.querySelectorAll('br').forEach(function(x){x.replaceWith('\n')});
var H=/^#[\w-]+$/.test(location.hash)&&location.hash!=='#search'&&h?location.hash+'--'+i:'';return{h:H,t:t,x:c.textContent.trim()}}
function copy(t){function old(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();var k=false;try{k=document.execCommand('copy')}catch(e){}a.remove();say(k?'Copied':'Could not copy')}
try{navigator.clipboard.writeText(t).then(function(){say('Copied')},old)}catch(e){old()}}
function text(d){return d.x+(d.t?'\n— '+d.t:'')+(d.h?'\n'+U+d.h:'')}
function deco(){hit()}
var want=null;
function hit(){var n=window.vvGo;if(n!=null){want={n:n};window.vvGo=null}if(!want)return;var m;
if(want.n!=null)m=all()[want.n];else if(want.v){var v=o.querySelectorAll('.varga')[want.r-1];m=v&&v.querySelector('.mantra')}else m=o.querySelectorAll('.mantra:not(.pd):not(.kr)')[want.r-1];
if(!m)return;want=null;setTimeout(function(){m.scrollIntoView({block:'center'});m.classList.add('vvhit');setTimeout(function(){m.classList.remove('vvhit')},3000)},300)}
function open(h){p.hidden=true;if(location.hash===h.split('--')[0])history.replaceState(null,'','#home');location.hash=h}
var TS=[8,6,5,7,7,6,5];
var K=[['ऋग्वेद (मण्डल.सूक्त.मन्त्र) 1.164.46',3,function(a){return'#mv-m'+a[0]+'-s'+a[1]}],
['तैत्तिरीयसंहिता (काण्ड.प्रपाठक.अनुवाक) 1.8.6',3,function(a){if(!(a[1]<=TS[a[0]-1]))return;return'#tt-sam-'+(TS.slice(0,a[0]-1).reduce(function(x,y){return x+y},0)+a[1])},1],
['शौनक अथर्व (काण्ड.सूक्त.मन्त्र) 3.30.1',3,function(a){return'#av-'+a[0]+'-'+a[1]},1],
['पैप्पलाद (काण्ड.सूक्त.मन्त्र) 1.1.1',3,function(a){return'#pp-'+a[0]+'-'+a[1]},0],
['काण्व (अध्याय.मन्त्र) 40.1',2,function(a){return'#sy-'+a[0]},1],
['माध्यन्दिन (अध्याय.मन्त्र) 36.3',2,function(a){return'#md-'+a[0]},1]];
function panel(){p.textContent='';var sel=document.createElement('select');sel.style.maxWidth='100%';K.forEach(function(k,i){var c=el('option',k[0]);c.value=i;sel.appendChild(c)});
var q=document.createElement('input');q.placeholder='1.164.46';q.inputMode='decimal';q.setAttribute('aria-label','Reference');
function go(){var k=K[sel.value],a=(q.value.match(/[0-9०-९]+/g)||[]).map(function(n){return+n.replace(/[०-९]/g,function(d){return d.charCodeAt(0)-2406})});
var h=a.length===k[1]&&a.every(function(n){return n>0})&&k[2](a);if(!h)return say('Check the numbers');want={r:a[a.length-1],v:k[3]};open(h);var w=want;
setTimeout(function(){if(want===w&&w){want=null;say('Reference not found')}},5000)}
q.onkeydown=function(e){if(e.key==='Enter')go()};var ul=document.createElement('ul');
load().forEach(function(b){var li=document.createElement('li'),a=el('a',b.x?b.t+' — '+b.x:b.t);a.href=b.h;a.onclick=function(e){e.preventDefault();open(b.h)};
li.append(a,el('button','✕',function(){save(load().filter(function(c){return c.h!==b.h}));panel()}));ul.appendChild(li)});
var sv=el('button','☆ Save this page',function(){var h=o.querySelector('.hd h2');if(!h||!/^#[\w-]+$/.test(location.hash))return say('Open a text first');
var t=[].map.call(h.childNodes,function(n){return n.textContent}).join(' · '),l=load().filter(function(c){return c.h!==location.hash});l.unshift({h:location.hash,t:t,x:''});if(save(l))panel();else say('Could not save here')});
p.append(sv,document.createElement('br'),el('b','Jump to a reference'),document.createElement('br'),sel,q,el('button','Go',go),document.createElement('br'),el('b','Bookmarks'),ul.children.length?ul:el('div','None yet. Tap ☆ Save this page.'))}
document.getElementById('vvb').onclick=function(){p.hidden=!p.hidden;if(!p.hidden)panel()};
new MutationObserver(deco).observe(o,{childList:true,subtree:true});deco()})()