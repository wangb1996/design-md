---
component_id: application-secondary-navigation
system_layer: application-module
category: application-secondary-navigation
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用二级导航 / TopNavigationSecondaryNav · Module Row

## 1. 组件定位

应用二级导航装配模块切换器、业务 Tabs 与当前模块状态，是 Application Shell 的稳定 Module。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/navigation/ui/TopNavigationSecondaryNav.jsx`
- 样式：`apps/web/styles/02-navigation.css`
- Owner：`widgets/navigation`

## 3. 交互合同

- Tabs 使用受控切换；
- 当前模块菜单项不重复导航；
- 模块切换交给 `ApplicationModuleSwitcher`；
- 业务回调不上浮为预览 hash 写入。

## 4. 边界

二级导航属于 Shell Module；模块内页面模式、查询条件和对象操作不得进入该层。
