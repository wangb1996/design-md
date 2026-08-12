---
component_id: application-metric-status
system_layer: application-module
category: application-statistics
statistics_type: status
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 状态型指标卡 / StatusMetricCard

## 1. 组件定位

展示带有明确状态属性的核心指标，适用于系统状态、合规状态等场景。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.jsx`
- 样式：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.module.css`
- Owner：`features/ui-component-center`

## 3. Props 合同

- `value: string | number`
- `status: 'success' | 'warning' | 'danger' | 'info'`
- `statusLabel: string`

## 4. 交互合同

- 点击只回传模块选择语义；
- 状态必须由文本、图标与语义色共同表达；
- 业务状态规则和指标计算由调用方负责。

## 5. 呈现

支持 `default` 与 `cards` 两种呈现。
