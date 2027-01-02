
/* A=[[ashtaka,adhyaya,[varga:[[mandala,sukta,mantra,samhita,padapatha]...]...]]...]  */
const A=JSON.parse(document.getElementById('data').textContent);
const $=id=>document.getElementById(id),out=$('out');
const PREF={get:k=>{try{return localStorage.getItem('rv-'+k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem('rv-'+k,v)}catch(e){}}};
const nav=u=>{try{if(location.hash!==u)history.pushState(null,'',u)}catch(e){}};
const NAME={3:'संहिता',4:'पदपाठः',10:'क्रमपाठः'},KEY={3:'sam',4:'pada',10:'krama'},NEXT={3:4,4:10,10:3};
let T=null,cur=0,fs=parseFloat(PREF.get('fs2'))||(matchMedia('(max-width:640px)').matches?1.08:1.25),idx={};
const strip=t=>t.replace(/[\u0951-\u0954\u1CD0-\u1CFF\u200c\u200d]/g,'').replace(/ऽ/g,'').replace(/[॥।]/g,' ');
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fmt=m=>m[T]+'\u00a0॥\u00a0'+m[2]+'\u00a0॥';
const uniq=l=>[...new Set(l)];
const key=(a,d)=>A.findIndex(x=>x[0]==a&&x[1]==d);
$('a').innerHTML=uniq(A.map(x=>x[0])).map(a=>`<option value="${a}">अष्टक ${a}</option>`).join('');
const fillD=a=>{$('d').innerHTML=A.filter(x=>x[0]==a).map(x=>`<option value="${x[1]}">अध्याय ${x[1]}</option>`).join('')};
function lastCard(){try{const l=JSON.parse(PREF.get('last')||'null');if(l&&/^#[\w-]+$/.test(l.h)&&l.h!=='#home')return `<a class="cont" href="${l.h}"><small>पुनः पठ्यताम्</small>${esc(l.t)}</a>`}catch(e){}return ''}
function home(push){
  document.body.dataset.v='';T=null;document.body.classList.remove('pr','mv','gs','sb','say','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('home');$('q').value='';
  out.innerHTML=`<div class="homebox"><h2>श्रुतिधारा</h2><p class="lead">Choose a Veda to begin, or search every text at once.</p><button class="gsopen" data-gso="1">⌕ अन्वेषणम् · Search all</button>
  ${lastCard()}
  <div class="vcards"><button class="vcard" data-v="rv">ऋग्वेदः<small class="en">Rigveda</small><small>संहिता · पदपाठः · क्रमपाठः · ब्राह्मणम् · आरण्यकम् · भाष्यम्</small></button><button class="vcard" data-v="sv">सामवेदः<small class="en">Samaveda</small><small>कौथुमसंहिता · स्वराङ्कितम्</small></button><button class="vcard" data-v="yv">कृष्णयजुर्वेदः<small class="en">Krishna Yajurveda</small><small>तैत्तिरीयशाखा · संहिता · ब्राह्मणम् · आरण्यकम्</small></button><button class="vcard" data-v="sy">शुक्लयजुर्वेदः<small class="en">Shukla Yajurveda</small><small>काण्वसंहिता · माध्यन्दिनसंहिता</small></button><button class="vcard" data-v="av">अथर्ववेदः<small class="en">Atharvaveda</small><small>शौनकसंहिता · पैप्पलादसंहिता</small></button><button class="vcard" data-v="um">उपनिषदः<small class="en">Upanishads</small><small>१०८ उपनिषदः · मूलपाठः</small></button></div>
  <div class="vgrp" id="g-rv"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">ऋग्वेदः<small>Rigveda</small></h2>
  <section class="sec"><h3>मूलम्</h3><div class="cards">
  <button class="card" data-t="3">संहिता<small class="en">Mantra text</small></button>
  <button class="card" data-t="4">पदपाठः<small class="en">Word-by-word text</small></button>
  <button class="card" data-t="10">क्रमपाठः<small class="en">Krama recitation text</small></button></div></section>
  <section class="sec"><h3>ब्राह्मणम् · आरण्यकम्</h3><div class="cards">
  <button class="card" data-t="6">ऐतरेयब्राह्मणम्<small class="en">Aitareya Brahmana</small></button>
  <button class="card" data-t="8">ऐतरेयारण्यकम्<small class="en">Aitareya Aranyaka</small></button></div></section>
  <section class="sec"><h3>समन्वितदर्शनम्</h3><div class="cards">
  <button class="card" data-t="12">मन्त्रदर्शनम्<small>संहिता · पदपाठः · क्रमपाठः · भाष्यम् · ऋषिः · देवता · छन्दः</small><small class="en">All layers of a mantra together</small></button></div></section>
  <section class="sec"><h3>प्रातिशाख्यम्</h3><div class="cards">
  <button class="card" data-t="11">ऋग्वेदप्रातिशाख्यम्<small class="en">Rigveda Pratishakhya</small></button></div></section>
  <section class="sec"><h3>भाष्यम्</h3><div class="cards">
  <button class="card" data-t="5">संहिताभाष्यम्<small>सायणाचार्यकृतम्</small><small class="en">Sayana's commentary on the Samhita</small></button>
  <button class="card" data-t="9">ऐतरेयब्राह्मणभाष्यम्<small>सायणाचार्यकृतम् · अध्याय १–१०</small><small class="en">Sayana's commentary on the Brahmana</small></button>
  <button class="card" data-t="7">ऐतरेयोपनिषद्भाष्यम्<small>शाङ्करम्</small><small class="en">Shankara's commentary on the Upanishad</small></button></div></section><section class="sec"><h3>उपनिषदः · Upanishads (मूलम्)</h3><div class="cards"><button class="card" data-uw="aitareya">ऐतरेयोपनिषद्<small class="en">Aitareya</small><small>ऐतरेयारण्यकम् २.४–६</small></button></div></section></div>
  <div class="vgrp" id="g-sv"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">सामवेदः<small>Samaveda · कौथुमशाखा</small></h2>
  <section class="sec"><h3>मूलम्</h3><div class="cards">
  <button class="card" data-t="20">कौथुमसंहिता<small>पूर्वार्चिकम् · उत्तरार्चिकम् · स्वराङ्कितम्</small><small class="en">Kauthuma Samhita, with accent marks</small></button></div></section><section class="sec"><h3>उपनिषदः · Upanishads (मूलम्)</h3><div class="cards"><button class="card" data-uw="kena">केनोपनिषद्<small class="en">Kena</small><small>तलवकारशाखा</small></button><button class="card" data-uw="chandogya">छान्दोग्योपनिषद्<small class="en">Chandogya</small><small>छान्दोग्यब्राह्मणम्</small></button></div></section></div>
  <div class="vgrp" id="g-yv"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">कृष्णयजुर्वेदः<small>Krishna Yajurveda · तैत्तिरीयशाखा</small></h2>
  <section class="sec"><h3>मूलम्</h3><div class="cards">
  <button class="card" data-t="30">संहिता<small class="en">Samhita (mantras)</small></button>
  <button class="card" data-t="31">पदपाठः<small class="en">Pada-patha</small></button>
  <button class="card" data-t="32">क्रमपाठः<small class="en">Krama-patha</small></button></div></section>
  <section class="sec"><h3>ब्राह्मणम् · आरण्यकम्</h3><div class="cards">
  <button class="card" data-t="33">ब्राह्मणम्<small class="en">Brahmana</small></button>
  <button class="card" data-t="34">काठकम्<small>तैत्तिरीयब्राह्मणे</small><small class="en">Kathakam (in the Brahmana)</small></button>
  <button class="card" data-t="35">आरण्यकम्<small class="en">Aranyaka</small></button></div></section>
  <section class="sec"><h3>अन्यानि</h3><div class="cards">
  <button class="card" data-t="36">एकाग्निकाण्डम्<small class="en">Ekagnikandam</small></button>
  <button class="card" data-t="37">सूक्तानि<small class="en">Suktani (hymns)</small></button></div></section><section class="sec"><h3>उपनिषदः · Upanishads (मूलम्)</h3><div class="cards"><button class="card" data-uw="taittiriya">तैत्तिरीयोपनिषत्<small class="en">Taittiriya</small><small>तैत्तिरीयारण्यकम् ७–९</small></button><button class="card" data-uw="katha">कठोपनिषद्<small class="en">Katha</small><small>काठकशाखा</small></button><button class="card" data-uw="shvetashvatara">श्वेताश्वतरोपनिषत्<small class="en">Shvetashvatara</small><small>श्वेताश्वतरशाखा</small></button></div></section></div>
  <div class="vgrp" id="g-sy"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">शुक्लयजुर्वेदः<small>Shukla Yajurveda · काण्व · माध्यन्दिन</small></h2>
  <section class="sec"><h3>मूलम्</h3><div class="cards">
  <button class="card" data-t="22">काण्वसंहिता<small>अध्यायः १–४०</small><small class="en">Kanva Samhita, 40 adhyayas</small></button>
  <button class="card" data-t="23">माध्यन्दिनसंहिता<small>वाजसनेयिसंहिता · अध्यायः १–४०</small><small class="en">Madhyandina (Vajasaneyi) Samhita, 40 adhyayas</small></button></div></section><section class="sec"><h3>उपनिषदः · Upanishads (मूलम्)</h3><div class="cards"><button class="card" data-uw="isha">ईशोपनिषत्<small class="en">Isha</small><small>वाजसनेयिसंहिता ४०</small></button><button class="card" data-uw="brihadaranyaka">बृहदारण्यकोपनिषत्<small class="en">Brihadaranyaka</small><small>शतपथब्राह्मणान्तर्गतम्</small></button></div></section></div>
  <div class="vgrp" id="g-av"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">अथर्ववेदः<small>Atharvaveda · शौनक · पैप्पलाद</small></h2>
  <section class="sec"><h3>मूलम्</h3><div class="cards">
  <button class="card" data-t="21">शौनकसंहिता<small>काण्डम् १–२०</small><small class="en">Shaunaka Samhita, 20 kandas</small></button>
  <button class="card" data-t="24">पैप्पलादसंहिता<small>काण्डम् १–२०</small><small class="en">Paippalada Samhita, 20 kandas</small></button></div></section><section class="sec"><h3>उपनिषदः · Upanishads (मूलम्)</h3><div class="cards"><button class="card" data-uw="prashna">प्रश्नोपनिषत्<small class="en">Prashna</small><small>पैप्पलादशाखा</small></button><button class="card" data-uw="mundaka">मुण्डकोपनिषद्<small class="en">Mundaka</small><small>शौनकशाखा</small></button><button class="card" data-uw="mandukya">माण्डूक्योपनिषत्<small class="en">Mandukya</small><small>अथर्ववेदः</small></button></div></section></div>
  <div class="vgrp" id="g-um"><button class="vback" data-v="">← सर्वे वेदाः · All Vedas</button><h2 class="vh">उपनिषदः<small>Upanishads · 108 · मूलपाठः</small></h2>
  <section class="sec"><h3>प्रमुखोपनिषदः · Principal</h3><div class="cards"><button class="card" data-uw="isha">ईशोपनिषत्<small class="en">Isha</small><small>शुक्लयजुर्वेदः · वाजसनेयि</small></button><button class="card" data-uw="kena">केनोपनिषद्<small class="en">Kena</small><small>सामवेदः · तलवकार</small></button><button class="card" data-uw="katha">कठोपनिषद्<small class="en">Katha</small><small>कृष्णयजुर्वेदः · काठक</small></button><button class="card" data-uw="prashna">प्रश्नोपनिषत्<small class="en">Prashna</small><small>अथर्ववेदः · पैप्पलाद</small></button><button class="card" data-uw="mundaka">मुण्डकोपनिषद्<small class="en">Mundaka</small><small>अथर्ववेदः · शौनक</small></button><button class="card" data-uw="mandukya">माण्डूक्योपनिषत्<small class="en">Mandukya</small><small>अथर्ववेदः</small></button><button class="card" data-uw="taittiriya">तैत्तिरीयोपनिषत्<small class="en">Taittiriya</small><small>कृष्णयजुर्वेदः · तैत्तिरीय</small></button><button class="card" data-uw="aitareya">ऐतरेयोपनिषद्<small class="en">Aitareya</small><small>ऋग्वेदः · ऐतरेय</small></button><button class="card" data-uw="chandogya">छान्दोग्योपनिषद्<small class="en">Chandogya</small><small>सामवेदः</small></button><button class="card" data-uw="brihadaranyaka">बृहदारण्यकोपनिषत्<small class="en">Brihadaranyaka</small><small>शुक्लयजुर्वेदः · वाजसनेयि</small></button><button class="card" data-uw="shvetashvatara">श्वेताश्वतरोपनिषत्<small class="en">Shvetashvatara</small><small>कृष्णयजुर्वेदः · श्वेताश्वतर</small></button></div></section>
  <section class="sec"><h3>ऋग्वेदः · Rigveda · 7</h3><div class="chips"><button class="chip" data-uw="aitareya">ऐतरेयोपनिषद्</button><button class="chip" data-uw="nadabindu">नादबिन्दूपनिषत्</button><button class="chip" data-uw="nirvana">निर्वाणोपनिषत्</button><button class="chip" data-uw="akshamalika">अक्षमालिकोपनिषत्</button><button class="chip" data-uw="tripura">त्रिपुरोपनिषत्</button><button class="chip" data-uw="saubhagyalakshmi">सौभाग्यलक्ष्म्युपनिषत्</button><button class="chip" data-uw="bahvricha">बह्वृचोपनिषत्</button></div></section>
  <section class="sec"><h3>सामवेदः · Samaveda · 21</h3><div class="chips"><button class="chip" data-uw="kena">केनोपनिषद्</button><button class="chip" data-uw="chandogya">छान्दोग्योपनिषद्</button><button class="chip" data-uw="aruneya">आरुणेयोपनिषद्</button><button class="chip" data-uw="maitrayani">मैत्रायण्युपनिषत्</button><button class="chip" data-uw="kaushitaki-brahmana">कौषीतकिब्राह्मणोपनिषत्</button><button class="chip" data-uw="maitreyi">मैत्रेय्युपनिषत्</button><button class="chip" data-uw="vajrasuchika">वज्रसूच्युपनिषत्</button><button class="chip" data-uw="atmabodha">आत्मबोधोपनिषत्</button><button class="chip" data-uw="yoga-chudamani">योगचूडामण्युपनिषत्</button><button class="chip" data-uw="vasudeva">वासुदेवोपनिषत्</button><button class="chip" data-uw="mudgala">मुद्गलोपनिषत्</button><button class="chip" data-uw="maha">महोपनिषत्</button><button class="chip" data-uw="sannyasa">संन्यासोपनिषत्</button><button class="chip" data-uw="avyakta">अव्यक्तोपनिषत्</button><button class="chip" data-uw="surya">सूर्योपनिषत्</button><button class="chip" data-uw="kundika">कुण्डिकोपनिषत्</button><button class="chip" data-uw="savitri">सावित्र्युपनिषत्</button><button class="chip" data-uw="atma">आत्मोपनिषत्</button><button class="chip" data-uw="rudraksha-jabala">रुद्राक्षजाबालोपनिषत्</button><button class="chip" data-uw="darshana">दर्शनोपनिषत्</button><button class="chip" data-uw="jabali">जाबाल्युपनिषत्</button></div></section>
  <section class="sec"><h3>शुक्लयजुर्वेदः · Shukla Yajurveda · 19</h3><div class="chips"><button class="chip" data-uw="isha">ईशोपनिषत्</button><button class="chip" data-uw="brihadaranyaka">बृहदारण्यकोपनिषत्</button><button class="chip" data-uw="jabala">जाबालोपनिषत्</button><button class="chip" data-uw="hamsa">हंसोपनिषद्</button><button class="chip" data-uw="paramahamsa">परमहंसोपनिषद्</button><button class="chip" data-uw="subala">सुबालोपनिषत्</button><button class="chip" data-uw="mantrika">मान्त्रिकोपनिषत्</button><button class="chip" data-uw="niralamba">निरालम्बोपनिषत्</button><button class="chip" data-uw="trishikhi-brahmana">त्रिशिखिब्राह्मणोपनिषत्</button><button class="chip" data-uw="mandala-brahmana">मण्डलब्राह्मणोपनिषत्</button><button class="chip" data-uw="advayataraka">अद्वयतारकोपनिषत्</button><button class="chip" data-uw="paingala">पैङ्गलोपनिषत्</button><button class="chip" data-uw="bhikshuka">भिक्षुकोपनिषत्</button><button class="chip" data-uw="turiyatita-avadhuta">तुरीयातीतोपनिषत्</button><button class="chip" data-uw="adhyatma">अध्यात्मोपनिषत्</button><button class="chip" data-uw="tarasara">तारसारोपनिषत्</button><button class="chip" data-uw="yajnavalkya">याज्ञवल्क्योपनिषत्</button><button class="chip" data-uw="shatyayaniya">शाट्यायनीयोपनिषत्</button><button class="chip" data-uw="muktika">मुक्तिकोपनिषत्</button></div></section>
  <section class="sec"><h3>कृष्णयजुर्वेदः · Krishna Yajurveda · 32</h3><div class="chips"><button class="chip" data-uw="katha">कठोपनिषद्</button><button class="chip" data-uw="taittiriya">तैत्तिरीयोपनिषत्</button><button class="chip" data-uw="brahma">ब्रह्मोपनिषद्</button><button class="chip" data-uw="kaivalya">कैवल्योपनिषद्</button><button class="chip" data-uw="shvetashvatara">श्वेताश्वतरोपनिषत्</button><button class="chip" data-uw="garbha">गर्भोपनिषद्</button><button class="chip" data-uw="narayana">नारायणाथर्वशिरउपनिषत्</button><button class="chip" data-uw="amritabindu">अमृतबिन्दूपनिषद्</button><button class="chip" data-uw="amritanada">अमृतनादोपनिषत्</button><button class="chip" data-uw="kalagnirudra">कालाग्निरुद्रोपनिषत्</button><button class="chip" data-uw="kshurika">क्षुरिकोपनिषत्</button><button class="chip" data-uw="sarvasara">सर्वसारोपनिषत्</button><button class="chip" data-uw="shuka-rahasya">शुकरहस्योपनिषत्</button><button class="chip" data-uw="tejobindu">तेजोबिन्दूपनिषद्</button><button class="chip" data-uw="dhyanabindu">ध्यानबिन्दूपनिषत्</button><button class="chip" data-uw="brahmavidya">ब्रह्मविद्योपनिषत्</button><button class="chip" data-uw="yogatattva">योगतत्त्वोपनिषत्</button><button class="chip" data-uw="dakshinamurti">दक्षिणामूर्त्युपनिषत्</button><button class="chip" data-uw="skanda">स्कन्दोपनिषत्</button><button class="chip" data-uw="shariraka">शारीरकोपनिषत्</button><button class="chip" data-uw="yoga-shikha">योगशिखोपनिषत्</button><button class="chip" data-uw="ekakshara">एकाक्षरोपनिषत्</button><button class="chip" data-uw="akshi">अक्ष्युपनिषत्</button><button class="chip" data-uw="avadhuta">अवधूतोपनिषत्</button><button class="chip" data-uw="katharudra">कठरुद्रोपनिषत्</button><button class="chip" data-uw="rudra-hridaya">रुद्रहृदयोपनिषत्</button><button class="chip" data-uw="yoga-kundalini">योगकुण्डल्युपनिषत्</button><button class="chip" data-uw="panchabrahma">पञ्चब्रह्मोपनिषत्</button><button class="chip" data-uw="pranagnihotra">प्राणाग्निहोत्रोपनिषत्</button><button class="chip" data-uw="varaha">वराहोपनिषत्</button><button class="chip" data-uw="kali-santarana">कलिसन्तरणोपनिषत्</button><button class="chip" data-uw="sarasvati-rahasya">सरस्वतीरहस्योपनिषत्</button></div></section>
  <section class="sec"><h3>अथर्ववेदः · Atharvaveda · 29</h3><div class="chips"><button class="chip" data-uw="prashna">प्रश्नोपनिषत्</button><button class="chip" data-uw="mundaka">मुण्डकोपनिषद्</button><button class="chip" data-uw="mandukya">माण्डूक्योपनिषत्</button><button class="chip" data-uw="atharvashiras">अथर्वशिरउपनिषद्</button><button class="chip" data-uw="atharvashikha">अथर्वशिखउपनिषद्</button><button class="chip" data-uw="brihajjabala">बृहज्जाबालोपनिषत्</button><button class="chip" data-uw="nrisimha-tapani">नृसिंहतापन्युपनिषत्</button><button class="chip" data-uw="narada-parivrajaka">नारदपरिव्राजकोपनिषत्</button><button class="chip" data-uw="sita">सीतोपनिषत्</button><button class="chip" data-uw="sharabha">शरभोपनिषत्</button><button class="chip" data-uw="tripadvibhuti-mahanarayana">त्रिपाद्विभूतिमहानारायणोपनिषत्</button><button class="chip" data-uw="rama-rahasya">रामरहस्योपनिषत्</button><button class="chip" data-uw="rama-tapani">रामतापिन्युपनिषत्</button><button class="chip" data-uw="shandilya">शाण्डिल्योपनिषत्</button><button class="chip" data-uw="paramahamsa-parivrajaka">परमहंसपरिव्राजकोपनिषत्</button><button class="chip" data-uw="annapurna">अन्नपूर्णोपनिषत्</button><button class="chip" data-uw="pashupatabrahma">पाशुपतब्रह्मोपनिषत्</button><button class="chip" data-uw="parabrahma">परब्रह्मोपनिषत्</button><button class="chip" data-uw="tripura-tapini">त्रिपुरातापिन्युपनिषत्</button><button class="chip" data-uw="devi">देव्युपनिषत्</button><button class="chip" data-uw="bhavana">भावोपनिषत्</button><button class="chip" data-uw="bhasma-jabala">भस्मजाबालोपनिषत्</button><button class="chip" data-uw="ganapati">गणपत्यथर्वशीर्षोपनिषत्</button><button class="chip" data-uw="mahavakya">महावाक्योपनिषत्</button><button class="chip" data-uw="gopala-tapani">गोपालतापिन्युपनिषत्</button><button class="chip" data-uw="krishna">कृष्णोपनिषत्</button><button class="chip" data-uw="hayagriva">हयग्रीवोपनिषत्</button><button class="chip" data-uw="dattatreya">दत्तात्रेयोपनिषत्</button><button class="chip" data-uw="garuda">गरुडोपनिषत्</button></div></section>
  </div>
  </div>`;
  window.scrollTo(0,0);if(push!==false)try{nav('#home')}catch(e){}
}
function show(i,push){
  if(T===10&&!KRD){loadKr().then(()=>show(i,push));return}
  cur=i;prevM=null;const x=A[i];document.body.classList.remove('pr','mv','gs','sb','home','say','ab','up','aa','sv','tt','av','ky','md','pp','um');
  $('a').value=x[0];fillD(x[0]);$('d').value=x[1];$('tg').textContent='⇄ '+NAME[NEXT[T]];
  const ms=uniq(x[2].flat().map(m=>m[0]));
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-go="${i-1}">← पूर्वम्</button><h2>मण्डल ${ms.length>1?ms[0]+'–'+ms[ms.length-1]:ms[0]} · अष्टक ${x[0]} · अध्याय ${x[1]}<small>${NAME[T]}</small></h2><button ${i>=A.length-1?'disabled':''} data-go="${i+1}">अग्रिमम् →</button></div>`;
  x[2].forEach((vg,n)=>{h+=`<div class="varga">`+vgHtml(vg,i,n)+`<div class="vl">(${n+1}) [${uniq(vg.map(m=>m[1])).join(', ')}]</div></div>`});
  out.innerHTML=h;window.scrollTo(0,0);
  if(push!==false)try{nav('#'+KEY[T]+'-a'+x[0]+'-d'+x[1])}catch(e){}
}
out.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g&&!g.disabled)show(+g.dataset.go);
  const c=e.target.closest('[data-t]');if(c){if(+c.dataset.t===5){openSay(1,1,true)}else if(+c.dataset.t===6){openAb(1,true)}else if(+c.dataset.t===7){openUp(1,true)}else if(+c.dataset.t===8){openAa(1,1,true)}else if(+c.dataset.t===9){openSb(1,1,true)}else if(+c.dataset.t===11){openPr(1,true)}else if(+c.dataset.t===12){openMv(1,1,true)}else if(+c.dataset.t<20){T=+c.dataset.t;show(0)}}
  const gg=e.target.closest('[data-gg]');if(gg&&!gg.disabled){e.preventDefault();$('q').value='';showAa(+gg.dataset.gg,true,gg.dataset.f)}
  const ug=e.target.closest('[data-ug]');if(ug&&!ug.disabled){e.preventDefault();$('q').value='';showUp(+ug.dataset.ug,true,ug.dataset.f)}
  const ag=e.target.closest('[data-ag]');if(ag&&!ag.disabled){e.preventDefault();$('q').value='';showAb(+ag.dataset.ag,true,ag.dataset.f)}
  const bg=e.target.closest('[data-bg]');if(bg&&!bg.disabled){e.preventDefault();$('q').value='';showSb(+bg.dataset.bg,true,bg.dataset.f)}
  const pgg=e.target.closest('[data-pg]');if(pgg&&!pgg.disabled){e.preventDefault();$('q').value='';showPr(+pgg.dataset.pg,true,pgg.dataset.f)}
  const vgg=e.target.closest('[data-vg]');if(vgg&&!vgg.disabled){e.preventDefault();$('q').value='';openMvI(+vgg.dataset.vg,true,vgg.dataset.f)}
  const sg=e.target.closest('[data-sg]');if(sg&&!sg.disabled){e.preventDefault();$('q').value='';showSay(+sg.dataset.sg,true,sg.dataset.f)}
  const r=e.target.closest('[data-i]');if(r){e.preventDefault();$('q').value='';show(+r.dataset.i)}});
$('hm').onclick=()=>home();
$('hm').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();home()}};
$('tg').onclick=()=>{T=NEXT[T];$('q').value?search():show(cur)};
$('a').onchange=()=>show(key($('a').value,1));
$('d').onchange=()=>show(key($('a').value,$('d').value));
$('sm').onclick=()=>{fs=Math.max(.8,fs-.07);document.documentElement.style.setProperty('--fs',fs+'rem');PREF.set('fs2',fs)};
$('lg').onclick=()=>{fs=Math.min(2.4,fs+.07);document.documentElement.style.setProperty('--fs',fs+'rem');PREF.set('fs2',fs)};
$('th').onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).colorScheme==='dark'?'light':'dark';PREF.set('theme',r.dataset.theme)};
function index(){if(idx[T])return idx[T];const r=[];A.forEach((x,i)=>x[2].forEach(vg=>vg.forEach(m=>r.push([i,m,gsC(m[T])]))));return idx[T]=r}
let tm;$('q').oninput=()=>{clearTimeout(tm);tm=setTimeout(search,250)};
function search(){
  if(document.body.classList.contains('sv')){svSearch();return}
  if(document.body.classList.contains('tt')){ttSearch();return}
  if(document.body.classList.contains('av')){avSearch();return}
  if(document.body.classList.contains('ky')){kvSearch();return}
  if(document.body.classList.contains('md')){mdSearch();return}
  if(document.body.classList.contains('pp')){ppSearch();return}
  if(document.body.classList.contains('um')){umSearch();return}
  if(document.body.classList.contains('mv')){showGs($('q').value);return}
  if(document.body.classList.contains('pr')){prSearch();return}
  if(document.body.classList.contains('sb')){sbSearch();return}
  if(document.body.classList.contains('aa')){aaSearch();return}
  if(document.body.classList.contains('up')){upSearch();return}
  if(document.body.classList.contains('ab')){abSearch();return}
  if(document.body.classList.contains('say')){saySearch();return}
  if(T===10){krSearch();return}
  const q=gsC($('q').value);
  if(!q){show(cur);return}
  const hits=[];for(const r of index()){if(r[2].includes(q)){hits.push(r);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">${NAME[T]} · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+
    hits.map(r=>{const x=A[r[0]];return `<div class="varga"><div class="ref"><a href="#${KEY[T]}-a${x[0]}-d${x[1]}" data-i="${r[0]}">अष्टक ${x[0]} · अध्याय ${x[1]} · ${r[1][0]}.${r[1][1]}.${r[1][2]}</a></div><div class="mantra">${(()=>{const t=r[1][T],[s0,e0]=gsLoc(t,r[2].indexOf(q),q.length);return esc(t.slice(0,s0))+'<mark>'+esc(t.slice(s0,e0))+'</mark>'+esc(t.slice(e0))})()}</div></div>`}).join('');
}


/* ---- rishi / devata / chhandas ---- */
const RDC=JSON.parse($('rdc').textContent);
const RDL={r:'ऋषिः',d:'देवता',c:'छन्दः'};
function rdc(m,s,n){const x=RDC.m[m+'.'+s+'.'+n];return x?{r:RDC.r[x[0]],d:RDC.d[x[1]],c:RDC.c[x[2]]}:null}
const rdf=(r,keys)=>(keys||['r','d','c']).map(k=>`<span><i>${RDL[k]}</i>${esc(r[k])}</span>`).join('');
const rdh=(m,s,n)=>{const r=rdc(m,s,n);return r?rdf(r):''};
let prevM=null;
function mhead(m){
  if(T!==3&&T!==10){return ''}
  const r=rdc(m[0],m[1],m[2]);if(!r)return '';
  const k=m[0]+'.'+m[1],p=prevM;prevM={k,r};
  if(!p||p.k!==k)return `<div class="sh"><b>सूक्त ${k}</b>${rdf(r)}<a class="lk" href="#mv-m${m[0]}-s${m[1]}">सर्वतः</a></div>`;
  const ch=['r','d','c'].filter(f=>p.r[f]!==r[f]);
  return ch.length?`<div class="sc"><b>${k}.${m[2]}</b> ${rdf(r,ch)}</div>`:''}

/* ---- Sayanabhashya division ---- */
let SAY=null,SL=[],sc=0,SIDX=null,MAN=null,SUKM=null;
const para=t=>t.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('');
const nq=t=>strip(t).replace(/\s+/g,' ').trim();
async function loadSay(){
  if(SAY)return SAY;
  if(!document.body.classList.contains('gs'))out.innerHTML='<div class="note">संहिताभाष्यम् आनीयते…</div>';
  const bin=Uint8Array.from(atob((await window.need('say')).textContent),c=>c.charCodeAt(0));
  const st=new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
  SAY=JSON.parse(await new Response(st).text());
  Object.keys(SAY).map(Number).sort((a,b)=>a-b).forEach(m=>Object.keys(SAY[m]).map(Number).sort((a,b)=>a-b).forEach(s=>SL.push([m,s])));
  $('ma').innerHTML=uniq(SL.map(p=>p[0])).map(m=>`<option value="${m}">मण्डल ${m}</option>`).join('');
  MAN={};SUKM={};A.forEach(x=>x[2].forEach(vg=>vg.forEach(m=>{MAN[m[0]+'.'+m[1]+'.'+m[2]]=[m[3],m[4],x[0],x[1]];(SUKM[m[0]+'.'+m[1]]=SUKM[m[0]+'.'+m[1]]||[]).push(m[2])})));
  return SAY}
const fillS=m=>{$('su').innerHTML=SL.filter(p=>p[0]==m).map(p=>`<option value="${p[1]}">सूक्त ${p[1]}</option>`).join('')};
const glabel=(m,s,n)=>m+'.'+s+'.'+n[0]+(n.length>1?'–'+n[n.length-1]:'');
function showSay(i,push,focus){
  sc=i;const [m,s]=SL[i],e=SAY[m][s];T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('say');
  $('ma').value=m;fillS(m);$('su').value=s;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-sg="${i-1}">← पूर्वम्</button><h2>संहिताभाष्यम्<small>मण्डल ${m} · सूक्त ${s}</small></h2><button ${i>=SL.length-1?'disabled':''} data-sg="${i+1}">अग्रिमम् →</button></div>`;
  if(e[0])h+=`<div class="varga" id="g-${m}-${s}-0"><div class="ref">${m}.${s} · सूक्तोपोद्घात</div><div class="bh">${para(e[0])}</div></div>`;
  const cov=new Set(),bl=e[1].map(g=>{g[0].forEach(n=>cov.add(n));return {n:g[0],t:g[1]}});
  (SUKM[m+'.'+s]||[]).forEach(n=>{if(!cov.has(n))bl.push({n:[n],t:null})});
  bl.sort((a,b)=>a.n[0]-b.n[0]);
  bl.forEach(g=>{
    const n=g.n,l=MAN[m+'.'+s+'.'+n[0]];
    const lk=l?`<a class="lk" href="#sam-a${l[2]}-d${l[3]}">संहिता</a><a class="lk" href="#pada-a${l[2]}-d${l[3]}">पदपाठः</a><a class="lk" href="#mv-m${m}-s${s}">सर्वतः</a>`:'';
    const mt=n.map(k=>{const x=MAN[m+'.'+s+'.'+k];return x?`<div class="sh"><b>${m}.${s}.${k}</b>${rdh(m,s,k)}</div><div class="lb">संहिता</div><div class="mantra">${esc(x[0]+' ॥ '+k+' ॥')}</div><div class="lb">पदपाठ</div><div class="mantra pd">${esc(x[1]+' ॥ '+k+' ॥')}</div>`:''}).join('');
    const bh=g.t?`<div class="bhw"><div class="lb">सायणभाष्य</div><div class="bh">${para(g.t)}</div></div>`:'<div class="note">No commentary for this mantra in the source.</div>';
    h+=`<div class="varga" id="g-${m}-${s}-${n[0]}"><div class="ref"><b>${glabel(m,s,n)}</b>${lk}</div>${mt}${bh}</div>`});
  if(!e[0]&&!e[1].length&&!(SUKM[m+'.'+s]||[]).length)h+='<div class="note">No commentary for this hymn in the source.</div>';
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#say-m'+m+'-s'+s)}catch(_){}
}
async function openSay(m,s,push,focus){
  try{await loadSay()}catch(err){out.innerHTML='<div class="note">Could not load the commentary in this browser ('+esc(String(err))+').</div>';return}
  let i=SL.findIndex(p=>p[0]==m&&p[1]==s);if(i<0)i=0;showSay(i,push,focus)}
$('ma').onchange=()=>openSay(+$('ma').value,SL.find(p=>p[0]==$('ma').value)[1],true);
$('su').onchange=()=>openSay(+$('ma').value,+$('su').value,true);
function saySearch(){
  const q=gsC($('q').value);
  if(!q){showSay(sc);return}
  if(!SIDX){SIDX=[];SL.forEach((p,i)=>{const e=SAY[p[0]][p[1]];
    if(e[0])SIDX.push([i,0,p[0]+'.'+p[1]+' · सूक्तोपोद्घात',e[0],gsC(e[0])]);
    e[1].forEach(g=>SIDX.push([i,g[0][0],glabel(p[0],p[1],g[0]),g[1],gsC(g[1])]))})}
  const hits=[];
  for(const r of SIDX){const k=r[4].indexOf(q);if(k>=0){hits.push([r,k]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">संहिताभाष्यम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,k])=>{
    const p=SL[r[0]];
    return `<div class="varga"><div class="ref"><a href="#say-m${p[0]}-s${p[1]}" data-sg="${r[0]}" data-f="g-${p[0]}-${p[1]}-${r[1]}">${r[2]}</a></div><div class="bh">${snip(r[3],k,q.length)}</div></div>`}).join('');
}

/* ---- Aitareya Brahmana division ---- */
const AB=JSON.parse($('ab').textContent);
const ABRE=/^#ab-a(\d+)$/;let ac=0,ABIDX=null;
(function(){const ps=[...new Set(AB.adh.map(a=>a[0]))];
 $('pc').innerHTML=ps.map(p=>`<option value="${p}">पञ्चिका ${p}</option>`).join('')})();
function showAb(i,push,focus){
  ac=i;const a=AB.adh[i],[p,n,lo,hi,ks]=a;T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','say','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('ab');
  $('pc').value=p;$('av').innerHTML=AB.adh.filter(x=>x[0]==p).map(x=>`<option value="${x[1]}">अध्याय ${x[1]}</option>`).join('');$('av').value=n;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-ag="${i-1}">← पूर्वम्</button><h2>ऐतरेयब्राह्मणम्<small>पञ्चिका ${p} · अध्याय ${n} · खण्डः ${lo}–${hi}</small></h2><button ${i>=AB.adh.length-1?'disabled':''} data-ag="${i+1}">अग्रिमम् →</button></div>`;
  ks.forEach((k,j)=>{h+=`<div class="varga" id="k-${n}-${k[0]}"><div class="ref"><b>अध्याय ${n} · खण्ड ${j+lo}</b><small>पञ्चिका ${p} · क्रमाङ्क ${k[0]}</small>${n<=10?`<a class="lk" href="#sb-a${n}-k${j+lo}">सायणभाष्यम्</a>`:''}</div><div class="bh ab">${esc(k[1])}</div></div>`});
  const last=AB.adh.findIndex((x,j)=>x[0]==p&&(j+1>=AB.adh.length||AB.adh[j+1][0]!=p));
  if(i===last&&AB.colo[p])h+=`<div class="note">${esc(AB.colo[p])}</div>`;
  if(i===AB.adh.length-1)h+=`<div class="note">${AB.credits.map(esc).join('<br>')}</div>`;
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#ab-a'+n)}catch(_){}
}
function openAb(n,push,focus){let i=AB.adh.findIndex(a=>a[1]==n);if(i<0)i=0;showAb(i,push,focus)}
$('pc').onchange=()=>{const i=AB.adh.findIndex(a=>a[0]==$('pc').value);showAb(i,true)};
$('av').onchange=()=>openAb(+$('av').value,true);
function abSearch(){
  const q=gsC($('q').value);
  if(!q){showAb(ac);return}
  if(!ABIDX){ABIDX=[];AB.adh.forEach((a,i)=>a[4].forEach((k,j)=>ABIDX.push([i,`अध्याय ${a[1]} · खण्ड ${j+a[2]}`,`k-${a[1]}-${k[0]}`,k[1],gsC(k[1])])))}
  const hits=[];
  for(const r of ABIDX){const k=r[4].indexOf(q);if(k>=0){hits.push([r,k]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">ऐतरेयब्राह्मणम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,k])=>{
    const ad=AB.adh[r[0]];
    return `<div class="varga"><div class="ref"><a href="#ab-a${ad[1]}" data-ag="${r[0]}" data-f="${r[2]}">${r[1]}</a><small>पञ्चिका ${ad[0]}</small></div><div class="bh ab">${snip(r[3],k,q.length)}</div></div>`}).join('');
}


/* ---- Aitareya Upanishad bhashya division ---- */
const UP=JSON.parse($('up').textContent);
const UPRE=/^#up-k(\d+)$/;let uc=0,UPIDX=null;
$('uk').innerHTML=UP.map((k,i)=>`<option value="${i}">अध्याय ${k.ch} · खण्ड ${i+1}</option>`).join('');
const upParas=a=>a.map(p=>'<p>'+esc(p)+'</p>').join('');
function upBlocks(k){
  const bl=[],intro=[],notes=[];let cur=null;
  for(const x of k.items){
    if(x[0]==='m'){if(!cur||cur.b.length){cur={m:[],b:[]};bl.push(cur)}cur.m.push(x)}
    else if(x[0]==='b'){(cur?cur.b:intro).push(x[1])}
    else notes.push(x[1])}
  return {bl,intro,notes}}
const upLabel=m=>'मन्त्र '+m[0][2]+(m.length>1?'–'+m[m.length-1][2]:'');
function showUp(i,push,focus){
  uc=i;const k=UP[i],n=i+1,{bl,intro,notes}=upBlocks(k);T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','say','ab','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('up');$('uk').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-ug="${i-1}">← पूर्वम्</button><h2>ऐतरेयोपनिषद्भाष्यम्<small>अध्याय ${k.ch} · खण्ड ${n} · ${esc(k.name)}</small></h2><button ${i>=UP.length-1?'disabled':''} data-ug="${i+1}">अग्रिमम् →</button></div>`;
  if(intro.length)h+=`<div class="varga" id="u-${n}-0"><div class="ref"><b>अध्याय ${k.ch} · खण्ड ${n} · उपोद्घात</b><small>शाङ्करभाष्यम्</small></div><div class="bh ab">${upParas(intro)}</div></div>`;
  bl.forEach(b=>{
    h+=`<div class="varga" id="u-${n}-${b.m[0][2]}"><div class="ref"><b>अध्याय ${k.ch} · खण्ड ${n} · ${upLabel(b.m)}</b></div>`+b.m.map(x=>`<div class="mantra">${esc(x[1])}</div>`).join('')+(b.b.length?`<div class="bhw"><div class="lb">शाङ्करभाष्यम्</div><div class="bh ab">${upParas(b.b)}</div></div>`:'')+`</div>`});
  notes.forEach(t=>{h+=`<div class="nt">${esc(t)}</div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#up-k'+n)}catch(_){}
}
function openUp(n,push,focus){let i=n-1;if(!(i>=0&&i<UP.length))i=0;showUp(i,push,focus)}
$('uk').onchange=()=>showUp(+$('uk').value,true);
function upSearch(){
  const q=gsC($('q').value);
  if(!q){showUp(uc);return}
  if(!UPIDX){UPIDX=[];UP.forEach((k,i)=>{const {bl,intro}=upBlocks(k);
    if(intro.length)UPIDX.push([i,`अध्याय ${k.ch} · खण्ड ${i+1} · उपोद्घात`,`u-${i+1}-0`,intro.join(' '),gsC(intro.join(' '))]);
    bl.forEach(b=>UPIDX.push([i,`अध्याय ${k.ch} · खण्ड ${i+1} · ${upLabel(b.m)}`,`u-${i+1}-${b.m[0][2]}`,b.m.map(x=>x[1]).join(' ')+' '+b.b.join(' '),gsC(b.m.map(x=>x[1]).join(' ')+' '+b.b.join(' '))]))})}
  const hits=[];
  for(const r of UPIDX){const j=r[4].indexOf(q);if(j>=0){hits.push([r,j]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">ऐतरेयोपनिषद्भाष्यम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,j])=>{
    
    return `<div class="varga"><div class="ref"><a href="#up-k${r[0]+1}" data-ug="${r[0]}" data-f="${r[2]}">${r[1]}</a></div><div class="bh ab">${snip(r[3],j,q.length)}</div></div>`}).join('');
}


/* ---- Aitareya Aranyaka mula division ---- */
const AA=JSON.parse($('aa').textContent);
const AARE=/^#aa-(\d+)-(\d+)$/;let ak=0,AAIDX=null;
const AAP=[];AA.s.forEach(x=>{const k=x[0][0]+'.'+x[0][1];if(!AAP.length||AAP[AAP.length-1].k!==k)AAP.push({k,a:x[0][0],b:x[0][1],s:[]});AAP[AAP.length-1].s.push(x)});
$('ka').innerHTML=[...new Set(AAP.map(p=>p.a))].map(a=>`<option value="${a}">आरण्यक ${a}</option>`).join('');
const aaParas=a=>a.map(p=>'<p>'+esc(p)+'</p>').join('');
function showAa(i,push,focus){
  ak=i;const pg=AAP[i],{a,b}=pg;T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','say','ab','up','sv','tt','av','ky','md','pp','um');document.body.classList.add('aa');
  $('ka').value=a;$('kj').innerHTML=AAP.filter(p=>p.a==a).map(p=>`<option value="${p.b}">अध्याय ${p.b}</option>`).join('');$('kj').value=b;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-gg="${i-1}">← पूर्वम्</button><h2>ऐतरेयारण्यकम्<small>आरण्यक ${a} · अध्याय ${b}</small></h2><button ${i>=AAP.length-1?'disabled':''} data-gg="${i+1}">अग्रिमम् →</button></div>`;
  if(i===0||AAP[i-1].a!==a)h+=`<div class="nt">${esc(AA.ar[a-1])}</div>`;
  if(i===0&&AA.intro.length)h+=`<div class="varga" id="aa-0"><div class="ref"><b>शान्तिपाठः</b></div><div class="bh ab">${aaParas(AA.intro)}</div></div>`;
  pg.s.forEach(x=>{const [aa,bb,c]=x[0];
    h+=`<div class="varga" id="aa-${aa}-${bb}-${c}"><div class="ref"><b>${aa}.${bb}.${c}</b>${x[1]?`<small>${esc(x[1])}</small>`:''}</div><div class="bh ab">${aaParas(x[2])}</div></div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#aa-'+a+'-'+b)}catch(_){}
}
function openAa(a,b,push,focus){let i=AAP.findIndex(p=>p.a==a&&p.b==b);if(i<0)i=0;showAa(i,push,focus)}
$('ka').onchange=()=>openAa(+$('ka').value,AAP.find(p=>p.a==$('ka').value).b,true);
$('kj').onchange=()=>openAa(+$('ka').value,+$('kj').value,true);
function aaSearch(){
  const q=gsC($('q').value);
  if(!q){showAa(ak);return}
  if(!AAIDX){AAIDX=[];if(AA.intro.length){const t=AA.intro.join(' ');AAIDX.push([0,'शान्तिपाठः','aa-0',t,gsC(t)])}AAP.forEach((pg,i)=>pg.s.forEach(x=>AAIDX.push([i,x[0].join('.'),`aa-${x[0].join('-')}`,x[2].join(' '),gsC(x[2].join(' '))])))}
  const hits=[];
  for(const r of AAIDX){const j=r[4].indexOf(q);if(j>=0){hits.push([r,j]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">ऐतरेयारण्यकम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,j])=>{
    const pg=AAP[r[0]];
    return `<div class="varga"><div class="ref"><a href="#aa-${pg.a}-${pg.b}" data-gg="${r[0]}" data-f="${r[2]}">${r[1]}</a></div><div class="bh ab">${snip(r[3],j,q.length)}</div></div>`}).join('');
}

const SAYRE=/^#say-m(\d+)-s(\d+)$/;
function route(push){
  if(routeX())return;
  if(location.hash==='#search'){if(!document.body.classList.contains('gs'))showGs(null,false);return}const y=SAYRE.exec(location.hash);if(y){openSay(+y[1],+y[2],false);return}const bb=ABRE.exec(location.hash);if(bb){openAb(+bb[1],false);return}const uu=UPRE.exec(location.hash);if(uu){openUp(+uu[1],false);return}const ga=AARE.exec(location.hash);if(ga){openAa(+ga[1],+ga[2],false);return}const sbm=SBRE.exec(location.hash);if(sbm){openSb(+sbm[1],+sbm[2],false);return}const prm=PRRE.exec(location.hash);if(prm){openPr(+prm[1],false);return}const mvm=MVRE.exec(location.hash);if(mvm){openMv(+mvm[1],+mvm[2],false);return}
  const x=/^#(sam|pada|krama)-a(\d+)-d(\d+)$/.exec(location.hash);const k=x?key(x[2],x[3]):-1;
  if(k>=0){T=({sam:3,pada:4,krama:10})[x[1]];show(k,false)}else home(false);
}
/* ---- reader enhancements ---- */
const hdr=document.querySelector('header');
const setHH=()=>document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px');
setHH();new ResizeObserver(setHH).observe(hdr);
const pg=document.createElement('div');pg.id='pg';document.body.appendChild(pg);
const tp=document.createElement('button');tp.id='top';tp.textContent='↑';tp.title='Back to top';tp.setAttribute('aria-label','Back to top');
tp.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});document.body.appendChild(tp);
addEventListener('scroll',()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;pg.style.width=(m>0?Math.min(100,scrollY/m*100):0)+'%';tp.classList.toggle('on',scrollY>900);
  const dy=scrollY-(addEventListener.ly||0);addEventListener.ly=scrollY;
  if(innerWidth<=640&&document.activeElement!==$('q')&&Math.abs(dy)>6)hdr.classList.toggle('hide',dy>0&&scrollY>300)},{passive:true});
// bottom prev/next bar + page title + "continue reading"
const mo=new MutationObserver(()=>{
  out.querySelectorAll(':scope>.hd.ft').forEach(n=>n.remove());
  const hd=out.querySelector(':scope>.hd');
  if(hd){const f=hd.cloneNode(true);f.classList.add('ft');out.appendChild(f);
    const h2=hd.querySelector('h2'),sm=h2.querySelector('small'),t=[h2.firstChild.textContent,sm&&sm.textContent].filter(Boolean).join(' · ').replace(/\s+/g,' ').trim();
    document.title=t+' · श्रुतिधारा';
    if(/^#[\w-]+$/.test(location.hash))PREF.set('last',JSON.stringify({h:location.hash,t}))}
  else if(document.body.classList.contains('home'))document.title='श्रुतिधारा';
  mo.takeRecords()});
mo.observe(out,{childList:true});
// keyboard
addEventListener('keydown',e=>{
  const t=e.target,typing=/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName);
  if(e.key==='Escape'&&t.id==='gq'){t.value='';gsRun('');t.blur();return}
  if(e.key==='Escape'&&t===$('q')){$('q').value='';search();$('q').blur();return}
  if(typing||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='/'){e.preventDefault();if(document.body.classList.contains('gs')){$('gq').focus();$('gq').select()}else if(document.body.classList.contains('home'))showGs();else{$('q').focus();$('q').select()}return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    const b=out.querySelector(':scope>.hd:not(.ft) button:'+(e.key==='ArrowLeft'?'first-child':'last-child'));
    if(b&&!b.disabled)b.click()}});

/* ---- Aitareya Brahmana with Sayana bhashya ---- */
const SB=JSON.parse($('sb').textContent);
const SBRE=/^#sb-a(\d+)-k(\d+)$/;let sbc=0,SBIDX=null;
$('sa').innerHTML=[...new Set(SB.k.map(x=>x[0]))].map(a=>`<option value="${a}">अध्याय ${a}</option>`).join('');
const sbPara=a=>a.map(p=>'<p>'+esc(p)+'</p>').join('');
function sbGroups(k){const g=[];let c=null;
  for(const [t,x] of k[2]){
    if(t==='m'){if(!c||c.b.length){c={m:[],b:[]};g.push(c)}c.m.push(x)}
    else{if(!c){c={m:[],b:[]};g.push(c)}c.b.push(x)}}
  return g}
function showSb(i,push,focus){
  sbc=i;const k=SB.k[i],a=k[0],n=k[1];T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','say','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('sb');
  $('sa').value=a;$('sk').innerHTML=SB.k.filter(x=>x[0]==a).map(x=>`<option value="${x[1]}">खण्ड ${x[1]}</option>`).join('');$('sk').value=n;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-bg="${i-1}">← पूर्वम्</button><h2>ऐतरेयब्राह्मणभाष्यम्<small>अध्याय ${a} · खण्ड ${n}</small></h2><button ${i>=SB.k.length-1?'disabled':''} data-bg="${i+1}">अग्रिमम् →</button></div>`;
  h+=`<div class="ref"><a class="lk" href="#ab-a${a}" style="margin-left:0">ऐतरेयब्राह्मणम् मूलम् · अध्याय ${a} (Aufrecht) →</a></div>`;
  if(i===0)h+=`<div class="note">पाठः स्रोतानुसारः। ˆ . - , इत्यादयः स्रोतस्य स्वकीयाः सन्धिचिह्नविशेषाः। अध्यायाः १–१०।</div>`;
  sbGroups(k).forEach((g,gi)=>{
    const ms=g.m.filter(Boolean);
    h+=`<div class="varga" id="b-${a}-${n}-${gi}">`;
    h+=ms.length?`<div class="lb">मूलम्</div><div class="sbm">${sbPara(ms)}</div>`:`<div class="sbm na">(मूलपाठः स्रोते नास्ति)</div>`;
    if(g.b.length)h+=`<div class="bhw"><div class="lb">सायणभाष्यम्</div><div class="bh">${sbPara(g.b)}</div></div>`;
    h+=`</div>`});
  if(i===SB.k.length-1&&SB.colo)h+=`<div class="note">${esc(SB.colo)}</div>`;
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)nav('#sb-a'+a+'-k'+n);
}
function openSb(a,k,push,focus){let i=SB.k.findIndex(x=>x[0]==a&&x[1]==k);if(i<0)i=0;showSb(i,push,focus)}
$('sa').onchange=()=>openSb(+$('sa').value,1,true);
$('sk').onchange=()=>openSb(+$('sa').value,+$('sk').value,true);
// search ignores whitespace, accents and the source's marks; hits are shown from the original text
const SBSKIP=/[\s॑-॔᳐-᳿‌‍ˆ~.\-,;:'"‘’()ऽ॥।]/;
function sbNorm(t){let c='';const m=[];for(let i=0;i<t.length;i++){const ch=t[i];if(SBSKIP.test(ch))continue;c+=ch==='ँ'?'ं':ch;m.push(i)}return [c,m]}
function sbSearch(){
  const q=sbNorm($('q').value)[0];
  if(!q){showSb(sbc);return}
  if(!SBIDX){SBIDX=[];SB.k.forEach((k,i)=>sbGroups(k).forEach((g,gi)=>{const raw=g.m.filter(Boolean).concat(g.b).join(' ¶ ');const [c,m]=sbNorm(raw);SBIDX.push([i,gi,`अध्याय ${k[0]} · खण्ड ${k[1]}`,raw,c,m])}))}
  const hits=[];
  for(const r of SBIDX){const p=r[4].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">ऐतरेयब्राह्मणभाष्यम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const raw=r[3],m=r[5],s0=m[p],e0=m[p+q.length-1]+1,a=Math.max(0,s0-70),b=Math.min(raw.length,e0+110),k=SB.k[r[0]];
    return `<div class="varga"><div class="ref"><a href="#sb-a${k[0]}-k${k[1]}" data-bg="${r[0]}" data-f="b-${k[0]}-${k[1]}-${r[1]}">${r[2]}</a></div><div class="bh ab">${a?'…':''}${esc(raw.slice(a,s0))}<mark>${esc(raw.slice(s0,e0))}</mark>${esc(raw.slice(e0,b))}${b<raw.length?'…':''}</div></div>`}).join('');
}

/* ---- Kramapatha ---- */
let KRD=null,KRIDX=null;const VOFF=[];{let o=0;A.forEach(x=>{VOFF.push(o);o+=x[2].length})}
async function loadKr(){
  if(KRD)return KRD;
  if(!document.body.classList.contains('gs'))out.innerHTML='<div class="note">क्रमपाठः आनीयते…</div>';
  try{const bin=Uint8Array.from(atob((await window.need('kr')).textContent),c=>c.charCodeAt(0));
    const st=new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
    KRD=JSON.parse(await new Response(st).text())}
  catch(err){if(document.body.classList.contains('gs'))throw err;out.innerHTML='<div class="note">Could not load the Kramapatha in this browser ('+esc(String(err))+').</div>';throw err}
  return KRD}
function vgHtml(vg,i,n){
  if(T!==10)return vg.map(m=>mhead(m)+`<div class="mantra">${esc(fmt(m))}</div>`).join('');
  const raw=KRD[VOFF[i]+n],ch=raw?raw.split('\n'):[],hv=vg.map(m=>m[3].split('/').length);
  if(ch.length&&ch.length===hv.reduce((a,b)=>a+b,0)){let p=0;
    return vg.map((m,k)=>{const t=ch.slice(p,p+hv[k]).join(' / ');p+=hv[k];return mhead(m)+`<div class="mantra kr">${esc(t+' ॥ '+m[2]+' ॥')}</div>`}).join('')}
  const lab=vg[0][0]+'.'+vg[0][1]+'.'+vg[0][2]+(vg.length>1?'–'+vg[vg.length-1][2]:'');
  return vg.map(m=>mhead(m)).join('')+`<div class="sc"><b>${lab}</b> क्रमपाठः · सम्पूर्णवर्गः (मन्त्रविभागः अनुपलब्धः)</div>`+
    (ch.length?ch.map(c=>`<div class="mantra kr">${esc(c)} ॥</div>`).join(''):`<div class="note">(क्रमपाठः पूर्ववर्गे अन्तर्भूतः)</div>`)}
function krSearch(){
  if(!KRD){loadKr().then(krSearch).catch(()=>{});return}
  const q=sbNorm($('q').value)[0];
  if(!q){show(cur);return}
  if(!KRIDX){KRIDX=[];A.forEach((x,i)=>x[2].forEach((vg,n)=>{const raw=(KRD[VOFF[i]+n]||'').split('\n').join(' ॥ ');if(!raw)return;const [c,m]=sbNorm(raw);KRIDX.push([i,n,raw,c,m])}))}
  const hits=[];
  for(const r of KRIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">क्रमपाठ · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const raw=r[2],m=r[4],s0=m[p],e0=m[p+q.length-1]+1,a=Math.max(0,s0-70),b=Math.min(raw.length,e0+110),x=A[r[0]],vg=x[2][r[1]];
    return `<div class="varga"><div class="ref"><a href="#krama-a${x[0]}-d${x[1]}" data-i="${r[0]}">अष्टक ${x[0]} · अध्याय ${x[1]} · वर्ग ${r[1]+1}</a><small>${vg[0][0]}.${vg[0][1]}.${vg[0][2]}</small></div><div class="mantra kr">${a?'…':''}${esc(raw.slice(a,s0))}<mark>${esc(raw.slice(s0,e0))}</mark>${esc(raw.slice(e0,b))}${b<raw.length?'…':''}</div></div>`}).join('');
}

/* ---- site-wide search ---- */
const gsE={};let gsTok=0,gsQ='';
const gsC=t=>{let c='';for(let i=0;i<t.length;i++){const ch=t[i];if(SBSKIP.test(ch))continue;c+=ch==='ँ'?'ं':ch}return c};
const GSN={3:'संहिता',4:'पदपाठः',10:'क्रमपाठः',6:'ऐतरेयब्राह्मणम्',8:'ऐतरेयारण्यकम्',5:'संहिताभाष्यम्',9:'ऐतरेयब्राह्मणभाष्यम्',7:'ऐतरेयोपनिषद्भाष्यम्',11:'ऋग्वेदप्रातिशाख्यम्'};
const GSO=[3,4,10,6,8,11,5,9,7];
const gsAdd=(r,raw,label,attrs,href,cls)=>r.push({c:gsC(raw),raw,label,attrs,href,cls:cls||'bh ab'});
async function gsBuild(t){
  if(gsE[t])return gsE[t];const r=[];
  if(t===3||t===4){A.forEach((x,i)=>x[2].forEach(vg=>vg.forEach(m=>gsAdd(r,m[t===3?3:4],`अष्टक ${x[0]} · अध्याय ${x[1]} · ${m[0]}.${m[1]}.${m[2]}`,`data-gt="${t}:${i}"`,`#${t===3?'sam':'pada'}-a${x[0]}-d${x[1]}`,'mantra'))))}
  else if(t===10){await loadKr();A.forEach((x,i)=>x[2].forEach((vg,n)=>{const raw=(KRD[VOFF[i]+n]||'').split('\n').join(' ॥ ');if(raw)gsAdd(r,raw,`अष्टक ${x[0]} · अध्याय ${x[1]} · वर्ग ${n+1} · ${vg[0][0]}.${vg[0][1]}.${vg[0][2]}`,`data-gt="10:${i}"`,`#krama-a${x[0]}-d${x[1]}`,'mantra kr')}))}
  else if(t===6){AB.adh.forEach((a,i)=>a[4].forEach((k,j)=>gsAdd(r,k[1],`अध्याय ${a[1]} · खण्ड ${j+a[2]}`,`data-ag="${i}" data-f="k-${a[1]}-${k[0]}"`,`#ab-a${a[1]}`)))}
  else if(t===8){if(AA.intro.length)gsAdd(r,AA.intro.join(' '),'शान्तिपाठः','data-gg="0" data-f="aa-0"','#aa-'+AAP[0].a+'-'+AAP[0].b);AAP.forEach((pg,i)=>pg.s.forEach(x=>gsAdd(r,x[2].join(' '),x[0].join('.'),`data-gg="${i}" data-f="aa-${x[0].join('-')}"`,`#aa-${pg.a}-${pg.b}`)))}
  else if(t===7){UP.forEach((k,i)=>{const {bl,intro}=upBlocks(k);
    if(intro.length)gsAdd(r,intro.join(' '),`अध्याय ${k.ch} · खण्ड ${i+1} · उपोद्घात`,`data-ug="${i}" data-f="u-${i+1}-0"`,`#up-k${i+1}`);
    bl.forEach(b=>gsAdd(r,b.m.map(x=>x[1]).join(' ')+' '+b.b.join(' '),`अध्याय ${k.ch} · खण्ड ${i+1} · ${upLabel(b.m)}`,`data-ug="${i}" data-f="u-${i+1}-${b.m[0][2]}"`,`#up-k${i+1}`))})}
  else if(t===5){await loadSay();SL.forEach((p,i)=>{const e=SAY[p[0]][p[1]],h=`#say-m${p[0]}-s${p[1]}`;
    if(e[0])gsAdd(r,e[0],`${p[0]}.${p[1]} · सूक्तोपोद्घात`,`data-sg="${i}" data-f="g-${p[0]}-${p[1]}-0"`,h);
    e[1].forEach(g=>gsAdd(r,g[1],glabel(p[0],p[1],g[0]),`data-sg="${i}" data-f="g-${p[0]}-${p[1]}-${g[0][0]}"`,h))})}
  else if(t===9){SB.k.forEach((k,i)=>sbGroups(k).forEach((g,gi)=>gsAdd(r,g.m.filter(Boolean).concat(g.b).join(' ¶ '),`अध्याय ${k[0]} · खण्ड ${k[1]}`,`data-bg="${i}" data-f="b-${k[0]}-${k[1]}-${gi}"`,`#sb-a${k[0]}-k${k[1]}`)))}
  else if(t===11){PR.p.forEach((p,i)=>p[2].forEach((b,bi)=>gsAdd(r,b.join(' / '),p[0],`data-pg="${i}" data-f="pr-${i+1}-${bi}"`,`#pr-${i+1}`)))}
  return gsE[t]=r}
const snip=(raw,p,ql)=>{const [s0,e0]=gsLoc(raw,p,ql),a=Math.max(0,s0-70),b=Math.min(raw.length,e0+110);
  return `${a?'…':''}${esc(raw.slice(a,s0))}<mark>${esc(raw.slice(s0,e0))}</mark>${esc(raw.slice(e0,b))}${b<raw.length?'…':''}`};
function gsLoc(raw,p,ql){let k=0,s0=0,e0=raw.length;for(let i=0;i<raw.length;i++){if(SBSKIP.test(raw[i]))continue;if(k===p)s0=i;k++;if(k===p+ql){e0=i+1;break}}return [s0,e0]}
const gsCard=(e,p,ql)=>`<div class="varga"><div class="ref"><a href="${e.href}" ${e.attrs}>${e.label}</a></div><div class="${e.cls}">${snip(e.raw,p,ql)}</div></div>`;
// adds the next 100 results of one text, without leaving the search page
function gsMore(link){
  const t=+link.dataset.gs,q=gsC(gsQ),sec=link.closest('section'),done=sec.querySelectorAll('.varga').length;
  const all=[];for(const e of gsE[t]){const p=e.c.indexOf(q);if(p>=0)all.push([e,p])}
  link.insertAdjacentHTML('beforebegin',all.slice(done,done+100).map(([e,p])=>gsCard(e,p,q.length)).join(''));
  const left=all.length-sec.querySelectorAll('.varga').length;
  if(left>0)link.textContent=`अधिकाः परिणामाः (${left}) →`;else link.remove()}
async function gsRun(qraw){
  const tok=++gsTok,box=$('gres');if(!box)return;gsQ=qraw;
  const q=gsC(qraw);
  if(!q){box.innerHTML='';return}
  box.innerHTML='';let any=0;
  for(const t of GSO){
    if(!gsE[t]){const w=document.createElement('div');w.className='note';w.textContent=GSN[t]+' …';box.appendChild(w);await new Promise(r=>setTimeout(r,20));if(tok!==gsTok)return;
      try{await gsBuild(t)}catch(e){w.remove();continue}
      w.remove()}
    if(tok!==gsTok)return;
    const hits=[];let n=0;
    for(const e of gsE[t]){const p=e.c.indexOf(q);if(p>=0){n++;if(hits.length<8)hits.push([e,p])}}
    if(!n)continue;any+=n;
    let h=`<section class="sec"><h3>${GSN[t]}<small>${n} परिणामाः</small></h3>`;
    h+=hits.map(([e,p])=>gsCard(e,p,q.length)).join('');
    if(n>hits.length)h+=`<a class="lk more" href="#" data-gs="${t}">सर्वे ${n} परिणामाः →</a>`;
    box.insertAdjacentHTML('beforeend',h+'</section>')}
  if(!any)box.innerHTML='<div class="note">न किमपि लब्धम्</div>'}
function showGs(q,push){
  T=null;document.body.classList.remove('pr','mv','gs','sb','say','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('home','gs');
  out.innerHTML=`<div class="homebox"><h2>अन्वेषणम्</h2><div class="gsbar"><input id="gq" type="search" aria-label="अन्वेषणम्" placeholder="अन्वेषणम् (देवनागर्याम्)…" autocomplete="off"><button id="gsb">अन्वेषणम्</button></div><div id="gres" class="gsres"></div></div>`;
  const gq=$('gq');gq.value=q||gsQ||'';let tm2;
  gq.oninput=()=>{clearTimeout(tm2);tm2=setTimeout(()=>gsRun(gq.value),400)};
  gq.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(tm2);gsRun(gq.value)}};
  $('gsb').onclick=()=>gsRun(gq.value);
  window.scrollTo(0,0);if(push!==false)nav('#search');
  gq.focus();if(gq.value)gsRun(gq.value)}
out.addEventListener('click',e=>{
  const g=e.target.closest('[data-gt]');if(g){e.preventDefault();const [t,i]=g.dataset.gt.split(':');T=+t;$('q').value='';show(+i);return}
  const m=e.target.closest('[data-gs]');if(m){e.preventDefault();gsMore(m);return}
  if(e.target.closest('[data-gso]')){e.preventDefault();showGs()}});
$('gs').onclick=()=>showGs();

/* ---- Rigveda Pratishakhya (patala-wise) ---- */
const PR=JSON.parse($('pr').textContent);
const PRRE=/^#pr-(\d+)$/;let prc=0,PRIDX=null;
$('pp').innerHTML=PR.p.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('');
function showPr(i,push,focus){
  prc=i;const p=PR.p[i];T=null;
  document.body.classList.remove('pr','mv','gs','sb','home','say','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('pr');
  $('pp').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-pg="${i-1}">← पूर्वम्</button><h2>ऋग्वेदप्रातिशाख्यम्<small>${p[0]} · ${p[1]}</small></h2><button ${i>=PR.p.length-1?'disabled':''} data-pg="${i+1}">अग्रिमम् →</button></div>`;
  h+=`<div class="varga">`+p[2].map((b,bi)=>`<div class="pv" id="pr-${i+1}-${bi}">${b.map(esc).join('<br>')}</div>`).join('')+`</div>`;
  p[3].forEach(t=>{h+=`<div class="note">${esc(t)}</div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)nav('#pr-'+(i+1));
}
function openPr(n,push,focus){let i=n-1;if(!(i>=0&&i<PR.p.length))i=0;showPr(i,push,focus)}
$('pp').onchange=()=>showPr(+$('pp').value,true);
function prSearch(){
  const q=sbNorm($('q').value)[0];
  if(!q){showPr(prc);return}
  if(!PRIDX){PRIDX=[];PR.p.forEach((p,i)=>p[2].forEach((b,bi)=>{const raw=b.join(' / '),[c,m]=sbNorm(raw);PRIDX.push([i,bi,raw,c,m])}))}
  const hits=[];
  for(const r of PRIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">ऋग्वेदप्रातिशाख्यम् · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const raw=r[2],m=r[4],s0=m[p],e0=m[p+q.length-1]+1,a=Math.max(0,s0-70),b=Math.min(raw.length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#pr-${r[0]+1}" data-pg="${r[0]}" data-f="pr-${r[0]+1}-${r[1]}">${PR.p[r[0]][0]}</a></div><div class="bh ab">${a?'…':''}${esc(raw.slice(a,s0))}<mark>${esc(raw.slice(s0,e0))}</mark>${esc(raw.slice(e0,b))}${b<raw.length?'…':''}</div></div>`}).join('');
}

/* ---- Mantra view: every layer of a mantra together ---- */
const MVRE=/^#mv-m(\d+)-s(\d+)$/;let mvc=0,MVM=null;
const SKL=[];A.forEach(x=>x[2].forEach(vg=>vg.forEach(m=>{const l=SKL[SKL.length-1];if(!l||l[0]!==m[0]||l[1]!==m[1])SKL.push([m[0],m[1]])})));
$('vm').innerHTML=[...new Set(SKL.map(p=>p[0]))].map(m=>`<option value="${m}">मण्डल ${m}</option>`).join('');
const fillV=m=>{$('vs').innerHTML=SKL.filter(p=>p[0]==m).map(p=>`<option value="${p[1]}">सूक्त ${p[1]}</option>`).join('')};
function mvMap(){if(MVM)return MVM;MVM={};A.forEach((x,ai)=>x[2].forEach((vg,vi)=>vg.forEach((m,k)=>{MVM[m[0]+'.'+m[1]+'.'+m[2]]=[ai,vi,k,vg,m]})));return MVM}
(PREF.get('mvh')||'').split('').forEach(k=>out.classList.add('hide-'+k));
const MVL=[['s','संहिता'],['p','पदपाठः'],['k','क्रमपाठः'],['b','भाष्यम्']];
function mvKr(ent,n,shown){
  const [ai,vi,k,vg]=ent,raw=KRD[VOFF[ai]+vi];
  if(!raw)return `<div class="note">(क्रमपाठः स्रोते नास्ति)</div>`;
  const ch=raw.split('\n'),hv=vg.map(m=>m[3].split('/').length);
  if(ch.length===hv.reduce((a,b)=>a+b,0)){const p=hv.slice(0,k).reduce((a,b)=>a+b,0);return `<div class="mantra kr">${esc(ch.slice(p,p+hv[k]).join(' / ')+' ॥ '+n+' ॥')}</div>`}
  const id=ai+'.'+vi;
  if(shown.has(id))return `<div class="note">(क्रमपाठः वर्गरूपेण उपरि दर्शितः)</div>`;
  shown.add(id);
  const lab=vg[0][0]+'.'+vg[0][1]+'.'+vg[0][2]+(vg.length>1?'–'+vg[vg.length-1][0]+'.'+vg[vg.length-1][1]+'.'+vg[vg.length-1][2]:'');
  return `<div class="sc"><b>${lab}</b> सम्पूर्णवर्गस्य क्रमपाठः (मन्त्रविभागः अनुपलब्धः)</div>`+ch.map(c=>`<div class="mantra kr">${esc(c)} ॥</div>`).join('')}
function showMv(i,push,focus){
  mvc=i;const [m,s]=SKL[i];T=null;const MP=mvMap(),e=(SAY[m]&&SAY[m][s])||[null,[]];
  document.body.classList.remove('pr','mv','gs','sb','home','say','ab','up','aa','sv','tt','av','ky','md','pp','um');document.body.classList.add('mv');
  $('vm').value=m;fillV(m);$('vs').value=s;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-vg="${i-1}">← पूर्वम्</button><h2>मन्त्रदर्शनम्<small>मण्डल ${m} · सूक्त ${s}</small></h2><button ${i>=SKL.length-1?'disabled':''} data-vg="${i+1}">अग्रिमम् →</button></div>`;
  const hid=(PREF.get('mvh')||'');
  h+=`<div class="mvt">`+MVL.map(([k,n])=>`<label><input type="checkbox" data-ly="${k}" ${hid.includes(k)?'':'checked'}> ${n}</label>`).join('')+`</div>`;
  if(e[0])h+=`<div class="varga ly-b"><div class="lb">सूक्तोपोद्घातः · संहिताभाष्यम्</div><div class="bh">${para(e[0])}</div></div>`;
  const ns=SUKM2(m,s),shown=new Set();
  ns.forEach(n=>{
    const ent=MP[m+'.'+s+'.'+n];if(!ent)return;const x=ent[4],ai=ent[0];
    const lnk=`<span class="mvk"><a href="#sam-a${A[ai][0]}-d${A[ai][1]}">संहिता</a><a href="#pada-a${A[ai][0]}-d${A[ai][1]}">पदपाठः</a><a href="#krama-a${A[ai][0]}-d${A[ai][1]}">क्रमपाठः</a><a href="#say-m${m}-s${s}">भाष्यम्</a></span>`;
    const g=e[1].find(g=>g[0].includes(n));let bh;
    if(!g)bh=`<div class="note">(भाष्यं नास्ति)</div>`;
    else if(g[0][0]===n)bh=`<div class="lb">संहिताभाष्यम् · ${glabel(m,s,g[0])}</div><div class="bh">${para(g[1])}</div>`;
    else bh=`<div class="note">(भाष्यम् — ${glabel(m,s,g[0])} इत्यत्र एकत्र)</div>`;
    h+=`<div class="varga" id="mv-${n}"><div class="sh"><b>${m}.${s}.${n}</b>${rdh(m,s,n)}${lnk}</div>`+
      `<div class="ly-s"><div class="lb">संहिता</div><div class="mantra">${esc(x[3]+' ॥ '+n+' ॥')}</div></div>`+
      `<div class="ly-p"><div class="lb">पदपाठः</div><div class="mantra pd">${esc(x[4]+' ॥ '+n+' ॥')}</div></div>`+
      `<div class="ly-k"><div class="lb">क्रमपाठः</div>${mvKr(ent,n,shown)}</div>`+
      `<div class="ly-b bhw">${bh}</div></div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)nav('#mv-m'+m+'-s'+s);
}
const SUKM2=(m,s)=>{const r=[];A.forEach(x=>x[2].forEach(vg=>vg.forEach(q=>{if(q[0]==m&&q[1]==s)r.push(q[2])})));return r};
async function openMv(m,s,push,focus){
  if(!KRD||!SAY){out.innerHTML='<div class="note">मन्त्रदर्शनम् आनीयते…</div>';
    try{await Promise.all([loadKr(),loadSay()])}catch(err){out.innerHTML='<div class="note">Could not load ('+esc(String(err))+').</div>';return}}
  let i=SKL.findIndex(p=>p[0]==m&&p[1]==s);if(i<0)i=0;showMv(i,push,focus)}
const openMvI=(i,push,focus)=>openMv(SKL[i][0],SKL[i][1],push,focus);
$('vm').onchange=()=>openMv(+$('vm').value,SKL.find(p=>p[0]==$('vm').value)[1],true);
$('vs').onchange=()=>openMv(+$('vm').value,+$('vs').value,true);
out.addEventListener('change',e=>{const c=e.target.closest('[data-ly]');if(!c)return;
  out.classList.toggle('hide-'+c.dataset.ly,!c.checked);
  PREF.set('mvh',MVL.map(x=>x[0]).filter(k=>out.classList.contains('hide-'+k)).join(''))});

/* ---- Samaveda (Kauthuma Samhita, accented, VijayaDV font) ---- */
const SVD=JSON.parse($('svj').textContent);
const SVRE=/^#sv-(\d+)-(\d+)-(\d+)$/;let svc_=0,SVIDX=null;
const SVACC=/[\ue300-\ue3ff]/g;
const svPlain=t=>t.replace(SVACC,'').replace(/\s+/g,' ').trim();
const MODES=['pr','mv','gs','sb','home','say','ab','up','aa','sv','tt','av','ky','md','pp','um'];
const setMode=m=>{document.body.classList.remove(...MODES);document.body.classList.add(m)};
$('sva').innerHTML=uniq(SVD.map(s=>s[0])).map(a=>`<option value="${a}">${esc(SVD.find(s=>s[0]==a)[1])}</option>`).join('');
function svFill(i){
  const x=SVD[i];
  $('sva').value=x[0];
  $('svp').innerHTML=uniq(SVD.filter(s=>s[0]==x[0]).map(s=>s[2])).map(p=>`<option value="${p}">${esc(SVD.find(s=>s[0]==x[0]&&s[2]==p)[3])}</option>`).join('');
  $('svp').value=x[2];
  $('svs').innerHTML=SVD.map((s,j)=>[s,j]).filter(([s])=>s[0]==x[0]&&s[2]==x[2]).map(([s,j])=>`<option value="${j}">${esc(s[5])}</option>`).join('');
  $('svs').value=i}
function showSv(i,push,focus){
  svc_=i;const x=SVD[i];T=null;setMode('sv');svFill(i);
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-sv="${i-1}">← पूर्वम्</button><h2>कौथुमसंहिता<small>${esc(x[1])} · ${esc(x[3])} · ${esc(x[5])}</small></h2><button ${i>=SVD.length-1?'disabled':''} data-sv="${i+1}">अग्रिमम् →</button></div>`;
  const meta=[['ऋषिः',x[6]],['देवता',x[7]],['छन्दः',x[8]]].filter(a=>a[1]);
  if(meta.length)h+=`<div class="sh">${meta.map(a=>`<span><i>${a[0]}</i>${esc(a[1])}</span>`).join('')}</div>`;
  x[9].forEach(m=>{
    h+=`<div class="varga" id="sv-${x[0]}-${x[2]}-${x[4]}-${m[0]}"><div class="ref"><b>${x[0]}.${x[2]}.${x[4]}.${m[0]}</b></div><div class="mantra svf">${esc(m[1])}</div></div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#sv-'+x[0]+'-'+x[2]+'-'+x[4])}catch(_){}
}
$('sva').onchange=()=>showSv(SVD.findIndex(s=>s[0]==$('sva').value),true);
$('svp').onchange=()=>showSv(SVD.findIndex(s=>s[0]==$('sva').value&&s[2]==$('svp').value),true);
$('svs').onchange=()=>showSv(+$('svs').value,true);
function svSearch(){
  const q=gsC(svPlain($('q').value));
  if(!q){showSv(svc_);return}
  if(!SVIDX){SVIDX=[];SVD.forEach((s,i)=>s[9].forEach(m=>{const raw=svPlain(m[1]);SVIDX.push([i,m[0],raw,gsC(raw)])}))}
  const hits=[];
  for(const r of SVIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">कौथुमसंहिता · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const s=SVD[r[0]],[s0,e0]=gsLoc(r[2],p,q.length),a=Math.max(0,s0-70),b=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#sv-${s[0]}-${s[2]}-${s[4]}" data-sv="${r[0]}" data-f="sv-${s[0]}-${s[2]}-${s[4]}-${r[1]}">${esc(s[1])} · ${esc(s[3])} · ${esc(s[5])} · ${r[1]}</a></div><div class="mantra">${a?'…':''}${esc(r[2].slice(a,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,b))}${b<r[2].length?'…':''}</div></div>`}).join('');
}

/* ---- Taittiriya shakha (Krishna Yajurveda) ---- */
let TTD=null,ttCat='sam',ttI=0;
const TTC=[['sam','संहिता'],['pada','पदपाठः'],['krama','क्रमपाठः'],['br','ब्राह्मणम्'],['kath','काठकम्'],['ar','आरण्यकम्'],['ek','एकाग्निकाण्डम्'],['suk','सूक्तानि']];
const TTN=Object.fromEntries(TTC);
const TTRE=/^#tt-(\w+)-(\d+)$/;
$('tc').innerHTML=TTC.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('');
async function loadTt(){
  if(TTD)return TTD;
  if(!document.body.classList.contains('gs'))out.innerHTML='<div class="note">तैत्तिरीयशाखा आनीयते…</div>';
  const bin=Uint8Array.from(atob((await window.need('ttz')).textContent),c=>c.charCodeAt(0));
  const st=new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
  TTD=JSON.parse(await new Response(st).text());
  return TTD}
const ttPlain=l=>l.replace(/⟦[^⟧]*⟧/g,'').replace(/[‹›]/g,'');
const ttFmt=l=>esc(l).replace(/⟦([^⟧]*)⟧/g,'<sup class="mk">$1</sup>').replace(/‹([^›]*)›/g,'<span class="pk">($1)</span>');
const ttSv=/[\u0951\u0952\u1CD0-\u1CFF]/;
function ttBody(cat,lines){
  let h='',an=0;
  lines.forEach((l,k)=>{
    if(cat==='sam'&&l[0]==='‹'){h+=`<div class="varga" id="tt-${k}"><div class="lb">अनुवाकसूचिः</div><div class="mantra pd">${ttFmt(l)}</div></div>`;return}
    if(!ttSv.test(l)){h+=`<div class="ttn" id="tt-${k}">${esc(l)}</div>`;return}
    an++;
    h+=`<div class="varga" id="tt-${k}">${cat==='sam'?`<div class="ref"><b>अनुवाकः ${an}</b></div>`:''}<div class="mantra">${ttFmt(l)}</div></div>`});
  return h}
function showTt(cat,i,push,focus){
  const D=TTD[cat];if(i<0||i>=D.t.length)i=0;
  ttCat=cat;ttI=i;T=null;setMode('tt');
  $('tc').value=cat;
  $('ts').innerHTML=D.t.map((t,j)=>`<option value="${j}">${esc(t)}</option>`).join('');$('ts').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-tt="${cat}:${i-1}">← पूर्वम्</button><h2>तैत्तिरीयशाखा<small>${TTN[cat]} · ${esc(D.t[i])}</small></h2><button ${i>=D.t.length-1?'disabled':''} data-tt="${cat}:${i+1}">अग्रिमम् →</button></div>`;
  h+=ttBody(cat,D.l[i]);
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#tt-'+cat+'-'+(i+1))}catch(_){}
}
async function openTt(cat,i,push,focus){
  try{await loadTt()}catch(err){out.innerHTML='<div class="note">Could not load the Taittiriya texts in this browser ('+esc(String(err))+').</div>';return}
  showTt(cat,i,push,focus)}
$('tc').onchange=()=>{const c=$('tc').value,tri=['sam','pada','krama'];openTt(c,tri.includes(c)&&tri.includes(ttCat)?ttI:0,true)};
$('ts').onchange=()=>openTt(ttCat,+$('ts').value,true);
function ttSearch(){
  const q=gsC(ttPlain($('q').value));
  if(!q){showTt(ttCat,ttI);return}
  const D=TTD[ttCat],hits=[];
  outer:for(let i=0;i<D.l.length;i++)for(let k=0;k<D.l[i].length;k++){
    const raw=ttPlain(D.l[i][k]),p=gsC(raw).indexOf(q);
    if(p>=0){hits.push([i,k,raw,p]);if(hits.length>=100)break outer}}
  out.innerHTML=`<div class="note">${TTN[ttCat]} · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([i,k,raw,p])=>{
    const [s0,e0]=gsLoc(raw,p,q.length),a=Math.max(0,s0-70),b=Math.min(raw.length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#tt-${ttCat}-${i+1}" data-tt="${ttCat}:${i}" data-f="tt-${k}">${esc(D.t[i])}</a></div><div class="mantra">${a?'…':''}${esc(raw.slice(a,s0))}<mark>${esc(raw.slice(s0,e0))}</mark>${esc(raw.slice(e0,b))}${b<raw.length?'…':''}</div></div>`}).join('');
}


/* ---- Atharvaveda (Shaunaka Samhita) ---- */
const AVD=JSON.parse($('avj').textContent);
const AVRE=/^#av-(\d+)-(\d+)$/;let avc=0;
const avKand=uniq(AVD.map(s=>s[0]));
$('avk').innerHTML=avKand.map(k=>`<option value="${k}">काण्डम् ${k}</option>`).join('');
const avTitle=s=>s[0]===11?'सूक्ताः १–१०':'सूक्तम् '+s[1];
const avFmt=v=>esc(v).split('\n').map(l=>l.replace(/।।/g,'॥').replace(/([\[{][^\]}]*[\]}])/g,'<span class="pk">$1</span>')).join('<br>');
const avPlain=v=>v.replace(/\n/g,' ').replace(/।।/g,'॥').replace(/[\[{][^\]}]*[\]}]/g,'').replace(/\s+/g,' ').trim();
let AVIDX=null;
function showAv(i,push,focus){
  avc=i;const x=AVD[i];T=null;setMode('av');
  $('avk').value=x[0];
  $('avs').innerHTML=AVD.map((s,j)=>[s,j]).filter(([s])=>s[0]===x[0]).map(([s,j])=>`<option value="${j}">${avTitle(s)}</option>`).join('');$('avs').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-av="${i-1}">← पूर्वम्</button><h2>शौनकसंहिता<small>काण्डम् ${x[0]} · ${avTitle(x)}</small></h2><button ${i>=AVD.length-1?'disabled':''} data-av="${i+1}">अग्रिमम् →</button></div>`;
  x[2].forEach((v,k)=>{h+=`<div class="varga" id="av-${i}-${k}"><div class="mantra">${avFmt(v)}</div></div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#av-'+x[0]+'-'+x[1])}catch(_){}
}
$('avk').onchange=()=>showAv(AVD.findIndex(s=>s[0]==$('avk').value),true);
$('avs').onchange=()=>showAv(+$('avs').value,true);
function avSearch(){
  const q=gsC($('q').value);
  if(!q){showAv(avc);return}
  if(!AVIDX){AVIDX=[];AVD.forEach((s,i)=>s[2].forEach((v,k)=>{const raw=avPlain(v);AVIDX.push([i,k,raw,gsC(raw)])}))}
  const hits=[];
  for(const r of AVIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">शौनकसंहिता · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const s=AVD[r[0]],[s0,e0]=gsLoc(r[2],p,q.length),a=Math.max(0,s0-70),b=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#av-${s[0]}-${s[1]}" data-av="${r[0]}" data-f="av-${r[0]}-${r[1]}">काण्डम् ${s[0]} · ${avTitle(s)}</a></div><div class="mantra">${a?'…':''}${esc(r[2].slice(a,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,b))}${b<r[2].length?'…':''}</div></div>`}).join('');
}


/* ---- Shukla Yajurveda: Kanva Samhita ---- */
const KVD=JSON.parse($('kvj').textContent);
const KVRE=/^#sy-(\d+)$/;let kvc=0,KVIDX=null;
$('kvs').innerHTML=KVD.map((a,i)=>`<option value="${i}">अध्यायः ${a[0]} · ${esc(a[1])}</option>`).join('');
const kvFmt=v=>esc(v).split('\n').join('<br>');
const kvPlain=v=>v.replace(/\n/g,' ').replace(/॥\s*[०-९]+\s*॥/g,'॥').replace(/\s+/g,' ').trim();
function showKv(i,push,focus){
  kvc=i;const a=KVD[i];T=null;setMode('ky');$('kvs').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-kv="${i-1}">← पूर्वम्</button><h2>काण्वसंहिता<small>अध्यायः ${a[0]}</small></h2><button ${i>=KVD.length-1?'disabled':''} data-kv="${i+1}">अग्रिमम् →</button></div>`;
  a[2].forEach((x,k)=>{
    if(Array.isArray(x))h+=`<div class="ttn">अनुवाकः ${esc(x[1])} समाप्तः · मन्त्राः ${esc(x[2])} · क्रमाङ्कः ${esc(x[3])}</div>`;
    else h+=`<div class="varga" id="kv-${i}-${k}"><div class="mantra">${kvFmt(x)}</div></div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#sy-'+a[0])}catch(_){}
}
$('kvs').onchange=()=>showKv(+$('kvs').value,true);
function kvSearch(){
  const q=gsC($('q').value);
  if(!q){showKv(kvc);return}
  if(!KVIDX){KVIDX=[];KVD.forEach((a,i)=>a[2].forEach((x,k)=>{if(!Array.isArray(x)){const raw=kvPlain(x);KVIDX.push([i,k,raw,gsC(raw)])}}))}
  const hits=[];
  for(const r of KVIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">काण्वसंहिता · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const a=KVD[r[0]],[s0,e0]=gsLoc(r[2],p,q.length),x=Math.max(0,s0-70),y=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#sy-${a[0]}" data-kv="${r[0]}" data-f="kv-${r[0]}-${r[1]}">अध्यायः ${a[0]}</a></div><div class="mantra">${x?'…':''}${esc(r[2].slice(x,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,y))}${y<r[2].length?'…':''}</div></div>`}).join('');
}


/* ---- Shukla Yajurveda: Madhyandina (Vajasaneyi) Samhita ---- */
const MDD=JSON.parse($('mdj').textContent);
const MDRE=/^#md-(\d+)$/;let mdc=0,MDIDX=null;
$('mds').innerHTML=MDD.map((a,i)=>`<option value="${i}">अध्यायः ${a[0]} · ${a[1].length}</option>`).join('');
function showMd(i,push,focus){
  mdc=i;const a=MDD[i];T=null;setMode('md');$('mds').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-md="${i-1}">← पूर्वम्</button><h2>माध्यन्दिनसंहिता<small>वाजसनेयिसंहिता · अध्यायः ${a[0]}</small></h2><button ${i>=MDD.length-1?'disabled':''} data-md="${i+1}">अग्रिमम् →</button></div>`;
  a[1].forEach(x=>{
    h+=`<div class="varga" id="md-${a[0]}-${x[0]}"><div class="ref"><b>${a[0]}.${x[0]}</b></div><div class="mantra">${esc(x[1])}</div>${x[2]?`<div class="ttn">${esc(x[2])}</div>`:''}</div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#md-'+a[0])}catch(_){}
}
$('mds').onchange=()=>showMd(+$('mds').value,true);
function mdSearch(){
  const q=gsC($('q').value);
  if(!q){showMd(mdc);return}
  if(!MDIDX){MDIDX=[];MDD.forEach((a,i)=>a[1].forEach(x=>MDIDX.push([i,x[0],x[1],gsC(x[1])])))}
  const hits=[];
  for(const r of MDIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">माध्यन्दिनसंहिता · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const a=MDD[r[0]],[s0,e0]=gsLoc(r[2],p,q.length),x=Math.max(0,s0-70),y=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#md-${a[0]}" data-md="${r[0]}" data-f="md-${a[0]}-${r[1]}">${a[0]}.${r[1]}</a></div><div class="mantra">${x?'…':''}${esc(r[2].slice(x,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,y))}${y<r[2].length?'…':''}</div></div>`}).join('');
}


/* ---- Atharvaveda: Paippalada Samhita ---- */
const PPD=JSON.parse($('ppj').textContent);
const PPRE=/^#pp-(\d+)-(\d+)$/;let ppc=0,PPIDX=null;
$('ppk').innerHTML=uniq(PPD.map(s=>s[0])).map(k=>`<option value="${k}">काण्डम् ${k}</option>`).join('');
const ppFmt=v=>esc(v).split('\n').map(l=>l.replace(/‹([^›]*)›/g,'<span class="pk">($1)</span>')).join('<br>');
const ppPlain=v=>v.replace(/‹[^›]*›/g,'').replace(/\n/g,' ').replace(/\s+/g,' ').trim();
function showPp(i,push,focus){
  ppc=i;const x=PPD[i];T=null;setMode('pp');
  $('ppk').value=x[0];
  $('pps').innerHTML=PPD.map((s,j)=>[s,j]).filter(([s])=>s[0]===x[0]).map(([s,j])=>`<option value="${j}">सूक्तम् ${s[1]}${s[2]?' · '+esc(s[2]):''}</option>`).join('');$('pps').value=i;
  let h=`<div class="hd"><button ${i<1?'disabled':''} data-pp="${i-1}">← पूर्वम्</button><h2>पैप्पलादसंहिता<small>काण्डम् ${x[0]} · सूक्तम् ${x[1]}</small></h2><button ${i>=PPD.length-1?'disabled':''} data-pp="${i+1}">अग्रिमम् →</button></div>`;
  x[3].forEach((v,k)=>{
    if(v[0]==='#')h+=`<div class="ttn">${esc(v[1])}</div>`;
    else h+=`<div class="varga" id="pp-${i}-${k}">${v[0]?`<div class="ref"><b>${x[0]}.${x[1]}.${v[0]}</b></div>`:''}<div class="mantra">${ppFmt(v[1])}</div>${v[2]?`<div class="ttn">${esc(v[2])}</div>`:''}</div>`});
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t)t.scrollIntoView();else window.scrollTo(0,0);
  if(push!==false)try{nav('#pp-'+x[0]+'-'+x[1])}catch(_){}
}
$('ppk').onchange=()=>showPp(PPD.findIndex(s=>s[0]==$('ppk').value),true);
$('pps').onchange=()=>showPp(+$('pps').value,true);
function ppSearch(){
  const q=gsC($('q').value);
  if(!q){showPp(ppc);return}
  if(!PPIDX){PPIDX=[];PPD.forEach((s,i)=>s[3].forEach((v,k)=>{if(v[0]!=='#'){const raw=ppPlain(v[1]);PPIDX.push([i,k,raw,gsC(raw),v[0]])}}))}
  const hits=[];
  for(const r of PPIDX){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">पैप्पलादसंहिता · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const s=PPD[r[0]],[s0,e0]=gsLoc(r[2],p,q.length),a=Math.max(0,s0-70),b=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#pp-${s[0]}-${s[1]}" data-pp="${r[0]}" data-f="pp-${r[0]}-${r[1]}">${s[0]}.${s[1]}${r[4]?'.'+r[4]:''}</a></div><div class="mantra">${a?'…':''}${esc(r[2].slice(a,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,b))}${b<r[2].length?'…':''}</div></div>`}).join('');
}


/* ---- Upanishads (mula text, 108 in Muktika order) ---- */
let UMD=null,UMF=[],UMS=[],umc=0,UMIDX={};
const UMRE=/^#um-([\w-]+)-(\d+)$/;
const UMVEDA=['Rigveda','Samaveda','Shukla Yajurveda','Krishna Yajurveda','Atharvaveda'];
const UMVN={'Rigveda':'ऋग्वेदः','Samaveda':'सामवेदः','Shukla Yajurveda':'शुक्लयजुर्वेदः','Krishna Yajurveda':'कृष्णयजुर्वेदः','Atharvaveda':'अथर्ववेदः'};
async function loadUm(){
  if(UMD)return UMD;
  if(!document.body.classList.contains('gs'))out.innerHTML='<div class="note">उपनिषदः आनीयन्ते…</div>';
  const bin=Uint8Array.from(atob((await window.need('umz')).textContent),c=>c.charCodeAt(0));
  const st=new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
  UMD=JSON.parse(await new Response(st).text());
  UMD.forEach((w,wi)=>{UMS[wi]=UMF.length;w[8].forEach((p,pi)=>UMF.push([wi,pi]))});
  $('umw').innerHTML=UMVEDA.map(v=>`<optgroup label="${UMVN[v]}">`+UMD.map((w,i)=>[w,i]).filter(([w])=>w[4]===v).map(([w,i])=>`<option value="${i}">${w[0]}. ${esc(w[3])} · ${esc(w[2])}</option>`).join('')+'</optgroup>').join('');
  return UMD}
const umFmt=v=>esc(v).split('\n').join('<br>');
const umPlain=v=>v.replace(/\n/g,' ').replace(/\s+/g,' ').trim();
function showUm(f,push,focus){
  if(f<0||f>=UMF.length)f=0;
  umc=f;const [wi,pi]=UMF[f],w=UMD[wi],p=w[8][pi];T=null;setMode('um');
  $('umw').value=wi;
  const sel=$('ump');
  if(w[8].length>1){sel.innerHTML=w[8].map((q,j)=>`<option value="${UMS[wi]+j}">${esc(q[0])}</option>`).join('');sel.value=f;sel.style.display=''}
  else{sel.innerHTML='';sel.style.display='none'}
  let h=`<div class="hd"><button ${f<1?'disabled':''} data-un="${f-1}">← पूर्वम्</button><h2>${esc(w[3])}<small>${w[0]}. ${esc(w[2])} · ${UMVN[w[4]]}${w[8].length>1?' · '+esc(p[0]):''}</small></h2><button ${f>=UMF.length-1?'disabled':''} data-un="${f+1}">अग्रिमम् →</button></div>`;
  if(pi===0&&w[6])h+=`<details class="inv" id="um-${f}-s"><summary>शान्तिपाठः</summary><div class="mantra">${umFmt(w[6])}</div></details>`;
  if(pi===0&&w[5])h+=`<div class="ttn" id="um-${f}-h">${esc(w[5])}</div>`;
  if(p[1])h+=`<details class="inv" id="um-${f}-p"><summary>शान्तिपाठः</summary><div class="mantra">${umFmt(p[1])}</div></details>`;
  p[2].forEach((x,k)=>{h+=`<div class="varga" id="um-${f}-${k}">${x[0]?`<div class="ref"><b>${esc(x[0])}</b></div>`:''}<div class="mantra">${umFmt(x[1])}</div></div>`});
  if(pi===w[8].length-1&&w[7])h+=`<details class="inv" id="um-${f}-e"><summary>समाप्तिः</summary><div class="mantra">${umFmt(w[7])}</div></details>`;
  out.innerHTML=h;
  const t=focus&&document.getElementById(focus);if(t){if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView()}else window.scrollTo(0,0);
  if(push!==false)try{nav('#um-'+w[1]+'-'+(pi+1))}catch(_){}
}
async function openUm(f,push,focus){
  try{await loadUm()}catch(err){out.innerHTML='<div class="note">Could not load the Upanishads in this browser ('+esc(String(err))+').</div>';return}
  showUm(f,push,focus)}
async function openUmId(id,page,push,focus){
  await openUmQuiet();const wi=UMD.findIndex(w=>w[1]===id);
  showUm(wi<0?0:UMS[wi]+Math.min(Math.max(page||0,0),UMD[wi][8].length-1),push,focus)}
async function openUmQuiet(){try{await loadUm()}catch(err){out.innerHTML='<div class="note">Could not load the Upanishads in this browser ('+esc(String(err))+').</div>';throw err}}
$('umw').onchange=()=>openUm(UMS[+$('umw').value],true);
$('ump').onchange=()=>openUm(+$('ump').value,true);
function umTexts(wi){const w=UMD[wi],r=[];w[8].forEach((p,pi)=>{const f=UMS[wi]+pi;
    if(pi===0&&w[6])r.push([f,'s',umPlain(w[6]),'शान्तिपाठः']);
    if(pi===0&&w[5])r.push([f,'h',umPlain(w[5]),w[2]]);
    if(p[1])r.push([f,'p',umPlain(p[1]),'शान्तिपाठः']);
    p[2].forEach((x,k)=>r.push([f,k,umPlain(x[1]),x[0]]));
    if(pi===w[8].length-1&&w[7])r.push([f,'e',umPlain(w[7]),'समाप्तिः'])});return r}
function umSearch(){
  const q=gsC($('q').value);
  if(!q){showUm(umc);return}
  const [wi]=UMF[umc],w=UMD[wi];
  if(!UMIDX[wi])UMIDX[wi]=umTexts(wi).map(([f,k,raw,l])=>[f,k,raw,gsC(raw),l]);
  const hits=[];
  for(const r of UMIDX[wi]){const p=r[3].indexOf(q);if(p>=0){hits.push([r,p]);if(hits.length>=100)break}}
  out.innerHTML=`<div class="note">${esc(w[3])} · ${hits.length>=100?'प्रथमाः १०० परिणामाः':hits.length+' परिणामाः'}</div>`+hits.map(([r,p])=>{
    const [s0,e0]=gsLoc(r[2],p,q.length),a=Math.max(0,s0-70),b=Math.min(r[2].length,e0+110);
    return `<div class="varga"><div class="ref"><a href="#um-${w[1]}-${UMF[r[0]][1]+1}" data-un="${r[0]}" data-f="um-${r[0]}-${r[1]}">${esc(r[4]||w[2])}</a></div><div class="mantra">${a?'…':''}${esc(r[2].slice(a,s0))}<mark>${esc(r[2].slice(s0,e0))}</mark>${esc(r[2].slice(e0,b))}${b<r[2].length?'…':''}</div></div>`}).join('');
}


/* ---- Veda / shakha links for the principal Upanishads ---- */
const UMREL={
 isha:{v:'शुक्लयजुर्वेदः',s:'वाजसनेयिशाखा (काण्व · माध्यन्दिन)',loc:'वाजसनेयिसंहिता, अध्यायः ४०',e:'Shukla Yajurveda · Vajasaneyi shakha (Kanva and Madhyandina) · Samhita chapter 40',l:[['काण्वसंहिता · अध्यायः ४०','#sy-40'],['माध्यन्दिनसंहिता · अध्यायः ४०','#md-40'],['शुक्लयजुर्वेदः','#veda-sy']]},
 kena:{v:'सामवेदः',s:'तलवकार (जैमिनीय) शाखा',loc:'तलवकारोपनिषद्ब्राह्मणम् ४.१०–१३',e:'Samaveda · Talavakara (Jaiminiya) shakha',l:[['सामवेदः','#veda-sv']]},
 katha:{v:'कृष्णयजुर्वेदः',s:'काठकशाखा',loc:'काठकारण्यकम्',e:'Krishna Yajurveda · Kathaka shakha',l:[['कृष्णयजुर्वेदः','#veda-yv']]},
 prashna:{v:'अथर्ववेदः',s:'पैप्पलादशाखा',loc:'',e:'Atharvaveda · Paippalada shakha',l:[['पैप्पलादसंहिता','#pp-1-1'],['अथर्ववेदः','#veda-av']]},
 mundaka:{v:'अथर्ववेदः',s:'शौनकशाखा',loc:'',e:'Atharvaveda · Shaunaka shakha',l:[['शौनकसंहिता','#av-1-1'],['अथर्ववेदः','#veda-av']]},
 mandukya:{v:'अथर्ववेदः',s:'',loc:'',e:'Atharvaveda',l:[['शौनकसंहिता','#av-1-1'],['पैप्पलादसंहिता','#pp-1-1'],['अथर्ववेदः','#veda-av']]},
 taittiriya:{v:'कृष्णयजुर्वेदः',s:'तैत्तिरीयशाखा',loc:'तैत्तिरीयारण्यकम् ७–९',e:'Krishna Yajurveda · Taittiriya shakha · Taittiriya Aranyaka 7–9',l:[['शिक्षावल्ली · आरण्यकम् ७','#tt-ar-7'],['ब्रह्मानन्दवल्ली · ८','#tt-ar-8'],['भृगुवल्ली · ९','#tt-ar-9'],['तैत्तिरीयशाखा','#veda-yv']]},
 aitareya:{v:'ऋग्वेदः',s:'शाकलशाखा (ऐतरेयपरम्परा)',loc:'ऐतरेयारण्यकम् २.४–६',e:'Rigveda · Shakala shakha · Aitareya Aranyaka 2.4–6',l:[['ऐतरेयारण्यकम् २.४','#aa-2-4'],['ऐतरेयोपनिषद्भाष्यम्','#up-k1'],['ऋग्वेदः','#veda-rv']]},
 chandogya:{v:'सामवेदः',s:'कौथुम-राणायनीयपरम्परा',loc:'छान्दोग्यब्राह्मणम्',e:'Samaveda · Kauthuma–Ranayaniya tradition · Chandogya Brahmana',l:[['कौथुमसंहिता','#sv-1-1-1'],['सामवेदः','#veda-sv']]},
 brihadaranyaka:{v:'शुक्लयजुर्वेदः',s:'वाजसनेयिशाखा (काण्व · माध्यन्दिन)',loc:'शतपथब्राह्मणान्तर्गतम्',e:'Shukla Yajurveda · Vajasaneyi shakha · within the Shatapatha Brahmana',l:[['काण्वसंहिता','#sy-1'],['माध्यन्दिनसंहिता','#md-1'],['शुक्लयजुर्वेदः','#veda-sy']]},
 shvetashvatara:{v:'कृष्णयजुर्वेदः',s:'श्वेताश्वतरशाखा',loc:'',e:'Krishna Yajurveda · Shvetashvatara shakha',l:[['कृष्णयजुर्वेदः','#veda-yv']]}};
const relBox=id=>{const r=UMREL[id];if(!r)return '';
  return `<div class="rel"><div class="rl"><b>वेदः</b> ${r.v}${r.s?` · <b>शाखा</b> ${r.s}`:''}${r.loc?` · <b>स्थानम्</b> ${r.loc}`:''}</div><div class="rle">${r.e}</div><div class="rlk">${r.l.map(a=>`<a class="rlink" href="${a[1]}">${a[0]} →</a>`).join('')}</div></div>`};
const relBack=(label,id,pg,en)=>`<div class="rel"><div class="rl"><b>उपनिषत्</b> ${label}</div><div class="rle">${en}</div><div class="rlk"><a class="rlink" href="#um-${id}-${pg+1}" data-uw="${id}" data-pg="${pg}">${UMNAME[id]} (उपनिषदः · मूलपाठः) →</a></div></div>`;
const UMNAME={isha:'ईशोपनिषत्',taittiriya:'तैत्तिरीयोपनिषत्',aitareya:'ऐतरेयोपनिषद्'};
const addRel=h=>{const hd=out.querySelector('.hd');if(hd&&h)hd.insertAdjacentHTML('afterend',h)};
{const o=showUm;showUm=function(f,push,focus){o(f,push,focus);const [wi]=UMF[umc];addRel(relBox(UMD[wi][1]))}}
{const o=showKv;showKv=function(i,push,focus){o(i,push,focus);if(KVD[i][0]===40)addRel(relBack('अस्मिन्नध्याये ईशोपनिषत्','isha',0,'This chapter is the Isha Upanishad'))}}
{const o=showMd;showMd=function(i,push,focus){o(i,push,focus);if(MDD[i][0]===40)addRel(relBack('अस्मिन्नध्याये ईशोपनिषत्','isha',0,'This chapter is the Isha Upanishad'))}}
{const o=showTt;showTt=function(cat,i,push,focus){o(cat,i,push,focus);if(cat==='ar'&&i>=6&&i<=8)addRel(relBack('इयं वल्ली तैत्तिरीयोपनिषदः अङ्गम्','taittiriya',i-6,'This valli is part of the Taittiriya Upanishad'))}}
{const o=showAa;showAa=function(i,push,focus){o(i,push,focus);const p=AAP[i];if(p&&p.a==2&&p.b>=4&&p.b<=6)addRel(relBack('अयम् अध्यायः ऐतरेयोपनिषदः अङ्गम्','aitareya',0,'This adhyaya is part of the Aitareya Upanishad'))}}

/* ---- shared wiring for the new divisions ---- */
async function openT(t){
  if(t===20)showSv(0,true);
  else if(t===21)showAv(0,true);
  else if(t===22)showKv(0,true);
  else if(t===23)showMd(0,true);
  else if(t===24)showPp(0,true);
  else if(t===25)await openUm(0,true);
  else await openTt(TTC[t-30][0],0,true)}
out.addEventListener('click',e=>{
  const c=e.target.closest('[data-t]');
  if(c&&+c.dataset.t>=20){e.preventDefault();openT(+c.dataset.t);return}
  const uw_=e.target.closest('[data-uw]');
  if(uw_){e.preventDefault();openUmId(uw_.dataset.uw,+(uw_.dataset.pg||0),true);return}
  const un_=e.target.closest('[data-un]');
  if(un_&&!un_.disabled){e.preventDefault();$('q').value='';openUm(+un_.dataset.un,true,un_.dataset.f);return}
  const pp_=e.target.closest('[data-pp]');
  if(pp_&&!pp_.disabled){e.preventDefault();$('q').value='';showPp(+pp_.dataset.pp,true,pp_.dataset.f);return}
  const md_=e.target.closest('[data-md]');
  if(md_&&!md_.disabled){e.preventDefault();$('q').value='';showMd(+md_.dataset.md,true,md_.dataset.f);return}
  const kv_=e.target.closest('[data-kv]');
  if(kv_&&!kv_.disabled){e.preventDefault();$('q').value='';showKv(+kv_.dataset.kv,true,kv_.dataset.f);return}
  const av_=e.target.closest('[data-av]');
  if(av_&&!av_.disabled){e.preventDefault();$('q').value='';showAv(+av_.dataset.av,true,av_.dataset.f);return}
  const s=e.target.closest('[data-sv]');
  if(s&&!s.disabled){e.preventDefault();$('q').value='';showSv(+s.dataset.sv,true,s.dataset.f);return}
  const t=e.target.closest('[data-tt]');
  if(t&&!t.disabled){e.preventDefault();$('q').value='';const [cat,i]=t.dataset.tt.split(':');openTt(cat,+i,true,t.dataset.f)}});
function routeX(){
  const h=location.hash;
  const vv=/^#veda-(rv|sv|yv|sy|av|um)$/.exec(h);
  if(vv){home(false);document.body.dataset.v=vv[1];return true}
  const a=SVRE.exec(h);
  if(a){const k=SVD.findIndex(s=>s[0]==a[1]&&s[2]==a[2]&&s[4]==a[3]);showSv(k<0?0:k,false);return true}
  const u_=UMRE.exec(h);
  if(u_){openUmId(u_[1],+u_[2]-1,false);return true}
  const p_=PPRE.exec(h);
  if(p_){const k=PPD.findIndex(s=>s[0]==p_[1]&&s[1]==p_[2]);showPp(k<0?0:k,false);return true}
  const d_=MDRE.exec(h);
  if(d_){const k=MDD.findIndex(a=>a[0]==d_[1]);showMd(k<0?0:k,false);return true}
  const k_=KVRE.exec(h);
  if(k_){const k=KVD.findIndex(a=>a[0]==k_[1]);showKv(k<0?0:k,false);return true}
  const c_=AVRE.exec(h);
  if(c_){const k=AVD.findIndex(s=>s[0]==c_[1]&&s[1]==c_[2]);showAv(k<0?0:k,false);return true}
  const b=TTRE.exec(h);
  if(b&&TTN[b[1]]){openTt(b[1],+b[2]-1,false);return true}
  return false}
Object.assign(GSN,{20:'सामवेदः · कौथुमसंहिता',21:'अथर्ववेदः · शौनकसंहिता',22:'शुक्लयजुर्वेदः · काण्वसंहिता',23:'शुक्लयजुर्वेदः · माध्यन्दिनसंहिता',24:'अथर्ववेदः · पैप्पलादसंहिता',25:'उपनिषदः · मूलपाठः (१०८)',30:'तैत्तिरीयसंहिता',31:'तैत्तिरीयपदपाठः',32:'तैत्तिरीयक्रमपाठः',33:'तैत्तिरीयब्राह्मणम्',34:'तैत्तिरीयकाठकम्',35:'तैत्तिरीयारण्यकम्',36:'तैत्तिरीयैकाग्निकाण्डम्',37:'तैत्तिरीयसूक्तानि'});
GSO.push(20,21,22,23,24,25,30,31,32,33,34,35,36,37);
const _gsBuild=gsBuild;
gsBuild=async function(t){
  if(t<20)return _gsBuild(t);
  if(gsE[t])return gsE[t];
  const r=[];
  if(t===20){
    SVD.forEach((s,i)=>s[9].forEach(m=>gsAdd(r,svPlain(m[1]),`${s[1]} · ${s[3]} · ${s[5]} · ${m[0]}`,`data-sv="${i}" data-f="sv-${s[0]}-${s[2]}-${s[4]}-${m[0]}"`,`#sv-${s[0]}-${s[2]}-${s[4]}`,'mantra')))}
  else if(t===25){
    await loadUm();
    UMD.forEach((w,wi)=>umTexts(wi).forEach(([f,k,raw,l])=>gsAdd(r,raw,`${w[3]}${l?' · '+l:''}`,`data-un="${f}" data-f="um-${f}-${k}"`,`#um-${w[1]}-${UMF[f][1]+1}`,'mantra')))}
  else if(t===24){
    PPD.forEach((s,i)=>s[3].forEach((v,k)=>{if(v[0]!=='#')gsAdd(r,ppPlain(v[1]),`पैप्पलादसंहिता · ${s[0]}.${s[1]}${v[0]?'.'+v[0]:''}`,`data-pp="${i}" data-f="pp-${i}-${k}"`,`#pp-${s[0]}-${s[1]}`,'mantra')}))}
  else if(t===23){
    MDD.forEach((a,i)=>a[1].forEach(x=>gsAdd(r,x[1],`माध्यन्दिनसंहिता · ${a[0]}.${x[0]}`,`data-md="${i}" data-f="md-${a[0]}-${x[0]}"`,`#md-${a[0]}`,'mantra')))}
  else if(t===22){
    KVD.forEach((a,i)=>a[2].forEach((x,k)=>{if(!Array.isArray(x))gsAdd(r,kvPlain(x),`अध्यायः ${a[0]}`,`data-kv="${i}" data-f="kv-${i}-${k}"`,`#sy-${a[0]}`,'mantra')}))}
  else if(t===21){
    AVD.forEach((s,i)=>s[2].forEach((v,k)=>gsAdd(r,avPlain(v),`काण्डम् ${s[0]} · ${avTitle(s)}`,`data-av="${i}" data-f="av-${i}-${k}"`,`#av-${s[0]}-${s[1]}`,'mantra')))}
  else{
    await loadTt();
    const cat=TTC[t-30][0],D=TTD[cat];
    D.l.forEach((ls,i)=>ls.forEach((l,k)=>{if(ttSv.test(l))gsAdd(r,ttPlain(l),D.t[i],`data-tt="${cat}:${i}" data-f="tt-${k}"`,`#tt-${cat}-${i+1}`,'mantra')}))}
  return gsE[t]=r};
out.addEventListener('click',e=>{const j=e.target.closest('[data-jump]');if(j){const t=document.getElementById(j.dataset.jump);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}});
document.querySelectorAll('header select').forEach(s=>{s.title=s.getAttribute('aria-label')||''});

out.addEventListener('click',e=>{const v=e.target.closest('[data-v]');if(!v||!out.contains(v))return;
  document.body.dataset.v=v.dataset.v;window.scrollTo(0,0);
  try{nav(v.dataset.v?'#veda-'+v.dataset.v:'#home')}catch(_){}});

/* ---- minimal interface layer ---- */
(()=>{
  const H=document.querySelector('header'),B=document.body;
  const NEW=['sv','ky','md','pp','av','um','tt'];
  // location pill replaces the row of dropdowns
  const pill=document.createElement('button');pill.id='navbtn';pill.type='button';pill.setAttribute('aria-label','Choose text and section');
  pill.innerHTML='<span class="np-t"></span><span class="np-s"></span><span class="np-c">▾</span>';
  H.insertBefore(pill,H.children[1]);
  // all texts search link shown inside the panel
  const gsall=document.createElement('button');gsall.id='gsall';gsall.type='button';gsall.textContent='⌕ सर्वत्र अन्वेषणम् · Search all texts';H.appendChild(gsall);
  // text-size and theme tucked into one menu
  const aam=document.createElement('div');aam.id='aam';
  const aab=document.createElement('button');aab.id='aab';aab.type='button';aab.textContent='Aa';aab.setAttribute('aria-label','Text size and theme');
  const pop=document.createElement('div');pop.id='aapop';
  ['sm','lg','th'].forEach(id=>{const e=$(id);if(e)pop.appendChild(e)});
  aam.append(aab,pop);H.appendChild(aam);
  aab.onclick=e=>{e.stopPropagation();aam.classList.toggle('open')};
  pill.onclick=e=>{e.stopPropagation();H.classList.toggle('nav-open');H.classList.remove('q-open')};
  H.addEventListener('change',e=>{if(e.target.tagName==='SELECT')H.classList.remove('nav-open')});
  document.addEventListener('click',e=>{
    if(!e.target.closest('#aam'))aam.classList.remove('open');
    if(!e.target.closest('header'))H.classList.remove('nav-open')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){H.classList.remove('nav-open','q-open');aam.classList.remove('open')}});
  // search icon: in a text it opens the in-text search box; on the home page it opens search of all texts
  let force=false;
  const gs=$('gs');
  gs.addEventListener('click',e=>{
    if(force){force=false;return}
    if(B.classList.contains('home')||B.classList.contains('gs'))return;
    e.stopImmediatePropagation();e.preventDefault();
    H.classList.toggle('q-open');H.classList.remove('nav-open');
    if(H.classList.contains('q-open'))setTimeout(()=>$('q').focus(),30)},true);
  gsall.onclick=()=>{H.classList.remove('nav-open','q-open');force=true;gs.click()};
  // floating previous / next
  const mk=(id,ch,label)=>{const b=document.createElement('button');b.id=id;b.type='button';b.textContent=ch;b.setAttribute('aria-label',label);document.body.appendChild(b);
    b.onclick=()=>{const hd=out.querySelector('.hd:not(.ft)');if(!hd)return;const bs=hd.querySelectorAll(':scope>button');const t=id==='fprev'?bs[0]:bs[bs.length-1];if(t&&!t.disabled)t.click()};return b};
  const fp=mk('fprev','‹','Previous'),fn=mk('fnext','›','Next');
  const refresh=()=>{
    const hd=out.querySelector('.hd:not(.ft)'),h2=hd&&hd.querySelector('h2');
    const reading=!!hd&&!B.classList.contains('home')&&!B.classList.contains('gs');
    // pill text
    const t=pill.querySelector('.np-t'),s=pill.querySelector('.np-s');
    if(reading&&h2){const sm=h2.querySelector('small');t.textContent=[...h2.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim()||h2.textContent.trim();s.textContent=sm?sm.textContent.trim():'';pill.style.display=''}
    else pill.style.display='none';
    // arrows
    const bs=hd?hd.querySelectorAll(':scope>button'):[];
    fp.style.display=reading&&bs.length>=2&&!bs[0].disabled?'flex':'none';
    fn.style.display=reading&&bs.length>=2&&!bs[bs.length-1].disabled?'flex':'none';
    // aria labels for arrow-only buttons
    bs.forEach(b=>{if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b===bs[0]?'Previous':'Next')});
    out.classList.toggle('cols',NEW.some(c=>B.classList.contains(c)));
  };
  new MutationObserver(refresh).observe(out,{childList:true});
  new MutationObserver(refresh).observe(B,{attributes:true,attributeFilter:['class']});
  refresh();
  // swipe left / right to move between sections
  let sx=0,sy=0,st=0;
  out.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
  out.addEventListener('touchend',e=>{
    if(B.classList.contains('home'))return;
    const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(Math.abs(dx)>90&&Math.abs(dy)<45&&Date.now()-st<600&&!String(getSelection()))(dx<0?fn:fp).click()},{passive:true});
})();

/* search result -> scroll to the matching line */
(()=>{const n=t=>t.replace(/[\u0951-\u0954\u1CD0-\u1CFF\u200c\u200d\s।॥…ऽ\/¶]/g,'');
document.addEventListener('click',e=>{
  const a=e.target.closest('#out .ref a[data-i],#out .ref a[data-gt]');if(!a)return;
  const card=a.closest('.varga'),m=card&&card.querySelector('mark');if(!m)return;
  const hit=n(m.textContent),long=hit+n(m.nextSibling?m.nextSibling.textContent:'').slice(0,30);
  let tries=0;const go=()=>{
    const l=card.isConnected?[]:[...out.querySelectorAll('.mantra')];
    const t=l.find(x=>n(x.textContent).includes(long))||l.find(x=>n(x.textContent).includes(hit));
    if(t){t.style.scrollMarginTop='calc(var(--hh,64px) + 48px)';t.style.background='rgba(255,200,0,.25)';t.scrollIntoView()}
    else if(++tries<40)setTimeout(go,100)};
  setTimeout(go,0)},true)})();
route();
addEventListener('hashchange',()=>{if(routeX())return;if(location.hash==='#search'){if(!document.body.classList.contains('gs'))showGs(null,false);return}const y=SAYRE.exec(location.hash);if(y){openSay(+y[1],+y[2],false);return}const bb=ABRE.exec(location.hash);if(bb){openAb(+bb[1],false);return}const uu=UPRE.exec(location.hash);if(uu){openUp(+uu[1],false);return}const ga=AARE.exec(location.hash);if(ga){openAa(+ga[1],+ga[2],false);return}const sbm=SBRE.exec(location.hash);if(sbm){openSb(+sbm[1],+sbm[2],false);return}const prm=PRRE.exec(location.hash);if(prm){openPr(+prm[1],false);return}const mvm=MVRE.exec(location.hash);if(mvm){openMv(+mvm[1],+mvm[2],false);return}
  const x=/^#(sam|pada|krama)-a(\d+)-d(\d+)$/.exec(location.hash);
  if(!x){if(T||document.body.classList.contains('say')||document.body.classList.contains('ab')||document.body.classList.contains('up')||document.body.classList.contains('aa')||document.body.classList.contains('sb')||document.body.classList.contains('gs')||document.body.classList.contains('pr')||document.body.classList.contains('mv')||document.body.classList.contains('sv')||document.body.classList.contains('tt')||document.body.classList.contains('av')||document.body.classList.contains('ky')||document.body.classList.contains('md')||document.body.classList.contains('pp')||document.body.classList.contains('um'))home(false)}else{const k=key(x[2],x[3]),t=({sam:3,pada:4,krama:10})[x[1]];if(k>=0&&(k!==cur||t!==T||document.body.classList.contains('home'))){T=t;show(k,false)}}});
