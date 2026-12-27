'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '1bc455e7509baf075df9ff353b51acbba36c6608';
const TESTS_SHA256 = '577b3bbe2600ef4dc2155219857671095ee42ec419418ea613ae520e06694779';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/love-unseen-fan-ui';
const HELD = ["memory-constellation"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.LOVE_UNSEEN_SOURCE
  ? path.resolve(process.env.LOVE_UNSEEN_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.LOVE_UNSEEN_AUDIT
  ? path.resolve(process.env.LOVE_UNSEEN_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '8b69ebdc0ebd76d2f2a1692c5c8c58b845de3c11e8b5d2d6fa1819a3b5d909a7');
  // Static reviewed copy of only the 24 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"invitation-rsvp",run:async(page,downloadFile)=>{await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'1 ATTENDING');await page.locator('#reply').selectOption('No');await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'0 ATTENDING');}},
{name:"meeting-slip",run:async(page,downloadFile)=>{
  assert.equal(await page.locator('#overlap').textContent(),'30 min overlap');
  await page.locator('#c').fill('19:00');
  assert.equal(await page.locator('#overlap').textContent(),'0 min overlap');
  const row = i => page.locator('#bars .paper').nth(i);
  assert.equal(await row(0).textContent(),'Window 1 · 90 min');
  assert.equal(await row(1).textContent(),'Window 2 · 0 min');
  await page.locator('#c').fill('18:00');
  for (const [selector, original, affected, other] of [
    ['#a','17:00',0,'Window 2 · 60 min'],
    ['#b','18:30',0,'Window 2 · 60 min'],
    ['#c','18:00',1,'Window 1 · 90 min'],
    ['#d','19:00',1,'Window 1 · 90 min']
  ]) {
    await page.locator(selector).fill('');
    assert.equal(await page.locator('#overlap').textContent(),'Check windows');
    assert.equal(await row(affected).textContent(),'Window '+(affected+1)+' · unavailable');
    assert.equal(await row(1-affected).textContent(),other);
    await page.locator(selector).fill(original);
    assert.equal(await page.locator('#overlap').textContent(),'30 min overlap');
    assert.equal(await row(0).textContent(),'Window 1 · 90 min');
    assert.equal(await row(1).textContent(),'Window 2 · 60 min');
  }
  await page.locator('#a').fill('');
  await page.locator('#d').fill('');
  assert.equal(await page.locator('#overlap').textContent(),'Check windows');
  assert.equal(await row(0).textContent(),'Window 1 · unavailable');
  assert.equal(await row(1).textContent(),'Window 2 · unavailable');
  await page.locator('#a').fill('17:00');
  await page.locator('#d').fill('19:00');
  await page.locator('#c').fill('18:30');
  assert.equal(await page.locator('#overlap').textContent(),'0 min overlap');
  assert.equal(await row(1).textContent(),'Window 2 · 30 min');
  await page.locator('#a').fill('20:00');
  assert.equal(await page.locator('#overlap').textContent(),'Check windows');
  assert.equal(await row(0).textContent(),'Window 1 · 0 min');
  await page.locator('#a').fill('17:00');
  await page.locator('#c').fill('18:00');
  assert.equal(await page.locator('#overlap').textContent(),'30 min overlap');
}},
{name:"conversation-deck",run:async(page,downloadFile)=>{await page.locator('#done').click();assert.equal(await page.locator('#summary').textContent(),'1/4 COMPLETE');await page.locator('#skip').click();assert.equal(await page.locator('#prompt').textContent(),'A favorite book?');}},
{name:"postcard-composer",run:async(page,downloadFile)=>{await page.locator('#message').fill('Hello moon');assert.equal(await page.locator('#body').textContent(),'Hello moon');assert.equal(await page.locator('#summary').textContent(),'10 CHARS');await page.locator('#shade').selectOption('#f3dce7');assert.equal(await page.locator('#postcard').evaluate(x=>x.style.background),'rgb(243, 220, 231)');}},
{name:"envelope-index",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#folder').selectOption('Friends');await page.locator('#title').fill('Tea time');await page.locator('#add').click();await page.locator('#view').selectOption('Friends');assert.equal(await page.locator('#summary').textContent(),'1 SLIPS');await page.getByRole('button',{name:'Delete Tea time'}).click();assert.equal(await page.locator('#summary').textContent(),'0 SLIPS');}},
{name:"texture-caption",run:async(page,downloadFile)=>{await page.locator('#motif').selectOption('Waves');await page.locator('#desc').fill('Wave card');assert.equal(await page.locator('#texture').getAttribute('aria-label'),'Waves decorative motif');assert.equal(await page.locator('#caption').textContent(),'Waves · Wave card');}},
{name:"moon-ornament",run:async(page,downloadFile)=>{await page.locator('#phase').selectOption('Crescent');await page.locator('#angle').fill('90');assert.equal(await page.locator('#summary').textContent(),'CRESCENT · 90°');assert.equal(await page.locator('#moon g').getAttribute('transform'),'rotate(90 120 90)');}},
{name:"constellation-drawing",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Star 2'}).click();await page.getByRole('button',{name:'Star 4'}).click();assert.equal(await page.locator('#sky polyline').getAttribute('points'),'65,30 155,40');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1 POINTS');}},
{name:"twilight-gradient",run:async(page,downloadFile)=>{await page.locator('#angle').fill('180');assert.match(await page.locator('#css').textContent(),/180deg/);await page.locator('#a').fill('#112233');assert.match(await page.locator('#css').textContent(),/#112233/);}},
{name:"lamp-proof",run:async(page,downloadFile)=>{await page.locator('#light').fill('255');assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#ink').selectOption('255');assert.equal(await page.locator('#ratio').textContent(),'1.00:1');}},
{name:"star-garland",run:async(page,downloadFile)=>{await page.locator('#count').fill('9');assert.equal(await page.locator('#garland span').count(),9);await page.locator('#pattern').selectOption('Star only');assert.equal(await page.locator('#garland span').last().textContent(),'★');}},
{name:"postcard-puzzle",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 8'}).click();assert.equal(await page.locator('#summary').textContent(),'SOLVED');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 MOVES');}},
{name:"club-badges",run:async(page,downloadFile)=>{await page.locator('#assign').click();await page.locator('#name').selectOption('Bea');await page.locator('#badge').selectOption('Music');await page.locator('#assign').click();assert.match(await page.locator('#summary').textContent(),/Art: 1.*Music: 1/);}},
{name:"study-blocks",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'30 MIN LEFT');await page.locator('#a').fill('90');assert.equal(await page.locator('#summary').textContent(),'30 MIN OVER');}},
{name:"cafe-seating",run:async(page,downloadFile)=>{await page.locator('#book').click();assert.equal(await page.locator('#summary').textContent(),'2 SEATS HELD');await page.locator('#size').fill('4');await page.locator('#book').click();assert.match(await page.locator('#status').textContent(),/cannot/);await page.getByRole('button',{name:'Release 0'}).click();assert.equal(await page.locator('#summary').textContent(),'0 SEATS HELD');}},
{name:"exhibit-layout",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'1 · Empty'}).click();await page.getByRole('button',{name:'3 · Empty'}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 STATIONS');assert.equal(await page.getByRole('button',{name:'3 · Prints'}).count(),1);}},
{name:"library-shelf",run:async(page,downloadFile)=>{await page.locator('#genre').selectOption('Art');assert.equal(await page.locator('#books .card').count(),2);await page.getByRole('button',{name:'Mark read Blue Night'}).click();await page.locator('#unread').check();assert.equal(await page.locator('#books .card').count(),1);}},
{name:"notebook-layout",run:async(page,downloadFile)=>{await page.locator('#width').fill('60');await page.locator('#spacing').fill('20');assert.equal(await page.locator('#summary').textContent(),'60% · 2.0 LINE');assert.equal(await page.locator('#page').evaluate(x=>x.style.width),'60%');}},
{name:"embossed-card",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Cell 1 blank'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'1 STAMPS');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 STAMPS');}},
{name:"envelope-fold",run:async(page,downloadFile)=>{await page.locator('#height').fill('80');await page.locator('#width').fill('200');assert.equal(await page.locator('#summary').textContent(),'200 × 100 · FLAP 80');
  const paper=page.locator('#paper');
  for(const [w,h,x] of [[200,80,30],[100,20,80],[220,90,20],[180,60,40]]) {
    await page.locator('#width').fill(String(w));
    await page.locator('#height').fill(String(h));
    assert.equal(await paper.locator('*').count(),2);
    assert.equal(await paper.locator('rect').getAttribute('x'),String(x));
    assert.equal(await paper.locator('rect').getAttribute('width'),String(w));
    assert.equal(await paper.locator('rect').getAttribute('height'),'100');
    assert.equal(await paper.locator('path').getAttribute('d'),'M'+x+' 65 L130 '+(65+h)+' L'+(x+w)+' 65 Z');
    assert.equal(await page.locator('#summary').textContent(),w+' × 100 · FLAP '+h);
  }
}},
{name:"ribbon-palette",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#ribbon').selectOption('Sky');await page.locator('#add').click();await page.getByRole('button',{name:'Move up 2'}).click();assert.match(await page.locator('#ribbons .row').first().textContent(),/Sky/);await page.locator('#undo').click();assert.match(await page.locator('#ribbons .row').first().textContent(),/Rose/);
  const rows=page.locator('#ribbons .row');
  const names=()=>rows.locator('.swatch').allTextContents();
  assert.deepEqual(await names(),['Rose','Sky']);
  assert.equal(await rows.first().getByRole('button').isDisabled(),true);
  await page.locator('#ribbon').selectOption('Rose');
  await page.locator('#add').click();
  await page.getByRole('button',{name:'Move up 3'}).click();
  assert.deepEqual(await names(),['Rose','Rose','Sky']);
  await page.getByRole('button',{name:'Move up 2'}).click();
  assert.deepEqual(await names(),['Rose','Rose','Sky']);
  for(const expected of [['Rose','Rose','Sky'],['Rose','Sky','Rose'],['Rose','Sky'],['Rose'],[]]) {
    await page.locator('#undo').click();
    assert.deepEqual(await names(),expected);
    assert.equal(await page.locator('#summary').textContent(),expected.length+' RIBBONS');
  }
  assert.equal(await page.locator('#undo').isDisabled(),true);
  assert.equal(await page.locator('#ribbon').inputValue(),'Rose');
}},
{name:"sky-tile-mosaic",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 empty'}).click();await page.locator('#shade').selectOption('Rose');await page.getByRole('button',{name:'Tile 2 empty'}).click();assert.match(await page.locator('#summary').textContent(),/Indigo: 1.*Rose: 1/);await page.locator('#clear').click();assert.match(await page.locator('#summary').textContent(),/Indigo: 0.*Rose: 0/);
  const tiles=page.locator('#mosaic button');
  assert.equal(await tiles.count(),12);
  assert.equal(await page.locator('#shade').inputValue(),'Rose');
  await page.getByRole('button',{name:'Tile 1 empty'}).press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Tile 1 Rose');
  await page.locator('#shade').selectOption('Pearl');
  await page.getByRole('button',{name:'Tile 1 Rose'}).press('Space');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Tile 1 Pearl');
  assert.equal(await page.locator('#summary').textContent(),'Indigo: 0 / Rose: 0 / Pearl: 1');
  await page.getByRole('button',{name:'Tile 1 Pearl'}).press('Enter');
  assert.equal(await page.locator('#summary').textContent(),'Indigo: 0 / Rose: 0 / Pearl: 1');
  for(let i=1;i<12;i++) await tiles.nth(i).click();
  assert.equal(await page.locator('#summary').textContent(),'Indigo: 0 / Rose: 0 / Pearl: 12');
  await page.locator('#shade').selectOption('Indigo');
  await tiles.first().click();
  assert.equal(await page.locator('#summary').textContent(),'Indigo: 1 / Rose: 0 / Pearl: 11');
  await page.locator('#clear').click();
  assert.equal(await tiles.count(),12);
  assert.equal(await page.locator('#shade').inputValue(),'Indigo');
  assert.equal(await page.locator('#summary').textContent(),'Indigo: 0 / Rose: 0 / Pearl: 0');
}},
{name:"border-proof",run:async(page,downloadFile)=>{await page.locator('#width').fill('8');await page.locator('#style').selectOption('double');assert.equal(await page.locator('#summary').textContent(),'8 PX · DOUBLE');assert.equal(await page.locator('#proof').evaluate(x=>x.style.borderStyle),'double');
  const proof=page.locator('#proof');
  await page.locator('#color').fill('#465d93');
  assert.equal(await page.locator('#summary').textContent(),'8 PX · DOUBLE');
  assert.equal(await proof.evaluate(x=>getComputedStyle(x).borderTopColor),'rgb(70, 93, 147)');
  for(const [w,s,c,rgb] of [[1,'dashed','#465d93','rgb(70, 93, 147)'],[12,'solid','#000000','rgb(0, 0, 0)']]) {
    await page.locator('#width').fill(String(w));
    await page.locator('#style').selectOption(s);
    await page.locator('#color').fill(c);
    assert.equal(await page.locator('#summary').textContent(),w+' PX · '+s.toUpperCase());
    assert.deepEqual(await proof.evaluate(x=>[x.style.borderTopWidth,x.style.borderTopStyle,getComputedStyle(x).borderTopColor]),[w+'px',s,rgb]);
  }
}},
{name:"picnic-checklist",run:async(page,downloadFile)=>{await page.getByRole('checkbox',{name:'Tea cups'}).check();assert.equal(await page.locator('#summary').textContent(),'1/3 READY');await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1/4 READY');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 READY');
  const labels=page.locator('#items label');
  const meter=page.locator('#progress');
  const counts=()=>meter.evaluate(x=>[Number(x.getAttribute('value')),Number(x.getAttribute('max'))]);
  assert.equal(await labels.count(),4);
  assert.deepEqual(await counts(),[0,4]);
  await page.locator('#item').fill('   ');
  await page.locator('#add').click();
  assert.equal(await labels.count(),4);
  await page.getByRole('checkbox',{name:'Tea cups'}).check();
  await page.locator('#item').fill('  Postcards  ');
  await page.locator('#add').click();
  assert.equal(await labels.count(),5);
  assert.equal(await page.locator('#item').inputValue(),'  Postcards  ');
  assert.equal(await page.getByRole('checkbox',{name:'Postcards',exact:true}).count(),2);
  await page.getByRole('checkbox',{name:'Postcards',exact:true}).last().check();
  assert.equal(await page.getByRole('checkbox',{name:'Postcards',exact:true}).first().isChecked(),false);
  assert.deepEqual(await counts(),[2,5]);
  await page.locator('#item').fill('<paper>');
  await page.locator('#add').click();
  assert.equal(await labels.last().locator('span').textContent(),'<paper>');
  assert.equal(await labels.last().locator('span *').count(),0);
  assert.deepEqual(await counts(),[2,6]);
  await page.locator('#reset').click();
  assert.equal(await labels.count(),6);
  assert.equal(await page.locator('#summary').textContent(),'0/6 READY');
  assert.deepEqual(await counts(),[0,6]);
  assert.equal(await page.locator('#items input:checked').count(),0);
}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split(/\n(?=\{name:")/);
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{[\s\S]*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,24);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    let expected=reviewed.get(t.name);
    if(t.name==='club-badges'){
      // Host-owned second roster option becomes Bea; every other operation
      // and assertion is byte-identical to the original reviewed function.
      const target=/#name'\)\.selectOption\('[^']+'\)/g;
      assert.equal((expected.match(target)||[]).length,1);
      expected=expected.replace(target,"#name').selectOption('Bea')");
    }
    assert.equal(t.run.toString(),expected,'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  // Neutral sample names preserve option order and distinct identity without
  // using franchise names in the private installed test. Only these two
  // host-owned selects are rewritten. Public packages never contain HTML.
  const neutralSelect=slug==='club-badges'?'name':slug==='invitation-rsvp'?'friend':null;
  if(neutralSelect){
    const selectPattern=new RegExp('(<select id="'+neutralSelect+'">)([\\s\\S]*?)(</select>)','g');
    assert.equal((html.match(selectPattern)||[]).length,1);
    html=html.replace(selectPattern,(_,start,options,end)=>{
      let index=0;
      const names=['Ada','Bea','Cai','Dee'];
      const rewritten=options.replace(/<option>[^<]+<\/option>/g,()=>{
        assert.ok(index<names.length);
        return '<option>'+names[index++]+'</option>';
      });
      assert.equal(index,names.length);
      return start+rewritten+end;
    });
  }
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/love-unseen-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/loveunseen-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'love-unseen-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,24);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'loveunseen-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-love-unseen-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.LOVE_UNSEEN_MODE, archiveRoot = process.env.LOVE_UNSEEN_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set LOVE_UNSEEN_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set LOVE_UNSEEN_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'love-unseen-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          // Original Postcard test already checks local preview text/count and
          // paper color; no original eligible test downloads any file.
          const downloadFile=async()=>{assert.fail('Exports are outside this installed behavioral gate');};
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

