---
component_id: application-form-dialog
system_layer: application-atomic
category: application-content-components
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# 应用表单弹窗 / ApplicationFormDialog

## 1. 组件定位

- **类型**：应用原子组件（Application Atomic）
- **组件 ID**：`application-form-dialog`
- **仓库分类**：`application-content-components`
- **用途**：新建或编辑记录的共享表单弹窗。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 组件源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 生产样式来源：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- 同步提交：`e67d238`

> 本地 `application-form-dialog.css` 是组件样式规范合同，不直接复制生产 CSS。组件真实实现仍以仓库源码和生产 CSS 为准。

## 3. Design Token

- `--application-elevated`
- `--application-text`
- `--application-muted`
- `--application-border`
- `--application-accent`
- `--application-form-dialog-width-small`
- `--application-form-dialog-width-large`
- `--ds-radius-12`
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

- 表单提交和校验结果由业务页负责。
- 关闭、取消和提交均通过公开回调上报。

## 7. 使用场景建议

- 用于新建、编辑和短流程结构化录入。
- 若页面只需要更底层能力，才继续下沉到 `components/01-foundation/`。
