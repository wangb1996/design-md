---
component_id: foundation-menubar
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Menubar / 菜单栏

## 1. 定位

基础横向菜单命令 Primitive，负责顶层 Trigger、菜单 Panel、子菜单与键盘导航。真实命令、权限和业务执行由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Highlight | `color.neutral.bg.3` | #F5F4F1 |
| Focus / open cue | `color.primary` | #0071E3 |
| Radius | `radius.16` | 16px |
| Item gap | `space.2` | 8px |

## 3. States / A11y

`closed / open / highlighted / submenu-open / disabled / focus-visible`

- 顶层菜单支持左右键导航，Panel 内使用上下键导航；
- Highlight 使用 bg.3；Focus 使用 blue.2；
- disabled 命令不得执行；
- Open 状态必须有结构语义，不只依赖颜色。

## 4. Boundary

- Menubar 不持有业务权限、路由或命令执行；
- 菜单几何与 Overlay 定位由本组件持有，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
