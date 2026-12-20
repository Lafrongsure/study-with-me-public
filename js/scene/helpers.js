/* scene/helpers.js — ตัวช่วยสร้างรูปทรง 3D (B, Cy, Ic, Co) ห้อง เกาะ เฟอร์นิเจอร์ */
/* ---------- 3D world helpers ---------- */
let W=null,anim=[],seats=[];
const matC=new Map();
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
let gradTex=null;
function grad(){if(gradTex)return gradTex;const d=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]);gradTex=new THREE.DataTexture(d,3,1,THREE.RGBAFormat);gradTex.minFilter=gradTex.magFilter=THREE.NearestFilter;gradTex.generateMipmaps=false;gradTex.needsUpdate=true;return gradTex}
let olMat=null;
const OLT=.032;
function outline(m){if(!olMat)olMat=new THREE.MeshBasicMaterial({color:lin(0x4a3328),side:THREE.BackSide});const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const z=g.boundingBox.getSize(new THREE.Vector3());if(Math.min(z.x,z.y,z.z)<.05)return;
  const s=m.scale,h=new THREE.Mesh(g,olMat);h.scale.set((z.x*s.x+2*OLT)/(z.x*s.x),(z.y*s.y+2*OLT)/(z.y*s.y),(z.z*s.z+2*OLT)/(z.z*s.z));const c=g.boundingBox.getCenter(new THREE.Vector3());h.position.copy(c).multiply(new THREE.Vector3(1-h.scale.x,1-h.scale.y,1-h.scale.z));m.add(h)}
function mat(c,e){const k=c+'|'+(e||0);if(!matC.has(k))matC.set(k,new THREE.MeshToonMaterial({color:lin(c),gradientMap:grad(),emissive:lin(e||0)}));return matC.get(k)}
function add(m,o){m.castShadow=o.cs!==false;m.receiveShadow=true;if(o.ry)m.rotation.y=o.ry;if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;(o.p||W).add(m);if(!o.noOL&&!(m.material&&m.material.transparent))outline(m);return m}
function B(w,h,d,c,x,y,z,o={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),o.m||mat(c,o.e));m.position.set(x,y+h/2,z);return add(m,o)}
function Cy(rt,rb,h,c,x,y,z,seg=10,o={}){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),o.m||mat(c,o.e));m.position.set(x,y+h/2,z);return add(m,o)}
function Ic(r,c,x,y,z,o={}){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,o.det||0),o.m||mat(c,o.e));m.position.set(x,y,z);if(o.sy)m.scale.y=o.sy;return add(m,o)}
function Co(r,h,c,x,y,z,seg=6,o={}){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),o.m||mat(c,o.e));m.position.set(x,y+h/2,z);return add(m,o)}
function seat(x,y,z,top,kind){seats.push([x,y,z,!!top,kind||''])}
function room(o){
  B(14.6,.7,9.8,o.edge,0,-.7,.3);B(14.6,.04,9.8,o.floor,0,-.03,.3,{cs:false});
  if(o.plank)for(let z=-4.3;z<5.2;z+=.85)B(14.6,.01,.035,o.plank,0,.012,z,{cs:false});
  if(o.tile){const g=new THREE.BoxGeometry(.98,.012,.98),m2=mat(o.tile);for(let x=-7;x<7.3;x+=1)for(let z=-4.3;z<5.2;z+=1){if((Math.round(x+7)+Math.round(z+4.3))%2)continue;const t=new THREE.Mesh(g,m2);t.position.set(x+.5,.015,z+.5);t.receiveShadow=true;W.add(t)}}
  B(14.6,4.8,.3,o.wall,0,0,-4.6);B(.3,4.8,9.8,o.wall2||o.wall,-7.45,0,.3);
  B(14.6,.32,.1,o.base,0,0,-4.42);B(.1,.32,9.8,o.base,-7.27,0,.3);
  B(14.6,.14,.4,o.base,0,4.8,-4.6);B(.4,.14,9.8,o.base,-7.45,4.8,.3);
  if(o.wain){B(14.6,1.4,.06,o.wain,0,0,-4.43);B(.06,1.4,9.8,o.wain,-7.28,0,.3);B(14.6,.08,.12,o.base,0,1.4,-4.42);B(.12,.08,9.8,o.base,-7.27,1.4,.3)}
}
function island(c,edge,rx,rz){W.userData.isl=[rx,rz,.4]; /* จำรูปวงรีของเกาะ ไว้กันตัวละครเดินตกขอบ */const g=new THREE.CylinderGeometry(1,1,1,28);const top=new THREE.Mesh(g,mat(c));top.scale.set(rx,.12,rz);top.position.set(0,-.06,.4);top.receiveShadow=true;W.add(top);outline(top);
  const e=new THREE.Mesh(g,mat(edge));e.scale.set(rx*.97,.9,rz*.97);e.position.set(0,-.57,.4);W.add(e);const e2=new THREE.Mesh(new THREE.CylinderGeometry(.97,.55,1,28),mat(edge));e2.scale.set(rx,1.4,rz);e2.position.set(0,-1.7,.4);W.add(e2);outline(e2)}
function glass(c){if(!glassC.has(c))glassC.set(c,new THREE.MeshBasicMaterial({color:lin(c)}));return glassC.get(c)}
function winL(z,y,w,h,dark,fc){const sky=dark?0x2b3a78:0xd8f1ff;B(.05,h,w,0,-7.27,y,z,{m:glass(sky),cs:false});
  B(.16,.14,w+.28,fc,-7.2,y+h,z,{cs:false});B(.16,.14,w+.28,fc,-7.2,y-.14,z,{cs:false});B(.16,h,.14,fc,-7.2,y,z-w/2-.07,{cs:false});B(.16,h,.14,fc,-7.2,y,z+w/2+.07,{cs:false});
  B(.12,h,.08,fc,-7.2,y,z,{cs:false});B(.12,.08,w,fc,-7.2,y+h/2,z,{cs:false});B(.5,.1,w+.3,fc,-7.05,y-.24,z)}
function winB(x,y,w,h,dark,fc){const sky=dark?0x2b3a78:0xd8f1ff;B(w,h,.05,0,x,y,-4.44,{m:glass(sky),cs:false});
  B(w+.2,.14,.14,fc,x,y+h,-4.4,{cs:false});B(w+.2,.14,.14,fc,x,y-.14,-4.4,{cs:false});B(.14,h,.14,fc,x-w/2,y,-4.4,{cs:false});B(.14,h,.14,fc,x+w/2,y,-4.4,{cs:false});B(.08,h,.1,fc,x,y,-4.4,{cs:false});B(w,.08,.1,fc,x,y+h/2,-4.4,{cs:false})}
function table(x,z,w,d,c,leg,h=.82){B(w,.12,d,c,x,h-.12,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.12,h-.12,.12,leg,x+a*(w/2-.15),0,z+b*(d/2-.15)))}
function rtable(x,z,r,c,leg){Cy(r,r,.08,c,x,.76,z,14);Cy(.07,.07,.76,leg,x,0,z,6);Cy(.35,.4,.05,leg,x,0,z,10)}
function chair(x,z,c,leg,o={}){const sh=o.h||.5;B(.62,.1,.6,c,x,sh-.1,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.08,sh-.1,.08,leg,x+a*.24,0,z+b*.22));if(!o.noBack)B(.62,.6,.08,c,x,sh,z-.29);if(o.seat!==false)seat(x,sh,z+.02)}
function stool(x,z,c,leg){Cy(.28,.28,.08,c,x,.78,z,12);Cy(.05,.05,.78,leg,x,0,z,6);Cy(.22,.22,.03,leg,x,.3,z,10);seat(x,.86,z,1)}
const BOOKC=[0xc25b4a,0x4f7fa8,0xe0a642,0x6f9a6a,0x9a6aa8,0xd98a6a,0x3f5f7a,0xf0d7a8];
function shelf(x,z,w,h,wood){/* ชั้นแบบมีช่องจริง (ไม่ใช่กล่องทึบ) หนังสือจะได้มองเห็น */B(w,h,.1,wood,x,0,z-.23);B(w-.16,h-.2,.03,0,x,.1,z-.17,{m:mat(0x5a3a28),cs:false,noOL:true});[-1,1].forEach(a=>B(.08,h,.55,wood,x+a*(w/2-.04),0,z));B(w,.1,.58,wood,x,h-.1,z);B(w,.12,.58,wood,x,0,z);
  const lv=4,gap=(h-.3)/lv;for(let i=0;i<lv;i++){const y=.12+i*gap;B(w-.1,.07,.5,wood,x,y,z+.03,{cs:false});let bx=x-w/2+.16;while(bx<x+w/2-.25){const bw=.1+Math.random()*.12,bh=gap*(.6+Math.random()*.3);if(Math.random()<.08){bx+=bw+.05;continue}B(bw,bh,.36,BOOKC[Math.random()*BOOKC.length|0],bx+bw/2,y+.07,z+.05,{cs:false,rz:Math.random()<.07?.18:0});bx+=bw+.012}}}
function plant(x,z,s=1,pot=0xd9825b){Cy(.32*s,.24*s,.55*s,pot,x,0,z,8);[[0,.95,0,.42],[.22,.8,.12,.32],[-.2,.82,-.1,.34],[.05,1.18,-.05,.3],[-.1,.7,.2,.28]].forEach(([dx,dy,dz,r])=>Ic(r*s,0x6f9a5e,x+dx*s,dy*s,z+dz*s,{}))}
function lampLight(x,y,z,col,dark,int=1.2,dist=6){const l=new THREE.PointLight(col,dark?int:int*.3,dist,2);l.position.set(x,y,z);W.add(l);return l}
function pendant(x,z,dark,col=0xe8b25a){Cy(.015,.015,1.4,0x3a2a22,x,3.4,z,4,{cs:false});Co(.38,.32,col,x,3.1,z,10,{cs:false,rx:Math.PI});Ic(.12,0xfff1c4,x,3.05,z,{e:0xffd27a,cs:false});lampLight(x,2.85,z,0xffc77a,dark,1.6,7)}
function bankLamp(x,z,dark,light){Cy(.14,.16,.04,0xb08a3c,x,.82,z,10,{cs:false});Cy(.02,.02,.35,0xb08a3c,x,.86,z,4,{cs:false});const sh=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.36,10,1,false,0,Math.PI),mat(0x2f7a5a,0x0a2a1a));sh.rotation.z=Math.PI/2;sh.position.set(x,1.25,z);W.add(sh);outline(sh);Ic(.06,0xfff1c4,x,1.2,z,{e:0xffd27a,cs:false});if(light)lampLight(x,1.15,z,0xffd08a,dark,1.1,4.5)}
function rug(x,z,w,d,c,c2){B(w,.025,d,c,x,0,z,{cs:false});if(c2)B(w-.4,.028,d-.4,c2,x,0,z,{cs:false})}
function textTex(l1,l2,bg,fg){const c=document.createElement('canvas');c.width=1024;c.height=420;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1024,420);g.fillStyle=fg;g.textAlign='center';g.font='600 88px Mali, Anuphan, sans-serif';g.fillText(l1,512,190);g.globalAlpha=.75;g.font='52px Mali, Anuphan, sans-serif';g.fillText(l2,512,300);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function board(x,y,z,w,h,l1,l2,frame){B(w+.2,h+.2,.08,frame,x,y-.1,z,{cs:false});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:textTex(l1,l2,'#2e5446','#f3efe6'),roughness:.95}));m.position.set(x,y+h/2-.1,z+.05);W.add(m)}
function clockOn(x,y,z){const c=Cy(.38,.38,.08,0xfff8ee,x,y,z,20,{rx:Math.PI/2,cs:false});c.position.set(x,y,z);const r=Cy(.42,.42,.06,0x8a5a3c,x,y,z-.02,20,{rx:Math.PI/2,cs:false});r.position.set(x,y,z-.02);B(.03,.26,.02,0x3b241e,x,y,z+.06,{cs:false});B(.18,.03,.02,0x3b241e,x+.08,y,z+.06,{cs:false})}
function particles(n,geo,col,spawn,step){const m=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:lin(col),transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}),n);const P=[...Array(n)].map(()=>spawn({},true));const d=new THREE.Object3D();W.add(m);
  anim.push((t,dt)=>{for(let i=0;i<n;i++){const p=P[i];if(step(p,dt,t))spawn(p,false);d.position.set(p.x,p.y,p.z);d.rotation.set(p.r||0,(p.r||0)*1.3,0);d.scale.setScalar(p.s||1);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true})}
const glassC=new Map();
function beanbag(x,z,c){Ic(.62,c,x,.3,z,{det:1,sy:.62});seat(x,.5,z+.05,1)}
function armchair(x,z,c){B(1.15,.45,1,c,x,0,z);B(1.15,.95,.28,c,x,.4,z-.4);[-1,1].forEach(a=>B(.22,.38,1,c,x+a*.5,.45,z));B(.75,.1,.7,0xfffaf3,x,.45,z+.05,{cs:false,noOL:true});seat(x,.55,z+.12)}
function pine(x,z,s=1,c=0x4f8a5e){Cy(.12*s,.16*s,.7*s,0x7a4f3a,x,0,z,6);Co(1.05*s,1.4*s,c,x,.55*s,z,7);Co(.82*s,1.2*s,c,x,1.25*s,z,7);Co(.58*s,1*s,c,x,1.95*s,z,7)}
function bench(x,z,c=0xc98a5e,leg=0x6e4630){B(2.2,.1,.6,c,x,.48,z);B(2.2,.5,.08,c,x,.62,z-.28);[-1,1].forEach(a=>B(.1,.48,.5,leg,x+a*.95,0,z));seat(x-.5,.58,z+.02);seat(x+.5,.58,z+.02)}
function fire(x,y,z,dk,s=1){const g=new THREE.Group();g.position.set(x,y,z);W.add(g);
  [[0xff7a2a,.32,.95],[0xffa23a,.24,.75],[0xffd86a,.13,.5]].forEach(([c,r,h],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r*s,h*s,6),new THREE.MeshBasicMaterial({color:lin(c)}));m.position.y=h*s/2;g.add(m);const ph=i*1.7;anim.push(t=>{m.scale.set(1+Math.sin(t*9+ph)*.08,1+Math.sin(t*13+ph)*.2,1+Math.cos(t*8+ph)*.08)})});
  const base=dk?2.4:1.1,l=new THREE.PointLight(0xff9a4a,base,8*s+2,2);l.position.set(x,y+.8*s,z);W.add(l);anim.push(t=>{l.intensity=base*(1+Math.sin(t*17)*.08+Math.sin(t*7)*.06)})}

/* ---------- ใต้ทะเล: ลายแสงระยิบบนพื้นทราย (caustics) และลำแสงจากผิวน้ำ ---------- */
let causticT=null,rayT=null;
function causticTex(){if(causticT)return causticT;const n=256,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');
  // ลายเส้นแสงแบบเซลล์ (voronoi) ต่อขอบกันได้
  const P=[];for(let i=0;i<22;i++)P.push([Math.random()*n,Math.random()*n]);const img=g.createImageData(n,n);
  for(let y0=0;y0<n;y0++)for(let x0=0;x0<n;x0++){const x=x0+Math.sin(y0/n*Math.PI*4)*6,y=y0+Math.sin(x0/n*Math.PI*6)*5;let d1=1e9,d2=1e9;for(const [px,py] of P)for(let ox=-n;ox<=n;ox+=n)for(let oy=-n;oy<=n;oy+=n){const dx=x-px-ox,dy=y-py-oy,d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
    const e=Math.sqrt(d2)-Math.sqrt(d1),v=Math.max(0,1-e/4.5),a=Math.pow(v,2.6)*255,k=(y0*n+x0)*4;img.data[k]=230;img.data[k+1]=255;img.data[k+2]=255;img.data[k+3]=a}
  g.putImageData(img,0,0);causticT=new THREE.CanvasTexture(c);causticT.wrapS=causticT.wrapT=THREE.RepeatWrapping;return causticT}
function rayTex(){if(rayT)return rayT;const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d');
  const v=g.createLinearGradient(0,0,0,256);v.addColorStop(0,'rgba(255,255,255,.9)');v.addColorStop(.6,'rgba(255,255,255,.35)');v.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=v;g.fillRect(0,0,64,256);
  g.globalCompositeOperation='destination-in';const h=g.createLinearGradient(0,0,64,0);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.5,'rgba(0,0,0,1)');h.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=h;g.fillRect(0,0,64,256);
  rayT=new THREE.CanvasTexture(c);return rayT}
function oceanLight(dk){const [rx,rz]=(W.userData.isl||[8.4,5.4]);const night=dk||curTod()==='night';
  const mk=(rep,op,sp)=>{const t=causticTex().clone();t.needsUpdate=true;t.repeat.set(rep,rep*rz/rx);const m=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,color:night?0x6fa8ff:0xffffff}));
    m.rotation.x=-Math.PI/2;m.scale.set(rx*.98,rz*.98,1);m.position.y=.13;m.renderOrder=1;m.raycast=()=>{};m.userData.nb=1;W.add(m);anim.push(tt=>{t.offset.set(tt*sp[0]%1,tt*sp[1]%1)})};
  mk(3.2,night?.14:.24,[.018,.011]);mk(4.6,night?.08:.16,[-.013,.016]);
  for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:rayTex(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,color:night?0x7fb0ff:0xeaffff}));
    const w=1.2+Math.random()*1.6,h=8+Math.random()*3,x=-6+i*2+Math.random()*.8,z=-3.5+Math.random()*3;m.scale.set(w,h,1);m.position.set(x,h/2+.2,z);m.rotation.set(0,0,-.22+Math.random()*.08);m.raycast=()=>{};m.userData.nb=1;W.add(m);
    const ph=Math.random()*6,base=(night?.09:.22)*(.6+Math.random()*.6);anim.push(tt=>{m.material.opacity=base*(.55+.45*Math.sin(tt*.5+ph));if(camera)m.rotation.y=Math.atan2(camera.position.x-m.position.x,camera.position.z-m.position.z)})}}
