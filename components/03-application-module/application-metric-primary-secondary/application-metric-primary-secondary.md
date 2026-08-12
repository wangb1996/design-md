---
component_id: application-metric-primary-secondary
system_layer: application-module
category: application-statistics
statistics_type: primary-secondary
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 主从指标卡 / PrimarySecondaryMetricCard

## 1. 组件定位

展示一个主指标与多个从指标，用于表达主次关系和对照信息。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.jsx`
- 样式：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.module.css`
- Owner：`features/ui-component-center`

## 3. Props 合同

- `primary: Metric`
- `secondaryItems: Metric[]`

## 4. 交互合同

- 点击只回传模块选择语义；
- 主指标视觉权重必须高于从指标；
- 指标口径、数量和钻取动作由调用方负责。

## 5. 呈现

支持 `default` 与 `cards` 两种呈现。
