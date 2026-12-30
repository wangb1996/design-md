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
| Placeholder | Figma Owner-local | #B9B8B6 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus / file control accent | `color.primary` | #0063C8 |
| Invalid | `color.danger` | #E11919 |
| Radius | `radius.12` | 12px |

## 3. Local Geometry

```text
height             = 32px
horizontal padding = 10px
vertical padding   = 4px
radius             = 12px
background         = #FFFFFF (default / hover / focus); #FAF9F7 (pressed / disabled)
```

这些值属于 Input Primitive，不进入 Foundation Token。

`type="file"` 时，文件选择子控件沿用输入框排版，并使用 `color.primary (#0063C8)` 作为文件控件边界强调，不创建第二套业务样式。

### 3.1 GAP Design Kit 状态校准（2026-11-23）

Figma `39:2309 / 表单输入`：默认 320×32px 参考尺寸，左右 10px Padding、12px Radius、1px `#DBD9CE` Border；Hover 改为 `#0063C8` Border；Pressed 背景为 `#FAF9F7` 且保留 Primary Border；Active / Focus 为白色背景 + 1px Primary Border，并增加 2px outside `#0063C8` at 15% Focus Ring；Disabled 为 `#FAF9F7` 背景 + Neutral Border + `#696865` 文字；Error 为 `#E11919` Border 与错误提示。Placeholder 使用 `#B9B8B6`，已输入文字 `#1F1E1A`。

Pressed 为指针按下态而不是提交后长期状态；Error 文本必须进入表单的可访问错误反馈，不得仅依赖红色边框。

## 4. States

`default / hover / focus-visible / disabled / invalid`

- Default：白色背景 + `color.neutral.bg.5 (#DBD9CE)` Border；
- Placeholder：`#B9B8B6`；
- **Focus-visible：现有 Border 切换为 1px `#0063C8`，同时绘制外侧 2px `#0063C8` at 15% Ring；输入框内层不得重复绘制第二道 Ring。**
- Focus 不得改变控件几何；
- Disabled：禁止指针交互，允许通过降低透明度与弱化输入面表达不可用；
- Invalid：Border 使用 `color.danger (#E11919)`；可以叠加错误 ring，但必须同时提供文本或可访问错误描述，不能只依赖颜色；
- Invalid + Focus 时错误状态与键盘焦点都必须可感知。

## 5. Boundary

- Input 不持有业务校验规则、提交动作、搜索语义或数据请求；
- SearchField / InputGroup / Combobox 等上层组件可以组合 Input，但组合布局由对应 Owner 持有；
- 业务页面不得重新定义第二套 Input 基础颜色与 Focus 视觉；
- 组件规范只引用 `01-设计Token.md` 当前 Foundation Token，不依赖历史颜色别名。

## 6. Accessibility / 验收

- [ ] 有关联 Label 或可访问名称；
- [ ] 默认高度 = 32px，圆角 = 12px；
- [ ] Focus-visible 包含 1px Primary Border + 2px outside Primary 15% Ring，不改变 Layout Geometry；
- [ ] Invalid 不只靠颜色表达；
- [ ] Disabled 状态可被辅助技术识别；
- [ ] File 子控件不引入独立皮肤；
- [ ] 200% zoom 下文字、焦点和错误反馈可读。


## GAP Design Kit 交互证据（2026-11-23）

Figma `89:3623` 的激活态有独立 `Rectangle 1` 焦点框：`strokeWeight=2px`、`strokeAlign=OUTSIDE`、`#0063C8` 15% opacity，叠加 1px Primary 边框。Disabled 使用 `#FAF9F7` Surface 和 `#696865` 文本；Error 必须保留红框与可访问错误信息。旧版“Focus 只改 Border、不加 Ring”已被本校准取代。


## GAP 2026-11-24 纯色输入合同保留

新版 Figma `89:3613 / 表单-输入` 的 Default、Hover、Focus、Selected 等采用主题感知的普通单色表面与对应 Border，没有接入 `按钮背景/*` 单色填充或 `按钮高光`。仅搜索类 Application Atomic SearchField 使用共享交互表面，本 Foundation Input 的默认/激活/错误表面不得被批量改为按钮式单色填充；Dark 由 Theme Alias 解析，Focus 的 2px 外环继续按本 Owner 绘制。
