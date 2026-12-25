<p align="center">
  <img src="assets/logo.png" width="128" alt="Mory·茉莉">
</p>

# Mory·茉莉

Mory·茉莉 是一个本地的 Markdown 写作应用，自带写作助手。文章保存在你自己电脑的文件夹里。这个仓库放两样东西：应用的安装包，和应用自带的开源创作技能。

## 下载

<!-- download:start -->
安装包正在准备。
<!-- download:end -->

以前的版本在[发布页](https://github.com/weiyongw/mory-skills/releases)。应用免费，第一次打开时要用唯庸学习站的账号登录。

### 在 Windows 上安装

1. 运行下载的 `.exe`，它会自己装好并打开 Mory。
2. 如果出现蓝色的「Windows 已保护你的电脑」，点「更多信息」，再点「仍要运行」。出现这个提示是因为安装包还没有购买代码签名证书。

### 在 macOS 上安装

1. 打开下载的 `.dmg`，把 Mory 拖进「应用程序」文件夹。请不要直接在磁盘映像里运行，那样以后不能在应用里更新。
2. 第一次打开时，系统会提示「Apple 无法验证“Mory”」。点「完成」，打开「系统设置 → 隐私与安全性」，在页面下方找到 Mory，点「仍要打开」。macOS 14 及更早的系统也可以在「应用程序」里按住 Control 点 Mory，选「打开」。
3. 也可以在「终端」里运行下面这一行，效果相同：

   ```
   xattr -dr com.apple.quarantine /Applications/Mory.app
   ```

这一步只在第一次安装时需要。出现这个提示是因为应用还没有经过 Apple 公证。

### 更新

Windows 和 macOS 的做法相同：

1. 有新版本时，Mory 窗口右上角会出现「更新」按钮。也可以在左下角的账号菜单里点「检查更新」。
2. 点开可以看到新版本的说明，点「下载并安装」。
3. 下载完成后点「重启并安装」，Mory 会关闭、换成新版本并重新打开。在 macOS 上不会再出现上面的系统提示。

文稿、设置和登录状态都会保留。Mory 只安装通过签名校验的更新。你也可以在这里下载新的安装包，直接安装在旧版本上。

## 创作技能

下面是 Mory·茉莉 的开源创作技能。它们随应用一起安装，也可以单独拿去别的 Agent 里用。

每个技能是 `skills/` 下的一个文件夹，里面有一个 `SKILL.md`，格式是通用的 Agent Skills 格式：开头是名称和说明，后面是给 AI 的完整做法。

### 技能列表

| 文件夹 | 名称 | 做什么 |
|---|---|---|
| `article-outline` | 整理文章大纲 | 梳理文章结构，列出大纲，标出还缺的素材 |
| `title-ideas` | 拟几个标题 | 从不同角度拟五个标题，说明各自适合的读者 |
| `polish-writing` | 润色表达 | 保留原意和语气，让文字更简洁通顺 |
| `proofread` | 检查错别字和语病 | 找出错别字、语病和标点问题，逐条列出修改建议 |
| `natural-writing` | 去掉 AI 味 | 改掉套话、空话和模板化句式 |
| `generate-image` | 生成图片 | 为文章生成配图、封面、插画，或修改已有的图片 |
| `create-skill` | 创建技能 | 新建技能，修改和改进已有的自建技能 |

### 怎么用

**在 Mory·茉莉 里**：不用安装，这些技能已经在应用里。在写作助手的输入框里输入 `/` 选用，或者直接说要做什么，助手会自己读取对应的技能。

**在别的 Agent 里**：把需要的技能文件夹复制到那个 Agent 的技能目录。例如 Claude Code 是 `~/.claude/skills/`，复制后目录是 `~/.claude/skills/title-ideas/SKILL.md`。

前五个技能只有文字做法，在任何能读写文章的 Agent 里都能用。另外两个要注意：

- `generate-image` 在 Mory·茉莉 里用应用自带的 `generate_image` 工具。在别的 Agent 里，照 `SKILL.md` 里「不在 Mory·茉莉 里使用时」一节直接调用唯庸学习站的图片接口，需要你自己的 API 密钥。每张图片都会扣除账号的点数。仓库里没有任何密钥。
- `create-skill` 用的是 Mory·茉莉 的 `save_skill` 工具，只在 Mory·茉莉 里有用。

### 技能的版本

每个技能的版本号写在 `SKILL.md` 开头的 `metadata.version` 里。`index.json` 列出全部技能、版本和每个文件的 SHA-256，由 `node scripts/build-index.mjs` 生成；改动技能后重新运行它，并提高那个技能的版本号。

## 许可

本仓库以 Apache License 2.0 发布，见 `LICENSE`。其中两个技能包含第三方的原文，说明见 `NOTICE`。
