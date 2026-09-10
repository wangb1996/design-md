---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
repository_commit: 02395bdf18b3b14e39c51c2b6c33f4d04f94cbe1
---

# 分栏分组导航 / ApplicationSplitListSidebar

## 1. 组件定位

标准分栏内容中的左侧分组导航模块，提供标题、搜索/筛选入口、分组卡片与当前分组状态。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationSplitListSidebar.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationSplitListSidebar.module.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `items: SplitSidebarItem[]`
- `activeItemId?: string`
- `onItemSelect(item)`
- `title?: string`
- `variant?: 'default' | 'filter'`
- `searchValue / onSearchValueChange` 与搜索占位/可访问名称，由调用方受控
- `searchAction?: ReactNode` — 默认搜索行右侧的独立动作插槽
- `hideHeader?: boolean` — 隐藏标题与搜索/筛选行，直接显示导航项
- 筛选变体的 `filterOptions / filterGroups / filterValue / onFilterValueChange` 由调用方传入

## 4. 交互合同

- 分组选择只通过回调上报；
- 默认搜索入口不自行持有页面查询状态；
- 筛选变体只上报选中条件；
- 页面级更新时间与主操作不进入该 Sidebar。

### 4.1 已确认装配变体

| 组件配置 | 显示结构 | 使用场景 |
| --- | --- | --- |
| `default` | 标题 → 搜索与可选动作 → 导航项 | 分类、项目、对象、工作域定位 |
| `filter` | 标题 → 共享筛选 → 分组导航项 | 用稳定维度筛选导航范围 |
| `hideHeader = true` | 仅导航项 | 固定档案组件的业务栏目导航 |

- `searchAction` 位于搜索行右侧，不是标题区动作；LEDGER 在这里放页面结构菜单。
- 组件不自行搜索业务记录；调用方过滤导航项并回传 `items`，导航项数量可显示当前查询范围下的计数。
- 当前项通过 `activeItemId` 与可访问状态表达；切换只上报当前项。
- 隐藏标题同时隐藏搜索行及其动作，不留下空高度；右侧 Header 与列/视图配置由 Page Type 负责。
- 这些是组件配置，不新增 Page Layout 或第 8 种 SPLIT Variant。固定档案组件能力不代表当前占位业务 Tab 已挂载。

## 5. 边界

这是内容区 Module，不代表页面空间布局本身。调用方负责把它放入适当的分栏结构。
