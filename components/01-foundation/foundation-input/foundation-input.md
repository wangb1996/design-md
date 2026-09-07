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

- Default：bg.1 Surface + bg.5 Border；
- Placeholder / disabled：fg.2；
- **Focus-visible：只把现有 Border 切换为 blue.2，不绘制额外外层矩形 outline / box-shadow ring；**
- Focus 不得改变控件几何；
- Invalid：Border 使用 red.1，并同时提供文本或可访问错误描述，不能只依赖颜色；
- Invalid + Focus 时仍需保持可见焦点，具体优先级由表单组件 Owner 明确，但不能让错误状态或焦点状态任一完全不可感知。

## 4. Boundary

- Input 不持有业务校验规则、提交动作、搜索语义或数据请求；
- 业务页面不得重新定义第二套 Input 基础颜色与 Focus 视觉；
- SearchField 等上层组件可以组合 Input，但业务外壳与布局由对应 Owner 持有；
- 禁止使用已删除的语义 alias。

## 5. Accessibility / 验收

- [ ] 有关联 Label 或可访问名称；
- [ ] Focus-visible 仅切换 Border，不出现额外矩形 ring；
- [ ] Invalid 不只靠颜色表达；
- [ ] Disabled 状态可被辅助技术识别；
- [ ] 200% zoom 下文字、焦点和错误反馈可读。
