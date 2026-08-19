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
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Checked / focus | `color.blue.2` | #0071E3 |
| On checked | `color.neutral.bg.1` | #FFFFFF |
| Disabled | `color.neutral.fg.2` | #878682 |
| Invalid | `color.red.1` | #F23030 |
| Checkbox radius | `radius.4` | 4px |
| Label gap | `space.2` | 8px |

## 3. Local Geometry

```text
control size = 16 × 16px
```

该尺寸属于 Checkbox Owner，不提升为 Foundation Token。

## 4. States / A11y

`unchecked / checked / indeterminate / focus-visible / disabled / invalid`

- checked 与 indeterminate 使用 blue.2 控制面；
- focus-visible 使用 blue.2；
- 状态必须通过原生/ARIA checked 语义表达，不能只依赖颜色；
- Invalid 使用 red.1，并配合错误说明。

## 5. Boundary

- Checkbox 不持有列表 selection、批量动作或业务权限；
- `ListSelectionCheckbox` 负责业务列表选择语义，但继续复用本基础状态模型；
- 禁止使用已删除的 `--ds-color-surface / text / border / application-accent / danger` 等旧 alias。
