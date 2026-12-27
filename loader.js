(function(){var box=document.getElementById('ld'),state=0,pick=-1;
var all=function(){return [].slice.call(document.querySelectorAll('#out *'))};
function load(){if(state)return;state=1;box.hidden=false;var n=0,bad=false;box.textContent='ग्रन्थाः आनीयन्ते… 0/4';
[1,2,3,4].forEach(function(i){var s=document.createElement('script');s.src='data'+i+'.js';s.async=false;
s.onload=function(){box.textContent='ग्रन्थाः आनीयन्ते… '+(++n)+'/4';if(n===4&&!bad)run()};
s.onerror=function(){bad=true;box.textContent='Could not load the texts. Check your connection and reload.'};
document.body.appendChild(s)})}
function run(){document.querySelectorAll('script[data-app]').forEach(function(o){var s=document.createElement('script');s.textContent=o.textContent;document.body.appendChild(s)});
state=2;box.remove();setTimeout(function(){var e=all()[pick];if(e){if(/INPUT|SELECT/.test(e.tagName))e.focus();else e.click()}},100)}
function hit(ev){if(state===2)return;ev.preventDefault();ev.stopPropagation();pick=all().indexOf(ev.target);load()}
document.addEventListener('click',hit,true);
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' ')hit(ev)},true);
if(location.hash.length>1)load()})();
