---
component_id: foundation-tooltip
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Tooltip / 文字提示

## 1. 定位

基础短文本提示 Overlay Primitive，用于 hover / keyboard focus 时补充控件名称或简短解释。Tooltip 负责 Trigger、Content、定位与延迟开关，不承载必须完成的业务交互。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Tooltip Surface | `color.neutral.fg.4` | #1F1E1A |
| Tooltip Text | `color.neutral.bg.1` | #FFFFFF |
| Secondary reference | `color.neutral.fg.2` | #696865 |
| Padding | `space.1 / space.2` | 4 / 8px |
| Radius | `radius.8` | 8px |
| Font | `font.size.12 / line.height.16` | 12 / 16px |

## 3. Interaction / A11y

- hover 与 keyboard focus 都必须能够触发 Tooltip；
- Tooltip 不接收必须操作的焦点元素；
- Trigger 本身仍需有可访问名称，Tooltip 不能成为唯一的语义补丁；
- 文本应简短，复杂帮助内容使用 Popover / Help 区域。

## 4. Boundary

- Tooltip 不持有业务状态、权限、路由或确认动作；
- delay、side、offset、max-width 属于组件/调用合同，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
