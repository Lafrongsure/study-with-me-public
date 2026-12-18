/* online/room.js — เข้าห้อง ส่งสถานะ และลิงก์ชวนเพื่อน */
const pendJoin=new Map(); /* เพื่อนที่เพิ่งเข้าห้องแต่ยังไม่ส่งชื่อมา */
function onPeers(ch){
  peers=ch.peers;const mp=peers.find(p=>p.sameTab);if(mp)myPeer=mp.peer;
  for(const p of [...ch.joined,...ch.updated]){if(p.sameTab)continue;const pr=p.presence||{};
    if(typeof pr.bgT==='number'&&SCENES[pr.bg]&&(pr.bgT>bgT||(pr.bgT===bgT&&pr.bg!==bg&&String(p.peer)<String(myPeer)))){bgT=pr.bgT;if(pr.bg!==bg){bg=pr.bg;LS.set('bg',bg);me.seat=-1;if(me.act==='study')me.act='idle';renderScene();toast(pname(p)+' เปลี่ยนฉากเป็น '+SCENES[bg].name)}pushPresence()}
    const c=pr.cheer;if(!c||typeof c.t!=='number')continue;const prev=seenCheer[p.peer];seenCheer[p.peer]=c.t;
    if(prev!==undefined&&c.t>prev&&c.to===myPeer&&Date.now()-c.t<30000){hearts(actorEl('me'));toast(pname(p)+' ส่งหัวใจให้คุณ')}}
  for(const p of [...ch.joined,...ch.updated])if(!p.sameTab&&p.kind==='viewer')readMsgs(p);
  for(const p of ch.joined)if(!p.sameTab&&p.kind==='viewer'&&Date.now()-roomAt>3000){if(p.presence&&p.presence.nick)addChat({sys:1,t:Date.now(),x:pname(p)+' เข้ามาในห้อง'});else pendJoin.set(p.peer,Date.now())}
  for(const p of ch.updated||[])if(pendJoin.has(p.peer)&&p.presence&&p.presence.nick){pendJoin.delete(p.peer);addChat({sys:1,t:Date.now(),x:pname(p)+' เข้ามาในห้อง'})} /* ชื่อเพื่อนมาถึงทีหลังนิดหน่อย รอชื่อก่อนค่อยประกาศ */
  for(const p of ch.left||[])pendJoin.delete(p.peer);
  for(const p of ch.left)if(!p.sameTab&&p.kind==='viewer'&&Date.now()-roomAt>3000)addChat({sys:1,t:Date.now(),x:pname(p)+' ออกจากห้องแล้ว'});
  for(const p of ch.joined)if(seenCheer[p.peer]===undefined)seenCheer[p.peer]=0;
  if(typeof onTogether==='function')onTogether(ch);
  if(typeof onRoomName==='function')onRoomName(ch);
  renderList();
}
function pushPresence(){if(!R)return;lastPush=performance.now();
  R.presence({msgs:myMsgs,nick:nick||'',animal,fit,mode:T.mode,running:T.running,endsAt:T.running?T.endsAt:0,st:T.mode==='free'&&T.running?T.st:0,el:Math.round(T.mode==='free'?myClock():0),left:T.left,dur:T.dur,task:current().slice(0,60),wx:+me.x.toFixed(3),wz:+me.z.toFixed(3),seat:me.seat,act:me.act,face:me.face,walking:me.walking,bg,bgT,...(typeof togetherPresence==='function'?togetherPresence():{}),...(typeof roomNamePresence==='function'?roomNamePresence():{})}).catch(()=>{})}
function setConn(t,on){$('#conn').textContent=t;$('#dot').classList.toggle('on',!!on)}
const clean=c=>String(c||'').toLowerCase().replace(/[^a-z0-9-]/g,'').replace(/^-+/,'').slice(0,40);
function rand(){const a=['cozy','honey','rainy','plush','cocoa','sleepy','moon','tea'],b=['desk','library','corner','nook','room'];return a[Math.random()*a.length|0]+'-'+b[Math.random()*b.length|0]+'-'+(100+Math.random()*900|0)}
async function joinRoom(code){
  code=clean(code)||rand();
  if(code===roomCode&&R){pushPresence();renderList();return}
  CHAT=[];myMsgs=[];renderChat();roomCode=code;LS.set('room',code);$('#roomCode').textContent=code;if(typeof loadRoomName==='function')loadRoomName();
  if(location.hash.slice(1)!==code)history.replaceState(null,'','#'+code);
  if(R){unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[];const old=R;R=null;peers=[];try{await old.leave()}catch(e){}}
  if(roomNs===undefined){pendingJoin=code;setConn('กำลังเชื่อมต่อ…');renderList();return}
  if(!roomNs){setConn('โหมดคนเดียว');renderList();return}
  setConn('กำลังเข้าห้อง…');
  try{R=await roomNs.join(code);roomAt=Date.now()}catch(e){setConn(e&&e.code==='full'?'ห้องเต็ม':'เข้าห้องไม่ได้');if(e&&e.code==='full'){const m=String(e.message||'ห้องเต็มแล้ว');setTimeout(()=>toast(m),1800)}else toast('เข้าห้องไม่ได้ ลองใหม่อีกครั้ง');renderList();return}
  unsubs.push(R.onPeers(onPeers,()=>{setConn('หลุดจากห้อง');R=null;renderList()}));
  unsubs.push(R.onConnection(c=>setConn(c?'ออนไลน์':'กำลังเชื่อมต่อ…',c)));
  pushPresence();renderList();
}
const CL=window.claude;
if(CL&&CL.use){
  CL.use('room').then(r=>{roomNs=r||null;if(pendingJoin){const c=pendingJoin;pendingJoin=null;joinRoom(c)}else renderList()}).catch(()=>{roomNs=null;renderList()});
  CL.use('user').then(async u=>{userNs=u;if(u&&!nick){try{const m=await u.me();if(m&&m.name&&!$('#nickIn').value){$('#nickIn').value=m.name.split(' ')[0].slice(0,24);renderStage(false)}}catch(e){}}}).catch(()=>{});
}else roomNs=null;
$('#invite').onclick=()=>{const txt=`มาอ่านหนังสือด้วยกันมั้ย${typeof rName==='string'&&rName?' ที่ห้อง “'+rName+'”':''} เลือกตุ๊กตาของตัวเองแล้วกด “เข้าห้องเพื่อน” ใส่โค้ด: ${roomCode||''}`;
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('คัดลอกคำชวนแล้ว ส่งให้เพื่อนได้เลย'),()=>toast('โค้ดห้องคือ '+(roomCode||'-')+' — ส่งให้เพื่อนได้เลย'))};
addEventListener('hashchange',()=>{const c=clean(location.hash.slice(1));if(c&&c!==roomCode&&nick&&!$('#app').hidden)joinRoom(c)});
