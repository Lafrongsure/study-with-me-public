/* scene/collision.js — ระบบชนสิ่งของและหาทางเดิน */
function floorAt(cx,cy){const r=host.getBoundingClientRect(),n=new THREE.Vector2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(n,camera);const p=v3();return ray.ray.intersectPlane(floorPl,p)?p:null}
/* แตะบนที่นั่งที่อยู่สูง (เตียง ชั้นลอย): ยิงเส้นไปที่ระนาบความสูงของที่นั่งนั้น แทนพื้น */
function topSeatAt(cx,cy,tk){const r=host.getBoundingClientRect(),n=new THREE.Vector2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(n,camera);let best=-1,bd=1e9;const pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),p=v3();
  seats.forEach((s,i)=>{if(!s[3]||(tk&&tk.has(i)))return;pl.constant=-s[1];if(!ray.ray.intersectPlane(pl,p))return;const bed=s[4]==='bed',cz=bed?s[2]-.55:s[2],d=Math.hypot((p.x-s[0])*(bed?1.4:1),p.z-cz),lim=bed?1.05:.6;if(d<lim&&d<bd){bd=d;best=i}});return best}
const BND={minX:-6.7,maxX:6.7,minZ:-3.7,maxZ:4.7};
let OBS=[];
function computeObstacles(){OBS=(W.userData.block||[]).map(b=>b.slice());W.updateMatrixWorld(true);const bx=new THREE.Box3(),sz=new THREE.Vector3();
  W.traverse(o=>{for(let q=o;q;q=q.parent)if(q.userData&&q.userData.nb)return;if(!o.isMesh||o.isInstancedMesh||o.material===olMat||(o.material&&o.material.transparent&&!o.material.opacity))return;bx.setFromObject(o);bx.getSize(sz);
    if(bx.min.y>1||bx.max.y<.25||sz.x>7.5||sz.z>7.5||(sz.x<.12&&sz.z<.12&&sz.y<.3))return;OBS.push([bx.min.x-.25,bx.max.x+.25,bx.min.z-.25,bx.max.z+.42])})}
const blocked=(x,z)=>{for(const o of OBS)if(x>o[0]&&x<o[1]&&z>o[2]&&z<o[3])return true;return false};
function freeNear(x,z){if(!blocked(x,z))return[x,z];for(let r=.3;r<3.5;r+=.25)for(let i=0;i<20;i++){const a=i/20*Math.PI*2,[px,pz]=inB(x+Math.cos(a)*r,z+Math.sin(a)*r);if(!blocked(px,pz))return[px,pz]}return[x,z]}
function stepTo(nx,nz){[nx,nz]=inB(nx,nz);if(blocked(me.x,me.z)||!blocked(nx,nz)){me.x=nx;me.z=nz;return true}if(!blocked(nx,me.z)){me.x=nx;return true}if(!blocked(me.x,nz)){me.z=nz;return true}return false}
function inB(x,z){x=clamp(x,BND.minX,BND.maxX);z=clamp(z,BND.minZ,BND.maxZ);
  const isl=W&&W.userData&&W.userData.isl; /* ฉากเกาะ: ต้องอยู่ในวงรีของเกาะ เว้นขอบไว้ให้ตัวละครไม่ล้นออกนอกเกาะ */
  if(isl){const ax=isl[0]-1.1,az=isl[1]-1.05,d=Math.hypot(x/ax,(z-isl[2])/az);if(d>1){x/=d;z=isl[2]+(z-isl[2])/d}}
  return[x,z]}
