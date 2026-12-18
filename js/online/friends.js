/* online/friends.js — รายชื่อเพื่อนในห้องและความจุห้อง */
/* ---------- friends list ---------- */
function pname(p){const n=p.presence&&typeof p.presence.nick==='string'&&p.presence.nick.trim();if(n)return n.slice(0,24);if(p.by&&names[p.by])return names[p.by];return 'เพื่อน'}
function peerClock(pr){if(!pr)return 0;if(pr.mode==='free')return pr.running&&typeof pr.st==='number'?(Date.now()-pr.st)/1000:+pr.el||0;return premain(pr)}
function premain(pr){if(!pr)return 0;if(pr.running&&typeof pr.endsAt==='number')return Math.max(0,(pr.endsAt-Date.now())/1000);return +pr.left||0}
function renderCap(n){const seatsN=SCENES[bg].cap||0,max=window.ROOM_MAX||seatsN,full=max&&n>=max,t=max?`${n}/${max}`:`${n}`;$('#capTxt').textContent=`ในห้อง ${t} คน`;$('#capChip').classList.toggle('full',!!full);const b=$('#capB');b.textContent=full?`เต็มแล้ว ${t}`:window.ROOM_MAX?`${t} คน · ที่นั่ง ${seatsN} ที่`:`${t} คน · นั่งได้ ${seatsN} ที่`;b.classList.toggle('full',!!full)}
/* ตุ๊กตาในการ์ดขยับตามสิ่งที่ทำอยู่ — ต่อจังหวะเดิมแม้การ์ดวาดใหม่ */
const WIG={dance:'m-dance',music:'m-dance',study:'m-focus',write:'m-focus',laptop:'m-focus',sleep:'m-sleep',break:'m-munch',snack:'m-munch',stretch:'m-stretch',think:'m-think',wave:'m-wave',love:'m-wave'};
const WIGD={'m-dance':.9,'m-focus':2.2,'m-sleep':3.6,'m-munch':1.1,'m-stretch':2.4,'m-think':3.2,'m-wave':1.2};
function wigWrap(id,act,svg){const m=WIG[act]||'',d=WIGD[m]||2.6;let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))%997;const off=((performance.now()/1000+h/97)%d).toFixed(2);
  return `<span class="wig ${m}" style="animation-delay:-${off}s">${svg}</span>${act==='sleep'?'<span class="zz">z</span><span class="zz">z</span>':''}`}
function renderList(){
  const mine={me:true,peer:'me',name:nick||'ฉัน',animal,fit,act:me.act,pr:{running:T.running,mode:T.mode,left:T.left,task:current()}};
  const others=R?peers.filter(p=>p.kind==='viewer'&&!p.sameTab).map(p=>{const pr=p.presence||{};return{me:false,other:p.isMe,peer:p.peer,name:pname(p),fit:cleanFit(pr.fit),animal:ANIMALS[pr.animal]?pr.animal:'chick',act:ACTS[pr.act]?pr.act:'idle',pr,guest:p.guest,by:p.by}}):[];
  const list=[mine,...others];
  $('#count').textContent=list.length+' ตัว';renderCap(list.length);
  let h=list.map(x=>{const pr=x.pr,tm=pr.running?(pr.mode==='free'?'จับเวลา':pr.mode==='focus'?'โฟกัส':'พัก'):'ยังไม่จับเวลา',task=typeof pr.task==='string'&&pr.task?` · ${esc(pr.task.slice(0,60))}`:'';
    return `<div class="f ${FOCUS_ACTS.has(x.act)?'on':''}"><div class="av" data-av="${esc(x.peer)}">${wigWrap(x.peer,x.act,plush(x.animal,stOf(x.act,false),false,false,festFit(x.fit)))}</div>
    <div class="nm">${esc(x.name)} <small class="note">${ACTS[x.act]}</small>${x.me?'<em>คุณ</em>':x.other?'<em>อีกแท็บ</em>':''}${x.guest?' <small class="note">· แขก</small>':''}</div>
    <div class="st">${tm} <b data-t="${esc(x.peer)}">${x.me?(T.mode==='free'?fmtT(myClock()):fmt(T.left)):(pr.mode==='free'?fmtT(peerClock(pr)):fmt(premain(pr)))}</b>${task}</div>
    ${x.me||x.other?'':`<div class="acts"><button class="btn sm" data-cheer="${esc(x.peer)}">ส่งหัวใจ</button><button class="btn sm" data-sync="${esc(x.peer)}">จับเวลาไปพร้อมกัน</button></div>`}</div>`}).join('');
  if(!R)h+=`<div class="empty">${roomNs===null?'ยังเชื่อมต่อห้องออนไลน์ไม่ได้ — ตอนนี้เล่นคนเดียวได้ตามปกติ':'กำลังเชื่อมต่อห้อง…'}</div>`;
  else if(list.length<2)h+='<div class="empty">ยังไม่มีเพื่อนในฉาก<br>กด “ชวนเพื่อน” แล้วส่งโค้ดห้องไปได้เลย</div>';
  $('#friends').innerHTML=h;$('#meIcon').innerHTML=plush(animal,'open',false,false,festFit(fit));
  const miss=others.filter(x=>x.by&&!names[x.by]&&!asked.has(x.by)).map(x=>x.by);
  if(userNs&&typeof userNs.profiles==="function"&&miss.length){miss.forEach(i=>asked.add(i));userNs.profiles(miss).then(ps=>{for(const i of miss)if(ps&&ps[i]&&ps[i].name)names[i]=ps[i].name;renderList()}).catch(()=>{})}
}
function tickFriends(){document.querySelectorAll('[data-t]').forEach(el=>{if(el.dataset.t==='me'){el.textContent=T.mode==='free'?fmtT(myClock()):fmt(T.left);return}const p=peers.find(x=>x.peer===el.dataset.t);if(p){const pr=p.presence||{};el.textContent=pr.mode==='free'?fmtT(peerClock(pr)):fmt(premain(pr))}})}
$('#friends').onclick=e=>{
  const av=e.target.closest('[data-av]');if(av){av.classList.remove('boing');void av.offsetWidth;av.classList.add('boing');setTimeout(()=>av.classList.remove('boing'),650);return}
  const c=e.target.closest('[data-cheer]'),s=e.target.closest('[data-sync]');
  if(c&&R){const to=c.dataset.cheer;R.presence({cheer:{to,t:Date.now()}}).then(()=>{toast('ส่งหัวใจไปแล้ว');hearts(actorEl(to))}).catch(()=>toast('ส่งไม่สำเร็จ ลองใหม่อีกที'))}
  if(s){const p=peers.find(x=>x.peer===s.dataset.sync),pr=p&&p.presence;if(!pr)return;
    const m=MODE[pr.mode]?pr.mode:'focus',dur=Math.min(7200,Math.max(60,+pr.dur||len[m]*60));
    segEnd(T.mode==='free');if(m==='free'){T.mode='free';T.dur=3600;T.left=0;T.el=+pr.el||0;if(pr.running&&typeof pr.st==='number'){T.st=pr.st;T.running=true}else T.running=false;segBegin();ctxResume();sync();toast('จับเวลาพร้อมกับ '+pname(p)+' แล้ว');return}T.mode=m;T.dur=dur;if(pr.running&&typeof pr.endsAt==='number'&&pr.endsAt>Date.now()){T.endsAt=pr.endsAt;T.left=Math.ceil((pr.endsAt-Date.now())/1000);T.running=true}else{T.left=Math.min(dur,+pr.left||dur);T.running=false}
    segBegin();ctxResume();sync();toast('จับเวลาพร้อมกับ '+pname(p)+' แล้ว')}
};
