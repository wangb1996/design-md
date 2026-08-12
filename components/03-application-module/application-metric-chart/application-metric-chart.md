---
component_id: application-metric-chart
system_layer: application-module
category: application-statistics
statistics_type: chart
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 带图表指标卡 / ChartMetricCard

## 1. 组件定位

展示核心数值与近期微型趋势图，适用于需要快速观察短期走势的数据统计模块。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.jsx`
- 样式：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.module.css`
- Owner：`features/ui-component-center`

## 3. Props 合同

- `value: string | number`
- `chartPoints: number[]`
- `periodLabel?: string`

## 4. 交互合同

- 点击只回传模块选择语义；
- 微型趋势图只表达走势轮廓，不替代完整分析图表；
- 真实计算与数据口径由业务调用方负责。

## 5. 呈现

支持 `default` 与 `cards` 两种呈现。
