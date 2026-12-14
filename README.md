# Study with me: เวอร์ชันเปิดสาธารณะ (ฟรี)

เว็บนี้วางไว้บน **GitHub Pages** (ฟรี) ส่วนห้องออนไลน์ ระบบล็อกอิน และระบบซิงก์ข้อมูลใช้ **Firebase** แพ็กเกจ Spark (ฟรี ไม่ต้องผูกบัตร)

## ในโฟลเดอร์นี้มีอะไรบ้าง
```
study-with-me-public/
├── index.html              ← โครงหน้าเว็บ (HTML ล้วน ไม่มีโค้ด CSS/JS ข้างใน)
├── css/
│   ├── base.css            ← สี ฟอนต์ ปุ่ม การ์ด หัวเว็บ โหมดมืด/สว่าง
│   ├── stage.css           ← ฉาก 3D ป้ายชื่อ ฟองคำพูด แถบท่าทางและฉาก
│   ├── effects.css         ← ท้องฟ้า แสง ประกาย ของบินผ่าน ธีมช่วงเวลา
│   ├── panels.css          ← แชท ตัวจับเวลา เพื่อน งาน เสียง หน้าสถิติ
│   └── welcome.css         ← หน้าเลือกตัวละครและเข้าห้อง
├── js/
│   ├── core/               ← utils.js (ตัวช่วยทั่วไป), state.js (สถานะหลักของแอป)
│   ├── characters/         ← wardrobe.js, plush.js, actors.js, actions.js
│   ├── scene/              ← time-of-day.js, helpers.js, scenes.js, collision.js, engine.js, loop.js
│   ├── festivals/          ← calendar.js, menu.js, decorations.js, mascots.js, christmas.js, flyers.js
│   ├── features/           ← timer.js, tasks.js, analytics.js, music.js, chat.js
│   ├── online/             ← friends.js, room.js, room-firebase.js, firebase-config.js
│   ├── effects.js          ← เอฟเฟกต์ท้องฟ้า ประกาย หิ่งห้อย ไฟประดับ
│   ├── welcome.js          ← หน้าแรก: เลือกตัวละคร แต่งตัว ตั้งชื่อ เข้าห้อง
│   └── main.js             ← จุดเริ่มต้น เริ่มทุกระบบตามลำดับ
├── tools/build_single.py   ← รวมทุกไฟล์กลับเป็นไฟล์เดียว (สำหรับ claude.ai)
└── database.rules.json     ← กฎความปลอดภัยของฐานข้อมูล (ไปวางใน Firebase Console)
```
ทุกไฟล์มีคำอธิบายสั้นๆ ที่บรรทัดแรกว่าทำหน้าที่อะไร

**ไฟล์ที่ต้องแก้เองมีไฟล์เดียว** คือ `js/online/firebase-config.js` ใส่ค่า config ของโปรเจกต์ Firebase

### สิ่งที่ควรรู้เวลาแก้โค้ด
- ไฟล์ JS เป็นสคริปต์ธรรมดา (ไม่ใช่ module) ทุกไฟล์มองเห็นตัวแปรของกันและกัน **ลำดับ `<script>` ใน `index.html` สำคัญ** ไฟล์ที่ประกาศของไว้ต้องโหลดก่อนไฟล์ที่ใช้ตอนเริ่มทำงาน
- ฟังก์ชันเรียกข้ามไฟล์ได้เสมอ ขอแค่ตอนเรียกจริงไฟล์นั้นโหลดเสร็จแล้ว ซึ่งทุกอย่างเริ่มทำงานใน `main.js` ที่โหลดเป็นไฟล์สุดท้าย
- ดับเบิลคลิก `index.html` เปิดดูในเครื่องได้เลย ไม่ต้องมีเซิร์ฟเวอร์

### รวมกลับเป็นไฟล์เดียว (สำหรับ claude.ai)
```
python3 tools/build_single.py
```
จะได้ `dist/claude-single.html` ที่ห้องออนไลน์ใช้ระบบของ claude.ai (โฟลเดอร์ `dist/` ไม่ถูกส่งขึ้น GitHub)

## ระบบทำงานยังไง
- **ไม่ต้องล็อกอินก็ใช้ได้**: ระบบจะล็อกอินแบบไม่ระบุตัวตน (Anonymous) ให้เองอยู่เบื้องหลัง ชื่อ ชุด และสถิติจะจำไว้ในเครื่องนั้น
- **ล็อกอิน Google (ไม่บังคับ)**: ชื่อ ชุด สถิติ ประวัติ และงานจะซิงก์ข้ามเครื่อง (ถ้าเคยใช้แบบไม่ล็อกอินมาก่อน ข้อมูลจะรวมกันให้)
- **ห้องละไม่เกิน 20 คน**: ถ้าคนเกินจำนวนที่นั่งของฉาก คนที่เหลือจะยืนหรือเดินเล่น คนที่ 21 จะเห็นข้อความ "ห้องเต็ม"
- **แชทแบบ LINE Play**: ข้อความอยู่เฉพาะตอนที่ยังอยู่ในห้อง พอออกจากห้องแล้วแชทจะรีเซ็ต คนที่เพิ่งเข้ามาจะไม่เห็นข้อความเก่า และระบบไม่เก็บแชทลงฐานข้อมูล
- พอปิดแท็บ ระบบจะลบตัวเราออกจากห้องให้เองอัตโนมัติ

> ⚠️ แพ็กเกจฟรีของ Firebase รับคนออนไลน์พร้อมกันได้ **100 คนทั้งเว็บ** (ไม่ใช่ต่อห้อง) ถ้าคนใช้เยอะกว่านั้น คนที่เกินจะเข้าห้องออนไลน์ไม่ได้ แต่ยังใช้แบบคนเดียวได้ ถ้าเว็บดังขึ้นค่อยอัปเป็นแพ็กเกจ Blaze (จ่ายตามที่ใช้ และมีโควตาฟรีให้ด้วย)

---

## ขั้นตอน 1: สร้างโปรเจกต์ Firebase (~10 นาที)
1. เข้า https://console.firebase.google.com แล้วกด **Create a project** ตั้งชื่อเช่น `study-with-me` (จะปิด Google Analytics ก็ได้)
2. **เปิดฐานข้อมูล**: เมนูซ้าย Build → **Realtime Database** → Create Database → เลือก location **Singapore (asia-southeast1)** → เลือก **Start in locked mode**
3. **วางกฎความปลอดภัย**: ในหน้า Realtime Database ไปที่แท็บ **Rules** ลบของเดิมออก แล้วก๊อปเนื้อหาทั้งหมดใน `database.rules.json` มาวาง จากนั้นกด **Publish**
4. **เปิดระบบล็อกอิน**: Build → **Authentication** → Get started → แท็บ Sign-in method
   - เปิด **Anonymous** (สำคัญ ถ้าไม่เปิดห้องออนไลน์จะใช้ไม่ได้)
   - เปิด **Google** แล้วเลือกอีเมลสำหรับ support
5. **เอาค่า config**: ไปที่รูปเฟือง ⚙️ → Project settings → เลื่อนลงไปที่ Your apps → กดไอคอน **`</>`** (Web) → ตั้งชื่อแอป → Register
   จะเห็นโค้ด `const firebaseConfig = {...}` ให้ก๊อปค่าทั้งหมด (apiKey, authDomain, databaseURL, projectId, appId) ไปวางใน `js/online/firebase-config.js`
   - ถ้าไม่เห็น `databaseURL` ให้ก๊อปลิงก์จากหัวหน้า Realtime Database (ที่ลงท้ายด้วย `firebasedatabase.app`) มาใส่เอง

> ค่า config พวกนี้เปิดเผยได้ ไม่ใช่รหัสลับ สิ่งที่ปกป้องข้อมูลจริงๆ คือกฎใน `database.rules.json`

## ขั้นตอน 2: ขึ้นเว็บด้วย GitHub Pages (~5 นาที)
1. ส่งโฟลเดอร์นี้ขึ้น GitHub เป็น repo แบบ **Public** (ใน VS Code: Source Control → **Publish Branch**)
2. ไปที่ repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save
3. รอ 1–2 นาที จะได้ลิงก์ `https://<ชื่อ GitHub>.github.io/<ชื่อ repo>/`

**อัปเดตเว็บครั้งต่อไป:** ใน VS Code → Source Control → พิมพ์ข้อความ → **Commit** → **Sync Changes** แล้วรอ 1–2 นาที

## ขั้นตอน 3: อนุญาตให้ล็อกอิน Google จากเว็บเรา
Firebase → Authentication → **Settings → Authorized domains** → Add domain → ใส่ `<ชื่อ GitHub>.github.io`
(ถ้าข้ามขั้นนี้ ปุ่มล็อกอิน Google จะขึ้น error แต่ส่วนอื่นยังใช้ได้)

## ทดสอบ
เปิดลิงก์ในเครื่องเรา แล้วเปิดอีกเครื่อง (หรือหน้าต่าง Incognito) ใส่โค้ดห้องเดียวกัน ควรเห็นกันในห้อง และเห็นตัวเลขในห้องเป็น 2/20

## แก้ปัญหาที่เจอบ่อย
- **มีกล่องเหลืองขึ้นว่า "ยังไม่ได้ใส่ค่า Firebase"**: ยังไม่ได้แก้ `js/online/firebase-config.js` หรือแก้แล้วแต่ยังไม่ได้ Sync ขึ้น GitHub
- **ขึ้นว่า "เข้าห้องไม่ได้"**: ยังไม่ได้เปิด Anonymous ในขั้นตอน 1.4 หรือยังไม่ได้ Publish rules หรือ databaseURL ผิด
- **ล็อกอิน Google แล้วขึ้น unauthorized-domain**: ยังไม่ได้ทำขั้นตอน 3
- แก้ไฟล์แล้วเว็บยังไม่เปลี่ยน: รอ 1–2 นาทีแล้วรีเฟรชแบบ Ctrl/Cmd+Shift+R
