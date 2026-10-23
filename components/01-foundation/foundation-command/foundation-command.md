---
component_id: foundation-command
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Command / 命令面板

## 1. 定位

基础命令检索与选择 Primitive，负责输入、分组、候选项、高亮、键盘导航与空状态。真实命令、路由、权限和执行逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / shortcut | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Highlight | `color.neutral.bg.3` | #F5F4F1 |
| Focus | `color.primary` | #0071E3 |
| Panel radius | `radius.16` | 16px |
| Item gap | `space.2` | 8px |

## 3. States / A11y

`idle / searching / highlighted / selected / disabled / empty / focus-visible`

- Highlighted 使用 bg.3；Focus 使用 blue.2；
- 键盘上下键移动高亮，Enter 执行当前命令；
- disabled 命令不得执行；
- 空结果必须有明确 Empty 状态。

## 4. Boundary

- Command 不持有真实命令权限、路由或业务执行；
- 搜索匹配策略如需业务定制，由上层显式配置；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
