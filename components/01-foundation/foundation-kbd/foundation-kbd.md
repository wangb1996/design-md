---
component_id: foundation-kbd
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Kbd / 键盘按键

## 1. 定位

基础键盘快捷键提示 Primitive，只用于展示键名或快捷键组合，不承担可点击按钮语义。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Text | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.3` | #F5F4F1 |
| Text Color | `color.neutral.fg.3` | #4D4B45 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Padding | `space.1 / space.2` | 4 / 8px |
| Radius | `radius.8` | 8px |

## 3. Boundary

- Kbd 是纯展示，不触发快捷键本身；
- 快捷键监听、冲突和平台差异由所属 Command / Feature Owner 持有；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
