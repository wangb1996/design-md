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
| Helper / muted | `color.neutral.fg.2` | #696865 |
| Border reference | `color.neutral.bg.5` | #DBD9CE |
| Focus reference | `color.primary` | #0063C8 |
| Error | `color.danger` | #E11919 |
| Required indicator | `color.danger` | #E11919 |
| Label-Control gap | Owner-local | 6px |
| Required mark gap | Owner-local | 2px |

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
- Required Indicator 位于字段名称后，使用 `color.danger (#E11919)`，不得使用其它颜色或将整个 Label 染红；
- Required Indicator 不能替代真实 `required / aria-required` 或框架等价语义；
- Error Message 使用 `color.danger`；
- Field 不覆盖子控件自己的 radius、focus 或尺寸 Owner。

### 3.1 GAP Design Kit 字段组合实测（2026-11-23）

Figma `179:300 / 表单完整`：20px Label、6px Gap、32px Input，单行高 58px；错误、说明和长标签自然扩展高度。Figma `179:288 / 179:290` 的必填 `*` 和名称相距 2px，非必填状态没有可见星号。Field 不能覆盖 Input/Select 的 2px outside Focus Ring。

按[嵌套与错误定位](../../../06-基础通用规范/07-交互表面/交互表面.md#嵌套与错误定位)关联字段与错误。提交后由表单安排定位，字段输入时不主动抢焦点。按[长错误提示与表单错误摘要](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#长错误提示与表单错误摘要)处理多行提示，错误增高不改变单行控件高度。

## 4. Boundary

- 不持有业务校验规则、提交、权限或数据保存；
- Label / Input / Select 等基础视觉继续由对应 Foundation Owner 持有；
- 表单装配必须优先组合已登记 Input / InputGroup / Select / NativeSelect / Combobox / Textarea / Checkbox / RadioGroup / Switch / Calendar；禁止在 Field 内重新实现同类控件；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
