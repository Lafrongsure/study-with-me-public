/* scene/critters.js — สัตว์ตัวเล็กในฉาก: กระรอก นกกระจอก นกพิราบ ปู เต่าทะเล แมวนอนหลับ
   ตัวที่เดินได้เป็น nb (ไม่กันทางเดิน) ส่วนแมวที่นอนนิ่งเป็นสิ่งกีดขวางเพื่อไม่ให้ตัวละครเดินทับ */
const CR={
  squirrel(p){const g=new THREE.Group();p.add(g);const fur=0xc8743c,cream=0xf6dcb4;
    Ic(.15,fur,0,.17,0,{p:g,det:1,sy:1.15});Ic(.1,cream,0,.15,.09,{p:g,det:1,sy:1.1,noOL:1});
    const hd=new THREE.Group();hd.position.set(0,.34,.07);g.add(hd);Ic(.11,fur,0,0,0,{p:hd,det:1});Ic(.055,cream,0,-.02,.08,{p:hd,det:1,noOL:1});
    [-1,1].forEach(s=>{Co(.035,.08,fur,s*.06,.07,-.01,5,{p:hd});Ic(.018,0x2a1a12,s*.045,.025,.095,{p:hd,noOL:1})});
    const tl=new THREE.Group();tl.position.set(0,.14,-.13);g.add(tl);Ic(.12,fur,0,.08,-.05,{p:tl,det:1,sy:1.3});Ic(.12,0xd58a4e,0,.27,-.04,{p:tl,det:1});Ic(.08,0xd58a4e,0,.36,.04,{p:tl,det:1});
    return{g,hd,tl,s:1}},
  bird(p,c=0x9a6b43,s=1){const g=new THREE.Group();p.add(g);
    Ic(.08,c,0,.09,0,{p:g,det:1,sy:.85});Ic(.05,0xf1e3c8,0,.07,.04,{p:g,det:1,noOL:1});
    const hd=new THREE.Group();hd.position.set(0,.16,.05);g.add(hd);Ic(.055,c===0x9a6b43?0x7a4f2e:c,0,0,0,{p:hd,det:1});
    const bk=Co(.018,.05,0xf2b53a,0,0,.05,4,{p:hd,noOL:1});bk.rotation.x=Math.PI/2;bk.position.set(0,-.005,.06);
    [-1,1].forEach(q=>Ic(.012,0x1a1310,q*.03,.015,.04,{p:hd,noOL:1}));
    const tl=B(.07,.015,.09,c,0,.09,-.09,{p:g});tl.rotation.x=-.4;
    g.scale.setScalar(s);return{g,hd,tl,s}},
  crab(p){const g=new THREE.Group();p.add(g);const c=0xe8583f;
    Ic(.13,c,0,.08,0,{p:g,det:1,sy:.5});
    [-1,1].forEach(q=>{Ic(.05,c,q*.17,.09,.08,{p:g,det:0});Cy(.008,.008,.07,c,q*.04,.1,.08,4,{p:g,noOL:1});Ic(.02,0x1a1310,q*.04,.18,.08,{p:g,noOL:1});
      for(let i=0;i<3;i++){const l=Cy(.01,.01,.12,c,q*.14,.0,-.04+i*.05,4,{p:g,noOL:1});l.rotation.z=q*1.1}});
    return{g,hd:null,tl:null,s:1,side:1}},
  turtle(p){const g=new THREE.Group();p.add(g);
    Ic(.32,0x5f9a5a,0,0,0,{p:g,det:1,sy:.45});Ic(.27,0xd8c58a,0,-.07,0,{p:g,det:1,sy:.25,noOL:1});
    Ic(.12,0x9cc98b,0,.0,.36,{p:g,det:1});[-1,1].forEach(q=>Ic(.018,0x1a1310,q*.06,.04,.44,{p:g,noOL:1}));
    const fl=[];[[-1,.12],[1,.12],[-1,-.2],[1,-.2]].forEach(([q,z],i)=>{const h=new THREE.Group();h.position.set(q*.26,-.02,z);g.add(h);const m=B(.26,.03,.11,0x9cc98b,q*.12,0,0,{p:h});fl.push({h,q,i})});
    return{g,fl}},
  cat(p){const g=new THREE.Group();p.add(g);const c=0xd9a066,st=0xb97b45;
    Cy(.42,.44,.06,0xc96a6a,0,0,0,16,{p:g});
    const bd=Ic(.3,c,0,.2,0,{p:g,det:1,sy:.55});bd.scale.x=1.15;
    [-.12,.04,.18].forEach(x=>{const s=B(.05,.02,.36,st,x,.33,0,{p:g,noOL:1});s.rotation.z=.15});
    const hd=new THREE.Group();hd.position.set(.26,.2,.16);g.add(hd);Ic(.16,c,0,0,0,{p:hd,det:1,sy:.9});
    [-1,1].forEach(q=>{const e=Co(.06,.1,c,q*.08,.1,-.02,4,{p:hd});e.rotation.z=-q*.3;B(.05,.008,.01,0x3a2418,q*.06+.02,.0,.14,{p:hd,noOL:1})});
    Ic(.02,0xe88b8b,.0,-.03,.15,{p:hd,noOL:1});
    const tl=new THREE.Group();tl.position.set(-.3,.12,.1);g.add(tl);const t=new THREE.Mesh(new THREE.TorusGeometry(.26,.055,6,14,Math.PI*1.1),mat(c));t.rotation.x=Math.PI/2;t.rotation.z=Math.PI*.55;t.position.set(.28,-.04,-.02);add(t,{p:tl});
    return{g,hd,tl,bd}}
};
function crSpot(test,tries=80){const isl=W.userData.isl;
  for(let i=0;i<tries;i++){let x,z;if(isl){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*.8;x=Math.cos(a)*r*(isl[0]-1.2);z=isl[2]+Math.sin(a)*r*(isl[1]-1.1)}else{x=-6+Math.random()*12;z=-3.2+Math.random()*7.2}
    if(!blocked(x,z)&&(typeof seatGap!=='function'||seatGap(x,z)>.9)&&(!test||test(x,z)))return[x,z]}return null}
function crPath(x0,z0,x1,z1){const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.2);for(let i=1;i<=n;i++){const f=i/n;if(blocked(x0+(x1-x0)*f,z0+(z1-z0)*f))return false}return true}
/* ตัวที่เดินบนพื้น: hop = กระโดดดึ๋ง (กระรอก นก), side = เดินข้าง (ปู) */
function walkers(kind,n,o={}){
  const list=[];for(let i=0;i<n;i++){const sp=crSpot();if(!sp)break;const holder=new THREE.Group();holder.userData.nb=1;W.add(holder);
    const m=kind==='bird'?CR.bird(holder,o.c,o.s):CR[kind](holder);holder.scale.setScalar(o.k||1.8);holder.position.set(sp[0],o.y||0,sp[1]);holder.rotation.y=Math.random()*6.3;
    list.push({m,h:holder,x:sp[0],z:sp[1],tx:sp[0],tz:sp[1],wait:Math.random()*3,hop:0,ph:Math.random()*6,peck:0})}
  const spd=o.spd||1.1,hopH=o.hopH||.22,hopT=o.hopT||.32;
  anim.push((t,dt)=>{dt=Math.min(dt||.016,.05);
    for(const c of list){const m=c.m;
      if(c.wait>0){c.wait-=dt;
        if(m.hd){if(kind==='bird'){c.peck=Math.max(0,c.peck-dt);if(c.peck<=0&&Math.random()<dt*.9)c.peck=.35;m.hd.rotation.x=c.peck>0?Math.sin(c.peck/.35*Math.PI)*.9:Math.sin(t*1.3+c.ph)*.08;m.hd.rotation.y=Math.sin(t*.9+c.ph)*.5}
          else{m.hd.rotation.y=Math.sin(t*1.7+c.ph)*.45;m.g.position.y=Math.abs(Math.sin(t*9+c.ph))*.004}}
        if(m.tl)m.tl.rotation.x=Math.sin(t*3+c.ph)*.12;
        if(c.wait<=0){for(let k=0;k<10;k++){const a=Math.random()*6.3,r=.6+Math.random()*(o.range||2.2);let [nx,nz]=inB(c.x+Math.cos(a)*r,c.z+Math.sin(a)*r);
            if(!blocked(nx,nz)&&(typeof seatGap!=='function'||seatGap(nx,nz)>.8)&&crPath(c.x,c.z,nx,nz)){c.tx=nx;c.tz=nz;break}}}
        continue}
      const dx=c.tx-c.x,dz=c.tz-c.z,d=Math.hypot(dx,dz);
      if(d<.05){c.x=c.tx;c.z=c.tz;c.wait=1.2+Math.random()*(o.rest||4);m.g.position.y=0;continue}
      const st=Math.min(d,spd*dt);c.x+=dx/d*st;c.z+=dz/d*st;
      const face=Math.atan2(dx,dz)+(m.side?Math.PI/2:0);let dr=face-c.h.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));c.h.rotation.y+=dr*Math.min(1,dt*10);
      if(m.side){m.g.position.y=Math.abs(Math.sin(t*14+c.ph))*.01}
      else{c.hop=(c.hop+dt/hopT)%1;m.g.position.y=Math.sin(c.hop*Math.PI)*hopH;m.g.rotation.x=-Math.sin(c.hop*Math.PI*2)*.15}
      c.h.position.set(c.x,o.y||0,c.z)}
  });return list}
function swimmer(n){for(let i=0;i<n;i++){const holder=new THREE.Group();holder.userData.nb=1;W.add(holder);const m=CR.turtle(holder);holder.scale.setScalar(1.5);
    const r=3.4+i*1.6,y=2.3+i*.7,sp=(.16+i*.04)*(i%2?-1:1),ph=i*2.1;
    anim.push((t)=>{const a=t*sp+ph;holder.position.set(Math.cos(a)*r*1.2,y+Math.sin(t*.7+ph)*.25,Math.sin(a)*r*.6-.6);holder.rotation.y=-a+(sp>0?0:Math.PI);holder.rotation.z=Math.sin(t*.7+ph)*.08;
      for(const f of m.fl){f.h.rotation.z=f.q*Math.sin(t*2.2+f.i*1.3)*.5;f.h.rotation.y=f.q*Math.sin(t*2.2+f.i*1.3+1)*.3}})}}
function sleepyCat(o={}){
  if(typeof clearance!=='function')return null;const sp=crSpot((x,z)=>clearance(x,z,1.4)>=1.1&&!hides(x,z)&&(o.test?o.test(x,z):true),200);if(!sp)return null;
  const holder=new THREE.Group();W.add(holder);const m=CR.cat(holder);holder.position.set(sp[0],0,sp[1]);holder.rotation.y=o.ry!=null?o.ry:(sp[0]>0?-.5:.5);holder.scale.setScalar(o.s||1.6);
  let tw=0;anim.push((t,dt)=>{m.bd.scale.y=.55*(1+Math.sin(t*1.6)*.05);m.hd.position.y=.2+Math.sin(t*1.6)*.006;
    m.tl.rotation.y=Math.sin(t*.8)*.12+(Math.sin(t*5.3)>.97?.25:0);
    tw-=dt||.016;if(tw<=0&&Math.random()<.004){tw=.25}m.hd.rotation.z=tw>0?Math.sin(tw*40)*.06:0});
  return holder}
function critters(id,dk){
  const N=isNight(dk);
  try{
    if(id==='camping'&&!N)walkers('squirrel',2,{spd:1.5,hopH:.2,hopT:.28,range:2.6});
    if(id==='sakura'&&!N)walkers('bird',3,{s:1.15,spd:.9,hopH:.09,hopT:.18,range:1.4,rest:3});
    if(id==='rooftop'&&!N)walkers('bird',3,{c:0x9aa3ad,s:1.5,spd:.7,hopH:.03,hopT:.22,range:1.6});
    if(id==='skyisland'&&!N)walkers('bird',2,{c:0xf2e6d0,s:1.2,spd:.9,hopH:.09,hopT:.18,range:1.6});
    if(id==='ocean'){walkers('crab',2,{spd:.55,range:1.6,rest:3});swimmer(2)}
    if(id==='library'||id==='bookstore'){if(sleepyCat({s:1.6}))computeObstacles()}
  }catch(e){console.warn('critters',e)}
}
