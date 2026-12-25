'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(process.argv[2] || '.');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const base = 'https://brajesh31-dev.github.io/love-unseen-fan-ui/';
const title = 'Love Unseen Beneath the Clear Night Sky | 25 Unofficial UI Components';
const description = 'Explore 25 independent, unofficial twilight-journal UI controls for fictional correspondence, campus records, decorative sky studies and paper craft.';

const html = read('index.html');
const head = html.match(/<head>([^]*?)<\/head>/i)?.[1];
assert.ok(head, 'homepage must have a head');
// Keep patterns separate from literal expected values; URLs are never regular expressions.
const requireField = (pattern, value) => assert.deepEqual(head.match(pattern), [value], 'exact single homepage field: ' + value);
requireField(/<title>[^<]*<\/title>/gi, '<title>' + title + '</title>');
requireField(/<meta name="description" content="[^"]*">/gi, '<meta name="description" content="' + description + '">');
requireField(/<link rel="canonical" href="[^"]*">/gi, '<link rel="canonical" href="' + base + '">');
requireField(/<meta property="og:type" content="[^"]*">/gi, '<meta property="og:type" content="website">');
requireField(/<meta property="og:title" content="[^"]*">/gi, '<meta property="og:title" content="' + title + '">');
requireField(/<meta property="og:description" content="[^"]*">/gi, '<meta property="og:description" content="' + description + '">');
requireField(/<meta property="og:url" content="[^"]*">/gi, '<meta property="og:url" content="' + base + '">');
requireField(/<meta name="twitter:card" content="[^"]*">/gi, '<meta name="twitter:card" content="summary">');
requireField(/<meta name="twitter:title" content="[^"]*">/gi, '<meta name="twitter:title" content="' + title + '">');
requireField(/<meta name="twitter:description" content="[^"]*">/gi, '<meta name="twitter:description" content="' + description + '">');
// Detect equivalent duplicates even if attribute order or quote style differs.
const parseTags = pattern => [...head.matchAll(pattern)].map(match =>
  Object.fromEntries([...match[0].matchAll(/([a-z][a-z0-9:_-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+))/gi)]
    .map(([, key, double, single, bare]) => [key.toLowerCase(), double ?? single ?? bare])));
const metas = parseTags(/<meta\b[^>]*>/gi);
const links = parseTags(/<link\b[^>]*>/gi);
for (const key of ['description', 'og:type', 'og:title', 'og:description', 'og:url', 'twitter:card', 'twitter:title', 'twitter:description']) {
  assert.equal(metas.filter(m => (m.name || m.property || '').toLowerCase() === key).length, 1, 'duplicate or missing metadata: ' + key);
}
assert.equal(links.filter(m => (m.rel || '').toLowerCase().split(/\s+/).includes('canonical')).length, 1, 'duplicate or missing canonical link');
assert.ok(!metas.some(m => /^(og:image|twitter:image)(:|$)/i.test(m.name || m.property || '')), 'social metadata must remain text-only');
assert.ok(!/<script\b/i.test(head), 'homepage head must not introduce scripts');

const gallery = read('gallery.js');
const chaptersJson = gallery.match(/const chapters=(\[\[[^]*?\]\]),q=/)?.[1];
assert.ok(chaptersJson, 'existing literal gallery catalog not found');
const chapters = JSON.parse(chaptersJson);
assert.equal(chapters.length, 25, 'all 25 current gallery chapters must be indexed');
const slugs = chapters.map(chapter => chapter[0]);
assert.equal(new Set(slugs).size, slugs.length, 'duplicate gallery chapter');
for (const slug of slugs) {
  assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'invalid chapter path');
  const standalone = read(slug + '/index.html');
  assert.match(standalone, /<title>[^<]+<\/title>/i, 'standalone title missing: ' + slug);
}

const urls = [base, ...slugs.map(slug => base + slug + '/')];
const expectedSitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') +
  '\n</urlset>\n';
assert.equal(read('sitemap.xml'), expectedSitemap, 'sitemap must contain exactly the homepage and 25 actual gallery routes in source order');
assert.equal(read('robots.txt'), 'User-agent: *\nAllow: /love-unseen-fan-ui/\nSitemap: ' + base + 'sitemap.xml\n', 'project-local robots and actual sitemap URL mismatch');
console.log('Search discovery contract PASS: 26 exact public URLs, text-only homepage metadata and standalone titles (' + root + ')');
