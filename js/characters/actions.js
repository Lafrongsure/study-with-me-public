/* characters/actions.js — ท่าทาง การเดิน การนั่ง ท่าสุ่มอัตโนมัติ และปุ่มคีย์บอร์ด */
/* ---------- movement ---------- */
const keys=new Set();
let lastT=performance.now(),lastPush=0,wanderAt=0,hintGone=false;
function hideHint(){if(!hintGone){hintGone=true;$('#hint').style.opacity=0}}
function standUp(){if(me.seat>=0){const s=seats[me.seat];if(s){me.x=s[0];me.z=s[2]+.35}me.seat=-1}}
function walkTo(x,z,after,seatIdx){standUp();[me.tx,me.tz]=inB(x,z);if(!(seatIdx>=0))[me.tx,me.tz]=freeNear(me.tx,me.tz);me.after=after||null;me.goSeat=seatIdx??-1;if(me.act!=='play')me.act=T.running&&!isFoc(T.mode)?'break':'idle';hideHint()}
function takenSeats(){return new Set(peers.filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&(!p.presence.bg||p.presence.bg===bg)).map(p=>+p.presence.seat).filter(i=>i>=0))}
function nearestSeat(x,z,maxD=1e9){const tk=takenSeats();let best=-1,bd=maxD;seats.forEach((s,i)=>{if(tk.has(i))return;const d=Math.hypot(s[0]-x,s[2]-z);if(d<bd){bd=d;best=i}});return best}
function goSit(i,after){const s=seats[i];if(!s)return;walkTo(s[0],s[2],after||'sit',i)}
function doAct(a,auto){if(!auto&&a!=='wave'){autoPose=false;LS.set('autoPose',false)}
  if(SEAT_ACTS.has(a)){if(me.seat>=0){me.act=a}else{const i=nearestSeat(me.x,me.z);if(i>=0)goSit(i,a);else me.act=a}}
  else if(a==='play'){standUp();me.act='play';me.after=null;wanderAt=0;hideHint()}
  else if(a==='wave'){const prev=me.act;me.act='wave';setTimeout(()=>{if(me.act==='wave'){me.act=prev==='wave'?'idle':prev;pushPresence();renderList();renderActs()}},2600)}
  else if(ACTS[a]){me.tx=null;me.after=null;me.act=a}
  pushPresence();renderList();renderActs();
}
let autoPose=LS.get('autoPose',true),autoAt=0;
const AUTO_IDLE=['idle','snack','music','think','stretch','dance','love','wave','play','break','idle','sleep'],AUTO_BREAK=['break','snack','music','stretch','think','dance','love','play'],AUTO_FOCUS=['study','write','laptop'];
const pick=a=>a[Math.random()*a.length|0];
function autoTick(now){if(!autoPose||me.walking||me.tx!=null||keys.size||now<autoAt||$('#app').hidden)return;
  let a;if(T.running&&isFoc(T.mode)){a=me.seat>=0?pick(AUTO_FOCUS):'study';autoAt=now+40000+Math.random()*40000}
  else{const pool=T.running?AUTO_BREAK:AUTO_IDLE;do{a=pick(pool)}while(a===me.act&&pool.length>1);if(a==='sleep'&&Math.random()<.6)a='idle';autoAt=now+(a==='play'?12000:5000+Math.random()*6000);
    const r=Math.random();
    if(r<.5&&a!=='play'){const [x,z]=freeNear(...inB(-6+Math.random()*12,-3.2+Math.random()*7.4));walkTo(x,z,a==='idle'||a==='sleep'?null:a);autoAt=Infinity;pushPresence();renderList();renderActs();return}
    if(r<.68&&seats.length){const tk=takenSeats(),free=seats.map((_,i)=>i).filter(i=>!tk.has(i)&&i!==me.seat);if(free.length){goSit(pick(free),pick(['snack','music','think','break','idle','sleep']));autoAt=Infinity;pushPresence();renderList();renderActs();return}}}
  if(me.act==='play'&&a!=='play'){me.tx=null}
  if(a==='idle'){me.act='idle';pushPresence();renderList();renderActs()}else doAct(a,true)}
const ACT_ORDER=['study','write','laptop','break','snack','music','think','stretch','dance','love','wave','play','sleep'];
function renderActs(){$('#acts').innerHTML='<span class="lbl2">ท่าทาง</span>'+`<button class="btn sm" data-act="auto" aria-pressed="${autoPose}">สุ่มท่าเอง</button>`+ACT_ORDER.map(a=>`<button class="btn sm" data-act="${a}" aria-pressed="${!autoPose&&(me.act===a||(me.after===a&&me.tx!=null))}">${ACTS[a]}</button>`).join('')}
document.querySelector('[aria-label="ท่าทาง"]').onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;if(b.dataset.act==='auto'){autoPose=!autoPose;LS.set('autoPose',autoPose);autoAt=0;if(!autoPose){}renderActs();toast(autoPose?'ตัวละครจะสุ่มทำท่าเองแล้ว':'หยุดสุ่มท่าแล้ว');return}doAct(b.dataset.act)};
$('#stage').addEventListener('pointerdown',e=>{if(!renderer||loungeOpen)return;const p=floorAt(e.clientX,e.clientY);if(!p)return;if(me.act==='play')me.act='idle';
  const ts=topSeatAt(e.clientX,e.clientY,takenSeats());if(ts>=0){if(ts===me.seat&&seats[ts][4]==='bed'){me.act='sleep';pushPresence();renderList();renderActs();return}goSit(ts,'sit');return}
  const si=nearestSeat(p.x,p.z,.75);if(si>=0){goSit(si,'sit');return}walkTo(p.x,p.z)});
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d',A:'l',D:'r',W:'u',S:'d'};
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button')&&!e.key.startsWith('Arrow'))return;if(e.target.closest('input,textarea')||$('#app').hidden)return;const k=KM[e.key];if(!k)return;if(e.key.startsWith('Arrow')&&e.target.closest('button,[role=group]'))return;e.preventDefault();keys.add(k);me.tx=null;standUp();if(me.act!=='break'){me.act='idle';renderActs()}hideHint()});
addEventListener('keyup',e=>{const k=KM[e.key];if(k)keys.delete(k)});
addEventListener('blur',()=>keys.clear());
