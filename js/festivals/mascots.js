/* festivals/mascots.js — ตัวละครเดินเล่นของแต่ละเทศกาล (สิงโต คิวปิด นักวิทย์ ฯลฯ) */
/* --- small builders --- */
function krathong(p,x,z,s){const g=grp(0,0,s);g.position.set(x,0,z);p.add(g);Cy(.5,.42,.18,0x5f8f4e,0,0,0,12,{p:g});
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const c=Co(.11,.34,i%2?0xf7c6d6:0xfffaf3,Math.cos(a)*.3,.14,Math.sin(a)*.3,5,{p:g,cs:false,noOL:true});c.rotation.z=Math.cos(a)*.4;c.rotation.x=-Math.sin(a)*.4}
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;Ic(.07,[0xf2a33a,0xffd65a,0xe8505a][i%3],Math.cos(a)*.14,.3,Math.sin(a)*.14,{p:g,det:1,noOL:true})}
  Cy(.03,.03,.3,0xfffaf3,0,.22,0,6,{p:g,noOL:true});flame(g,0,.56,0,.8);return g}
function lionHead(body){B(.66,.56,.6,0xd23a32,0,.55,0,{p:body});B(.7,.1,.64,0xffd65a,0,.55,0,{p:body,noOL:true});B(.7,.08,.64,0xffd65a,0,1.08,0,{p:body,noOL:true});
  [-.17,.17].forEach(x=>{Ic(.13,0xfffaf3,x,.9,.3,{p:body,det:1});Ic(.065,0x2a1c18,x,.9,.41,{p:body,noOL:true})});Ic(.11,0xffd65a,0,1.2,.05,{p:body,det:1});
  B(.42,.12,.1,0xfffaf3,0,.62,.31,{p:body,noOL:true});[-.3,.3].forEach(x=>Ic(.12,0xfffaf3,x,1.0,-.05,{p:body,det:1}));Ic(.06,0x6fbf6a,0,1.2,.16,{p:body,noOL:true});
  const tail=new THREE.Group();tail.position.set(0,.55,-.3);body.add(tail);B(.6,.5,.9,0xffd65a,0,-.25,-.45,{p:tail});B(.62,.1,.92,0xd23a32,0,.05,-.45,{p:tail,noOL:true});
  [-.18,.18].forEach(x=>B(.12,.3,.12,0x2a1c18,x,-.55,-.7,{p:tail}));[-.15,.15].forEach(x=>B(.12,.25,.14,0x2a1c18,x,0,.05,{p:body}));return{shake:body,tail}}
function lanternSpirit(body){Cy(.3,.34,.6,0xffa848,0,.25,0,12,{p:body,e:0x8a3a00});Cy(.33,.33,.06,0xc8322a,0,.22,0,12,{p:body,noOL:true});Cy(.31,.31,.06,0xc8322a,0,.84,0,12,{p:body,noOL:true});
  eyes(body,.6,.31,.1,.04);blush(body,.5,.3,.18);B(.08,.03,.02,0x2a1c18,0,.5,.33,{p:body,noOL:true});[-.12,.12].forEach(x=>Cy(.035,.035,.22,0xc8322a,x,0,0,5,{p:body,noOL:true}));
  glowAt(body,0,.55,0,0xffb060,1.6,.55);Cy(.01,.01,.25,0xc8322a,0,.9,0,3,{p:body,noOL:true});return{}}
function rabbit(body){Ic(.32,0xfffaf3,0,.38,0,{p:body,det:1,sy:.95});Ic(.24,0xfffaf3,0,.78,.06,{p:body,det:1});
  [-.09,.09].forEach((x,i)=>{const e=Ic(.07,0xfffaf3,x,1.12,0,{p:body,sy:3});e.rotation.z=(i?-.15:.15);Ic(.035,0xf4a3c0,x,1.12,.05,{p:body,sy:2.6,noOL:true})});
  eyes(body,.82,.25,.085,.032);blush(body,.74,.22,.14);Ic(.03,0xf08a9a,0,.76,.28,{p:body,noOL:true});Ic(.09,0xfffaf3,0,.3,-.3,{p:body,det:1});return{}}
function elephant(body,col=0xa9b3c4){Ic(.42,col,0,.55,0,{p:body,det:1,sy:.9});Ic(.32,col,0,.95,.28,{p:body,det:1});
  [-.3,.3].forEach(x=>{const e=Cy(.24,.24,.05,col,x,.88,.2,12,{p:body});e.rotation.x=Math.PI/2;e.rotation.z=x>0?-.3:.3;Cy(.17,.17,.055,0xf4c3c8,x,.87,.22,12,{p:body,noOL:true}).rotation.x=Math.PI/2});
  const tr=new THREE.Group();tr.position.set(0,.85,.55);body.add(tr);Cy(.07,.09,.42,col,0,-.4,0,8,{p:tr});tr.rotation.x=-.9;
  eyes(body,1.02,.56,.11,.035);blush(body,.9,.55,.19);[[-.2,-.15],[.2,-.15],[-.2,.18],[.2,.18]].forEach(([x,z])=>Cy(.1,.1,.3,col,x,0,z,8,{p:body}));
  const tip=new THREE.Object3D();tip.position.set(0,-.42,0);tr.add(tip);return{trunk:tr,tip}}
function robot(body,c1=0x9fc4d8,c2=0xe8736a){B(.5,.5,.4,c1,0,.25,0,{p:body});B(.3,.18,.02,0x3b4a5a,0,.48,.2,{p:body,noOL:true});
  [[-.08,0xffd65a],[0,0x7fd0f0],[.08,0xe8505a]].forEach(([x,c])=>Ic(.03,c,x,.4,.22,{p:body,e:c,noOL:true}));
  B(.42,.34,.36,c1,0,.8,0,{p:body});B(.3,.12,.02,0x2a3540,0,.92,.18,{p:body,noOL:true});[-.07,.07].forEach(x=>Ic(.03,0x7fe0ff,x,.92,.2,{p:body,e:0x40a0c0,noOL:true}));
  Cy(.015,.015,.2,0x55505e,0,1.14,0,4,{p:body,noOL:true});const bulb=Ic(.06,c2,0,1.36,0,{p:body,e:c2,noOL:true});const gl=glowAt(body,0,1.36,0,c2,.5,.7);
  [-.14,.14].forEach(x=>B(.14,.22,.18,0x55505e,x,0,0,{p:body}));const armR=new THREE.Group();armR.position.set(.3,.42,0);body.add(armR);Cy(.04,.04,.3,0x55505e,0,0,0,5,{p:armR});Ic(.07,c2,0,.32,0,{p:armR});
  const key=new THREE.Group();key.position.set(0,.4,-.22);body.add(key);B(.04,.04,.14,0xffd65a,0,0,-.07,{p:key,noOL:true});B(.24,.12,.03,0xffd65a,0,-.06,-.15,{p:key,noOL:true});
  anim.push(t=>{key.rotation.z=t*4;gl.material.opacity=.4+.4*Math.abs(Math.sin(t*3))});return{arm:armR}}
function owl(body){Ic(.4,0xb07a54,0,.45,0,{p:body,det:1,sy:1.05});Ic(.28,0xf3e1c4,0,.4,.16,{p:body,det:1,sy:1.1});
  [-.15,.15].forEach(x=>{Ic(.12,0xfffaf3,x,.68,.3,{p:body,det:1});Ic(.06,0x2a1c18,x,.68,.4,{p:body,noOL:true})});Co(.05,.12,0xf2a33a,0,.55,.4,5,{p:body,rx:Math.PI,noOL:true});
  [-.2,.2].forEach(x=>Co(.07,.18,0xb07a54,x,.82,0,4,{p:body}));const cap=B(.5,.04,.5,0x2a1c18,0,.92,0,{p:body});Cy(.12,.14,.1,0x2a1c18,0,.85,0,4,{p:body});Ic(.04,0xffd65a,.24,.82,.2,{p:body,noOL:true});
  [-.08,.08].forEach(x=>B(.08,.08,.12,0xf2a33a,x,0,.08,{p:body}));return{}}
function ghost(body){Ic(.4,0xfffaf3,0,.85,0,{p:body,det:1});Co(.4,.7,0xfffaf3,0,.15,0,10,{p:body,rx:Math.PI});
  eyes(body,.9,.36,.12,.05);blush(body,.78,.34,.2);Cy(.06,.06,.02,0x2a1c18,0,.72,.38,8,{p:body,rx:Math.PI/2,noOL:true});glowAt(body,0,.7,0,0xe8f0ff,2,.35);
  const armR=new THREE.Group();armR.position.set(.36,.7,0);body.add(armR);Ic(.1,0xfffaf3,0,.12,0,{p:armR,sy:1.6});
  const bucket=Cy(.13,.1,.18,0xf08a3a,-.42,.45,.05,10,{p:body});eyes(body,.56,.17,.04,.016);return{arm:armR}}
function heartGuy(body){const h=new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(.55),{depth:.3,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),mat(0xe8505a));h.rotation.z=Math.PI;h.position.set(0,.75,-.15);add(h,{p:body});
  eyes(body,.85,.24,.12,.045);blush(body,.72,.22,.22);Cy(.05,.05,.02,0x2a1c18,0,.7,.24,8,{p:body,rx:Math.PI/2,noOL:true});
  [-.14,.14].forEach(x=>Cy(.04,.04,.35,0x8a2a30,x,0,0,5,{p:body,noOL:true}));[-.14,.14].forEach(x=>Ic(.07,0x8a2a30,x,.02,.04,{p:body,sy:.6,noOL:true}));
  const armR=new THREE.Group();armR.position.set(.42,.75,0);body.add(armR);Cy(.03,.03,.3,0x8a2a30,0,0,0,5,{p:armR,noOL:true});Ic(.06,0x8a2a30,0,.32,0,{p:armR,noOL:true});return{arm:armR}}
function goat(body){Ic(.38,0xfffaf3,0,.55,0,{p:body,det:1,sy:.8});for(let i=0;i<6;i++){const a=i/6*Math.PI*2;Ic(.16,0xfffaf3,Math.cos(a)*.28,.7,Math.sin(a)*.22,{p:body,det:1,noOL:true})}
  Ic(.25,0xf3e1c4,0,.95,.32,{p:body,det:1,sy:1.1});[-.12,.12].forEach((x,i)=>{const h=Co(.05,.22,0xd9a640,x,1.12,.25,5,{p:body});h.rotation.z=i?-.4:.4});[-.24,.24].forEach(x=>Ic(.08,0xf3e1c4,x,.98,.26,{p:body,sy:.5}));
  eyes(body,1.0,.53,.09,.032);blush(body,.9,.52,.15);[[-.18,-.15],[.18,-.15],[-.18,.15],[.18,.15]].forEach(([x,z])=>Cy(.06,.06,.3,0x8a6a54,x,0,z,6,{p:body}));
  const hat=Co(.14,.38,0x7fd0f0,0,1.2,.3,10,{p:body});hat.rotation.z=.2;Ic(.05,0xffd65a,.07,1.57,.3,{p:body,noOL:true});return{}}
function cupid(body){const sk=0xf6cfb0;Ic(.3,sk,0,.42,0,{p:body,det:1,sy:.95});Cy(.31,.27,.16,0xfffaf3,0,.14,0,12,{p:body});
  Ic(.27,sk,0,.9,.04,{p:body,det:1});for(let i=0;i<9;i++){const a=i/9*Math.PI*1.4-Math.PI*.2;Ic(.09,0xf2c94a,Math.cos(a)*.22,1.02+Math.sin(a)*.16,-.04+(i%2)*.06,{p:body,det:1,noOL:true})}Ic(.1,0xf2c94a,0,1.18,0,{p:body,det:1,noOL:true});
  eyes(body,.92,.27,.09,.034);blush(body,.82,.25,.16);Cy(.04,.04,.02,0xe0707a,0,.8,.27,8,{p:body,rx:Math.PI/2,noOL:true});
  const sash=B(.08,.62,.05,0xf4a3c0,0,.18,.24,{p:body,noOL:true});sash.rotation.z=.6;
  const wings=[];[-1,1].forEach(sd=>{const w=new THREE.Group();w.position.set(sd*.16,.6,-.22);body.add(w);for(let k=0;k<3;k++){const f=Ic(.21-k*.04,k?0xfffaf3:0xffe4ec,sd*(.2+k*.14),.1-k*.07,0,{p:w,sy:.55,noOL:k>0});f.scale.z=.35}wings.push([w,sd])});
  const armR=new THREE.Group();armR.position.set(.3,.5,.05);body.add(armR);Cy(.05,.05,.22,sk,0,0,0,6,{p:armR,noOL:true});
  const bow=new THREE.Mesh(new THREE.TorusGeometry(.26,.04,6,20,Math.PI),mat(0xe8a830,0x5a3a00));bow.position.set(-.38,.55,.2);bow.rotation.z=Math.PI/2;add(bow,{p:body});
  Cy(.006,.006,.52,0xfffaf3,-.38,.29,.18,3,{p:body,noOL:true});const ar=Cy(.012,.012,.6,0xb07a54,-.38,.55,.18,4,{p:body,noOL:true,rz:Math.PI/2});ar.position.set(-.38,.55,.18);
  const hs=new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(.07),{depth:.03,bevelEnabled:false}),mat(0xe8505a));hs.position.set(-.08,.55,.18);hs.rotation.z=-Math.PI/2;add(hs,{p:body,noOL:true});
  glowAt(body,0,.6,-.1,0xffd6e0,1.6,.35);anim.push(t=>{for(const [w,sd] of wings){w.rotation.y=sd*(.3+Math.sin(t*12)*.45)}});return{arm:armR}}
function scientist(body){const coat=0xf4f6fa;[-.11,.11].forEach(x=>{Cy(.06,.06,.25,0x3b4a6a,x,0,0,6,{p:body});B(.14,.08,.2,0x2a1c18,x,0,.03,{p:body,noOL:true})});
  Cy(.26,.36,.62,coat,0,.22,0,12,{p:body});B(.03,.5,.02,0xc9ced8,0,.3,.33,{p:body,noOL:true});[.12,.24,.36].forEach(y=>Ic(.022,0x9fb4c8,.05,y+.22,.32,{p:body,noOL:true}));
  B(.1,.08,.02,0x7fd0f0,-.14,.62,.25,{p:body,noOL:true});Cy(.01,.01,.12,0xe8505a,-.11,.62,.26,3,{p:body,noOL:true});Cy(.01,.01,.12,0x3b4a6a,-.15,.62,.26,3,{p:body,noOL:true});
  Ic(.27,0xf6cfb0,0,1.08,0,{p:body,det:1});for(let i=0;i<11;i++){const a=i/11*Math.PI*2;Ic(.11,0xdfe2e8,Math.cos(a)*.24,1.2+Math.sin(i*1.7)*.06,Math.sin(a)*.2-.04,{p:body,det:0,noOL:true})}Ic(.13,0xdfe2e8,0,1.34,-.02,{p:body,noOL:true});
  [-.1,.1].forEach(x=>{const g=new THREE.Mesh(new THREE.TorusGeometry(.075,.014,6,16),mat(0x3b3640));g.position.set(x,1.1,.24);add(g,{p:body,noOL:true});Ic(.028,0x2a1c18,x,1.1,.25,{p:body,noOL:true})});B(.06,.014,.01,0x3b3640,0,1.1,.25,{p:body,noOL:true});
  blush(body,1.0,.23,.17);Cy(.035,.035,.02,0xc0606a,0,.96,.26,8,{p:body,rx:Math.PI/2,noOL:true});Ic(.05,0xf0b8a0,0,1.04,.28,{p:body,noOL:true});
  const armR=new THREE.Group();armR.position.set(.34,.68,0);body.add(armR);Cy(.07,.08,.32,coat,0,0,0,6,{p:armR});Ic(.07,0xf6cfb0,0,.34,0,{p:armR,noOL:true});
  const fl=new THREE.Group();fl.position.set(-.36,.42,.16);body.add(fl);Cy(.04,.04,.12,0xdff3ff,0,.18,0,8,{p:fl,noOL:true,m:new THREE.MeshStandardMaterial({color:lin(0xdff3ff),transparent:true,opacity:.5})});
  Co(.13,.2,0xdff3ff,0,0,0,10,{p:fl,noOL:true,m:new THREE.MeshStandardMaterial({color:lin(0xdff3ff),transparent:true,opacity:.5})});Co(.11,.13,0x9be08a,0,0,0,10,{p:fl,e:0x3a8a3a,noOL:true,cs:false});glowAt(fl,0,.08,.05,0x9be08a,.6,.6);
  Cy(.07,.08,.3,coat,-.3,.5,0,6,{p:body,rz:-.5});
  const bub=[0,1,2].map(i=>Ic(.03,0xc8ffb0,0,.3,0,{p:fl,e:0x60c060,noOL:true,cs:false}));anim.push(t=>bub.forEach((b,i)=>{const k=(t*.7+i/3)%1;b.position.set(Math.sin(t*3+i)*.03,.3+k*.35,0);b.scale.setScalar(1-k)}));return{arm:armR}}
/* --- walking mascots --- */
const MASCOT={
 loykrathong:{name:'โคมน้อย',col:'#e8823a',build:lanternSpirit,float:1,lines:['ขอให้สอบผ่านฉลุย 🏮','ลอยความทุกข์ไปกับสายน้ำ','สุขสันต์วันลอยกระทง!','อธิษฐานแล้วรึยัง ✨']},
 cny:{name:'สิงโตน้อย',col:'#c8322a',build:lionHead,shake:1,lines:['ซินเจียยู่อี่ 🧧','ขอให้รวยๆ เฮงๆ','เรียนเก่งได้อั่งเปา!','ตุ้งแช่ ตุ้งแช่ 🥁']},
 teacher:{name:'นกฮูกคุณครู',col:'#8a5a3a',build:owl,hop:1,lines:['ขอบคุณคุณครูนะ 🌼','วันนี้ทวนบทไหนแล้ว?','สู้ๆ นักเรียน!','ฮู้ ฮู้ ตั้งใจเรียน 📚']},
 moon:{name:'กระต่ายจันทร์',col:'#b58bd1',build:rabbit,hop:1,lines:['ไหว้พระจันทร์กัน 🌕','ขนมไหว้พระจันทร์อร่อยนะ','คืนนี้พระจันทร์สวยจัง','อ่านหนังสือใต้แสงจันทร์ ✨']},
 thai:{name:'ช้างน้อย',col:'#7fae9a',build:b=>elephant(b),lines:['รักษ์ภาษาไทย 🇹🇭','ก เอ๋ย ก ไก่','สะกดถูกไหมน้า?','อ่านออกเขียนได้ เก่งมาก!']},
 science:{name:'นักวิทย์',col:'#4a8ab0',build:scientist,lines:['ยูเรก้า! 💡','E = mc² ⚡','ทดลองต่อกันเถอะ 🧪','สงสัยอะไร ลองหาคำตอบดู 🔬','อยากไปดวงจันทร์ 🚀']},
 newyear:{name:'แพะปาร์ตี้',col:'#6f9bd1',build:goat,hop:1,lines:['สวัสดีปีใหม่! 🎉','ปีนี้ต้องปังกว่าเดิม','ตั้งเป้าหมายรึยัง?','เคาท์ดาวน์กัน! 🎆']},
 valentine:{name:'คิวปิด',col:'#e8505a',build:cupid,float:1,lines:['ยิงศรรักแล้วนะ 💘','เป็นกำลังใจให้นะ 💕','Happy Valentine!','รักตัวเองด้วยน้า 💗']},
 songkran:{name:'ช้างสาดน้ำ',col:'#4a9ad0',build:b=>elephant(b,0xb8c8dc),spray:1,lines:['สาดน้ำ สาดน้ำ! 💦','สุขสันต์วันสงกรานต์','เย็นชื่นใจ','ระวังเปียกนะ 🌊']},
 halloween:{name:'ผีน้อย',col:'#6a4a8a',build:ghost,float:1,lines:['Trick or treat! 🎃','บู้ว! ตกใจมั้ย 👻','ขอขนมหน่อย 🍬','อย่าอ่านหนังสือดึกนะ']}
};
let festLbls=[];
function mascot(o){const g=new THREE.Group();g.userData.nb=true;W.add(g);const body=new THREE.Group();g.add(body);const parts=o.build(body)||{};g.scale.setScalar(o.scale||.95);
  let [x,z]=seenSpot(0,2.5,6);g.position.set(x,0,z);let tx=null,tz=null,wait=1.5,say=0,sayT=3+Math.random()*3,face=0;
  const el=document.createElement('div');el.className='lbl fest-lbl';el.innerHTML='<b></b><u></u>';el.querySelector('b').textContent=o.name;el.querySelector('b').style.cssText=`background:${o.col}!important;color:#fff8f2!important`;$('#labels').appendChild(el);festLbls.push(el);const uu=el.querySelector('u');
  let spray=null;if(o.spray&&parts.tip){const n=40;spray=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.045,0),new THREE.MeshBasicMaterial({color:lin(0x8fd8ff),transparent:true,opacity:.85}),n);spray.userData.nb=true;spray.frustumCulled=false;W.add(spray);spray.P=[...Array(n)].map(()=>({age:9}))}
  const dd=new THREE.Object3D(),wp=new THREE.Vector3();
  const clear=(ax,az,bx,bz)=>{for(let i=1;i<=8;i++){const t=i/8;if(blocked(ax+(bx-ax)*t,az+(bz-az)*t))return false}return true};
  anim.push((t,dt)=>{if(!g.parent)return;let moving=false;
    if(tx==null){wait-=dt;if(parts.arm)parts.arm.rotation.z=Math.sin(t*6)*.5+.4;if(wait<=0){for(let k=0;k<40;k++){const [nx,nz]=freeNear(...inB(-6+Math.random()*12,-2.5+Math.random()*7));if(Math.hypot(nx-x,nz-z)>1.5&&clear(x,z,nx,nz)&&canSee(nx,nz)){tx=nx;tz=nz;break}}if(tx==null)wait=1}}
    else{moving=true;if(parts.arm)parts.arm.rotation.z=.3+Math.sin(t*8)*.3;const ux=tx-x,uz=tz-z,d=Math.hypot(ux,uz),st=Math.min(d,(o.hop?1.3:1)*dt);if(d>1e-6){x+=ux/d*st;z+=uz/d*st}face=Math.atan2(ux,uz);if(d<.05||d<=st){x=tx;z=tz;tx=null;wait=3+Math.random()*4;face=0}}
    body.position.y=o.float?.35+Math.sin(t*2)*.12:moving?(o.hop?Math.abs(Math.sin(t*7))*.28:Math.abs(Math.sin(t*9))*.06):0;
    if(o.shake){body.rotation.z=Math.sin(t*(moving?10:4))*.12;if(parts.tail)parts.tail.rotation.y=Math.sin(t*5)*.25}
    if(parts.trunk)parts.trunk.rotation.x=-.9+Math.sin(t*(spray&&!moving?2.5:1.5))*.25;
    g.rotation.y+=(face-g.rotation.y)*Math.min(1,dt*6);g.position.set(x,0,z);
    if(spray){const on=!moving&&Math.sin(t*1.3)>0;parts.tip.getWorldPosition(wp);spray.P.forEach((p,i)=>{p.age+=dt;if(p.age>1.1&&on&&Math.random()<.5){p.age=0;p.x=wp.x;p.y=wp.y;p.z=wp.z;const a=g.rotation.y+(Math.random()-.5)*.6;p.vx=Math.sin(a)*1.8;p.vz=Math.cos(a)*1.8;p.vy=2+Math.random()*1.2}
      if(p.age<1.1){p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=6*dt}dd.position.set(p.x||0,Math.max(0,p.y||0),p.z||0);dd.scale.setScalar(p.age<1.1&&p.y>0?1:.001);dd.updateMatrix();spray.setMatrixAt(i,dd.matrix)});spray.instanceMatrix.needsUpdate=true}
    sayT-=dt;if(sayT<=0){if(say){say=0;uu.textContent='';sayT=6+Math.random()*8}else{say=1;uu.textContent=o.lines[Math.random()*o.lines.length|0];sayT=4}}
    if(el.isConnected&&host){const p=project(x,(o.float?2.2:1.85)*(o.scale||.95)+.1,z);el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`;el.style.zIndex=1000-Math.round(p.z*1000)}});
  return g}
