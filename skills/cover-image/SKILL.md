---
name: cover-image
description: "为文章生成封面图：从类型、配色、画法、文字、氛围、字体六个方面定风格，支持公众号头条封面、横图、方图和竖图。用户说做封面、生成封面图、换个封面时使用。改编自宝玉（Jim Liu）的开源技能 baoyu-cover-image。"
license: MIT
metadata:
  title: "文章封面"
  version: "1.0.0"
---

本技能改编自宝玉（Jim Liu）的开源技能 baoyu-cover-image（https://github.com/JimLiu/baoyu-skills ，MIT 许可，原版本 1.117.5）。`references/` 下的文件是原文，未作改动。本页的流程按茉莉的工具重写：原文里的偏好文件、提示词文件、命令行参数和外部生图后端都不用。

# 文章封面

## 用到的工具

- `get_active_page`、`read_page`：读要配封面的文章。
- `read_skill_file`：读 `references/` 下的文件，只读这次选中的那几个。
- `generate_image`：出图。每张图都会扣用户的点数。

三条不做的事：

- 不用 SVG、网页或代码画图来代替生成的图片。
- 不在已经生成的图片上用代码盖字、改字。图里的字错了就重新生成，或者改成少字、无字的方案。
- 不创建提示词文件、偏好文件和别的文件夹。

## 六个方面

| 方面 | 可选值 | 默认 | 详细说明 |
|---|---|---|---|
| 类型 type | hero、conceptual、typography、metaphor、scene、minimal | 自动 | `references/types.md` |
| 配色 palette | warm、elegant、cool、dark、earth、vivid、pastel、mono、retro、duotone、macaron | 自动 | `references/palettes/<名称>.md` |
| 画法 rendering | flat-vector、hand-drawn、painterly、digital、pixel、chalk、screen-print | 自动 | `references/renderings/<名称>.md` |
| 文字 text | none、title-only、title-subtitle、text-rich | title-only | `references/dimensions/text.md` |
| 氛围 mood | subtle、balanced、bold | balanced | `references/dimensions/mood.md` |
| 字体 font | clean、handwritten、serif、display | clean | `references/dimensions/font.md` |

- 用户没说的方面，按 `references/auto-selection.md` 根据文章内容选。
- 选好后对照 `references/compatibility.md`，标 ✗ 的组合换掉。
- 用户说的是风格简称（例如 blueprint、watercolor、mondo）时，按 `references/style-presets.md` 换成配色加画法。

## 尺寸

`generate_image` 的 `size` 按下表填：

| 用途 | size |
|---|---|
| 公众号头条封面（2.35:1） | 1536x656 |
| 公众号小图封面、方图（1:1） | 1024x1024 |
| 横图（3:2），博客和一般文章 | 1536x1024 |
| 竖图（2:3），小红书等 | 1024x1536 |

用户没说用途时：文章是公众号文章就用 1536x656，其他用 1536x1024。用户要别的比例时照他说的填，工具不支持会列出可用的尺寸，再从里面选最接近的。

## 流程

### 1. 读内容

读用户指定的文章，没指定就读当前文章。整理出：主题、语气、5 到 8 个关键词、可以画出来的比喻。

标题只用文章原标题或用户给的标题，不改写、不自己编。图里文字的语言跟文章一致。

### 2. 选好六个方面和尺寸

用户已经说了的照用，其余按上一节的办法选，每一项记一句理由。

### 3. 请用户确认

用一条消息列出：六个方面的选择和各自的理由、尺寸、图里会出现的文字，并说明生成会扣点数。等用户回复后再出图。不要一项一项分开问。

用户这次明确说了「直接生成」「不用确认」「按默认出图」时跳过确认，但出图前用一句话说明这次采用的选项。

### 4. 读选中的参考文件

读选中的配色和画法两个文件。类型、文字、氛围、字体的文件在拿不准时再读。

### 5. 写画面描述

`generate_image` 的 `prompt` 不能超过 4000 字，写到 1500 到 2500 字比较合适。按下面的结构写，图里要出现的文字逐字写明：

```
Create an article cover image.

# Content
Title: [原标题]
Summary: [两三句内容概括]
Keywords: [5-8 个关键词]

# Visual design
Type: [类型] — [types.md 里这个类型的构图要求]
Palette: [配色名]，[主色、背景色、强调色及色值，按氛围调整]
Rendering: [画法名]，[线条、质感、层次、元素的要点]
Mood: [氛围对应的一句话，见下]
Font: [字体对应的一句话，见下]

# Text elements
[none：No text elements]
[title-only：Title: "原标题"]
[title-subtitle：Title: "…" / Subtitle: "…"]
[text-rich：Title / Subtitle / Tags: 2-4 个短词]

# Composition
Main visual: [从文章意思里来的画面比喻]
Layout: [主视觉和标题各放在哪]
Decorative: [配色文件里的装饰元素中，和主题相关的几个]

Color values and color names are rendering guidance only. Do NOT display color names, hex codes, or palette labels as visible text in the image.
```

氛围的写法：

- subtle：Use low contrast, muted colors, light visual weight, calm aesthetic.
- balanced：Use medium contrast, normal saturation, balanced visual weight.
- bold：Use high contrast, vivid saturated colors, heavy visual weight, dynamic energy.

字体的写法：

- clean：Use clean geometric sans-serif typography. Modern, minimal letterforms.
- handwritten：Use warm hand-lettered typography with organic brush strokes. Friendly, personal feel.
- serif：Use elegant serif typography with refined letterforms. Classic, editorial character.
- display：Use bold decorative display typography. Heavy, expressive headlines.

构图要求，写进描述里：

- 留白占 40% 到 60%，不要堆满。
- 一个主视觉，一两个辅助元素，其余是点缀。主视觉居中或偏左；有标题时右侧留给标题。
- 背景用纯色或很淡的渐变，不用复杂纹理。
- 用简单好认的图标表达概念，可用的图标见 `references/visual-elements.md`。图标的繁简跟着画法走。
- 人物画成简化的剪影或卡通形象，不画写实的人脸和身体。

用户要水印时，在描述末尾加一句：`Include a subtle watermark "[内容]" positioned at [位置]. The watermark should be legible but not distracting from the main content.` 位置默认右下角，和标题冲突时换到别的角。

### 6. 参考图

用户给了参考图时，参考图是最重要的依据，封面要看起来和它是一套。

- `generate_image` 的 `image` 一次只能填一张：用户这条消息附的图写「附件1」，仓库里的图写路径。
- 只传图不够，还要在描述里写清楚必须沿用什么。每个元素单独一条，用 MUST 或 REQUIRED 开头，写到别人照着能画出来的程度：品牌元素和字标的处理、标志性的图案、主要颜色、版面结构、字体处理、画法。例如写「底部 30% 是深色横幅」，不要写「有一个横幅」。
- 再写一条怎么把这些元素和封面内容合在一起，说明各占画面的哪一块。
- 参考图里有人物、封面里也要出现时：写明每个人的发型、衣着、姿势，要求按选定的画法风格化，保留这些特征，不画成写实。
- 参考图不止一张时，选最接近想要效果的一张传入，其余的看图后用文字描述进去。
- 参考图的风格和选定的配色、画法冲突时，以参考图为准。

### 7. 出图

调用 `generate_image`：

- `prompt`：上面写好的描述。
- `size`：按「尺寸」一节。
- `alt`：文章标题。
- 用户要把封面放进文章时填 `insert`「开头」；要换掉文章里原来的封面时填 `replace`；只要图片时两个都不填。

失败时重试一次。点数不足时，把工具返回的提示和充值地址原样告诉用户，不再重试。

### 8. 报告

告诉用户：图片保存在哪、六个方面和尺寸用的是什么、图里的文字是什么。请用户看一眼图里的字有没有错。

## 修改

- 换某个方面：先和用户确认新的选择，重写描述，重新生成。旧图留着供比较。
- 图里的字错了、糊了：重新写描述再生成，或者改成 title-only、none。
- 只改局部（换个颜色、去掉一个元素）：`image` 填上一次返回的图片路径，`prompt` 写清楚改什么、哪些保持不变。
