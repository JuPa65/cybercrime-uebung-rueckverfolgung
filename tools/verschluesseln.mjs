// node tools/verschluesseln.mjs <Kennwort>  -> js/loesung.enc.js
import fs from 'fs'; import { webcrypto as c } from 'crypto';
const pw = process.argv[2]; if (!pw) throw new Error('Kennwort fehlt');
const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
const base = await c.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, fs.readFileSync(new URL('./loesungen.json', import.meta.url))));
const b = a => Buffer.from(a).toString('base64');
fs.writeFileSync(new URL('../js/loesung.enc.js', import.meta.url), `// Verschlüsselte Lösungen (AES-GCM). Erzeugt mit tools/verschluesseln.mjs\nexport const ENC = ${JSON.stringify({ salt: b(salt), iv: b(iv), data: b(data) })};\n`);
console.log('ok');
