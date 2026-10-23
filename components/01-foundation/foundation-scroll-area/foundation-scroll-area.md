---
component_id: foundation-scroll-area
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# ScrollArea / 滚动区域

## 1. 定位

基础局部滚动 Primitive，负责 Viewport、Scrollbar 与 Thumb 的可用滚动结构。滚动 Owner、内容高度、恢复位置与业务分页由上层组件或布局明确。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Thumb | `color.neutral.bg.5` | #DDDBD5 |
| Thumb hover | `color.neutral.fg.1` | #757169 |
| Track | `color.neutral.bg.2` | #FAFAF9 |
| Focus | `color.primary` | #0071E3 |
| Thumb radius | `radius.16` | 16px |

## 3. Local Geometry / Scroll Contract

```text
scrollbar thickness = 8px
```

- 只有明确拥有局部溢出的区域才创建 ScrollArea；
- ScrollArea 不自动改变页面主 Scroll Owner；
- 横向与纵向滚动方向由内容需求显式决定；
- Scrollbar 不得覆盖关键内容或操作入口。

## 4. Boundary

- 页面 Canvas、SPLIT、Table 等谁拥有滚动由对应 Layout / Component Owner 决定；
- 滚动恢复、无限加载、分页与数据请求不属于本组件；
- Scrollbar thickness 属于组件 Owner，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
