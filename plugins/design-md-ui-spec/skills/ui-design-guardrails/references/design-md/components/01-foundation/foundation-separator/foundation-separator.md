---
component_id: foundation-separator
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Separator / 分割线

## 1. 定位

基础视觉/语义分隔 Primitive，用于在同一结构中区分相邻内容区域。它不承载文本、业务状态或交互。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Divider | `color.neutral.bg.5` | #DBD9CE |

## 3. Local Geometry / A11y

```text
thickness = 1px
orientation = horizontal | vertical
```

- 纯装饰性分割线使用 presentation 语义；
- 当分隔表达真实内容结构时，使用适当 separator 语义；
- Orientation 与真实视觉方向一致。

## 4. Boundary

- Separator 不创建 Surface、Text、Radius 或 Shadow；
- 1px thickness 属于组件合同，不提升为 Foundation Token；
- 页面是否需要 Divider 由所属结构 Owner 决定；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
