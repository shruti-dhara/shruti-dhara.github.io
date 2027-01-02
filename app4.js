(function(){
var o=document.getElementById('out'),lock=null,busy=false,t;
function wake(){if(busy||(lock&&!lock.released)||document.visibilityState!=='visible'||!navigator.wakeLock)return;busy=true;navigator.wakeLock.request('screen').then(function(l){lock=l;busy=false},function(){busy=false})}
document.addEventListener('visibilitychange',wake);document.addEventListener('click',wake);wake();
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function page(){var h=location.hash;return /^#[\w-]+$/.test(h)&&h!=='#search'&&h!=='#home'?h:''}
function keep(){var h=page(),m=o.querySelectorAll('.mantra');if(!h||scrollY<100)return;for(var i=0;i<m.length;i++)if(m[i].getBoundingClientRect().bottom>90){try{localStorage.setItem('rv-line',JSON.stringify({h:h,n:i}))}catch(e){}return}}
function back(h){var n;try{var l=JSON.parse(get('rv-line'));if(l&&l.h===h)n=l.n}catch(e){}if(n==null)return;var k=0,iv=setInterval(function(){var m=page()===h&&o.querySelectorAll('.mantra')[n];if(m){m.scrollIntoView({block:'start'});scrollBy(0,-80)}if(m||++k>30)clearInterval(iv)},200)}
addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(keep,300)},{passive:true});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.cont');if(a)back(a.getAttribute('href'))},true);
if(page()&&window.vvGo==null)back(page())})()