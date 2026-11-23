# Components / v2.0 Component Contracts

> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../01-设计Token.md`  
> 全局生成合同：`../GENERATIVE-SPEC.md`

---

## 1. 定位

`components/` 是可复用组件的正式规范层。

组件规范必须做到：**只凭本仓库即可确定组件结构、视觉、状态、交互和响应式行为。**

不得要求生成器访问外部源码、Catalog、Registry、测试文件或第三方 UI Framework 才能还原组件。

---

## 2. 目录层级

```text
components/
├─ 01-foundation/
├─ 02-application-atomic/
└─ 03-application-module/
```

### Foundation

最基础的 UI Primitive，例如 Button、Card、Dialog、Input、Tabs 等。

### Application Atomic

带有稳定应用语义但仍可独立复用的原子能力，例如 SearchField、FilterMenu、Selection Checkbox。

### Application Module

由多个 Primitive / Atomic 能力组合出的稳定应用结构，例如 Page Header、Query Toolbar、Secondary Navigation、Metric、Detail Drawer。

组件层不创建 Page Type 或 Page Mode；页面空间结构由 `03-页面布局/` 持有。

---

## 3. v2.0 Token 规则

组件 Normative MD 只使用 `01-设计Token.md` 的 Foundation Token：

```text
Typography
Spacing
Radius
Color Primitive
```

统一写法：

```text
<Token ID> (<resolved value>)
```

例如：

```text
Body = font.size.14 (14px) / line.height.20 (20px)
Gap = space.2 (8px)
Radius = radius.12 (12px)
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Focus = color.primary (#0071E3)
```

### 3.1 组件局部几何

以下内容不写回 Foundation Token，而由组件自己登记：

```text
Control height
Component width
Icon size
Indicator thickness
Grid columns
Drawer / Dialog width
Table row height
Component-specific breakpoint behavior
```

### 3.2 禁止历史 alias / 转发层

Normative MD 与 Derived CSS 都不得重新建立隐藏的语义 Token 层。

禁止：

```text
--application-*
--ui-*
--component-token-*
application-default-*
--ds-color-surface
--ds-color-text
--ds-color-text-secondary
--ds-color-text-placeholder
--ds-color-border
--ds-color-hover-neutral
--ds-color-application-accent
--ds-color-overlay
--ds-color-danger
var(...) 作为 Normative MD 的唯一设计说明
```

语义需要在组件 MD 中直接映射到 Foundation Token ID + resolved value，例如：

```text
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Border = color.neutral.bg.5 (#DBD9CE)
Focus = color.primary (#0071E3)
```

Derived CSS 只允许消费 `01-设计Token.css` 中当前真实存在的 `--ds-*` Foundation mirror，或者使用组件 Owner 已登记的局部字面值。

---

## 4. 组件 MD 最低合同

每个 v2 Ready 组件至少回答：

```text
component_id
role / responsibility
anatomy
reference DOM
content / data contract
variants
states
interaction
foundation token mapping
local geometry
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

如果缺少其中一项且影响确定性生成，应标记 Spec Gap。

---

## 5. CSS 角色

组件 CSS 是 **Derived / Non-normative Reference CSS**。

规则：

1. 只导入根 `01-设计Token.css`；
2. 只使用当前实际存在的 `--ds-*` Foundation mirror；
3. 组件局部几何可以使用 Owner MD 已登记的字面值；
4. 不定义第二套全局 Token 或组件级 Token 转发层；
5. 不通过外部 CSS Module 或第三方框架默认样式补齐缺口；
6. CSS 与 MD 冲突时，修正 CSS，使其符合 Normative MD。

---

## 6. 状态色与语义色

Foundation Token 只提供基础色值，不提供全局 `success / warning / danger / accent / surface / focus / overlay` alias。

组件若需要语义映射，必须在自己的 MD 中明确登记，例如：

```text
Primary / Focus = color.primary (#0071E3)
Success = color.success (#0DBE73)
Warning = color.warning (#FF7B00)
Danger = color.danger (#E11919)
Surface = color.neutral.bg.1 (#FFFFFF)
```

不同 Owner 不得通过隐藏 alias 建立第二套不可见的全局语义层。

如果组件需要 Foundation 未登记的新基础色值，先视为 Spec Gap；只有确认其已经具备跨组件、跨页面的 Foundation 价值后，才修改 `01-设计Token.md`。

---

## 7. 响应式

所有组件继承：

`../06-基础通用规范/01-视口适配/视口适配.md`

组件只登记自身响应行为，例如：

- 是否换行；
- 哪些辅助信息可隐藏；
- 自身局部宽度如何压缩；
- 是否拥有横向滚动；
- 200% zoom 下如何保持可访问。

组件不得重新定义全局 viewport breakpoint。

---

### Finance Module 的新增 Owner

`03-application-module/application-invoice-document/application-invoice-document.md` 负责当前 GAP Design Kit 电子发票的 read/edit 结构、局部几何和编辑响应；它是新增业务组件，不在 Foundation 建立第二套输入/表格，也不把 Figma 示例上升为税务、冲红或会计处理流程。

## 8. v2 Ready 门禁

- [ ] 不依赖外部仓库/源码/Catalog；
- [ ] MD Token 全部来自 `01-设计Token.md`；
- [ ] Normative Token 引用包含 resolved value；
- [ ] 不再使用 `--application-* / --ui-* / --component-token-*`；
- [ ] 不再使用已删除的 `--ds-color-surface / text / border / application-accent` 等旧 alias；
- [ ] 局部几何由组件 Owner 明确登记；
- [ ] CSS 只消费当前存在的 `--ds-*` Foundation mirror；
- [ ] 状态、Responsive、A11y、验收完整；
- [ ] 1024px 和 200% zoom 有确定行为；
- [ ] 单独提供 design-md 即可还原组件。
