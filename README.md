<p align="center">
  <img src="assets/logo.png" width="128" alt="Mory·茉莉">
</p>

# Mory·茉莉 创作技能

这里是 Mory·茉莉 的开源创作技能。Mory·茉莉 是一个本地的 Markdown 写作应用，自带写作助手；这些技能随应用一起安装，也可以单独拿去别的 Agent 里用。

每个技能是 `skills/` 下的一个文件夹，里面有一个 `SKILL.md`，格式是通用的 Agent Skills 格式：开头是名称和说明，后面是给 AI 的完整做法。

## 技能列表

| 文件夹 | 名称 | 做什么 |
|---|---|---|
| `article-outline` | 整理文章大纲 | 梳理文章结构，列出大纲，标出还缺的素材 |
| `title-ideas` | 拟几个标题 | 从不同角度拟五个标题，说明各自适合的读者 |
| `polish-writing` | 润色表达 | 保留原意和语气，让文字更简洁通顺 |
| `proofread` | 检查错别字和语病 | 找出错别字、语病和标点问题，逐条列出修改建议 |
| `natural-writing` | 去掉 AI 味 | 改掉套话、空话和模板化句式 |
| `generate-image` | 生成图片 | 为文章生成配图、封面、插画，或修改已有的图片 |
| `create-skill` | 创建技能 | 新建技能，修改和改进已有的自建技能 |

## 怎么用

**在 Mory·茉莉 里**：不用安装，这些技能已经在应用里。在写作助手的输入框里输入 `/` 选用，或者直接说要做什么，助手会自己读取对应的技能。

**在别的 Agent 里**：把需要的技能文件夹复制到那个 Agent 的技能目录。例如 Claude Code 是 `~/.claude/skills/`，复制后目录是 `~/.claude/skills/title-ideas/SKILL.md`。

前五个技能只有文字做法，在任何能读写文章的 Agent 里都能用。另外两个要注意：

- `generate-image` 在 Mory·茉莉 里用应用自带的 `generate_image` 工具。在别的 Agent 里，照 `SKILL.md` 里「不在 Mory·茉莉 里使用时」一节直接调用唯庸学习站的图片接口，需要你自己的 API 密钥。每张图片都会扣除账号的点数。仓库里没有任何密钥。
- `create-skill` 用的是 Mory·茉莉 的 `save_skill` 工具，只在 Mory·茉莉 里有用。

## 版本

每个技能的版本号写在 `SKILL.md` 开头的 `metadata.version` 里。`index.json` 列出全部技能、版本和每个文件的 SHA-256，由 `node scripts/build-index.mjs` 生成；改动技能后重新运行它，并提高那个技能的版本号。

## 许可

本仓库以 Apache License 2.0 发布，见 `LICENSE`。其中两个技能包含第三方的原文，说明见 `NOTICE`。
