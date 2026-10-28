---
component_id: foundation-chart
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# ChartContainer / 图表

## 1. 定位

基础图表容器 Primitive，负责 Chart Surface、Tooltip / Legend 的基础承载与可访问结构。指标、维度、Series、图表类型、业务调色和交互钻取由上层 Chart Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / axis | `color.neutral.fg.2` | #6E6C64 |
| Grid / border | `color.neutral.bg.5` | #DDDBD5 |
| Container radius | `radius.20` | 20px |

## 3. Chart Color Ownership

`color.primary / color.info / color.success / color.warning / color.danger` 是 Chart Owner 可引用的正式基础色值，**不在 Foundation Token 层定义 Series 1/2/3、Success Series、Category Palette 等映射**。

每个正式图表必须由所属组件 / 页面明确登记：

- Series → base color 的映射；
- 状态色与普通分类色的区别；
- 选中 / Hover / De-emphasis 行为；
- 是否需要额外颜色；缺失时视为 Spec Gap，不能自动生成随机调色板。

## 4. Boundary

- ChartContainer 不持有业务指标、聚合、钻取或筛选；
- 图表高度、最小宽度、坐标轴密度属于具体 Chart Owner，不提升为 Foundation Token；
- 禁止恢复 Chart 专用全局 Palette Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
