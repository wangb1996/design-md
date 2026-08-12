---
component_id: people-picker-dialog
system_layer: application-module
category: collaboration-workbench
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 人员选择弹窗 / PeoplePickerDialog

## 1. 组件定位

统一的人员搜索、单选/多选与确认弹窗模块，供消息、日程、文件等协同能力复用。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/collaboration/PeoplePickerDialog.jsx`
- 样式：`apps/web/src/shared/ui/collaboration/PeoplePickerDialog.module.css`
- Owner：`shared/ui/collaboration`

## 3. Props 合同

- `people: Person[]`
- `selectionMode: 'single' | 'multiple'`
- `initialSelectedIds?: string[]`
- `onConfirm(people)`

## 4. 交互合同

- 搜索不改变传入人员顺序；
- 确认前至少选择一人；
- 关闭只清理组件局部搜索状态；
- 预览不直接改写业务路由；
- 部门树、权限与业务提交仍由调用方负责。
