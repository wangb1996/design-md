---
component_id: list-table-pagination
system_layer: application-atomic
category: application-lists
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 列表分页 / ListTablePagination

## 1. 组件定位

统一记录总数、每页条数、页码与前后翻页动作的列表分页原子组件。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/ListTablePagination.jsx`
- 样式：`apps/web/src/shared/ui/ListTablePagination.module.css`
- Owner：`shared/ui`

## 3. Props 合同

- `totalRecords: number`
- `pageSize: number`
- `currentPage: number`
- `onPageChange(page)`
- `onPageSizeChange?(pageSize)`
- `renderPageSizeControl?(context)`

## 4. 交互合同

- 当前页自动限制在有效页码范围；
- 页码变化只通过回调通知列表 Owner；
- 每页条数可使用统一菜单；
- 组件只负责分页交互，不请求数据、不持有列表记录。

## 5. 使用边界

通常由 `ApplicationRecordList` 或其他列表 Module 组合使用。
