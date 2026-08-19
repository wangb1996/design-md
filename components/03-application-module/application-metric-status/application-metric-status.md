---
component_id: application-metric-status
system_layer: application-module
category: application-statistics
statistics_type: status
spec_version: v2.0.0-draft
---

# 状态型指标卡 / StatusMetricCard

## 1. 定位

展示带有明确状态属性的核心指标，适用于系统状态、合规状态等场景。默认只读。

## 2. Props

- `value: string | number`
- `status: 'success' | 'warning' | 'danger' | 'info'`
- `statusLabel: string`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Metric value | `font.size.24 / line.height.32` | 24 / 32px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Text | `color.neutral.fg.4` | #282722 |
| Muted | `color.neutral.fg.2` | #878682 |
| Success | `color.green.1` | #1FC16B |
| Warning | `color.orange.1` | #FF9E00 |
| Danger | `color.red.1` | #F23030 |
| Info | `color.blue.1` | #0080FF |
| Padding | `space.4` | 16px |
| Gap | `space.2` | 8px |
| Radius | `radius.16` | 16px |

Status 是本组件对基础色的局部语义映射，不创建 `--application-success/warning/danger/info` 全局 alias。

## 4. 状态表达

状态必须同时通过：

```text
Status Label + Icon/Marker + Tone
```

不得只靠颜色表达 Success / Warning / Danger / Info。

## 5. 交互

- 默认 `cursor: default`；
- 只有业务明确登记选择/钻取语义时才允许可点击；
- 业务状态规则和指标计算由调用方负责；
- `default / cards` 保持相同信息层级。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止只靠语义色表达状态；
- 禁止默认整卡可点击；
- 禁止把局部状态映射提升为 Foundation Token。
