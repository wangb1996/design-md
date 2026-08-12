---
component_id: sidebar-rail-button
system_layer: application-atomic
category: entry-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 菜单栏按钮 / SidebarRailButton

## 1. 组件定位

工作台常用工具 rail 的语义入口按钮，是 `GlobalSidebar` 复用的 Application Atomic。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/sidebar/ui/SidebarButtons.jsx`
- 样式：`apps/web/styles/01-sidebar.css`
- Owner：`widgets/sidebar`

## 3. Props 合同

- `active?: boolean`
- `ai?: boolean`
- icon / copy / optional badge 由调用方提供

## 4. 交互合同

- 点击后由父级统一导航；
- icon-only 折叠态由 Sidebar 提供 Tooltip；
- 激活态只表达当前入口，不拥有路由状态；
- 不与 `SidebarAppLinkButton` 合并，两者保留不同业务语义。

## 5. Token 与边界

消费应用文本、弱化、边框等正式 Token；不持有业务权限、应用目录或页面状态。
