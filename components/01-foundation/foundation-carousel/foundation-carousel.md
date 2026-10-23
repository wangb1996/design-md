---
component_id: foundation-carousel
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Carousel / 轮播

## 1. 定位

基础横向/纵向内容轮播 Primitive，负责 Viewport、Track、Slide、Previous / Next 与键盘可访问性。内容数据、自动播放策略和业务跳转由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #6E6C64 |
| Control Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Focus | `color.primary` | #0071E3 |
| Slide gap | `space.3` | 12px |
| Control radius | `radius.16` | 16px |

## 3. States / Boundary

`idle / previous-disabled / next-disabled / focus-visible`

- Previous / Next 的 disabled 状态必须与真实边界同步；
- 不默认自动播放；若业务启用自动播放，必须提供暂停能力；
- Carousel 不持有业务内容、路由或推荐算法；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
