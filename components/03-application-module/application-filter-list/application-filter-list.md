---
component_id: application-filter-list
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 筛选列表 / ApplicationFilterList

## 1. 组件定位

在同一列表容器中组合查询工具栏、记录表、选择、批量动作与分页的标准筛选列表模块。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationFilterList.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationRecordList.module.css`
- Owner：`shared/ui/application`

## 3. 结构合同

`ApplicationFilterList` 通过 `queryToolbarProps` 创建 `ApplicationQueryToolbar`，并把查询工具栏与 `ApplicationRecordList` 装配到同一产品模块中；记录、批量栏和分页共享同一容器语义。

## 4. 交互合同

- 筛选、排序、搜索、视图切换与分页只更新模块受控状态；
- 模块不直接写业务路由或全局数据；
- 应用页面优先复用该 Module，不复制内部查询+列表结构；
- `toolbar / toolbarFooter` 只用于兼容或补充，不替代标准查询合同。

## 5. 依赖

主要依赖 `ApplicationQueryToolbar`、`ApplicationRecordList`、列表选择与分页相关组件。
