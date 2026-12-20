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
  let [x,z]=seenSpot(0,2.5,6);g.position.set(x,0,z);let seeT=1,tx=null,tz=null,wait=1.5,say=0,sayT=4,face=0;
  if(santaLbl)santaLbl.remove();santaLbl=document.createElement('div');santaLbl.className='lbl santa-lbl';santaLbl.innerHTML='<b>ซานต้า</b><u></u>';$('#labels').appendChild(santaLbl);const el=santaLbl,uu=el.querySelector('u');
  const LINES=['โฮ่ โฮ่ โฮ่! 🎅','Merry Christmas!','ตั้งใจอ่านหนังสือนะ 🎁','เด็กดีได้ของขวัญ!','สู้ๆ นะ ⭐','ใกล้ได้พักแล้ว ☕'];
  const clear=(ax,az,bx,bz)=>{for(let i=1;i<=8;i++){const t=i/8;if(blocked(ax+(bx-ax)*t,az+(bz-az)*t))return false}return true};
  anim.push((t,dt)=>{/* ป้ายชื่อแสดงเฉพาะซานต้าในฉากที่เปิดอยู่ (ฉากที่สร้างไว้ทำรูปตัวอย่างไม่ต้องมีป้าย) */
    if(g.parent!==W){if(el.isConnected)el.remove();if(santaLbl===el)santaLbl=null;return}if(!el.isConnected){$('#labels').appendChild(el);santaLbl=el}
    if(tx==null){wait-=dt;seeT-=dt;if(seeT<=0){seeT=1;if(!canSee(x,z))wait=Math.min(wait,0)}armR.rotation.z=Math.sin(t*6)*.5+.4;body.position.y=0;if(wait<=0){for(let k=0;k<40;k++){const [nx,nz]=freeNear(...inB(-6+Math.random()*12,-2.5+Math.random()*7));if(Math.hypot(nx-x,nz-z)>1.5&&clear(x,z,nx,nz)&&canSee(nx,nz)&&canSee((x+nx)/2,(z+nz)/2)){tx=nx;tz=nz;break}}if(tx==null)wait=1}}
    else{armR.rotation.z=Math.PI-.2+Math.sin(t*8)*.2;armR.rotation.z=.35+Math.sin(t*8)*.35;const ux=tx-x,uz=tz-z,d=Math.hypot(ux,uz),st=Math.min(d,1.1*dt);if(d>1e-6){x+=ux/d*st;z+=uz/d*st}body.position.y=Math.abs(Math.sin(t*9))*.07;face=Math.atan2(ux,uz);if(d<.05||d<=st){x=tx;z=tz;tx=null;wait=3+Math.random()*4;face=0}}
    if(!isFinite(x)||!isFinite(z)){[x,z]=freeNear(0,1.5);tx=null;wait=1}g.rotation.y+=(face-g.rotation.y)*Math.min(1,dt*6);g.position.set(x,0,z);
    sayT-=dt;if(sayT<=0){if(say){say=0;uu.textContent='';sayT=6+Math.random()*8}else{say=1;uu.textContent=LINES[Math.random()*LINES.length|0];sayT=4}}
    if(el.isConnected&&host){const p=project(x,2.15,z);el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`;el.style.zIndex=1000-Math.round(p.z*1000)}});
  return g}
function xmasDeco(S,dk){
  if(santaLbl){santaLbl.remove();santaLbl=null}
  if(S===SCENES.camping){campXmas(dk);computeObstacles();if(santaTime())santa(S);return}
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

/* ---------- ลานแคมป์ช่วงคริสต์มาส: จัดเต็ม ----------
   ต้นสนทุกต้นมีหิมะ ไฟประดับ และลูกบอล ต้นใหญ่ด้านหลังเป็นต้นคริสต์มาสหลักพร้อมดาวและกองของขวัญ
   บ่อน้ำกลายเป็นน้ำแข็ง ครอบครัวสโนว์แมน เลื่อนซานต้ากับกวางเรนเดียร์ พวงหรีดที่เต็นท์ โกโก้ร้อนบนตอไม้ หิมะเป็นหย่อมๆ */
function campXmas(dk) {
  const N = dk || curTod() === 'night' || curTod() === 'evening', WH = 0xfffaf3, LC = [0xffe8a8, 0xffb070, 0xfff6d8, 0xff8f8f, 0x9fe0c0], OC = [0xe8505a, 0xffd65a, 0xdfe6f2, 0x6f9bd1, 0xf4a3c0];
  const PINES = [[-6.2, -1.6, 1.2], [-5.2, -3, 1.5], [-3, -3.8, 1.3], [1.6, -3.9, 1.6], [4, -3.4, 1.2], [6, -2, 1.4], [6.6, 1.4, 1], [-6.8, 2, 1]];
  const lights = [];
  PINES.forEach(([x, z, s], pi) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); W.add(g); g.userData.nb = 1;
    [[1.05, 1.4, .55], [.82, 1.2, 1.25], [.58, 1, 1.95]].forEach(([r, h, y]) => { Co(r * s * 1.02, h * s * .22, WH, 0, (y + h * .78) * s, 0, 7, { p: g, noOL: true }).scale.set(.36, 1, .36); for (let k = 0; k < 4; k++) { const a = k * 1.6 + pi; Ic(.09 * s, WH, Math.cos(a) * r * s * .78, (y + .12) * s, Math.sin(a) * r * s * .78, { p: g, noOL: true, cs: false, sy: .45 }) } });
    const nL = Math.round(18 * s), hTop = 2.85 * s;
    for (let i = 0; i < nL; i++) { const t = i / nL, yy = .55 * s + t * (hTop - .7 * s), r = 1.02 * s * (1 - t * .8), a = t * Math.PI * 7 + pi; if (Math.sin(a) < -.4) continue; const c = LC[(i + pi) % 5]; Ic(.045, c, Math.cos(a) * r, yy, Math.sin(a) * r, { p: g, e: c, noOL: true, cs: false }); lights.push([glowAt(g, Math.cos(a) * r, yy, Math.sin(a) * r + .03, c, .4, .7), Math.random() * 6]) }
    for (let i = 0; i < Math.round(5 * s); i++) { const t = .15 + (i * .17) % .7, a = i * 2.1 + pi, r = 1.02 * s * (1 - t * .8) * .92, c = OC[(i + pi) % 5]; Ic(.08, c, Math.cos(a) * r, .55 * s + t * (hTop - .7 * s), Math.sin(a) * r + .05, { p: g, e: c & 0x3f3f3f, det: 1, noOL: true, cs: false }) }
  });
  // ดาวบนต้นสนใหญ่ด้านหลัง (ต้นคริสต์มาสหลัก)
  const [mx, mz, ms] = PINES[3], st = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(.36), { depth: .1, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }), mat(0xffd65a, 0xb88a10));
  st.position.set(mx, 2.95 * ms + .25, mz); add(st, { cs: false }); st.userData.nb = 1; const sg = glowAt(W, mx, 2.95 * ms + .28, mz + .1, 0xfff0b0, 2, .9);
  anim.push(t => { st.rotation.y = Math.sin(t * .8) * .5; sg.material.opacity = .7 + .25 * Math.sin(t * 2.4); for (const [sp, ph] of lights) sp.material.opacity = .3 + .55 * (.5 + .5 * Math.sin(t * 3 + ph)) });
  // กองของขวัญใต้ต้นใหญ่
  const GC = [[0xe8505a, 0xffd65a], [0x3a7a54, WH], [0x6f9bd1, WH], [0xffd65a, 0xe8505a], [0xf4a3c0, WH], [0xb58bd1, 0xffd65a], [WH, 0xe8505a]], n = giftCount();
  for (let i = 0; i < n + 2; i++) { const a = Math.PI * (.12 + .76 * i / (n + 1)), r = 1.75 + (i % 2) * .4, gx = mx + Math.cos(a) * r, gz = mz + Math.sin(a) * r * .8; const [c, rc] = GC[i % GC.length]; gift(W, gx, gz, .32 + (i * 5 % 4) * .07, c, rc, i * .7) }
  // บ่อน้ำกลายเป็นน้ำแข็ง + ประกายบนน้ำแข็ง
  const riv = W.userData.riv; if (riv) { riv.material.color.copy(lin(N ? 0x9cc4e0 : 0xd8f0fa)); riv.material.opacity = .95 }
  particles(10, new THREE.OctahedronGeometry(.05), 0xffffff, (p) => { p.x = -6.4 + Math.random() * 3.6; p.z = 3 + Math.random() * .8; p.y = .2; p.ph = Math.random() * 6; p.life = 1 + Math.random() * 2; return p }, (p, dt, t) => { p.s = Math.max(.05, Math.sin((t + p.ph) * 3)) * 1.4; p.life -= dt; return p.life < 0 });
  // ครอบครัวสโนว์แมน
  snowman(5.4, 3.2); const kid = snowman(6.2, 2.5); kid.scale.setScalar(.62); kid.rotation.y = -.7;
  // เลื่อนซานต้า + กวางเรนเดียร์ 2 ตัว (ด้านหน้าซ้าย)
  const sl = new THREE.Group(); sl.position.set(-2.9, 0, 4.35); sl.rotation.y = -.12; W.add(sl);
  B(1.5, .45, .8, 0xc8503f, 0, .22, 0, { p: sl }); B(1.56, .08, .86, 0xffd65a, 0, .67, 0, { p: sl, cs: false }); B(.22, .65, .8, 0xc8503f, -.72, .22, 0, { p: sl }); const nose = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 6, 12, Math.PI), mat(0xc8503f)); nose.position.set(.8, .55, 0); nose.rotation.y = Math.PI / 2; nose.rotation.x = Math.PI / 2; sl.add(nose);
  [-.32, .32].forEach(dz => { Cy(.04, .04, 1.9, 0xffd65a, .1, .06, dz, 6, { p: sl, rz: Math.PI / 2, cs: false }); const cu = new THREE.Mesh(new THREE.TorusGeometry(.16, .035, 5, 10, Math.PI), mat(0xffd65a)); cu.position.set(1.05, .2, dz); cu.rotation.z = -Math.PI / 2; sl.add(cu); [-.45, .45].forEach(dx => Cy(.03, .03, .2, 0xffd65a, dx, .05, dz, 4, { p: sl, cs: false })) });
  Ic(.42, 0x8a5a3c, -.15, .95, 0, { p: sl, det: 1 }); Cy(.06, .1, .2, 0xc9a46a, -.15, 1.32, 0, 6, { p: sl, cs: false });
  [[0xe8505a, 0xffd65a, .35, .7, .2], [0x6f9bd1, WH, .45, .72, -.2], [0x3a7a54, WH, .2, 1.1, .15]].forEach(([c, rc, x, y, z], i) => gift(sl, x, z, .26, c, rc, i, y));
  const deer = (x, z, ry, ph) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; W.add(g); const C = 0xa8764f, D = 0x7a4f3a;
    Ic(.36, C, 0, .78, 0, { p: g, det: 1 }).scale.set(1.45, .85, .8); [[-.3, -.16], [-.3, .16], [.3, -.16], [.3, .16]].forEach(([dx, dz]) => Cy(.05, .06, .6, D, dx, 0, dz, 5, { p: g }));
    const hd = new THREE.Group(); hd.position.set(.5, 1.05, 0); g.add(hd); Cy(.1, .13, .4, C, 0, -.2, 0, 6, { p: hd, rz: -.5 }); Ic(.19, C, .1, .15, 0, { p: hd }); Ic(.1, 0xf3e2c8, .27, .1, 0, { p: hd, noOL: true }); Ic(.045, 0x2a1c18, .37, .12, 0, { p: hd, noOL: true });
    [-1, 1].forEach(a => { Ic(.03, 0x2a1c18, .17, .22, a * .12, { p: hd, noOL: true }); Cy(.02, .025, .3, 0xd9c08a, 0, .4, a * .1, 4, { p: hd, rx: a * .35, cs: false }); Cy(.015, .02, .16, 0xd9c08a, .06, .48, a * .17, 4, { p: hd, rz: -.8, rx: a * .4, cs: false }); Co(.06, .12, C, -.06, .3, a * .17, 4, { p: hd, rx: a * 1.2, cs: false, noOL: true }) });
    Cy(.12, .12, .06, 0xc8503f, .32, .92, 0, 10, { p: g, rz: -.4, cs: false }); Ic(.05, 0xffd65a, .4, .86, 0, { p: g, cs: false, noOL: true });
    anim.push(t => { hd.rotation.z = Math.sin(t * .9 + ph) * .08; hd.rotation.x = Math.sin(t * .6 + ph) * .1 }) };
  deer(-1.2, 4.55, -.08, 0); deer(-.3, 4.15, -.12, 2);
  Cy(.01, .01, 1.9, 0x8a5a3c, -1.65, .8, 4.45, 3, { rz: Math.PI / 2, ry: -.15, cs: false, noOL: true });
  // พวงหรีดที่ประตูเต็นท์
  const wr = new THREE.Mesh(new THREE.TorusGeometry(.26, .09, 6, 14), mat(0x2f6a4a)); wr.position.set(-3.4, 1.55, -.55); W.add(wr); outline(wr);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; Ic(.04, 0xe8505a, -3.4 + Math.cos(a) * .26, 1.55 + Math.sin(a) * .26, -.47, { noOL: true, cs: false }) } B(.18, .12, .04, 0xe8505a, -3.4, 1.22, -.45, { cs: false });
  // โกโก้ร้อนบนตอไม้ (มีไอร้อนลอย)
  [[-1.9, 3.5], [3.9, 3.6], [4.1, -.7]].forEach(([x, z], i) => { Cy(.09, .08, .16, [0xe8505a, 0x6f9bd1, 0x3a7a54][i], x + .12, .45, z, 10, { cs: false }); Ic(.08, WH, x + .12, .64, z, { cs: false, noOL: true, sy: .6 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(.05, .015, 4, 8), mat(0xfffaf3)); ring.position.set(x + .23, .54, z); ring.rotation.y = Math.PI / 2; W.add(ring) });
  particles(12, new THREE.IcosahedronGeometry(.04, 0), 0xffffff, (p, i) => { const c = [[-1.9, 3.5], [3.9, 3.6], [4.1, -.7]][i % 3]; p.x = c[0] + .12; p.z = c[1]; p.y = .7 + Math.random() * .5; p.v = .25 + Math.random() * .2; p.ph = Math.random() * 6; return p }, (p, dt, t) => { p.y += p.v * dt; p.x += Math.sin(t * 3 + p.ph) * .002; p.s = Math.max(.1, 1.3 - (p.y - .7) * 1.4); return p.y > 1.5 });
  // ลูกกวาดไม้เท้าเรียงทางเดินไปกองไฟ
  [[.1, 4.4, .3], [2.3, 4.4, 2.6], [-.1, 2.3, 2], [2.5, 2.2, .6]].forEach(([x, z, r]) => candyCane(x, z, r));
  // หิมะเป็นหย่อมๆ บนพื้นหญ้า
  const snowP = new THREE.MeshToonMaterial({ color: lin(N ? 0xdfe8f4 : 0xfffcf6), gradientMap: grad() });
  for (let i = 0; i < 26; i++) { const a = Math.random() * Math.PI * 2, r = .3 + Math.random() * .62, x = Math.cos(a) * r * 7.8, z = Math.sin(a) * r * 4.9; if (seats.some(s => Math.hypot(s[0] - x, s[2] - z) < .8) || Math.hypot(x + 4.6, (z - 3.4) * 2.6) < 2.6) continue; const m = new THREE.Mesh(new THREE.CircleGeometry(.4 + Math.random() * .5, 10), snowP); m.rotation.x = -Math.PI / 2; m.scale.set(1.4, 1, 1); m.position.set(x, .115, z); m.receiveShadow = true; m.userData.nb = 1; W.add(m) }
  if (N) { lampLight(mx, 2.2, mz + 1.4, 0xffc890, dk, 1.4, 6); lampLight(-3.4, 1.5, .2, 0xffb070, dk, .8, 3) }
}
