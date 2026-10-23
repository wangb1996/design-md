---
component_id: foundation-dropdown-menu
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# DropdownMenu / 下拉菜单

## 1. 定位

基础触发式命令菜单 Overlay Primitive，负责 Trigger、Content、Item、Group、Separator、Submenu、键盘导航与焦点回归。业务命令、权限、确认和路由由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / shortcut | `color.neutral.fg.2` | #6E6C64 |
| Border / divider | `color.neutral.bg.5` | #DDDBD5 |
| Highlight | `color.neutral.bg.3` | #F5F4F1 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Danger command | `color.danger` | #D93025 |
| Panel radius | `radius.16` | 16px |
| Item padding / gap | `space.2 / space.3` | 8 / 12px |

## 3. States / A11y

`closed / open / highlighted / checked / submenu-open / disabled`

- Highlighted 使用 bg.3；
- checked / radio item 必须有结构语义，不只依赖颜色；
- disabled 命令不得执行；
- destructive item 可以使用 red.1，但实际确认策略由业务 Owner 决定。

## 4. Boundary

- DropdownMenu 不持有业务权限、命令执行、路由或确认策略；
- Content 最小/最大宽度与碰撞定位属于组件/调用合同，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
