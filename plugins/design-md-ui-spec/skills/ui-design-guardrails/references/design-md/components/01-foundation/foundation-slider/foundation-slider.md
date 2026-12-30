---
component_id: foundation-slider
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Slider / 滑块

## 1. 定位

基础连续值 / 范围选择 Primitive，负责 Track、Range、Thumb、键盘调整、focus 与 disabled 状态。数值单位、步进规则、业务校验和提交由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Track | `color.neutral.bg.4` | #EAE9E5 |
| Active range / focus | `color.primary` | #0063C8 |
| Thumb Surface | `color.neutral.bg.1` | #FFFFFF |
| Thumb Border | `color.neutral.bg.5` | #DBD9CE |
| Disabled | `color.neutral.fg.2` | #696865 |
| Value text | `color.neutral.fg.4` | #1F1E1A |
| Label / value gap | `space.2` | 8px |

## 3. Local Geometry

```text
track thickness = 4px
thumb size      = 16 × 16px
```

这些尺寸由 Slider Owner 持有，不提升为 Foundation Token。

## 4. States / A11y

`default / dragging / focus-visible / disabled`

- Active range 与 Focus 使用 blue.2；
- Thumb 拖动不得改变 Track 几何；
- 键盘必须支持方向键调整，并暴露当前值；
- 范围 Slider 的多个 Thumb 必须保持可区分的可访问名称。

## 5. Boundary

- Slider 不持有业务单位、最小/最大业务规则、保存或数据请求；
- 不把页面私有步进、阈值色提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / application-accent` 等旧 alias。
