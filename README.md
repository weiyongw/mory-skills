<p align="center">
  <img src="assets/logo.png" width="112" alt="Mory·茉莉">
</p>

<h1 align="center">Mory·茉莉</h1>

<p align="center">本地的 Markdown 写作应用，自带写作助手。文章保存在你自己电脑的文件夹里。</p>

<p align="center">
  <a href="https://mory.weiyong.wang"><b>官网</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/weiyongw/mory-skills/releases/latest"><b>下载</b></a>
  &nbsp;·&nbsp;
  <a href="#创作技能"><b>创作技能</b></a>
  &nbsp;·&nbsp;
  <a href="#在别的-agent-里使用"><b>在别的 Agent 里使用</b></a>
</p>

---

这个仓库放两样东西：

- **应用的安装包**，在[发布页](https://github.com/weiyongw/mory-skills/releases)。应用本身的源码不在这里。
- **应用自带的创作技能**，在 `skills/` 下，以 Apache 2.0 许可开源。

## 下载

| 系统 | 安装包 |
|---|---|
| Windows 10 / 11（64 位） | 在[最新版本](https://github.com/weiyongw/mory-skills/releases/latest)里下载 `.exe` |
| macOS，Apple 芯片（M1 及以后） | 在[最新版本](https://github.com/weiyongw/mory-skills/releases/latest)里下载 `mac-arm64.dmg` |
| macOS，Intel 芯片 | 在[最新版本](https://github.com/weiyongw/mory-skills/releases/latest)里下载 `mac-x64.dmg` |

- **在 Windows 上安装**：运行 `.exe`。出现「Windows 已保护你的电脑」时，点「更多信息」，再点「仍要运行」。
- **在 macOS 上安装**：打开 `.dmg`，把 Mory 拖进「应用程序」。第一次打开时如果提示「无法验证开发者」或「已损坏」，在「终端」运行 `xattr -dr com.apple.quarantine /Applications/Mory.app`，再打开。安装包还没有 Apple 的开发者签名。
- **登录**：应用免费，第一次打开时用唯庸学习站的账号登录。
- **更新**：有新版本时，Mory 窗口右上角会出现「更新」按钮，点「下载并安装」。文稿、设置和登录状态都会保留。

功能介绍和常见问题见[官网](https://mory.weiyong.wang)。

## 创作技能

每个技能是 `skills/` 下的一个文件夹，里面有一个 `SKILL.md`，格式是通用的 Agent Skills 格式：开头是名称和说明，后面是给 AI 的完整做法。

| 技能 | 文件夹 | 做什么 |
|---|---|---|
| 整理文章大纲 | [`article-outline`](skills/article-outline) | 梳理文章结构，列出大纲，标出还缺的素材 |
| 拟几个标题 | [`title-ideas`](skills/title-ideas) | 从不同角度拟五个标题，说明各自适合的读者 |
| 润色表达 | [`polish-writing`](skills/polish-writing) | 保留原意和语气，让文字更简洁通顺 |
| 检查错别字和语病 | [`proofread`](skills/proofread) | 找出错别字、语病和标点问题，逐条列出修改建议 |
| 去掉 AI 味 | [`natural-writing`](skills/natural-writing) | 改掉套话、空话和模板化句式 |
| 生成图片 | [`generate-image`](skills/generate-image) | 为文章生成配图、封面、插画，或修改已有的图片 |
| 创建技能 | [`create-skill`](skills/create-skill) | 新建技能，修改和改进已有的自建技能 |
| 卡兹克公众号长文 | [`khazix-writer`](skills/khazix-writer) | 用数字生命卡兹克的文风写公众号长文。引用自 [数字生命卡兹克](https://github.com/KKKKhazix/khazix-skills) 的开源技能，MIT 许可 |
| 去 AI 味（完整版） | [`anti-vibe-writing`](skills/anti-vibe-writing) | 完整的去 AI 味终稿处理，中英文、多种场景，可学习用户文风。引用自 [weijt606](https://github.com/weijt606/anti-vibe-writing) 的开源技能，MIT 许可 |
| 开头钩子 | [`viral-hooks`](skills/viral-hooks) | 写或检查内容的开头。引用自 [Artem Novitckii](https://github.com/artemnovitckii/content-skills) 的开源技能，MIT 许可 |
| 口播讲故事 | [`storytelling`](skills/storytelling) | 写或检查口播、叙事类内容的正文。引用自 [Artem Novitckii](https://github.com/artemnovitckii/content-skills) 的开源技能，MIT 许可 |
| 写得好懂 | [`dumbify`](skills/dumbify) | 把讲解类内容写得好懂。引用自 [Artem Novitckii](https://github.com/artemnovitckii/content-skills) 的开源技能，MIT 许可 |
| 视频标题和封面 | [`titles-and-thumbnails`](skills/titles-and-thumbnails) | 成对设计视频的标题和封面构思。引用自 [Muhammad Yasin](https://github.com/yaxeen/storytelling-skills) 的开源技能，MIT 许可 |
| 长视频脚本 | [`long-form-youtube`](skills/long-form-youtube) | 写 6 到 25 分钟长视频的提纲和脚本。引用自 [Muhammad Yasin](https://github.com/yaxeen/storytelling-skills) 的开源技能，MIT 许可 |
| 文章封面 | [`cover-image`](skills/cover-image) | 为文章生成封面图，可选类型、配色、画法、文字、氛围和字体。改编自 [宝玉（Jim Liu）](https://github.com/JimLiu/baoyu-skills) 的开源技能，MIT 许可 |
| 文章配图 | [`article-illustrator`](skills/article-illustrator) | 找出文章里适合放图的位置，逐张生成并放进对应段落。改编自 [宝玉（Jim Liu）](https://github.com/JimLiu/baoyu-skills) 的开源技能，MIT 许可 |
| 信息图 | [`infographic`](skills/infographic) | 把内容做成一张信息图，21 种版式和 21 种画风。改编自 [宝玉（Jim Liu）](https://github.com/JimLiu/baoyu-skills) 的开源技能，MIT 许可 |
| 小红书图片组 | [`xhs-images`](skills/xhs-images) | 把内容拆成一组竖版图文卡片，整组画法一致。改编自 [宝玉（Jim Liu）](https://github.com/JimLiu/baoyu-skills) 的开源技能，MIT 许可 |
| 营销文案 | [`copywriting`](skills/copywriting) | 写或改首页、落地页、定价页的文案。引用自 [Corey Haines](https://github.com/coreyhaines31/marketingskills) 的开源技能，MIT 许可 |

### 在 Mory·茉莉 里使用

不用安装，这些技能已经在应用里。在写作助手的输入框里输入 `/` 选用，或者直接说要做什么，助手会自己读取对应的技能。

### 在别的 Agent 里使用

把需要的技能文件夹复制到那个 Agent 的技能目录。例如 Claude Code 是 `~/.claude/skills/`，复制后目录是 `~/.claude/skills/title-ideas/SKILL.md`。

下面几个技能要注意，其余技能只有文字做法，在任何能读写文章的 Agent 里都能用：

- `generate-image` 在 Mory·茉莉 里用应用自带的 `generate_image` 工具。在别的 Agent 里，照 `SKILL.md` 里「不在 Mory·茉莉 里使用时」一节直接调用唯庸学习站的图片接口，需要你自己的 API 密钥。每张图片都会扣除账号的点数。仓库里没有任何密钥。
- `create-skill` 用的是 Mory·茉莉 的 `save_skill` 工具，只在 Mory·茉莉 里有用。
- `cover-image`、`article-illustrator`、`infographic`、`xhs-images` 的流程是按 Mory·茉莉 的 `generate_image` 工具写的，每生成一张图片都会扣除账号的点数。在别的 Agent 里要换成那个 Agent 自己的生图工具。

### 技能的版本

每个技能的版本号写在 `SKILL.md` 开头的 `metadata.version` 里。`index.json` 列出全部技能、版本和每个文件的 SHA-256，由 `node scripts/build-index.mjs` 生成；改动技能后重新运行它，并提高那个技能的版本号。

`index.sig` 是发布方对 `index.json` 的签名。Mory·茉莉 会定时从这个仓库同步自带技能，只接受签名有效、每个文件的 SHA-256 都对得上的内容。

## 许可

本仓库自己写的技能以 Apache License 2.0 发布，见 `LICENSE`。部分技能引用或改编了第三方的开源技能，原文按各自的许可（Apache 2.0 或 MIT）使用，许可全文在技能文件夹的 `LICENSE.txt` 里，来源和改动说明见 `NOTICE`。
