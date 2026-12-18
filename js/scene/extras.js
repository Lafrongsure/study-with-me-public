/* scene/extras.js — รายละเอียดและบรรยากาศเพิ่มให้ 5 ฉาก: ห้องนอน ดาดฟ้า แคมป์ เกาะลอยฟ้า รถไฟ
   เรียกจากท้าย build() ของแต่ละฉาก ของที่วางอยู่ชิดผนัง/ขอบ เพื่อไม่บังทางเดินและที่นั่ง */
let softT = null;
function softTex() { if (softT) return softT; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 10, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.55, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); softT = new THREE.CanvasTexture(c); return softT }
let rectT = null;
function rectTex() { if (rectT) return rectT; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.filter = 'blur(10px)'; g.fillStyle = '#fff'; g.fillRect(22, 22, 84, 84); g.filter = 'none'; rectT = new THREE.CanvasTexture(c); return rectT }
// แผ่นแสงนุ่มๆ (บวกสีลงไป) ใช้ทำแสงลอดหน้าต่าง แสงไฟตกพื้น
function glowPatch(x, y, z, w, d, col, op, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: o.rect ? rectTex() : softTex(), color: lin(col), transparent: true, opacity: op, blending: o.rect ? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.scale.set(w, d, 1); m.position.set(x, y, z); if (o.vert) { m.rotation.y = o.ry || 0 } else { m.rotation.x = -Math.PI / 2; m.rotation.z = o.rz || 0 }
  m.raycast = () => { }; m.userData.nb = 1; m.renderOrder = 2; (o.p || W).add(m); return m;
}
function strand(pts, cols, dk, r = .07) { // สายไฟประดับเป็นเส้นโค้งระหว่างจุด
  const out = [];
  for (let s = 0; s < pts.length - 1; s++) { const [a, b] = [pts[s], pts[s + 1]]; const n = Math.max(4, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / .55));
    for (let i = 0; i <= n; i++) { if (s && !i) continue; const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t, y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * .35, c = cols[(out.length) % cols.length];
      const m = Ic(r, c, x, y, z, { e: c, cs: false, noOL: true }); m.userData.nb = 1; out.push(m); const ph = Math.random() * 6; anim.push(tt => { const k = .75 + .25 * Math.sin(tt * 2 + ph); m.scale.setScalar(k) }) } }
  return out;
}
const isNight = dk => dk || curTod() === 'night', isEve = () => curTod() === 'evening';

const EXTRAS = {
  /* ---------- ห้องนอน: ม่าน แสงลอดหน้าต่าง โคมข้างเตียง ตุ๊กตาบนเตียง รูปโพลารอยด์ ดาวบนผนังตอนกลางคืน ---------- */
  bedroom(dk) {
    const N = isNight(dk);
    [-1, 1].forEach(a => { B(.1, 2.9, .75, 0xf7c6d6, -7.18, 1.05, a * 1.95, { cs: false }); for (let i = 0; i < 3; i++) B(.02, 2.85, .03, 0xe8a6b8, -7.12, 1.07, a * 1.95 - .25 + i * .25, { cs: false, noOL: true }) });
    B(.14, .22, 4.6, 0xb07a86, -7.16, 3.85, 0, { cs: false }); Cy(.03, .03, 4.6, 0x8a5a3c, -7.1, 3.95, 0, 6, { rx: Math.PI / 2, cs: false });
    // แสงลอดหน้าต่างตกบนพื้น + ฝุ่นลอยในลำแสง
    glowPatch(-5.2, .05, .1, 3.8, 3.8, N ? 0xa8c0ff : isEve() ? 0xffc890 : 0xfff8e4, N ? .22 : .42, { rz: .12, rect: 1 });
    glowPatch(-6.2, 1.9, .1, 3.4, 3.2, N ? 0x6f8cff : 0xfff3d8, N ? .05 : .08, { vert: true, ry: Math.PI / 2 });
    particles(26, new THREE.IcosahedronGeometry(.018, 0), N ? 0xc8d8ff : 0xfff6dc, (p, i) => { p.x = -7 + Math.random() * 2.4; p.z = -1.5 + Math.random() * 3; p.y = .3 + Math.random() * 3; p.ph = Math.random() * 6; p.life = 5 + Math.random() * 5; return p }, (p, dt, t) => { p.y += Math.sin(t * .6 + p.ph) * .002 + .001; p.x += Math.cos(t * .4 + p.ph) * .002; p.s = .7 + .5 * Math.sin(t * 1.5 + p.ph); p.life -= dt; return p.life < 0 });
    // โต๊ะข้างเตียง + โคมไฟ
    B(.75, .62, .6, 0xc98a5e, 5.85, 0, -3.95); B(.6, .04, .02, 0x8a5a3c, 5.85, .38, -3.64, { cs: false, noOL: true }); Ic(.04, 0xffd65a, 5.85, .5, -3.63, { cs: false, noOL: true });
    Cy(.11, .14, .06, 0xfffaf3, 5.85, .62, -4, 10); Cy(.025, .025, .34, 0xfffaf3, 5.85, .68, -4, 5, { cs: false }); Co(.24, .3, 0xffe6c8, 5.85, 1.02, -4, 12, { e: N || dk ? 0xffb860 : 0x6a4a20, cs: false });
    lampLight(5.85, 1.05, -3.8, 0xffc890, dk, 1.3, 4.5); glowPatch(5.85, .64, -3.95, 1.4, 1.2, 0xffc080, N ? .45 : .18);
    B(.28, .06, .2, 0xe8736a, 5.65, .62, -3.85, { cs: false }); B(.26, .06, .2, 0x6f9bd1, 5.67, .68, -3.85, { cs: false }); Cy(.07, .06, .14, 0xfffaf3, 6.08, .62, -3.85, 8, { cs: false });
    // ตุ๊กตาหมีกับกระต่ายบนเตียง
    const teddy = (x, z, c, ear) => { Ic(.26, c, x, .98, z, { cs: false }); Ic(.2, c, x, 1.32, z + .02, {}); [-1, 1].forEach(a => ear ? Cy(.05, .06, .3, c, x + a * .08, 1.42, z, 6, { cs: false }) : Ic(.08, c, x + a * .15, 1.47, z, { cs: false, noOL: true })); Ic(.07, 0xfffaf3, x, 1.3, z + .17, { cs: false, noOL: true }) };
    teddy(4.95, -3.75, 0xc48c62, false); teddy(2.25, -3.8, 0xfbf4ee, true);
    // พวงรูปโพลารอยด์เหนือเตียง
    Cy(.008, .008, 3.4, 0x8a6a54, 3.6, 2.85, -4.4, 3, { rz: Math.PI / 2, cs: false, noOL: true });
    [0xf4b860, 0x9ad4f0, 0xf7c6d6, 0x7fae9a, 0xb58bd1].forEach((c, i) => { const x = 2.1 + i * .75, y = 2.32 - Math.sin(i / 4 * Math.PI) * .12; B(.42, .5, .02, 0xfffaf3, x, y, -4.39, { cs: false, rz: (i % 2 - .5) * .14 }); B(.34, .32, .01, c, x, y + .12, -4.37, { cs: false, noOL: true, rz: (i % 2 - .5) * .14 }) });
    // ตู้เสื้อผ้า + รองเท้าแตะ + หนังสือกองบนพื้น
    B(1.3, 2.6, .7, 0xe6c3a0, -6.35, 0, -4.05); B(.02, 2.4, .02, 0xa86e45, -6.35, .1, -3.69, { cs: false, noOL: true }); [-1, 1].forEach(a => Ic(.045, 0xb08a3c, -6.35 + a * .12, 1.3, -3.68, { cs: false, noOL: true }));
    [[2.2, -1.6], [2.55, -1.5]].forEach(([x, z]) => { const m = B(.2, .07, .42, 0xf7c6d6, x, 0, z, { cs: false }); m.rotation.y = .2 });
    [[0xe8736a, .0], [0x6f9bd1, .08], [0xf4b860, .16]].forEach(([c, y], i) => B(.5 - i * .05, .08, .36, c, -2.6, y, 2.0, { cs: false, ry: i * .3 }));
    bedroomCozy(dk);
    // กลางคืน: ไฟฉายดาวบนผนัง
    if (N) { const st = []; for (let i = 0; i < 46; i++) { const back = i < 30, x = back ? -6.6 + Math.random() * 13.2 : -7.2, y = 1.8 + Math.random() * 2.1, z = back ? -4.38 : -4 + Math.random() * 8; const m = Ic(.035 + Math.random() * .03, 0xfff3c8, back ? x : -7.18, y, z, { e: 0xfff3c8, cs: false, noOL: true }); m.userData.nb = 1; st.push([m, Math.random() * 6]) } anim.push(t => { for (const [m, p] of st) m.scale.setScalar(.6 + .5 * Math.abs(Math.sin(t * .9 + p))) }) }
  },

  /* ---------- ดาดฟ้า: โคมลอย ป้ายไฟนีออน โคมกระดาษ กล้องดูดาว ราวตากผ้า แอร์ ไฟประดับเพิ่ม ---------- */
  rooftop(dk) {
    const N = isNight(dk) || isEve();
    strand([[-6.9, 2.6, 4.4], [0, 2.7, -.2], [6.9, 2.6, -4.1]], [0xffd27a, 0xffb0c0, 0xbfe6ff], N);
    strand([[-6.9, 2.5, -4.1], [0, 2.6, 1.4], [6.9, 2.5, 4.4]], [0xfff1c4, 0xffd27a, 0xffb0c0], N); Cy(.05, .05, 3.2, 0x55505e, 6.9, 0, 4.4, 6);
    // มุมปิกนิก: ผ้าปู ตะกร้า เทียน หมอน
    const mat2 = B(2.2, .02, 1.6, 0xf7c6d6, 4.6, 0, .2, { cs: false, noOL: true }); for (let i = 0; i < 5; i++) B(.08, .022, 1.6, 0xfffaf3, 3.7 + i * .45, 0, .2, { cs: false, noOL: true });
    B(.5, .32, .36, 0xc98a5e, 5.3, .02, -.2); Cy(.02, .02, .5, 0x8a5a3c, 5.3, .34, -.2, 4, { rz: Math.PI / 2, cs: false, noOL: true }); [[0xe8736a, 4.1, .7], [0xf4b860, 3.9, -.3]].forEach(([c, x, z]) => { const m = B(.5, .14, .4, c, x, .02, z, { ry: .3 }) });
    [[4.6, .5], [4.9, .1]].forEach(([x, z]) => { Cy(.05, .05, .14, 0xfffaf3, x, .02, z, 8, { cs: false }); const f = Ic(.035, 0xffd27a, x, .2, z, { e: 0xffb040, cs: false, noOL: true }); anim.push(t => { f.scale.y = 1 + Math.sin(t * 15 + x) * .2 }); glowPatch(x, .04, z, .9, .9, 0xffb060, N ? .4 : .12) });
    [[-1, 4.7, 0xf6a9c4], [.4, 4.75, 0xffd65a], [1.8, 4.7, 0xb58bd1], [-2.4, 4.6, 0xffffff]].forEach(([x, z, c]) => { Cy(.2, .15, .3, 0xd9825b, x, 0, z, 8); [[0, 0], [.1, .06], [-.09, .05]].forEach(([dx, dz]) => Ic(.08, c, x + dx, .4, z + dz, { cs: false, noOL: true })); Ic(.14, 0x6f9a5e, x, .32, z, { cs: false }) });
    // ป้ายไฟนีออนบนแทงก์น้ำ
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .55), new THREE.MeshBasicMaterial({ map: textTex('STUDY ★', '', '#3a2440', '#ff9ac0'), transparent: false }));
    sign.position.set(5.6, 3.3, -2.45); W.add(sign); B(1.85, .7, .06, 0x3b3640, 5.6, 2.95, -2.52, { cs: false });
    const neon = glowPatch(5.6, 3.3, -2.4, 2.6, 1.3, 0xff7ab0, N ? .5 : .18, { vert: true }); lampLight(5.6, 3.2, -1.8, 0xff8ac0, dk, 1.1, 5);
    anim.push(t => { const f = Math.sin(t * 23) > .96 ? .35 : 1; neon.material.opacity = (N ? .5 : .18) * f; sign.material.color.setScalar(.75 + .25 * f) });
    // โคมกระดาษวางพื้นตามมุม
    [[-6.6, -3.9, 0xff9a5a], [-6.7, 4.3, 0xffc070], [6.6, 4.4, 0xff8a7a], [-2.4, -4.05, 0xffd27a], [2.0, -4.1, 0xff9a5a]].forEach(([x, z, c]) => { Cy(.2, .2, .44, c, x, 0, z, 10, { e: N ? c : 0x553a20 }); Cy(.21, .21, .04, 0x3b3640, x, .44, z, 10, { cs: false, noOL: true }); lampLight(x, .45, z, c, dk, .8, 3); glowPatch(x, .04, z, 1.6, 1.6, c, N ? .45 : .15) });
    // โคมลอยค่อยๆ ลอยขึ้นหลังตึก
    const kl = []; for (let i = 0; i < 9; i++) { const m = Cy(.16, .11, .26, 0xffb060, 0, 0, 0, 8, { e: 0xff9040, cs: false, noOL: true }); m.userData.nb = 1; const g = glowPatch(0, 0, 0, 1.1, 1.1, 0xffa040, N ? .5 : .2, { vert: true }); kl.push([m, g, -10 + Math.random() * 20, -9 - Math.random() * 6, Math.random() * 14, .25 + Math.random() * .25, Math.random() * 6]) }
    anim.push((t, dt) => { for (const k of kl) { k[4] += k[5] * (dt || .016); if (k[4] > 14) k[4] = 0; const x = k[2] + Math.sin(t * .3 + k[6]) * .6, y = -1 + k[4]; k[0].position.set(x, y, k[3]); k[1].position.set(x, y + .1, k[3]); if (camera) k[1].quaternion.copy(camera.quaternion) } });
    // กล้องดูดาว
    [[-.25, 0], [.25, 0], [0, .3]].forEach(([dx, dz]) => Cy(.025, .025, 1.15, 0x55505e, 4.2 + dx, 0, 3.9 + dz, 5, { rz: dx * .5, rx: -dz * .5, cs: false }));
    Cy(.09, .12, 1, 0xf3ede4, 4.2, 1.15, 3.95, 10, { rz: -1.0, rx: -.3 }); Cy(.13, .13, .06, 0x3b3640, 4.62, 1.43, 3.85, 10, { rz: -1.0, rx: -.3, cs: false, noOL: true });
    // แอร์กับท่อระบายบนดาดฟ้า
    B(1.1, .75, .7, 0xd6d0c8, -5.6, 0, -3.85); Cy(.26, .26, .05, 0x8a8f99, -5.6, .4, -3.48, 14, { rx: Math.PI / 2, cs: false, noOL: true }); const fan = B(.44, .04, .06, 0x55505e, -5.6, .38, -3.45, { cs: false, noOL: true }); anim.push(t => { fan.rotation.z = t * 6 });
    Cy(.12, .12, .9, 0xb8c4cc, -4.6, 0, -4.2, 8); Co(.2, .2, 0x9aa6ae, -4.6, .9, -4.2, 8);
    // ราวตากผ้าโบกตามลม
    Cy(.03, .03, 1.7, 0x55505e, -6.9, 0, 1.2, 5); Cy(.008, .008, 2.6, 0xfffaf3, -6.9, 1.62, 2.5, 3, { rx: Math.PI / 2, cs: false, noOL: true });
    [[0xf7c6d6, 1.6], [0x9ad4f0, 2.3], [0xfff1c4, 3.0], [0x7fae9a, 3.6]].forEach(([c, z], i) => { const g = new THREE.Group(); g.position.set(-6.9, 1.62, z); W.add(g); B(.04, .5, .42, c, 0, -.5, 0, { p: g, cs: false }); const ph = i * 1.3; anim.push(t => { g.rotation.z = Math.sin(t * 1.6 + ph) * .18; g.rotation.x = Math.sin(t * 1.1 + ph) * .08 }) });
    plant(6.5, -1.2, .9, 0xb8b0a6); plant(-2.2, 4.6, .7, 0xd9825b);
  },

  /* ---------- แคมป์: ประกายไฟ ไฟในเต็นท์ ไฟประดับ ลำธาร เห็ด หญ้า กีตาร์ มาร์ชเมลโล ---------- */
  camping(dk) {
    const N = isNight(dk) || isEve();
    particles(22, new THREE.IcosahedronGeometry(.03, 0), 0xffb040, (p, i) => { p.x = 1.2 + (Math.random() - .5) * .4; p.z = 1 + (Math.random() - .5) * .3; p.y = i ? .3 + Math.random() * 1.8 : .3; p.v = .6 + Math.random() * .9; p.ph = Math.random() * 6; return p }, (p, dt, t) => { p.y += p.v * dt; p.x += Math.sin(t * 3 + p.ph) * .006; p.s = Math.max(.1, 1.2 - p.y * .45); return p.y > 2.6 });
    glowPatch(1.2, .06, 1, 4.6, 3.6, 0xff9040, N ? .5 : .2); const fl = glowPatch(1.2, .07, 1, 2.4, 2, 0xffb060, N ? .4 : .14); anim.push(t => { fl.material.opacity = (N ? .4 : .14) * (.8 + .2 * Math.sin(t * 13) * Math.sin(t * 7)) });
    // ไฟอุ่นในเต็นท์ + ไฟประดับรอบเต็นท์
    lampLight(-3.4, .7, -1.5, 0xffb860, dk, 1.3, 3.5); glowPatch(-3.4, .06, -.4, 1.6, 1.3, 0xffb060, N ? .45 : .12);
    const door = Ic(.22, 0xffd27a, -3.4, .45, -.8, { e: 0xffa040, cs: false, noOL: true }); door.scale.set(1.2, 1.6, .3); door.userData.nb = 1;
    strand([[-5, 1.1, -1.8], [-3.4, 2.25, -1.8], [-1.8, 1.1, -1.8]], [0xffd27a, 0xfff1c4, 0xffb0c0], N, .06);
    strand([[-5.2, 2.6, -3], [-1, 2.3, -3.8], [1.6, 2.6, -3.9]], [0xffd27a, 0xbfe6ff, 0xffb0c0], N, .065);
    // ลำธารเล็กๆ ด้านหน้าซ้าย
    const riv = new THREE.Mesh(new THREE.CircleGeometry(1, 36), new THREE.MeshToonMaterial({ color: lin(dk ? 0x2f5a7a : 0x7cc8e8), gradientMap: grad(), transparent: true, opacity: .92 })); riv.rotation.x = -Math.PI / 2; riv.scale.set(2.6, .9, 1); riv.position.set(-4.6, .13, 3.4); riv.rotation.z = .25; riv.receiveShadow = true; W.add(riv); W.userData.riv = riv;
    const shine = glowPatch(-4.6, .14, 3.4, 4.2, 1.2, 0xffffff, N ? .12 : .25, { rz: .25 }); anim.push(t => { shine.material.opacity = (N ? .1 : .22) * (.7 + .3 * Math.sin(t * 1.7)) });
    [[-6.2, 3.0], [-5.4, 3.5], [-3.2, 3.9]].forEach(([x, z]) => Ic(.22, 0x9a9aa0, x, .12, z, { sy: .5 }));
    W.userData.block = (W.userData.block || []).concat([[-7.2, -2, 2.6, 4.2]]);
    // เห็ด หญ้า ดอกไม้
    const shroom = (x, z, s, c) => { Cy(.05 * s, .06 * s, .18 * s, 0xfffaf3, x, .1, z, 6, { cs: false }); const m = new THREE.Mesh(new THREE.SphereGeometry(.14 * s, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(c)); m.position.set(x, .1 + .18 * s, z); add(m, { cs: false }); for (let i = 0; i < 3; i++) Ic(.025 * s, 0xfffaf3, x + Math.cos(i * 2) * .08 * s, .1 + .27 * s, z + Math.sin(i * 2) * .08 * s, { cs: false, noOL: true }) };
    [[-6.4, .6, 1.2, 0xe8505a], [-6.1, .4, .8, 0xe8505a], [5.2, -1.6, 1, 0xf4b860], [6.2, 2.6, 1.1, 0xe8505a], [2.6, -2.9, .8, 0xf4b860], [-.8, -3.2, .9, 0xe8505a]].forEach(a => shroom(...a));
    const tuft = new THREE.InstancedMesh(new THREE.ConeGeometry(.05, .34, 3), new THREE.MeshToonMaterial({ color: lin(0x5f8f4e), gradientMap: grad() }), 140), d = new THREE.Object3D();
    for (let i = 0; i < 140; i++) { const a = Math.random() * Math.PI * 2, r = .7 + Math.random() * .27; d.position.set(Math.cos(a) * r * 8.2, .27, Math.sin(a) * r * 5.2); d.rotation.set((Math.random() - .5) * .5, 0, (Math.random() - .5) * .5); d.scale.setScalar(.7 + Math.random() * .8); d.updateMatrix(); tuft.setMatrixAt(i, d.matrix) } W.add(tuft);
    // กีตาร์พิงขอนไม้ + ไม้เสียบมาร์ชเมลโล + กระติก + เป้
    const gu = new THREE.Group(); gu.position.set(-1.3, .1, 1.35); gu.rotation.set(-.45, .5, 0); W.add(gu); Ic(.26, 0xd9a640, 0, .22, 0, { p: gu }).scale.z = .3; Ic(.2, 0xd9a640, 0, .52, 0, { p: gu }).scale.z = .3; B(.07, .7, .04, 0x7a4f3a, 0, .62, 0, { p: gu, cs: false }); Cy(.06, .06, .02, 0x3b2a20, 0, .3, .07, 10, { p: gu, rx: Math.PI / 2, cs: false, noOL: true });
    [[.5, .3], [-.4, .5]].forEach(([dx, r]) => { Cy(.012, .012, 1, 0x8a5a3c, 1.2 + dx, .45, 1.9, 4, { rx: .9, rz: r, cs: false, noOL: true }); Cy(.05, .05, .07, 0xfffaf3, 1.2 + dx * .7, .62, 1.45, 8, { rx: .9, cs: false, noOL: true }) });
    B(.6, .4, .4, 0x6f9bd1, -5.4, 0, -.6); B(.62, .08, .42, 0xfffaf3, -5.4, .4, -.6, { cs: false }); B(.45, .6, .3, 0x7fae9a, -2.2, 0, -.7, { ry: .4 });
  },

  /* ---------- เกาะลอยฟ้า: น้ำตก กังหันลม รุ้ง เกาะจิ๋ว ธงราว คริสตัลเรืองแสง ---------- */
  skyisland(dk) {
    const N = isNight(dk);
    // บ่อน้ำ + น้ำตกตกจากขอบเกาะ
    const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 30), new THREE.MeshToonMaterial({ color: lin(N ? 0x3a6a9a : 0x8fd8f0), gradientMap: grad() })); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.5, .9, 1); pond.position.set(-3.2, .13, 3.9); pond.receiveShadow = true; W.add(pond);
    [[-4.6, 3.6], [-1.8, 3.7], [-2.6, 3.0], [-3.9, 3.1]].forEach(([x, z]) => Ic(.2, 0xb8b0a6, x, .1, z, { sy: .5 }));
    W.userData.block = (W.userData.block || []).concat([[-4.9, -1.5, 3.0, 5.4]]);
    const wt = causticTex().clone(); wt.needsUpdate = true; wt.repeat.set(1, 3);
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: wt, color: lin(0xdff6ff), transparent: true, opacity: .75, side: THREE.DoubleSide, depthWrite: false }));
    fall.scale.set(1.2, 5, 1); fall.position.set(-3.2, -2.45, 4.95); fall.rotation.y = .12; fall.raycast = () => { }; fall.userData.nb = 1; W.add(fall);
    const fall2 = new THREE.Mesh(fall.geometry, new THREE.MeshBasicMaterial({ color: lin(N ? 0x6a9ac8 : 0xa8e2f5), transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false })); fall2.scale.set(1.1, 5, 1); fall2.position.set(-3.2, -2.45, 4.93); fall2.rotation.y = .12; fall2.userData.nb = 1; fall2.raycast = () => { }; W.add(fall2);
    anim.push(t => { wt.offset.y = (t * .9) % 1 });
    particles(24, new THREE.IcosahedronGeometry(.06, 0), 0xffffff, (p, i) => { p.x = -3.2 + (Math.random() - .5) * 1.3; p.z = 5 + (Math.random() - .5) * .6; p.y = i ? -4.5 + Math.random() * 1.2 : -4.8; p.v = .3 + Math.random() * .5; p.s = .8 + Math.random(); return p }, (p, dt) => { p.y += p.v * dt; p.x += (Math.random() - .5) * .01; return p.y > -3.2 });
    // กังหันลม
    Cy(.28, .4, 2.2, 0xfffaf3, -5.4, 0, -3.4, 8); Co(.42, .5, 0xe8736a, -5.4, 2.2, -3.4, 8); const hub = new THREE.Group(); hub.position.set(-5.4, 1.95, -3.0); W.add(hub);
    for (let i = 0; i < 4; i++) { const b = B(.18, 1.1, .04, 0xf3ede4, 0, 0, 0, { p: hub, cs: false }); b.geometry.translate(0, .1, 0); b.rotation.z = i * Math.PI / 2 } Ic(.1, 0x8a5a3c, 0, 0, .04, { p: hub, cs: false }); anim.push(t => { hub.rotation.z = t * 1.2 });
    B(.3, .5, .05, 0x8a5a3c, -5.4, 0, -2.98, { cs: false });
    // รุ้ง (กลางวัน)
    if (!N) { const cols = [0xff8a8a, 0xffb86a, 0xffe07a, 0x9ad87a, 0x8ac8f0, 0xb89ae8]; cols.forEach((c, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(9 - i * .32, .16, 6, 48, Math.PI), new THREE.MeshBasicMaterial({ color: lin(c), transparent: true, opacity: .42, depthWrite: false })); r.position.set(1.5, -.5, -8.5); r.raycast = () => { }; r.userData.nb = 1; W.add(r) }) }
    // เกาะจิ๋วลอยรอบๆ
    const mini = (x, y, z, s, tree) => { const g = new THREE.Group(); g.position.set(x, y, z); W.add(g); const top = Cy(.9 * s, .9 * s, .2 * s, 0x9cd07d, 0, 0, 0, 10, { p: g }); const bot = new THREE.Mesh(new THREE.ConeGeometry(.85 * s, 1.4 * s, 7), mat(0x9a7a5a)); bot.rotation.x = Math.PI; bot.position.y = -.7 * s; g.add(bot); outline(bot);
      if (tree) { Cy(.06 * s, .08 * s, .5 * s, 0x7a4f3a, 0, .2 * s, 0, 5, { p: g }); Ic(.4 * s, 0x6aaa5a, 0, .85 * s, 0, { p: g }) } else { Ic(.12 * s, 0xf6a9c4, .3 * s, .25 * s, .1 * s, { p: g }); Ic(.12 * s, 0xffd65a, -.25 * s, .25 * s, -.1 * s, { p: g }) }
      g.traverse(o => { o.userData.nb = 1 }); const ph = Math.random() * 6; anim.push(t => { g.position.y = y + Math.sin(t * .6 + ph) * .3; g.rotation.y = t * .05 + ph }) };
    mini(-7.6, 3.2, -6, 1, true); mini(8, 2.4, -5.2, .8, false); mini(3.5, 5.4, -9, .9, true); mini(-3.5, 5.8, -9.5, .7, false);
    // ธงราวระหว่างต้นไม้กับเสา
    Cy(.05, .05, 2.6, 0x8a5a3c, .6, 0, -4.2, 6); const fc = [0xe8736a, 0xffd65a, 0x6f9bd1, 0x7fae9a, 0xf7c6d6, 0xb58bd1];
    for (let i = 0; i < 9; i++) { const t = i / 8, x = .6 + (3.9 - .6) * t, z = -4.2 + (-2.4 + 4.2) * t, y = 2.55 - Math.sin(t * Math.PI) * .4; const f = new THREE.Mesh(new THREE.ConeGeometry(.13, .3, 3), mat(fc[i % 6])); f.rotation.x = Math.PI; f.position.set(x, y - .12, z); add(f, { cs: false, noOL: true }); const ph = i; anim.push(tt => { f.rotation.z = Math.sin(tt * 2 + ph) * .2 }) }
    // คริสตัลเรืองแสง
    [[6.6, 1.6, 0x9ad4f0], [6.2, 2.2, 0xb58bd1], [-2.6, -3.9, 0x9ad4f0], [2.6, 3.9, 0xf7c6d6]].forEach(([x, z, c]) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.22), mat(c, N ? c : 0x203040)); m.scale.y = 1.8; m.position.set(x, .4, z); add(m, {}); if (N) { lampLight(x, .6, z, c, dk, .9, 3); glowPatch(x, .05, z, 1.4, 1.4, c, .4) } const ph = Math.random() * 6; anim.push(t => { m.rotation.y = t * .5 + ph }) });
  },

  /* ---------- รถไฟ: แสงแดดลอดหน้าต่างวิ่งผ่านพื้น ห่วงจับโยกตามรถ ป้ายสถานีถัดไป ภูเขาไกล บ้านไร่ กังหันลม ---------- */
  train(dk) {
    const N = isNight(dk);
    // หลังคาล่องหน: บังแดดจากด้านบน ให้แสงเข้ามาทางหน้าต่างเท่านั้น → เกิดแถบแสงและเงาของกรอบหน้าต่างบนพื้นจริงๆ
    const roof = new THREE.Mesh(new THREE.BoxGeometry(14.9, .1, 10.4), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true, opacity: 0, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
    roof.position.set(0, 4.75, .3); roof.castShadow = true; roof.raycast = () => { }; roof.userData.nb = 1; W.add(roof);
    // เสาไฟนอกรถวิ่งผ่านเป็นระยะ → เงาพาดผ่านพื้นในรถ
    const pole = new THREE.Mesh(new THREE.BoxGeometry(.35, 9, .35), roof.material); pole.castShadow = true; pole.raycast = () => { }; pole.userData.nb = 1; W.add(pole);
    anim.push((t) => { const k = (t * 7) % 60; pole.position.set(22 - k, 3, -7.2) });
    // ราวและห่วงจับ
    Cy(.025, .025, 14.4, 0xb8b0a6, 0, 3.2, 1.6, 6, { rz: Math.PI / 2, cs: false });
    const straps = []; for (let x = -6.3; x <= 6.4; x += 1.05) { const g = new THREE.Group(); g.position.set(x, 3.2, 1.6); W.add(g); Cy(.012, .012, .5, 0xfffaf3, 0, -.5, 0, 4, { p: g, cs: false, noOL: true }); const r = new THREE.Mesh(new THREE.TorusGeometry(.09, .022, 6, 14), mat(0xfffaf3)); r.position.y = -.6; g.add(r); g.traverse(o => { o.userData.nb = 1 }); straps.push([g, x]) }
    anim.push(t => { for (const [g, x] of straps) g.rotation.x = Math.sin(t * 1.3 + x * .05) * .12 + Math.sin(t * 5.2) * .02 });
    // ป้ายสถานีถัดไป (ไฟวิ่ง) เหนือประตูขวา
    B(.08, 2.6, 1.3, 0xa86e45, 7.25, 0, 1.6, { cs: false }); B(.03, .9, .5, N ? 0x2b3a78 : 0xd8f1ff, 7.2, 1.3, 1.6, { m: glass(N ? 0x2b3a78 : 0xd8f1ff), cs: false, noOL: true });
    const led = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .32), new THREE.MeshBasicMaterial({ map: textTex('สถานีหน้า: ทุ่งดอกไม้ 🌼', '', '#1c1a22', '#ffb84a') })); led.position.set(7.15, 2.95, 1.6); led.rotation.y = -Math.PI / 2; W.add(led);
    led.material.map.wrapS = THREE.RepeatWrapping; led.material.map.repeat.x = .6; anim.push(t => { led.material.map.offset.x = (t * .08) % 1 });
    // ของบนรถ: กระเป๋าเดินทาง ถ้วยกาแฟบนโต๊ะ แผนที่บนผนัง
    B(.7, .95, .32, 0xe8736a, 6.3, 0, -1.2, { ry: -.2 }); B(.08, .2, .26, 0x55505e, 6.3, .95, -1.2, { ry: -.2, cs: false }); B(.6, .8, .3, 0x6f9bd1, -6.4, 0, -1.1, { ry: .25 });
    [-5.4, -1.8, 1.8, 5.4].forEach((x, i) => { Cy(.06, .05, .12, 0xfffaf3, x + .3, .86, -3.55, 8, { cs: false }); if (i % 2) B(.32, .02, .24, 0xf3ede4, x - .25, .86, -3.65, { cs: false, ry: .2 }) });
    // รถเข็นขายขนม + กระถางต้นไม้ + ที่วางร่ม ฝั่งหน้า
    const cart = new THREE.Group(); cart.position.set(3.4, 0, 3.7); W.add(cart);
    B(1.3, .08, .7, 0xc0c6ce, 0, .2, 0, { p: cart }); B(1.3, .08, .7, 0xc0c6ce, 0, .75, 0, { p: cart }); [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]].forEach(([x, z]) => { Cy(.025, .025, .8, 0x8a8f99, x, .1, z, 5, { p: cart, cs: false }); Cy(.07, .07, .05, 0x3b3640, x, .05, z, 8, { p: cart, rx: Math.PI / 2, cs: false, noOL: true }) });
    [[0xe8736a, -.4], [0xf4b860, -.1], [0x7fae9a, .2], [0x6f9bd1, .45]].forEach(([c, x]) => B(.22, .26, .2, c, x, .83, -.1, { p: cart, cs: false })); [-.35, 0, .35].forEach(x => Cy(.06, .05, .16, 0xfffaf3, x, .28, .1, 8, { p: cart, cs: false })); Cy(.02, .02, .7, 0x8a8f99, .7, .8, 0, 4, { p: cart, rz: Math.PI / 2, rx: Math.PI / 2, cs: false });
    const ph0 = Math.random() * 6; anim.push(t => { cart.position.x = 3.4 + Math.sin(t * .4 + ph0) * .05 });
    plant(-3.2, 4.3, .75, 0xc9a46a); plant(.6, 4.4, .7, 0xc9a46a); Cy(.2, .18, .55, 0x6f9bd1, -6.4, 0, 3.8, 10); [[-.05, 0xe8736a], [.07, 0xf4b860]].forEach(([dx, c]) => Cy(.03, .03, 1, c, -6.4 + dx, .2, 3.8, 5, { rz: dx, cs: false }));
    // นอกหน้าต่าง: ภูเขาไกล เมฆ บ้านไร่ กังหันลม (ขยับช้ากว่าต้นไม้ใกล้ → ดูมีมิติ)
    [[-20, -30, 7], [-6, -32, 9], [9, -31, 7.5], [24, -32, 8.5]].forEach(([x, z, h]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.4, h, 6), mat(N ? 0x2a3a5a : 0xa8c4d8)); m.position.set(x, h / 2 - .5, z); m.userData.nb = 1; W.add(m); Co(h * .45, h * .32, N ? 0xc8d4e8 : 0xffffff, x, h * .68 - .5, z, 6, { cs: false, noOL: true }) });
    const far = []; const farItem = (x, z, kind) => { const g = new THREE.Group(); g.position.set(x, 1, z); W.add(g);
      if (kind === 'house') { B(1.4, .9, 1, 0xfff1c4, 0, 0, 0, { p: g, cs: false }); const r = new THREE.Mesh(new THREE.ConeGeometry(1.1, .7, 4), mat(0xe8736a)); r.rotation.y = Math.PI / 4; r.position.y = 1.25; g.add(r); B(.3, .4, .02, N ? 0xffd27a : 0x6f9bd1, .3, .3, .51, { p: g, cs: false, noOL: true, e: N ? 0xffb040 : 0 }) }
      else if (kind === 'mill') { Cy(.18, .3, 2.2, 0xfffaf3, 0, 0, 0, 6, { p: g, cs: false }); const h = new THREE.Group(); h.position.set(0, 2.1, .3); g.add(h); for (let i = 0; i < 4; i++) { const b = B(.12, .9, .03, 0xf3ede4, 0, 0, 0, { p: h, cs: false }); b.geometry.translate(0, .1, 0); b.rotation.z = i * Math.PI / 2 } anim.push(t => { h.rotation.z = t * 1.5 }) }
      else { [0, 1, 2].forEach(i => Ic(.7 - i * .1, 0xffffff, i * .8 - .8, 4.5 + i % 2 * .3, 0, { p: g, cs: false, noOL: true, det: 1 })) }
      g.traverse(o => { o.userData.nb = 1 }); far.push([g, kind === 'cloud' ? .5 : 2.2]) };
    farItem(-14, -13, 'house'); farItem(4, -14, 'mill'); farItem(16, -13.5, 'house'); farItem(-4, -15, 'cloud'); farItem(14, -16, 'cloud');
    anim.push((t, dt) => { for (const [g, s] of far) { g.position.x -= s * (dt || .016); if (g.position.x < -26) g.position.x += 52 } });
    // ทุ่งดอกไม้ข้างทาง (วิ่งเร็ว)
    const fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.12, 0), new THREE.MeshToonMaterial({ gradientMap: grad() }), 120), dd = new THREE.Object3D(), fx = []; const fc = [0xf6a9c4, 0xffd65a, 0xffffff, 0xf58b7a];
    for (let i = 0; i < 120; i++) { fx.push([-24 + Math.random() * 48, -5.2 - Math.random() * 3.5]); fl.setColorAt(i, lin(fc[i % 4])) } fl.userData.nb = 1; W.add(fl);
    anim.push((t, dt) => { for (let i = 0; i < 120; i++) { const f = fx[i]; f[0] -= 9 * (dt || .016); if (f[0] < -24) f[0] += 48; dd.position.set(f[0], 1.02, f[1]); dd.updateMatrix(); fl.setMatrixAt(i, dd.matrix) } fl.instanceMatrix.needsUpdate = true });
  },
};

/* ---------- ห้องสมุด: ชั้นหนังสือแบบละเอียด ---------- */
function libShelf(x, z, w, h, wood, label, dk) {
  const N = isNight(dk), light = 0xb07a50, brass = 0xc9a24a;
  B(w, h, .1, wood, x, 0, z - .27); B(w - .2, h - .3, .03, 0x5a3a28, x, .15, z - .2, { m: mat(0x5a3a28), cs: false, noOL: true });
  B(w + .24, .16, .76, light, x, h, z + .02); B(w + .12, .08, .7, wood, x, h - .07, z + .02, { cs: false }); B(w + .14, .18, .7, light, x, 0, z + .03);
  [-1, 1].forEach(a => { B(.12, h - .1, .68, light, x + a * (w / 2 - .02), .05, z + .02, { cs: false }); for (let k = 0; k < 3; k++) B(.13, .03, .69, wood, x + a * (w / 2 - .02), .6 + k * 1.1, z + .02, { cs: false, noOL: true }) });
  // ป้ายหมวดหมู่บนหัวชั้น
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .4), new THREE.MeshBasicMaterial({ map: textTex(label, '', '#3a2418', '#f3d58a') })); pl.position.set(x, h + .08, z + .405); W.add(pl); B(1.42, .48, .03, brass, x, h - .16, z + .39, { cs: false, noOL: true });
  const lv = 4, gap = (h - .35) / lv, inner = w - .3, orn = ['globe', 'plant', 'hourglass', 'frame', 'candle', 'cat'];
  for (let i = 0; i < lv; i++) {
    const y = .18 + i * gap; B(w - .14, .08, .56, light, x, y, z + .04, { cs: false }); B(w - .14, .03, .02, brass, x, y + .02, z + .33, { cs: false, noOL: true });
    // ไฟใต้ชั้นแต่ละชั้น
    if (i < lv - 1 || true) { const ly = y + gap - .03; B(inner, .02, .02, 0xffe2b0, x, ly, z + .22, { e: N ? 0xffc070 : 0x6a4a20, cs: false, noOL: true }); if (N) glowPatch(x, y + gap * .55, z - .22, inner * 1.05, gap * 1.1, 0xffb060, .28, { vert: true }) }
    let bx = x - inner / 2; const end = x + inner / 2; let seg = 0;
    while (bx < end - .12) {
      const r = Math.random(), room = end - bx;
      if (r < .1 && room > .45 && seg > 2) { // ของประดับ
        const o = orn[Math.random() * orn.length | 0], cx = bx + .2, cy = y + .05;
        if (o === 'globe') { Cy(.08, .1, .04, brass, cx, cy, z + .05, 8, { cs: false, noOL: true }); Cy(.015, .015, .12, brass, cx, cy + .04, z + .05, 4, { cs: false, noOL: true }); Ic(.13, 0x6f9bd1, cx, cy + .28, z + .05, { cs: false }); Ic(.05, 0x7fae9a, cx + .06, cy + .32, z + .15, { cs: false, noOL: true }) }
        else if (o === 'plant') { Cy(.1, .08, .14, 0xd9825b, cx, cy, z + .05, 8, { cs: false }); Ic(.13, 0x6f9a5e, cx, cy + .24, z + .05, { cs: false }); Ic(.08, 0x7fae6a, cx + .1, cy + .3, z + .1, { cs: false, noOL: true }) }
        else if (o === 'hourglass') { Co(.08, .14, 0xf3ede4, cx, cy + .02, z + .05, 6, { cs: false, rx: Math.PI }); Co(.08, .14, 0xf3ede4, cx, cy + .16, z + .05, 6, { cs: false }); B(.2, .02, .2, brass, cx, cy, z + .05, { cs: false, noOL: true }); B(.2, .02, .2, brass, cx, cy + .3, z + .05, { cs: false, noOL: true }) }
        else if (o === 'frame') { B(.26, .32, .03, brass, cx, cy, z - .05, { cs: false, rx: -.12 }); B(.2, .24, .01, [0x9ad4f0, 0xf7c6d6, 0xfff1c4][i % 3], cx, cy + .04, z - .03, { cs: false, noOL: true, rx: -.12 }) }
        else if (o === 'candle') { Cy(.05, .05, .16, 0xfffaf3, cx, cy, z + .1, 8, { cs: false }); const f = Ic(.03, 0xffd27a, cx, cy + .2, z + .1, { e: 0xffb040, cs: false, noOL: true }); anim.push(t => { f.scale.y = 1 + Math.sin(t * 14 + cx) * .25 }) }
        else { Ic(.12, 0xf3a65a, cx, cy + .1, z + .05, { cs: false }); Ic(.09, 0xf3a65a, cx + .1, cy + .22, z + .1, { cs: false }); [-1, 1].forEach(a => Co(.035, .07, 0xf3a65a, cx + .1 + a * .05, cy + .32, z + .1, 3, { cs: false, noOL: true })) }
        bx += .42; seg = 0; continue;
      }
      if (r < .2 && room > .4) { // กองหนังสือวางนอน
        const n = 2 + (Math.random() * 3 | 0); let sy = y + .05; for (let k = 0; k < n; k++) { const bw = .28 + Math.random() * .1, th = .06 + Math.random() * .03; B(bw, th, .32, BOOKC[Math.random() * BOOKC.length | 0], bx + .18, sy, z + .05, { cs: false, ry: (Math.random() - .5) * .3 }); sy += th } bx += .4; seg = 0; continue;
      }
      if (r < .26 && seg > 3) { B(.03, .26, .26, brass, bx + .02, y + .05, z + .05, { cs: false, noOL: true }); B(.14, .02, .26, brass, bx + .07, y + .05, z + .05, { cs: false, noOL: true }); bx += .08; seg = 0; continue } // ที่กั้นหนังสือ
      const bw = .08 + Math.random() * .1, bh = gap * (.55 + Math.random() * .35), c = BOOKC[Math.random() * BOOKC.length | 0], lean = Math.random() < .05 && room > .3;
      B(bw, bh, .34, c, bx + bw / 2 + (lean ? .05 : 0), y + .05, z + .05, { cs: false, rz: lean ? -.22 : 0 });
      if (bw > .12 && Math.random() < .55) { [.18, .8].forEach(f => B(bw + .004, .02, .345, brass, bx + bw / 2, y + .05 + bh * f, z + .05, { cs: false, noOL: true })); }
      else if (Math.random() < .3) B(bw * .7, bh * .18, .345, 0xfff6e4, bx + bw / 2, y + .05 + bh * .55, z + .05, { cs: false, noOL: true });
      bx += bw + (lean ? .12 : .008); seg++;
    }
  }
  if (N) lampLight(x, h * .55, z + .8, 0xffc080, dk, .7, 4);
}
function libraryExtras(dk) {
  const brass = 0xc9a24a;
  // ราวทองเหลืองยาวตลอดแนวชั้น + บันไดเลื่อนพิงชั้นกลาง
  Cy(.035, .035, 14, brass, .1, 3.62, -3.7, 8, { rz: Math.PI / 2, cs: false });
  [-5.7].forEach((px, k) => { const g = new THREE.Group(); g.position.set(px, 0, -3.05); g.rotation.x = -.2; W.add(g);
    [-.3, .3].forEach(a => Cy(.035, .035, 3.8, 0x8a5a3c, a, 0, 0, 6, { p: g }));
    for (let i = 0; i < 8; i++) Cy(.025, .025, .6, 0xa86e45, 0, .35 + i * .42, 0, 5, { p: g, rz: Math.PI / 2, cs: false });
    Cy(.06, .06, .05, 0x3b2a20, -.3, .02, .05, 8, { p: g, rx: Math.PI / 2, cs: false, noOL: true }); Cy(.06, .06, .05, 0x3b2a20, .3, .02, .05, 8, { p: g, rx: Math.PI / 2, cs: false, noOL: true });
    if (k) g.visible = false });
  // รถเข็นหนังสือคืน + กองหนังสือบนพื้น
  const cart = new THREE.Group(); cart.position.set(6.2, 0, 1.2); cart.rotation.y = -.5; W.add(cart);
  B(1.1, .06, .5, 0x8a5a3c, 0, .25, 0, { p: cart }); B(1.1, .06, .5, 0x8a5a3c, 0, .8, 0, { p: cart, rx: -.15 }); [[-.5, -.2], [.5, -.2], [-.5, .2], [.5, .2]].forEach(([dx, dz]) => { Cy(.025, .025, .85, 0x5a3a28, dx, .05, dz, 5, { p: cart, cs: false }); Cy(.06, .06, .04, 0x3b2a20, dx, .05, dz, 8, { p: cart, rx: Math.PI / 2, cs: false, noOL: true }) });
  for (let i = 0; i < 9; i++) { const bw = .08 + Math.random() * .06; B(bw, .3 + Math.random() * .1, .3, BOOKC[i % BOOKC.length], -.45 + i * .11, .31, 0, { p: cart, cs: false, rz: i === 8 ? -.3 : 0 }) }
  B(.7, .06, .5, 0xfff6e4, 0, .86, 0, { p: cart, cs: false, rx: -.15 }); 
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(.7, .28), new THREE.MeshBasicMaterial({ map: textTex('คืนหนังสือ', '', '#fff6e4', '#7e5236') })); tag.position.set(0, .55, .27); cart.add(tag);
  [[-6.6, -3.4], [-6.3, -2.9]].forEach(([sx, sz], j) => { let sy = 0; for (let k = 0; k < 4 - j; k++) { const th = .1 + Math.random() * .05; B(.5 - k * .03, th, .38, BOOKC[(k * 3 + j) % BOOKC.length], sx, sy, sz, { ry: Math.random() * .6 - .3 }); sy += th } });
  // ป้าย "เงียบหน่อยนะ" บนผนัง
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .5), new THREE.MeshBasicMaterial({ map: textTex('🤫 เงียบหน่อยนะ', 'Quiet please', '#2f5a4a', '#fff6e4') })); sign.position.set(-7.27, 3.05, 2.6); sign.rotation.y = Math.PI / 2; W.add(sign);
}

/* ---------- ใต้ทะเล: สาหร่ายเคลป์ใบยาวพลิ้ว หญ้าทะเล ดอกไม้ทะเล ปะการังพัด ---------- */
function oceanPlants(dk) {
  const mix = (a, b, t) => { const A = new THREE.Color(a), Bc = new THREE.Color(b); return A.lerp(Bc, t).getHex() };
  const kelp = (x, z, h, base, tip, ph0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.random() * Math.PI; W.add(g);
    const n = 8, sh = h / n; let p = g;
    for (let i = 0; i < n; i++) {
      const s = new THREE.Group(); s.position.y = i ? sh : 0; p.add(s); const t = i / (n - 1), c = mix(base, tip, t), w = .2 - t * .1;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(w, sh * 1.04, .025), mat(c)); blade.position.y = sh / 2; s.add(blade); outline(blade); blade.castShadow = true;
      if (i > 0) { const side = i % 2 ? 1 : -1, lf = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 5), mat(mix(c, tip, .4))); lf.scale.set(1.5, .32, .08); lf.position.set(side * (w / 2 + .2), sh * .55, 0); lf.rotation.z = side * .55; s.add(lf); outline(lf); lf.castShadow = true;
        if (i % 3 === 1) { const bb = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), mat(0xd8c060)); bb.position.set(side * (w / 2 + .03), sh * .3, 0); s.add(bb) } }
      p = s; const ph = ph0 + i * .45; anim.push(tt => { s.rotation.z = Math.sin(tt * 1.1 + ph) * (.06 + t * .09); s.rotation.x = Math.cos(tt * .8 + ph) * (.04 + t * .05) });
    }
    Ic(.16, 0x6b5a48, x, .05, z, { sy: .5 }); // หินยึดราก
  };
  // กอสาหร่ายเคลป์ตามขอบเกาะ (หลายต้นต่อกอ สูงต่ำไม่เท่ากัน)
  const clumps = [[-6.2, -2], [-5.4, -3], [-6.7, 1], [6, -2.6], [6.6, -1.4], [5.6, 4], [.8, -3.9], [-1.5, -3.7], [3.6, -3.6]];
  const pal = [[0x2f6f4a, 0x9ccf6a], [0x3a7a3e, 0xc6d86a], [0x2d6a5a, 0x8ad0a0]];
  clumps.forEach(([x, z], k) => { const [a, b] = pal[k % 3], m = 2 + (k % 2); for (let i = 0; i < m; i++) kelp(x + (Math.random() - .5) * .7, z + (Math.random() - .5) * .5, 2.6 + Math.random() * 2, a, b, Math.random() * 6) });
  // หญ้าทะเลเป็นกอเล็กๆ บนพื้นทราย (ทั้งกอโยกตามน้ำ)
  const grass = (x, z, n, c) => { const g = new THREE.Group(); g.position.set(x, .1, z); W.add(g); g.userData.nb = 1;
    for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(.035, .45 + Math.random() * .35, 3), mat(c)); const a = Math.random() * Math.PI * 2, r = Math.random() * .3; b.position.set(Math.cos(a) * r, .2, Math.sin(a) * r); b.rotation.set((Math.random() - .5) * .5, 0, (Math.random() - .5) * .5); g.add(b) }
    const ph = Math.random() * 6; anim.push(t => { g.rotation.z = Math.sin(t * 1.4 + ph) * .1; g.rotation.x = Math.cos(t * 1.1 + ph) * .06 }) };
  [[-5, 2.4], [-3.3, -3.3], [4.3, -2.6], [6.2, 1.2], [-6.3, -.4], [3.1, .6], [-1.4, 4.4], [5, 3.2], [-3.4, .8], [1.6, -1.6]].forEach(([x, z], i) => grass(x, z, 7 + (i % 3) * 2, i % 2 ? 0x5fa86a : 0x7cbf6a));
  // ดอกไม้ทะเล: หนวดเล็กๆ ไหวไปมา
  const anem = (x, z, c) => { Cy(.18, .22, .22, mix(c, 0x000000, .25), x, 0, z, 10); const g = new THREE.Group(); g.position.set(x, .22, z); W.add(g);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, tn = new THREE.Mesh(new THREE.CylinderGeometry(.018, .03, .32, 4), mat(c)); tn.position.set(Math.cos(a) * .12, .15, Math.sin(a) * .12); tn.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); g.add(tn); const tip = new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), mat(0xfff6e4)); tip.position.set(Math.cos(a) * .2, .3, Math.sin(a) * .2); g.add(tip) }
    const ph = Math.random() * 6; anim.push(t => { g.rotation.y = Math.sin(t * .7 + ph) * .3; g.scale.y = 1 + Math.sin(t * 1.8 + ph) * .08 }) };
  anem(-2.9, 3.6, 0xf58bb0); anem(4.9, -.9, 0xffb05c); anem(-4.6, -1.9, 0xb58bd1); anem(2.8, 3.4, 0x7fd0c8);
  // ปะการังพัดและปะการังสมอง
  const fan = (x, z, c, ry) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.65, 14, 0, Math.PI), new THREE.MeshToonMaterial({ color: lin(c), gradientMap: grad(), side: THREE.DoubleSide })); m.position.set(x, .08, z); m.rotation.y = ry; m.castShadow = true; W.add(m); outline(m); Cy(.04, .05, .2, mix(c, 0x000000, .3), x, 0, z, 5) };
  fan(-6, 3, 0xb58bd1, .4); fan(6.3, 2.6, 0xf58b7a, -.6); fan(-.4, -4.2, 0xe57aa8, .1);
  [[-4.1, 4.3, 0xf2c48a], [4.2, 4.3, 0xe8a0b8]].forEach(([x, z, c]) => { const m = Ic(.34, c, x, .05, z, { sy: .6, det: 1 }); for (let i = 0; i < 4; i++) B(.6, .02, .02, mix(c, 0x000000, .25), x, .22, z - .18 + i * .12, { cs: false, noOL: true, ry: .3 }) });
}

/* ---------- ห้องเรียนฤดูหนาว: เตาผิงก่ออิฐ ไฟอุ่นๆ ---------- */
let brickT = null;
function brickTex() { if (brickT) return brickT; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#d9c2a8'; g.fillRect(0, 0, 256, 256); const rows = 8, bh = 256 / rows, bw = 64, cols = ['#b5583e', '#a84e36', '#c2654a', '#9c4a34', '#b8604a', '#a85a40'];
  for (let r = 0; r < rows; r++) { const off = r % 2 ? bw / 2 : 0; for (let x = -bw; x < 256 + bw; x += bw) { g.fillStyle = cols[(r * 7 + ((x / bw) | 0) * 3 + 99) % cols.length]; g.fillRect(x + off + 3, r * bh + 3, bw - 6, bh - 6); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + off + 3, r * bh + 3, bw - 6, 4); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + off + 3, r * bh + bh - 7, bw - 6, 4) } }
  brickT = new THREE.CanvasTexture(c); brickT.wrapS = brickT.wrapT = THREE.RepeatWrapping; return brickT }
function brickBox(w, h, d, x, y, z, o = {}) { const t = brickTex().clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, w / 1.1), Math.max(1, h / 1.1));
  return B(w, h, d, 0, x, y, z, { ...o, m: new THREE.MeshToonMaterial({ map: t, gradientMap: grad() }) }) }
function winterHearth(dk) {
  const N = dk || curTod() === 'night' || curTod() === 'evening', X = 4.6, Z = -4.2;
  // ตัวเตาและปล่องไฟก่ออิฐขึ้นไปถึงเพดาน
  brickBox(2.9, 2.3, .3, X, 0, Z - .21); [-1, 1].forEach(a => brickBox(.7, 2.3, .44, X + a * 1.1, 0, Z + .15)); brickBox(1.5, 1.2, .44, X, 1.1, Z + .15); brickBox(1.9, 2.7, .56, X, 2.4, Z - .08);
  brickBox(2.0, .14, .62, X, 2.4, Z - .06, { cs: false });
  // ช่องเตาโค้ง ด้านในเรืองแสงส้ม
  B(1.5, 1.0, .04, 0x2a1a14, X, .14, Z - .04, { cs: false, noOL: true }); B(.04, 1.0, .4, 0x3a2418, X - .73, .14, Z + .15, { cs: false, noOL: true }); B(.04, 1.0, .4, 0x3a2418, X + .73, .14, Z + .15, { cs: false, noOL: true }); const arch = new THREE.Mesh(new THREE.CircleGeometry(.75, 18, 0, Math.PI), new THREE.MeshBasicMaterial({ color: lin(0x2a1a14) })); arch.position.set(X, 1.1, Z + .375); W.add(arch);
  for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; B(.26, .14, .08, 0x9c4a34, X + Math.cos(a) * .82, 1.06 + Math.sin(a) * .82, Z + .39, { cs: false, noOL: true, rz: a - Math.PI / 2 }) }
  const inner = glowPatch(X, .7, Z - .01, 1.6, 1.5, 0xff7a2a, N ? .55 : .35, { vert: true });
  // ฐานหินหน้าเตา + ท่อนฟืน
  B(3.4, .12, 1.25, 0xc9bca8, X, 0, Z + .55); B(3.4, .03, 1.25, 0xb0a490, X, .12, Z + .55, { cs: false, noOL: true });
  [[-.2, .5], [.2, -.5]].forEach(([dx, r]) => Cy(.09, .09, .9, 0x6e4630, X + dx, .23, Z + .14, 7, { rz: Math.PI / 2, ry: r, cs: false }));
  fire(X, .24, Z + .14, dk, .95);
  // หิ้งไม้เหนือเตา + ของบนหิ้ง
  B(3.3, .16, .6, 0x8a5a3c, X, 2.3, Z + .08); [-1, 1].forEach(a => B(.18, .3, .3, 0x6e4630, X + a * 1.3, 2.0, Z + .25, { cs: false }));
  mantelDecor(X, Z, typeof curFest === 'function' ? curFest() : null, N);
  [[-1.1, .28], [1.15, .22]].forEach(([dx, h]) => { Cy(.06, .06, h, 0xfffaf3, X + dx, 2.46, Z + .29, 8, { cs: false }); const f = Ic(.035, 0xffd27a, X + dx, 2.5 + h, Z + .29, { e: 0xffb040, cs: false, noOL: true }); anim.push(t => { f.scale.y = 1 + Math.sin(t * 14 + dx) * .25 }); if (N) glowPatch(X + dx, 2.55 + h, Z + .33, .7, .7, 0xffb060, .4, { vert: true }) });
  B(.42, .5, .06, 0xc9a24a, X - .35, 2.46, Z + .24, { cs: false, rx: -.1 }); B(.32, .38, .02, 0x9ad4f0, X - .35, 2.52, Z + .28, { cs: false, noOL: true, rx: -.1 });

  // ไฟเตาผิงส่องห้อง: แสงวูบวาบบนพื้นและผนัง
  const fl = glowPatch(X, .05, Z + 2.2, 6, 4.4, 0xff9040, N ? .5 : .28), fw = glowPatch(X, .9, Z + .45, 4.4, 2, 0xffa050, N ? .16 : .06, { vert: true });
  const warm = lampLight(X, 1.2, Z + 1.6, 0xffa060, dk, 2.2, 10);
  anim.push(t => { const k = .82 + .1 * Math.sin(t * 11) + .08 * Math.sin(t * 6.3); fl.material.opacity = (N ? .5 : .28) * k; fw.material.opacity = (N ? .16 : .06) * k; inner.material.opacity = (N ? .55 : .35) * k; warm.intensity = (dk ? 2.2 : .66) * k });
  particles(16, new THREE.IcosahedronGeometry(.025, 0), 0xffa040, (p, i) => { p.x = X + (Math.random() - .5) * .6; p.z = Z + .14; p.y = i ? .4 + Math.random() * .7 : .4; p.v = .4 + Math.random() * .5; p.ph = Math.random() * 6; return p }, (p, dt, t) => { p.y += p.v * dt; p.x += Math.sin(t * 4 + p.ph) * .004; p.s = Math.max(.1, 1.2 - (p.y - .4) * 1.1); return p.y > 1.3 });
  // กองฟืน ผ้าห่มลายสก๊อตบนเก้าอี้นวม ตะกร้าไหมพรม แก้วโกโก้
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) Cy(.13, .13, .75, 0x8a5a3c, 6.55, .13 + r * .24, Z + .2 + (i - (3 - r) / 2) * .27 + .1, 8, { rx: Math.PI / 2, cs: r === 0 });
  B(.9, .04, 1.1, 0xc8503f, 2.6, .99, -2.15, { cs: false, rx: -.12 }); for (let i = 0; i < 4; i++) { B(.9, .045, .05, 0xf3d58a, 2.6, .99, -2.55 + i * .26, { cs: false, noOL: true, rx: -.12 }); B(.05, .045, 1.1, 0x2f6a4a, 2.25 + i * .24, 1.0, -2.15, { cs: false, noOL: true, rx: -.12 }) }
  Cy(.28, .22, .3, 0xc9a46a, 1.6, 0, -2.6, 10); [[0xe8736a, -.08], [0x6f9bd1, .1], [0xf4d58a, 0]].forEach(([c, dx], i) => Ic(.12, c, 1.6 + dx, .34, -2.6 + (i - 1) * .08, { cs: false }));
  Cy(.07, .06, .14, 0xe8505a, 5.2, .18, -.7, 10, { cs: false }); Ic(.07, 0xfffaf3, 5.2, .34, -.7, { cs: false, noOL: true, sy: .6 });
}

/* ของตกแต่งบนหิ้งเตาผิง เปลี่ยนตามเทศกาล */
function heartGeo(r) { const sh = new THREE.Shape(); sh.moveTo(0, -r); sh.bezierCurveTo(r * 1.2, -r * .1, r * .9, r * .9, 0, r * .45); sh.bezierCurveTo(-r * .9, r * .9, -r * 1.2, -r * .1, 0, -r); return new THREE.ExtrudeGeometry(sh, { depth: r * .4, bevelEnabled: false }) }
function mantelDecor(X, Z, f, N) {
  const before = W.children.length; mantelItems(X, Z, f, N);
  // ขยายของบนหิ้งให้ใหญ่และชัดขึ้น + เส้นขอบ: ของที่วางบนหิ้งโตขึ้นจากผิวหิ้ง ของที่ห้อยลงมาโตลงจากใต้หิ้ง
  const k = 1.45; for (const o of W.children.slice(before)) { if (o.isLight) continue; o.scale.multiplyScalar(k); const y = o.position.y; o.position.y = y >= 2.44 ? 2.46 + (y - 2.46) * k : 2.3 - (2.3 - y) * k; o.position.z = Math.max(o.position.z, Z + .3); if (o.isMesh && !o.children.length && !(o.material && o.material.isMeshBasicMaterial)) outline(o) }
}
function mantelItems(X, Z, f, N) {
  const y0 = 2.46, zf = Z + .4, L = X - 1.55, R = X + 1.55;
  const swag = (n, fn) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), x = L + t * 3.1, y = 2.3 - Math.sin(t * Math.PI) * .22; fn(x, y, i, t) } };
  const bunting = cols => swag(12, (x, y, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.1, .22, 3), mat(cols[i % cols.length])); m.rotation.x = Math.PI; m.position.set(x, y - .1, zf + .02); add(m, { cs: false, noOL: true }) });
  const stocking = (x, c) => { B(.32, .5, .1, c, x, 1.75, Z + .52); B(.42, .16, .1, 0xfffaf3, x, 2.1, Z + .52); B(.22, .16, .1, c, x + .12, 1.75, Z + .52) };
  const lantern = (x, c) => { Cy(.008, .008, .3, 0x2a1a14, x, 1.92, zf + .04, 3, { cs: false, noOL: true }); const m = Ic(.17, c, x, 1.72, zf + .04, { e: N ? c & 0x7f3f3f : 0, cs: false }); m.scale.set(1, .85, 1); Cy(.08, .08, .05, 0xd9a640, x, 1.84, zf + .04, 8, { cs: false, noOL: true }); Cy(.08, .08, .05, 0xd9a640, x, 1.55, zf + .04, 8, { cs: false, noOL: true }); Cy(.015, .015, .22, 0xe8505a, x, 1.32, zf + .04, 4, { cs: false, noOL: true }); const ph = x; anim.push(t => { m.rotation.z = Math.sin(t * 1.2 + ph) * .06 }) };
  const pumpkin = (x, z, s) => { const m = Ic(.16 * s, 0xf08a2a, x, y0, z, { e: N ? 0x6a2a00 : 0, det: 1 }); m.scale.y = .75; Cy(.02 * s, .025 * s, .08 * s, 0x5a7a3a, x, y0 + .2 * s, z, 5, { cs: false, noOL: true }); [-1, 1].forEach(a => Co(.03 * s, .05 * s, 0x2a1a14, x + a * .055 * s, y0 + .14 * s, z + .14 * s, 3, { rx: Math.PI / 2, cs: false, noOL: true })) };
  const vase = (x, cols) => { Cy(.08, .1, .26, 0xdfe6f2, x, y0, Z + .29, 10, { cs: false }); cols.forEach((c, i) => { const a = i * 2.1; Cy(.008, .008, .3, 0x4f8a5e, x + Math.cos(a) * .05, y0 + .26, Z + .29 + Math.sin(a) * .05, 3, { cs: false, noOL: true }); Ic(.06, c, x + Math.cos(a) * .07, y0 + .56, Z + .29 + Math.sin(a) * .07, { cs: false, noOL: true }) }) };
  const balloon = (x, c, h) => { Cy(.005, .005, h, 0xfffaf3, x, y0, Z + .3, 3, { cs: false, noOL: true }); const b = Ic(.14, c, x, y0 + h + .12, Z + .3, { det: 1, cs: false }); b.scale.y = 1.15; const ph = x * 3; anim.push(t => { if (b.userData.by == null) b.userData.by = b.position.y; b.position.y = b.userData.by + Math.sin(t * 1.3 + ph) * .03 }) };
  const jasmine = () => swag(16, (x, y, i) => { Ic(.05, i % 5 === 0 ? 0xe8505a : 0xfffaf3, x, y, zf, { cs: false, noOL: true }) });
  const lotus = (x) => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, m = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), mat(0xf6a9c4)); m.scale.set(.6, 1.3, .4); m.position.set(x + Math.cos(a) * .06, y0 + .08, Z + .29 + Math.sin(a) * .06); m.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); add(m, { cs: false, noOL: true }) } Ic(.05, 0xffd65a, x, y0 + .1, Z + .29, { cs: false, noOL: true }) };
  const books = () => [[0xe8736a, .09], [0x6f9bd1, .08], [0x7fae9a, .1]].forEach(([c, w], i) => B(w, .34 - i * .03, .26, c, X + .25 + i * .11, y0, Z + .27, { cs: false }));
  const lights = cols => swag(12, (x, y, i) => Ic(.04, cols[i % cols.length], x, y - .02, zf + .05, { e: cols[i % cols.length], cs: false, noOL: true }));
  const sign = (t1, t2, bg, fg) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ map: textTex(t1, t2 || '', bg, fg) })); m.position.set(X, 3.15, Z + .21); W.add(m) };
  switch (f) {
    case 'christmas': swag(14, (x, y, i) => { Ic(.11, 0x2f6a4a, x, y, zf, { cs: false, noOL: true }); if (i % 2) Ic(.045, [0xe8505a, 0xffd65a, 0xffffff][i % 3], x, y - .05, zf + .1, { e: [0xe8505a, 0xffd65a, 0xffffff][i % 3] & 0x7f7f7f, cs: false, noOL: true }) }); stocking(X - .7, 0xe8736a); stocking(X + .7, 0x7fae9a);
      Cy(.16, .16, .05, 0x6e4630, X + .4, y0, Z + .27, 10, { cs: false }); Ic(.16, 0xe8f6ff, X + .4, y0 + .2, Z + .27, { det: 1, cs: false }); Ic(.07, 0xfffaf3, X + .4, y0 + .12, Z + .27, { cs: false, noOL: true }); break;
    case 'newyear': { const yr = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0); bunting([0xffd65a, 0xe8736a, 0x6f9bd1, 0xb58bd1, 0x7fae9a]); sign('สวัสดีปีใหม่', String(yr), '#2b2440', '#ffd65a'); balloon(X + .35, 0xffd65a, .45); balloon(X + .55, 0xe8736a, .6); balloon(X + .8, 0x6f9bd1, .5); break }
    case 'cny': lantern(X - .9, 0xd8302a); lantern(X + .9, 0xd8302a); [-1, 1].forEach(a => { B(.32, 1.4, .02, 0xc8282a, X + a * 1.7, .5, Z + .38, { cs: false, noOL: true }); for (let k = 0; k < 4; k++) B(.14, .14, .01, 0xffd65a, X + a * 1.7, .72 + k * .3, Z + .395, { cs: false, noOL: true, rz: Math.PI / 4 }) });
      Cy(.22, .14, .1, 0xc8282a, X + .35, y0, Z + .29, 12, { cs: false }); for (let i = 0; i < 5; i++) Ic(.075, 0xf08a2a, X + .35 + Math.cos(i * 1.3) * .1, y0 + .14 + (i > 3 ? .08 : 0), Z + .29 + Math.sin(i * 1.3) * .08, { cs: false }); break;
    case 'valentine': swag(10, (x, y, i) => { const m = new THREE.Mesh(heartGeo(.08), mat(i % 2 ? 0xe8505a : 0xf6a9c4)); m.position.set(x, y - .06, zf); add(m, { cs: false, noOL: true }) }); vase(X + .4, [0xe8505a, 0xe8505a, 0xf6a9c4]); balloon(X + .8, 0xe8505a, .5); break;
    case 'songkran': case 'mother': jasmine(); Cy(.2, .13, .1, 0xd8dde6, X + .4, y0, Z + .29, 14, { cs: false }); Cy(.17, .17, .02, f === 'mother' ? 0x6f9bd1 : 0x9ad4f0, X + .4, y0 + .09, Z + .29, 14, { cs: false, noOL: true }); for (let i = 0; i < 4; i++) Ic(.04, i % 2 ? 0xf6a9c4 : 0xfffaf3, X + .4 + Math.cos(i * 1.6) * .08, y0 + .11, Z + .29 + Math.sin(i * 1.6) * .06, { cs: false, noOL: true }); break;
    case 'loykrathong': for (const dx of [.35, .85]) { Cy(.17, .12, .08, 0x5f9a4e, X + dx, y0, Z + .29, 10, { cs: false }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; Co(.04, .1, 0x7fbf6a, X + dx + Math.cos(a) * .12, y0 + .1, Z + .29 + Math.sin(a) * .12, 3, { cs: false, noOL: true }) } Ic(.06, 0xffd65a, X + dx, y0 + .12, Z + .29, { cs: false, noOL: true }); Cy(.015, .015, .16, 0xfffaf3, X + dx, y0 + .12, Z + .32, 4, { cs: false, noOL: true }); const fl = Ic(.025, 0xffd27a, X + dx, y0 + .3, Z + .32, { e: 0xffb040, cs: false, noOL: true }); anim.push(t => { fl.scale.y = 1 + Math.sin(t * 13 + dx * 9) * .3 }) } lights([0xffd27a, 0xfff1c4]); break;
    case 'halloween': bunting([0xf08a2a, 0x2a1c2e, 0x8a5ab0]); pumpkin(X + .4, Z + .29, 1); pumpkin(X + .78, Z + .3, .7); pumpkin(X - 1.3, Z + .5, .9); break;
    case 'father': swag(12, (x, y, i) => Ic(.06, i % 2 ? 0xffd65a : 0xf4c430, x, y, zf, { cs: false, noOL: true })); vase(X + .4, [0xffd65a, 0xf4c430, 0xffd65a]); break;
    case 'children': bunting([0xe8736a, 0xffd65a, 0x6f9bd1, 0x7fae9a]); balloon(X + .4, 0x6f9bd1, .45); balloon(X + .6, 0xffd65a, .6); balloon(X + .85, 0xe8736a, .5); break;
    case 'teacher': books(); vase(X + .8, [0xb58bd1, 0xffd65a, 0xfffaf3]); swag(12, (x, y, i) => Ic(.05, i % 2 ? 0xb58bd1 : 0xfffaf3, x, y, zf, { cs: false, noOL: true })); break;
    case 'makha': case 'visakha': case 'asalha': case 'okphansa': jasmine(); lotus(X + .4); lotus(X + .8); break;
    case 'moon': lantern(X - .9, 0xf08a2a); lantern(X + .9, 0xffd65a); for (let i = 0; i < 3; i++) { Cy(.1, .1, .06, 0xd9a050, X + .3 + i * .22, y0, Z + .29, 12, { cs: false }); Cy(.07, .07, .01, 0xe8b868, X + .3 + i * .22, y0 + .06, Z + .29, 12, { cs: false, noOL: true }) } break;
    default: books(); vase(X + .85, [0xf6a9c4, 0xffd65a, 0xfffaf3]); lights([0xffe2b0]);
  }
}

/* ---------- สวนซากุระ: ผีเสื้อบินเล่น กระพือปีก แวะเกาะดอกไม้ ---------- */
const wingTexC = {};
function wingTex(c1, c2) { const k = c1 + '|' + c2; if (wingTexC[k]) return wingTexC[k]; const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const shape = () => { g.beginPath(); g.moveTo(4, 64); g.bezierCurveTo(20, 4, 120, -6, 118, 40); g.bezierCurveTo(116, 62, 70, 64, 62, 66); g.bezierCurveTo(100, 76, 110, 118, 72, 124); g.bezierCurveTo(40, 128, 14, 96, 4, 64); g.closePath() };
  shape(); const gr = g.createRadialGradient(10, 64, 6, 10, 64, 120); gr.addColorStop(0, c2); gr.addColorStop(.55, c1); gr.addColorStop(1, c1); g.fillStyle = gr; g.fill();
  g.save(); shape(); g.clip(); g.fillStyle = 'rgba(255,255,255,.85)'; [[92, 30, 9], [104, 46, 5], [80, 104, 7]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }); g.strokeStyle = 'rgba(74,51,40,.35)'; g.lineWidth = 2; [[8, 64, 110, 30], [8, 64, 96, 62], [8, 64, 80, 112]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke() }); g.restore();
  shape(); g.lineWidth = 5; g.strokeStyle = '#4a3328'; g.stroke();
  const t = new THREE.CanvasTexture(cv); wingTexC[k] = t; return t }
function butterflies(dk, n) {
  const N = isNight(dk), isl = W.userData.isl || [8, 5, .4], P = N ? [['#7fd8ff', '#e8fbff']] : [['#ee6fa0', '#ffd6e6'], ['#ffbf2e', '#fff1b8'], ['#4f9fe6', '#d8ecff'], ['#ffffff', '#ffe8c8'], ['#f5822e', '#ffd8b0'], ['#9466d1', '#e6d8ff']];
  const perches = []; W.traverse(o => { if (o.isMesh && o.material && o.material.color && o.position.y > .1 && o.position.y < 2.2 && o.geometry && o.geometry.type === 'IcosahedronGeometry' && !o.userData.nb) perches.push(o) });
  const rnd = () => { for (let i = 0; i < 20; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * .85, x = Math.cos(a) * r * isl[0], z = Math.sin(a) * r * isl[1]; return new THREE.Vector3(x, .6 + Math.random() * 1.9, z) } };
  const list = [];
  for (let i = 0; i < (n || (N ? 4 : 9)); i++) {
    const [c1, c2] = P[i % P.length], s = .36 + Math.random() * .12, g = new THREE.Group(); g.userData.nb = 1; W.add(g);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.028, .02, .2, 6), new THREE.MeshBasicMaterial({ color: lin(0x4a3328) })); body.rotation.x = Math.PI / 2; g.add(body);
    const wm = new THREE.MeshBasicMaterial({ map: wingTex(c1, c2), transparent: true, alphaTest: .4, side: THREE.DoubleSide, depthWrite: true });
    const wings = [-1, 1].map(side => { const h = new THREE.Group(); g.add(h); const w = new THREE.Mesh(new THREE.PlaneGeometry(s, s), wm); w.rotation.x = -Math.PI / 2; w.position.x = side * s / 2; if (side < 0) w.scale.x = -1; h.add(w); h.userData.side = side; return h });
    [-1, 1].forEach(a => { const an = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .12, 3), body.material); an.position.set(a * .025, .03, .1); an.rotation.set(.9, 0, -a * .4); g.add(an) });
    if (N) { const gl = glowPatch(0, 0, 0, .9, .9, 0x7fd8ff, .45, { vert: true, p: g }); gl.userData.billboard = 1 }
    const pos = rnd(); g.position.copy(pos); list.push({ g, wings, pos, tgt: rnd(), v: new THREE.Vector3(), rest: 0, ph: Math.random() * 6, sp: .7 + Math.random() * .5, perch: null });
  }
  const tmp = new THREE.Vector3();
  anim.push((t, dt) => {
    dt = Math.min(dt || .016, .05);
    for (const b of list) {
      let flap;
      if (b.rest > 0) { b.rest -= dt; flap = Math.sin(t * 2.5 + b.ph) * .35 + .9; if (b.rest <= 0) b.tgt = rnd() }
      else {
        tmp.copy(b.tgt).sub(b.pos); const d = tmp.length();
        if (d < .25) { if (b.perch) { b.rest = 2 + Math.random() * 4; b.perch = null } else if (perches.length && Math.random() < .35) { b.perch = perches[Math.random() * perches.length | 0]; b.perch.getWorldPosition(b.tgt); b.tgt.y += .22 } else b.tgt = rnd() }
        tmp.normalize().multiplyScalar(b.sp); tmp.x += Math.sin(t * 2.1 + b.ph) * .5; tmp.y += Math.sin(t * 3.3 + b.ph) * .6; tmp.z += Math.cos(t * 1.7 + b.ph) * .5;
        b.v.lerp(tmp, Math.min(1, dt * 2.5)); b.pos.addScaledVector(b.v, dt);
        const rx = b.pos.x / isl[0], rz = b.pos.z / isl[1]; if (rx * rx + rz * rz > 1.05) b.tgt = rnd(); b.pos.y = Math.max(.25, Math.min(3, b.pos.y));
        b.g.rotation.y = Math.atan2(b.v.x, b.v.z); flap = Math.abs(Math.sin(t * 16 + b.ph)) * 1.25 + .1;
      }
      b.g.position.copy(b.pos); for (const w of b.wings) w.rotation.z = w.userData.side * flap;
    }
  });
}

/* ---------- ห้องนอน: วอลเปเปอร์ แผงผนัง เตียงฟูนุ่ม ม่านโปร่ง ชั้นลอย บอร์ดรูป ที่นั่งริมหน้าต่าง โต๊ะเตี้ยมีขนม ---------- */
function paperTex(bg, dot, heart) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  g.fillStyle = dot; [[16, 16], [80, 16], [48, 48], [112, 48], [16, 80], [80, 80], [48, 112], [112, 112]].forEach(([x, y], i) => { if (heart && i % 3 === 1) { g.beginPath(); g.moveTo(x, y + 5); g.bezierCurveTo(x - 9, y - 2, x - 4, y - 9, x, y - 3); g.bezierCurveTo(x + 4, y - 9, x + 9, y - 2, x, y + 5); g.fill() } else { g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill() } });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
function wallPlane(w, h, x, y, z, ry, mapT, rep) { const t = mapT.clone(); t.needsUpdate = true; t.repeat.set(w / rep, h / rep); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshToonMaterial({ map: t, gradientMap: grad() })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; m.receiveShadow = true; m.userData.nb = 1; m.raycast = () => { }; W.add(m); return m }
function bedroomCozy(dk) {
  const N = isNight(dk), pink = 0xf7c6d6, rose = 0xe8a0b8, cream = 0xfffaf3, wood = 0xc98a5e;
  // วอลเปเปอร์ลายจุด/หัวใจ ด้านบน + แผงไม้บัวด้านล่าง (ผนังหลังและผนังซ้าย)
  const wp = paperTex('#f6dfe6', '#fbeff3', true), lowT = paperTex('#e9c3cf', '#e9c3cf', false);
  wallPlane(14.6, 3.5, 0, 1.3, -4.448, 0, wp, .9); wallPlane(9.8, 3.5, -7.298, 1.3, .3, Math.PI / 2, wp, .9);
  B(14.6, 1.0, .03, 0xe9c3cf, 0, .3, -4.44, { cs: false, noOL: true }); B(.03, 1.0, 9.8, 0xe9c3cf, -7.285, .3, .3, { cs: false, noOL: true });
  B(14.6, .07, .07, cream, 0, 1.27, -4.42, { cs: false }); B(.07, .07, 9.8, cream, -7.26, 1.27, .3, { cs: false });
  for (let x = -6.6; x <= 6.6; x += 1.2) B(.9, .6, .02, 0xf0d0da, x, .5, -4.42, { cs: false, noOL: true });
  // เตียง: หัวเตียงบุนวมโค้ง ผ้านวมฟูมีลายควิลท์ ผ้าห่มลายทางปลายเตียง หมอนหัวใจ
  const hb = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, .25, 24, 1, false, -Math.PI / 2, Math.PI), mat(0xe8a0b8)); hb.rotation.x = Math.PI / 2; hb.scale.set(1, 1, 1); hb.position.set(3.6, 1.45, -4.28); add(hb, {});
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const a = Math.PI * (i + .5) / 6; Ic(.045, 0xd0849e, 3.6 + Math.cos(a) * (.7 + r * .55), 1.45 + Math.sin(a) * (.7 + r * .55) * .95, -4.14, { cs: false, noOL: true }) }
  const duv = B(3.16, .26, 1.6, 0xf4bcd0, 3.6, .7, -2.7); for (let i = 1; i < 5; i++) B(.03, .265, 1.61, 0xe39ab4, 3.6 - 1.58 + i * .63, .7, -2.7, { cs: false, noOL: true }); for (let i = 1; i < 3; i++) B(3.17, .265, .03, 0xe39ab4, 3.6, .7, -2.7 - .8 + i * .53, { cs: false, noOL: true });
  B(3.2, .1, .55, 0xb58bd1, 3.6, .9, -2.15, { cs: false }); for (let i = 0; i < 6; i++) B(3.21, .105, .04, cream, 3.6, .9, -2.38 + i * .09, { cs: false, noOL: true });
  const hp = new THREE.Mesh(heartGeo(.24), mat(0xe8505a)); hp.position.set(3.6, 1.12, -3.65); hp.rotation.x = -.25; add(hp, { cs: false });
  [[2.25, -3.6, 0xfff1c4], [4.95, -3.6, 0xc8e6f5]].forEach(([x, z, c]) => B(.5, .4, .14, c, x, .96, z, { cs: false, rx: -.35 }));
  // ม่านโปร่งจากมงกุฎเหนือเตียง + ไฟประดับบนม่าน
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.4, .5, .18, 16, 1, false, 0, Math.PI), mat(cream)); crown.position.set(3.6, 3.75, -4.38); crown.rotation.y = Math.PI; add(crown, {});
  const drapeM = new THREE.MeshToonMaterial({ color: lin(0xfff0f5), gradientMap: grad(), transparent: true, opacity: .72, side: THREE.DoubleSide });
  [-1, 1].forEach(a => { const g = new THREE.Mesh(new THREE.PlaneGeometry(1, 3.1, 1, 8), drapeM); const p = g.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = (1.55 - y) / 3.1; p.setX(i, p.getX(i) * (.25 + t * .9) + a * t * t * 1.2) } g.geometry.computeVertexNormals(); g.position.set(3.6 + a * .45, 2.2, -4.2); g.userData.nb = 1; g.raycast = () => { }; W.add(g);
    for (let i = 0; i < 7; i++) { const t = (i + .5) / 7, y = 3.75 - t * 3.1, x = 3.6 + a * (.45 + .25 * (.25 + t * .9) + t * t * 1.2 * .9); Ic(.035, 0xffe2a0, x, y, -4.1, { e: 0xffd27a, cs: false, noOL: true }); if (N) glowPatch(x, y, -4.05, .35, .35, 0xffd27a, .5, { vert: true }) } });
  // ชั้นลอยบนผนังเหนือตู้ลิ้นชัก: ตุ๊กตา ต้นไม้จิ๋ว หนังสือ
  [2.55, 3.25].forEach((y, k) => { B(2.1, .06, .32, wood, -1.2, y, -4.28); [-1, 1].forEach(a => B(.05, .18, .25, 0xa86e45, -1.2 + a * .9, y - .18, -4.3, { cs: false })) });
  [[0xe8736a, .09], [0x6f9bd1, .1], [0xffd65a, .08], [0x7fae9a, .09]].forEach(([c, w], i) => B(w, .34 - (i % 2) * .06, .24, c, -2.05 + i * .11, 2.61, -4.28, { cs: false }));
  Cy(.1, .08, .14, 0xfffaf3, -.75, 2.61, -4.28, 8, { cs: false }); Ic(.13, 0x7fae6a, -.75, 2.85, -4.28, { cs: false });
  const bun = (x, y, c) => { Ic(.13, c, x, y + .1, -4.26, { cs: false }); Ic(.11, c, x, y + .3, -4.24, {}); [-1, 1].forEach(a => Cy(.03, .035, .16, c, x + a * .05, y + .38, -4.24, 5, { cs: false })) };
  bun(-1.55, 3.31, cream); Ic(.15, 0xc48c62, -.95, 3.45, -4.26, {}); [-1, 1].forEach(a => Ic(.06, 0xc48c62, -.95 + a * .12, 3.58, -4.26, { cs: false, noOL: true })); Ic(.09, 0xffd65a, -.4, 3.4, -4.25, { cs: false });
  // บอร์ดไม้ก๊อกเหนือโต๊ะทำงาน: โน้ตกับรูป
  B(1.8, 1.1, .05, 0xc8935a, -4.4, 1.75, -4.42, { cs: false }); B(1.9, 1.2, .03, 0x8a5a3c, -4.4, 1.7, -4.44, { cs: false, noOL: true });
  [[0xfff1a8, -.55, .2], [0x9ad4f0, -.1, .5], [0xf7c6d6, .4, .25], [0xd8f0c8, .1, .05], [0xfffaf3, .6, .6]].forEach(([c, dx, dy], i) => { B(.34, .3, .01, c, -4.4 + dx, 1.85 + dy, -4.39, { cs: false, noOL: true, rz: (i % 2 - .5) * .15 }); Ic(.025, [0xe8505a, 0x6f9bd1][i % 2], -4.4 + dx, 2.12 + dy, -4.38, { cs: false, noOL: true }) });
  // โต๊ะทำงาน: แผ่นรองเมาส์ แก้ว ต้นไม้ ที่ใส่ปากกา
  B(1.1, .01, .55, 0xb58bd1, -4.3, .8, -2.85, { cs: false, noOL: true }); Cy(.07, .06, .14, 0xe8736a, -3.65, .8, -2.7, 8, { cs: false }); Cy(.07, .07, .16, 0x7fae9a, -5.0, .8, -3.15, 8, { cs: false }); [0xe8505a, 0x6f9bd1, 0xffd65a].forEach((c, i) => Cy(.012, .012, .22, c, -5.02 + i * .02, .9, -3.15, 4, { cs: false, noOL: true, rz: (i - 1) * .15 }));
  // ที่นั่งริมหน้าต่าง: เบาะ หมอน ผ้าห่ม
  B(.9, .5, 2.7, wood, -6.8, 0, 0); B(.86, .16, 2.66, 0xfbe4ec, -6.8, .5, 0, {}); [[-.9, 0xb58bd1], [.85, 0xfff1c4]].forEach(([z, c]) => B(.18, .5, .6, c, -7.08, .62, z, { rz: .15 }));
  B(.6, .06, .9, 0x9ad4f0, -6.7, .66, .2, { cs: false, rz: .05 }); for (let i = 0; i < 4; i++) B(.61, .065, .03, cream, -6.7, .66, -.2 + i * .25, { cs: false, noOL: true });
  // พรมกลมลายวงแหวน + ขอบพู่
  [[2.25, 0xf6d6e0], [1.75, 0xe8a8bf], [1.15, 0xf6d6e0], [.6, 0xd98aa8]].forEach(([r, c], i) => { const m = Cy(r, r, .012, c, .6, .032 + i * .002, 1.8, 28, { cs: false, noOL: true }); m.scale.z = .7 });
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; Cy(.025, .025, .015, cream, .6 + Math.cos(a) * 2.45, .03, 1.8 + Math.sin(a) * 2.45 * .7, 4, { cs: false, noOL: true }) }
  // ของบนโต๊ะเตี้ย: ชุดน้ำชา คุกกี้ เทียน
  Cy(.12, .1, .14, cream, 1.0, .44, 1.75, 10, { cs: false }); Cy(.03, .03, .08, cream, 1.13, .52, 1.75, 4, { cs: false, noOL: true, rz: -1.1 }); [[1.45, 1.6], [1.3, 2.2]].forEach(([x, z]) => Cy(.06, .05, .08, 0xf7c6d6, x, .44, z, 8, { cs: false }));
  Cy(.18, .18, .02, cream, .95, .44, 2.15, 14, { cs: false }); for (let i = 0; i < 5; i++) Cy(.05, .05, .02, 0xd9a050, .95 + Math.cos(i * 1.3) * .09, .46, 2.15 + Math.sin(i * 1.3) * .09, 8, { cs: false, noOL: true });
  Cy(.05, .05, .1, 0xfff1c4, 1.55, .44, 1.95, 8, { cs: false }); const cf = Ic(.022, 0xffd27a, 1.55, .58, 1.95, { e: 0xffb040, cs: false, noOL: true }); anim.push(t => { cf.scale.y = 1 + Math.sin(t * 13) * .25 }); if (N) glowPatch(1.2, .46, 1.9, 1.6, 1.2, 0xffb060, .35);
  // กระจกตั้งพื้น + ตะกร้าผ้า + กีตาร์ (มุมขวา)
  B(.75, 1.9, .08, 0xe8c9a8, 6.75, 0, 3.0, { ry: -1.2 }); B(.6, 1.7, .02, 0xdff0fa, 6.71, .1, 3.04, { ry: -1.2, cs: false, noOL: true, m: glass(0xdff0fa) });
  Cy(.3, .25, .5, 0xd9b98a, 6.4, 0, -.2, 10); B(.4, .12, .3, 0xb58bd1, 6.4, .48, -.2, { cs: false, rz: .2 });
  const gu = new THREE.Group(); gu.position.set(6.95, .05, 1.9); gu.rotation.set(0, -Math.PI / 2, .18); W.add(gu); Ic(.3, 0xd9a640, 0, .3, 0, { p: gu }).scale.z = .3; Ic(.23, 0xd9a640, 0, .66, 0, { p: gu }).scale.z = .3; B(.07, .85, .04, 0x7a4f3a, 0, .75, 0, { p: gu, cs: false }); Cy(.07, .07, .02, 0x3b2a20, 0, .36, .09, 10, { p: gu, rx: Math.PI / 2, cs: false, noOL: true });
  // เต็นท์กระโจมเล็กมุมหน้าขวา: ผ้าชมพู ธงราว ไฟข้างใน หมอนอิง
  const tp = new THREE.Group(); tp.position.set(4.9, 0, 3.2); tp.rotation.y = -.5; W.add(tp);
  [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([a, b]) => { const p = Cy(.025, .025, 2.4, 0xa86e45, a * .5, 0, b * .5, 5, { p: tp, cs: true }); p.rotation.set(-b * .22, 0, a * .22) });
  const cloth = new THREE.Mesh(new THREE.ConeGeometry(.95, 1.9, 4, 1, true, Math.PI / 4 + .5, Math.PI * 2 - 1), new THREE.MeshToonMaterial({ color: lin(0xf7c6d6), gradientMap: grad(), side: THREE.DoubleSide })); cloth.position.y = .95; tp.add(cloth); outline(cloth); cloth.castShadow = true;
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * .4, f = new THREE.Mesh(new THREE.ConeGeometry(.06, .14, 3), mat([0xffd65a, 0x9ad4f0, 0xe8736a, 0x7fae9a][i % 4])); f.rotation.x = Math.PI; f.position.set(Math.sin(a) * .62, 1.25, Math.cos(a) * .62); tp.add(f) }
  B(.7, .08, .6, 0xfff1c4, 0, 0, .05, { p: tp, cs: false }); B(.35, .3, .12, 0xb58bd1, -.1, .08, -.2, { p: tp, cs: false, rx: -.2 }); B(.3, .26, .12, 0x9ad4f0, .2, .08, -.15, { p: tp, cs: false, rx: -.2 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; Ic(.03, 0xffe2a0, Math.cos(a) * .45, 1.0 + Math.sin(i) * .05, Math.sin(a) * .45, { p: tp, e: 0xffd27a, cs: false, noOL: true }) }
  if (N) { lampLight(4.9, .8, 3.2, 0xffc890, dk, .9, 3); glowPatch(4.9, .05, 3.2, 2.2, 2.2, 0xffc080, .4) }
  // ตุ๊กตาหมีตัวใหญ่นั่งมุมหน้าซ้าย + ลังหนังสือ
  const bx = -5.9, bz = 2.7; Ic(.55, 0xc48c62, bx, .45, bz, {}); Ic(.42, 0xc48c62, bx, 1.2, bz + .05, {}); [-1, 1].forEach(a => { Ic(.15, 0xc48c62, bx + a * .32, 1.55, bz, {}); Ic(.08, 0xe8b89a, bx + a * .32, 1.55, bz + .1, { cs: false, noOL: true }); Ic(.18, 0xc48c62, bx + a * .5, .55, bz + .25, {}); Ic(.2, 0xc48c62, bx + a * .3, .18, bz + .45, {}) });
  Ic(.16, 0xf3e2c8, bx, 1.12, bz + .38, { cs: false }); Ic(.05, 0x3b2a20, bx, 1.18, bz + .52, { cs: false, noOL: true }); [-1, 1].forEach(a => Ic(.045, 0x3b2a20, bx + a * .15, 1.3, bz + .4, { cs: false, noOL: true })); B(.36, .12, .1, 0xe8505a, bx, .82, bz + .38, { cs: false });
  B(.8, .45, .5, 0xd9b98a, -4.7, 0, 4.4); [[0xe8736a, .1], [0x6f9bd1, .09], [0x7fae9a, .1], [0xffd65a, .08], [0xb58bd1, .1]].forEach(([c, w], i) => B(w, .3, .3, c, -5.0 + i * .12, .45, 4.4, { cs: false }));
  // โคมไฟตั้งพื้นแบบโค้ง ข้างบีนแบ็ก
  Cy(.22, .24, .05, 0x55505e, -2.6, 0, .2, 12); Cy(.025, .025, 2.1, 0x55505e, -2.6, .05, .2, 5, { cs: false }); Cy(.02, .02, .9, 0x55505e, -2.3, 2.05, .2, 5, { rz: -1.1, cs: false }); Co(.24, .25, 0xfff1c4, -1.95, 1.8, .2, 12, { e: N ? 0xffc070 : 0x553a20 }); if (N) { lampLight(-1.95, 1.6, .2, 0xffc890, dk, 1, 4); glowPatch(-1.95, .05, .2, 2, 2, 0xffc080, .35) }
  // โคมไฟรูปเมฆบนผนังขวาของหัวเตียง
  const cloud = new THREE.Group(); cloud.position.set(6.2, 2.9, -4.38); W.add(cloud); [[0, 0, .3], [-.32, -.05, .22], [.32, -.05, .24], [.12, .15, .22]].forEach(([x, y, r]) => { const m = Ic(r, 0xfffaf3, x, y, 0, { p: cloud, e: N ? 0xfff0c0 : 0x332a20, cs: false }); m.scale.z = .35 }); if (N) { glowPatch(6.2, 2.95, -4.3, 2.2, 1.6, 0xfff0c0, .45, { vert: true }); lampLight(6.2, 2.8, -3.6, 0xfff0d0, dk, .8, 4) }
}

/* ---------- คาเฟ่: ของบนโต๊ะ ตู้เค้ก เครื่องชงกาแฟ ไฟประดับริมหน้าต่าง ต้นไม้แขวน ป้ายกระดานตั้งพื้น ---------- */
function cafeExtras(dk) {
  const N = isNight(dk) || isEve(), cream = 0xfffaf3;
  // ผ้าปูโต๊ะลายตาราง + ถ้วยกาแฟ จานขนม แจกันดอกไม้บนโต๊ะกลม
  [[-4.6, -.6], [-1.6, -.4], [-4.6, 2.6], [-1.4, 2.8], [2.6, 2.4]].forEach(([x, z], i) => {
    const cl = Cy(.78, .78, .02, [0xf0a8c0, 0xa8d4b0, 0xf2d06b][i % 3], x, .842, z, 18, { cs: false });
    Cy(.08, .07, .1, cream, x - .2, .845, z + .15, 10, { cs: false }); Cy(.11, .11, .012, cream, x - .2, .845, z + .15, 12, { cs: false, noOL: true }); Cy(.07, .07, .012, 0x6e4630, x - .2, .94, z + .15, 10, { cs: false, noOL: true });
    Cy(.14, .14, .015, cream, x + .2, .845, z - .05, 12, { cs: false }); const cake = B(.16, .12, .12, [0xf4a3c0, 0xc8935a, 0xfff1c4][i % 3], x + .2, .86, z - .05, { cs: false, ry: .5 }); B(.16, .025, .12, cream, x + .2, .98, z - .05, { cs: false, noOL: true, ry: .5 }); Ic(.025, 0xe8505a, x + .22, 1.02, z - .05, { cs: false, noOL: true });
    Cy(.04, .05, .14, 0xdff0fa, x + .05, .845, z + .3, 8, { cs: false, m: glass(0xdff0fa) }); Ic(.05, [0xe8505a, 0xffd65a, 0xb58bd1][i % 3], x + .05, 1.06, z + .3, { cs: false, noOL: true }); Cy(.006, .006, .14, 0x4f8a5e, x + .05, .92, z + .3, 3, { cs: false, noOL: true });
  });
  // ตู้เค้กบนเคาน์เตอร์ + เครื่องชงกาแฟใหญ่ขึ้น + ขวดโหลคุกกี้ + กระดิ่ง
  for (let i = 0; i < 5; i++) { const x = 4.1 + i * .27; Cy(.1, .1, .1, [0xf4a3c0, 0xfff1c4, 0xc8935a, 0x9ad4f0, 0xf6c6b0][i], x, 1.22, -3.5, 10, { cs: false }); Cy(.1, .1, .02, cream, x, 1.32, -3.5, 10, { cs: false, noOL: true }) }
  B(.75, .7, .55, 0xc0c6ce, 2.3, 1.2, -3.75); B(.6, .08, .4, 0x3b3640, 2.3, 1.9, -3.75, { cs: false }); [-.18, .18].forEach(dx => { Cy(.035, .035, .16, 0x55505e, 2.3 + dx, 1.45, -3.42, 6, { cs: false }); Cy(.07, .06, .1, cream, 2.3 + dx, 1.2, -3.4, 8, { cs: false }) }); Ic(.07, 0x3b3640, 2.05, 1.75, -3.47, { cs: false, noOL: true }); Ic(.07, 0x3b3640, 2.55, 1.75, -3.47, { cs: false, noOL: true });
  Cy(.13, .13, .32, 0xdff0fa, .5, 1.2, -3.5, 10, { cs: false, m: glass(0xdff0fa) }); for (let i = 0; i < 4; i++) Cy(.07, .07, .025, 0xc8935a, .5, 1.25 + i * .06, -3.5, 10, { cs: false, noOL: true }); Cy(.14, .14, .04, 0x6e4630, .5, 1.52, -3.5, 10, { cs: false });
  // ไฟประดับตามหน้าต่างซ้าย + ต้นไม้แขวน
  strand([[-7.15, 3.55, -1.6], [-7.15, 3.55, 2.8]], [0xffd27a, 0xfff1c4], N, .06);
  [[-6.2, 3.4, -2.6], [-6.2, 3.4, 3.6]].forEach(([x, y, z]) => { Cy(.006, .006, .8, 0x8a6a54, x, y, z, 3, { cs: false, noOL: true }); Cy(.22, .16, .2, 0xd9825b, x, y - .2, z, 8, {}); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; for (let k = 0; k < 4; k++) Ic(.07, 0x6f9a5e, x + Math.cos(a) * (.18 + k * .02), y - .1 - k * .2, z + Math.sin(a) * (.18 + k * .02), { cs: false, noOL: k > 0 }) } });
  // ป้ายกระดานตั้งพื้นหน้าร้าน
  const ab = new THREE.Group(); ab.position.set(5.6, 0, 1.2); ab.rotation.y = -.6; W.add(ab); [-1, 1].forEach(a => { const p = B(.8, 1.2, .05, 0x8a5a3c, 0, 0, a * .22, { p: ab }); p.rotation.x = a * .2 });
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(.66, 1), new THREE.MeshBasicMaterial({ map: textTex('ลาเต้อาร์ต', 'วันนี้ ☕ 45.-', '#2f3a34', '#fff6e4') })); sg.position.set(0, .58, .28); sg.rotation.x = .2; ab.add(sg);
}

/* ---------- ห้องเรียน: ตัวอักษรเหนือกระดาน แผนที่โลก ลูกโลก ชั้นช่องเก็บของ กระเป๋าห้อยเก้าอี้ กระถางริมหน้าต่าง ---------- */
function classExtras(dk) {
  const cream = 0xfffaf3, L = 'กขคงจฉชซฌญ'.split('');
  L.forEach((ch, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .42), new THREE.MeshBasicMaterial({ map: textTex(ch, '', ['#f4a3c0', '#f2d06b', '#9ac0e8', '#b6d89a'][i % 4], '#3b241e') })); m.position.set(-2.9 + i * .56, 3.85, -4.43); W.add(m) });
  // แผนที่โลกบนผนังหลังซ้าย
  B(1.9, 1.2, .04, 0xc9a46a, -5.6, 1.9, -4.42, { cs: false }); B(1.75, 1.05, .02, 0x9ad4f0, -5.6, 1.97, -4.4, { cs: false, noOL: true });
  [[-6.1, 2.6, .5, .35], [-5.3, 2.35, .35, .5], [-5.0, 2.65, .55, .3], [-5.9, 2.15, .3, .3], [-4.95, 2.15, .3, .22]].forEach(([x, y, w, h]) => B(w, h, .01, 0x9cd07d, x, y, -4.385, { cs: false, noOL: true, rz: Math.random() - .5 }));
  // ลูกโลกบนโต๊ะครู + กองหนังสือ + ที่ใส่ปากกา
  Cy(.12, .14, .05, 0x8a5a3c, -5.2, .9, -3.2, 8, { cs: false }); Cy(.015, .015, .14, 0xc9a24a, -5.2, .95, -3.2, 4, { cs: false, noOL: true }); Ic(.2, 0x6f9bd1, -5.2, 1.27, -3.2, { det: 1 }); Ic(.07, 0x9cd07d, -5.12, 1.33, -3.04, { cs: false, noOL: true }); Ic(.06, 0x9cd07d, -5.3, 1.2, -3.05, { cs: false, noOL: true });
  [[0xe8736a, .08], [0x6f9bd1, .07], [0xffd65a, .08]].forEach(([c, h], i) => B(.42 - i * .04, h, .3, c, -3.9, .9 + i * .08, -3.25, { cs: false, ry: i * .2 }));
  // ชั้นช่องเก็บของใต้นาฬิกา (กล่องสีๆ)
  B(2.2, 1.1, .5, 0xc98a5e, 3.6, 0, -4.15); for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { B(.46, .44, .03, 0x8a5a3c, 2.79 + c * .54, .08 + r * .52, -3.89, { cs: false, noOL: true }); B(.42, .32, .38, [0xf4a3c0, 0xf2d06b, 0x9ac0e8, 0xb6d89a][(r + c) % 4], 2.79 + c * .54, .1 + r * .52, -3.95, { cs: false }) }
  // กระเป๋าเป้ห้อยพนักเก้าอี้ + ที่ใส่ดินสอบนโต๊ะเรียน
  const bc = [0xe8736a, 0x6f9bd1, 0xffd65a, 0x7fae9a, 0xb58bd1, 0xf4a3c0]; let k = 0;
  for (const z of [-.6, 2.4]) for (const x of [-3.6, 0, 3.6]) { const c = bc[k++ % 6]; B(.42, .5, .2, c, x, .3, z - 1.1, { rx: .1 }); B(.3, .18, .05, cream, x, .38, z - 1.22, { cs: false, noOL: true }); Cy(.05, .05, .14, 0x55505e, x - .45, .76, z - .1, 8, { cs: false }); [0xe8505a, 0x6f9bd1].forEach((cc, j) => Cy(.01, .01, .2, cc, x - .45 + j * .02, .86, z - .1, 4, { cs: false, noOL: true, rz: (j - .5) * .2 })) }
  // กระถางต้นไม้เล็กริมหน้าต่างซ้าย
  [-2.4, -1.6, -.8, 1.6, 2.4, 3.2].forEach((z, i) => { Cy(.1, .08, .14, [0xd9825b, 0xfff1c4][i % 2], -7.05, 1.2, z, 8, { cs: false }); Ic(.12, i % 3 ? 0x6f9a5e : 0x7fae6a, -7.05, 1.42, z, {}); if (i % 3 === 0) Ic(.05, 0xf4a3c0, -7.0, 1.52, z + .05, { cs: false, noOL: true }) });
}

/* ---------- ร้านหนังสือเก่า: เคาน์เตอร์ (เครื่องคิดเงินโบราณ กระดิ่ง) โต๊ะโชว์หนังสือ ลูกโลกตั้งพื้น เครื่องเล่นแผ่นเสียง ---------- */
function bookstoreExtras(dk) {
  const N = isNight(dk) || isEve(), brass = 0xc9a24a, cream = 0xfffaf3;
  B(.55, .35, .45, 0x6e4630, 3.95, 1.08, -1.45); B(.5, .18, .3, 0xc9a24a, 3.95, 1.43, -1.5, { cs: false, rx: -.4 }); for (let i = 0; i < 6; i++) Cy(.025, .025, .05, cream, 3.78 + (i % 3) * .17, 1.3, -1.25 - (i > 2 ? .1 : 0), 8, { cs: false, noOL: true });
  Cy(.08, .1, .04, brass, 4.55, 1.08, -1.2, 10, { cs: false }); Ic(.07, brass, 4.55, 1.16, -1.2, { cs: false }).scale.y = .7;
  [[0xe8736a, 0], [0x7fae9a, .1], [0xffd65a, .19]].forEach(([c, y], i) => { B(.4, .09, .3, 0xd9c8a8, 5.35, 1.08 + y, -1.65, { cs: false, ry: .2 }); B(.42, .02, .05, c, 5.35, 1.12 + y, -1.65, { cs: false, noOL: true, ry: .2 }) });
  // โต๊ะโชว์หนังสือแนะนำ + ป้าย
  B(1.6, .8, .9, 0x7e5236, 1.6, 0, 3.9); [[1.1, .12], [1.6, .22], [2.1, .1]].forEach(([x, h], i) => { let y = .8; for (let k = 0; k < 3; k++) { B(.38, .08, .28, BOOKC[(i * 3 + k) % BOOKC.length], x, y, 3.9, { cs: false, ry: (k - 1) * .15 }); y += .08 } });
  B(.3, .4, .03, 0xc9a46a, 1.6, 1.04, 3.75, { rx: -.3 }); const tg = new THREE.Mesh(new THREE.PlaneGeometry(.5, .2), new THREE.MeshBasicMaterial({ map: textTex('แนะนำ!', '', '#7a3a3a', '#fff6e4') })); tg.position.set(1.6, .86, 4.36); W.add(tg);
  // ลูกโลกตั้งพื้นแบบโบราณ
  [[-.12, -.1], [.12, -.1], [0, .14]].forEach(([dx, dz]) => Cy(.025, .025, .8, 0x5a3a28, -6.2 + dx, 0, 1.6 + dz, 5, { rz: dx * .6, rx: -dz * .6, cs: false }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.34, .02, 6, 24), mat(brass)); ring.position.set(-6.2, 1.15, 1.6); ring.rotation.y = .5; W.add(ring); const gl = Ic(.3, 0xd9c8a0, -6.2, 1.15 - .3, 1.6, { det: 1 }); Ic(.12, 0x9a8a5a, -6.1, 1.25, 1.85, { cs: false, noOL: true }); anim.push(t => { gl.rotation.y = t * .2 });
  // เครื่องเล่นแผ่นเสียงบนโต๊ะเล็ก (แผ่นหมุน)
  B(.6, .7, .5, 0x6e4630, 6.3, 0, 2.2); B(.55, .12, .45, 0x8a5a3c, 6.3, .7, 2.2); const rec = Cy(.18, .18, .015, 0x2a1c18, 6.25, .82, 2.2, 20, { cs: false }); Cy(.06, .06, .017, 0xe8505a, 6.25, .82, 2.2, 10, { cs: false, noOL: true, p: undefined }); anim.push(t => { rec.rotation.y = t * 3.5 });
  const horn = new THREE.Mesh(new THREE.ConeGeometry(.22, .45, 12, 1, true), mat(brass)); horn.position.set(6.45, 1.15, 2.05); horn.rotation.set(-.9, 0, .6); W.add(horn); outline(horn);
  if (N) { lampLight(3.95, 1.8, -1.0, 0xffc890, dk, .7, 3.5); glowPatch(4.8, 1.1, -1.4, 3, 1.3, 0xffc080, .25) }
}
