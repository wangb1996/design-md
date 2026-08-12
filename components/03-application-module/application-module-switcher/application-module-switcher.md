---
component_id: application-module-switcher
system_layer: application-module
category: application-secondary-navigation
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用模块选择器 / ApplicationModuleSwitcher

## 1. 组件定位

应用二级导航左侧的共享模块选择器。调用方只传模块目录、当前模块与选择回调，展开层由组件统一维护。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/navigation/ui/ApplicationModuleSwitcher.jsx`
- 样式：`apps/web/src/widgets/navigation/ui/ApplicationModuleSwitcher.module.css`
- Owner：`widgets/navigation`

## 3. Props 合同

- `items: ModuleItem[]`
- `selectedItem: ModuleItem`
- `onSelect(item)`
- `preview?: boolean`

## 4. 交互合同

- 展开层由组件受控；
- 当前模块不重复触发选择；
- 业务路由计算留在调用方；
- 业务应用不得复制模块展开层。
