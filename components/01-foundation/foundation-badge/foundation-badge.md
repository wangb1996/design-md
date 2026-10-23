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
| Neutral Surface | `color.neutral.bg.3` | #F5F4F1 |
| Neutral Text | `color.neutral.fg.3` | #4D4B45 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Info | `color.primary` | #0071E3 |
| Success | `color.success` | #0D8F50 |
| Warning | `color.warning` | #E68A00 |
| Danger | `color.danger` | #D93025 |
| Padding | `space.1 / space.2` | 4 / 8px |
| Radius | `radius.16` | 16px |

## 3. Boundary

- Tone 的业务含义必须由调用方明确提供，不从颜色反推状态；
- Badge 默认不是按钮；可点击能力需要上层组件明确交互与可访问语义；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
