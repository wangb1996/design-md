---
component_id: global-sidebar
system_layer: application-module
category: workbench-sidebar
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 工作台侧边栏 / Sidebar

## 1. 组件定位

`global-sidebar` 是工作台壳层的完整侧边导航模块，统一承载常用工具、管理模块和业务应用快捷方式。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/sidebar/ui/Sidebar.jsx`
- 样式：`apps/web/styles/01-sidebar.css`
- Owner：`widgets/sidebar`

## 3. 结构合同

展开态保持完整菜单；收起态明确分为常用工具、管理模块、业务应用三组，并保留两条分隔线。常用工具与管理模块使用线性图标，业务应用使用真实 Logo，三组使用统一 36px 几何。

## 4. 交互合同

- 折叠后恢复列表模式；
- 应用入口列表/卡片状态保持局部；
- route 点击只上报统一导航意图；
- 内部复用 `SidebarRailButton` 与 `SidebarAppLinkButton`。

## 5. 边界

该组件是完整 Application Module；业务页面不得复制侧栏结构，也不得把它当作 Page Layout 的 SPLIT Sidebar。
