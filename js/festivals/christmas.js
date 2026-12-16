/* festivals/christmas.js — คริสต์มาส: ต้นไม้ ของขวัญ ตุ๊กตาหิมะ และซานต้า */
/* ---------- Christmas: big tree, growing gift pile, Santa, snowman, sleigh ---------- */
function xmasManual(){return festPref==='christmas'}
function santaTime(n=new Date()){if(xmasManual())return true;if(n.getMonth()!==11)return false;const d=n.getDate();return d===24||d===25||n.getHours()>=16}
function giftCount(n=new Date()){if(xmasManual()||n.getMonth()!==11||n.getDate()>=24)return 10;return Math.max(3,Math.min(10,3+Math.floor(n.getDate()*7/23)))}
function starShape(r){const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?sh.lineTo(x,y):sh.moveTo(x,y)}return sh}
function glowAt(p,x,y,z,col,sc,op){if(!glowTex)glowTex=new THREE.CanvasTexture(SPR.white);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:lin(col),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:op}));sp.position.set(x,y,z);sp.scale.setScalar(sc);p.add(sp);return sp}
/* หาที่ว่างสำหรับของชิ้นใหญ่ (ต้นคริสต์มาส ฯลฯ): ไม่ทับเฟอร์นิเจอร์และไม่บังที่นั่ง */
function clearance(x,z,max=2.2){if(blocked(x,z))return 0;for(let r=.2;r<=max;r+=.15){for(let i=0;i<16;i++){const a=i/16*Math.PI*2;if(blocked(x+Math.cos(a)*r,z+Math.sin(a)*r))return r}}return max}
function seatGap(x,z){let m=9;for(const s of seats)m=Math.min(m,Math.hypot(s[0]-x,s[2]-z));return m}
// ของสูงที่อยู่ด้านหน้า (ใกล้กล้อง) จะบังของข้างหลัง → ถ้าด้านหลังมีเฟอร์นิเจอร์หรือที่นั่ง ไม่วางตรงนั้น
function hides(x,z){if(z<1)return false;for(const dz of [1,1.6,2.2,2.8])for(const dx of [-.9,0,.9]){const px=x+dx,pz=z-dz;if(blocked(px,pz)||seats.some(s=>Math.hypot(s[0]-px,s[2]-pz)<.5))return true}return false}
function xmasSpot(cands,r,k=1){for(const [x,z] of cands){if(seatGap(x,z)<r||hides(x,z))continue;if(clearance(x,z,r*k+.05)>=r*k)return[x,z]}return null}
function bestSpot(need=1.35){let best=null,bc=0;const isl=W.userData.isl;for(let x=-6;x<=6;x+=.5)for(let z=-3;z<=4.5;z+=.5){if(isl&&Math.hypot(x/(isl[0]-1.3),(z-isl[2])/(isl[1]-1.2))>1)continue;if(hides(x,z))continue;const c=Math.min(clearance(x,z),seatGap(x,z)-.3),sc=Math.min(c,need)-(Math.abs(x)<3.2?.35:0);if(sc>bc){bc=sc;best=[x,z,c]}}return best?[[best[0],best[1]],Math.max(.6,Math.min(1,best[2]/need))]:null}
function gift(p,x,z,s,c,rc,ry,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
  B(s,s*.85,s,c,0,0,0,{p:g});B(s*1.06,s*.16,s*1.06,c,0,s*.74,0,{p:g});B(s*.16,s*.88,s*1.08,rc,0,0,0,{p:g,noOL:true});B(s*1.08,s*.88,s*.16,rc,0,0,0,{p:g,noOL:true});
  Ic(s*.16,rc,-s*.12,s*.98,0,{p:g,sy:.7,noOL:true});Ic(s*.16,rc,s*.12,s*.98,0,{p:g,sy:.7,noOL:true});return g}
function xmasTree(x,z,sc){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(sc);W.add(g);
  Cy(1.3,1.3,.04,0xfffaf3,0,0,0,24,{p:g,noOL:true});Cy(1.18,1.18,.05,0xc8503f,0,0,0,24,{p:g,noOL:true});
  Cy(.16,.22,.55,0x7a4f3a,0,0,0,8,{p:g});
  const tiers=[[1.2,1.15,.4,0x2f6a4a],[.98,1,.98,0x3a7a54],[.74,.88,1.5,0x2f6a4a],[.5,.78,1.98,0x3a7a54]];
  tiers.forEach(([r,h,y,c])=>{Co(r,h,c,0,y,0,9,{p:g});Co(r*1.02,h*.18,0xfffaf3,0,y+h*.82,0,9,{p:g,noOL:true}).scale.set(.32,1,.32)});
  const OC=[0xe8505a,0xffd65a,0xdfe6f2,0x6f9bd1,0xf4a3c0,0xe8505a];let k=0;
  tiers.forEach(([r,h,y],ti)=>{const n=[7,6,5,3][ti];for(let i=0;i<n;i++){const a=-Math.PI*.15+i/n*Math.PI*1.3+ti*.4,f=.28+((i*7)%3)*.12,rr=r*(1-f)*1.02,yy=y+h*f;const c=OC[k++%OC.length];Ic(.075+(i%2)*.025,c,Math.cos(a)*rr+.0,yy,Math.sin(a)*rr*.9+.06,{p:g,e:c&0x3f3f3f,det:1,noOL:true})}});
  const lights=[];for(let i=0;i<46;i++){const t=i/46,yy=.5+t*2.15,r=1.12*(1-t*.82),a=t*Math.PI*9;if(Math.sin(a)<-.35)continue;const c=[0xffe8a8,0xffb070,0xfff6d8,0xff8f8f,0x9fe0c0][i%5];
    Ic(.04,c,Math.cos(a)*r,yy,Math.sin(a)*r,{p:g,e:c,noOL:true,cs:false});lights.push([glowAt(g,Math.cos(a)*r,yy,Math.sin(a)*r+.03,c,.42,.75),Math.random()*6])}
  const st=new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(.3),{depth:.1,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),mat(0xffd65a,0xb88a10));st.position.set(0,2.98,-.05);add(st,{p:g,cs:false});
  const sg=glowAt(g,0,3.0,.1,0xfff0b0,1.6,.9);
  anim.push(t=>{st.rotation.y=Math.sin(t*.8)*.5;sg.material.opacity=.7+.25*Math.sin(t*2.4);sg.scale.setScalar(1.5+.2*Math.sin(t*2.4));for(const [sp,ph] of lights){const v=.5+.5*Math.sin(t*3+ph);sp.material.opacity=.3+.6*v}});
  W.userData.block=(W.userData.block||[]).concat([[x-1.4*sc,x+1.4*sc,z-1.3*sc,z+1.5*sc]]);
  return g}
function snowman(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-.25;W.add(g);
  Ic(.5,0xfffaf3,0,.45,0,{p:g,det:1});Ic(.36,0xfffaf3,0,1.08,0,{p:g,det:1});Ic(.26,0xfffaf3,0,1.55,0,{p:g,det:1});
  [-.09,.09].forEach(dx=>Ic(.035,0x2a1c18,dx,1.62,.23,{p:g,noOL:true}));Co(.05,.28,0xf08a3a,0,1.54,.3,6,{p:g,rx:Math.PI/2,noOL:true});
  [1.0,1.18].forEach(y=>Ic(.04,0x2a1c18,0,y,.34,{p:g,noOL:true}));
  Cy(.3,.3,.1,0xc8503f,0,1.3,0,14,{p:g});B(.12,.36,.05,0xc8503f,.18,.95,.27,{p:g,rz:.2});
  Cy(.2,.2,.04,0x2a1c18,0,1.76,0,14,{p:g});Cy(.14,.14,.26,0x2a1c18,0,1.78,0,14,{p:g});
  [[-1,0.95],[1,0.95]].forEach(([sx,y])=>Cy(.02,.02,.55,0x6e4630,sx*.42,y,0,5,{p:g,rz:-sx*1.1}));return g}
function candyCane(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;W.add(g);for(let i=0;i<7;i++)Cy(.06,.06,.15,i%2?0xfffaf3:0xe8505a,0,i*.15,0,8,{p:g,noOL:i>0});
  const tor=new THREE.Mesh(new THREE.TorusGeometry(.17,.06,8,14,Math.PI),mat(0xe8505a));tor.position.set(.17,1.05,0);add(tor,{p:g});return g}
let santaLbl=null;
function santa(S){const g=new THREE.Group();g.userData.nb=true;W.add(g);
  const body=new THREE.Group();g.add(body);
  [-.13,.13].forEach(x=>B(.17,.2,.24,0x2a1c18,x,0,.03,{p:body}));
  Cy(.36,.44,.72,0xd94a45,0,.18,0,12,{p:body});Cy(.46,.46,.09,0xfffaf3,0,.16,0,14,{p:body,noOL:true});
  Cy(.41,.42,.1,0x2a1c18,0,.5,0,14,{p:body,noOL:true});B(.15,.11,.04,0xffd65a,0,.5,.42,{p:body,noOL:true});
  B(.08,.5,.06,0xfffaf3,0,.6,.37,{p:body,noOL:true});
  Ic(.27,0xf6cfb0,0,1.2,0,{p:body,det:1});Ic(.25,0xfffaf3,0,1.06,.1,{p:body,det:1,sy:1.05});
  Ic(.1,0xfffaf3,-.08,1.16,.26,{p:body,sy:.55,noOL:true});Ic(.1,0xfffaf3,.08,1.16,.26,{p:body,sy:.55,noOL:true});
  Ic(.055,0xf0908a,0,1.21,.27,{p:body,noOL:true});[-.09,.09].forEach(x=>Ic(.03,0x2a1c18,x,1.29,.24,{p:body,noOL:true}));
  Cy(.29,.29,.1,0xfffaf3,0,1.36,0,14,{p:body});const hat=Co(.26,.52,0xd94a45,0,1.42,0,10,{p:body,rz:-.22});Ic(.08,0xfffaf3,.13,1.93,0,{p:body,noOL:true});
  Ic(.36,0x9c6b46,0,.95,-.38,{p:body,det:1,sy:1.1});Cy(.06,.06,.08,0xc8503f,0,1.33,-.38,8,{p:body,noOL:true});
  const armL=new THREE.Group();armL.position.set(-.42,.88,0);body.add(armL);Cy(.08,.1,.42,0xd94a45,0,-.42,0,8,{p:armL});Ic(.09,0x2a1c18,0,-.46,0,{p:armL,noOL:true});armL.rotation.z=-.25;
  const armR=new THREE.Group();armR.position.set(.42,.88,0);body.add(armR);Cy(.08,.1,.42,0xd94a45,0,0,0,8,{p:armR});Ic(.09,0x2a1c18,0,.46,0,{p:armR,noOL:true});
  g.scale.setScalar(.95);
  let [x,z]=seenSpot(0,2.5,6);g.position.set(x,0,z);let tx=null,tz=null,wait=1.5,say=0,sayT=4,face=0;
  if(santaLbl)santaLbl.remove();santaLbl=document.createElement('div');santaLbl.className='lbl santa-lbl';santaLbl.innerHTML='<b>ซานต้า</b><u></u>';$('#labels').appendChild(santaLbl);const el=santaLbl,uu=el.querySelector('u');
  const LINES=['โฮ่ โฮ่ โฮ่! 🎅','Merry Christmas!','ตั้งใจอ่านหนังสือนะ 🎁','เด็กดีได้ของขวัญ!','สู้ๆ นะ ⭐','ใกล้ได้พักแล้ว ☕'];
  const clear=(ax,az,bx,bz)=>{for(let i=1;i<=8;i++){const t=i/8;if(blocked(ax+(bx-ax)*t,az+(bz-az)*t))return false}return true};
  anim.push((t,dt)=>{if(!g.parent)return;
    if(tx==null){wait-=dt;armR.rotation.z=Math.sin(t*6)*.5+.4;body.position.y=0;if(wait<=0){for(let k=0;k<40;k++){const [nx,nz]=freeNear(...inB(-6+Math.random()*12,-2.5+Math.random()*7));if(Math.hypot(nx-x,nz-z)>1.5&&clear(x,z,nx,nz)&&canSee(nx,nz)){tx=nx;tz=nz;break}}if(tx==null)wait=1}}
    else{armR.rotation.z=Math.PI-.2+Math.sin(t*8)*.2;armR.rotation.z=.35+Math.sin(t*8)*.35;const ux=tx-x,uz=tz-z,d=Math.hypot(ux,uz),st=Math.min(d,1.1*dt);x+=ux/d*st;z+=uz/d*st;body.position.y=Math.abs(Math.sin(t*9))*.07;face=Math.atan2(ux,uz);if(d<.05){tx=null;wait=3+Math.random()*4;face=0}}
    g.rotation.y+=(face-g.rotation.y)*Math.min(1,dt*6);g.position.set(x,0,z);
    sayT-=dt;if(sayT<=0){if(say){say=0;uu.textContent='';sayT=6+Math.random()*8}else{say=1;uu.textContent=LINES[Math.random()*LINES.length|0];sayT=4}}
    if(el.isConnected&&host){const p=project(x,2.15,z);el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`;el.style.zIndex=1000-Math.round(p.z*1000)}});
  return g}
function xmasDeco(S,dk){
  if(santaLbl){santaLbl.remove();santaLbl=null}
  const C1=[[-4.6,-1.5],[4.6,-1.5],[-5.2,.6],[5.2,.6],[-3.4,-2.4],[3.4,-2.4],[0,-2.6],[-4.4,1.8],[4.4,1.8],[-4,2.7],[4,2.7],[-2.8,3.4],[2.8,3.4],[-5.4,2.8],[5.4,2.8]];
  let tp=xmasSpot(C1,1.2),sc=1;if(!tp){tp=xmasSpot(C1,1);sc=.85}if(!tp){tp=xmasSpot(C1,.85);sc=.72}if(!tp){const b=bestSpot(1.2);if(b){tp=b[0];sc=b[1]}}
  const T=tp||(spots(1)[0]||[-5.5,-2.4]);xmasTree(T[0],T[1],sc);
  const n=giftCount(),GC=[[0xe8505a,0xffd65a],[0x3a7a54,0xfffaf3],[0x6f9bd1,0xfffaf3],[0xffd65a,0xe8505a],[0xf4a3c0,0xfffaf3],[0xb58bd1,0xffd65a],[0xfffaf3,0xe8505a]];
  for(let i=0;i<n;i++){const a=Math.PI*(.15+.7*(i/(Math.max(1,n-1))))+(i%2?.12:-.05),r=(1.35+(i%3)*.32)*sc,s=(.34+((i*5)%4)*.07)*sc;const [c,rc]=GC[i%GC.length],gx=T[0]+Math.cos(a)*r,gz=T[1]+Math.sin(a)*r*.9;if(blocked(gx,gz)||seatGap(gx,gz)<.7)continue;gift(W,gx,gz,s,c,rc,i*.7)}
  if(n>=6)gift(W,T[0]+Math.cos(Math.PI*.5)*1.5*sc,T[1]+1.35*sc,.24*sc,0x6f9bd1,0xffd65a,.4,.39*sc);
  const sp=spots(3).filter(([x,z])=>Math.hypot(x-T[0],z-T[1])>3);
  if(sp[0]){if(S.out&&!S.bubble)snowman(sp[0][0],sp[0][1]);else{gift(W,sp[0][0]-.25,sp[0][1],.45,0xe8505a,0xffd65a,.3);gift(W,sp[0][0]+.3,sp[0][1]+.1,.35,0x3a7a54,0xfffaf3,-.4);candyCane(sp[0][0]+.05,sp[0][1]-.45,.6)}}
  if(sp[1]){candyCane(sp[1][0]-.2,sp[1][1],.3);candyCane(sp[1][0]+.2,sp[1][1]+.05,2.4)}
  computeObstacles();if(santaTime())santa(S)}
