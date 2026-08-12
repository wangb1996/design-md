---
component_id: application-metric-trend
system_layer: application-module
category: application-statistics
statistics_type: trend
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 带趋势指标卡 / TrendMetricCard

## 1. 组件定位

用于展示核心指标值以及上升/下降趋势，属于应用数据统计模块。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.jsx`
- 样式：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.module.css`
- Owner：`features/ui-component-center`

## 3. Props 合同

- `value: string | number`
- `trend: 'up' | 'down'`
- `trendLabel?: string`

## 4. 交互合同

- 点击只回传模块选择语义；
- 趋势方向必须同时通过图标/文本语义表达，不只依赖颜色；
- 业务指标口径与钻取逻辑由调用方负责。

## 5. 呈现

支持 `default` 与 `cards` 两种呈现；信息层级保持一致。
