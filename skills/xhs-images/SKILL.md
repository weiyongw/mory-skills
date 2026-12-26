---
name: xhs-images
description: "把一篇内容拆成一组 2 到 10 张的竖版图文卡片：封面、内容页、结尾页，12 种画风、8 种版式、3 套配色，整组保持同一种画法。用户说做小红书图片、小红书图文、图片卡片、小绿书、微信贴图时使用。改编自宝玉（Jim Liu）的开源技能 baoyu-xhs-images。"
license: MIT
metadata:
  title: "小红书图片组"
  version: "1.0.0"
---

本技能改编自宝玉（Jim Liu）的开源技能 baoyu-xhs-images（https://github.com/JimLiu/baoyu-skills ，MIT 许可，原版本 2.0.1）。`references/` 下的文件是原文，未作改动。本页的流程按茉莉的工具重写：原文里的偏好文件、分析文件、提纲文件、提示词文件、命令行参数、批量并行和外部生图后端都不用。

# 小红书图片组

## 用到的工具

- `get_active_page`、`read_page`：读要做成图片组的内容。
- `read_skill_file`：读 `references/` 下的文件，只读这次选中的那几个。
- `generate_image`：出图。一次调用得到一张，**每张都会扣用户的点数**，一组 6 张就是 6 次。图片保存在当前文章所在的文件夹，并直接显示给用户。
- `place_image`：用户要把图放进文章时用，不重新生成，不扣点数。

三条不做的事：

- 不用 SVG、网页或代码画图来代替生成的图片。
- 不在已经生成的图片上用代码盖字、改字。字错了就重写描述重新生成，或者换字更少的版式。
- 不创建分析文件、提纲文件、提示词文件、偏好文件和别的文件夹。分析和提纲写在对话里。

## 三个方面

| 方面 | 管什么 | 可选值 |
|---|---|---|
| 画风 style | 线条、装饰、画法 | 12 种，见下表。每种的定义在 `references/presets/<画风>.md` |
| 版式 layout | 信息密度和排列 | 8 种，见下表。定义在 `references/elements/canvas.md` |
| 配色 palette | 可以不选。选了就替换画风自带的颜色，画法不变 | macaron、warm、neon，定义在 `references/palettes/<配色>.md` |

画风：

| 画风 | 说明 |
|---|---|
| `cute`（默认） | 甜美、可爱、少女感 |
| `fresh` | 干净、清爽、自然 |
| `warm` | 温暖、亲切 |
| `bold` | 冲击力强、抓眼 |
| `minimal` | 极简、精致 |
| `retro` | 复古、怀旧 |
| `pop` | 鲜艳、有活力 |
| `notion` | 极简手绘线稿、知识感 |
| `chalkboard` | 黑板彩色粉笔、教学感 |
| `study-notes` | 真实手写笔记照片：蓝笔、红笔批注、黄色荧光笔 |
| `screen-print` | 海报丝网印刷、网点、少量颜色、符号化 |
| `sketch-notes` | 手绘教学图解、奶油底马卡龙色、抖动线条。默认配色 macaron |

版式：

| 版式 | 说明 |
|---|---|
| `sparse`（默认） | 1 到 2 个点，冲击力最大 |
| `balanced` | 3 到 4 个点，常规内容 |
| `dense` | 5 到 8 个点，知识卡片 |
| `list` | 列举、排行（4 到 7 项） |
| `comparison` | 左右对比 |
| `flow` | 流程、时间线（3 到 6 步） |
| `mindmap` | 中心放射（4 到 8 个分支） |
| `quadrant` | 四象限 |

`references/style-presets.md` 里有 26 个成套的预设（画风 + 版式，有的带配色），按场景分组。用户自己选了不常见的组合时，查 `references/style-layout-matrix.md`，标了 ✗ 的组合要提醒用户。

## 按内容自动推荐

从上往下，第一行对得上的就用；都对不上用 `cute-share`。

| 内容里的信号 | 画风 | 版式 | 推荐预设 |
|---|---|---|---|
| 美妆、穿搭、可爱 | `cute` | sparse / balanced | `cute-share`、`girly` |
| 健康、自然、清新 | `fresh` | balanced / flow | `product-review`、`nature-flow` |
| 生活、故事、情感 | `warm` | balanced | `cozy-story` |
| 警告、重要、必须 | `bold` | list / comparison | `warning`、`versus` |
| 专业、商务、高级 | `minimal` | sparse / balanced | `clean-quote`、`pro-summary` |
| 经典、复古、传统 | `retro` | balanced | `throwback`、`retro-ranking` |
| 好玩、惊叹 | `pop` | sparse / list | `hype`、`pop-facts` |
| 知识、概念、效率、软件 | `notion` | dense / list | `knowledge-card`、`checklist` |
| 教学、教程、课堂 | `chalkboard` | balanced / dense | `tutorial`、`classroom` |
| 笔记、手写、复习 | `study-notes` | dense / list / mindmap | `study-guide` |
| 电影、海报、观点、评论 | `screen-print` | sparse / comparison | `poster`、`editorial`、`cinematic` |
| 手绘、图解、流程 | `sketch-notes` | flow / balanced / dense | `hand-drawn-edu`、`sketch-card`、`sketch-summary` |

## 三种拆法

| 拆法 | 思路 | 适合 | 结构 |
|---|---|---|---|
| A 故事型 | 以个人经历为线，先引起共鸣 | 测评、个人分享、变化过程 | 钩子 → 问题 → 发现 → 体验 → 结论，通常 4 到 6 张 |
| B 干货型 | 先给价值，高效传递信息 | 教程、对比、清单 | 核心结论 → 信息卡 → 优缺点 → 推荐，通常 3 到 5 张 |
| C 视觉型 | 以画面冲击为主，字少 | 颜值高的产品、生活方式、氛围内容 | 主图 → 细节 → 场景 → 行动引导，通常 3 到 4 张 |

每张图的位置和常用版式：封面（第 1 张，钩子加视觉冲击，`sparse`）、内容页（每张一个核心点，`balanced` / `dense` / `list` / `comparison` / `flow`）、结尾页（总结或行动引导，`sparse` 或 `balanced`）。

## 流程

### 1. 读内容，分析

读用户指定的文章，没指定就读当前文章。按 `references/workflows/analysis-framework.md` 分析：内容类型、封面钩子强不强、目标读者、哪些点值得收藏和转发、哪些内容适合画出来、每一张怎么让人想看下一张。再定推荐张数（2 到 10）和推荐的拆法、画风、版式、配色。那个文件末尾讲的是存成 `analysis.md`，这里不存文件。

### 2. 请用户确认

先用几行写出分析和推荐：

```
内容分析
  主题：…… | 类型：……
  要点：……
  读者：……
推荐方案
  拆法：A / B / C（理由）
  画风：…… · 版式：…… · 配色：……（或默认）· 预设：……
  图片：N 张（封面 + N-2 张内容 + 结尾），会扣 N 次点数
```

然后请用户选：

1. **确认，直接生成**：按推荐方案列出提纲后出图。
2. **调整**：改拆法、画风、版式、配色、张数，或者补充要强调的卖点、读者、颜色偏好。没改的保持推荐值。
3. **详细模式**：先确认卖点和读者，再给出 A、B、C 三份结构不同、推荐画风也不同的提纲，由用户挑一份或者从几份里各取几页。

用户这次明确说了「直接生成」「不用确认」「按默认出图」时跳过确认，但出图前用一句话说明采用的拆法、画风、版式、配色和张数。

### 3. 列出提纲

在对话里按 `references/workflows/outline-template.md` 的格式列出每一张：位置（封面、内容、结尾）、版式、核心信息、图上的文字（标题、副标题、要点）、画面构想、引到下一张的那句话。那个文件里讲文件命名的部分不适用。

### 4. 逐张写画面描述

读选中画风的 `references/presets/<画风>.md` 和 `references/elements/canvas.md` 里对应版式的部分。选了配色，或者画风文件开头写了 `default_palette`，再读 `references/palettes/<配色>.md`：用配色的背景色和颜色替换画风的颜色，画风的元素、字体、规则保留，并把配色文件里「Semantic Constraint」那一段加进去。需要更细的装饰、字体、图片效果时，再读 `references/elements/` 下另外三个文件。

每张图的描述按这个结构写：

```
Create a Xiaohongshu (Little Red Book) style infographic card.

Image: portrait (vertical), aspect ratio 2:3, hand-drawn illustration.

Principles:
- Hand-drawn quality throughout, no realistic or photographic elements
- Keep information concise, highlight keywords and core concepts
- Use ample whitespace for easy visual scanning; clear visual hierarchy
- Keep key content away from the top-right corner and the bottom 10% of the image

Text style:
- ALL text hand-drawn style; do not use realistic or computer-generated fonts
- Main title prominent and eye-catching; key text bold and enlarged
- Highlighter effects on keywords
- Use the same language and punctuation style as the content below

Style: [画风名]
[画风文件里的颜色（或配色替换后的颜色）、元素、字体]

Layout: [版式名]
[信息密度、留白比例、结构、视觉平衡]

Content:
Position: [Cover / Content / Ending]
Core message: [核心信息]
Text content: [图上的全部文字，逐字]
Visual concept: [画面构想]
```

两种画风要改开头几段：

- `screen-print`：把「Principles」和「Text style」换成丝网海报的规则：平涂色块、不用渐变；只用 2 到 5 种颜色，从画风文件的双色组合里选一组做主色；用网点表现明暗；剪影和符号化的形状，一张图一个焦点；负空间参与叙事；字体用粗的窄体无衬线或装饰艺术风格，融进构图里，不用纤细或手写字体。
- `study-notes`：这个画风就是要真实的手写笔记照片，去掉「no realistic or photographic elements」那一条，按画风文件的规则写。

`generate_image` 的 `prompt` 不能超过 4000 字。超了就先压缩画风说明，图上的文字不删。

用户要水印时，每一张末尾都加：`Include a subtle watermark "[内容]" positioned at [位置]. The watermark should be legible but not distracting.` 位置默认右下角，整组保持一致。

### 5. 出图：先封面，后面的都以封面为参考

整组画法一致靠这一条，不要省：

1. 先生成**第 1 张（封面）**，`image` 不填。记下工具返回的图片路径。
2. **第 2 张起**，每一张的 `image` 都填第 1 张的路径，并在描述开头加一句：`Use the reference image only for visual consistency: same illustration style, character design, line treatment and color rendering. Create a new composition with the content below; do not copy the reference image's text or layout.`
3. 一张一张生成，每完成一张告诉用户进度。

每次调用：

- `size`：竖图 1024x1536。用户要方图时用 1024x1024。尺寸不被支持时，工具会列出可用的尺寸，从里面选最接近竖图的。
- `alt`：这一张的简短说明。
- `insert`：默认不填，图片只保存并显示给用户。用户要把整组放进文章时，每张填「结尾」，这样顺序和生成顺序一致。

工具提示现在的图片模型不能以已有图片为参考时，第 2 张起 `image` 不填，改成把封面的画法（线条、人物、颜色）用文字写进每一张的描述，并告诉用户这一组的一致性会差一些。

用户自己给了参考图：只用在第 1 张上，`image` 填「附件1」或仓库里的路径，第 2 张起仍然只参考第 1 张，不要叠加。只借风格或配色时，把特点和色值写进每一张的描述。

某一张失败时重试一次，已经成功的不重做。点数不足时停下来，把工具返回的提示和充值地址原样告诉用户，并说明已经完成了几张。

### 6. 报告

告诉用户：主题、拆法、画风、版式、配色、一共几张、每一张是什么（封面、内容、结尾），哪几张没成功。请用户核对图里的字。

## 修改

- 改某一张：重写那一张的描述，`image` 仍然填第 1 张的路径，重新生成。旧图留着供比较。
- 改封面：封面是整组的参考，换了封面后问用户要不要把后面的也重做，重做会再扣点数。
- 加一张：定位置，写描述，以第 1 张为参考生成。
- 删一张：图片已经放进文章时，用 `edit_page` 删掉那一行。
- 字错了、糊了：重写描述再生成，或者减少这一张的文字、换 `sparse` 版式。
