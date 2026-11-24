---
component_id: foundation-card
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Card / 卡片

## 1. 定位

基础内容 Surface Primitive，用于可独立阅读、重复出现或需要明确内容分组的区域。Card 持有自身 Surface、Border、Radius 与两档内部密度；业务内容、网格位置和交互由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Description | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Default density | `space.4` | 16px |
| Small density | `space.3` | 12px |
| Radius | `radius.20` | 20px |

## 3. Variants / Local Contract

只注册两档密度：

```text
default → 16px internal rhythm
sm      → 12px internal rhythm
```

两档统一使用 20px Radius。Card 默认**没有装饰性阴影**；信息层级不得依赖默认漂浮效果。

结构可包含：`Header / Title / Description / Action / Content / Footer`。未使用的分区不保留空位。

## 4. Boundary

- Content Surface 不等于 Foundation Card；List / Card / Board 等外层内容背景 Surface 默认无 Border、无 Shadow，不得仅因白底和圆角就套用本 Primitive；
- Card 本身不强制可点击；如果业务把整卡定义为动作，调用方必须补充真实键盘与可访问语义；
- 普通 Table、Canvas 或简单布局块不应为了“卡片感”机械包裹 Card；
- 业务页面可以控制 Card 的布局位置、跨度与内容，但不得重定义其基础 Surface、Radius、Border 或内部 density；
- 禁止使用 `--card`、`--card-foreground`、`--ds-color-surface / text / text-secondary / border` 等实现/旧 alias 作为 v2 正式合同。
