---
component_id: foundation-badge
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Badge / 徽标

## 1. 定位

基础短标签 Primitive，用于状态、类别、计数或属性标记。Badge 负责紧凑排版与基础 tone，真实业务状态语义由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Text | `font.size.12 / line.height.16` | 12 / 16px |
| Weight | `font.weight.medium` | 500 |
| Neutral Surface | `color.neutral.bg.3` | #F2F2EF |
| Neutral Text | `color.neutral.fg.3` | #53534E |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Info | `color.blue.2` | #0071E3 |
| Success | `color.green.1` | #1FC16B |
| Warning | `color.orange.1` | #FF9E00 |
| Danger | `color.red.1` | #F23030 |
| Padding | `space.1 / space.2` | 4 / 8px |
| Radius | `radius.16` | 16px |

## 3. Boundary

- Tone 的业务含义必须由调用方明确提供，不从颜色反推状态；
- Badge 默认不是按钮；可点击能力需要上层组件明确交互与可访问语义；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
