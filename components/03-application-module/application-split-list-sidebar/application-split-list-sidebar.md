---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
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
- 搜索或筛选相关受控参数由调用方传入

## 4. 交互合同

- 分组选择只通过回调上报；
- 默认搜索入口不自行持有页面查询状态；
- 筛选变体只上报选中条件；
- 页面级更新时间与主操作不进入该 Sidebar。

## 5. 边界

这是内容区 Module，不代表页面空间布局本身。调用方负责把它放入适当的分栏结构。
