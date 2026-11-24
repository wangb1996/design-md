---
component_id: foundation-sidebar
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Sidebar / 侧边栏

## 1. 定位

基础侧边导航容器 Primitive，负责 Header / Content / Footer、Group、Menu Item、折叠与基础键盘状态。具体业务目录、Shell 宽度、路由和权限由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Hover / active-neutral | `color.neutral.bg.3` | #F5F5F3 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Item radius | `radius.16` | 16px |
| Group / item gap | `space.2 / space.3` | 8 / 12px |

## 3. States / A11y

`expanded / collapsed / hover / current / focus-visible / disabled`

- Current 必须来自真实导航状态；
- Hover 使用 bg.3，Focus 使用 blue.2；
- collapsed 时 icon-only 项必须提供可访问名称或 Tooltip；
- 展开/折叠不能改变业务路由状态。

## 4. Boundary

- Foundation Sidebar 不等于 Application `global-sidebar`，也不等于 Page Mode SPLIT 的左侧内容区；
- Shell 宽度、业务分组、应用目录和路由属于上层 Owner；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
