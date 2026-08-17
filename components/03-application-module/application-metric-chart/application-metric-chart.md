---
component_id: application-metric-chart
system_layer: application-module
category: application-statistics
statistics_type: chart
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# 带图表指标卡 / ChartMetricCard

## 1. 组件定位

`ChartMetricCard` 是 `application-statistics` 下的图表型指标模块，用于同时展示一个核心数值与一段近期微型趋势。

项目 Catalog 当前登记：

- `name = ChartMetricCard`
- `componentExport = DataStatisticsModulePreview`
- `statisticsType = chart`
- `evidenceStatus = confirmed`
- `decision = composition`

本组件只表达“核心数值 + 近期走势轮廓”，不替代完整分析图表、坐标轴分析或业务报表。

## 2. 项目事实源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 生产预览结构：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.jsx`
- 生产样式：`apps/web/src/features/ui-component-center/ui/DataStatisticsModulePreview.module.css`
- Foundation Card：`apps/web/src/components/ui/card.tsx`
- Owner：`features/ui-component-center`
- 同步提交：`32c20377d947425c223b1da2c7c9c7efb9f935bc`

> 本文件记录可用于文档生成与视觉重建的稳定组件合同，不复制 CSS Module 类名或 React 实现细节。

## 3. 合同分层

### 3.1 Catalog 业务 Props 合同

Catalog 对 `ChartMetricCard` 登记的业务数据合同为：

- `value: string | number` — 指标核心数值，必填；
- `chartPoints: number[]` — 近期趋势点位，必填；
- `periodLabel?: string` — 趋势时间范围，可选。

### 3.2 当前生产预览适配器

当前项目使用 `DataStatisticsModulePreview` 统一承载五类统计模块预览。图表型实例通过：

```text
type = chart
presentation = default | cards
onSelect = optional callback
```

进入图表分支。

因此：

- Catalog Props 表达组件对业务调用方的统计语义；
- `DataStatisticsModulePreview` 的 `type / presentation / onSelect` 是当前组件中心预览适配层；
- 生成器不得把预览 Fixture 当成正式业务数据接口。

## 4. Anatomy / 稳定内部结构

```text
ChartMetricCard
└─ Trigger
   ├─ Icon
   └─ Content
      ├─ Chart Summary
      │  ├─ Label
      │  ├─ Value Row
      │  │  └─ Value
      │  └─ Detail
      └─ Chart Panel
         └─ Trend Chart
            ├─ Area
            └─ Line
```

结构规则：

1. `Icon` 固定在 Trigger 第一列；
2. `Content` 固定在第二列；
3. Chart 类型的 `Content` 再分为左侧 `Chart Summary` 与右侧 `Chart Panel`；
4. `Label → Value → Detail` 顺序固定；
5. `Trend Chart` 由 Area + Line 组成，不显示完整坐标轴、图例或工具栏；
6. `cards` 与 `default` 保持相同信息层级，不改变上述 Anatomy。

## 5. 文档生成 Reference DOM

以下 `data-component-part` 是 **design-md 的确定性生成标记**，用于让页面生成器稳定还原项目结构；它不要求生产仓库修改 DOM：

```html
<section
  data-component-id="application-metric-chart"
  data-presentation="default"
  data-statistics-type="chart"
>
  <button data-component-part="trigger" type="button">
    <span data-component-part="icon" aria-hidden="true"></span>
    <span data-component-part="content">
      <span data-component-part="chart-summary">
        <span data-component-part="label"></span>
        <span data-component-part="value-row">
          <strong data-component-part="value"></strong>
        </span>
        <small data-component-part="detail"></small>
      </span>
      <span data-component-part="chart-panel">
        <svg data-component-part="trend-chart" viewBox="0 0 160 56" preserveAspectRatio="none">
          <path data-component-part="chart-area"></path>
          <polyline data-component-part="chart-line"></polyline>
        </svg>
      </span>
    </span>
  </button>
</section>
```

当 `data-presentation="cards"` 时，外层视觉必须复用 Foundation `Card size="sm"` 的 Surface / Radius / 节奏合同；不得为本组件再造第二套卡片皮肤。

## 6. Geometry / 确定性几何

当前项目 `main` 的 Chart 类型生产几何为：

| Part | 合同 |
| --- | --- |
| Module 最大宽度 | `min(100%, 560px)` |
| Trigger 宽度 | `100%` |
| Chart Trigger 最小高度 | `144px` |
| Trigger Columns | `36px minmax(0, 1fr)` |
| Trigger Gap | `--application-space-3` = 12px |
| Default Trigger Padding | `--application-space-3 0` |
| Cards Trigger Padding | `--application-space-4` = 16px |
| Icon | `36 × 36px` |
| Icon Radius | `--ds-radius-12` |
| Icon Glyph | `18 × 18px` |
| Content 内部基础 Gap | `4px` |
| Chart Content Columns | `minmax(0,1fr) minmax(180px,0.9fr)` |
| Chart Content Gap | `--application-space-4` = 16px |
| Chart Panel 最小宽度 | `180px` |
| Trend Chart 高度 | `64px` |
| Trend Line | `2px`，round cap / round join |

非 Chart 的统计模块使用 132px Trigger 最小高度，但 **本文件只登记 Chart 类型，因此生成时使用 144px**。

## 7. Typography 与视觉合同

- Label / Detail：`--application-muted`、`--application-font-size-meta`、`--application-line-height-meta`；
- Value：`--application-text`、`--application-font-size-metric`、`--ds-line-height-24`、`font-weight: 700`；
- Value 过长时必须 `ellipsis + nowrap`；
- Icon Background：Accent 10% 混入透明背景；
- Icon Foreground：`--application-accent`；
- Trend Line：`--application-accent`；
- Trend Area：Accent 12% 混入透明背景；
- 普通状态不增加装饰性阴影；
- `cards` 的 Surface / Radius 由 Foundation Card 持有。

## 8. Presentation Variant

### `default`

- 外层为普通 Section；
- 本组件自身不创建 Card Surface；
- Trigger 使用 12px 上下 Padding、左右 0；
- 适合嵌入已有统计 Region。

### `cards`

- 外层复用 Foundation `Card size="sm"`；
- `CardContent` 在当前生产实现中移除自身 Padding；
- Trigger 使用 16px Padding；
- Anatomy 与数据层级不变。

## 9. State / Interaction

当前稳定状态：

```text
default
cards
focus-visible
```

交互合同：

- 整个 Trigger 是一个选择目标；
- 点击只通过 `onSelect` 回传当前统计模块选择语义；
- Trend Chart 本身没有第二套独立点击、筛选或钻取交互；
- Trigger `focus-visible` 使用 `2px solid --application-focus`，`outline-offset: 2px`；
- 不得仅通过 Hover 暗示不存在的业务操作。

## 10. 项目预览 Fixture / 受控验证数据

项目当前组件中心的 Chart Fixture 为：

```text
label  = 近 30 日人事工单
value  = 428
detail = 日均 14.3 条
```

其趋势 SVG 使用固定 `viewBox="0 0 160 56"` 与项目 Fixture 点位。

该内容只允许用于 **组件还原验证 / Mock Preview**，不自动成为其他业务页面的数据定义。

## 11. 使用边界

- 适合核心数值 + 短期趋势；
- 不承担完整分析图表、复杂坐标轴、图例、筛选器、Chart Local Type Switch；
- 不在组件内部计算真实指标；
- 业务页面只决定数据与模块排布，不重定义内部 Icon / Summary / Chart Panel 的结构和几何；
- 需要完整分析图表时应使用对应 Analysis / Chart 能力，而不是放大本组件。

## 12. 生成验收

- [ ] 仅凭本 MD + CSS + Token 可以稳定重建 Icon / Summary / Chart Panel 三段结构；
- [ ] Chart Trigger 为 144px 最小高度；
- [ ] Icon 为 36px，Glyph 为 18px；
- [ ] Chart Panel 不小于 180px，Chart 高 64px；
- [ ] Value 使用 Metric 字号并可安全截断；
- [ ] `default` 不被错误卡片化；
- [ ] `cards` 复用 Foundation Card；
- [ ] 点击只上报模块选择，不制造图表钻取；
- [ ] 项目 Fixture 只作为受控验证数据。
