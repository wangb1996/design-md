---
component_id: application-filter-menu
system_layer: application-atomic
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 筛选菜单 / ApplicationFilterMenu

## 1. 组件定位

应用快捷筛选的共享原子组件。字段 Trigger 固定显示筛选名称，单选/多选通过下拉勾选表达，不以已选值替换字段名。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/src/components/ui/dropdown-menu.tsx`
- Owner：`shared/ui/application`

## 3. Props 合同

- `label: string`
- `options: FilterOption[]`
- `value / onValueChange`
- `values / onOptionChange`
- `active?: boolean`

## 4. 交互合同

- 默认值时 Trigger 不高亮；非默认值或显式 active 才显示已生效状态；
- 单选和多选都使用勾选表达，选中项保持透明背景；
- 多选切换后菜单保持打开；Escape 关闭并把焦点返回 Trigger；
- 排序与高级筛选内部字段选择器继续复用本组件，不另建原生 Select。

## 5. 几何与 Token

Trigger 使用 `--ds-radius-12` 字段圆角；菜单与选项继续消费正式应用 hover、accent、text 与圆角 Token。
