---
component_id: application-record-list
system_layer: application-atomic
category: application-lists
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# 列表 / ApplicationRecordList

## 1. 组件定位

- **类型**：应用原子组件（Application Atomic）
- **组件 ID**：`application-record-list`
- **仓库分类**：`application-lists`
- **用途**：业务记录表，统一选择、表头、记录、操作和分页容器。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 组件源码：`apps/web/src/shared/ui/application/ApplicationRecordList.jsx`
- 生产样式来源：`apps/web/src/shared/ui/application/ApplicationRecordList.module.css`、`apps/web/src/shared/ui/ListTableShell.module.css`
- 同步提交：`e67d238`

> 本地 `application-record-list.css` 是组件样式规范合同，不直接复制生产 CSS。组件真实实现仍以仓库源码和生产 CSS 为准。

## 3. Design Token

- `--application-surface`
- `--application-elevated`
- `--application-text`
- `--application-label`
- `--application-muted`
- `--application-border`
- `--application-accent`
- `--application-space-2`
- `--ds-radius-4`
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

- 选择、分页和批量状态限定在当前列表上下文。
- 行内动作不得意外触发行详情。

## 7. 使用场景建议

- 用于记录扫描、选择、分页和批量处理。
- 若页面只需要更底层能力，才继续下沉到 `components/01-foundation/`。
