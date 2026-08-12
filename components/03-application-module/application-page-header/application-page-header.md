---
component_id: application-page-header
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 数据更新与操作 / ApplicationPageHeader

## 1. 组件定位

应用内容区顶部的数据更新时间与页面级操作模块。项目当前明确将其登记为 `application-module`。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `updatedAt: string`
- `variant?: 'default' | 'compact'`
- `updatedAtMeta?: string`
- `primaryAction?: string`
- `moreActions?: Action[]`

## 4. 交互合同

- 刷新、主操作和更多操作只通过回调上报；
- 更新时间与刷新动作保持同一语义组；
- `compact` 只保留精简更新时间/刷新结构并拉通底部分割线；
- 搜索、筛选和视图切换不进入本组件，由查询工具栏负责。

## 5. 边界

组件只维护页头内容结构和受控动作，不持有业务数据加载策略或查询状态。
