---
component_id: application-global-action-panel
system_layer: application-module
category: application-overlays
spec_version: v2.0.0-draft
---

# 应用全局功能浮层 / ApplicationGlobalActionPanel

## 1. 定位

在当前应用上下文中统一承载运行总览、风险预警、消息、待办等应用级全局能力。属于 Shell Module，不承载页面级 Search、Filters、Page Mode 或对象动作。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0071E3 |
| Panel padding | `space.4` | 16px |
| Item gap | `space.2` | 8px |
| Panel radius | `radius.20` | 20px |
| Tooltip radius | `radius.8` | 8px |

## 3. Local Geometry

```text
popover preferred width = 720px
panel max-height        = min(680px, viewport available height)
trigger                  = 32 × 32px
trigger icon             = 18px
tooltip height           = 28px
tooltip inline padding   = 10px
```

实际 Popover 宽高必须受 viewport gutter 与可用高度约束。

## 4. 交互

- 面板内部切换不改变页面 hash；
- 外部点击与 Escape 关闭受控 Popover；
- Trigger 与 Panel Focus 关系可恢复；
- 设置类动作可以交由对应应用 Drawer / Dialog Owner；
- 导航层只装配入口，不复制 Panel 内部内容。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止把页面级业务动作、筛选、Page Mode 放入本组件；
- 禁止依赖外部项目源码决定 Panel 几何。
