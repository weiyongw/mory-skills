---
name: article-illustrator
description: "为文章配图：分析文章结构，找出适合放图的位置，按类型、风格、配色三个方面逐张生成信息图、流程图、对比图、框架图、时间线或场景图，并放进文章对应的段落后面。用户说给文章配图、加几张插图时使用。改编自宝玉（Jim Liu）的开源技能 baoyu-article-illustrator。"
license: MIT
metadata:
  title: "文章配图"
  version: "1.0.0"
---

本技能改编自宝玉（Jim Liu）的开源技能 baoyu-article-illustrator（https://github.com/JimLiu/baoyu-skills ，MIT 许可，原版本 1.117.4）。`references/` 下的文件是原文，未作改动。本页的流程按茉莉的工具重写：原文里的偏好文件、提纲文件、提示词文件、命令行参数和外部生图后端都不用。

# 文章配图

## 用到的工具

- `get_active_page`、`read_page`：读要配图的文章。
- `read_skill_file`：读 `references/` 下的文件，只读这次选中的那几个。
- `generate_image`：出图，并把图放进文章。一次调用得到一张，每张都会扣用户的点数。
- `edit_page`：用户要删掉某张图时，删掉文章里那一行。

三条不做的事：

- 不用 SVG、网页或代码画图来代替生成的图片，即使内容是流程图或框架图。
- 不在已经生成的图片上用代码盖字、改字。图里的字错了就重新生成，或者改成少字、无字的画法。
- 不创建提纲文件、提示词文件、偏好文件和别的文件夹。提纲写在对话里。

## 三个方面

| 方面 | 管什么 | 可选值 |
|---|---|---|
| 类型 type | 信息怎么组织 | infographic（数据、指标、技术）、scene（叙事、情绪）、flowchart（流程）、comparison（左右对比）、framework（模型、架构）、timeline（历史、演变） |
| 风格 style | 怎么画 | 见 `references/styles.md`，里面有常用风格、全部风格和「类型 × 风格」是否相配的表 |
| 配色 palette | 用什么颜色，可以不选 | macaron、warm、neon、mono-ink。选了就替换风格自带的颜色 |

`references/style-presets.md` 里有成套的预设，一个预设等于类型加风格再加配色。文章没有明显特征时，推荐预设 `hand-drawn-edu`（infographic + sketch-notes + macaron）。

## 流程

### 1. 读文章，分析

读用户指定的文章，没指定就读当前文章。整理出：

- 内容类型：技术、教程、方法论、叙事。
- 2 到 5 个核心观点。
- 哪些位置放图有帮助：核心观点（必须有）、抽象概念、数据对比、流程。
- 推荐的类型和张数。

不配图的情况：纯装饰的场景、放在哪篇文章都行的泛泛的图。文章里的比喻不要照字面画，画它背后的意思。

### 2. 请用户确认

用一条消息列出下面几项，每项给出推荐和一句理由，等用户回复后再继续：

1. **预设或类型**：按 `references/style-presets.md` 里「Content Type → Preset Recommendations」推荐一个预设和一个备选，或者让用户自己选类型。
2. **张数**：minimal（1 到 2 张，只画核心概念）、balanced（3 到 5 张，主要章节）、per-section（每个章节至少一张）、rich（6 张以上）。写明这次一共会生成几张，每张都扣点数。
3. **风格**：用户选了预设就不用问。否则从 `references/styles.md` 里按类型推荐一个最相配的，再给两个备选。
4. **配色**：预设里已经带配色就不用问。否则默认用风格自带的颜色。

图里文字的语言跟文章一致，不用问。

用户这次明确说了「直接生成」「不用确认」「按默认出图」时跳过确认，但出图前用一句话说明这次采用的类型、张数、风格和配色。

### 3. 列出提纲

在对话里列出每张图，不存文件：

- 位置：放在哪个章节的哪一段后面。
- 作用：这张图帮读者理解什么。
- 画什么：具体内容。
- 类型怎么用在这张图上。

每张图的位置都要有内容上的理由，张数和确认的一致。

### 4. 逐张写画面描述

先读选中风格的文件 `references/styles/<风格>.md`。选了配色再读 `references/palettes/<配色>.md`，用配色文件里的颜色和背景色替换风格自带的，风格里的线条、质感、元素规则保留。

然后按 `references/prompt-construction.md` 里对应类型的模板写。那个文件里讲提示词文件的开头格式、`references` 字段和 `--ref` 参数的部分不适用，跳过。

每张图的描述要有这几部分：

- `Layout`：整体构图，网格、放射、层级、左右或上下。
- `ZONES`：每个区域放什么，写具体内容，不写笼统的话。
- `LABELS`：文章里真实的数字、术语、指标、引语，不留占位符。
- `COLORS`：色值和各自表示的意思。
- `STYLE`：线条、质感、氛围、人物怎么画。
- `ASPECT`：横图写 3:2。

每张图的描述末尾加上：

```
Clean composition with generous white space. Simple or no background. Main elements centered or positioned by content needs.
Color values (#hex) and color names are rendering guidance only — do NOT display color names, hex codes, or palette labels as visible text in the image.
```

图里有人物时加：`Human figures: simplified stylized silhouettes or symbolic representations, not photorealistic.`

图里有文字时加：`Text should be large and prominent with handwritten-style fonts. Keep minimal, focus on keywords.`

`generate_image` 的 `prompt` 不能超过 4000 字。模板和风格说明合起来太长时，保留布局、区域、标签和颜色，压缩风格描述。

用户要水印时，末尾再加一句：`Include a subtle watermark "[内容]" positioned at [位置].`

### 5. 参考图

用户给了参考图时，先看图，判断它用来做什么：

- 想要的效果和它很接近：`generate_image` 的 `image` 填这张图。用户这条消息附的图写「附件1」，仓库里的图写路径。一次只能填一张。
- 只借风格：把线条、质感、构图的特点写进描述。
- 只借配色：把主要颜色的色值写进描述的 `COLORS`。

### 6. 出图并放进文章

每张图调用一次 `generate_image`，一张一张来：

- `prompt`：这张图的画面描述。
- `size`：横图 1536x1024，竖图 1024x1536，方图 1024x1024。配图默认用横图。
- `alt`：用文章的语言写一句简短说明。
- `insert`：逐字复制提纲里定好的那一段原文中的一小段，图会放在这段文字所在段落的后面。

某一张失败时重试一次，已经成功的不重做，继续做后面的。点数不足时停下来，把工具返回的提示和充值地址原样告诉用户。

### 7. 报告

告诉用户：类型、张数、风格、配色；每张图放在了哪一段后面；哪几张没成功以及原因。请用户看一眼图里的字有没有错。

## 修改

- 重做某一张：重写描述，调用 `generate_image` 时 `replace` 填那张图的路径或文件名。
- 加一张：定位置，写描述，生成，用 `insert` 放进去。
- 删一张：用 `edit_page` 删掉文章里那张图的那一行。
- 图里的字错了、糊了：重写描述再生成，或者减少图里的文字。
- 只改局部：`image` 填那张图的路径，`prompt` 写清楚改什么、哪些保持不变，`replace` 填那张图。
