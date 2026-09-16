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
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Focus / file control accent | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #D93025 |
| Radius | `radius.12` | 12px |

## 3. Local Geometry

```text
height             = 32px
horizontal padding = 10px
vertical padding   = 4px
radius             = 12px
background         = transparent / inherit current form surface
```

这些值属于 Input Primitive，不进入 Foundation Token。

`type="file"` 时，文件选择子控件沿用输入框排版，并使用 `color.primary (#0071E3)` 作为文件控件边界强调，不创建第二套业务样式。

## 4. States

`default / hover / focus-visible / disabled / invalid`

- Default：透明背景 + `color.neutral.bg.5 (#DDDBD5)` Border；
- Placeholder：`color.neutral.fg.2 (#6E6C64)`；
- **Focus-visible：只把现有 Border 切换为 `color.primary (#0071E3)`，不额外添加常规矩形 outline / box-shadow ring；**
- Focus 不得改变控件几何；
- Disabled：禁止指针交互，允许通过降低透明度与弱化输入面表达不可用；
- Invalid：Border 使用 `color.danger (#D93025)`；可以叠加错误 ring，但必须同时提供文本或可访问错误描述，不能只依赖颜色；
- Invalid + Focus 时错误状态与键盘焦点都必须可感知。

## 5. Boundary

- Input 不持有业务校验规则、提交动作、搜索语义或数据请求；
- SearchField / InputGroup / Combobox 等上层组件可以组合 Input，但组合布局由对应 Owner 持有；
- 业务页面不得重新定义第二套 Input 基础颜色与 Focus 视觉；
- 组件规范只引用 `01-设计Token.md` 当前 Foundation Token，不依赖历史颜色别名。

## 6. Accessibility / 验收

- [ ] 有关联 Label 或可访问名称；
- [ ] 默认高度 = 32px，圆角 = 12px；
- [ ] Focus-visible 只切换基础 Border，不改变几何；
- [ ] Invalid 不只靠颜色表达；
- [ ] Disabled 状态可被辅助技术识别；
- [ ] File 子控件不引入独立皮肤；
- [ ] 200% zoom 下文字、焦点和错误反馈可读。
