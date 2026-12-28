// Re-creates the gallery screenshots in screenshots/v1 and screenshots/v2.
//
//   npm i --no-save puppeteer-core
//   node scripts/screenshot.mjs              # every globe, both versions, all four moods
//   node scripts/screenshot.mjs gemini       # only models matching "gemini"
//   node scripts/screenshot.mjs grok v2      # one model, one version
//   node scripts/screenshot.mjs social       # only the social card, taken from index.html
//
// Needs a local Chrome. Set CHROME_PATH if it is not in the macOS default location.
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const { models } = JSON.parse(await readFile(join(root, 'results.json'), 'utf8'));
// The prompt asks every globe to switch mood with the keys 1 to 4.
const MOODS = ['morning', 'noon', 'night', 'blizzard'];

const types = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

// Headless Chrome with a real GPU occasionally drops mid-run, so every globe gets
// its own browser and a few attempts.
async function withPage(label, size, run) {
  for (let attempt = 1; ; attempt++) {
    let browser;
    try {
      browser = await puppeteer.launch({
        executablePath: chrome,
        args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'],
      });
      const page = await browser.newPage();
      await page.setViewport(size);
      await run(page);
      return;
    } catch (e) {
      console.log(`${label} attempt ${attempt} failed: ${e.message.split('\n')[0]}`);
      if (attempt === 3) throw e;
    } finally {
      // A crashed GPU process can leave close() waiting forever.
      await Promise.race([browser?.close().catch(() => {}), sleep(4000)]);
      browser?.process()?.kill('SIGKILL');
    }
  }
}

const [only, onlyVersion] = process.argv.slice(2);

async function capture(version, id) {
  await withPage(`${version}/${id}`, { width: 1600, height: 1000 }, async page => {
    const errors = [], external = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text()));
    page.on('request', r => /^https?:/.test(r.url()) && !r.url().startsWith(base) && external.push(r.url()));
    // Reduced motion stops the idle rotation, so every shot keeps the opening view.
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(`${base}/${version}/${id}.html`, { waitUntil: 'load', timeout: 60_000 });
    // Characters are meshed at load time; every globe sets window.__globe when it is built.
    await page.waitForFunction('window.__globe', { timeout: 40_000 });
    await sleep(2500); // loading screen fades out
    // Show the picture only: hide everything that neither is nor contains the canvas.
    await page.addStyleTag({ content: 'body *:not(canvas):not(:has(canvas)) { visibility: hidden !important }' });
    for (const [i, mood] of MOODS.entries()) {
      await page.keyboard.press(String(i + 1));
      await sleep(3200); // two-second cross-fade
      await page.screenshot({ path: join(root, 'screenshots', version, `${id}-${mood}.webp`), type: 'webp', quality: 84 });
    }
    console.log(`${version}/${id}`, '|', external.length ? `external: ${external.join(' ')}` : 'no external requests', '|', errors.length ? `errors: ${errors.slice(0, 3).join(' | ')}` : 'no errors');
  });
}

// Three browsers at a time keeps the GPU responsive.
const queue = ['v1', 'v2'].flatMap(version => models.map(m => [version, m.id]))
  .filter(([version, id]) => (!only || id.includes(only)) && (!onlyVersion || version === onlyVersion));
for (const version of ['v1', 'v2']) await mkdir(join(root, 'screenshots', version), { recursive: true });
await Promise.all(Array.from({ length: 3 }, async () => {
  while (queue.length) await capture(...queue.shift());
}));

if (!only || only === 'social') {
  await withPage('social-preview', { width: 1280, height: 640, deviceScaleFactor: 1.5 }, async page => {
    await page.goto(`${base}/index.html?lang=en&card`, { waitUntil: 'load' });
    await sleep(3500);
    await page.screenshot({ path: join(root, 'screenshots', 'social-preview.jpg'), type: 'jpeg', quality: 86 });
    console.log('social-preview ok');
  });
}

server.close();
server.closeAllConnections();
process.exit();
