---
component_id: global-sidebar
system_layer: application-module
category: workbench-sidebar
spec_version: v2.0.0-draft
---

# 工作台侧边栏 / GlobalSidebar

## 1. 定位

工作台壳层的完整侧边导航模块，承载常用工具、管理模块和业务应用快捷方式。它不是 SPLIT Page Mode 的 Left Sidebar。

## 2. 结构

```text
GlobalSidebar
├─ Common Tools
├─ Divider
├─ Management Modules
├─ Divider
└─ Business Applications
```

内部复用 `SidebarRailButton` 与 `SidebarAppLinkButton`。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Divider | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Group gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Sidebar padding | `space.3` | 12px |

## 4. Local Geometry

```text
common tool / management icon box = 36px
business application logo box     = 36px
```

全局导航栏贯穿应用视口高度并固定在最左侧。默认展开宽度为 180px，可在 180–260px 范围内调整；折叠宽度为 56px。右侧应用主区必须按当前实际宽度完整偏移，不能覆盖、挤压或重复绘制全局导航。

业务应用列表/卡片切换属于 GlobalSidebar 内部状态，不进入 Foundation Token；导航栏宽度也不是 Page Mode 或页面内容的可选布局。

## 5. 交互

- 展开态显示完整菜单；
- 收起态仍保留三组语义与两条 Divider；
- 折叠后业务应用入口恢复已登记列表模式；
- 列表/卡片展示状态只影响 Sidebar 内部；
- Route 点击只上报统一导航意图；
- 折叠态 Icon-only 必须提供 Tooltip / accessible name。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止把 GlobalSidebar 当作 SPLIT Left Sidebar；
- 禁止页面复制 Sidebar 内部结构；
- 禁止引用外部生产 CSS 作为生成依赖。
