---
component_id: foundation-tabs
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Tabs / 标签页

## 1. 定位

基础同层内容切换 Primitive，负责 TabList、Tab Trigger、Tab Panel、selected 与键盘导航。Business View、二级导航、状态 Tabs 等具体业务语义由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Text | `color.neutral.fg.4` | #282722 |
| Inactive | `color.neutral.fg.2` | #878682 |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Divider / border | `color.neutral.bg.5` | #DAD9D3 |
| Selected / focus | `color.blue.2` | #0071E3 |
| Trigger radius | `radius.16` | 16px |
| Trigger gap | `space.2` | 8px |

## 3. States / A11y

`inactive / hover / selected / focus-visible / disabled`

- Selected 必须通过 `aria-selected` 或等价 Tabs 语义表达；
- Inactive 使用 fg.2，Selected 使用 fg.4 + blue.2 选中提示；
- Hover 使用 bg.3，Focus 使用 blue.2；
- 键盘左右键在 TabList 中切换焦点。

## 4. Boundary

- Foundation Tabs 不决定 Tab 的业务含义、路由同步或内容数据；
- Application Secondary Navigation 的“Icon + Label”是其 Module 专属合同，不自动扩展到所有 Foundation Tabs；
- Page Mode / View Mode / Business View 不得因为视觉相似而合并成同一状态；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
