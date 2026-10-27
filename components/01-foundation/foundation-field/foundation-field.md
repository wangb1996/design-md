---
component_id: foundation-field
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Field / 表单字段

## 1. 定位

基础表单字段组合 Primitive，用于组织 Label、Control、Description 与 Error Message 的稳定关系。Field 负责字段层级与状态呈现，不持有业务校验规则或提交逻辑。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Label / body | `font.size.14 / line.height.20` | 14 / 20px |
| Helper / error | `font.size.12 / line.height.16` | 12 / 16px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Helper / muted | `color.neutral.fg.2` | #6E6C64 |
| Border reference | `color.neutral.bg.5` | #DDDBD5 |
| Focus reference | `color.primary` | #0071E3 |
| Error | `color.danger` | #D93025 |
| Required indicator | `color.danger` | #D93025 |
| Internal gap | `space.1 / space.2` | 4 / 8px |

## 3. Structure / States

```text
Field
├─ Label
│  └─ Required Indicator (required only)
├─ Control
├─ Description (optional)
└─ Error Message (optional)
```

状态：`default / disabled / required / invalid`。

- Description 使用 fg.2；
- Required Indicator 位于字段名称后，使用 `color.danger (#D93025)`，不得使用其它颜色或将整个 Label 染红；
- Required Indicator 不能替代真实 `required / aria-required` 或框架等价语义；
- Error Message 使用 `color.danger`；
- Field 不覆盖子控件自己的 radius、focus 或尺寸 Owner。

## 4. Boundary

- 不持有业务校验规则、提交、权限或数据保存；
- Label / Input / Select 等基础视觉继续由对应 Foundation Owner 持有；
- 表单装配必须优先组合已登记 Input / InputGroup / Select / NativeSelect / Combobox / Textarea / Checkbox / RadioGroup / Switch / Calendar；禁止在 Field 内重新实现同类控件；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
