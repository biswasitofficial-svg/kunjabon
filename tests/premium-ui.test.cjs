const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('all customer pages load the shared premium stylesheet after legacy styles', () => {
  const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
  assert.equal(pages.length, 21);
  for (const page of pages) {
    const html = read(page);
    const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1].split('?')[0]);
    assert.equal(links.at(-1), 'premium.css', page);
    assert.equal(links.filter(name => name === 'premium.css').length, 1, page);
    assert.ok(links.includes('sections.css'), page);
  }
  assert.match(read('scripts/build-static.cjs'), /'premium\.css'/);
});
test('premium layer preserves bilingual, screen-size and viewing-preference styling', () => {
  const css = read('premium.css');
  assert.match(css, /#183d2b/i);
  assert.match(css, /#f2e9d8/i);
  assert.match(css, /Noto Serif Bengali/);
  assert.match(css, /DM Serif Display/);
  assert.match(css, /max-width: 700px/);
  assert.match(css, /max-height: 690px/);
  assert.match(css, /data-background="simple"/);
  assert.match(css, /data-motion="reduce"/);
  assert.doesNotMatch(css, /https?:\/\//, 'no new remote assets or services');
});
