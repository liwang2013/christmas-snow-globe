// Builds the animated README banner, a slide deck of the v2 globes, from screenshots/v2.
//
//   npm i --no-save puppeteer-core
//   node scripts/banner.mjs
//
// Needs a local Chrome (CHROME_PATH to override) and img2webp (brew install webp).
// Writes banner-<lang>.webp (animated) and banner-<lang>-still.webp (reduced motion).
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import puppeteer from 'puppeteer-core';

const root = fileURLToPath(new URL('..', import.meta.url));
const shots = join(root, 'screenshots');
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const HOLD = 2000;            // ms each slide stays on screen
const FADE = [0.3, 0.7];      // crossfade steps between two slides
const FADE_MS = 80;
const MOODS = ['night', 'morning', 'blizzard', 'noon'];
const TEXT = {
  en: { night: 'Night', morning: 'Morning', blizzard: 'Blizzard', noon: 'Noon' },
  zh: { night: '夜晚', morning: '清晨', blizzard: '暴风雪', noon: '正午' },
};

const { models } = JSON.parse(await readFile(join(root, 'results.json'), 'utf8'));
const slides = await Promise.all(models.map(async (m, i) => {
  const mood = MOODS[i % MOODS.length];
  return { ...m, mood, src: `data:image/webp;base64,${(await readFile(join(shots, 'v2', `${m.id}-${mood}.webp`))).toString('base64')}` };
}));

const sag = x => { const s = x * 2 % 1; return 8 + 92 * s * (1 - s); };
const page = `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1280px;height:772px;background:transparent;font-family:system-ui,-apple-system,"PingFang SC",sans-serif;color:#f4f1e8}
#deck{position:relative;width:1280px;height:772px;border-radius:18px;overflow:hidden;background:#0a1428}
#wire{position:absolute;left:0;top:0}
.bulb{position:absolute;width:20px;height:29px;margin-left:-10px;border-radius:50%/38% 38% 62% 62%;opacity:.5}
.bulb.on{opacity:1;transform:scale(1.2);transform-origin:50% 0}
.bulb::before{content:"";position:absolute;left:5px;top:-7px;width:10px;height:9px;border-radius:2px;background:#2c5a41}
#side{position:absolute;left:20px;top:76px;width:150px;height:676px;display:flex;flex-direction:column;justify-content:space-between}
#side div{display:flex;align-items:center;gap:10px;font-size:17px;color:#8f9dba}
#side span{width:14px;text-align:right}
#side img{width:108px;height:67.5px;border-radius:6px;opacity:.55}
#side .on{color:#f0c66b;font-weight:700}
#side .on img{opacity:1;outline:4px solid #f0c66b;outline-offset:1px}
#view{position:absolute;left:190px;top:76px;width:1070px;height:676px;border-radius:12px;overflow:hidden}
#view img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
#tag,#page{position:absolute;bottom:18px;padding:9px 17px;border-radius:10px;background:rgba(6,14,30,.84);font-size:25px;font-weight:600}
#tag{left:18px}#tag i{font-style:normal;font-weight:400;color:#f0c66b;margin-left:12px}
#page{right:18px;font-variant-numeric:tabular-nums}
</style><div id="deck">
<svg id="wire" width="1280" height="70"><path d="M${Array.from({ length: 81 }, (_, i) => `${i * 16} ${sag(i / 80).toFixed(1)}`).join('L')}" fill="none" stroke="#2c5a41" stroke-width="3"/></svg>
${slides.map((s, i) => { const x = (i + 0.5) / slides.length; return `<b class="bulb" style="left:${x * 1280}px;top:${sag(x) + 6}px;background:${s.color};--c:${s.color}"></b>`; }).join('')}
<div id="side">${slides.map((s, i) => `<div><span>${i + 1}</span><img src="${s.src}"></div>`).join('')}</div>
<div id="view"><img id="a"><img id="b"><div id="tag"></div><div id="page"></div></div></div>`;

const work = await mkdtemp(join(tmpdir(), 'globe-banner-'));
try {
  await Promise.all(Object.entries(TEXT).map(async ([lang, moods]) => {
    const browser = await puppeteer.launch({ executablePath: chrome });
    const frames = [];
    try {
      const tab = await browser.newPage();
      await tab.setViewport({ width: 1280, height: 772 });
      await tab.setContent(page);
      // Show slide `i` with slide `i + 1` faded in on top by `mix`.
      const shoot = async (i, mix, ms) => {
        const next = (i + 1) % slides.length;
        const on = mix >= 0.5 ? next : i;
        await tab.evaluate(async (from, to, mix, on, name, mood, count) => {
          const [a, b] = [document.querySelector('#a'), document.querySelector('#b')];
          a.src = from; b.src = to; b.style.opacity = mix;
          document.querySelector('#tag').innerHTML = `${name}<i>${mood}</i>`;
          document.querySelector('#page').textContent = `${on + 1} / ${count}`;
          document.querySelectorAll('#side div').forEach((el, n) => el.classList.toggle('on', n === on));
          document.querySelectorAll('.bulb').forEach((el, n) => {
            el.classList.toggle('on', n === on);
            el.style.boxShadow = n === on ? `0 0 12px 3px ${el.style.background}` : '';
          });
          await Promise.all([...document.images].map(el => el.decode()));
        }, slides[i].src, slides[next].src, mix, on, slides[on].name, moods[slides[on].mood], slides.length);
        const file = join(work, `${lang}-${String(frames.length).padStart(2, '0')}.png`);
        await writeFile(file, await tab.screenshot({ omitBackground: true }));
        frames.push({ file, ms });
      };
      for (let i = 0; i < slides.length; i++) {
        await shoot(i, 0, HOLD);
        for (const mix of FADE) await shoot(i, mix, FADE_MS);
      }
    } finally {
      await browser.close();
    }
    const encode = (list, out) => promisify(execFile)('img2webp', [
      '-loop', '0', '-sharp_yuv',
      ...list.flatMap(f => ['-lossy', '-m', '4', '-q', f.ms === HOLD ? '76' : '40', '-d', String(f.ms), f.file]),
      '-o', join(shots, out),
    ]);
    await Promise.all([encode(frames, `banner-${lang}.webp`), encode(frames.slice(0, 1), `banner-${lang}-still.webp`)]);
    console.log(`banner-${lang}: ${frames.length} frames`);
  }));
} finally {
  await rm(work, { recursive: true, force: true });
}
