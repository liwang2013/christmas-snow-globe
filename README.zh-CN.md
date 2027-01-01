# 圣诞雪球

[English](README.md) · **简体中文**

一个可视化的**大模型评测**。九个模型拿到同一份提示词：用 **Three.js** 做一颗活的圣诞雪球，全部写进一个可离线运行的 HTML 文件。随后，每个模型再按改进后的提示词修改自己的作品。十八颗雪球都能直接在浏览器里玩。

<p align="center">
  <a href="https://liwang2013.github.io/christmas-snow-globe/?lang=zh"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="screenshots/banner-zh-still.webp">
    <img src="screenshots/banner-zh.webp" width="100%" alt="九颗圣诞雪球的幻灯片，每个 AI 模型一颗。点击打开在线画廊。">
  </picture></a>
</p>

<h3 align="center"><a href="https://liwang2013.github.io/christmas-snow-globe/?lang=zh">▶ 打开在线画廊，摇一摇雪球</a></h3>

[画廊](#画廊) · [v1 与 v2](#v1-与-v2) · [结果](#结果) · [操作](#操作) · [看点](#看点) · [本地运行](#本地运行)

## 画廊

点击任意图片即可在线打开。大图：v2 夜晚。小图：v2 清晨、v2 暴风雪，以及用来对比的 v1 夜晚。

<!-- gallery:start -->
<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-night.webp" alt="Claude Opus 5.6 v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-morning.webp" width="32%" alt="Claude Opus 5.6 v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html"><img src="screenshots/v2/claude-opus-5.6-blizzard.webp" width="32%" alt="Claude Opus 5.6 v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-opus-5.6.html"><img src="screenshots/v1/claude-opus-5.6-night.webp" width="32%" alt="Claude Opus 5.6 v1: 夜晚"></a><br>
      <b>Claude Opus 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-opus-5.6.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-opus-5.6.html">▶ 打开 v1</a> · 源码 <a href="v2/claude-opus-5.6.html">v2</a>, <a href="v1/claude-opus-5.6.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-night.webp" alt="Claude Sonnet 5.6 v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-morning.webp" width="32%" alt="Claude Sonnet 5.6 v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html"><img src="screenshots/v2/claude-sonnet-5.6-blizzard.webp" width="32%" alt="Claude Sonnet 5.6 v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-sonnet-5.6.html"><img src="screenshots/v1/claude-sonnet-5.6-night.webp" width="32%" alt="Claude Sonnet 5.6 v1: 夜晚"></a><br>
      <b>Claude Sonnet 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/claude-sonnet-5.6.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/claude-sonnet-5.6.html">▶ 打开 v1</a> · 源码 <a href="v2/claude-sonnet-5.6.html">v2</a>, <a href="v1/claude-sonnet-5.6.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-night.webp" alt="GPT 6.3 Astra v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-morning.webp" width="32%" alt="GPT 6.3 Astra v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html"><img src="screenshots/v2/gpt-6.3-astra-blizzard.webp" width="32%" alt="GPT 6.3 Astra v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.3-astra.html"><img src="screenshots/v1/gpt-6.3-astra-night.webp" width="32%" alt="GPT 6.3 Astra v1: 夜晚"></a><br>
      <b>GPT 6.3 Astra</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.3-astra.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.3-astra.html">▶ 打开 v1</a> · 源码 <a href="v2/gpt-6.3-astra.html">v2</a>, <a href="v1/gpt-6.3-astra.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-night.webp" alt="GPT 6.2 Sol v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-morning.webp" width="32%" alt="GPT 6.2 Sol v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html"><img src="screenshots/v2/gpt-6.2-sol-blizzard.webp" width="32%" alt="GPT 6.2 Sol v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.2-sol.html"><img src="screenshots/v1/gpt-6.2-sol-night.webp" width="32%" alt="GPT 6.2 Sol v1: 夜晚"></a><br>
      <b>GPT 6.2 Sol</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gpt-6.2-sol.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gpt-6.2-sol.html">▶ 打开 v1</a> · 源码 <a href="v2/gpt-6.2-sol.html">v2</a>, <a href="v1/gpt-6.2-sol.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-night.webp" alt="Gemini Helium v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-morning.webp" width="32%" alt="Gemini Helium v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html"><img src="screenshots/v2/gemini-helium-blizzard.webp" width="32%" alt="Gemini Helium v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-helium.html"><img src="screenshots/v1/gemini-helium-night.webp" width="32%" alt="Gemini Helium v1: 夜晚"></a><br>
      <b>Gemini Helium</b> · Google<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-helium.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-helium.html">▶ 打开 v1</a> · 源码 <a href="v2/gemini-helium.html">v2</a>, <a href="v1/gemini-helium.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-night.webp" alt="Gemini 4 Neon v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-morning.webp" width="32%" alt="Gemini 4 Neon v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html"><img src="screenshots/v2/gemini-4-neon-blizzard.webp" width="32%" alt="Gemini 4 Neon v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-4-neon.html"><img src="screenshots/v1/gemini-4-neon-night.webp" width="32%" alt="Gemini 4 Neon v1: 夜晚"></a><br>
      <b>Gemini 4 Neon</b> · Google<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/gemini-4-neon.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/gemini-4-neon.html">▶ 打开 v1</a> · 源码 <a href="v2/gemini-4-neon.html">v2</a>, <a href="v1/gemini-4-neon.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-night.webp" alt="DeepSeek V4.1 Flash 1214 v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-morning.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html"><img src="screenshots/v2/deepseek-v4.1-flash-1214-blizzard.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/deepseek-v4.1-flash-1214.html"><img src="screenshots/v1/deepseek-v4.1-flash-1214-night.webp" width="32%" alt="DeepSeek V4.1 Flash 1214 v1: 夜晚"></a><br>
      <b>DeepSeek V4.1 Flash 1214</b> · DeepSeek<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/deepseek-v4.1-flash-1214.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/deepseek-v4.1-flash-1214.html">▶ 打开 v1</a> · 源码 <a href="v2/deepseek-v4.1-flash-1214.html">v2</a>, <a href="v1/deepseek-v4.1-flash-1214.html">v1</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-night.webp" alt="Muse Spark 1.3 v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-morning.webp" width="32%" alt="Muse Spark 1.3 v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html"><img src="screenshots/v2/muse-spark-1.3-blizzard.webp" width="32%" alt="Muse Spark 1.3 v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/muse-spark-1.3.html"><img src="screenshots/v1/muse-spark-1.3-night.webp" width="32%" alt="Muse Spark 1.3 v1: 夜晚"></a><br>
      <b>Muse Spark 1.3</b> · Meta<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/muse-spark-1.3.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/muse-spark-1.3.html">▶ 打开 v1</a> · 源码 <a href="v2/muse-spark-1.3.html">v2</a>, <a href="v1/muse-spark-1.3.html">v1</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-night.webp" alt="Grok Bot v2: 夜晚"></a><br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-morning.webp" width="32%" alt="Grok Bot v2: 清晨"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html"><img src="screenshots/v2/grok-bot-blizzard.webp" width="32%" alt="Grok Bot v2: 暴风雪"><img src="screenshots/gap.png" width="2%" alt=""></a><a href="https://liwang2013.github.io/christmas-snow-globe/v1/grok-bot.html"><img src="screenshots/v1/grok-bot-night.webp" width="32%" alt="Grok Bot v1: 夜晚"></a><br>
      <b>Grok Bot</b> · xAI<br>
      <a href="https://liwang2013.github.io/christmas-snow-globe/v2/grok-bot.html">▶ 打开 v2</a> · <a href="https://liwang2013.github.io/christmas-snow-globe/v1/grok-bot.html">▶ 打开 v1</a> · 源码 <a href="v2/grok-bot.html">v2</a>, <a href="v1/grok-bot.html">v1</a>
    </td>
  </tr>
</table>
<!-- gallery:end -->

## v1 与 v2

| | v1 | v2 |
| :-- | :-- | :-- |
| 起点 | 空文件 | 该模型自己的 v1 代码 |
| 提示词 | [v1/prompt.md](v1/prompt.md) | [v2/prompt.md](v2/prompt.md) |
| 文件 | [`v1/`](v1) | [`v2/`](v2) |

v2 提示词保留了 v1 的全部要求，并新增：

- **真正的月亮。** 玻璃球里悬着一颗有环形山的实心球体，不再是画在天空上、一转视角就消失的月亮。
- **六朵真正的云。** 蓬松的立体云朵，会飘动，也会随氛围变化。
- **跟拍圣诞老人的镜头。** 触发“圣诞惊喜”后，从点击到他再次起飞，圣诞老人始终在画面里。
- **对应的检查。** 雪橇必须避开月亮和云，惊喜流程要从十个以上不同时刻开始测试。

[左右对比任意两颗雪球](https://liwang2013.github.io/christmas-snow-globe/?lang=zh#compare)，每边都可以单独选版本和模型。

两个文件夹里的文件名相同，把地址中的 `/v2/` 换成 `/v1/` 就能看到另一个版本。

## 结果

<img src="charts/time-vs-size.zh-CN.svg" width="100%" alt="九个模型的耗时与 HTML 大小散点图，箭头从 v1 指向 v2">

<!-- results:start -->
| 模型 | 厂商 | 思考强度 | v1 生成耗时 | v2 修改耗时 | v1 (KB) | v2 (KB) | 订阅档位 | v1 周额度 | v2 周额度 |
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

v1 耗时是从零生成的时间，v2 耗时只包含修改的部分，所以 v2 更短并不代表模型变快了。大小包含内嵌的 Three.js 库。1 KB = 1,000 字节。

周额度是占各自订阅标准周额度的百分比。各家和各档位的额度不同，不能直接横向比较。

## 操作

| 操作 | 效果 |
| :-- | :-- |
| 按 `1` `2` `3` `4` | 切换清晨、正午、夜晚、暴风雪 |
| 按 `G` | 触发圣诞惊喜：圣诞老人降落并送礼物 |
| 按 `S` 或点击底座 | 摇晃雪球 |
| 点击角色或道具 | 看它的反应 |
| 双击 | 镜头滑向特写 |
| 拖动、滚轮 | 旋转和缩放 |
| 按 `Esc` | 回到初始视角 |

以上操作来自提示词的要求，各模型的细节略有不同。声音默认关闭。

## 看点

- **背面：** 转一整圈。小屋背面和天空都做完了吗？
- **月亮：** 旋转时对比 v1 和 v2。它会留在原位、看起来是圆的吗？
- **碰撞笑点：** 十秒之内，哈士奇应该会撞上松鼠，最后头顶一颗松果。
- **鼻子：** 两只驯鹿发红光，两只发绿光，每一对各有一只。
- **圣诞惊喜：** 按 `G`。圣诞老人是否全程都在画面里？
- **暴风雪：** 隔着大雪，还能认出每个角色吗？

## 本地运行

```bash
git clone https://github.com/liwang2013/christmas-snow-globe.git
```

```bash
cd christmas-snow-globe && python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。每颗雪球都是独立文件，也可以直接双击 `v1/` 或 `v2/` 里的任意文件。建议使用带独立显卡或较新芯片的桌面浏览器。

<details>
<summary>重新生成图表、截图和 banner</summary>

耗时、订阅档位和周额度记录在 [`results.json`](results.json)。修改它或任意雪球后运行：

```bash
node scripts/build.mjs
```

截图和 banner 需要本地 Chrome、`puppeteer-core` 和 `img2webp`（`brew install webp`）：

```bash
npm i --no-save puppeteer-core && node scripts/screenshot.mjs && node scripts/screenshot.mjs social && node scripts/banner.mjs
```

</details>

## 说明

模型输出未经修改，只重命名了文件，所以部分页面标题里带有模型自己写的版本号。截图使用每颗雪球的初始视角，并隐藏了界面。本项目是独立对比，与任何模型厂商无关。
