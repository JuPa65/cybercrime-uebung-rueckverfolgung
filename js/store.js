// Datenzugriff: Firebase Realtime Database oder Demo-Modus (nur dieser Browser, mehrere Tabs).
import { FIREBASE } from './config.js';

const DEMO = new URLSearchParams(location.search).has('demo') || !FIREBASE.apiKey;

function demoStore() {
  const KEY = 'ccu-demo', ch = 'BroadcastChannel' in window ? new BroadcastChannel('ccu-demo') : null;
  const subs = new Set();
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
  const get = (tree, p) => p.split('/').filter(Boolean).reduce((o, k) => (o == null ? undefined : o[k]), tree);
  const put = (tree, p, v) => {
    const ks = p.split('/').filter(Boolean); let o = tree;
    ks.slice(0, -1).forEach(k => { if (typeof o[k] !== 'object' || o[k] === null) o[k] = {}; o = o[k]; });
    if (v === null || v === undefined) delete o[ks.at(-1)]; else o[ks.at(-1)] = v;
  };
  const fire = () => subs.forEach(s => s.cb(clone(get(load(), s.p))));
  const clone = v => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  const resolve = v => (v && v['.sv'] === 'timestamp' ? Date.now() : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x)])) : v);
  const commit = fn => { const t = load(); fn(t); localStorage.setItem(KEY, JSON.stringify(t)); fire(); ch && ch.postMessage(1); };
  ch && (ch.onmessage = fire); window.addEventListener('storage', e => e.key === KEY && fire());
  return {
    demo: true, uid: 'demo', now: () => Date.now(), ts: { '.sv': 'timestamp' },
    async anon() {}, async login() { return true; }, async logout() {},
    on(p, cb) { const s = { p, cb }; subs.add(s); cb(clone(get(load(), p))); return () => subs.delete(s); },
    async set(p, v) { commit(t => put(t, p, resolve(v))); },
    async update(p, obj) { commit(t => Object.entries(obj).forEach(([k, v]) => put(t, p + '/' + k, resolve(v)))); },
    async remove(p) { commit(t => put(t, p, null)); },
  };
}

async function firebaseStore() {
  const V = '10.12.2', B = `https://www.gstatic.com/firebasejs/${V}/`;
  const { initializeApp } = await import(B + 'firebase-app.js');
  const A = await import(B + 'firebase-auth.js');
  const D = await import(B + 'firebase-database.js');
  const app = initializeApp(FIREBASE), auth = A.getAuth(app), db = D.getDatabase(app);
  let offset = 0; D.onValue(D.ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  const st = {
    demo: false, get uid() { return auth.currentUser?.uid; }, now: () => Date.now() + offset, ts: D.serverTimestamp(),
    // Erst den gespeicherten Anmeldestand abwarten, sonst würde eine angemeldete Lehrkraft im selben Browser abgemeldet.
    async anon() { await auth.authStateReady(); if (!auth.currentUser) await A.signInAnonymously(auth); },
    async login(email, pw) { await A.signInWithEmailAndPassword(auth, email, pw); return true; },
    async logout() { await A.signOut(auth); },
    waitAuth: () => new Promise(r => { const u = A.onAuthStateChanged(auth, x => { u(); r(x); }); }),
    on(p, cb) { return D.onValue(D.ref(db, p), s => cb(s.val()), e => console.warn(p, e.message)); },
    set: (p, v) => D.set(D.ref(db, p), v),
    update: (p, o) => D.update(D.ref(db, p), o),
    remove: p => D.remove(D.ref(db, p)),
  };
  return st;
}

export async function openStore() { return DEMO ? demoStore() : firebaseStore(); }
export const IS_DEMO = DEMO;
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
