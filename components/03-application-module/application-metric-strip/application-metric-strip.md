---
component_id: application-metric-strip
system_layer: application-module
category: application-statistics
statistics_type: basic
spec_version: v2.0.0-draft
---

# 基础指标卡 / ApplicationMetricStrip

## 1. 定位

基础数据统计模块，用于展示一组核心数值。Metrics 默认是展示区，不承担 Search / Filter / Pagination。

## 2. Props

- `items: MetricItem[]`
- `variant?: 'strip' | 'cards'`
- `onItemSelect?: (item) => void`：仅在业务明确把某个指标登记为可交互时使用

默认指标卡只读；未配置真实选择/跳转语义时使用 `cursor: default`，不把整卡伪装成按钮。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Metric value | `font.size.24 / line.height.32` | 24 / 32px |
| Label / body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle surface | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Accent / Focus | `color.blue.2` | #0071E3 |
| Gap | `space.3` | 12px |
| Card padding | `space.4` | 16px |
| Card radius | `radius.16` | 16px |

## 4. Local Geometry

```text
standard strip target height = 84px
```

84px 是基础 Metric Strip 的局部目标高度，不进入 Foundation Token。内容增长、200% zoom 或可访问性需要时允许高度增长，不裁切内容。

## 5. 交互

- 默认无点击；
- 明确存在 `onItemSelect` 且业务说明交互语义时才允许可点击；
- 可交互项必须具备 Focus 与可访问名称；
- `strip / cards` 保持相同信息层级；
- 不在组件内计算真实业务指标。

## 6. 响应式

- 单组建议 4–6 项；
- 空间不足时换行，不缩小核心数值到不可读；
- Compact 可由 Owner 将 Metric Value 降为 `font.size.20 (20px)`，Body 仍保持 14px；
- 200% zoom 下允许卡片增高。

## 7. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止默认整卡可点击；
- 禁止把趋势色/状态色包装成未登记的全局 alias；
- 禁止依赖外部源码决定 Token。
