/* scene/loop.js — ลูปวาดภาพทุกเฟรม */
let lastDraw=0,lastFx=0;
function frame(now){
  const dt=Math.min(.05,(now-lastT)/1000);lastT=now;t3+=dt;const sp=3.2;let moved=false;
  const vx=(keys.has('r')?1:0)-(keys.has('l')?1:0),vz=(keys.has('d')?1:0)-(keys.has('u')?1:0);
  if(vx||vz){const n=Math.hypot(vx,vz);moved=stepTo(me.x+vx/n*sp*dt,me.z+vz/n*sp*dt);if(vx)me.face=vx>0?1:-1}
  else if(me.tx!=null){const ux=me.tx-me.x,uz=me.tz-me.z,d=Math.hypot(ux,uz);
    if(d<.05){me.x=me.tx;me.z=me.tz;me.tx=null;if(autoPose&&autoAt===Infinity)autoAt=now+4000+Math.random()*5000;if(me.goSeat<0&&me.after&&me.after!=='sit'){const aa=me.after;me.after=null;if(aa!=='idle')setTimeout(()=>doAct(aa,true),0)}if(me.goSeat>=0){me.seat=me.goSeat;me.goSeat=-1;const onBed=seats[me.seat]&&seats[me.seat][4]==='bed';if(me.after&&me.after!=='sit')me.act=me.after;else if(onBed&&!(T.running&&isFoc(T.mode)))me.act='sleep';else if(me.act!=='break')me.act=T.running&&isFoc(T.mode)?'study':'idle'}me.after=null;if(me.act==='play')wanderAt=now+1500+Math.random()*3000;pushPresence();renderList();renderActs()}
    else{const st=Math.min(d,sp*dt);if(Math.abs(ux)>.01)me.face=ux>0?1:-1;if(me.goSeat>=0){me.x+=ux/d*st;me.z+=uz/d*st;moved=true}else{moved=stepTo(me.x+ux/d*st,me.z+uz/d*st);if(!moved){me.stuck=(me.stuck||0)+dt;if(me.stuck>.4){me.tx=null;me.stuck=0;me.after=null;if(me.act==='play')wanderAt=now+800;if(autoPose&&autoAt===Infinity)autoAt=now+1500;pushPresence()}}else me.stuck=0}}}
  autoTick(now);
  if(me.act==='play'&&me.tx==null&&now>wanderAt){[me.tx,me.tz]=freeNear(...inB(-6+Math.random()*12,-3+Math.random()*7));wanderAt=Infinity}
  if(moved!==me.walking){me.walking=moved;pushPresence()}else if(moved&&now-lastPush>110)pushPresence();
  if(renderer&&host&&scene3&&(!$('#app').hidden||!$('#welcome').hidden||loungeOpen)){
    if(!$('#app').hidden){if(!(me.seat>=0)){const q=inB(me.x,me.z);me.x=q[0];me.z=q[1]}setActor('me',{say:sayOf(myMsgs),me:true,name:nick||'ฉัน',animal,fit:festFit(fit),x:me.x,z:me.z,seat:me.seat,act:me.act,face:me.face,walking:me.walking,time:T.running&&isFoc(T.mode)?(T.mode==='free'?fmtT(myClock()):fmt(T.left)):''});
      const keep=new Set(['me']);if(R)for(const p of peers){if(p.kind!=='viewer'||p.sameTab)continue;const pr=p.presence||{};if(pr.bg&&pr.bg!==bg)continue;keep.add(p.peer);
        setActor(p.peer,{say:sayOf(pr.msgs),name:pname(p),fit:festFit(pr.fit),animal:ANIMALS[pr.animal]?pr.animal:'chick',x:clamp(+pr.wx||0,-7,7),z:clamp(+pr.wz||3,-4,5),seat:Number.isInteger(pr.seat)?pr.seat:-1,act:ACTS[pr.act]?pr.act:'idle',face:pr.face<0?-1:1,walking:!!pr.walking,time:pr.running&&isFoc(pr.mode)?(pr.mode==='free'?fmtT(peerClock(pr)):fmt(premain(pr))):''})}
      for(const id of [...A.keys()])if(!keep.has(id))dropActor(id);stepActors(dt,t3);$('#labels').hidden=false}
    else if(loungeOpen){loungeTick(dt,t3);stepActors(dt,t3);$('#labels').hidden=false}
    const draw=!LOWP||now-lastDraw>=31;if(draw){for(const f of anim)f(t3,(now-lastDraw)/1000>.2?dt:Math.min(.1,(now-lastDraw)/1000));renderer.render(scene3,camera);lastDraw=now;powerSample(now)}}
  if((!$('#app').hidden||loungeOpen)&&(!LOWP||now-lastFx>=31)){fxTick(LOWP?Math.min(.1,(now-lastFx)/1000):dt,t3);lastFx=now}
  requestAnimationFrame(frame);
}
