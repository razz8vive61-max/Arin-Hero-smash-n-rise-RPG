// Copies the web game from the repo root into www/ for Capacitor,
// and injects the native ads bridge.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(__dirname, 'www');
// The TEST app ships the test build (deneme.html); the Play Store app will ship index.html.
const GAME = process.env.ARIN_GAME || 'deneme.html';
// Real ads only when ARIN_ADS=live, and never in the test game.
const LIVE = process.env.ARIN_ADS === 'live';
if (LIVE && GAME !== 'index.html') throw new Error('real ads are only allowed in the Play Store build (index.html)');
const ADS = LIVE ? { live: true, units: {
  sandik: 'ca-app-pub-2629776957230544/5252877271',
  kenar: 'ca-app-pub-2629776957230544/5061305581'
} } : { live: false };
const FILES = ['manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'privacy.html'];
const DIRS = ['models', 'tex', 'ses', 'lib'];

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(ROOT, f), path.join(WWW, f));
for (const f of fs.readdirSync(path.join(__dirname, 'icons'))) fs.copyFileSync(path.join(__dirname, 'icons', f), path.join(WWW, f));
fs.copyFileSync(path.join(ROOT, GAME), path.join(WWW, 'index.html'));
// Heavy originals that the game no longer loads (it uses the light copies in models/m and models/z).
const SKIP = new Set(['n', 'p', 'arin.glb', 'clay.glb', 'salt.glb', 'guard.glb', 'urusa.glb', 'karakum.glb', 'tuz.glb', 'sazlik.glb', 'hayasa.glb'].map(f => path.join(ROOT, 'models', f)));
for (const d of DIRS) fs.cpSync(path.join(ROOT, d), path.join(WWW, d), { recursive: true, filter: f => !SKIP.has(f) && !/[\\/]models[\\/]w[\\/](bow\d|s_bow)\.glb$/.test(f) });

// The service worker is for the web version only; the app ships its files inside.
let html = fs.readFileSync(path.join(WWW, 'index.html'), 'utf8');
const swRe = /navigator\.serviceWorker\.register\("sw\.js"\)/;
if (!swRe.test(html)) throw new Error('service worker line not found');
html = html.replace(swRe, 'Promise.resolve()');

const bridge = fs.readFileSync(path.join(__dirname, 'ads-bridge.js'), 'utf8');
if (!html.includes('</body>')) throw new Error('index.html has no </body>');
const at = html.lastIndexOf('</body>');
// Forced update screen: only in the Play Store build, which knows its own versionCode.
const VC = parseInt(process.env.ARIN_VERSION_CODE || '0', 10);
const upd = GAME === 'index.html' && VC > 0
  ? 'window.__ARIN_VC=' + VC + ';\n' + fs.readFileSync(path.join(__dirname, 'update-check.js'), 'utf8') + '\n' : '';
// Real purchases: only in the Play Store build; the test game keeps its fake shop.
const pay = GAME === 'index.html' ? fs.readFileSync(path.join(__dirname, 'pay-bridge.js'), 'utf8') + '\n' : '';
html = html.slice(0, at) + '<script>\nwindow.__ARIN_ADS=' + JSON.stringify(ADS) + ';\n' + bridge + '\n' + pay + upd + '</script>\n' + html.slice(at);
fs.writeFileSync(path.join(WWW, 'index.html'), html);
console.log('www ready:', GAME, LIVE ? 'REAL ADS' : 'test ads', upd ? 'update check vc=' + VC : 'no update check', pay ? 'Play purchases' : 'no purchases');
