---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 分栏定位导航 / ApplicationSplitListSidebar

## 1. 定位

SPLIT Left Sidebar 中的定位/目录模块，提供标题、目录搜索、分组/对象列表、当前选择和可选目录设置。

它不是 SPLIT 布局本身，不拥有页面级 Page Mode Switch。

## 2. 标准结构

```text
ApplicationSplitListSidebar
├─ Title / Summary (optional)
├─ Directory Search (optional)
├─ Locator / Directory Items
└─ Directory Settings (optional)
```

## 3. Props

- `items: SplitSidebarItem[]`
- `activeItemId?: string`
- `onItemSelect(item)`
- `title?: string`
- 搜索/目录参数由调用方受控传入

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / Divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Item gap | `space.2` | 8px |
| Section gap | `space.3` | 12px |
| Item padding | `space.2` | 8px |
| Item radius | `radius.16` | 16px |

Sidebar 360px / 300px 宽度由 SPLIT Layout Owner 持有，本组件不重复定义。

## 5. 交互

- Item 选择只通过回调上报；
- Directory Search 不自行持有页面级 Query 状态；
- 当前选择使用 `color.blue.2 (#0071E3)` 或明确选中标记；
- 页面级更新时间、页面主动作、Page Mode 不进入 Sidebar；
- 右侧 View Mode / Presentation Settings 不进入 Sidebar。

## 6. 响应式

组件填满 SPLIT 分配的 Sidebar 宽度；内容过长时本区域可有受控纵向滚动。Compact 宽度由 SPLIT Owner 从 360px 调整为 300px，本组件只保证内容在该宽度下可读。

## 7. 禁止事项

- 禁止把 Page Mode Switch 放入 Left Sidebar；
- 禁止消费 `--application-* / --ui-*`；
- 禁止本组件定义 SPLIT 根宽度；
- 禁止依赖外部源码决定颜色/间距。
