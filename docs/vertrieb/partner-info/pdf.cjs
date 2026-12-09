const { chromium } = require('/root/.npm/_npx/257a462f87570f9c/node_modules/playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2] + '/index.html', { waitUntil: 'networkidle' });
  await p.pdf({ path: process.argv[3], format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.setViewportSize({ width: 794, height: 1123 }); await p.screenshot({ path: process.argv[2] + '/preview.png' });
  console.log('Seiten-Höhe:', await p.evaluate(() => document.body.scrollHeight)); await b.close(); })();
