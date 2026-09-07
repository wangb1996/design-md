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
| Hover / keyboard-highlight | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus / selected cue | `color.blue.2` | #0071E3 |
| Invalid | `color.red.1` | #F23030 |
| Trigger radius | `radius.12` | 12px |
| Panel radius | `radius.16` | 16px |
| Option rhythm | `space.2 / space.3` | 8 / 12px |

## 3. States

`default / hover / open / focus-visible / disabled / invalid / selected-option`

- Trigger 与展开 Panel 使用不同圆角层级；
- **Focus-visible 只把现有 Trigger Border 切换为 blue.2，不增加外层矩形 outline / box-shadow ring；**
- Hover / keyboard-highlight 使用 bg.3；
- Selected Option 默认保持透明/中性背景，并通过 Check Indicator + selected state 表达；
- Selected 不只依赖颜色；
- Invalid 使用 red.1 并提供文本或可访问错误描述。

## 4. Keyboard / A11y

- Trigger 可用 Enter / Space / Arrow 打开；
- Option 使用标准上下键导航；
- Enter / Space 确认当前选项；
- Escape 关闭并返回 Trigger；
- Trigger 暴露 open state；
- 当前选项通过 selected / checked 语义暴露；
- 200% zoom 下 Trigger、Panel 和选项仍可访问。

## 5. Boundary

- Select 不持有业务数据请求、权限、筛选提交或字段级业务规则；
- 下拉 Panel 属于本组件 Overlay，不由页面重复实现；
- 页面不得覆盖第二套 Trigger Focus 视觉；
- 禁止使用已删除的语义 alias。

## 6. 验收

- [ ] Trigger Radius = 12px；
- [ ] Focus-visible 只切换 Border；
- [ ] Hover / keyboard-highlight 使用中性背景；
- [ ] Selected 通过 Check / selected state 表达；
- [ ] Escape 后焦点恢复；
- [ ] 不依赖外部实现。
