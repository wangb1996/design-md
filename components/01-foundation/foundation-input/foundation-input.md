---
component_id: foundation-input
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Input / 输入框

## 1. 定位

基础单行文本输入 Primitive，负责输入值、placeholder、focus / invalid / disabled 等基础控件状态。业务搜索、筛选或表单语义由上层组件持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Placeholder / disabled | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Invalid | `color.red.1` | #F23030 |
| Radius | `radius.12` | 12px |

## 3. States

`default / hover / focus-visible / disabled / invalid`

- 默认 Surface 使用 bg.1、文字使用 fg.4；
- Placeholder / disabled 使用 fg.2；
- Focus 使用 blue.2，且不得改变控件几何；
- Invalid 使用 red.1，并同时提供可访问错误信息，不能只依赖颜色。

## 4. Boundary

- Input 不持有业务校验规则、提交动作、搜索语义或数据请求；
- 业务页面不得重新定义一套 Input 基础颜色与 focus 视觉；
- SearchField 等上层组件可以组合 Input，但其业务外壳与布局由对应 Owner 持有；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
