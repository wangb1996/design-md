---
component_id: foundation-hover-card
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# HoverCard / 悬停卡片

## 1. 定位

基础非模态预览 Overlay Primitive，用于在 hover / focus 时补充目标对象的简要上下文。它负责 Trigger、Content、延迟开关与基本焦点可达；真实对象信息、动作和数据加载由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Padding | `space.3` | 12px |
| Content gap | `space.2` | 8px |
| Radius | `radius.16` | 16px |

## 3. Local Geometry / Interaction

```text
default max width = 320px
```

- hover 与 keyboard focus 都必须可以触发同等信息；
- HoverCard 不获取焦点陷阱，不阻断页面；
- 关闭后原页面焦点保持稳定；
- 不应放置必须完成的关键业务动作。

## 4. Boundary

- HoverCard 不持有业务对象加载、权限或路由；
- 宽度与开关延迟属于组件 Owner，不提升为 Foundation Token；
- 需要明确点击交互或复杂表单时使用 Popover / Dialog 等更适合的组件；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
