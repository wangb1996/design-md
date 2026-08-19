---
component_id: foundation-combobox
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Combobox / 组合框

## 1. 定位

基础可搜索选择 Primitive，组合输入、候选列表、键盘导航与选中状态。它负责通用选择交互，不持有业务搜索接口、权限或提交逻辑。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Trigger / panel Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Placeholder / disabled | `color.neutral.fg.2` | #878682 |
| Hover / highlighted option | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus / selected cue | `color.blue.2` | #0071E3 |
| Invalid | `color.red.1` | #F23030 |
| Trigger radius | `radius.12` | 12px |
| Panel radius | `radius.16` | 16px |
| Internal gap | `space.2` | 8px |

## 3. States

`default / typing / open / highlighted / selected / focus-visible / disabled / invalid`

- 输入 focus 与选项高亮必须可区分；
- Highlighted option 使用 bg.3；
- Selected 必须提供勾选或等价结构语义，不只依赖颜色；
- Invalid 使用 red.1，并配合可访问错误说明。

## 4. Boundary

- Combobox 不持有业务远程查询、权限、提交或字段校验规则；
- 候选数据加载策略由调用方持有；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
