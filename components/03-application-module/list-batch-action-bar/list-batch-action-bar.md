---
component_id: list-batch-action-bar
system_layer: application-module
category: application-lists
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 批量操作栏 / ListBatchActionBar

## 1. 组件定位

列表选择后出现的统一批量操作模块。项目合同将其视为完整列表任务结构的一部分，因此归入 `application-module`。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/ListBatchActionBar.jsx`
- 样式：`apps/web/styles/21-list-batch-actions.css`
- Owner：`shared/ui`

## 3. Props 合同

- `selectedCount: number`
- `actions: Action[]`
- `onClear?: () => void`

## 4. 交互合同

- `selectedCount = 0` 时隐藏；
- 清空只影响当前列表 selection；
- 动作顺序与业务文案由调用方提供；
- 布局、选择摘要和清空行为由共享组件维护。

## 5. 依赖

主要与 `ApplicationRecordList`、`ListSelectionCheckbox`、`SystemButton` 协同使用。
