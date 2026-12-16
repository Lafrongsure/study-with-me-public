"""รวมทุกไฟล์กลับเป็น index.html ไฟล์เดียว สำหรับเปิดบน claude.ai

วิธีใช้ (รันจากโฟลเดอร์ study-with-me-public):
    python3 tools/build_single.py                 # ได้ dist/claude-single.html (ห้องออนไลน์ใช้ระบบของ claude.ai)
    python3 tools/build_single.py --keep-firebase # ได้ไฟล์เดียวที่ยังใช้ Firebase

ใช้แค่ Python ที่ติดมากับเครื่อง ไม่ต้องติดตั้งอะไรเพิ่ม
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEEP_FIREBASE = '--keep-firebase' in sys.argv


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as f:
        return f.read()


html = read('index.html')
html = re.sub(r'<!--pwa-->.*?<!--/pwa-->\n?', '', html, flags=re.S)  # PWA ใช้ได้เฉพาะบนเว็บ

# CSS: <link rel="stylesheet" href="css/x.css"> → one <style>
css_files = re.findall(r'<link rel="stylesheet" href="(css/[^"]+)">', html)
css = '\n'.join(read(p) for p in css_files)
html = re.sub(r'<link rel="stylesheet" href="css/[^"]+">\n?', '', html)
html = html.replace('</head>', '<style>\n' + css + '\n</style>\n</head>', 1)

# JS: local <script src="js/..."> → one <script>
srcs = re.findall(r'<script src="(js/[^"]+)"></script>', html)
if not KEEP_FIREBASE:
    srcs = [s for s in srcs if not s.startswith('js/online/firebase-config') and not s.startswith('js/online/room-firebase')]
    html = re.sub(r'<script src="https://www\.gstatic\.com/firebasejs/[^"]+"></script>\n?', '', html)
js = '\n'.join(read(p) for p in srcs)
if not KEEP_FIREBASE:
    js = js.replace('ยังเชื่อมต่อห้องออนไลน์ไม่ได้ — ตอนนี้เล่นคนเดียวได้ตามปกติ',
                    'ห้องออนไลน์ใช้ได้เมื่อเปิดหน้านี้บน claude.ai — ตอนนี้เล่นคนเดียวได้ตามปกติ')
placed = []
def put(m):
    if placed:
        return ''
    placed.append(1)
    return '<script>\n' + js + '\n</script>\n'
html = re.sub(r'<script src="js/[^"]+"></script>\n?', put, html)

os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
out = os.path.join(ROOT, 'dist', 'single-firebase.html' if KEEP_FIREBASE else 'claude-single.html')
with open(out, 'w', encoding='utf-8') as f:
    f.write(html)
print('สร้างไฟล์แล้ว:', os.path.relpath(out, ROOT), f'({len(html) // 1024} KB)')
