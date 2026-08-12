---
component_id: top-navigation-primary-bar
system_layer: application-module
category: top-navigation
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 顶部导航 / TopNavigationPrimaryBar

## 1. 组件定位

- **类型**：应用模块组件（Application Module）
- **组件 ID**：`top-navigation-primary-bar`
- **仓库分类**：`top-navigation`
- **用途**：平台最顶部导航，承载品牌、应用切换、账号入口与平台模式/版本状态。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/navigation/ui/TopNavigationPrimaryBar.jsx`
- 样式：`apps/web/styles/02-navigation.css`
- Owner：`widgets/navigation`

## 3. 结构合同

稳定组成包括 brand mark、application switcher、account trigger 与 account popover。账号菜单、应用切换和平台模式状态由导航 Widget 持有，业务页面不得复制。

## 4. 交互合同

- 账号菜单与应用切换互斥；
- 路由回调只上报目标，组件预览不直接写 hash；
- 版本/平台模式切换动作由 Shell 接管。

## 5. Token 与边界

组件样式以项目 `02-navigation.css` 与正式 Token 为事实源。本地 CSS 只记录组件层 Token 消费合同。该模块属于 Shell 组件，不属于任何 Page Layout。
