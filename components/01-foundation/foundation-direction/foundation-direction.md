---
component_id: foundation-direction
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# DirectionProvider / 方向上下文

## 1. 定位

基础文本与布局方向上下文 Primitive，仅负责向子树提供 `ltr / rtl` 方向语义。

## 2. Token Ownership

DirectionProvider 当前**不消费任何 Foundation 视觉 Token**。它不创建 Surface、Text、Border、Spacing 或 Radius。

```text
direction = ltr | rtl
```

方向是语义上下文，不是 Design Token。

## 3. Boundary

- 子组件必须使用逻辑属性或自身 Direction 兼容规则响应上下文；
- DirectionProvider 不持有国际化文案、语言选择或业务布局；
- 禁止为方向上下文制造颜色、间距或圆角 alias；
- 禁止继续引用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
