---
component_id: foundation-select
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Select / 选择器

## 1. 定位

基础单选下拉 Primitive，负责 Trigger、展开列表、选项选择、键盘导航与基础状态。业务选项来源、筛选规则和提交逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Trigger / panel Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Placeholder / disabled | `color.neutral.fg.2` | #878682 |
| Hover / active option | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus / selected cue | `color.blue.2` | #0071E3 |
| Invalid | `color.red.1` | #F23030 |
| Trigger radius | `radius.12` | 12px |
| Panel radius | `radius.16` | 16px |
| Option gap / padding rhythm | `space.2 / space.3` | 8 / 12px |

## 3. States

`default / hover / open / focus-visible / disabled / invalid / selected-option`

- Trigger 与展开 Panel 使用不同圆角层级；
- Focus 使用 blue.2；
- Hover / active option 使用 bg.3；
- Selected 必须有明确勾选或等价状态，不只依赖颜色。

## 4. Boundary

- Select 不持有业务数据请求、权限、筛选提交或字段级业务规则；
- 下拉 Panel 属于本组件 Overlay，不由页面重新复制；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
