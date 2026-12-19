/* features/tour.js — ทัวร์แนะนำตอนเข้าครั้งแรก ตุ๊กตาของเราเป็นไกด์ ชี้ทีละจุด */
const TOUR=[
  {sel:'#stagewrap .stage',t:'นี่คือห้องของเรา',d:'แตะที่พื้นเพื่อเดิน แตะเก้าอี้เพื่อนั่ง ลากเพื่อหมุนมุมกล้องได้ด้วยนะ'},
  {sel:'#acts',t:'เลือกท่าทาง',d:'บอกเพื่อนว่ากำลังทำอะไร อ่านหนังสือ กินขนม หรือแอบหลับปุ๋ยก็ได้'},
  {sel:'#scenes',t:'เปลี่ยนฉาก',d:'มีให้เลือก 12 ฉาก ทุกคนในห้องจะเห็นฉากเดียวกัน'},
  {sel:'#timerCard',t:'ตัวจับเวลา',d:'กดเริ่มโฟกัสแล้วตัวละครจะไปนั่งเรียนเอง ครบรอบได้นาทีสะสมไว้ปลดล็อกสัตว์ใหม่'},
  {sel:'#rgCard',t:'เป้าหมายของห้อง',d:'ตั้งเป้ารวมกับเพื่อน ทุกคนช่วยกันโฟกัส ครบแล้วได้ของรางวัลไปแต่งตัว'},
  {sel:'#invite',t:'ชวนเพื่อน',d:'กดแล้วส่งลิงก์ให้เพื่อน หรือกดชื่อห้องด้านซ้ายเพื่อตั้งชื่อห้องก่อนก็ได้'},
  {sel:'#tasksCard',t:'งานวันนี้',d:'จดสิ่งที่จะทำ กดดาวงานไหน เพื่อนจะเห็นว่าเรากำลังทำอะไรอยู่'},
  {sel:'#topnav',t:'เมนูลัด',d:'กระโดดไปแต่ละส่วนได้จากตรงนี้ มีปุ่มสำรองข้อมูล และกดดูทัวร์นี้ซ้ำได้ด้วย'}
];
let tourI=-1,tourEl=null,tourPrev=null;
function tourTarget(i){const s=TOUR[i];const el=document.querySelector(s.sel);return el&&el.offsetParent!==null?el:null}
function startTour(){if(tourEl)return;tourPrev=document.activeElement;tourI=-1;
  tourEl=document.createElement('div');tourEl.className='tour';tourEl.innerHTML=`<div class="tspot"></div>
   <div class="tbub" role="dialog" aria-modal="true" aria-labelledby="tT" aria-describedby="tD"><div class="tguide" aria-hidden="true">${plush(animal,'wave',false,false,festFit(fit))}</div>
   <div class="tbody"><div class="tstep" id="tN"></div><h3 id="tT"></h3><p id="tD"></p>
   <div class="trow"><button class="btn sm" type="button" data-t="skip">ข้ามทัวร์</button><span style="flex:1"></span><button class="btn sm" type="button" data-t="back">ย้อน</button><button class="btn sm pri" type="button" data-t="next">ถัดไป</button></div></div></div>`;
  document.body.appendChild(tourEl);
  tourEl.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t;if(k==='skip')endTour();else tourGo(tourI+(k==='next'?1:-1),k==='next'?1:-1)});
  tourEl.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();endTour()}else if(e.key==='ArrowRight')tourGo(tourI+1,1);else if(e.key==='ArrowLeft')tourGo(tourI-1,-1)});
  addEventListener('resize',tourPlace);addEventListener('scroll',tourPlace,{passive:true});
  tourGo(0,1)}
function tourGo(i,dir){
  while(i>=0&&i<TOUR.length&&!tourTarget(i))i+=dir||1;
  if(i>=TOUR.length){endTour(true);return}if(i<0)return;
  tourI=i;const s=TOUR[i],el=tourTarget(i);
  $('#tN').textContent=`${i+1} / ${TOUR.length}`;$('#tT').textContent=s.t;$('#tD').textContent=s.d;
  tourEl.querySelector('[data-t=back]').disabled=i===0;tourEl.querySelector('[data-t=next]').textContent=i===TOUR.length-1?'เริ่มใช้เลย!':'ถัดไป';
  const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-40)el.scrollIntoView({block:r.height>innerHeight*.6?'start':'center',behavior:'instant'});
  tourPlace();tourEl.querySelector('[data-t=next]').focus()}
function tourPlace(){if(!tourEl||tourI<0)return;const el=tourTarget(tourI);if(!el)return;const r=el.getBoundingClientRect(),pad=8;
  const sp=tourEl.querySelector('.tspot');Object.assign(sp.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});
  const b=tourEl.querySelector('.tbub'),bw=b.offsetWidth,bh=b.offsetHeight;
  let top=r.bottom+pad+14;if(top+bh>innerHeight-10)top=r.top-pad-14-bh;if(top<10)top=Math.min(innerHeight-bh-10,Math.max(10,r.top+20));
  const left=Math.max(10,Math.min(innerWidth-bw-10,r.left+r.width/2-bw/2));b.style.left=left+'px';b.style.top=top+'px'}
function endTour(done){if(!tourEl)return;tourEl.remove();tourEl=null;tourI=-1;removeEventListener('resize',tourPlace);removeEventListener('scroll',tourPlace);
  LS.set('tourDone',1);if(done)toast('พร้อมแล้ว! กดเริ่มโฟกัสได้เลย 🌱');if(tourPrev&&tourPrev.focus)tourPrev.focus()}
$('#tourBtn').onclick=()=>startTour();
{const _ea=enterApp;enterApp=function(){_ea.apply(this,arguments);if(!LS.get('tourDone',0)&&!navigator.webdriver&&!new URLSearchParams(location.search).has('notour'))setTimeout(()=>{if(!$('#app').hidden)startTour()},900)}}
