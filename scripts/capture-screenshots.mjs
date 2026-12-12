import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const URL = 'https://asociatie-studenti-sa.github.io/web-demo-hackstage/';
const OUT_DIR = path.resolve(process.cwd(), 'public', 'screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function clickOuter(page, textSub) {
  const btns = await page.$$('button.chip-btn, button.portal-tab');
  let target = null;
  for (const b of btns) {
    const t = await page.evaluate((el) => (el.innerText || '').trim().replace(/\s+/g, ' '), b);
    if (t === textSub || t.includes(textSub)) {
      target = b;
      break;
    }
  }
  if (!target) throw new Error(`Outer button not found: ${textSub}`);
  await target.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'center' }));
  await target.click();
  await sleep(900);
}

async function getMobileFrame(page) {
  const handle = await page.$('iframe[title="StageBuddy Mobile Preview"]');
  if (!handle) throw new Error('Mobile preview iframe not found');
  const frame = await handle.contentFrame();
  if (!frame) throw new Error('Mobile preview contentFrame unavailable');
  return { handle, frame };
}

async function clickInFrame(frame, matcher, { exact = false, index = 0 } = {}) {
  const info = await frame.evaluate(
    ({ matcherStr, exactMode, idx }) => {
      const candidates = [...document.querySelectorAll('button, [role="button"], a, div, span, p')]
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return false;
          const style = window.getComputedStyle(el);
          if (style.visibility === 'hidden' || style.display === 'none') return false;
          const txt = (el.innerText || '').trim().replace(/\s+/g, ' ');
          if (!txt) return false;
          return exactMode ? txt === matcherStr : txt.includes(matcherStr);
        })
        .sort((a, b) => {
          const al = (a.innerText || '').trim().length;
          const bl = (b.innerText || '').trim().length;
          if (al !== bl) return al - bl;
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.width * ra.height - rb.width * rb.height;
        });

      const el = candidates[idx];
      if (!el) return null;
      el.scrollIntoView({ block: 'center', inline: 'center' });
      el.click();
      return (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    },
    { matcherStr: matcher, exactMode: exact, idx: index }
  );
  if (!info) throw new Error(`In-frame target not found: ${matcher}`);
  await sleep(600);
  return info;
}

async function waitForInFrame(frame, textSub, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const found = await frame
      .evaluate((sub) => (document.body?.innerText || '').includes(sub), textSub)
      .catch(() => false);
    if (found) return true;
    await sleep(250);
  }
  throw new Error(`Timed out waiting for text in frame: ${textSub}`);
}

async function captureMobile(page, filename) {
  const { handle } = await getMobileFrame(page);
  await handle.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'center' }));
  await sleep(300);
  const outPath = path.join(OUT_DIR, filename);
  await handle.screenshot({ path: outPath });
  const stat = fs.statSync(outPath);
  console.log(`Captured ${filename} (${Math.round(stat.size / 1024)} KB)`);
}

async function captureStudioIframe(page, filename, expectedSub) {
  await sleep(1600);
  const iframes = await page.$$('iframe');
  let targetHandle = null;
  for (const h of iframes) {
    const box = await h.boundingBox();
    const visible = await h.evaluate((el) => {
      const s = window.getComputedStyle(el);
      return s.display !== 'none' && s.visibility !== 'hidden' && el.offsetParent !== null;
    });
    if (visible && box && box.width > 500 && box.height > 400) {
      const f = await h.contentFrame();
      if (f) {
        const txt = await f.evaluate(() => document.body?.innerText || '').catch(() => '');
        if (txt.length > 40) {
          targetHandle = h;
          await f
            .evaluate(() => {
              const roBtn = [...document.querySelectorAll('button')].find(
                (b) => (b.innerText || '').trim() === 'RO'
              );
              if (roBtn) roBtn.click();
            })
            .catch(() => {});
          await sleep(500);
          break;
        }
      }
    }
  }
  if (!targetHandle) {
    throw new Error(`No visible web console iframe found for ${filename} (${expectedSub})`);
  }
  await targetHandle.evaluate((el) => el.scrollIntoView({ block: 'start', inline: 'center' }));
  await sleep(350);
  const outPath = path.join(OUT_DIR, filename);
  await targetHandle.screenshot({ path: outPath });
  const stat = fs.statSync(outPath);
  console.log(`Captured ${filename} (${Math.round(stat.size / 1024)} KB)`);
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1150, deviceScaleFactor: 2 });
    await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
    await sleep(2000);

    // Ensure 1:1 Scale (unscaled 390x844 phone frame)
    const scaleRes = await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button.chip-btn')].find((b) =>
        (b.innerText || '').includes('Fit Screen')
      );
      if (btn && btn.className.includes('active')) {
        btn.click();
        return 'switched to 1:1 Scale';
      }
      return 'already 1:1';
    });
    console.log('Scale mode:', scaleRes);
    await sleep(400);

    // 01: Acasa -> Feed (clip 1)
    let { frame } = await getMobileFrame(page);
    await waitForInFrame(frame, 'DEMO IOANA SQUAD');
    await captureMobile(page, '01-feed-1.png');

    // 02: Feed clip 2 (@vlad.vlogs)
    await frame.evaluate(() => {
      const scrollers = [...document.querySelectorAll('*')].filter((el) => {
        const s = window.getComputedStyle(el);
        return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 200;
      });
      if (scrollers[0]) scrollers[0].scrollTop = 844;
      else window.scrollBy(0, 844);
    });
    await sleep(700);
    await captureMobile(page, '02-feed-2.png');

    // 03: Creează clip -> Template-uri
    await clickInFrame(frame, 'Creează clip', { exact: true });
    await waitForInFrame(frame, 'Template-uri');
    await captureMobile(page, '03-create-templates.png');

    // 04: Viewfinder Simulator
    await clickInFrame(frame, 'Generează clip');
    await waitForInFrame(frame, 'VIEWFINDER SIMULATOR');
    await captureMobile(page, '04-create-viewfinder.png');

    // 05: Exportă Clipul modal via Acasă -> Creează clip -> Încarcă clip
    await clickOuter(page, 'Acasă');
    ({ frame } = await getMobileFrame(page));
    await clickInFrame(frame, 'Creează clip', { exact: true });
    await waitForInFrame(frame, 'Încarcă clip');
    await clickInFrame(frame, 'Încarcă clip');
    await waitForInFrame(frame, 'Exportă Clipul', 12000);
    await sleep(400);
    await captureMobile(page, '05-create-export.png');

    // 06: Hartă default + Main Stage route
    await clickOuter(page, 'Hartă');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Explorat');
    await clickInFrame(frame, 'Main Stage', { exact: true });
    await captureMobile(page, '06-map-default.png');

    // 07: Hartă Storm Mode ON
    await clickInFrame(frame, 'Storm Mode');
    await waitForInFrame(frame, 'ALERTĂ FURTUNĂ');
    await captureMobile(page, '07-map-storm.png');

    // 08: Prieteni modal (click Prieteni button inside Hartă header)
    await clickInFrame(frame, 'Prieteni', { exact: true });
    await waitForInFrame(frame, 'Locația mea pe hartă');
    await captureMobile(page, '08-friends.png');

    // 09: Pe scenă
    await clickOuter(page, 'Pe scenă');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'ALBERT NBN');
    await captureMobile(page, '09-stage-live.png');

    // 10: Light show modal (toggle Gentle Glow so it shows luminous stage glow instead of dark strobe off-frame)
    await clickInFrame(frame, 'Light show');
    await waitForInFrame(frame, '2,5 Hz');
    await clickInFrame(frame, 'Gentle Glow');
    await sleep(300);
    await captureMobile(page, '10-stage-lightshow.png');

    // 11: Live Stream modal
    await clickOuter(page, 'Acasă');
    await clickOuter(page, 'Pe scenă');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Camera scenă');
    await clickInFrame(frame, 'Camera scenă');
    await waitForInFrame(frame, 'CAM STAGE');
    await captureMobile(page, '11-stage-livestream.png');

    // 12: Clasament overview
    await clickOuter(page, 'Clasament');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Exploratori Hartă');
    await captureMobile(page, '12-leaderboard-overview.png');

    // 13: Clasament detail
    await clickInFrame(frame, 'StageBuddy');
    await waitForInFrame(frame, 'Top Clipuri');
    await captureMobile(page, '13-leaderboard-detail.png');

    // 14: Mâncare menu
    await clickOuter(page, 'Mâncare');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Dragon Wok');
    await captureMobile(page, '14-food-menu.png');

    // 15: Food checkout (add Tăiței wok cu legume -> Comandă -> Brățară Cashless)
    await frame.click('button[aria-label="Tăiței wok cu legume +"]');
    await waitForInFrame(frame, 'Comandă');
    await clickInFrame(frame, 'Comandă');
    await waitForInFrame(frame, 'Brățară Cashless');
    await clickInFrame(frame, 'Brățară Cashless');
    await captureMobile(page, '15-food-checkout.png');

    // 16: Food Pickup QR #408
    await clickInFrame(frame, 'PLĂTEȘTE');
    await waitForInFrame(frame, '#408');
    await captureMobile(page, '16-food-qr.png');

    // 18: Colaborări list
    await clickOuter(page, 'Colaborări');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Conectează YouTube');
    await captureMobile(page, '18-collabs-list.png');

    // 19: Colaborări Offer Detail modal
    await clickInFrame(frame, 'Vezi detalii', { index: 0 });
    await waitForInFrame(frame, 'Escrow & Verificare Vision');
    await captureMobile(page, '19-collabs-detail.png');

    // 20: Notificări modal (click Deschide Notificări inside frame)
    await clickOuter(page, 'Acasă');
    ({ frame } = await getMobileFrame(page));
    await frame.click('button[aria-label="Deschide Notificări"]');
    await waitForInFrame(frame, 'Marchează citite');
    await captureMobile(page, '20-notifications.png');

    // 21: Setări Plum Editorial
    await clickOuter(page, 'Acasă');
    ({ frame } = await getMobileFrame(page));
    await frame.click('button[aria-label="Deschide Setări"]');
    await waitForInFrame(frame, 'Plum Editorial');
    await captureMobile(page, '21-settings-plum.png');

    // 22: Setări Night OLED
    await clickInFrame(frame, 'Temă');
    await waitForInFrame(frame, 'Night OLED');
    await clickInFrame(frame, 'Night OLED');
    await sleep(500);
    await captureMobile(page, '22-settings-oled.png');

    // 23: Setări Sunlight Mode
    await clickInFrame(frame, 'Temă');
    await waitForInFrame(frame, 'Sunlight Mode');
    await clickInFrame(frame, 'Sunlight Mode');
    await sleep(500);
    await captureMobile(page, '23-settings-sunlight.png');

    // Reset theme back to Plum Editorial cleanly
    await clickInFrame(frame, 'Temă');
    await waitForInFrame(frame, 'Plum Editorial');
    await clickInFrame(frame, 'Plum Editorial');

    // 17: Vendor KDS (switches role to wbt_ops & reloads iframe)
    await clickOuter(page, 'Vendor KDS');
    await sleep(2000);
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Manual #408', 10000);
    await captureMobile(page, '17-vendor-kds.png');

    // 24: WBT Studio (/studio)
    await clickOuter(page, 'WBT Studio');
    await captureStudioIframe(page, '24-wbt-studio.png', 'WBT Studio');

    // 25: Judge Mirror (/demo)
    await clickOuter(page, 'Judge Mirror');
    await captureStudioIframe(page, '25-judge-mirror.png', 'Judge Mirror');

    // 26: Ops Console (/ops)
    await clickOuter(page, 'Ops Console');
    await captureStudioIframe(page, '26-ops-console.png', 'Ops Console');

    console.log('All 26 screenshots captured successfully!');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('CAPTURE FAILED:', err);
  process.exit(1);
});
