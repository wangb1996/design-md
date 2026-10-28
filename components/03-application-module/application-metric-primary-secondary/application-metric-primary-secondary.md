---
component_id: application-metric-primary-secondary
system_layer: application-module
category: application-statistics
statistics_type: primary-secondary
spec_version: v2.0.0-draft
---

# 主从指标卡 / PrimarySecondaryMetricCard

## 1. 定位

展示一个主指标与一个或多个从指标，用于表达主次关系和对照信息。默认只读。

## 2. Props

- `primary: Metric`
- `secondaryItems: Metric[]`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Primary value | `font.size.24 / line.height.32` | 24 / 32px |
| Secondary value | `font.size.16 / line.height.24` | 16 / 24px |
| Label / body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Accent / Focus | `color.primary` | #0071E3 |
| Section gap | `space.3` | 12px |
| Internal gap | `space.2` | 8px |
| Padding | `space.4` | 16px |
| Radius | `radius.20` | 20px |

## 4. 呈现与交互

- 主指标视觉权重必须高于从指标；
- `default / cards` 保持同一信息层级；
- 默认 `cursor: default`；
- 只有业务明确登记选择/钻取语义时才允许整卡交互；
- 指标口径、数量和业务动作由调用方负责。

## 5. 响应式

从指标空间不足时换行或纵向排列，不缩小主/从指标到不可读。Compact 可将 Primary Value 降为 `font.size.20 (20px)`；Body 仍保持 14px。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止默认整卡可点击；
- 禁止从指标使用与主指标相同的视觉权重；
- 禁止依赖外部源码决定 Token。
