const { chromium } = require('/root/.npm/_npx/257a462f87570f9c/node_modules/playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.goto('file://' + process.argv[2] + '/index.html', { waitUntil: 'networkidle' });
  console.log(await p.evaluate(() => { const f = document.querySelector('.foot').getBoundingClientRect(); const body = document.querySelector('.body');
    return { inhaltEnde: Math.round(body.lastElementChild.getBoundingClientRect().bottom), fussStart: Math.round(f.top), fussEnde: Math.round(f.bottom), seite: 1123 }; }));
  await b.close(); })();
