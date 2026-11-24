---
component_id: foundation-resizable
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# ResizablePanelGroup / 可调整面板

## 1. 定位

基础可调整分区 Primitive，负责 Panel Group、Panel 与 Resize Handle 的拖动、键盘调节和基础焦点状态。初始比例、最小/最大尺寸和业务布局语义由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Divider / handle | `color.neutral.bg.5` | #DBD9CE |
| Handle hover | `color.neutral.bg.3` | #F5F5F3 |
| Handle text / icon | `color.neutral.fg.3` | #9A9994 |
| Focus / dragging cue | `color.primary` | #0071E3 |
| Handle radius | `radius.8` | 8px |
| Internal control gap | `space.1` | 4px |

## 3. Local Geometry / Interaction

```text
default divider thickness = 1px
```

- Panel size 由调用方以比例、最小值、最大值等显式配置；
- 拖动 Resize Handle 只改变当前 Panel Group 的局部尺寸；
- Handle 必须支持键盘调节和可访问 separator 语义；
- Focus / dragging 使用 blue.2，不改变 Divider 的基础几何。

## 4. Boundary

- Resizable 不决定 SPLIT Page Mode 的 Sidebar 宽度或业务区域结构；这些值仍由对应 Layout Owner 持有；
- Panel min/max、默认比例属于调用组件/布局合同，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
