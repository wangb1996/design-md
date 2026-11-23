---
component_id: foundation-context-menu
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# ContextMenu / 上下文菜单

## 1. 定位

基础上下文命令菜单 Primitive，负责触发、菜单 Panel、分组、子菜单、键盘导航与 disabled 状态。真实命令、权限与业务执行由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / shortcut | `color.neutral.fg.2` | #696865 |
| Border / divider | `color.neutral.bg.5` | #DBD9CE |
| Highlight | `color.neutral.bg.3` | #F5F5F3 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Danger command | `color.danger` | #E11919 |
| Panel radius | `radius.16` | 16px |
| Item gap | `space.2` | 8px |

## 3. States / A11y

`closed / open / highlighted / submenu-open / disabled / focus-visible`

- Highlighted 使用 bg.3；Focus 使用 blue.2；
- 子菜单必须保持明确层级与键盘可达；
- disabled 命令不得执行；
- destructive 命令可以使用 red.1，但确认策略由业务层决定。

## 4. Boundary

- ContextMenu 不持有业务权限、命令执行、路由或确认策略；
- 菜单位置与碰撞处理属于 Overlay 组件行为，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
