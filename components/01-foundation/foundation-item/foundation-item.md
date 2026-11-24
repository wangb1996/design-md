---
component_id: foundation-item
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Item / 列表项

## 1. 定位

基础内容列表项 Primitive，用于组织 Leading、Content、Description 与 Trailing 等通用结构。是否可点击、选择、导航或执行动作由上层 Owner 明确。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Description | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Gap | `space.2 / space.3` | 8 / 12px |
| Radius | `radius.16` | 16px |

## 3. Boundary

- Item 默认只是结构容器，不自动成为 Button、Link 或 selectable row；
- 交互能力必须由上层明确语义并补充键盘行为；
- 不持有业务路由、权限或选择状态；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
