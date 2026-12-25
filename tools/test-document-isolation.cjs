const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
// Only serve the local illustrated demo routes needed by the gallery and its chapters.
const slugs = [
  'memory-constellation', 'invitation-rsvp', 'meeting-slip', 'conversation-deck',
  'postcard-composer', 'envelope-index', 'texture-caption', 'moon-ornament',
  'constellation-drawing', 'twilight-gradient', 'lamp-proof', 'star-garland',
  'postcard-puzzle', 'club-badges', 'study-blocks', 'cafe-seating', 'exhibit-layout',
  'library-shelf', 'notebook-layout', 'embossed-card', 'envelope-fold',
  'ribbon-palette', 'sky-tile-mosaic', 'border-proof', 'picnic-checklist'
];
const routes = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/gallery.css', 'gallery.css'],
  ['/gallery.js', 'gallery.js'],
  ['/art/diary-cover.webp', 'art/diary-cover.webp']
]);
for (const slug of slugs) {
  routes.set('/' + slug + '/', slug + '/index.html');
  for (const file of ['index.html', slug + '.css', slug + '.js', 'assets/' + slug + '.webp']) {
    routes.set('/' + slug + '/' + file, slug + '/' + file);
  }
}
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp'
};
function makeServer() {
  return http.createServer((req, res) => {
    const relative = routes.get(req.url);
    if (req.method !== 'GET' || !relative) {
      res.writeHead(404).end();
      return;
    }
    try {
      const target = path.join(root, relative);
      const bytes = fs.readFileSync(target);
      res.writeHead(200, { 'Content-Type': contentTypes[path.extname(target)] });
      res.end(bytes);
    } catch {
      res.writeHead(404).end();
    }
  });
}
function observe(page, errors) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
}
async function summary(doc, expected) {
  await doc.getByText(expected, { exact: true }).waitFor();
  assert.equal(await doc.locator('#summary').textContent(), expected);
}
async function choose(gallery, frame, name, slug, expected) {
  await gallery.getByRole('button', { name: 'Try ' + name, exact: true }).click();
  assert.equal(await gallery.locator('#preview-title').textContent(), name);
  assert.equal(await gallery.locator('#standalone').getAttribute('href'), slug + '/');
  assert.equal(await gallery.locator('#demo').getAttribute('src'), slug + '/index.html');
  // The parent title changes before the iframe does. Wait for the child heading and baseline.
  await frame.getByRole('heading', { name: name + '.', exact: true, level: 1 }).waitFor();
  await summary(frame, expected);
}
async function memory(gallery, standalone, frame, base) {
  await gallery.goto(base + '/');
  await frame.getByRole('heading', { name: 'Memory Constellation.', exact: true, level: 1 }).waitFor();
  await summary(frame, '0 SHOWN · 0 PINNED');
  await standalone.goto(base + '/memory-constellation/');
  await summary(standalone, '0 SHOWN · 0 PINNED');
  await standalone.locator('#note').fill('Standalone sample');
  await standalone.locator('#save').click();
  await summary(standalone, '1 SHOWN · 1 PINNED');
  assert.equal(await standalone.locator('#timeline p').textContent(), 'Standalone sample');
  await summary(frame, '0 SHOWN · 0 PINNED');
  assert.equal(await frame.locator('#timeline .memory').count(), 0);

  await frame.getByRole('button', { name: 'Star • Kakeru' }).press('Enter');
  await frame.locator('#note').fill('Gallery sample');
  await frame.locator('#save').click();
  await summary(frame, '1 SHOWN · 1 PINNED');
  assert.equal(await frame.locator('#timeline p').textContent(), 'Gallery sample');
  assert.equal(await standalone.locator('#timeline p').textContent(), 'Standalone sample');

  await choose(gallery, frame, 'Invitation RSVP', 'invitation-rsvp', '0 ATTENDING');
  await frame.locator('#save').click();
  await summary(frame, '1 ATTENDING');
  await choose(gallery, frame, 'Memory Constellation', 'memory-constellation', '0 SHOWN · 0 PINNED');
  assert.equal(await frame.locator('#timeline .memory').count(), 0);
  assert.equal(await frame.locator('#undo').isDisabled(), true);
  await summary(standalone, '1 SHOWN · 1 PINNED');
  assert.equal(await standalone.locator('#timeline p').textContent(), 'Standalone sample');
  await standalone.reload();
  await summary(standalone, '0 SHOWN · 0 PINNED');
  assert.equal(await standalone.locator('#timeline .memory').count(), 0);
}
async function rsvp(gallery, standalone, frame, base) {
  await choose(gallery, frame, 'Invitation RSVP', 'invitation-rsvp', '0 ATTENDING');
  assert.equal(await frame.locator('#list .card').count(), 0);
  await standalone.goto(base + '/invitation-rsvp/');
  await summary(standalone, '0 ATTENDING');
  await standalone.locator('#save').click();
  await summary(standalone, '1 ATTENDING');
  assert.deepEqual(await standalone.locator('#list .card').allTextContents(), ['Koharu · Yes']);
  await summary(frame, '0 ATTENDING');
  assert.equal(await frame.locator('#list .card').count(), 0);

  await frame.locator('#friend').selectOption('Kakeru');
  await frame.locator('#reply').selectOption('Maybe');
  await frame.locator('#save').click();
  assert.deepEqual(await frame.locator('#list .card').allTextContents(), ['Kakeru · Maybe']);
  await summary(frame, '0 ATTENDING');
  assert.deepEqual(await standalone.locator('#list .card').allTextContents(), ['Koharu · Yes']);
  await summary(standalone, '1 ATTENDING');

  await choose(gallery, frame, 'Picnic Checklist', 'picnic-checklist', '0/3 READY');
  await choose(gallery, frame, 'Invitation RSVP', 'invitation-rsvp', '0 ATTENDING');
  assert.equal(await frame.locator('#list .card').count(), 0);
  assert.deepEqual(await standalone.locator('#list .card').allTextContents(), ['Koharu · Yes']);
  await standalone.reload();
  await summary(standalone, '0 ATTENDING');
  assert.equal(await standalone.locator('#list .card').count(), 0);
}
async function picnic(gallery, standalone, frame, base) {
  const initial = ['Tea cups', 'Paper napkins', 'Blank notebook'];
  const names = doc => doc.locator('#items label span').allTextContents();
  await choose(gallery, frame, 'Picnic Checklist', 'picnic-checklist', '0/3 READY');
  await standalone.goto(base + '/picnic-checklist/');
  await summary(standalone, '0/3 READY');
  await frame.locator('#item').fill('Gallery picnic');
  await frame.locator('#add').click();
  await frame.getByRole('checkbox', { name: 'Gallery picnic', exact: true }).check();
  await summary(frame, '1/4 READY');
  assert.deepEqual(await names(frame), [...initial, 'Gallery picnic']);
  await summary(standalone, '0/3 READY');
  assert.deepEqual(await names(standalone), initial);
  await standalone.locator('#item').fill('Standalone picnic');
  await standalone.locator('#add').click();
  await standalone.getByRole('checkbox', { name: 'Tea cups', exact: true }).check();
  await summary(standalone, '1/4 READY');
  assert.deepEqual(await names(standalone), [...initial, 'Standalone picnic']);
  assert.deepEqual(await names(frame), [...initial, 'Gallery picnic']);
  assert.equal(await frame.getByRole('checkbox', { name: 'Tea cups', exact: true }).isChecked(), false);

  await choose(gallery, frame, 'Memory Constellation', 'memory-constellation', '0 SHOWN · 0 PINNED');
  await choose(gallery, frame, 'Picnic Checklist', 'picnic-checklist', '0/3 READY');
  assert.deepEqual(await names(frame), initial);
  assert.equal(await frame.locator('#items input:checked').count(), 0);
  await summary(standalone, '1/4 READY');
  assert.deepEqual(await names(standalone), [...initial, 'Standalone picnic']);
  await standalone.reload();
  await summary(standalone, '0/3 READY');
  assert.deepEqual(await names(standalone), initial);
}
async function run() {
  const server = makeServer();
  let browser;
  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const base = 'http://127.0.0.1:' + server.address().port;
    browser = await chromium.launch({ headless: true });
    for (const width of [930, 390, 320]) {
      // Each pair shares the browser context and origin, but not its document.
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      try {
        const gallery = await context.newPage();
        const standalone = await context.newPage();
        const frame = gallery.frameLocator('#demo');
        const errors = [];
        observe(gallery, errors);
        observe(standalone, errors);
        await memory(gallery, standalone, frame, base);
        await rsvp(gallery, standalone, frame, base);
        await picnic(gallery, standalone, frame, base);
        assert.deepEqual(errors, []);
        console.log('Love Unseen document isolation PASS', width);
      } finally {
        await context.close();
      }
    }
  } finally {
    if (browser) await browser.close();
    if (server.listening) await new Promise(resolve => server.close(resolve));
  }
}
run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
