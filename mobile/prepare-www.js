// Copies the web game from the repo root into www/ for Capacitor,
// and injects the native ads bridge (test mode for now).
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(__dirname, 'www');
// The TEST app ships the test build (deneme.html); the Play Store app will ship index.html.
const GAME = process.env.ARIN_GAME || 'deneme.html';
const FILES = ['manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'privacy.html'];
const DIRS = ['models', 'tex'];

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(ROOT, f), path.join(WWW, f));
fs.copyFileSync(path.join(ROOT, GAME), path.join(WWW, 'index.html'));
for (const d of DIRS) fs.cpSync(path.join(ROOT, d), path.join(WWW, d), { recursive: true });

// The service worker is for the web version only; the app ships its files inside.
let html = fs.readFileSync(path.join(WWW, 'index.html'), 'utf8');
const swRe = /navigator\.serviceWorker\.register\("sw\.js"\)/;
if (!swRe.test(html)) throw new Error('service worker line not found');
html = html.replace(swRe, 'Promise.resolve()');

const bridge = fs.readFileSync(path.join(__dirname, 'ads-bridge.js'), 'utf8');
if (!html.includes('</body>')) throw new Error('index.html has no </body>');
const at = html.lastIndexOf('</body>');
html = html.slice(0, at) + '<script>\n' + bridge + '\n</script>\n' + html.slice(at);
fs.writeFileSync(path.join(WWW, 'index.html'), html);
console.log('www ready');
