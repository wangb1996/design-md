# design-md UI 规范插件

将 `design-md` v2.0 的 115 份权威 Markdown 打包成可公开安装的 Codex 插件。插件内的 `ui-design-guardrails` skill 用于设计、实现和验收 PC 端业务应用 UI；安装后不依赖仓库外的设计系统、代码或图标库补齐规范。

## 安装到 Codex

在安装了 Codex CLI 的终端运行：

```powershell
codex plugin marketplace add wangb1996/design-md@codex/publish-ui-design-skill
codex plugin add design-md-ui-spec@personal
```

然后新建一个 Codex task，并输入 `$ui-design-guardrails`，或直接描述 PC 业务应用的设计、实现或评审需求。

更新已安装版本：

```powershell
codex plugin marketplace upgrade personal
```

## 本地安装（不使用插件市场）

将目录 `plugins/design-md-ui-spec/skills/ui-design-guardrails` 复制到 `~/.agents/skills/ui-design-guardrails`。Codex 会自动发现变更；若未出现，请重启 Codex。

## 内容与边界

- 使用 `GENERATIVE-SPEC.md` 作为最高优先级生成合同；
- 保持 `pageType → pageMode → businessView → dataControl → dataPresentation` 五层模型；
- 所有设计事实只从各自的 Normative Owner 读取；
- 规范不具备确定性答案时登记 Spec Gap，不以 UI 框架默认值猜测。

原始规范来源：[`wangb1996/design-md`](https://github.com/wangb1996/design-md/tree/agent/design-md-v2-self-contained)，固定基线提交为 `d5d9bfaee91a2e4a4affbffba908b3a09915b687`。

Codex skills 与插件市场的官方说明见 [Build skills](https://developers.openai.com/plugins/build/skills) 和 [Plugin marketplace](https://learn.chatgpt.com/docs/developer-commands?surface=cli#cli-codex-plugin-marketplace)。
