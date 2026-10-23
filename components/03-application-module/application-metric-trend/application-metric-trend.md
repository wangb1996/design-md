---
component_id: application-metric-trend
system_layer: application-module
category: application-statistics
statistics_type: trend
spec_version: v2.0.0-draft
---

# 带趋势指标卡 / TrendMetricCard

## 1. 定位

用于展示核心指标值以及上升/下降趋势。默认是只读 Metric；只有业务明确登记选择/钻取行为时才可交互。

## 2. Props

- `value: string | number`
- `trend: 'up' | 'down'`
- `trendLabel?: string`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Metric value | `font.size.24 / line.height.32` | 24 / 32px |
| Label / body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Trend neutral text | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Optional positive tone | `color.success` | #0D8F50 |
| Optional negative tone | `color.danger` | #D93025 |
| Gap | `space.2` | 8px |
| Padding | `space.4` | 16px |
| Radius | `radius.16` | 16px |

颜色不是趋势方向的唯一表达；必须同时使用方向 Icon 或文本。

## 4. 呈现与交互

- `default / cards` 保持同一信息层级；
- 默认 `cursor: default`；
- Trend Label 明确写出变化方向/幅度；
- Optional green/red 只增强语义，不替代文字/图标；
- 业务指标口径和钻取由调用方负责。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止使用未登记 `metric-trend-up/down` 全局 alias；
- 禁止仅靠颜色表达趋势；
- 禁止默认整卡可点击。
