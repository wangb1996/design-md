---
component_id: foundation-calendar
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Calendar / 日历

## 1. 定位

基础日期选择 Primitive，负责月份导航、日期格、单日/范围选择、键盘焦点与 disabled 状态。业务时间范围、排班规则、事件数据和日历 Page Mode 由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Day text | `font.size.14 / line.height.20` | 14 / 20px |
| Meta / weekday | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / outside month | `color.neutral.fg.2` | #6E6C64 |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Selected / focus | `color.primary` | #0071E3 |
| On selected | `color.neutral.bg.1` | #FFFFFF |
| Cell radius | `radius.12` | 12px |
| Grid gap | `space.1` | 4px |

## 3. States / A11y

`default / today / hover / selected / range-start / range-middle / range-end / focus-visible / disabled / outside-month`

- Selected / range edge 使用 blue.2；
- Hover 使用 bg.3；
- Today、Selected、Focus 必须保持可区分；
- 键盘可在日期网格中导航；
- disabled 日期不得被选择。

## 4. Boundary

- Foundation Calendar 只负责日期选择基础能力，不等于页面级 `pageMode = CALENDAR`；
- 不持有事件、排班、资源、业务时间范围或日历展示设置；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent` 等旧 alias。
