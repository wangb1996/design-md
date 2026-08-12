---
component_id: list-selection-checkbox
system_layer: application-atomic
category: application-lists
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 列表选择框 / ListSelectionCheckbox

## 1. 组件定位

业务列表选择列的统一复选框原子组件。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/ListSelectionCheckbox.jsx`
- 样式：`apps/web/styles/21-list-batch-actions.css`
- Owner：`shared/ui`

## 3. Props 合同

- `checked?: boolean`
- `indeterminate?: boolean`
- `onCheckedChange?(checked)`
- 必须提供可访问名称

## 4. 交互合同

- 支持未选、已选、半选与禁用状态；
- 状态变化不得触发行详情；
- selection 状态由列表 Owner 持有；
- 几何复用 4px Checkbox radius 合同。

## 5. 使用边界

通常由 `ApplicationRecordList` 组合使用，不单独管理批量动作或跨页选择。
