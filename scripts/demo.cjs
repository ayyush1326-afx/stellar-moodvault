/**
 * MoodVault – Automated Demo Script (CommonJS)
 * Records a video and takes screenshots of the full user flow.
 */
const { chromium } = require('@playwright/test');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '..', 'demo_assets');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  console.log('Starting MoodVault demo capture...\n');

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: OUT_DIR, size: { width: 1440, height: 900 } },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);

  try {
    // 1. Landing Page
    console.log('Step 1 - Opening landing page...');
    await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await sleep(3000);
    await page.screenshot({ path: path.join(OUT_DIR, '01_landing.png'), fullPage: true });
    console.log('  Landing screenshot saved.\n');

    // 2. Connect Wallet (Demo Mode)
    console.log('Step 2 - Connecting wallet...');
    const connectBtn = page.getByRole('button', { name: /Connect Wallet/i });
    await connectBtn.click();
    await sleep(2000);
    await page.screenshot({ path: path.join(OUT_DIR, '02_wallet_connected.png') });
    console.log('  Wallet connected screenshot saved.\n');

    // 3. Select Mood - Happy
    console.log('Step 3 - Selecting Happy mood...');
    await page.getByRole('button', { name: /happy/i }).first().click();
    await sleep(5000);
    await page.screenshot({ path: path.join(OUT_DIR, '03_happy_art.png'), fullPage: true });
    console.log('  Happy art screenshot saved.\n');

    // 4. Select Mood - Party
    console.log('Step 4 - Switching to Party mood...');
    await page.getByRole('button', { name: /party/i }).first().click();
    await sleep(5000);
    await page.screenshot({ path: path.join(OUT_DIR, '04_party_art.png'), fullPage: true });
    console.log('  Party art screenshot saved.\n');

    // 5. Mint NFT
    console.log('Step 5 - Minting NFT (demo mode)...');
    const mintBtn = page.getByRole('button', { name: /MINT MOOD NFT/i });
    await mintBtn.scrollIntoViewIfNeeded();
    await sleep(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '05_pre_mint.png') });
    await mintBtn.click();
    await sleep(10000);
    await page.screenshot({ path: path.join(OUT_DIR, '06_post_mint.png'), fullPage: true });
    console.log('  Pre-mint + post-mint screenshots saved.\n');

    // 6. Scroll to Gallery
    console.log('Step 6 - Scrolling to gallery...');
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
    await sleep(2000);
    await page.screenshot({ path: path.join(OUT_DIR, '07_gallery.png'), fullPage: true });
    console.log('  Gallery screenshot saved.\n');

  } catch (err) {
    console.error('ERROR during demo:', err.message);
    await page.screenshot({ path: path.join(OUT_DIR, 'error_state.png') }).catch(() => {});
  }

  const videoPath = await page.video()?.path();
  await page.close();
  await context.close();
  await browser.close();

  console.log('========================================');
  console.log('All demo assets saved to:', OUT_DIR);
  console.log('Screenshots: 01_landing.png ... 07_gallery.png');
  if (videoPath) console.log('Video:', videoPath);
  console.log('========================================');
})();
