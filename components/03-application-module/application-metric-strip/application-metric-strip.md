---
component_id: application-metric-strip
system_layer: application-module
category: application-statistics
statistics_type: basic
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 基础指标卡 / ApplicationMetricStrip

## 1. 组件定位

基础数据统计模块，用于展示核心数值。项目当前将其登记为 `application-module`，并与 trend / chart / primary-secondary / status 四类统计模块并列管理。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `items: MetricItem[]`
- `variant?: 'strip' | 'cards'`
- `onItemSelect?: (item) => void`

## 4. 交互合同

- 点击只回传统计项选择语义；
- `default / cards` 保持同一信息层级；
- 不承载搜索、筛选、分页或业务指标计算。

## 5. Token

优先使用 `--application-surface / text / muted / border / font-size-body / font-size-metric / metric-trend-up / space-3`。
