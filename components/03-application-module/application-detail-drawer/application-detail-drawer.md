---
component_id: application-detail-drawer
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用详情抽屉 / ApplicationDetailDrawer

## 1. 组件定位

全视口业务详情抽屉模块，稳定承载标题、副标题、头部动作、可选 Tabs 与业务详情内容。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `open: boolean`
- `onOpenChange(open)`
- `title / subtitle?`
- `tabs?: string[]`
- `actions?: Action[]`

## 4. 交互合同

- 抽屉使用受控打开状态与统一遮罩；
- Escape、关闭和焦点回归由组件壳层处理；
- Tabs 可选，空数组时不渲染空导航；
- 完整业务字段交给 `ApplicationRecordDetailBody` 或 feature 内容；
- 头部动作只承载显式业务操作，不持有业务提交逻辑。
