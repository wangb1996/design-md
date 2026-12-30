---
component_id: foundation-collapsible
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Collapsible / 可折叠区域

## 1. 定位

基础单一区域展开/收起 Primitive，只负责 Trigger、Content 与 open 状态协作。内容视觉、业务数据和持久化策略由上层 Owner 持有。

## 2. Token Ownership

Collapsible 自身**不需要消费 Foundation Surface / Border / Radius Token**。它不默认创建卡片、浮层或分隔线。

如 Trigger 需要 Button 视觉，应复用 Foundation Button；如 Content 需要 Card Surface，应由所属组件明确使用 Card，而不是由 Collapsible 隐式增加皮肤。

## 3. States / A11y

`closed / open / disabled`

- Trigger 必须暴露 `aria-expanded` 或等价状态；
- open / closed 不得只依赖图标旋转表达；
- 展开内容在关闭时不应继续占据不可见布局空间。

按[全局动效与中断恢复](../../../06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)核对减少动态效果、中途取消和最终可操作状态。

## 4. Boundary

- Collapsible 不持有业务数据、权限、路由或内容样式；
- 不等于 Accordion：Accordion 负责一组受控折叠项，Collapsible 只是单一区域 primitive；
- 禁止继续引用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
