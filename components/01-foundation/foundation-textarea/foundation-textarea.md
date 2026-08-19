---
component_id: foundation-textarea
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Textarea / 多行输入框

## 1. 定位

基础多行文本输入 Primitive，负责多行编辑、placeholder、focus / invalid / disabled 等基础控件状态。字符限制、业务校验、自动保存与提交由上层 Owner 持有。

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

- Focus 使用 blue.2；
- Invalid 使用 red.1，并提供文本或可访问错误描述；
- 多行内容区域允许纵向扩展或局部滚动，具体高度由调用场景或组件 Owner 明确登记。

## 4. Boundary

- Textarea 不持有字符业务规则、保存策略或提交行为；
- 不把页面私有高度提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
