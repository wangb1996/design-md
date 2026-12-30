---
component_id: foundation-checkbox
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Checkbox / 复选框

## 1. 定位

基础复选 Primitive，负责 unchecked / checked / indeterminate / disabled 与键盘 focus。业务选择集合、批量动作和跨页选择状态由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Checked / focus | `color.primary` | #0063C8 |
| On checked | `color.neutral.bg.1` | #FFFFFF |
| Disabled | `color.neutral.fg.2` | #696865 |
| Invalid | `color.danger` | #E11919 |
| Checkbox radius | `radius.4` | 4px |
| Label gap | `space.2` | 8px |

## 3. Local Geometry

```text
control size = 16 × 16px
```

该尺寸属于 Checkbox Owner，不提升为 Foundation Token。

## 4. States / A11y

`unchecked / hover / checked / indeterminate / disabled-unchecked / disabled-checked / disabled-indeterminate / focus-visible / invalid`

- checked 与 indeterminate 使用 `color.primary (#0063C8)` 控制面；
- focus-visible 使用 `color.primary`；
- 状态必须通过原生/ARIA checked 语义表达，不能只依赖颜色；
- Invalid 使用 `color.danger (#E11919)`，并配合错误说明。

### 4.1 Figma 基础图标变体（2026-11-23）

Figma `123:3867 / icon-多选` 共七个视觉变体：默认、移入、选中、部分选中、禁用、选中禁用、部分选中禁用；控制图形基准 16×16px。状态为三态 Checkbox + Disabled 的笛卡尔覆盖，业务的 `indeterminate` 不代表第三个业务值。焦点、错误态仍由基础合同提供可访问指示，而不是臆测 Figma 已为它们绘制独立变体。

## 5. Boundary

- Checkbox 不持有列表 selection、批量动作或业务权限；
- `ListSelectionCheckbox` 负责业务列表选择语义，但继续复用本基础状态模型；
- 不依赖已删除的历史颜色 Token ID；
- 禁止使用已删除的语义 alias。
