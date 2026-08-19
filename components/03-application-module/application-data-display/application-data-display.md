---
component_id: application-data-display
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 数据展示容器 / ApplicationDataDisplay

> L5 Data Presentation 的统一承载与复用层。

## 1. 支持的 Data Presentation

- `DataTable`
- `CardList`
- `KanbanBoard`
- `Calendar`
- `Chart`
- `Timeline`

同一业务数据在 LIST 与 SPLIT 右侧使用同一展示组件，不复制“分栏专用表格/卡片”。

## 2. Page Mode 默认映射

| Page Mode | 默认 Data Presentation |
| --- | --- |
| LIST | DataTable / structured list |
| CARD | CardList |
| BOARD | KanbanBoard |
| CALENDAR | Calendar |
| SPLIT | 由 Right Content View Mode 决定 |

## 3. Foundation Token 边界

ApplicationDataDisplay 是**承载层**，不重新定义 DataTable / CardList / KanbanBoard / Calendar / Chart / Timeline 的内部视觉 Token。

当容器自身需要 Surface / Empty / Error 承载时，可引用：

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle state area | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Primary text | `color.neutral.fg.4` | #282722 |
| Secondary text | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Accent / Focus | `color.blue.2` | #0071E3 |
| Standard internal gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

具体 Presentation 的列宽、卡片宽度、泳道宽度、日历格点、图表图例等由对应 Presentation / Component Owner 持有。

## 4. Presentation Settings

用户可见设置名称必须具体：

| Data Presentation | 设置按钮 | 典型职责 |
| --- | --- | --- |
| DataTable / structured list | **列设置** | 列显隐、顺序、固定列、密度 |
| CardList | **卡片设置** | 卡片字段、摘要、密度 |
| KanbanBoard | **看板设置** | 泳道展示、卡片字段、密度 |
| Calendar | **日历设置** | 时间粒度、显示字段、周起始 |
| Chart | **图表设置** | 指标、维度、图例、展示项 |
| Timeline | **时间轴设置** | 时间字段、节点内容、密度 |

规则：

- 设置始终作用于当前 Data Presentation；
- 切换后按钮文案和设置面板同步更新；
- 各 Presentation 设置状态独立保存；
- 当前 Presentation 没有真实设置项时不渲染按钮且不留占位；
- 禁止统一显示“视图设置”。

## 5. SPLIT

```text
Right Content Controls
├─ View Mode Switch (optional)
└─ Presentation Settings Button (optional)
```

View Mode 只改变右侧 `dataPresentation`，不改变 `pageMode = SPLIT`、左侧 Locator、Business View 或查询条件。

## 6. 系统状态

必须支持：`Loading / Empty / Error / Partial Failure`，并读取 `../../../06-基础通用规范/03-系统状态页面/系统状态页面.md`。

## 7. 禁止事项

- 禁止 Data Display 拥有页面级 Search / Filters；
- 禁止 Presentation Settings 修改查询事实或 Page Mode；
- 禁止切换展示时无理由重置当前对象或来源滚动；
- 禁止用 `--application-* / --ui-*` 作为 Normative Token；
- 禁止容器重定义子 Presentation 的内部 Token。
