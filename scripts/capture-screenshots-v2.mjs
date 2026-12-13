import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const URL = 'https://asociatie-studenti-sa.github.io/web-demo-hackstage/';
const OUT_DIR = path.resolve(process.cwd(), 'public', 'screenshots-v2');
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
  await sleep(950);
}

async function getMobileFrame(page) {
  const handle = await page.$('iframe[title="StageBuddy Mobile Preview"]');
  if (!handle) throw new Error('Mobile preview iframe not found');
  const frame = await handle.contentFrame();
  if (!frame) throw new Error('Mobile preview contentFrame unavailable');
  return { handle, frame };
}

async function getStudioFrame(page) {
  await sleep(1400);
  const iframes = await page.$$('iframe');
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
          await f
            .evaluate(() => {
              const roBtn = [...document.querySelectorAll('button')].find(
                (b) => (b.innerText || '').trim() === 'RO'
              );
              if (roBtn) roBtn.click();
            })
            .catch(() => {});
          await sleep(450);
          return { handle: h, frame: f };
        }
      }
    }
  }
  throw new Error('No visible StageBuddy Studio Web iframe found');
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

async function scrollMobileContainer(frame, y) {
  await frame.evaluate((scrollY) => {
    const scrollers = [...document.querySelectorAll('*')].filter((el) => {
      const s = window.getComputedStyle(el);
      return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 100;
    });
    if (scrollers[0]) scrollers[0].scrollTop = scrollY;
    else window.scrollTo(0, scrollY);
  }, y);
  await sleep(600);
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

async function captureDesktopHandle(handle, filename) {
  await handle.evaluate((el) => el.scrollIntoView({ block: 'start', inline: 'center' }));
  await sleep(350);
  const outPath = path.join(OUT_DIR, filename);
  await handle.screenshot({ path: outPath });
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
    await sleep(2200);

    // Ensure 1:1 Scale on mobile phone frame
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button.chip-btn')].find((b) =>
        (b.innerText || '').includes('Fit Screen')
      );
      if (btn && btn.className.includes('active')) btn.click();
    });
    await sleep(400);

    // --- SCENE 2: Feed & AI Clip Creator ---
    let { frame } = await getMobileFrame(page);
    await waitForInFrame(frame, 'DEMO IOANA SQUAD');
    await captureMobile(page, '01-feed.png');

    await clickInFrame(frame, 'Creează clip', { exact: true });
    await waitForInFrame(frame, 'Template-uri');
    await captureMobile(page, '02-create-trends.png');

    await scrollMobileContainer(frame, 360);
    await captureMobile(page, '03-create-scroll.png');

    await scrollMobileContainer(frame, 0);
    await clickInFrame(frame, 'Încarcă clip', { index: 0 });
    await waitForInFrame(frame, 'Exportă Clipul', 12000);
    await sleep(350);
    await captureMobile(page, '04-create-export.png');

    // --- SCENE 3: Clasament ---
    await clickOuter(page, 'Clasament');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Instagram');
    await captureMobile(page, '05-rank-azi.png');

    await clickInFrame(frame, 'Săptămâna', { exact: true });
    await scrollMobileContainer(frame, 340);
    await captureMobile(page, '06-rank-scroll.png');

    // --- SCENE 4: Colaborări (Real Brands, NO old DSA warning) ---
    await clickOuter(page, 'Colaborări');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Conectează YouTube');
    // Verify 18+ demo ticket if the DSA prompt is present so real brand offers appear without the warning
    const hasDsa = await frame.evaluate(() => document.body.innerText.includes('Asociază biletul acum'));
    if (hasDsa) {
      await clickInFrame(frame, 'Asociază biletul acum');
      await sleep(400);
      const inputs = await frame.$$('input');
      if (inputs.length >= 2) {
        await inputs[0].click({ clickCount: 3 });
        await inputs[0].type('SB-GA-2026');
        await inputs[1].click({ clickCount: 3 });
        await inputs[1].type('2004-05-12');
        await clickInFrame(frame, 'Verifică').catch(() =>
          clickInFrame(frame, 'Asociază').catch(() => {})
        );
        await sleep(600);
      }
      // If still open, close modal or scroll past DSA banner
      const stillModal = await frame.evaluate(() => document.body.innerText.includes('Cod bilet'));
      if (stillModal) {
        await clickOuter(page, 'Colaborări');
        ({ frame } = await getMobileFrame(page));
      }
    }
    await scrollMobileContainer(frame, 290);
    await captureMobile(page, '07-collabs-brands.png');

    await scrollMobileContainer(frame, 520);
    await captureMobile(page, '08-collabs-scroll.png');

    await clickInFrame(frame, 'Detalii eligibilitate', { index: 0 }).catch(async () => {
      await clickInFrame(frame, 'Vezi detalii', { index: 0 });
    });
    // If Detalii eligibilitate only expanded inline, click Vezi detalii
    const hasModal = await frame.evaluate(() => document.body.innerText.includes('Escrow & Verificare Vision'));
    if (!hasModal) {
      await clickInFrame(frame, 'Vezi detalii', { index: 0 });
      await waitForInFrame(frame, 'Escrow & Verificare Vision');
    }
    await captureMobile(page, '09-collabs-detail.png');

    // --- SCENE 5: Scenă (Artist Stage) ---
    await clickOuter(page, 'Pe scenă');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'ALBERT NBN');
    await clickInFrame(frame, 'Apreciază setul').catch(() => {});
    await captureMobile(page, '10-stage-hero.png');

    await scrollMobileContainer(frame, 420);
    await waitForInFrame(frame, 'Camera scenă');
    await captureMobile(page, '11-stage-tracks-cams.png');

    await clickInFrame(frame, 'Camera scenă');
    await waitForInFrame(frame, 'CAM STAGE');
    await captureMobile(page, '12-stage-cam-modal.png');

    // --- SCENE 7: Hartă (Fog-of-War Unlock & Safety) ---
    await clickOuter(page, 'Hartă');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Explorat');
    await captureMobile(page, '18-map-fog-start.png');

    // Click D-pad Walk east + Walk north to unlock fog
    const clickDpad = async (aria) => {
      const btn = await frame.$(`button[aria-label="${aria}"]`);
      if (btn) {
        await btn.click();
        await sleep(320);
      }
    };
    await clickDpad('Walk east');
    await clickDpad('Walk east');
    await clickDpad('Walk north');
    await sleep(450);
    await captureMobile(page, '19-map-fog-step1.png');

    await clickDpad('Walk north');
    await clickDpad('Walk east');
    await clickDpad('Walk east');
    await clickDpad('Walk north');
    await sleep(450);
    await captureMobile(page, '20-map-fog-unlocked.png');

    await clickInFrame(frame, 'Storm Mode');
    await waitForInFrame(frame, 'ALERTĂ FURTUNĂ');
    await captureMobile(page, '21-map-storm.png');

    await clickInFrame(frame, 'Prieteni', { exact: true });
    await waitForInFrame(frame, 'Locația mea pe hartă');
    await captureMobile(page, '22-map-friends.png');

    // --- SCENE 8: Mâncare & Cashless QR ---
    await clickOuter(page, 'Mâncare');
    ({ frame } = await getMobileFrame(page));
    await waitForInFrame(frame, 'Oferte în festival');
    await captureMobile(page, '23-food-menu.png');

    const addBtn = await frame.$('button[aria-label$=" +"]');
    if (!addBtn) throw new Error('Food + add button not found');
    await addBtn.click();
    await sleep(500);
    await waitForInFrame(frame, 'Comandă');
    await clickInFrame(frame, 'Comandă');
    await waitForInFrame(frame, 'Brățară Cashless');
    await clickInFrame(frame, 'Brățară Cashless');
    await captureMobile(page, '24-food-checkout.png');

    await clickInFrame(frame, 'PLĂTEȘTE');
    await waitForInFrame(frame, '#408');
    await captureMobile(page, '25-food-qr.png');

    // --- SCENE 6: Light Show Creator (Desktop /lightshow at tight 1180px @2x for high legibility) ---
    await page.setViewport({ width: 1180, height: 1020, deviceScaleFactor: 2 });
    await clickOuter(page, 'Light Show Studio');
    let { handle: studioHandle, frame: studioFrame } = await getStudioFrame(page);
    await waitForInFrame(studioFrame, 'Rezoluție mulțime');
    await studioHandle.evaluate((el) => el.scrollIntoView({ block: 'start', inline: 'center' }));
    await sleep(300);

    const scrollToEditor = async () => {
      await studioFrame.evaluate(() => {
        const el = [...document.querySelectorAll('*')].find(
          (n) => (n.innerText || '').trim() === 'Stage Left (Vest)'
        );
        if (el) {
          const rect = el.getBoundingClientRect();
          window.scrollBy(0, rect.top - 32);
        }
      });
      await sleep(350);
    };

    // Set exact 'NBN' in Generator Litere / Text (clearing any existing value properly)
    const textInput = await studioFrame.$('input[placeholder*="NBN"]');
    if (textInput) {
      await textInput.click();
      await page.keyboard.down('Control');
      await page.keyboard.press('KeyA');
      await page.keyboard.up('Control');
      await page.keyboard.press('Backspace');
      await textInput.type('NBN');
      await sleep(250);
    }
    await clickInFrame(studioFrame, 'Aplică pe frame', { exact: true });
    await scrollToEditor();
    const sectorBtn =
      (await studioFrame.$('button[aria-label="Sector R3 C10"]')) ||
      (await studioFrame.$('button[aria-label="Sector R2 C4"]'));
    if (sectorBtn) {
      await sectorBtn.hover();
      await sleep(300);
    }
    await studioHandle.screenshot({ path: path.join(OUT_DIR, '13-ls-nbn-full.png') });
    console.log('Captured 13-ls-nbn-full.png');

    // Tight close-up of the LEFT column (24x10 NBN grid + Sector GPS selectat card)
    const closeupClip = await studioFrame.evaluate(() => {
      const stageHeader = [...document.querySelectorAll('*')].find(
        (n) => (n.innerText || '').trim() === 'Stage Left (Vest)'
      );
      const gpsBox = [...document.querySelectorAll('*')].find(
        (n) => (n.innerText || '').trim() === 'Sector GPS selectat'
      );
      if (!stageHeader || !gpsBox) return null;
      let gridCard = stageHeader;
      while (gridCard && gridCard.getBoundingClientRect().width < 420) {
        gridCard = gridCard.parentElement;
      }
      let gpsCard = gpsBox;
      while (gpsCard && gpsCard.getBoundingClientRect().height < 60) {
        gpsCard = gpsCard.parentElement;
      }
      const r1 = gridCard.getBoundingClientRect();
      const r2 = gpsCard.getBoundingClientRect();
      return {
        x: Math.max(0, Math.floor(Math.min(r1.left, r2.left) - 10)),
        y: Math.max(0, Math.floor(r1.top - 10)),
        width: Math.ceil(Math.max(r1.right, r2.right) - Math.min(r1.left, r2.left) + 20),
        height: Math.ceil(r2.bottom - r1.top + 20),
      };
    });

    if (closeupClip) {
      const iframeBox = await studioHandle.boundingBox();
      await page.screenshot({
        path: path.join(OUT_DIR, '14-ls-closeup-gps.png'),
        clip: {
          x: iframeBox.x + closeupClip.x,
          y: iframeBox.y + closeupClip.y,
          width: closeupClip.width,
          height: closeupClip.height,
        },
      });
      console.log('Captured 14-ls-closeup-gps.png (close-up GPS matrix)');
    } else {
      await studioHandle.screenshot({ path: path.join(OUT_DIR, '14-ls-closeup-gps.png') });
    }

    // 15: Animație Marquee (select Frame 3 to show scrolling NBN)
    await clickInFrame(studioFrame, 'Animație Marquee', { exact: true });
    await sleep(400);
    await clickInFrame(studioFrame, '3.').catch(() => {});
    await scrollToEditor();
    await studioHandle.screenshot({ path: path.join(OUT_DIR, '15-ls-marquee.png') });
    console.log('Captured 15-ls-marquee.png');

    // 16: Preset Heart (Inimă)
    await clickInFrame(studioFrame, 'Inimă');
    await scrollToEditor();
    await studioHandle.screenshot({ path: path.join(OUT_DIR, '16-ls-heart.png') });
    console.log('Captured 16-ls-heart.png');

    // 17: Restore NBN + enable Mod Gentle Glow (plafon 0,5 Hz) + Salvează & Sincronizează Live
    await clickInFrame(studioFrame, 'Aplică pe frame', { exact: true });
    await studioFrame.evaluate(() => {
      const lbl = [...document.querySelectorAll('label')].find((l) =>
        (l.innerText || '').includes('Mod Gentle Glow')
      );
      const cb = lbl?.querySelector('input[type="checkbox"]');
      if (cb && !cb.checked) cb.click();
    });
    await sleep(300);
    await clickInFrame(studioFrame, 'Salvează & Sincronizează Live');
    await waitForInFrame(studioFrame, 'Pattern salvat');
    await scrollToEditor();
    await studioHandle.screenshot({ path: path.join(OUT_DIR, '17-ls-gentle-sync.png') });
    console.log('Captured 17-ls-gentle-sync.png');

    // --- SCENE 9: Admin & Ops Consoles ---
    await clickOuter(page, 'Ops Console');
    ({ handle: studioHandle, frame: studioFrame } = await getStudioFrame(page));
    await waitForInFrame(studioFrame, 'Centru de comandă');
    await clickInFrame(studioFrame, 'Admin', { exact: true }).catch(() => {});
    await studioFrame.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
    await captureDesktopHandle(studioHandle, '26-ops-venue.png');

    await clickInFrame(studioFrame, 'Siguranță Alimentară', { exact: true });
    await studioFrame.evaluate(() => {
      const el = [...document.querySelectorAll('*')].find((n) =>
        (n.innerText || '').includes('Triaj Siguranță Alimentară')
      );
      if (el) el.scrollIntoView({ block: 'start', inline: 'nearest' });
    });
    await sleep(400);
    await captureDesktopHandle(studioHandle, '27-ops-food.png');

    await clickInFrame(studioFrame, 'Escrow & Vision', { exact: true });
    await studioFrame.evaluate(() => {
      const el = [...document.querySelectorAll('*')].find((n) =>
        (n.innerText || '').includes('Registru Audit Escrow')
      );
      if (el) el.scrollIntoView({ block: 'start', inline: 'nearest' });
    });
    await sleep(400);
    await captureDesktopHandle(studioHandle, '28-ops-escrow.png');

    await clickOuter(page, 'WBT Studio');
    ({ handle: studioHandle, frame: studioFrame } = await getStudioFrame(page));
    await waitForInFrame(studioFrame, 'WBT & Artist Manager Swipe Deck');
    await studioFrame.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
    await captureDesktopHandle(studioHandle, '29-wbt-studio.png');

    console.log('All 29 v2 screenshots captured successfully!');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('CAPTURE V2 FAILED:', err);
  process.exit(1);
});
