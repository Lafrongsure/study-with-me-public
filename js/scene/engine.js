/* scene/engine.js — three.js: แสง กล้อง การสร้างฉาก ภาพตัวอย่าง และปุ่มเลือกฉาก */
function lights(S,dk){const sc=W.parent,P=dk?'night':curTod();
  const L={morning:{h:0xffe2d4,g:0xc9a08a,hi:.72,s:0xffc9a8,si:.8,pos:[-15,7,5]},day:{h:0xfff8ee,g:0xcfae92,hi:.8,s:0xfff1d8,si:.95,pos:[S.out?-4:-10,18,S.out?6:3]},
    evening:{h:0xffc59e,g:0x8a5648,hi:.62,s:0xff9858,si:.85,pos:[15,5.5,4]},night:{h:0x7f8cc0,g:0x2a1c18,hi:.55,s:0x9fb4ff,si:.35,pos:[S.out?-4:-14,14,S.out?6:3]}}[P];
  /* แสงและเงา: ลดแสงรอบทิศลงนิด เพิ่มแสงแดด ให้เงาชัดขึ้นและฉากดูมีมิติ */
  if(S.sun){L.pos=S.sun[P]||S.sun.day;if(S.hemi)L.hi*=S.hemi}
  if(S.bubble){/* ใต้ทะเล: แสงส่องลงมาจากผิวน้ำ สีฟ้าอมเขียว เงาตกตรงลงใต้ของ */
    const N=P==='night';L.h=N?0x3a6a9a:0x8fd8f0;L.g=N?0x081a2c:0x2f6f86;L.hi=N?.6:.5;L.s=N?0x8fb8ff:0xd8f6ff;L.si=N?.4:.78;L.pos=[-2.5,20,3.5]}
  sc.add(new THREE.HemisphereLight(L.h,L.g,L.hi*.8));
  const sun=new THREE.DirectionalLight(L.s,L.si*1.3);sun.position.set(...L.pos);sun.castShadow=true;const big=Math.min(innerWidth,innerHeight)>700;sun.shadow.mapSize.set(big?2048:1024,big?2048:1024);
  sunDir.set(...L.pos).normalize();
  const c=sun.shadow.camera;c.left=-12;c.right=12;c.top=10;c.bottom=-10;c.near=1;c.far=45;sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;sun.shadow.radius=4;sc.add(sun);sc.add(sun.target);
  {const fc=new THREE.Color(S.fog[dk?1:0]);if(P==='morning')fc.lerp(new THREE.Color(0xffd8cc),.45);if(P==='evening')fc.lerp(new THREE.Color(0xf6a879),.5);sc.fog=new THREE.Fog(lin(fc.getHex()),30,62)}
}
/* ---------- engine ---------- */
const sunDir=new THREE.Vector3(-.5,.8,.3);
let LOWP=false; /* โหมดประหยัดแบต: ภาพละเอียดน้อยลง ไม่มีเงา วาด 30 ภาพต่อวินาที */
let renderer=null,scene3=null,camera=null,host=null,curScene=null,ray=null,floorPl=null,actorG=null,t3=0;
const v3=()=>new THREE.Vector3();
function init3(){
  if(!HAS3){$('#nogl').hidden=false;return}
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(DPR());
  renderer.shadowMap.enabled=!LOWP;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;
  camera=new THREE.PerspectiveCamera(30,1.6,.1,200);ray=new THREE.Raycaster();floorPl=new THREE.Plane(new THREE.Vector3(0,1,0),0);
  /* ย่อขยายหน้าต่าง: รวมการปรับขนาดเหลือเฟรมละครั้ง ระหว่างลากใช้ความละเอียดต่ำลงชั่วคราว แล้ววาดทันทีไม่ให้จอกะพริบ */
  const ro=new ResizeObserver(scheduleFit);ro.observe($('#cvHost'));ro.observe($('#pvHost'));
}
function moveTo(h){if(!renderer)return;host=h;h.appendChild(renderer.domElement);fitCam()}
let fitRaf=0,fitDone=0,fitBusy=false,lastSz='';const DPR=()=>Math.min(devicePixelRatio||1,LOWP?1:2);
function scheduleFit(){if(fitRaf)return;fitRaf=requestAnimationFrame(()=>{fitRaf=0;
  if(lastSz&&!fitBusy){fitBusy=true;renderer&&renderer.setPixelRatio(Math.min(DPR(),1.25))}fitCam();
  clearTimeout(fitDone);fitDone=setTimeout(()=>{fitBusy=false;if(renderer){renderer.setPixelRatio(DPR());lastSz='';fitCam()}},180)})}
function fitCam(){if(!renderer||!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  const sz=host.id+w+'x'+h+'@'+renderer.getPixelRatio();const same=sz===lastSz;lastSz=sz;if(!same)renderer.setSize(w,h,false);const a=w/h;camera.aspect=a;
  const base=30*Math.PI/180,hf=2*Math.atan(Math.tan(base/2)*1.6);camera.fov=(a<1.6?2*Math.atan(Math.tan(hf/2)/a):base)*180/Math.PI;
  const pv=host.id==='pvHost';
  if(pv&&a<1.05){ /* ภาพตัวอย่างหน้าแรกแบบแนวตั้ง: ซูมเข้าใกล้พื้น ให้ตุ๊กตายืนอยู่บนพื้นห้อง ไม่ลอยใต้ขอบ */
    camera.fov=44;camera.position.set(-.6,8.4,11.6);camera.lookAt(-.6,0,.2);camera.updateProjectionMatrix();if(scene3)try{renderer.render(scene3,camera)}catch(e){}return}
  camera.position.set(pv?-1.5:0,pv?9.5:10.6,pv?12.5:14.2);camera.lookAt(pv?-1.5:0,pv?1.2:.5,pv?1:.7);camera.updateProjectionMatrix();if(scene3&&host.offsetParent!==null)try{renderer.render(scene3,camera)}catch(e){}}
function buildScene(id){
  if(!renderer)return;curScene=id;const S=SCENES[id],dk=sceneDk();
  scene3=new THREE.Scene();W=new THREE.Group();scene3.add(W);anim=[];seats=[];lights(S,dk);S.build(dk);
  S.cap=seats.length;computeObstacles();if(typeof festDeco==='function'){festDeco(S,dk);computeObstacles()}if(typeof fairyLights==='function'){fairyLights(S,dk?'night':curTod());computeObstacles()}if(typeof critters==='function')critters(id,dk);actorG=new THREE.Group();scene3.add(actorG);for(const a of A.values())actorG.add(a.g);
  $('#stage').style.setProperty('--sky',skyOf(S));document.querySelector('.stagep').style.setProperty('--sky',skyOf(S));document.querySelectorAll('#stage,.stagep').forEach(e=>e.dataset.tod=curTod());
  applyLook($('#stage'),S.look);applyLook(document.querySelector('.stagep'),S.look);{const fi=curFest();if(fi)$('#stage').style.setProperty('--bk',FEST[fi].bk)}
  for(const a of A.values())a.key='';
}
function applyLook(el,L){el.style.setProperty('--gx',L.gx);el.style.setProperty('--glow',L.glow);el.style.setProperty('--fog',L.fog);el.style.setProperty('--bk',L.bk)}
function bokeh(n){let h='';for(let i=0;i<n;i++){const z=8+Math.random()*34;h+=`<i style="left:${(Math.random()*96).toFixed(1)}%;top:${(Math.random()*90).toFixed(1)}%;width:${z|0}px;height:${z|0}px;--d:${(7+Math.random()*9).toFixed(1)}s;--tx:${(Math.random()*60-30)|0}px;--ty:${(Math.random()*-50)|0}px;--o1:${(.1+Math.random()*.2).toFixed(2)};--o2:${(.35+Math.random()*.4).toFixed(2)};animation-delay:-${(Math.random()*10).toFixed(1)}s"></i>`}return h}
const thumbs={};
function makeThumbs(){if(!renderer)return;const keep=host;const c=document.createElement('div');c.style.cssText='position:fixed;left:-9999px;width:320px;height:200px';document.body.appendChild(c);moveTo(c);
  for(const k of SKEYS){buildScene(k);SCENES[k].cap=seats.length;renderer.render(scene3,camera);try{thumbs[k]=renderer.domElement.toDataURL('image/png')}catch(e){}}
  c.remove();host=keep;if(keep)moveTo(keep)}
function project(x,y,z){const v=new THREE.Vector3(x,y,z).project(camera),r=host.getBoundingClientRect();return{x:(v.x+1)/2*r.width,y:(1-v.y)/2*r.height,z:v.z}}
/* ---------- scene switching ---------- */
function renderScene(){
  if(renderer&&curScene!==bg)buildScene(bg);
  if(me.seat<0)[me.x,me.z]=freeNear(me.x,me.z);
  if(me.seat>=seats.length)me.seat=-1;
  $('#bokeh').innerHTML=bokeh(16);
  $('#scenes').innerHTML='<span class="lbl2">ฉาก</span><button class="btn sm" data-bg="random">สุ่มฉาก</button>'+SKEYS.map(k=>`<button class="btn sm" data-bg="${k}" aria-pressed="${k===bg}">${SCENES[k].name}</button>`).join('');
  $('#sub').textContent=SCENES[bg].name+' · แตะพื้นเพื่อเดิน';renderList();if(mOn&&mProf!==MUS[bg])setProf(bg);else renderMus();
}
$('#scenes').onclick=e=>{const b=e.target.closest('[data-bg]');if(!b||b.dataset.bg===bg)return;bg=b.dataset.bg==='random'?pick(SKEYS.filter(k=>k!==bg)):b.dataset.bg;bgT=Date.now();LS.set('bg',bg);me.seat=-1;if(me.act==='study')me.act='idle';renderScene();pushPresence();toast('เปลี่ยนฉากเป็น '+SCENES[bg].name+' แล้ว ทุกคนในห้องจะเห็นฉากเดียวกัน')};
const mq=matchMedia('(prefers-color-scheme: dark)');
const retheme=()=>{if(renderer){const c=curScene;curScene=null;buildScene(c||bg)}};
mq.addEventListener&&mq.addEventListener('change',retheme);
new MutationObserver(retheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
