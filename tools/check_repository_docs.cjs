'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const {latest_release: version} = JSON.parse(read('data/releases.json')).project;
const readme = read('README.md');
const about = read('docs/GITHUB-ABOUT.md');
const home = read('index.html').match(/<link rel="canonical" href="([^"]+)"/)?.[1];
assert.ok(home?.startsWith('https://') && home.endsWith('/'), 'canonical HTTPS homepage');
const summary = about.match(/^## About\s*\n([^\r\n]+)/m)?.[1]?.trim();
assert.ok(summary && summary.length <= 350 && summary.includes('Control Center ' + version + ' '), 'GitHub About template must name the catalog release');
assert.ok(about.includes(home), 'About homepage must be canonical');
assert.ok(readme.includes('**Release ' + version + ' ·'), 'README must name the catalog release');
const publicPaths = new Set();
for (const source of ['README.md', 'docs/GITHUB-ABOUT.md']) {
  for (const [,link] of read(source).matchAll(/\]\(([^)\s]+)\)/g)) {
    if (link.startsWith('#')) continue;
    if (link.startsWith(home)) {
      const target = link.slice(home.length);
      const [page] = target.split(/[?#]/);
      assert.ok(fs.statSync(path.join(root, page || 'index.html')).isFile(), link);
      publicPaths.add(target);
    } else if (!/^https?:\/\//.test(link)) {
      assert.doesNotMatch(link, /\.html(?:[#?]|$)/, 'Open HTML pages on the published site');
      assert.ok(fs.statSync(path.resolve(root, path.dirname(source), link.split('#')[0])).isFile(), link);
    }
  }
}
for (const dest of ['', 'configurator.html', '#downloads', '#api-panel', 'faq.html', 'changelog.html', '#support']) {
  assert.ok(publicPaths.has(dest), 'Missing website link: ' + (dest || 'homepage'));
}
console.log('PASS: release ' + version + ', GitHub About template, public links and local documentation.');
