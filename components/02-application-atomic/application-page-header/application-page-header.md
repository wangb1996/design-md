---
component_id: application-page-header
system_layer: application-atomic
category: application-content-components
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# 数据更新与操作 / ApplicationPageHeader

## 1. 组件定位

- **类型**：应用原子组件（Application Atomic）
- **组件 ID**：`application-page-header`
- **仓库分类**：`application-content-components`
- **用途**：应用页顶部的数据更新时间、刷新、主操作与更多操作。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 组件源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 生产样式来源：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- 同步提交：`e67d238`

> 本地 `application-page-header.css` 是组件样式规范合同，不直接复制生产 CSS。组件真实实现仍以仓库源码和生产 CSS 为准。

## 3. Design Token

- `--application-surface`
- `--application-text`
- `--application-muted`
- `--application-border`
- `--application-accent`
- `--application-space-3`
- `--ds-radius-16`

规则：应用原子组件优先消费 `--application-*` 语义 Token；仅组件几何需要时读取 `--ds-radius-*` 等 Foundation Token。禁止在本地组件 CSS 中写独立颜色值。

## 4. 组成与依赖

- 组件自身是可独立复用的产品语义能力。
- 若内部组合 Foundation 组件，其交互与基础行为由 Foundation 提供，业务语义由本组件负责。
- 页面结构只引用本组件，不复制本组件内部实现。

## 5. 使用边界

- 不在组件内部固化页面级业务数据、跨模块路由或权限策略。
- 样式变更应先更新仓库生产组件，再同步本规范，不以本地文档 CSS 反向覆盖生产实现。

## 6. 交互规范

- 组件只维护内容区结构与页面级操作槽位。
- 业务数据、权限和路由由使用页面负责。

## 7. 使用场景建议

- 用于业务页面顶部上下文与内容区组织。
- 若页面只需要更底层能力，才继续下沉到 `components/01-foundation/`。
