/* Study with me — public build: rooms, chat presence and optional Google sync on Firebase.
   Provides the same small `window.claude.use("room")` API the app was written against. */
(function(){
  const ROOM_MAX = 20;
  window.ROOM_MAX = ROOM_MAX;
  const cfg = window.FIREBASE_CONFIG;
  const ready = !!(window.firebase && cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('ใส่'));
  const tabId = Math.random().toString(36).slice(2, 8);
  let auth = null, db = null, authReady = null;

  if (ready) {
    firebase.initializeApp(cfg);
    auth = firebase.auth();
    db = firebase.database();
    authReady = new Promise(res => {
      const off = auth.onAuthStateChanged(u => {
        if (u) { off(); res(u); }
        else auth.signInAnonymously().catch(e => { console.warn('anon sign-in failed', e); res(null); });
      });
    });
  }

  /* ---------- room API ---------- */
  function makeRoom(code, user) {
    const uid = user.uid, pid = uid.slice(0, 14) + '-' + tabId;
    const peersRef = db.ref('rooms/' + code + '/peers');
    const meRef = peersRef.child(pid);
    const connRef = db.ref('.info/connected');
    let pres = {}, peersArr = [], prev = new Map(), handlers = new Set(), connH = new Set(), connected = false;
    let lastWrite = 0, timer = null, alive = true;

    const write = () => {
      if (!alive) return;
      timer = null; lastWrite = Date.now();
      meRef.update({ p: JSON.stringify(pres), t: firebase.database.ServerValue.TIMESTAMP }).catch(() => {});
    };
    const schedule = () => {
      if (timer) return;
      const wait = Math.max(0, 300 - (Date.now() - lastWrite));
      timer = setTimeout(write, wait);
    };

    const onVal = snap => {
      const v = snap.val() || {}, now = Date.now(), list = [], next = new Map();
      const joined = [], updated = [];
      for (const [k, o] of Object.entries(v)) {
        if (!o || typeof o.p !== 'string') continue;
        const old = prev.get(k);
        let peer;
        if (old && old.raw === o.p) peer = old.peer;
        else {
          let p = {}; try { p = JSON.parse(o.p); } catch (e) {}
          peer = Object.freeze({ peer: k, by: o.uid || null, isMe: o.uid === uid, sameTab: k === pid, kind: 'viewer', guest: false, presence: Object.freeze(p), updatedAt: now });
          (old ? updated : joined).push(peer);
        }
        next.set(k, { raw: o.p, peer }); list.push(peer);
      }
      const left = [...prev.keys()].filter(k => !next.has(k)).map(k => prev.get(k).peer);
      prev = next; peersArr = Object.freeze(list);
      const ch = { peers: peersArr, joined, left, updated };
      handlers.forEach(h => { try { h(ch); } catch (e) { console.error(e); } });
    };
    const onConn = s => {
      const c = !!s.val(); if (c === connected) return; connected = c;
      if (connected && alive) { meRef.onDisconnect().remove(); write(); }
      connH.forEach(h => h(connected));
    };

    const api = {
      name: code,
      presence(patch) {
        for (const [k, val] of Object.entries(patch || {})) { if (val === null) delete pres[k]; else pres[k] = val; }
        schedule(); return Promise.resolve();
      },
      peers: () => peersArr,
      onPeers(h) { handlers.add(h); setTimeout(() => h({ peers: peersArr, joined: peersArr, left: [], updated: [] }), 0); return () => handlers.delete(h); },
      onConnection(h) { connH.add(h); setTimeout(() => h(connected), 0); return () => connH.delete(h); },
      connected: () => connected,
      emit: () => Promise.resolve(), on: () => () => {},
      async leave() {
        alive = false; clearTimeout(timer);
        peersRef.off('value', onVal); connRef.off('value', onConn);
        try { await meRef.onDisconnect().cancel(); await meRef.remove(); } catch (e) {}
      }
    };
    return { api, start: async () => {
      await meRef.set({ uid, p: '{}', t: firebase.database.ServerValue.TIMESTAMP });
      await meRef.onDisconnect().remove();
      peersRef.on('value', onVal);
      connRef.on('value', onConn);
    } };
  }

  const roomNs = {
    async join(code) {
      const user = await authReady;
      if (!user) throw { code: 'auth', message: 'เชื่อมต่อระบบไม่สำเร็จ ลองรีเฟรชหน้า' };
      const snap = await db.ref('rooms/' + code + '/peers').once('value');
      let n = 0; snap.forEach(c => { const o = c.val(); if (!(o && o.uid === user.uid)) n++; });
      if (n >= ROOM_MAX) throw { code: 'full', message: 'ห้องนี้เต็มแล้ว (' + ROOM_MAX + ' คน) ลองห้องอื่นนะ' };
      const r = makeRoom(code, user); await r.start(); return r.api;
    }
  };

  window.claude = { use(name) {
    if (name === 'room') return ready ? authReady.then(u => u ? roomNs : null) : Promise.resolve(null);
    if (name === 'user' && ready) return authReady.then(() => ({ me: async () => { const u = google(); return u ? { name: u.displayName || '' } : null; } }));
    return Promise.resolve(null);
  } };

  /* ---------- optional Google sign-in + sync ---------- */
  const KEYS = ['nick', 'animal', 'fit', 'len', 'goal', 'tasks', 'log', 'stats', 'cycle', 'autoPose', 'fest', 'tod', 'fx', 'lounge', 'unlockSeen', 'music', 'anaRange'];
  const lsGet = k => { try { const v = localStorage.getItem('swm.' + k); return v == null ? undefined : JSON.parse(v); } catch (e) { return undefined; } };
  const lsSet = (k, v) => { try { localStorage.setItem('swm.' + k, JSON.stringify(v)); } catch (e) {} };
  let pending = {}, syncT = null;
  const google = () => auth && auth.currentUser && !auth.currentUser.isAnonymous ? auth.currentUser : null;
  function push() {
    syncT = null; const u = google(); if (!u) return;
    const up = {}; for (const [k, v] of Object.entries(pending)) up['d/' + k] = JSON.stringify(v);
    up.u = firebase.database.ServerValue.TIMESTAMP; pending = {};
    db.ref('users/' + u.uid).update(up).catch(e => console.warn('sync failed', e));
  }
  window.onLSSet = (k, v) => { if (!google() || !KEYS.includes(k)) return; pending[k] = v; clearTimeout(syncT); syncT = setTimeout(push, 2000); };

  function mergeLog(a, b) { const m = new Map(); for (const x of [...(a || []), ...(b || [])]) if (x && x.s) m.set(x.s, x); return [...m.values()].sort((p, q) => p.s - q.s).slice(-4000); }
  function mergeStats(a, b) { const o = { ...(a || {}) }; for (const [k, v] of Object.entries(b || {})) { const c = o[k] || { min: 0, ses: 0 }; o[k] = { min: Math.max(c.min, v.min || 0), ses: Math.max(c.ses, v.ses || 0) }; } return o; }
  async function pullAndMerge(u) {
    const snap = await db.ref('users/' + u.uid + '/d').once('value'); const remote = snap.val() || {};
    let changed = false;
    for (const k of KEYS) {
      let r; try { r = remote[k] != null ? JSON.parse(remote[k]) : undefined; } catch (e) { r = undefined; }
      const l = lsGet(k); let v;
      if (k === 'log') v = mergeLog(l, r); else if (k === 'stats') v = mergeStats(l, r); else v = r !== undefined ? r : l;
      if (v !== undefined) { if (JSON.stringify(v) !== JSON.stringify(l)) { lsSet(k, v); changed = true; } pending[k] = v; }
    }
    push(); return changed;
  }

  function authUI() {
    const bar = document.querySelector('.roombar'); if (!bar || document.getElementById('authBtn')) return;
    const b = document.createElement('button'); b.className = 'btn'; b.id = 'authBtn'; bar.appendChild(b);
    const w = document.createElement('p'); w.className = 'note'; w.id = 'authNote'; w.style.margin = '0';
    const form = document.getElementById('joinForm'); if (form) form.insertBefore(w, form.querySelector('.acts'));
    const paint = () => {
      const u = google();
      b.textContent = u ? 'ออกจากระบบ' : 'เข้าสู่ระบบ Google';
      b.title = u ? 'ล็อกอินอยู่: ' + (u.displayName || u.email || '') : 'ล็อกอินเพื่อเก็บชื่อ ชุด และสถิติข้ามเครื่อง';
      w.innerHTML = '';
      const t = document.createElement('span');
      t.textContent = u ? 'ล็อกอินอยู่ในชื่อ ' + (u.displayName || u.email || 'บัญชี Google') + ' · ข้อมูลซิงก์ข้ามเครื่องแล้ว ' : 'ไม่ต้องล็อกอินก็ใช้ได้ ข้อมูลจะจำไว้ในเครื่องนี้ ';
      w.appendChild(t);
      if (!u) { const a = document.createElement('button'); a.type = 'button'; a.className = 'lnk'; a.textContent = 'ล็อกอิน Google เพื่อซิงก์ข้ามเครื่อง'; a.onclick = login; w.appendChild(a); }
    };
    b.onclick = () => google() ? logout() : login();
    auth.onAuthStateChanged(paint); paint();
  }
  async function login() {
    const p = new firebase.auth.GoogleAuthProvider();
    try {
      const cur = auth.currentUser;
      let switched = false;
      if (cur && cur.isAnonymous) { try { await cur.linkWithPopup(p); } catch (e) { if (e && e.code === 'auth/credential-already-in-use') { await auth.signInWithCredential(e.credential); switched = true; } else throw e; } }
      else { await auth.signInWithPopup(p); switched = true; }
      const changed = (await pullAndMerge(auth.currentUser)) || switched;
      if (changed) location.reload();
    } catch (e) { if (e && e.code !== 'auth/popup-closed-by-user') alert('ล็อกอินไม่สำเร็จ: ' + (e.message || e)); }
  }
  async function logout() { push(); await auth.signOut(); try { await auth.signInAnonymously() } catch (e) { } }

  /* ---------- friends: friend code, requests, friend list, online status, invites, cheers ---------- */
  if (ready) (function () {
    const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    const rcode = n => Array.from({ length: n }, () => ALPH[Math.random() * ALPH.length | 0]).join('');
    let me = null, myCode = '', myInv = '', list = {}, info = {}, offs = [], subs = new Set(), lastStatus = '', lastProf = '';
    const emit = () => subs.forEach(f => { try { f() } catch (e) { console.error(e) } });
    const now = () => firebase.database.ServerValue.TIMESTAMP;
    const R_ = path => db.ref(path);
    function stopAll() { offs.forEach(f => { try { f() } catch (e) { } }); offs = []; list = {}; info = {}; }
    function watch(ref, ev, cb) { ref.on(ev, cb); offs.push(() => ref.off(ev, cb)); }
    function watchFriend(fid) {
      if (info[fid]) return; info[fid] = { p: null, st: null };
      watch(R_('profiles/' + fid), 'value', s => { info[fid] && (info[fid].p = s.val()); emit() });
      watch(R_('status/' + fid), 'value', s => { if (!info[fid]) return; const prev = info[fid].st, v = s.val(); info[fid].st = v; if (prev && !prev.focus && v && v.on && v.focus && list[fid] && list[fid].s === 'ok' && FRIENDS.onFriendFocus) { try { FRIENDS.onFriendFocus(fid, v) } catch (e) { } } emit() });
    }
    async function ensureProfile(prof) {
      const ref = R_('profiles/' + me.uid); const cur = (await ref.once('value')).val() || {};
      const pv = R_('priv/' + me.uid + '/inv');
      myCode = cur.code || ''; myInv = (await pv.once('value')).val() || '';
      if (!myCode) {
        for (let i = 0; i < 8 && !myCode; i++) {
          const c = rcode(6);
          try { await R_('codes/' + c).set(me.uid); myCode = c } catch (e) { /* taken: try another */ }
        }
      }
      if (!myInv) { myInv = rcode(10); await pv.set(myInv) }
      await ref.set({ nick: (prof.nick || cur.nick || 'เพื่อน').slice(0, 24), animal: (prof.animal || cur.animal || 'chick').slice(0, 16), code: myCode, t: now() });
    }
    async function start(user) {
      stopAll(); me = user; if (!user) { emit(); return }
      try { await ensureProfile(window.FRIENDS._prof || {}) } catch (e) { console.warn('profile', e) }
      watch(R_('friends/' + me.uid), 'value', s => {
        list = s.val() || {}; for (const fid of Object.keys(list)) watchFriend(fid);
        for (const fid of Object.keys(info)) if (!list[fid]) delete info[fid];
        emit();
      });
      watch(R_('inv/' + me.uid), 'child_added', s => { const v = s.val() || {}; R_('inv/' + me.uid + '/' + s.key).remove(); if (Date.now() - (v.t || 0) < 10 * 60000) FRIENDS.onInvite && FRIENDS.onInvite(s.key, v.room) });
      watch(R_('cheer/' + me.uid), 'child_added', s => { const v = s.val() || {}; R_('cheer/' + me.uid + '/' + s.key).remove(); if (Date.now() - (v.t || 0) < 10 * 60000) FRIENDS.onCheer && FRIENDS.onCheer(s.key, v.e) });
      const st = R_('status/' + me.uid); st.onDisconnect().update({ on: false, focus: false, t: now() });
      lastStatus = ''; lastProf = ''; emit();
    }
    const nameOf = fid => (info[fid] && info[fid].p && info[fid].p.nick) || 'เพื่อน';
    async function request(fid) {
      if (!me || !fid || fid === me.uid) throw { code: 'self', message: 'แอดตัวเองไม่ได้นะ' };
      const cur = list[fid] && list[fid].s;
      if (cur === 'ok') throw { code: 'already', message: 'เป็นเพื่อนกันอยู่แล้ว' };
      if (cur === 'in') return accept(fid);
      await R_('friends/' + fid + '/' + me.uid).set({ s: 'in', t: now() }).catch(e => { if (cur !== 'out') throw e });
      await R_('friends/' + me.uid + '/' + fid).set({ s: 'out', t: now() });
      return 'sent';
    }
    async function accept(fid) {
      await R_('friends/' + me.uid + '/' + fid).set({ s: 'ok', t: now() });
      await R_('friends/' + fid + '/' + me.uid).set({ s: 'ok', t: now() });
      return 'ok';
    }
    async function remove(fid) {
      await R_('friends/' + me.uid + '/' + fid).remove();
      try { await R_('friends/' + fid + '/' + me.uid).remove() } catch (e) { }
    }
    async function uidOfCode(code) {
      code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code.length !== 6) throw { code: 'bad', message: 'รหัสเพื่อนต้องมี 6 ตัว' };
      const uid = (await R_('codes/' + code).once('value')).val();
      if (!uid) throw { code: 'notfound', message: 'ไม่เจอรหัสเพื่อนนี้ ลองเช็กอีกที' };
      return uid;
    }
    async function addByLink(code, key) {
      const fid = await uidOfCode(code);
      if (fid === me.uid) throw { code: 'self', message: 'นี่คือลิงก์ของคุณเอง ส่งให้เพื่อนกดนะ' };
      if (list[fid] && list[fid].s === 'ok') return { fid, state: 'already' };
      await R_('friends/' + fid + '/' + me.uid).set({ s: 'ok', k: key, t: now() });
      await R_('friends/' + me.uid + '/' + fid).set({ s: 'ok', t: now() });
      return { fid, state: 'ok' };
    }
    window.FRIENDS = {
      _prof: {},
      ready: () => !!me && !!myCode,
      me: () => me && me.uid,
      code: () => myCode,
      link: () => myCode && myInv ? location.origin + location.pathname + '?f=' + myCode + '&k=' + myInv : '',
      list: () => Object.entries(list).map(([fid, v]) => ({ fid, s: v.s, t: v.t, p: info[fid] && info[fid].p, st: info[fid] && info[fid].st })),
      isFriend: fid => !!(list[fid] && list[fid].s === 'ok'),
      stateOf: fid => (list[fid] && list[fid].s) || '',
      nameOf, request, accept, remove, addByLink,
      requestCode: async code => request(await uidOfCode(code)),
      invite: (fid, room) => R_('inv/' + fid + '/' + me.uid).set({ room: String(room).slice(0, 40), t: now() }),
      cheer: (fid, e) => R_('cheer/' + fid + '/' + me.uid).set({ e: String(e || '💕').slice(0, 8), t: now() }),
      setProfile(prof) { this._prof = prof; if (!me || !myCode) return; const v = { nick: (prof.nick || 'เพื่อน').slice(0, 24), animal: (prof.animal || 'chick').slice(0, 16) }, k = JSON.stringify(v); if (k === lastProf) return; lastProf = k; R_('profiles/' + me.uid).update(v).catch(() => { lastProf = '' }) },
      setStatus(st) { if (!me) return; const v = { on: true, room: String(st.room || '').slice(0, 40), focus: !!st.focus, wk: Math.max(0, Math.round(st.wk || 0)) }; const k = JSON.stringify(v); if (k === lastStatus) return; lastStatus = k; R_('status/' + me.uid).set({ ...v, t: now() }).catch(() => { lastStatus = '' }) },
      subscribe(f) { subs.add(f); return () => subs.delete(f) }
    };
    auth.onAuthStateChanged(u => { if ((u && u.uid) !== (me && me.uid)) start(u) });
  })();

  if (ready) document.addEventListener('DOMContentLoaded', authUI);
  else document.addEventListener('DOMContentLoaded', () => {
    const n = document.createElement('div'); n.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:50;background:#fff1c9;color:#3b241e;padding:8px 14px;border-radius:12px;font:14px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.15)';
    n.textContent = 'ยังไม่ได้ใส่ค่า Firebase ในไฟล์ firebase-config.js — ตอนนี้ใช้ได้แบบคนเดียว'; document.body.appendChild(n);
  });
})();
