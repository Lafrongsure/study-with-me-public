/* effects.js — เอฟเฟกต์: ท้องฟ้า ประกาย หิ่งห้อย ไฟประดับ */
/* ---------- ambient sky + particles + fairy lights ---------- */
let fxOn=LS.get('fx',true),fxP=[],fxPhase=null,shootT=null;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a);
function glowSpr(col){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,col.replace('A','1'));r.addColorStop(.45,col.replace('A','.35'));r.addColorStop(1,col.replace('A','0'));g.fillStyle=r;g.fillRect(0,0,48,48);return c}
const SPR={ff:glowSpr('rgba(214,255,120,A)'),gold:glowSpr('rgba(255,214,140,A)'),warm:glowSpr('rgba(255,160,90,A)'),white:glowSpr('rgba(255,250,235,A)'),pink:glowSpr('rgba(255,190,200,A)')};
function cloudsHTML(n,cl,o){let h='';for(let i=0;i<n;i++)h+=`<i class="cloud" style="top:${rnd(2,34).toFixed(1)}%;--w:${rnd(110,210)|0}px;--d:${rnd(70,130)|0}s;--dl:-${rnd(0,120)|0}s;--cl:${cl};--o:${o}"></i>`;return h}
function birdsHTML(n,col){let h='';for(let i=0;i<n;i++){const k=rnd(.7,1.2);h+=`<div class="birds" style="top:${rnd(6,28).toFixed(1)}%;--d:${rnd(28,46)|0}s;--dl:-${rnd(0,40)|0}s"><svg width="${46*k|0}" height="${22*k|0}" viewBox="0 0 46 22">${[[0,8],[14,0],[26,10],[36,4]].map(([x,y])=>`<path d="M${x} ${y+4}q3-4 6 0q3-4 6 0" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round" style="animation-delay:-${rnd(0,.5).toFixed(2)}s"/>`).join('')}</svg></div>`}return h}
function skyHTML(p){
  if(p==='night'){let h='<i class="moon"></i>';for(let i=0;i<70;i++){const big=Math.random()<.1;h+=`<i class="star${big?' big':''}" style="left:${rnd(0,100).toFixed(1)}%;top:${rnd(0,62).toFixed(1)}%;--s:${big?3:rnd(1,2.4).toFixed(1)}px;--d:${rnd(2,5).toFixed(1)}s;--dl:-${rnd(0,5).toFixed(1)}s"></i>`}return h+cloudsHTML(2,'rgba(150,160,220,.25)',.6)}
  if(p==='morning')return '<i class="sun morning"></i>'+cloudsHTML(5,'#fff1ea',.9)+birdsHTML(2,'#7a5a5e');
  if(p==='evening')return '<i class="sun evening"></i>'+cloudsHTML(5,'#ffc6a0',.85)+birdsHTML(3,'#5a3242');
  return '<i class="sun day"></i>'+cloudsHTML(6,'#ffffff',.95)+birdsHTML(1,'#6b6b78');
}
function fxSpawn(p,i,W0,H0){const o={x:rnd(0,W0),y:rnd(H0*.15,H0),ph:rnd(0,6.3),a:0};
  if(p==='night')Object.assign(o,{spr:(SCENES[bg]&&!SCENES[bg].out)?(i%3?SPR.gold:SPR.pink):(i%5?SPR.ff:SPR.gold),r:rnd(5,9),vx:rnd(-10,10),vy:rnd(-8,8),blink:rnd(.6,1.6)});
  else if(p==='morning')Object.assign(o,{spr:i%3?SPR.gold:SPR.pink,r:rnd(2.5,5),vx:rnd(-4,6),vy:rnd(-9,-3),blink:rnd(.3,.8)});
  else if(p==='evening')Object.assign(o,{spr:i%4?SPR.warm:SPR.gold,r:rnd(3,6.5),vx:rnd(-8,3),vy:rnd(-10,-3),blink:rnd(.4,1)});
  else Object.assign(o,{spr:SPR.white,r:rnd(2,4),vx:rnd(-3,5),vy:rnd(-6,-1),blink:rnd(.8,2)});return o}
function fxSet(p){const sk=$('#skyfx');fxPhase=p;clearTimeout(shootT);document.querySelectorAll('.sleigh').forEach(e=>e.remove());
  if(!fxOn){sk.innerHTML='';fxP=[];const c=$('#fxc');c.getContext('2d').clearRect(0,0,c.width,c.height);document.querySelectorAll('.rays').forEach(e=>e.hidden=true);return}
  document.querySelectorAll('.rays').forEach(e=>e.hidden=false);
  sk.innerHTML=skyHTML(p);const c=$('#fxc'),n={night:34,morning:36,evening:40,day:22}[p]*(RM?.4:1);fxP=[...Array(n|0)].map((_,i)=>fxSpawn(p,i,c.clientWidth||800,c.clientHeight||500));
  sleighLoop();if(p==='night'&&!RM){const go=()=>{const e=document.createElement('i');e.className='shoot';e.style.left=rnd(35,95)+'%';e.style.top=rnd(2,25)+'%';sk.appendChild(e);setTimeout(()=>e.remove(),1400);shootT=setTimeout(go,rnd(4000,11000))};shootT=setTimeout(go,2500)}}
function fxSweep(){if(!fxOn||RM)return;const e=document.createElement('div');e.className='sweep';$('#stage').appendChild(e);setTimeout(()=>e.remove(),1700)}
function fxTick(dt,t){if(!fxOn||!fxP.length)return;const c=$('#fxc'),w=c.clientWidth,h=c.clientHeight;if(!w)return;const dpr=Math.min(devicePixelRatio||1,1.5);
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
  for(const p of fxP){p.a=Math.min(1,p.a+dt*.5);
    if(fxPhase==='night'){p.vx+=Math.sin(t*.7+p.ph)*6*dt;p.vy+=Math.cos(t*.9+p.ph*1.3)*6*dt;p.vx*=.99;p.vy*=.99}
    p.x+=(p.vx+Math.sin(t*.6+p.ph)*4)*dt;p.y+=p.vy*dt;
    if(p.y<-20||p.x<-30||p.x>w+30||p.y>h+20){Object.assign(p,fxSpawn(fxPhase,1,w,h),{y:fxPhase==='night'?rnd(h*.2,h):h+10,a:0})}
    const k=fxPhase==='night'?Math.max(0,Math.sin(t*p.blink*2+p.ph))**2:.45+.55*Math.abs(Math.sin(t*p.blink+p.ph));
    g.globalAlpha=k*p.a*(fxPhase==='day'?.7:.95);const r=p.r*(fxPhase==='night'?2.6:2.2);g.drawImage(p.spr,p.x-r,p.y-r,r*2,r*2)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over'}
let glowTex=null;
function fairyLights(S,P){const fid=curFest();if(!fxOn||(P!=='evening'&&P!=='night')||S.bubble||(fid&&fid!=='christmas'))return;
  if(!glowTex){glowTex=new THREE.CanvasTexture(SPR.white);}
  const cols=fid==='christmas'?[0xe8505a,0x4fbf7a,0xffd65a,0xfff1c4]:[0xffd65a,0xff9a6a,0xfff1c4,0xf4a3c0,0x9fe0c0,0xffd65a];
  const pts=[];const strand=(x0,x1,y,z,sag,n)=>{for(let i=0;i<=n;i++){const t=i/n;pts.push([x0+(x1-x0)*t,y-Math.sin(t*Math.PI)*sag,z])}};
  if(S.out){[-6.5,0,6.5].forEach(x=>Cy(.05,.06,3.1,0x6e4630,x,0,-3.9,6));strand(-6.5,0,3.05,-3.9,.55,12);strand(0,6.5,3.05,-3.9,.55,12)}
  else{strand(-6.9,-2.3,3.3,-4.25,.38,10);strand(-2.3,2.3,3.3,-4.25,.38,10);strand(2.3,6.9,3.3,-4.25,.38,10)}
  const geo=new THREE.BufferGeometry().setFromPoints(pts.map(p=>new THREE.Vector3(...p)));W.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:lin(0x3b2a24)})));
  const bulbs=[];pts.forEach((p,i)=>{if(i%2)return;const c=cols[(i/2|0)%cols.length];Ic(.075,c,p[0],p[1]-.1,p[2]+.02,{e:c,cs:false,noOL:true});
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:lin(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:P==='night'?.9:.6}));sp.position.set(p[0],p[1]-.1,p[2]+.05);sp.scale.setScalar(P==='night'?.75:.55);W.add(sp);bulbs.push([sp,Math.random()*6,sp.material.opacity])});
  anim.push(t=>{for(const [sp,ph,o] of bulbs){const k=.65+.35*Math.sin(t*2.2+ph);sp.material.opacity=o*k;sp.scale.setScalar((P==='night'?.75:.55)*(.85+.25*k))}})}
$('#fxBtn').setAttribute('aria-pressed',fxOn);
$('#fxBtn').onclick=()=>{fxOn=!fxOn;LS.set('fx',fxOn);$('#fxBtn').setAttribute('aria-pressed',fxOn);fxSet(curTod());if(renderer){const c=curScene;curScene=null;buildScene(c||bg)}toast(fxOn?'✨ เปิดเอฟเฟกต์แล้ว':'ปิดเอฟเฟกต์แล้ว')};
