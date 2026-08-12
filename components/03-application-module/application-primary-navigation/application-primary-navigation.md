---
component_id: application-primary-navigation
system_layer: application-module
category: application-primary-navigation
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用一级导航 / TopNavigationSecondaryNav · Application Bar

## 1. 组件定位

应用一级导航负责应用身份、应用全局动作、版本升级与设置入口，是 Application Shell 的稳定模块。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/navigation/ui/TopNavigationSecondaryNav.jsx`
- 样式：`apps/web/styles/02-navigation.css`
- Owner：`widgets/navigation`

## 3. 交互合同

- 全局动作保持受控并交给 `ApplicationGlobalActionPopover`；
- 设置 route 不与 panel state 混用；
- 应用身份始终可见；
- 业务页面不得把页面级动作搬到本导航层。

## 4. 边界

本组件是 Shell Module，不由 Page Type 或 Page Layout 重定义。
