// Regenerates everything that depends on results.json:
//   charts/time-vs-size.svg and charts/time-vs-size.zh-CN.svg
//   the gallery and the table in both READMEs
//   the model list and the interactive chart in index.html
//   the ?v= version on the README banner and chart (run banner.mjs first if the banner changes)
//
//   node scripts/build.mjs
//
// Durations, plans, quota and bauble colors live in results.json. File sizes are read from the HTML files themselves.
import { createHash } from 'node:crypto';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const site = 'https://liwang2013.github.io/christmas-snow-globe';
const minutes = s => {
  const [, m, sec = 0] = s.match(/^(\d+)m(?: (\d+)s)?$/);
  return Number(m) + Number(sec) / 60;
};
const kb = bytes => (Math.round(bytes / 100) / 10).toFixed(1);

// Where each model's name sits relative to its v2 bauble: x, y, text-anchor.
const LABEL = {
  'claude-opus-5.6': [0, -24, 'middle'], 'claude-sonnet-5.6': [0, -24, 'middle'],
  'gpt-6.3-astra': [-20, 6, 'end'], 'gpt-6.2-sol': [20, 6, 'start'],
  'gemini-helium': [20, 6, 'start'], 'gemini-4-neon': [-20, 6, 'end'],
  'deepseek-v4.1-flash': [0, -24, 'middle'], 'muse-spark-1.3': [0, -24, 'middle'], 'grok-bot': [20, 14, 'start'],
};

const { models: raw } = JSON.parse(await readFile(root + 'results.json', 'utf8'));
const models = await Promise.all(raw.map(async m => {
  const run = async v => {
    const { size } = await stat(`${root}${v}/${m.id}.html`);
    return { time: m[v], min: minutes(m[v]), bytes: size, kb: kb(size) };
  };
  return { ...m, v1: await run('v1'), v2: await run('v2') };
}));

/* ---------- chart ---------- */
const TEXT = {
  en: {
    title: 'Time and HTML size', x: 'Time (minutes)', y: 'HTML size (KB), axis starts at 550',
    v1: 'v1, built from scratch', v2: 'v2, time spent revising v1',
    desc: 'Scatter plot of nine models. Hollow baubles are v1 builds from scratch, solid baubles are v2 revisions of the same code, and an arrow joins the two. Exact values are in the results table.',
  },
  zh: {
    title: '耗时与 HTML 大小', x: '耗时（分钟）', y: 'HTML 大小（KB），纵轴从 550 开始',
    v1: 'v1：从零生成', v2: 'v2：在 v1 上修改的耗时',
    desc: '九个模型的散点图。空心挂球是从零生成的 v1，实心挂球是在同一份代码上修改的 v2，箭头连接两者。准确数值见结果表。',
  },
};
const W = 1200, H = 760, L = 84, R = 1160, T = 96, B = 672;
const X = min => L + (min / 70) * (R - L);
const Y = k => B - ((k - 550) / 500) * (B - T);
const n = v => Number(v.toFixed(1));

function chart(t, { interactive = false } = {}) {
  // In index.html the text carries data-i so the language switch can reach it.
  const i = key => (interactive ? ` data-i="ch_${key}"` : '');
  const grid = [];
  for (let k = 550; k <= 1050; k += 50) grid.push(`<path d="M${L} ${n(Y(k))}H${R}" stroke="#fff" stroke-opacity="${k === 550 ? .35 : .09}"/>${k % 100 ? '' : `<text x="${L - 12}" y="${n(Y(k)) + 6}" text-anchor="end">${k === 1000 ? '1,000' : k}</text>`}`);
  for (let m = 0; m <= 70; m += 10) grid.push(`<path d="M${n(X(m))} ${B}v7" stroke="#fff" stroke-opacity=".35"/><text x="${n(X(m))}" y="${B + 28}" text-anchor="middle">${m}</text>`);

  const bauble = (x, y, color, solid) => `<g transform="translate(${n(x)} ${n(y)})"><rect x="-3.5" y="-16" width="7" height="6" rx="1.5" fill="#e9c46a"/>${solid
    ? `<circle r="11" fill="${color}" stroke="#0e1b33" stroke-width="2"/><circle cx="-3.6" cy="-4" r="2.6" fill="#fff" fill-opacity=".75"/>`
    : `<circle r="10" fill="#0e1b33" stroke="${color}" stroke-width="3"/>`}</g>`;

  const marks = models.map(m => {
    const [x1, y1, x2, y2] = [X(m.v1.min), Y(m.v1.bytes / 1000), X(m.v2.min), Y(m.v2.bytes / 1000)];
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const [sx, sy, ex, ey] = [x1 + ux * 14, y1 + uy * 14, x2 - ux * 17, y2 - uy * 17];
    const head = `M${n(ex)} ${n(ey)}L${n(ex - ux * 10 - uy * 5)} ${n(ey - uy * 10 + ux * 5)}L${n(ex - ux * 10 + uy * 5)} ${n(ey - uy * 10 - ux * 5)}Z`;
    const [dx, dy, anchor] = LABEL[m.id] ?? [0, -24, 'middle'];
    const point = (v, x, y, solid) => (interactive
      ? `<a href="${v}/${m.id}.html" data-m="${m.id}" data-v="${v}" aria-label="${m.name} ${v}: ${m[v].time}, ${m[v].kb} KB"><circle cx="${n(x)}" cy="${n(y)}" r="24" fill="transparent"/>${bauble(x, y, m.color, solid)}</a>`
      : bauble(x, y, m.color, solid));
    return `<g class="m" data-m="${m.id}"><path d="M${n(sx)} ${n(sy)}L${n(ex - ux * 8)} ${n(ey - uy * 8)}" stroke="${m.color}" stroke-width="2" stroke-opacity=".7"/><path d="${head}" fill="${m.color}"/>
${point('v1', x1, y1, false)}
${point('v2', x2, y2, true)}
<text class="name" x="${n(x2 + dx)}" y="${n(y2 + dy)}" text-anchor="${anchor}" fill="#f4f1e8" font-weight="600">${m.name}</text></g>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" ${interactive ? 'id="chartSvg" ' : `width="${W}" height="${H}" `}viewBox="0 0 ${W} ${H}" role="${interactive ? 'group' : 'img'}" aria-labelledby="ct cd" fill="none" font-family="system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif" font-size="18">
<title id="ct"${i('title')}>${t.title}</title><desc id="cd"${i('desc')}>${t.desc}</desc>
<rect width="${W}" height="${H}" rx="16" fill="#0e1b33"/>
<g fill="#b9c4da"><text x="${L}" y="44" font-weight="600"${i('y')}>${t.y}</text>
<text x="${(L + R) / 2}" y="${H - 22}" text-anchor="middle" font-weight="600"${i('x')}>${t.x}</text>
${bauble(664, 38, '#b9c4da', false)}<text x="684" y="44"${i('v1')}>${t.v1}</text>
${bauble(900, 38, '#b9c4da', true)}<text x="920" y="44"${i('v2')}>${t.v2}</text>
${grid.join('\n')}</g>
${marks.join('\n')}
</svg>`;
}

/* ---------- READMEs ---------- */
const MOOD = { en: { night: 'Night', morning: 'Morning', blizzard: 'Blizzard' }, zh: { night: '夜晚', morning: '清晨', blizzard: '暴风雪' } };
function gallery(lang) {
  const mood = MOOD[lang];
  const cell = m => {
    const img = (v, k, attr = '', after = '') => `<a href="${site}/${v}/${m.id}.html"><img src="screenshots/${v}/${m.id}-${k}.webp"${attr} alt="${m.name} ${v}: ${mood[k]}">${after}</a>`;
    // 3 x 32% + 2 x 2% = 100%, so the row ends level with the large picture. The
    // gaps are transparent images because spaces have no fixed width; no line
    // breaks between the links for the same reason.
    const small = ' width="32%"', gap = '<img src="screenshots/gap.png" width="2%" alt="">';
    return `    <td width="50%" valign="top">
      ${img('v2', 'night')}<br>
      ${img('v2', 'morning', small, gap)}${img('v2', 'blizzard', small, gap)}${img('v1', 'night', small)}<br>
      <b>${m.name}</b> · ${m.vendor}<br>
      <a href="${site}/v2/${m.id}.html">▶ ${lang === 'zh' ? '打开 v2' : 'Open v2'}</a> · <a href="${site}/v1/${m.id}.html">▶ ${lang === 'zh' ? '打开 v1' : 'Open v1'}</a> · ${lang === 'zh' ? '源码' : 'Source'} <a href="v2/${m.id}.html">v2</a>, <a href="v1/${m.id}.html">v1</a>
    </td>`;
  };
  const rows = [];
  for (let r = 0; r < models.length; r += 2) rows.push(`  <tr>\n${models.slice(r, r + 2).map(cell).join('\n')}\n  </tr>`);
  return `<table>\n${rows.join('\n')}\n</table>`;
}
const pct = q => (q === null ? 'N/A' : `${q}%`);
function table(lang) {
  const head = lang === 'zh'
    ? '| 模型 | 厂商 | 思考强度 | v1 生成耗时 | v2 修改耗时 | v1 (KB) | v2 (KB) | 订阅档位 | v1 周额度 | v2 周额度 |'
    : '| Model | Made by | Effort | v1 build | v2 revision | v1 (KB) | v2 (KB) | Plan | v1 quota | v2 quota |';
  return [head, '| :-- | :-- | :-- | --: | --: | --: | --: | :-- | --: | --: |', ...models.map(m =>
    `| ${m.name} | ${m.vendor} | ${m.effort} | ${m.v1.time} | ${m.v2.time} | ${m.v1.kb} | ${m.v2.kb} | ${m.plan} | ${pct(m.quota.v1)} | ${pct(m.quota.v2)} |`)].join('\n');
}

const fill = (text, name, body, open = '<!--', close = '-->') => {
  const [a, b] = [`${open} ${name}:start ${close}`, `${open} ${name}:end ${close}`];
  const [i, j] = [text.indexOf(a), text.indexOf(b)];
  if (i < 0 || j < i) throw new Error(`marker ${name} not found`);
  return `${text.slice(0, i + a.length)}\n${body}\n${text.slice(j)}`;
};
const edit = async (file, change) => writeFile(root + file, change(await readFile(root + file, 'utf8')));

await writeFile(root + 'charts/time-vs-size.svg', chart(TEXT.en) + '\n');
await writeFile(root + 'charts/time-vs-size.zh-CN.svg', chart(TEXT.zh) + '\n');
// Browsers keep showing a cached banner or chart while its address stays the same,
// so the address carries a hash of the file.
const PICTURE = /((?:screenshots\/banner|charts\/time)[\w.-]+\.(?:webp|svg))(?:\?v=\w+)?/g;
const hashes = {};
for (const lang of ['README.md', 'README.zh-CN.md']) {
  for (const [, file] of (await readFile(root + lang, 'utf8')).matchAll(PICTURE)) {
    hashes[file] = createHash('sha256').update(await readFile(root + file)).digest('hex').slice(0, 8);
  }
}
const stamp = s => s.replace(PICTURE, (_, file) => `${file}?v=${hashes[file]}`);
await edit('README.md', s => stamp(fill(fill(s, 'gallery', gallery('en')), 'results', table('en'))));
await edit('README.zh-CN.md', s => stamp(fill(fill(s, 'gallery', gallery('zh')), 'results', table('zh'))));
await edit('index.html', s => fill(
  fill(s, 'chart', chart(TEXT.en, { interactive: true })),
  'models',
  `const MODELS = ${JSON.stringify(models.map(({ id, name, vendor, effort, color, plan, quota, v1, v2 }) => ({ id, name, vendor, effort, color, plan, quota, v1: { time: v1.time, kb: v1.kb }, v2: { time: v2.time, kb: v2.kb } })), null, 1)};
const CHART_ZH = ${JSON.stringify(TEXT.zh)};`,
  '/*', '*/'));
console.log(models.map(m => `${m.id}: ${m.v1.min.toFixed(1)} min ${m.v1.kb} KB -> ${m.v2.min.toFixed(1)} min ${m.v2.kb} KB`).join('\n'));
