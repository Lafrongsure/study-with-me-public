/* characters/actors.js — ตัวละครในฉาก 3D: สร้าง วาง เดิน นั่ง และป้ายชื่อ */
/* ---------- actors (sprites + labels) ---------- */
const A=new Map(),texC=new Map();
function plushTex(animal,st,bub,fit){const k=animal+'|'+st+'|'+(bub?1:0)+'|'+JSON.stringify(cleanFit(fit));if(texC.has(k))return texC.get(k);const c=document.createElement('canvas');c.width=256;c.height=260;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const img=new Image();img.onload=()=>{c.getContext('2d').drawImage(img,0,0,256,260);t.needsUpdate=true};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(plush(animal,st,bub,true,fit));texC.set(k,t);return t}
let haloTex=null,blobT=null,CASTG=null;
/* แผ่นล่องหนที่ส่งเงาเป็นรูปตุ๊กตา ใช้กับตัวประกอบในฉากที่เป็นภาพ 2D (เช่น แมวในร้านหนังสือ) */
function spriteCaster(tex,x,y,z,w,h){const m=new THREE.Mesh(CASTG||(CASTG=new THREE.PlaneGeometry(1,1).translate(0,.5,0)),new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,transparent:true,opacity:0,side:THREE.DoubleSide,shadowSide:THREE.DoubleSide}));
  m.castShadow=true;m.raycast=()=>{};m.userData.nb=1;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaTest:.5,side:THREE.DoubleSide,map:tex});
  m.position.set(x,y-.04*h,z);m.scale.set(w,h,1);m.rotation.set(-Math.asin(Math.min(1,sunDir.y))*.62,Math.atan2(sunDir.x,sunDir.z),0,'YXZ');return m}
function blobTex(){if(blobT)return blobT;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(58,32,16,.42)');gr.addColorStop(.45,'rgba(58,32,16,.26)');gr.addColorStop(1,'rgba(58,32,16,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);blobT=new THREE.CanvasTexture(c);return blobT}
function halo(){if(haloTex)return haloTex;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,220,140,.9)');gr.addColorStop(.5,'rgba(255,190,90,.3)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);haloTex=new THREE.CanvasTexture(c);return haloTex}
const stOf=(act,walking)=>walking?'open':act==='study'?'focus':act==='sleep'?'idle':(act==='idle'||act==='play'||!ACTS[act])?'open':act;
function actor(id){let a=A.get(id);if(a)return a;
  const g=new THREE.Group(),sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,alphaTest:.04,depthWrite:false}));sp.center.set(.5,.03);g.add(sp);
  const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:halo(),transparent:true,depthWrite:false,opacity:.55}));hl.scale.set(2.4,2.4,1);hl.position.y=.8;hl.visible=false;g.add(hl);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshBasicMaterial({map:blobTex(),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;g.add(sh);
  /* เงาจริงของตัวละคร: แผ่นล่องหนที่ส่งเงาตามรูปตุ๊กตาลงพื้น โต๊ะ และเก้าอี้ ตามทิศแสงแดด */
  const cast=new THREE.Mesh(CASTG||(CASTG=new THREE.PlaneGeometry(1,1).translate(0,.5,0)),new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,transparent:true,opacity:0,side:THREE.DoubleSide,shadowSide:THREE.DoubleSide}));
  cast.castShadow=true;cast.receiveShadow=false;cast.raycast=()=>{};cast.userData.nb=1;cast.frustumCulled=false;
  cast.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaTest:.5,side:THREE.DoubleSide});
  const el=document.createElement('div');el.className='lbl';el.innerHTML='<u></u><i></i><b></b>';$('#labels').appendChild(el);
  if(actorG)actorG.add(cast);
  a={g,sp,hl,sh,cast,el,key:'',cur:null,tg:{x:0,y:0,z:0},d:{}};if(actorG)actorG.add(g);A.set(id,a);return a}
function setActor(id,d){const a=actor(id);a.d=d;let tx=d.x,ty=0,tz=d.z;a.top=false;if(d.seat>=0&&seats[d.seat]&&!d.walking){const st=seats[d.seat];[tx,ty,tz]=st;if(st[3])a.top=true;else tz+=.3}a.tg={x:tx,y:ty,z:tz};if(!a.cur||d.me)a.cur={x:tx,y:ty,z:tz};
  const st=stOf(d.act,d.walking),bub=!!SCENES[curScene||bg].bubble,k=d.animal+'|'+st+'|'+bub+'|'+JSON.stringify(d.fit||{});if(a.key!==k&&renderer){a.sp.material.map=plushTex(d.animal,st,bub,d.fit);a.sp.material.needsUpdate=true;a.cast.customDepthMaterial.map=a.sp.material.map;a.cast.customDepthMaterial.needsUpdate=true;a.key=k}
  a.el.classList.toggle('me',!!d.me);const b=a.el.querySelector('b'),i=a.el.querySelector('i');if(b.textContent!==d.name)b.textContent=d.name;const tm=d.time||'';if(i.textContent!==tm)i.textContent=tm;const u=a.el.querySelector('u'),sy=d.say||'';if(u.textContent!==sy)u.textContent=sy}
function dropActor(id){const a=A.get(id);if(!a)return;a.g.parent&&a.g.parent.remove(a.g);a.cast.parent&&a.cast.parent.remove(a.cast);a.el.remove();A.delete(id)}
function actorEl(id){const a=A.get(id==='me'||id===myPeer?'me':id);return a?a.el:null}
function stepActors(dt,t){if(!renderer||!host)return;const S=2.0*(SCENES[curScene||bg].bubble?1.12:1);
  for(const [id,a] of A){const d=a.d;if(!a.cur)continue;const k=Math.min(1,dt*9);if(!d.me){a.cur.x+=(a.tg.x-a.cur.x)*k;a.cur.y+=(a.tg.y-a.cur.y)*k;a.cur.z+=(a.tg.z-a.cur.z)*k}
    const walk=d.walking,bob=walk?Math.abs(Math.sin(t*11+a.cur.x))*.14:d.act==='wave'?Math.abs(Math.sin(t*7))*.18:d.act==='dance'?Math.abs(Math.sin(t*6))*.25:d.act==='love'?Math.abs(Math.sin(t*3))*.1:d.act==='stretch'?Math.abs(Math.sin(t*1.5))*.08:FOCUS_ACTS.has(d.act)?Math.sin(t*2)*.03:0;
    const lie=!walk&&d.act==='sleep'&&d.seat>=0&&seats[d.seat]&&seats[d.seat][4]==='bed';
    a.g.position.set(a.cur.x,a.cur.y,a.cur.z);const behind=d.seat>=0&&!walk&&!a.top&&!lie;a.sp.material.depthTest=behind;a.sp.renderOrder=behind?0:10;a.hl.material.depthTest=behind;a.hl.renderOrder=behind?0:9;const lift=lie?0:(a.top&&!walk)?1.1:behind?0:.55;if(lie){const st=seats[d.seat];a.g.position.set(st[0],st[1]-.05,st[2]-.62);a.sp.material.depthTest=true;a.sp.renderOrder=0}if(lift){const v=camera.position.clone().sub(a.g.position).normalize().multiplyScalar(lift);a.g.position.add(v)}a.sp.position.y=bob;a.sp.scale.set(S*(d.face<0?-1:1),S*1.015,1);
    a.el.classList.toggle('zzz',d.act==='sleep'&&!walk);if(lie){a.sp.position.y=.2*S+Math.sin(t*1.6)*.012}
    a.sp.material.rotation=lie?(Math.PI/2-.12)*(d.face<0?-1:1):walk?Math.sin(t*11+a.cur.x)*.12:d.act==='sleep'?.3*(d.face<0?-1:1):d.act==='dance'?Math.sin(t*6)*.2:d.act==='music'?Math.sin(t*2.4)*.08:0;
    a.hl.visible=FOCUS_ACTS.has(d.act)&&!walk;a.sh.visible=a.cur.y<.1;
    {const c=a.cast,sx=S*(d.face<0?-1:1);c.position.set(a.cur.x,a.cur.y+bob-.06*S,a.cur.z);c.scale.set(sx*.92,S*1.015,1);c.rotation.set(-Math.asin(Math.min(1,sunDir.y))*.62,Math.atan2(sunDir.x,sunDir.z),0,'YXZ');c.visible=!!a.sp.material.map&&!lie;if(c.parent!==actorG&&actorG)actorG.add(c)}
    const p=lie?project(a.g.position.x,a.g.position.y+S*.72,a.g.position.z):project(a.cur.x,a.cur.y+S*1.02+bob,a.cur.z);a.el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`;a.el.style.zIndex=1000-Math.round(p.z*1000)}}
