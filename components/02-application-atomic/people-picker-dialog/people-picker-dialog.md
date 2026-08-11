---
component_id: people-picker-dialog
system_layer: application-atomic
category: collaboration-workbench
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# 人员选择弹窗 / PeoplePickerDialog

## 1. 组件定位

- **类型**：应用原子组件（Application Atomic）
- **组件 ID**：`people-picker-dialog`
- **仓库分类**：`collaboration-workbench`
- **用途**：统一的人员搜索、单选/多选与确认弹窗。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 组件源码：`apps/web/src/shared/ui/collaboration/PeoplePickerDialog.jsx`
- 生产样式来源：`apps/web/src/shared/ui/collaboration/PeoplePickerDialog.module.css`
- 同步提交：`e67d238`

> 本地 `people-picker-dialog.css` 是组件样式规范合同，不直接复制生产 CSS。组件真实实现仍以仓库源码和生产 CSS 为准。

## 3. Design Token

- `--application-elevated`
- `--application-text`
- `--application-muted`
- `--application-border`
- `--application-accent`
- `--ds-radius-20`

规则：应用原子组件优先消费 `--application-*` 语义 Token；仅组件几何需要时读取 `--ds-radius-*` 等 Foundation Token。禁止在本地组件 CSS 中写独立颜色值。

## 4. 组成与依赖

- 组件自身是可独立复用的产品语义能力。
- 若内部组合 Foundation 组件，其交互与基础行为由 Foundation 提供，业务语义由本组件负责。
- 页面结构只引用本组件，不复制本组件内部实现。

## 5. 使用边界

- 不在组件内部固化页面级业务数据、跨模块路由或权限策略。
- 样式变更应先更新仓库生产组件，再同步本规范，不以本地文档 CSS 反向覆盖生产实现。

## 6. 交互规范

- 打开/关闭由受控状态管理。
- Escape、外部点击和焦点回归遵循组件合同。

## 7. 使用场景建议

- 用于详情、确认、全局动作或短时上下文操作。
- 若页面只需要更底层能力，才继续下沉到 `components/01-foundation/`。
