---
name: infographic
description: "把一篇文章或一段内容做成一张信息图：从 21 种版式和 21 种画风里选组合，原样保留内容里的数字和术语。用户说做信息图、可视化总结、一图看懂、高密度信息大图时使用。改编自宝玉（Jim Liu）的开源技能 baoyu-infographic。"
license: MIT
metadata:
  title: "信息图"
  version: "1.0.0"
---

本技能改编自宝玉（Jim Liu）的开源技能 baoyu-infographic（https://github.com/JimLiu/baoyu-skills ，MIT 许可，原版本 1.117.4）。`references/` 下的文件是原文，未作改动，其中 `lego-brick` 这一个画风没有收录。本页的流程按茉莉的工具重写：原文里的偏好文件、分析文件、提示词文件、命令行参数和外部生图后端都不用。

# 信息图

两个方面自由组合：**版式**（信息怎么组织）和**画风**（画成什么样）。

## 用到的工具

- `get_active_page`、`read_page`：读要做成信息图的内容。
- `read_skill_file`：读 `references/` 下的文件，只读这次选中的那几个。
- `generate_image`：出图。一次调用得到一张，每张都会扣用户的点数。

三条不做的事：

- 不用 SVG、网页或代码画图来代替生成的图片。
- 不在已经生成的图片上用代码盖字、改字。图里的字错了就重写描述重新生成，或者换一个字更少的版式。
- 不创建分析文件、提示词文件、偏好文件和别的文件夹。分析和整理都写在对话里。

## 版式（21 种）

定义在 `references/layouts/<版式>.md`。

| 版式 | 适合 |
|---|---|
| `linear-progression` | 时间线、流程、教程 |
| `binary-comparison` | 两者对比、前后对比、利弊 |
| `comparison-matrix` | 多项多维度对比 |
| `hierarchical-layers` | 金字塔、优先级 |
| `tree-branching` | 分类、层级 |
| `hub-spoke` | 一个中心概念和相关项 |
| `structural-breakdown` | 拆解图、剖面图 |
| `bento-grid` | 多个主题的概览（默认） |
| `iceberg` | 表面和水面下 |
| `bridge` | 从问题到方案 |
| `funnel` | 转化、筛选 |
| `isometric-map` | 空间关系 |
| `dashboard` | 指标、数据 |
| `periodic-table` | 分门别类的合集 |
| `comic-strip` | 叙事、连续场景 |
| `story-mountain` | 情节起伏 |
| `jigsaw` | 互相咬合的部分 |
| `venn-diagram` | 概念的重叠 |
| `winding-roadmap` | 旅程、里程碑 |
| `circular-flow` | 循环 |
| `dense-modules` | 高密度模块、数据多的指南 |

## 画风（21 种）

定义在 `references/styles/<画风>.md`。

| 画风 | 说明 |
|---|---|
| `craft-handmade` | 手绘、纸艺（默认） |
| `claymation` | 黏土小人 |
| `kawaii` | 日系可爱、粉彩 |
| `storybook-watercolor` | 水彩绘本 |
| `chalkboard` | 黑板粉笔 |
| `cyberpunk-neon` | 霓虹、未来感 |
| `bold-graphic` | 漫画、网点 |
| `aged-academia` | 复古科学插图 |
| `corporate-memphis` | 扁平矢量、鲜艳 |
| `technical-schematic` | 蓝图、工程图 |
| `origami` | 折纸 |
| `pixel-art` | 像素风 |
| `ui-wireframe` | 灰度线框图 |
| `subway-map` | 地铁线路图 |
| `ikea-manual` | 极简线稿说明书 |
| `knolling` | 俯拍平铺 |
| `pop-laboratory` | 蓝图网格、坐标标注、实验室感 |
| `morandi-journal` | 手绘涂鸦、莫兰迪暖色 |
| `retro-pop-grid` | 七十年代波普、瑞士网格、粗描边 |
| `hand-drawn-edu` | 马卡龙色块、手绘抖动线、火柴人 |
| `retro-popup-pop` | 复古弹窗拼贴、粗描边、平涂波普色 |

版式文件末尾的「Recommended Pairings」里有几个画风名在这里没有对应文件（如 `cartoon-hand-drawn`、`isometric-3d`、`graphic-novel`、`pop-art`、`paper-cutout`、`blueprint`、`da-vinci-notebook`），遇到时分别用 `craft-handmade`、`technical-schematic`、`bold-graphic`、`bold-graphic`、`craft-handmade`、`technical-schematic`、`aged-academia`。

## 推荐组合

| 内容 | 版式 + 画风 |
|---|---|
| 时间线、历史 | `linear-progression` + `craft-handmade` |
| 一步一步的教程 | `linear-progression` + `ikea-manual` |
| 两者对比 | `binary-comparison` + `corporate-memphis` |
| 层级 | `hierarchical-layers` + `craft-handmade` |
| 重叠关系 | `venn-diagram` + `craft-handmade` |
| 转化 | `funnel` + `corporate-memphis` |
| 循环 | `circular-flow` + `craft-handmade` |
| 技术结构 | `structural-breakdown` + `technical-schematic` |
| 指标 | `dashboard` + `corporate-memphis` |
| 教学 | `bento-grid` + `chalkboard` |
| 旅程 | `winding-roadmap` + `storybook-watercolor` |
| 分类合集 | `periodic-table` + `bold-graphic` |
| 选购指南 | `dense-modules` + `morandi-journal` |
| 技术指南 | `dense-modules` + `pop-laboratory` |
| 潮流指南 | `dense-modules` + `retro-pop-grid` |
| 教学示意图 | `hub-spoke` + `hand-drawn-edu` |
| 流程教程 | `linear-progression` + `hand-drawn-edu` |

用户的话里出现下面的词时，直接把对应的组合作为第一推荐：

| 用户说 | 版式 | 推荐画风 | 默认方向 |
|---|---|---|---|
| 高密度信息大图 | `dense-modules` | `morandi-journal`、`pop-laboratory`、`retro-pop-grid`、`retro-popup-pop` | 竖图 |
| 信息图 | `bento-grid` | `craft-handmade` | 横图。描述里加一句：画面简洁，留白充足，背景不要复杂纹理，只用简单的卡通元素和图标 |

## 三条原则

- 原文里的数字、引语、名称、术语照抄，不四舍五入，不改写，不补充原文没有的内容。
- 内容里出现密钥、口令这类信息时去掉，不放进图里。
- 先想清楚读者看完要明白哪 1 到 3 件事，再安排版面。

## 流程

### 1. 读内容，分析

读用户指定的文章或段落，没指定就读当前文章。按 `references/analysis-framework.md` 分析：主题、数据类型、复杂度（要点数）、语气、读者、读者看完要明白什么。那个文件末尾「Output Format」讲的是存成 `analysis.md`，这里不存文件，在对话里用几行写出结论即可。

### 2. 整理成结构化内容

按 `references/structured-content-template.md` 的格式在对话里整理：标题、读者看完要明白什么、每个区块的要点（照抄原文）、画什么、图上的文字、全部数据点。只写原文里有的。

### 3. 请用户确认

用一条消息列出下面几项，等用户回复后再继续：

1. **组合**：3 个以上「版式 + 画风」，每个一句理由，推荐的放第一个。
2. **方向**：横图、竖图、方图。
3. **语言**：只有内容的语言和用户说话的语言不一样时才问。

同时写明这次会生成一张图，会扣点数。

用户这次明确说了「直接生成」「不用确认」「按默认出图」时跳过确认，但出图前用一句话说明采用的组合和方向。

### 4. 写画面描述

读 `references/layouts/<版式>.md` 和 `references/styles/<画风>.md`，然后按下面的结构写：

```
Create a professional infographic following these specifications:

Layout: [版式名]. Style: [画风名]. Aspect ratio: [3:2 / 2:3 / 1:1]. Language: [语言].

Principles:
- Follow the layout structure precisely for information architecture
- Apply style aesthetics consistently throughout
- Keep information concise, highlight keywords and core concepts
- Use ample whitespace for visual clarity; maintain clear visual hierarchy
- Main title prominent and readable; labels clear and appropriately sized
- All text in the specified language

Layout guidelines:
[版式文件里的 Structure、Visual Elements、Text Placement]

Style guidelines:
[画风文件里的颜色、元素、字体规则]

Content:
[第 2 步整理好的内容]

Text labels:
[图上要出现的全部文字]
```

`dense-modules` 版式不要写「ample whitespace」那一条，按它自己的密度规则来。

`generate_image` 的 `prompt` 不能超过 4000 字。超了就先压缩画风说明，再精简每个区块的描述；数字和图上的文字不删。内容实在放不下一张图时，告诉用户，建议拆成两张或者减少区块。

### 5. 参考图

用户给了参考图时，先看图，判断用途：

- 想要的效果和它很接近：`image` 填这张图。用户这条消息附的图写「附件1」，仓库里的图写路径。一次只能填一张。
- 只借风格或配色：把线条、质感、主要色值写进描述。

### 6. 出图

调用 `generate_image`：

- `prompt`：画面描述。
- `size`：横图 1536x1024，竖图 1024x1536，方图 1024x1024。
- `alt`：用内容的语言写一句简短说明。
- `insert`：内容来自某篇文章、用户也想放进去时，填「结尾」或用户指定的位置；用户说了替换哪张图时改用 `replace`。

失败时重试一次。点数不足时停下来，把工具返回的提示和充值地址原样告诉用户。

### 7. 报告

告诉用户：主题、版式、画风、方向、语言、图片放在了哪里。请用户核对图里的数字和文字，信息图上字多，出错的可能比普通配图大。

## 修改

- 换版式或画风：和用户确认后重写描述，重新生成。旧图留着供比较。
- 图里的字错了、糊了：重写描述再生成，或者减少区块、换字更少的版式。
- 只改局部：`image` 填上一次的图，`prompt` 写清楚改什么、哪些保持不变。
