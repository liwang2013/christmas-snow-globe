# Christmas Snow Globe

**English** · [简体中文](README.zh-CN.md)

A visual **LLM benchmark**. Nine models got the same prompt: build a living Christmas snow globe with **Three.js**, in one HTML file that works offline. Then each model revised its own globe with an improved prompt. All eighteen run in your browser.

<p align="center">
  <a href="https://liwang2013.github.io/christmas-snow-globe/"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="screenshots/banner-en-still.webp">
    <img src="screenshots/banner-en.webp" width="100%" alt="Slideshow of nine Christmas snow globes, one per AI model. Click to open the live gallery.">
  </picture></a>
</p>

<h3 align="center"><a href="https://liwang2013.github.io/christmas-snow-globe/">▶ Open the live gallery and shake the globe</a></h3>

[Gallery](#gallery) · [v1 and v2](#v1-and-v2) · [Results](#results) · [Controls](#controls) · [What to look for](#what-to-look-for) · [Run locally](#run-locally)

## Gallery

Click any picture to open that globe live. Large: v2 at Night. Small: v2 Morning, v2 Blizzard, and v1 at Night for comparison.

<!-- gallery:start -->
<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-night.webp" alt="Claude Opus 5.6 v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-morning.webp" width="32%" alt="Claude Opus 5.6 v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-blizzard.webp" width="32%" alt="Claude Opus 5.6 v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-opus-5.6.html"><img src="screenshots/v1/claude-opus-5.6-night.webp" width="32%" alt="Claude Opus 5.6 v1: Night"></a><br>
      <b>Claude Opus 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-opus-5.6.html">▶ Open v1</a> · Source <a href="v2/claude-opus-5.6.html">v2</a>, <a href="v1/claude-opus-5.6.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-night.webp" alt="Claude Sonnet 5.6 v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-morning.webp" width="32%" alt="Claude Sonnet 5.6 v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-blizzard.webp" width="32%" alt="Claude Sonnet 5.6 v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-sonnet-5.6.html"><img src="screenshots/v1/claude-sonnet-5.6-night.webp" width="32%" alt="Claude Sonnet 5.6 v1: Night"></a><br>
      <b>Claude Sonnet 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-sonnet-5.6.html">▶ Open v1</a> · Source <a href="v2/claude-sonnet-5.6.html">v2</a>, <a href="v1/claude-sonnet-5.6.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-night.webp" alt="GPT 6.3 Astra v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-morning.webp" width="32%" alt="GPT 6.3 Astra v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-blizzard.webp" width="32%" alt="GPT 6.3 Astra v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.3-astra.html"><img src="screenshots/v1/gpt-6.3-astra-night.webp" width="32%" alt="GPT 6.3 Astra v1: Night"></a><br>
      <b>GPT 6.3 Astra</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.3-astra.html">▶ Open v1</a> · Source <a href="v2/gpt-6.3-astra.html">v2</a>, <a href="v1/gpt-6.3-astra.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-night.webp" alt="GPT 6.2 Sol v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-morning.webp" width="32%" alt="GPT 6.2 Sol v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-blizzard.webp" width="32%" alt="GPT 6.2 Sol v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.2-sol.html"><img src="screenshots/v1/gpt-6.2-sol-night.webp" width="32%" alt="GPT 6.2 Sol v1: Night"></a><br>
      <b>GPT 6.2 Sol</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.2-sol.html">▶ Open v1</a> · Source <a href="v2/gpt-6.2-sol.html">v2</a>, <a href="v1/gpt-6.2-sol.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-night.webp" alt="Gemini Helium v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-morning.webp" width="32%" alt="Gemini Helium v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-blizzard.webp" width="32%" alt="Gemini Helium v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-helium.html"><img src="screenshots/v1/gemini-helium-night.webp" width="32%" alt="Gemini Helium v1: Night"></a><br>
      <b>Gemini Helium</b> · Google<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-helium.html">▶ Open v1</a> · Source <a href="v2/gemini-helium.html">v2</a>, <a href="v1/gemini-helium.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-night.webp" alt="Gemini 4 Neon v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-morning.webp" width="32%" alt="Gemini 4 Neon v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-blizzard.webp" width="32%" alt="Gemini 4 Neon v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-4-neon.html"><img src="screenshots/v1/gemini-4-neon-night.webp" width="32%" alt="Gemini 4 Neon v1: Night"></a><br>
      <b>Gemini 4 Neon</b> · Google<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-4-neon.html">▶ Open v1</a> · Source <a href="v2/gemini-4-neon.html">v2</a>, <a href="v1/gemini-4-neon.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-night.webp" alt="DeepSeek V4.1 Flash 1214 v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-morning.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-blizzard.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/deepseek-v4.1-flash-1214.html"><img src="screenshots/v1/deepseek-v4.1-flash-1214-night.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v1: Night"></a><br>
      <b>DeepSeek V4.1 Flash 1214</b> · DeepSeek<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/deepseek-v4.1-flash-1214.html">▶ Open v1</a> · Source <a href="v2/deepseek-v4.1-flash-1214.html">v2</a>, <a href="v1/deepseek-v4.1-flash-1214.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-night.webp" alt="Muse Spark 1.3 v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-morning.webp" width="32%" alt="Muse Spark 1.3 v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-blizzard.webp" width="32%" alt="Muse Spark 1.3 v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/muse-spark-1.3.html"><img src="screenshots/v1/muse-spark-1.3-night.webp" width="32%" alt="Muse Spark 1.3 v1: Night"></a><br>
      <b>Muse Spark 1.3</b> · Meta<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/muse-spark-1.3.html">▶ Open v1</a> · Source <a href="v2/muse-spark-1.3.html">v2</a>, <a href="v1/muse-spark-1.3.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-night.webp" alt="Grok Bot v2: Night"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-morning.webp" width="32%" alt="Grok Bot v2: Morning"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-blizzard.webp" width="32%" alt="Grok Bot v2: Blizzard"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/grok-bot.html"><img src="screenshots/v1/grok-bot-night.webp" width="32%" alt="Grok Bot v1: Night"></a><br>
      <b>Grok Bot</b> · xAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html">▶ Open v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/grok-bot.html">▶ Open v1</a> · Source <a href="v2/grok-bot.html">v2</a>, <a href="v1/grok-bot.html">v1</a>
    </td>
  </tr>
</table>
<!-- gallery:end -->

## v1 and v2

| | v1 | v2 |
| :-- | :-- | :-- |
| Starting point | An empty file | The model's own v1 code |
| Prompt | [v1/prompt.md](v1/prompt.md) | [v2/prompt.md](v2/prompt.md) |
| Files | [`v1/`](v1) | [`v2/`](v2) |

The v2 prompt keeps the whole v1 brief and adds:

- **A real moon.** A solid, cratered sphere hanging inside the glass, instead of one painted on the sky that vanishes when you orbit.
- **Six real clouds.** Puffy meshes that drift and change with the mood.
- **A Santa-following camera.** During Christmas Surprise, Santa stays in frame from the click until he has taken off again.
- **Matching checks.** The sleigh must clear the moon and clouds, and the surprise is tested from ten or more starting moments.

[Compare any two globes side by side](https://liwang2013.github.io/christmas-snow-globe/#compare), picking a version and a model for each side.

File names are the same in both folders, so swapping `/v2/` for `/v1/` in an address shows the other version.

## Results

<img src="charts/time-vs-size.svg" width="100%" alt="Scatter plot of time against HTML size for nine models, with an arrow from each v1 build to its v2 revision">

<!-- results:start -->
| Model | Made by | Effort | v1 build | v2 revision | v1 (KB) | v2 (KB) | Plan | v1 quota | v2 quota |
| :-- | :-- | :-- | --: | --: | --: | --: | :-- | --: | --: |
| Claude Opus 5.6 | Anthropic | xhigh | 67m | 9m 52s | 955.1 | 965.0 | Pro | 6% | 4% |
| Claude Sonnet 5.6 | Anthropic | xhigh | 47m | 9m 48s | 771.3 | 778.6 | Pro | 6% | 4% |
| GPT 6.3 Astra | OpenAI | xhigh | 27m 53s | 23m 25s | 606.5 | 671.1 | Plus | 6% | 8% |
| GPT 6.2 Sol | OpenAI | xhigh | 38m | 43m 59s | 603.1 | 667.3 | Plus | 9% | 13% |
| Gemini Helium | Google | xhigh | 40m 21s | 45m 41s | 856.1 | 903.6 | Pro | 8% | 8% |
| Gemini 4 Neon | Google | high | 35m 2s | 25m 14s | 816.3 | 851.4 | Pro | 6% | 4% |
| DeepSeek V4.1 Flash 1214 | DeepSeek | max | 63m 12s | 44m 7s | 1010.1 | 1021.7 | Free | N/A | N/A |
| Muse Spark 1.3 | Meta | default | 54m | 40m | 724.2 | 735.8 | Free | N/A | N/A |
| Grok Bot | xAI | default | 30m | 35m | 688.0 | 707.9 | Premium | 6% | 13% |
<!-- results:end -->

The v1 time is a build from scratch. The v2 time covers only the revision, so a shorter v2 does not mean the model got faster. Sizes include the bundled Three.js library. 1 KB = 1,000 bytes.

Build and revision are durations. Quota is the share of each plan's standard weekly limit. Limits differ between providers and plans, so do not compare the percentages directly.

## Controls

| Do this | To |
| :-- | :-- |
| Press `1` `2` `3` `4` | Switch to Morning, Noon, Night or Blizzard |
| Press `G` | Start Christmas Surprise: Santa lands and delivers gifts |
| Press `S`, or click the base | Shake the globe |
| Click a character or prop | Get a reaction |
| Double-click | Glide in for a close-up |
| Drag, scroll | Orbit and zoom |
| Press `Esc` | Return to the opening view |

These come from the prompt, so small details vary by model. Sound is off until you turn it on.

## What to look for

- **The far side:** orbit all the way round. Are the back of the cabin and the sky finished?
- **The moon:** compare v1 and v2 while orbiting. Does it stay put and look round?
- **The bump gag:** within ten seconds, the husky should bonk into the squirrel and end up wearing its pinecone.
- **The noses:** two reindeer glow red and two glow green, one of each in every pair.
- **Christmas Surprise:** press `G`. Does Santa stay in the picture the whole time?
- **Blizzard:** can you still make out every character through the snow?

## Run locally

```bash
git clone https://github.com/liwang2013/christmas-snow-globe.git
```

```bash
cd christmas-snow-globe && python3 -m http.server 8000
```

Then open `http://localhost:8000`. Each globe is self-contained, so you can also double-click any file in `v1/` or `v2/`. A desktop browser with a real GPU works best.

<details>
<summary>Rebuild the charts, screenshots and banner</summary>

Durations, plans and quota live in [`results.json`](results.json). After changing it or a globe:

```bash
node scripts/build.mjs
```

Screenshots and the banner need a local Chrome, `puppeteer-core` and `img2webp` (`brew install webp`):

```bash
npm i --no-save puppeteer-core && node scripts/screenshot.mjs && node scripts/screenshot.mjs social && node scripts/banner.mjs
```

</details>

## Notes

The model outputs are published unedited; only the files were renamed. That is why some page titles carry the model's own version label. Screenshots show each globe's opening camera with its interface hidden. This is an independent comparison, not affiliated with any model provider.
