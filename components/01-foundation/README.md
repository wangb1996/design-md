# Foundation Components / v2.0

> System Layer：`foundation`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Foundation Components 是 design-md 中最基础的 UI Primitive。任何上层 Atomic / Module / Layout 都应优先组合这些能力，而不是复制第二套基础控件视觉。

## 1. Token 规则

Foundation 组件只能引用 `01-设计Token.md` 中的基础 Token：

```text
Typography
Spacing
Radius
Color Primitive
```

Normative MD 统一写成：

```text
<Token ID> (<resolved value>)
```

例如：

```text
Body = font.size.14 (14px) / line.height.20 (20px)
Padding = space.3 (12px)
Radius = radius.16 (16px)
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Primary / Focus = color.primary (#0071E3)
Danger = color.danger (#E11919)
```

## 2. 局部几何

组件自己的尺寸由组件 Owner 直接登记，例如：

```text
Button height
Checkbox size
Dialog width
Slider track height
Table row height
Tooltip max-width
```

这些值不得反向写入 Foundation Token，除非后续证明它们已经成为跨组件稳定的基础尺度。

## 3. Derived CSS

每个组件 CSS 是 Derived / Non-normative Reference CSS：

```text
<component-id>/
├─ <component-id>.md      # Normative
└─ <component-id>.css     # Derived / Non-normative
```

Derived CSS：

- 只导入根 `01-设计Token.css`；
- 只消费 `--ds-font-* / --ds-line-height-* / --ds-space-* / --ds-radius-* / --ds-color-bg-* / --ds-color-fg-* / --ds-color-blue-* / green / orange / red`；
- 可以使用组件 MD 已登记的局部字面值；
- 不创建新的 `--application-* / --ui-* / --ds-color-surface / --ds-color-text` 等语义 alias；
- CSS 与 MD 冲突时，以 MD 为准并修正 CSS。

## 4. 语义映射

v2 Foundation Token 不提供全局 `surface / text / accent / danger / success` alias。组件需要语义时，应在自己的 MD 中明确映射基础值，例如：

```text
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Border = color.neutral.bg.5 (#DBD9CE)
Primary / Focus = color.primary (#0071E3)
Success = color.success (#0DBE73)
Warning = color.warning (#FF7B00)
Danger = color.danger (#E11919)
```

局部语义映射不创建第二套全局 Token。

## 5. v2 Ready 门禁

- [ ] Normative MD 不依赖任何外部源码/Catalog；
- [ ] Token 使用 Foundation Token ID + resolved value；
- [ ] 不再引用已删除的 `--ds-color-surface / --ds-color-text / --ds-color-application-accent` 等旧 alias；
- [ ] 组件局部几何由本组件明确登记；
- [ ] Derived CSS 只消费现有 `--ds-*` Foundation mirror；
- [ ] State / Interaction / Responsive / A11y 有确定规则；
- [ ] 单独提供 design-md 即可还原组件。
