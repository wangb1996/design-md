---
component_id: sidebar-app-link-button
system_layer: application-atomic
category: entry-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用快捷入口 / SidebarAppLinkButton

## 1. 组件定位

工作台业务应用快捷方式的语义入口按钮，由 `GlobalSidebar` 在列表/卡片上下文中复用。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/sidebar/ui/SidebarButtons.jsx`
- 样式：`apps/web/styles/01-sidebar.css`
- Owner：`widgets/sidebar`

## 3. Props 合同

- `active?: boolean`
- `children: ReactNode`

应用名称、摘要、类型和数量来自应用目录；组件只承载入口结构与交互。

## 4. 交互合同

- 点击只触发父级 shortcut route；
- 当前应用由 `active` 表达；
- 列表/卡片呈现由 Sidebar 容器决定；
- 不在原子组件内读取或修改应用目录。

## 5. Token

优先消费 `--application-*` 语义 Token 与已登记圆角 Token。
