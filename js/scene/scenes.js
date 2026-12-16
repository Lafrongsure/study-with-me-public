/* scene/scenes.js — ฉากทั้ง 12 ฉาก */
/* ---------- scenes ---------- */
const SCENES={
 library:{name:'ห้องสมุด',sky:['radial-gradient(120% 90% at 20% 0,#fbe8d2,#efcfb2)','radial-gradient(120% 90% at 20% 0,#3a2a33,#1c1418)'],fog:[0xf2dcc6,0x221820],look:{gx:'14%',glow:'light-dark(rgba(255,240,205,.6),rgba(255,200,130,.16))',fog:'light-dark(rgba(255,236,222,.3),rgba(40,22,18,.25))',bk:'light-dark(#fff4d6,#ffe0a8)'},
  build(dk){room({floor:0xc58f62,edge:0x7e5236,wall:0xefdfca,wall2:0xe6d0b6,base:0x9a6a48,plank:0xa8764f});winL(-.6,1.1,3.4,2.6,dk,0xfff3e6);winL(3.2,1.1,1.6,2.6,dk,0xfff3e6);
   libShelf(-4.4,-4.15,3.9,3.6,0x8a5a3c,'นิยาย & วรรณกรรม',dk);libShelf(.1,-4.15,3.9,3.6,0x8a5a3c,'วิทยาศาสตร์',dk);libShelf(4.6,-4.15,3.9,3.6,0x8a5a3c,'ประวัติศาสตร์ & ศิลปะ',dk);libraryExtras(dk);
   rug(.4,1.1,10,6.2,0x9c4a3e,0xc9785c);
   for(const [tx,tz,lit] of [[-2.4,-1.4,1],[2.8,-1.4,0],[-2.4,2,0],[2.8,2,1]]){table(tx,tz,3.6,1.3,0xa86e45,0x6e4630);[-1.1,0,1.1].forEach(dx=>chair(tx+dx,tz-1.05,0x8f5a3a,0x5a3a28));bankLamp(tx-.9,tz+.1,dk,lit);B(.5,.06,.36,0xf3ead8,tx+.4,.82,tz+.2,{cs:false,ry:.2})}
   plant(6.3,-3.3,1.3);plant(-6.5,4.3,1.1,0xb86a4a);Cy(.06,.06,.9,0x8a5a3c,6.1,0,4,6);Ic(.42,0x5a9ad0,6.1,1.35,4,{det:1});Cy(.28,.34,.05,0xb08a3c,6.1,.9,4,10);
   B(.7,1.8,.12,0x8a5a3c,6.6,0,-1.5,{ry:-.4});}},
 cafe:{name:'คาเฟ่',sky:['radial-gradient(120% 90% at 80% 0,#ffe3cf,#f3c9b0)','radial-gradient(120% 90% at 80% 0,#3b2620,#1a1210)'],fog:[0xf6d6c0,0x1e1412],look:{gx:'70%',glow:'light-dark(rgba(255,226,180,.55),rgba(255,190,110,.2))',fog:'light-dark(rgba(255,232,214,.3),rgba(40,22,15,.28))',bk:'light-dark(#ffe9c8,#ffcf88)'},
  build(dk){room({floor:0xeadfce,tile:0xc9a98a,edge:0x6e4a36,wall:0xf6e4d2,wall2:0xf1dccb,base:0x7a5a44,wain:0x86b39d});winL(.6,1.3,4.2,2.4,dk,0xfff3e6);
   B(6.4,1.1,1.2,0x8a5a3c,3.3,0,-3.55);B(6.6,.1,1.4,0xf3ede4,3.3,1.1,-3.55);B(.6,.55,.5,0xc9ced4,1.2,1.2,-3.7);B(.2,.1,.2,0x3b3b3b,1.2,1.25,-3.4);Cy(.09,.08,.14,0xffffff,1.6,1.2,-3.4,8);Cy(.09,.08,.14,0xf6c6b0,1.85,1.2,-3.45,8);
   const gl=new THREE.MeshStandardMaterial({color:lin(0xdff3ff),transparent:true,opacity:.35,roughness:.1});B(1.4,.6,.7,0,4.6,1.2,-3.55,{m:gl,cs:false});[4.2,4.6,5,4.4,4.8].forEach((x,i)=>Cy(.14,.14,.14,[0xf4a3c0,0xf2d06b,0xd9825b][i%3],x,1.2+(i>2?.25:0),-3.55,10,{cs:false}));
   for(let i=0;i<3;i++){B(5.6,.06,.3,0x8a5a3c,3.3,2.1+i*.75,-4.3,{cs:false});for(let j=0;j<7;j++)Cy(.12,.12,.3,[0xf6efe4,0xd9b48a,0x9ac0a8][(i+j)%3],1,2.16+i*.75,-4.3,8,{cs:false}).position.x=.9+j*.8}
   board(-3.4,1.9,-4.42,2.6,1.6,'เมนูวันนี้','โกโก้ · ชาไทย · ครัวซองต์',0x8a5a3c);
   [1.6,3,4.4].forEach(x=>stool(x,-2.55,0x7fae9a,0x3b3b3b));
   for(const [tx,tz] of [[-4.6,-.6],[-1.6,-.4],[-4.6,2.6],[-1.4,2.8],[2.6,2.4]]){rtable(tx,tz,.72,0xf3ede4,0x3b3b3b);chair(tx,tz-.95,0xd98a6a,0x3b3b3b)}
   pendant(-3.1,-.5,dk);pendant(-3,2.7,dk);pendant(2.6,2.4,dk,0x7fae9a);
   plant(6.4,1,1.2,0x7fae9a);plant(-6.6,4.4,1);plant(6.4,4.2,.9);B(1.2,.04,.8,0x7fae9a,6,0,3.2,{cs:false});}},
 classroom:{name:'ห้องเรียน',sky:['radial-gradient(120% 90% at 10% 0,#fff0dc,#f0d6bb)','radial-gradient(120% 90% at 10% 0,#2c2a40,#17141c)'],fog:[0xf4e0c8,0x1a1820],look:{gx:'10%',glow:'light-dark(rgba(255,244,214,.65),rgba(150,170,255,.18))',fog:'light-dark(rgba(255,240,226,.3),rgba(30,24,40,.25))',bk:'light-dark(#fff6dc,#ffe6b0)'},
  build(dk){room({floor:0xd9a77c,edge:0x7e5236,wall:0xf4e6d2,wall2:0xeedcc4,base:0x8f6446,plank:0xb98b62});winL(-1.6,1.2,2.6,2.4,dk,0xfff3e6);winL(2.4,1.2,2.6,2.4,dk,0xfff3e6);
   board(-.4,1.4,-4.42,5.6,2.2,'อ่านหนังสือกันเถอะ','ทีละนิด ไปด้วยกันนะ',0x8a5a3c);B(5.6,.08,.18,0x8a5a3c,-.4,1.22,-4.35,{cs:false});clockOn(4.2,3.6,-4.42);
   B(2.2,1.6,.05,0xd9b48a,5.2,1.6,-4.42,{cs:false});[[4.6,2.7,0xf4a3c0],[5.3,2.6,0xf2d06b],[5.8,2.75,0x9ac0e8],[4.8,2.1,0xb6d89a],[5.6,2.0,0xffffff]].forEach(([x,y,c])=>B(.45,.45,.02,c,x,y-.3,-4.38,{cs:false,rz:(Math.random()-.5)*.3}));
   table(-4.6,-3.1,2,1,0x9a6a48,0x6e4630,.9);chair(-4.6,-3.85,0x8f5a3a,0x5a3a28);B(.3,.3,.3,0xd9825b,-4.1,.9,-3.1);Ic(.22,0xe25a4a,-4.6,1.05,-3,{});
   for(const z of [-.6,2.4])for(const x of [-3.6,0,3.6]){table(x,z,1.5,.9,0xe0a36f,0x8e5a38,.76);chair(x,z-.78,0xc98a5e,0x8e5a38,{h:.48});B(.4,.04,.3,[0xf3ead8,0xbfe0f5,0xf6c6b0][Math.random()*3|0],x+.2,.76,z+.1,{cs:false,ry:Math.random()-.5})}
   plant(6.4,-3.5,1.2);plant(6.4,4.4,1,0xb86a4a);B(.9,1.3,.6,0x7fae9a,-6.7,0,3.8);}},
 sakura:{name:'สวนซากุระ',out:true,sky:['linear-gradient(#ffd3e0 0,#fff0e8 70%)','linear-gradient(#2a2244 0,#5a3a5a 80%)'],fog:[0xffe2ea,0x3a2a48],look:{gx:'78%',glow:'light-dark(rgba(255,236,242,.7),rgba(255,180,210,.2))',fog:'light-dark(rgba(255,228,238,.35),rgba(60,30,55,.3))',bk:'light-dark(#ffe6ef,#ffc2da)'},
  build(dk){island(0x9cc77d,0x8a6a4a,8.4,5.4);
   for(let i=0;i<9;i++){const t=i/8,x=-5+t*10,z=4.2-Math.sin(t*Math.PI)*2.2;Cy(.36,.4,.05,0xd9cfc2,x,0,z,7,{cs:false})}
   const tree=(x,z,s)=>{Cy(.16*s,.28*s,2.4*s,0x7a4f3a,x,0,z,7);[[0,2.6,0,1.1],[.8,2.3,.2,.85],[-.8,2.35,-.1,.9],[.3,3.2,-.2,.8],[-.4,3,.4,.75],[.1,2.2,.8,.7]].forEach(([dx,dy,dz,r],i)=>Ic(r*s,[0xf6a9c4,0xfbc8d8,0xf28bb0][i%3],x+dx*s,dy*s,z+dz*s,{}))};
   tree(-5,-2.8,1.1);tree(.2,-3.6,1.25);tree(5.2,-2.4,1.05);tree(-6.2,2.6,.75);
   const bench=(x,z)=>{B(2.2,.1,.6,0xc98a5e,x,.48,z);B(2.2,.5,.08,0xc98a5e,x,.62,z-.28);[-1,1].forEach(a=>{B(.1,.48,.5,0x6e4630,x+a*.95,0,z)});seat(x-.5,.58,z+.02);seat(x+.5,.58,z+.02)};
   bench(-2,-.4);bench(3,.4);Cy(.42,.42,.16,0xf4a3c0,1.8,0,3.7,12);seat(1.8,.18,3.7,1);
   const bx=-2.6,bz=2.8;for(let i=0;i<6;i++)for(let j=0;j<4;j++)B(.4,.02,.4,(i+j)%2?0xfff6f0:0xf4a3a0,bx-1.2+i*.4+.2,0,bz-.8+j*.4+.2,{cs:false});B(.5,.35,.35,0xc98a5e,bx+1,0,bz-.4);seat(bx-.6,.04,bz,1);seat(bx+.3,.04,bz+.2,1);
   const pond=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.04,20),new THREE.MeshStandardMaterial({color:lin(dk?0x3a5a8a:0x8fd0e8),roughness:.2}));pond.scale.set(1.4,1,.9);pond.position.set(4.4,.01,3.2);W.add(pond);[[4,3.4],[4.8,3]].forEach(([x,z])=>Cy(.18,.18,.02,0x6f9a5e,x,.03,z,8,{cs:false}));
   Cy(.25,.32,.5,0xb8b0a6,6,0,.8,6);B(.5,.4,.5,0xd8d0c6,6,.5,.8,{e:dk?0x7a5a20:0});Co(.5,.35,0xb8b0a6,6,.9,.8,4);lampLight(6,.75,.8,0xffc77a,dk,1.4,5);
   particles(80,new THREE.PlaneGeometry(.12,.08),0xf7b6cc,(p,init)=>{p.x=-8+Math.random()*16;p.z=-4+Math.random()*9;p.y=init?Math.random()*6:6;p.vx=-.3-Math.random()*.3;p.vy=-.4-Math.random()*.3;p.r=Math.random()*6;return p},(p,dt,t)=>{p.x+=p.vx*dt+Math.sin(t+p.r)*.004;p.y+=p.vy*dt;p.r+=dt*2;return p.y<0||p.x<-8.5})}},
 ocean:{name:'ใต้ทะเล',out:true,bubble:true,sky:['linear-gradient(#8fdcef 0,#3a92c0 100%)','linear-gradient(#14507a 0,#061a33 100%)'],fog:[0x6cc0dc,0x0c2c4c],look:{gx:'30%',glow:'light-dark(rgba(225,252,255,.6),rgba(120,200,255,.22))',fog:'light-dark(rgba(200,240,255,.3),rgba(5,30,60,.3))',bk:'light-dark(#e8fbff,#b9ecff)'},
  build(dk){island(0xdcbf88,0xb89458,8.4,5.4);
   const rock=(x,z,r)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r),mat(0x8e9eab));m.scale.y=.55;m.position.set(x,r*.25,z);add(m,{});seat(x,r*.8,z,1)};
   rock(-3.8,-1.2,.7);rock(-.6,.4,.65);rock(2.6,-1,.7);rock(4.6,1.8,.6);rock(-2.4,2.6,.6);rock(.8,-2.7,.55);rock(1.6,2.4,.5);
   const weed=(x,z,h,c)=>{const g=new THREE.Group();g.position.set(x,0,z);W.add(g);let p=g;for(let i=0;i<5;i++){const s=new THREE.Group();s.position.y=i?h/5:0;p.add(s);const m=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,h/5,5),mat(c));m.position.y=h/10;s.add(m);outline(m);p=s;const ph=Math.random()*6;anim.push(t=>{s.rotation.z=Math.sin(t*1.2+ph+i*.5)*.12;s.rotation.x=Math.cos(t+ph)*.06})}};
   [[-6.2,-2],[-5.6,-2.8],[-6.6,1],[6,-2.6],[6.5,-1.6],[5.6,4],[0.8,-3.8],[-1.4,-3.6]].forEach(([x,z],i)=>weed(x,z,2.4+Math.random()*1.6,i%2?0x4f9c6a:0x3f8a5e));
   const coral=(x,z,c)=>{Cy(.08,.12,.9,c,x,0,z,5);Cy(.06,.08,.6,c,x+.2,.5,z,5,{rz:-.6});Cy(.06,.08,.5,c,x-.2,.45,z,5,{rz:.6});Ic(.12,c,x,.95,z)};
   coral(-4.6,3.8,0xf58b7a);coral(1.8,3.6,0xf2a65a);coral(5.6,-.4,0xe57aa8);[[0,4.2,0xf6c6d8],[3.4,4,0xfff0d8]].forEach(([x,z,c])=>Ic(.22,c,x,.12,z,{sy:.6}));
   B(1,.55,.65,0x8a5a3c,-5.2,0,.6,{ry:.3});B(1.05,.12,.7,0xd9a640,-5.2,.55,.6,{ry:.3,e:dk?0x5a3a00:0});lampLight(-5.2,1,.6,0xffd27a,dk,1,4);
   const fish=(r,y,sp,c,ph)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,0),mat(c));b.scale.set(1.4,1,.7);g.add(b);outline(b);const tl=new THREE.Mesh(new THREE.ConeGeometry(.16,.3,4),mat(c));tl.rotation.z=Math.PI/2;tl.position.x=-.38;g.add(tl);W.add(g);anim.push(t=>{const a=t*sp+ph;g.position.set(Math.cos(a)*r,y+Math.sin(a*2)*.2,Math.sin(a)*r*.55);g.rotation.y=-a-Math.PI/2*Math.sign(sp)})};
   fish(5.5,3,.35,0xffb05c,0);fish(4.2,3.6,-.28,0xf4a3c0,2);fish(6.5,2.4,.22,0xffe07a,4);fish(3,4.2,.4,0x9ad4f0,1);
   particles(50,new THREE.IcosahedronGeometry(.07,1),0xffffff,(p,init)=>{p.x=-7+Math.random()*14;p.z=-4+Math.random()*9;p.y=init?Math.random()*7:0;p.v=.6+Math.random()*.8;p.s=.6+Math.random()*1.4;return p},(p,dt,t)=>{p.y+=p.v*dt;p.x+=Math.sin(t*2+p.z)*.003;return p.y>7});
   oceanLight(dk)}},
 bedroom:{name:'ห้องนอน',sky:['radial-gradient(120% 90% at 10% 0,#fbe3ea,#efc9d4)','radial-gradient(120% 90% at 10% 0,#3a2440,#1a1220)'],fog:[0xf4d8e0,0x22162a],look:{gx:'12%',glow:'light-dark(rgba(255,236,242,.55),rgba(255,190,140,.2))',fog:'light-dark(rgba(255,232,238,.3),rgba(40,22,40,.3))',bk:'light-dark(#ffe6ef,#ffd8a0)'},
  build(dk){room({floor:0xd6a67e,edge:0x7e5236,wall:0xf3dde3,wall2:0xeccfd8,base:0xb07a86,plank:0xb98b62});winL(0,1.3,3.2,2.4,dk,0xfff3e6);
   particles(40,new THREE.PlaneGeometry(.018,.26),0xcfe6ff,(p,i)=>{p.x=-7.12;p.z=-1.5+Math.random()*3;p.y=i?1.3+Math.random()*2.4:3.7;p.v=3+Math.random()*2;return p},(p,dt)=>{p.y-=p.v*dt;return p.y<1.3});
   B(3.4,1.5,.22,0xa86e45,3.6,0,-4.33);B(3.2,.45,2.3,0xc98a5e,3.6,0,-3.15);B(3,.32,2.1,0xfffaf3,3.6,.45,-3.15);B(3.06,.14,1.35,0xb58bd1,3.6,.74,-2.75);B(.95,.24,.6,0xfff1f5,3.05,.77,-3.85);B(.95,.24,.6,0xfff1f5,4.15,.77,-3.85);seat(2.9,.82,-2.55,1);seat(4.3,.82,-2.55,1);
   table(-4.4,-2.9,2,1,0xf3ede4,0xa86e45,.8);chair(-4.4,-3.7,0xf7c6d6,0xa86e45);B(.7,.05,.5,0x55505e,-4.2,.8,-2.9,{cs:false});B(.7,.45,.04,0x55505e,-4.2,.85,-3.12,{rx:-.25});bankLamp(-5.1,-2.8,dk,true);
   for(let i=0;i<15;i++){const t=i/14,x=-6.6+t*13.2,y=3.9-Math.sin(t*Math.PI*3)*.25-.2;Ic(.08,[0xffd27a,0xffb0c0,0xbfe6ff][i%3],x,y,-4.38,{e:[0xffd27a,0xffb0c0,0xbfe6ff][i%3],cs:false,noOL:true})}lampLight(0,3.4,-3.8,0xffc890,dk,1,9);
   B(.9,1.2,.05,0xfffaf3,-1.6,2.2,-4.42,{cs:false});B(.7,1,.03,0x9ad4f0,-1.6,2.3,-4.39,{cs:false,noOL:true});B(.9,.9,.05,0xfffaf3,-.3,2.4,-4.42,{cs:false});B(.7,.7,.03,0xf4b860,-.3,2.5,-4.39,{cs:false,noOL:true});
   const rg=Cy(2.4,2.4,.03,0xf7c6d6,.6,0,1.8,24,{cs:false});rg.scale.z=.7;
   beanbag(-1.6,1.3,0xe8736a);beanbag(-3.4,2.8,0x7fae9a);Cy(.7,.7,.06,0xc98a5e,1.2,.38,1.9,14);Cy(.1,.1,.38,0xa86e45,1.2,0,1.9,6);
   [[0,2.9],[2.4,2.6]].forEach(([x,z])=>{Cy(.45,.45,.16,0xb58bd1,x,0,z,12);seat(x,.18,z,1)});
   shelf(-1.2,-4.15,2.2,1.8,0xc98a5e);plant(6.4,1.2,1.1);plant(-6.6,4.4,.9,0xb07a86);;EXTRAS.bedroom(dk)}},
 rooftop:{name:'ดาดฟ้ายามค่ำ',out:true,sky:['linear-gradient(#f6b08a 0,#b88ab8 60%,#7a6aa8)','radial-gradient(1.5px 1.5px at 12% 18%,#fff,transparent),radial-gradient(1.5px 1.5px at 38% 8%,#fff,transparent),radial-gradient(1px 1px at 62% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 84% 12%,#fff,transparent),linear-gradient(#0e1430,#2a2a55)'],fog:[0xc89ab0,0x1a1c40],look:{gx:'60%',glow:'light-dark(rgba(255,214,180,.5),rgba(255,200,120,.22))',fog:'light-dark(rgba(255,220,210,.3),rgba(20,20,50,.3))',bk:'light-dark(#ffe0c0,#ffd27a)'},
  build(dk){B(14.6,.7,9.8,0x8a8f99,0,-.7,.3);B(14.6,.04,9.8,0xb98b62,0,-.03,.3,{cs:false});for(let z=-4.3;z<5.2;z+=.7)B(14.6,.01,.03,0x9a6a48,0,.012,z,{cs:false});
   B(14.6,1,.3,0xc9c2b8,0,0,-4.6);B(.3,1,9.8,0xc9c2b8,-7.45,0,.3);B(14.6,.1,.4,0xe6e0d6,0,1,-4.6);B(.4,.1,9.8,0xe6e0d6,-7.45,1,.3);
   for(let i=0;i<20;i++){const x=-15+i*1.6+Math.random()*.6,h=3+Math.random()*9,w=1.2+Math.random()*1.6,z=-7.5-Math.random()*7,c=dk?[0x3a4060,0x2e3450,0x464c6e][i%3]:[0x9aa3b8,0xb7a6c4,0x8f9ab0][i%3];B(w,h,1.4,c,x,-2,z,{cs:false});
     for(let j=0;j<6;j++)B(.18,.22,.02,0,x-w/2+.3+Math.random()*(w-.6),-1+Math.random()*(h-1.5),z+.71,{m:glass(dk?(Math.random()<.7?0xffd98a:0x8ab0ff):0xfff3e0),cs:false,noOL:true})}
   const pole=(x,z)=>{Cy(.05,.05,3.2,0x55505e,x,0,z,6)};pole(-6.9,-4.1);pole(6.9,-4.1);pole(-6.9,4.4);
   for(let i=0;i<16;i++){const t=i/15,x=-6.9+t*13.8,y=3.15-Math.sin(t*Math.PI)*.6;Ic(.09,0xffd27a,x,y,-4.1,{e:0xffc060,cs:false,noOL:true})}
   for(let i=0;i<12;i++){const t=i/11,z=-4.1+t*8.5,y=3.15-Math.sin(t*Math.PI)*.6;Ic(.09,0xffd27a,-6.9,y,z,{e:0xffc060,cs:false,noOL:true})}
   lampLight(0,2.6,-3.6,0xffc070,dk,1.4,10);lampLight(-6,2.6,0,0xffc070,dk,1,8);
   Cy(1,1,1.6,0xb8c4cc,5.6,.9,-3.3,12);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.1,.9,.1,0x55505e,5.6+a*.7,0,-3.3+b*.7));Co(1.05,.4,0x9aa6ae,5.6,2.5,-3.3,12);
   beanbag(-3.4,.8,0xe8736a);beanbag(-1.6,2.2,0xf4b860);beanbag(1.6,1.4,0x6f9bd1);beanbag(3.8,2.9,0x7fae9a);beanbag(-3.2,3.3,0xf7c6d6);Cy(.6,.6,.05,0xf3ede4,0,.42,1,12);Cy(.08,.08,.42,0x55505e,0,0,1,6);Cy(.12,.1,.18,0xfffaf3,.2,.47,1,8);
   bench(2.6,-3.6);plant(-6.4,-3.6,1.2,0xb8b0a6);plant(6.4,3.6,1.1,0xb8b0a6);
   Cy(.04,.04,1.1,0x3b3640,-5.2,0,3.4,5,{rz:.3});Cy(.04,.04,1.1,0x3b3640,-4.8,0,3.4,5,{rz:-.3});Cy(.14,.1,1,0xfffaf3,-5,1.1,3.4,10,{rz:.9});EXTRAS.rooftop(dk)}},
 bookstore:{name:'ร้านหนังสือเก่า',sky:['radial-gradient(120% 90% at 10% 0,#f6e2c4,#dcbf98)','radial-gradient(120% 90% at 10% 0,#33241a,#160f0a)'],fog:[0xe6d0b0,0x1a120c],look:{gx:'12%',glow:'light-dark(rgba(255,230,180,.55),rgba(255,190,110,.2))',fog:'light-dark(rgba(250,228,200,.3),rgba(30,18,10,.3))',bk:'light-dark(#ffe9c0,#ffcf88)'},
  build(dk){room({floor:0x9a6a48,edge:0x5a3a28,wall:0xe9d6bc,wall2:0xe0c9aa,base:0x5a3a28,plank:0x7e5236});winL(.4,1.4,2.6,2.6,dk,0xe9d6bc);
   shelf(-5.1,-4.15,3.1,4.5,0x6e4630);shelf(-1.8,-4.15,3.1,4.5,0x6e4630);shelf(1.5,-4.15,3.1,4.5,0x6e4630);shelf(4.8,-4.15,3.1,4.5,0x6e4630);
   const lad=new THREE.Group();lad.position.set(-.2,0,-3.4);lad.rotation.x=-.28;W.add(lad);[-.35,.35].forEach(dx=>B(.08,4.2,.08,0xa86e45,dx,0,0,{p:lad}));for(let i=0;i<8;i++)B(.7,.06,.06,0xa86e45,0,.35+i*.5,0,{p:lad});
   rug(-1,1.6,6.4,3.8,0x7a3a3a,0xa8574a);
   armchair(-2.8,1.2,0xa8574a);armchair(.6,1.3,0x7fae9a);Cy(.35,.35,.06,0x6e4630,-1.1,.6,1.1,10);Cy(.06,.06,.6,0x6e4630,-1.1,0,1.1,6);
   Cy(.03,.03,2,0x3b3640,-4.2,0,.6,5);Co(.42,.4,0xf2d06b,-4.2,1.9,.6,10,{rx:Math.PI,cs:false});lampLight(-4.2,1.75,.6,0xffcf80,dk,1.5,6);
   B(3,1,1,0x7e5236,4.8,0,-1.4);B(3.2,.08,1.2,0xc9a46a,4.8,1,-1.4);B(.6,.4,.45,0x55505e,4,1.08,-1.5);
   if(renderer){const cat=new THREE.Sprite(new THREE.SpriteMaterial({map:plushTex('cat','idle',false,{}),transparent:true,depthWrite:false}));cat.center.set(.5,.03);cat.scale.set(1.3,1.3,1);cat.position.set(5.5,1.08,-1.3);W.add(cat);if(typeof spriteCaster==='function')W.add(spriteCaster(cat.material.map,5.5,1.08,-1.3,1.3*.92,1.3))}
   table(3.4,2.6,1.8,1,0xa86e45,0x6e4630);chair(3,1.8,0x8f5a3a,0x5a3a28);chair(3.8,1.8,0x8f5a3a,0x5a3a28);[[-4.6,2.6,0xb58bd1],[5.4,2.9,0xe8736a]].forEach(([x,z,c])=>{Cy(.42,.42,.16,c,x,0,z,12);seat(x,.18,z,1)});bench(-4.4,-2.6,0x8f5a3a,0x5a3a28);
   [[-5.6,3.6],[5.8,3.8],[-.6,4.2]].forEach(([x,z])=>{let y=0;for(let i=0;i<5;i++){const h=.12+Math.random()*.06;B(.7-Math.random()*.15,h,.5,BOOKC[Math.random()*BOOKC.length|0],x,y,z,{ry:(Math.random()-.5)*.4,cs:i==0});y+=h}});
   plant(6.4,.6,1,0x9a6a48);}},
 camping:{name:'ลานแคมป์ปิ้ง',out:true,sky:['linear-gradient(#f4b08f 0,#c99ab8 60%,#8a7ab8)','radial-gradient(1.5px 1.5px at 18% 14%,#fff,transparent),radial-gradient(1px 1px at 44% 9%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 18%,#fff,transparent),radial-gradient(1px 1px at 88% 8%,#fff,transparent),linear-gradient(#0e1430,#2a2a55)'],fog:[0xc8a0b0,0x161a38],look:{gx:'55%',glow:'light-dark(rgba(255,200,150,.5),rgba(255,160,80,.22))',fog:'light-dark(rgba(255,220,200,.3),rgba(15,15,40,.3))',bk:'light-dark(#ffe0a8,#ffd27a)'},
  build(dk){island(0x6f9a5e,0x6a4a34,8.4,5.4);
   [[-6.2,-1.6,1.2],[-5.2,-3,1.5],[-3,-3.8,1.3],[1.6,-3.9,1.6],[4,-3.4,1.2],[6,-2,1.4],[6.6,1.4,1],[-6.8,2,1]].forEach(([x,z,s])=>pine(x,z,s));
   const tent=new THREE.Mesh(new THREE.ConeGeometry(1.6,2.2,4),mat(0xe8736a));tent.rotation.y=Math.PI/4;tent.position.set(-3.4,1.1,-1.8);add(tent,{});const dr=new THREE.Mesh(new THREE.ConeGeometry(.6,1.3,3),mat(0x5a3a3a));dr.position.set(-3.4,.65,-.75);dr.rotation.y=Math.PI;W.add(dr);
   for(let i=0;i<9;i++){const a=i/9*Math.PI*2;Ic(.18,0x9a9aa0,1.2+Math.cos(a)*.6,.08,1+Math.sin(a)*.45,{sy:.6})}
   W.userData.block=[[-.4,2.8,.25,2.7]];Cy(.08,.08,1.1,0x7a4f3a,1.2,.12,1,6,{rz:Math.PI/2,ry:.6});Cy(.08,.08,1.1,0x7a4f3a,1.2,.12,1,6,{rz:Math.PI/2,ry:-.6});fire(1.2,.1,1,dk);
   [[-.6,1.6,.3],[3,1.6,-.3],[1.2,3,0]].forEach(([x,z,r])=>{Cy(.32,.32,1.6,0x8a5a3c,x,.32,z,8,{rz:Math.PI/2,ry:r});seat(x,.62,z,1)});
   [[-1.9,3.5],[3.9,3.6],[4.1,-.7]].forEach(([x,z])=>{Cy(.38,.44,.42,0x8a5a3c,x,0,z,9);Cy(.3,.3,.02,0xd9b48a,x,.42,z,9,{cs:false,noOL:true});seat(x,.45,z,1)});chair(-5,1.2,0x6f9bd1,0x55505e);chair(5.8,.4,0xe8736a,0x55505e);Cy(.04,.04,1.4,0x55505e,4.2,0,2.4,5);B(.3,.4,.3,0xffd27a,4.2,1.4,2.4,{e:0xffb040});lampLight(4.2,1.6,2.4,0xffc070,dk,1,5);
   B(1.2,.4,.8,0x6f9bd1,-1.6,0,-2.2);B(.3,.3,.3,0xf4b860,-5.4,0,1.6);
   particles(30,new THREE.IcosahedronGeometry(.05,0),0xfff4a0,(p,i)=>{p.x=-6+Math.random()*12;p.z=-3+Math.random()*7;p.y=.4+Math.random()*2;p.ph=Math.random()*6;p.life=4+Math.random()*4;return p},(p,dt,t)=>{p.x+=Math.sin(t*.8+p.ph)*.01;p.y+=Math.cos(t*1.1+p.ph)*.006;p.s=.6+Math.abs(Math.sin(t*2+p.ph));p.life-=dt;return p.life<0});EXTRAS.camping(dk)}},
 winter:{name:'ห้องเรียนฤดูหนาว',sky:['radial-gradient(120% 90% at 10% 0,#f2f6fb,#d6e2ee)','radial-gradient(120% 90% at 10% 0,#24304a,#10141e)'],fog:[0xe2ebf4,0x141a26],look:{gx:'80%',glow:'light-dark(rgba(255,226,190,.5),rgba(255,170,90,.22))',fog:'light-dark(rgba(236,244,252,.3),rgba(20,24,40,.3))',bk:'light-dark(#fff6e6,#ffcf88)'},
  build(dk){room({floor:0xc8a27c,edge:0x6e4a36,wall:0xe6eef6,wall2:0xdbe6f0,base:0x8f6446,plank:0xa8835f});winL(-1.8,1.2,2.6,2.4,dk,0xfffaf3);winL(2.2,1.2,2.6,2.4,dk,0xfffaf3);
   particles(50,new THREE.IcosahedronGeometry(.045,0),0xffffff,(p,i)=>{const w=Math.random()<.5;p.x=-7.1;p.z=(w?-1.8:2.2)-1.25+Math.random()*2.5;p.y=i?1.2+Math.random()*2.4:3.6;p.v=.4+Math.random()*.4;p.ph=Math.random()*6;return p},(p,dt,t)=>{p.y-=p.v*dt;p.z+=Math.sin(t+p.ph)*.003;return p.y<1.2});
   board(-1.4,1.5,-4.42,4.6,2,'ฤดูหนาวก็ขยัน','อุ่นๆ ไปด้วยกันนะ',0x8a5a3c);
   B(2.8,2.3,.7,0xb5654a,4.6,0,-4.2);B(1.5,1.1,.1,0x2a1a14,4.6,.15,-3.83,{cs:false,noOL:true});B(3.1,.15,.95,0xf3ede4,4.6,2.3,-4.1);fire(4.6,.15,-3.95,dk,.7);
   [[3.9,0xe8736a],[5.3,0x7fae9a]].forEach(([x,c])=>{B(.32,.5,.1,c,x,1.75,-3.68);B(.42,.16,.1,0xfffaf3,x,2.1,-3.68)});
   armchair(2.6,-2,0xb5654a);rug(3.6,-1.2,4,2.4,0xd6e2ee,0xb7c8dc);[[4.2,-.5,0xe8736a],[5.4,-.7,0x7fae9a]].forEach(([x,z,c])=>{Cy(.42,.42,.16,c,x,0,z,12);seat(x,.18,z,1)});
   for(const z of [-.2,2.6])for(const x of [-3.6,-.4]){table(x,z,1.5,.9,0xe0a36f,0x8e5a38,.76);chair(x,z-.78,0xc98a5e,0x8e5a38,{h:.48});Cy(.11,.1,.2,0xfffaf3,x+.4,.76,z+.1,8,{cs:false});Cy(.09,.09,.02,0x7a4f3a,x+.4,.96,z+.1,8,{cs:false,noOL:true})}
   pine(-6.1,-3.3,1,0x3f7a54);[[-6.4,.9,-3.2,0xe8736a],[-5.8,1.4,-3.1,0xffd65a],[-6.2,1.9,-3.4,0x6f9bd1],[-5.9,.7,-3,0xb58bd1]].forEach(([x,y,z,c])=>Ic(.1,c,x,y,z,{e:c,cs:false,noOL:true}));Ic(.16,0xffd65a,-6.1,3.05,-3.3,{e:0xffc040,cs:false});
   plant(6.4,4.2,1);}},
 skyisland:{name:'เกาะลอยฟ้า',out:true,sky:['linear-gradient(#9fd8f5 0,#e8f6ff 80%)','linear-gradient(#1a2a5a 0,#3a3a7a 80%)'],fog:[0xcfeaf8,0x22305a],look:{gx:'70%',glow:'light-dark(rgba(255,250,230,.6),rgba(180,200,255,.2))',fog:'light-dark(rgba(235,248,255,.35),rgba(30,40,80,.3))',bk:'light-dark(#ffffff,#dfe8ff)'},
  build(dk){island(0x9cd07d,0x9a7a5a,8.4,5.4);[[-4,-.5],[0,-1],[3.6,0],[-1.8,1.6],[2,1.8],[5.4,-.6]].forEach(([x,z],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.9+i%3*.3,2.4+i%2,6),mat(0x9a7a5a));m.rotation.x=Math.PI;m.position.set(x,-2.6-i%2,z);W.add(m);outline(m)});
   const fl=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.11,0),new THREE.MeshToonMaterial({gradientMap:grad()}),180),dd=new THREE.Object3D(),fc=[0xf6a9c4,0xffd65a,0xffffff,0xb58bd1,0xf58b7a];
   for(let i=0;i<180;i++){const a=Math.random()*Math.PI*2,r=.35+Math.sqrt(Math.random())*.6;dd.position.set(Math.cos(a)*r*7.8,.08,.4+Math.sin(a)*r*5);dd.updateMatrix();fl.setMatrixAt(i,dd.matrix);fl.setColorAt(i,lin(fc[i%5]))}W.add(fl);
   Cy(.25,.35,2.6,0x7a4f3a,4.6,0,-2.6,7);[[0,3,0,1.3],[.9,2.7,.3,.9],[-.9,2.8,-.2,1],[.2,3.8,-.1,.9]].forEach(([dx,dy,dz,r],i)=>Ic(r,i%2?0x7fbf6a:0x6aaa5a,4.6+dx,dy,-2.6+dz,{}));
   [-1,1].forEach(a=>Cy(.08,.08,2.4,0x8a5a3c,4.6+a*.9,0,-2.1,6));Cy(.06,.06,1.9,0x8a5a3c,4.6,2.4,-2.1,6,{rz:Math.PI/2});[-1,1].forEach(a=>Cy(.015,.015,1.8,0x55505e,4.6+a*.35,.6,-2.1,4,{cs:false}));B(.9,.08,.45,0xe8736a,4.6,.55,-2.1);seat(4.6,.63,-2.1,1);
   bench(-3.4,-1.6);bench(.6,-2.6);const bx=-1,bz=2.4;for(let i=0;i<5;i++)for(let j=0;j<4;j++)B(.4,.02,.4,(i+j)%2?0xfffaf3:0x7fb39a,bx-1+i*.4+.2,0,bz-.8+j*.4+.2,{cs:false,noOL:true});seat(bx-.4,.04,bz,1);seat(bx+.5,.04,bz+.2,1);
   const cloud=(x,y,z,s,sp)=>{const g=new THREE.Group();g.position.set(x,y,z);W.add(g);[[0,0,0,1],[.9,-.15,.2,.75],[-.9,-.1,0,.7],[.35,.4,-.2,.65]].forEach(([dx,dy,dz,r])=>Ic(r*s,0xffffff,dx*s,dy*s,dz*s,{det:1,cs:false,p:g}));const ph=Math.random()*6;anim.push(t=>{g.position.x=x+Math.sin(t*sp+ph)*.8})};
   cloud(-8.5,-1,2,1.2,.2);cloud(8.6,-.6,1,1.4,.15);cloud(-6,3.8,-6,1.3,.1);cloud(6.4,4.4,-6.5,1.1,.12);cloud(0,-2.2,6.5,1.5,.18);
   const balloon=(x,y,z,c,c2)=>{const g=new THREE.Group();W.add(g);Ic(.9,c,0,0,0,{det:1,p:g});B(.5,.08,.5,c2,0,.75,0,{p:g,cs:false});[-1,1].forEach(a=>[-1,1].forEach(b=>Cy(.012,.012,.9,0x55505e,a*.2,-1.45,b*.2,3,{p:g,cs:false,noOL:true})));B(.42,.36,.42,0x8a5a3c,0,-1.9,0,{p:g});const ph=Math.random()*6;anim.push(t=>{g.position.set(x+Math.sin(t*.15+ph)*1.2,y+Math.sin(t*.5+ph)*.35,z)})};
   balloon(-5.6,4.2,-4.4,0xe8736a,0xffd65a);balloon(6.6,5,-1,0x6f9bd1,0xfffaf3);;EXTRAS.skyisland(dk)}},
 train:{name:'รถไฟกลางทุ่ง',sun:{morning:[-12,6,-11],day:[-5,9,-12],evening:[10,4.5,-12],night:[-4,10,-12]},hemi:1.3,sky:['linear-gradient(#bfe6ff 0,#fff3e0 80%)','linear-gradient(#152048 0,#3a2f5a 80%)'],fog:[0xe6f2f8,0x1c2040],look:{gx:'50%',glow:'light-dark(rgba(255,244,214,.55),rgba(255,200,120,.2))',fog:'light-dark(rgba(255,244,230,.3),rgba(25,25,50,.3))',bk:'light-dark(#fff6dc,#ffd27a)'},
  build(dk){B(14.6,.7,9.8,0x5a3a2a,0,-.7,.3);B(14.6,.04,9.8,0x8a6a54,0,-.03,.3,{cs:false});B(14.6,.03,2.4,0x9a3a3a,0,0,1.6,{cs:false});B(14.6,.035,2.1,0xc9a46a,0,0,1.6,{cs:false,noOL:true});B(14.6,.04,1.8,0x9a3a3a,0,0,1.6,{cs:false,noOL:true});
   const wc=0x7a4a3a;B(14.6,1.2,.3,wc,0,0,-4.6);B(14.6,1.5,.3,wc,0,3.3,-4.6);[-7.15,-3.6,0,3.6,7.15].forEach(x=>B(.5,2.1,.3,wc,x,1.2,-4.6));B(14.6,.1,.5,0xc9a46a,0,1.2,-4.45);
   B(.3,4.8,9.8,wc,-7.45,0,.3);B(.3,4.8,9.8,wc,7.45,0,.3);B(.06,2.8,1.3,0xa86e45,-7.28,0,1.4);Ic(.06,0xffd65a,-7.24,1.4,1.9,{cs:false,noOL:true});
   B(14.6,.06,.6,0xc9a46a,0,3.05,-4.15);[[-5,0xe8736a],[-4.3,0x6f9bd1],[.6,0xf4b860],[4.8,0x7fae9a]].forEach(([x,c])=>B(.6,.4,.45,c,x,3.11,-4.15));
   for(const x of [-5.4,-1.8,1.8,5.4]){B(1.3,.08,1.1,0xc9a46a,x,.78,-3.6);Cy(.06,.06,.78,0x55505e,x,0,-3.4,6);
     [-1,1].forEach(a=>{B(.7,.45,1.4,0x9a4a4a,x+a*1.05,0,-3.55);B(.16,1.15,1.4,0x9a4a4a,x+a*1.38,0,-3.55);seat(x+a*.95,.5,-3.35)})}
   pendant(-3.6,-.4,dk,0xf3ede4);pendant(3.6,-.4,dk,0xf3ede4);
   B(70,.1,14,dk?0x2e4a38:0x8cc06a,0,.9,-12,{cs:false,noOL:true});[[-14,-16,4],[-4,-17,5.5],[8,-16,4.5],[18,-17,5]].forEach(([x,z,r])=>{const m=Ic(r,dk?0x2a4436:0x9ad07a,x,1,z,{sy:.55,cs:false})});
   const mv=[];const T2=(x,z,big)=>{const g=new THREE.Group();g.position.set(x,1,z);W.add(g);if(big){Cy(.15,.2,1.2,0x7a4f3a,0,0,0,6,{p:g,cs:false});Ic(.9,dk?0x3a6a4a:0x6aaa5a,0,1.7,0,{p:g,cs:false})}else{Cy(.06,.06,3,0x8a6a54,0,0,0,5,{p:g,cs:false});B(.8,.06,.06,0x8a6a54,0,2.7,0,{p:g,cs:false,noOL:true})}mv.push([g,big?5:9])};
   for(let i=0;i<10;i++)T2(-22+i*4.4+Math.random()*2,-7.5-Math.random()*3,true);for(let i=0;i<6;i++)T2(-22+i*7.5,-5.6,false);
   anim.push((t,dt)=>{for(const [g,s] of mv){g.position.x-=s*dt;if(g.position.x<-24)g.position.x+=48}});
   plant(6.6,4.4,.9);;EXTRAS.train(dk)}}

};
const SKEYS=Object.keys(SCENES);
