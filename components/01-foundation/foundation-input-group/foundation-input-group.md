---
component_id: foundation-input-group
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# InputGroup / 输入框组

## 1. 定位

基础输入组合 Primitive，用于把 Input、前后缀、图标或紧邻动作组织在同一控制外壳中。它负责组合关系与共享 focus 边界，不持有搜索、筛选或表单业务语义。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder / muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #E11919 |
| Internal gap | `space.1` | 4px |
| Radius | `radius.12` | 12px |

## 3. States

`default / hover / focus-within / disabled / invalid`

- 组合内各子项共享一个清晰的控件边界；
- focus-within 使用 blue.2；
- invalid 使用 red.1，并提供可访问错误说明；
- 子项状态不得制造第二套相互冲突的外框。

## 4. Boundary

- InputGroup 不持有业务查询状态、提交逻辑或字段校验规则；
- SearchField 等 Application 组件可以复用 InputGroup，但其业务语义由上层 Owner 持有；
- 禁止重新引入 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
