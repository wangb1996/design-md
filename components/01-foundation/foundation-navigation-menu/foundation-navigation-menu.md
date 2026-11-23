---
component_id: foundation-navigation-menu
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# NavigationMenu / 导航菜单

## 1. 定位

基础导航菜单 Primitive，负责 Trigger、链接、可展开内容与键盘导航。真实路由、模块权限和业务导航结构由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Hover / highlighted | `color.neutral.bg.3` | #F5F5F3 |
| Focus / current cue | `color.primary` | #0071E3 |
| Panel radius | `radius.16` | 16px |
| Item gap | `space.2 / space.3` | 8 / 12px |

## 3. States / A11y

`default / hover / open / current / focus-visible / disabled`

- Current 必须来自真实导航状态；
- Hover 使用 bg.3；Focus 使用 blue.2；
- Open / current 不得只依赖颜色；
- 键盘可以访问 Trigger、Link 与展开内容。

## 4. Boundary

- NavigationMenu 不持有真实路由、权限、Page Mode 或 Business View；
- Application Primary / Secondary Navigation 的产品语义继续由对应 Module 持有；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
