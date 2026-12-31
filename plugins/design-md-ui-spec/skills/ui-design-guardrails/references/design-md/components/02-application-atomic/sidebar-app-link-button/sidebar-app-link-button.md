---
component_id: sidebar-app-link-button
system_layer: application-atomic
category: entry-components
spec_version: v2.0.0-draft
---

# 应用快捷入口 / SidebarAppLinkButton

## 1. 定位

工作台业务应用快捷入口，由 `GlobalSidebar` 在列表/卡片上下文中复用。应用名称、摘要、类型和数量由调用方提供，本组件只承载入口结构与交互。

## 2. Props / State

- `active?: boolean`
- `children`

状态：`default / hover / active / focus-visible / disabled`。

## 3. Foundation Token 映射

平台列表行的默认底色、移入、选中、圆角和间距由 GlobalSidebar 统一定义，见[功能行悬停与选中](../../03-application-module/global-sidebar/global-sidebar.md#功能行悬停与选中)。下表中的 Surface、Hover、Active、Internal gap 与 Radius 仅用于卡片。

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0063C8 |
| Internal gap | `space.2` | 8px |
| Radius | `radius.16` | 16px |

平台收起时使用列表入口，按[平台侧栏占位](../../03-application-module/global-sidebar/global-sidebar.md#41-平台侧栏占位)放入居中的 40×40px 功能行，应用标识盒为 28×28px，移入和选中底色覆盖功能行。卡片展示不改变平台侧栏的外框宽度。

## 4. 交互

- 点击只触发父级 shortcut route；
- 当前应用由 `active` 表达；
- 列表/卡片呈现由 Sidebar 容器决定；
- 不在原子组件内读取或修改应用目录；
- 必须提供可访问名称。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止从外部 Catalog/源码决定视觉；
- 禁止让 Active 状态改变入口尺寸并引发布局跳动。
