---
component_id: application-primary-navigation
system_layer: application-module
category: application-primary-navigation
spec_version: v2.0.0-draft
---

# 应用一级导航 / ApplicationPrimaryNavigation

## 1. 定位

应用一级导航负责应用身份与应用级全局动作，是 Application Shell 的稳定模块。页面级业务动作、Page Mode、Search、Filters 不进入本层。

## 2. 标准结构

```text
Application Primary Navigation
├─ Application Identity
│  ├─ Application Logo
│  └─ Title + Description
└─ Application Global Actions
```

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Description | `font.size.12 / line.height.16` | 12 / 16px |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Logo surface / hover | `color.neutral.bg.3` | #F2F2EF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Accent / Focus | `color.blue.2` | #0071E3 |
| Identity gap | `space.2` | 8px |
| Actions gap | `space.2` | 8px |
| Row padding | `space.3` | 12px |
| Logo radius | `radius.12` | 12px |
| Utility radius | `radius.16` | 16px |

## 4. Local Geometry

与 Outer Shell Owner 保持一致：

| Property | Standard | Compact |
| --- | ---: | ---: |
| Row height | 64px | 52px |
| Identity height | 48px | 40px |
| Application Logo | 48px | 40px |
| Mock logo glyph | 24px | 24px |
| Utility action | 32 × 32px | 32 × 32px |
| Utility icon | 20px | 20px |
| Compact title max-width | 220px | 220px |

## 5. 交互

- 应用身份始终可识别；
- Logo 真实资产不可用时使用已登记 SVG/Fallback，不留空位；
- 全局动作由 `ApplicationGlobalActionPanel` 或对应 Action Owner 持有；
- 设置 Route 与 Popover/Panel state 不混用；
- Focus-visible 使用 `color.blue.2 (#0071E3)`；
- 页面不得把新建、导出等页面级动作搬到 Primary Navigation。

## 6. 响应式

- Compact Row 52px；
- Logo 缩为 40px；
- Description 可隐藏；
- Application Title 必须保留，超长使用 ellipsis；
- Global Actions 保持核心入口可访问；
- 200% zoom 下应用身份和主要全局动作可访问。

## 7. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止业务页面重定义 Primary Navigation；
- 禁止把页面级动作、Page Mode 或 Data Control 放入本层；
- 禁止依赖外部源码决定几何或色值。
