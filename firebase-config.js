// วางค่า config จาก Firebase Console ตรงนี้ (Project settings → Your apps → Web app → SDK setup and configuration → Config)
// ค่าพวกนี้เปิดเผยได้ ไม่ใช่รหัสลับ ความปลอดภัยมาจาก database.rules.json
window.FIREBASE_CONFIG = {
  apiKey: "ใส่ apiKey ตรงนี้",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "your-project",
  appId: "ใส่ appId ตรงนี้"
};
