const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const pages = [
  'index','products','inbox','about','food','clothing','crafts','gifts',
  'chocolates','woven-baskets','patali-gur','hoodie','nakshi-kantha',
  'sari-flowers','folk-coasters','nakshi-notebook','clay-decor',
  'story','recipes','checkout','settings','offline'
];

test('all HTML pages enable viewport-fit=cover for mobile safe areas', () => {
  for (const name of pages) {
    const html = fs.readFileSync(path.join(root, name + '.html'), 'utf8');
    assert.match(html, /<meta\s+name="viewport"\s+content="[^"]*viewport-fit=cover[^"]*"/i, name);
    assert.ok(!/\son(click|change|submit|load|error)=/i.test(html), name + ' inline handler');
  }
});

test('all storefront pages link manifest, apple touch icon, and preload Bengali font', () => {
  for (const name of pages.filter(p => p !== 'offline')) {
    const html = fs.readFileSync(path.join(root, name + '.html'), 'utf8');
    assert.ok(html.includes('href="manifest.webmanifest"'), name + ' manifest');
    assert.ok(html.includes('href="assets/apple-touch-icon.png"'), name + ' apple-touch-icon');
    assert.ok(html.includes('noto-sans-bengali-bengali-wght-normal.woff2'), name + ' font preload');
  }
});

test('manifest.webmanifest is valid and all referenced icons exist', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#183D2B');
  assert.ok(manifest.icons.some(i => i.purpose === 'maskable'), 'maskable icon required');
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), 'missing icon: ' + icon.src);
  }
});

test('vercel.json includes CSP, HSTS, frame protection, and proper PWA caching', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const allHeaders = cfg.headers.find(h => h.source === '/(.*)').headers;
  const map = Object.fromEntries(allHeaders.map(h => [h.key, h.value]));
  assert.ok(map['Content-Security-Policy']?.includes("script-src 'self'"));
  assert.ok(map['Strict-Transport-Security']);
  assert.equal(map['X-Frame-Options'], 'DENY');
  const swRule = cfg.headers.find(h => h.source === '/sw.js');
  assert.ok(swRule?.headers.some(h => h.key === 'Cache-Control' && h.value.includes('no-cache')));
  const fontRule = cfg.headers.find(h => h.source.includes('woff2'));
  assert.ok(fontRule?.headers.some(h => h.key === 'Cache-Control' && h.value.includes('immutable')));
});

test('low-end mobile performance rules and service worker are wired up', () => {
  const css = fs.readFileSync(path.join(root, 'sections.css'), 'utf8');
  assert.ok(css.includes('backdrop-filter:none!important'));
  assert.ok(css.includes('touch-action:manipulation'));
  assert.ok(css.includes('content-visibility:auto'));
  assert.ok(fs.existsSync(path.join(root, 'sw.js')));
  assert.ok(fs.readFileSync(path.join(root, 'script.js'), 'utf8').includes("serviceWorker.register('/sw.js')"));
});
