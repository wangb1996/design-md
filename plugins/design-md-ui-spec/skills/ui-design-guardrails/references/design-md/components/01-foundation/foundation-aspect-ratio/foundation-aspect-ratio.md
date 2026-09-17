---
component_id: foundation-aspect-ratio
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# AspectRatio / 宽高比容器

## 1. 定位

基础比例约束 Primitive，只负责保持子内容的宽高比。它本身不创建 Surface、Text、Border、Radius 或业务状态。

## 2. Token / Geometry Ownership

AspectRatio 当前**不需要消费 Foundation Color / Typography Token**。

```text
ratio = component prop / explicit owner value
```

常见 `1:1 / 4:3 / 16:9` 只是调用场景，不登记为 Foundation Token。具体比例由使用该容器的组件或内容 Owner 明确提供。

## 3. Boundary

- 不负责图片、视频或图表的 object-fit / crop 业务策略，除非调用组件明确声明；
- 不创建背景、边框、圆角或阴影；
- 不持有 Loading / Error / Empty；
- 禁止继续引用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
