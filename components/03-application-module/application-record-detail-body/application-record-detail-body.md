---
component_id: application-record-detail-body
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 记录详情内容 / ApplicationRecordDetailBody

## 1. 组件定位

统一呈现记录指标、基础信息、节点/进度、时间线与摘要卡片的详情主体模块。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationRecordDetailBody.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationRecordDetailBody.module.css`
- Owner：`shared/ui/application`

## 3. 主要 Props

- `metrics`
- `infoItems`
- `primarySectionTitle`
- `leftPanel`
- `rightPanel`
- `secondarySectionTitle`
- `cards`
- `ariaLabel`

## 4. 交互合同

- 空数组不渲染空分区；
- 不持有抽屉开关、Tabs 或业务动作；
- 状态 tone、空值和业务字段转换由 feature adapter 明确传入；
- 详情壳层需要时与 `ApplicationDetailDrawer` 组合。
