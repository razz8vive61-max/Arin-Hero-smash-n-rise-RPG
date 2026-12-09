// Copies the web game from the repo root into www/ for Capacitor,
// and injects the native ads bridge (test mode for now).
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(__dirname, 'www');
const FILES = ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'privacy.html'];
const DIRS = ['models', 'tex'];

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(ROOT, f), path.join(WWW, f));
for (const d of DIRS) fs.cpSync(path.join(ROOT, d), path.join(WWW, d), { recursive: true });

// The service worker is for the web version only; the app ships its files inside.
let html = fs.readFileSync(path.join(WWW, 'index.html'), 'utf8');
html = html.replace(/navigator\.serviceWorker\.register\("sw\.js"\)/, 'Promise.resolve()');

const bridge = fs.readFileSync(path.join(__dirname, 'ads-bridge.js'), 'utf8');
if (!html.includes('</body>')) throw new Error('index.html has no </body>');
html = html.replace('</body>', '<script>\n' + bridge + '\n</script>\n</body>');
fs.writeFileSync(path.join(WWW, 'index.html'), html);
console.log('www ready');
