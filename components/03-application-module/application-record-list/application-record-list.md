---
component_id: application-record-list
system_layer: application-module
category: application-lists
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 列表 / ApplicationRecordList

## 1. 组件定位

统一业务记录表模块，负责列定义、记录行、选择、行操作与分页插槽的稳定装配。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationRecordList.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationRecordList.module.css`、`apps/web/src/shared/ui/ListTableShell.module.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `columns: ApplicationRecordColumn[]`
- `rows: unknown[]`
- `renderCell(context)`
- `renderRowActions(context)`
- `tableMinWidth`
- `tableProps`

## 4. 交互合同

- 选择与批量操作只作用于当前列表上下文；
- 行内按钮不得触发行详情；
- 操作列在横向滚动场景固定在右侧；
- 容器更宽时表格铺满，较窄时遵循最小宽度并由表格容器承担横向滚动；
- 业务页面只提供数据、列和动作，不复制共享表格视觉。
