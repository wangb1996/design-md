---
component_id: application-metric-chart
system_layer: application-module
category: application-statistics
statistics_type: chart
spec_version: v2.0.0-draft
---

# 带图表指标卡 / ChartMetricCard

## 1. 定位

同时展示一个核心数值与一段近期微型趋势。只表达“核心数值 + 近期走势轮廓”，不替代完整分析图表、坐标轴分析或业务报表。

## 2. Data Contract

- `label: string`
- `value: string | number`
- `detail?: string`
- `chartPoints: number[]`
- `periodLabel?: string`
- `presentation?: 'default' | 'cards'`
- `onSelect?: () => void`：仅在业务明确登记交互时使用

## 3. Anatomy

```text
ChartMetricCard
├─ Icon
└─ Content
   ├─ Chart Summary
   │  ├─ Label
   │  ├─ Value
   │  └─ Detail
   └─ Chart Panel
      └─ Trend Chart
         ├─ Area
         └─ Line
```

`default` 为非 Card Surface；`cards` 外层复用 Card 语义，但内部 Anatomy 不变。

## 4. Reference DOM

默认只读：

```html
<section data-component-id="application-metric-chart" data-presentation="default">
  <div data-component-part="metric-content">
    <span data-component-part="icon" aria-hidden="true"></span>
    <span data-component-part="content">
      <span data-component-part="chart-summary">
        <span data-component-part="label"></span>
        <strong data-component-part="value"></strong>
        <small data-component-part="detail"></small>
      </span>
      <span data-component-part="chart-panel">
        <svg data-component-part="trend-chart" viewBox="0 0 160 56" preserveAspectRatio="none">
          <path data-component-part="chart-area"></path>
          <polyline data-component-part="chart-line"></polyline>
        </svg>
      </span>
    </span>
  </div>
</section>
```

若存在真实 `onSelect`，`metric-content` 可升级为可访问 Button；未配置交互时不得输出伪按钮。

## 5. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Metric value | `font.size.24 / line.height.32` | 24 / 32px |
| Label / Detail | `font.size.12 / line.height.16` | 12 / 16px |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Card Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Chart / Icon accent | `color.primary` | #0071E3 |
| Trigger gap | `space.3` | 12px |
| Chart content gap | `space.4` | 16px |
| Summary gap | `space.1` | 4px |
| Default block padding | `space.3` | 12px |
| Cards padding | `space.4` | 16px |
| Icon radius | `radius.12` | 12px |
| Card radius | `radius.20` | 20px |

Icon Background = `color.primary (#0071E3)` 的 10% 本地透明混合；Trend Area = 同色 12% 混合。它们属于本组件局部组合，不创建新全局 Token。

## 6. Local Geometry

| Part | Contract |
| --- | --- |
| Module max-width | `min(100%, 560px)` |
| Content min-height | 144px |
| Outer columns | `36px minmax(0, 1fr)` |
| Icon | 36 × 36px |
| Icon glyph | 18 × 18px |
| Summary / Chart columns | `minmax(0,1fr) minmax(180px,0.9fr)` |
| Chart Panel min-width | 180px |
| Trend Chart height | 64px |
| Trend line | 2px, round cap/join |
| SVG viewBox | `0 0 160 56` |

这些几何属于 ChartMetricCard Owner，不进入 Foundation Token。

## 7. State / Interaction

- 默认只读、`cursor: default`；
- 仅配置真实 `onSelect` 时成为一个选择目标；
- Trend Chart 本身没有第二套独立点击/筛选；
- 可交互时 Focus-visible 使用 2px `color.primary (#0071E3)`；
- 不通过 Hover 暗示不存在的业务操作。

## 8. Responsive

当 180px Chart Panel 无法与 Summary 并排时，Content 改为单列，Chart Panel 宽度变为 100%；不得压缩到不可读。Compact 下 Metric Value 可降为 `font.size.20 (20px)`。

## 9. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止引用外部项目 Fixture / Catalog 作为生成事实；
- 禁止用本组件替代完整分析图表；
- 禁止默认整卡可点击；
- 禁止把局部 Accent 混合提升为 Foundation Token。
