const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs/promises'),{pathToFileURL}=require('node:url');const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const tests=[
{name:"memory-constellation",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Star • Kakeru'}).press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Star • Kakeru');await page.locator('#save').click();await page.getByRole('button',{name:'Crescent • Koharu'}).click();await page.locator('#date').fill('2026-07-01');await page.locator('#save').click();assert.match(await page.locator('#timeline .memory').first().textContent(),/2026-07-01/);await page.locator('#filter').selectOption('Star');assert.equal(await page.locator('#summary').textContent(),'1 SHOWN · 2 PINNED');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1 SHOWN · 1 PINNED');}},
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
{name:"club-badges",run:async(page,downloadFile)=>{await page.locator('#assign').click();await page.locator('#name').selectOption('Koharu');await page.locator('#badge').selectOption('Music');await page.locator('#assign').click();assert.match(await page.locator('#summary').textContent(),/Art: 1.*Music: 1/);}},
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
(async()=>{const browser=await chromium.launch({headless:true});let failures=[];try{for(const {name,run} of tests){if(process.env.TEST_ONLY&&!process.env.TEST_ONLY.split(',').includes(name))continue;for(const width of [930,390,320]){let page;try{page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(pathToFileURL(path.resolve(__dirname,'../'+name+'/index.html')).href);assert.equal(await page.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth>0}),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'horizontal overflow at '+width);const downloadFile=async(button,filename)=>{const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);assert.equal(dl.suggestedFilename(),filename);return fs.readFile(await dl.path(),'utf8')};await run(page,downloadFile);assert.deepEqual(errors,[]);await page.screenshot({path:'/tmp/loveunseen-'+name+'-'+width+'.png',fullPage:true});console.log(name,'PASS',width)}catch(e){console.error(name,width,e);failures.push(name+' '+width)}finally{await page?.close()}}}}finally{await browser.close()}if(failures.length){console.error('FAILED:',failures.join(', '));process.exitCode=1}else console.log('Every requested component passed.');})().catch(e=>{console.error(e);process.exitCode=1});
