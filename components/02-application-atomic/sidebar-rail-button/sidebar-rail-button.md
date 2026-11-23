---
component_id: sidebar-rail-button
system_layer: application-atomic
category: entry-components
spec_version: v2.0.0-draft
---

# 菜单栏按钮 / SidebarRailButton

## 1. 定位

工作台工具 Rail 的语义入口按钮，由 `GlobalSidebar` 组合使用。组件表达入口视觉和局部交互，不持有业务权限、目录或路由状态。

## 2. Props / State

- `active?: boolean`
- `ai?: boolean`
- icon / copy / optional badge 由调用方提供

状态：`default / hover / active / focus-visible / disabled`。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0071E3 |
| Content gap | `space.2` | 8px |
| Radius | `radius.16` | 16px |

Control size、折叠态尺寸、Badge 几何属于 SidebarRailButton / GlobalSidebar 的局部合同，不进入 Foundation Token。

## 4. 交互

- 点击只向父级回传导航意图；
- `active` 只表达当前入口，不拥有路由状态；
- icon-only 折叠态必须由 Sidebar 提供可访问 Tooltip；
- 不与 `SidebarAppLinkButton` 合并，两者业务语义不同。

## 5. 禁止事项

- 禁止使用 `--application-* / --ui-*`；
- 禁止依赖外部项目源码补齐视觉；
- 禁止仅使用 Icon 且没有可访问名称。
