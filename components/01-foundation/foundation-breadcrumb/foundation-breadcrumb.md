---
component_id: foundation-breadcrumb
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Breadcrumb / 面包屑

## 1. 定位

基础层级路径导航 Primitive，负责展示祖先路径、当前位置与可访问导航结构。真实路由、权限和层级数据由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Current text | `color.neutral.fg.4` | #1F1E1A |
| Ancestor / separator | `color.neutral.fg.2` | #6E6C64 |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Focus | `color.primary` | #0071E3 |
| Item gap | `space.2` | 8px |
| Interactive radius | `radius.8` | 8px |

## 3. States / A11y

`default / hover / focus-visible / current`

- 当前项必须使用 `aria-current="page"` 或等价语义；
- Current 使用 fg.4，祖先项使用 fg.2；
- Hover 使用 bg.3，Focus 使用 blue.2；
- 最后一个当前位置默认不可重复导航。

## 4. Boundary

- Breadcrumb 不计算业务层级，也不持有路由权限；
- 页面确有层级时才显示，不为视觉装饰制造虚假路径；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
