---
component_id: application-back-button
system_layer: application-atomic
category: navigation-action
spec_version: v2.0.0-draft
---

# 应用返回按钮 / ApplicationBackButton

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 1. 定位

ApplicationBackButton 是应用内容层统一的“返回上一业务上下文”动作，也可以在子页面 Header 中同时承担当前上下文标题入口。

适用：

```text
Independent Detail
Secondary List / Sub-page
Edit Full-page Flow（Create 统一使用居中 Dialog）
Metric / Risk / Supervise sub-view
Platform entry sub-view
```

它不是浏览器 Back 的无条件别名；返回目标由调用方明确提供。

---

## 2. 标准 Anatomy

```text
ApplicationBackButton
├─ Icon: chevron-left
└─ Visible Label
```

默认无上下文时：

```text
返回
```

有稳定页面语义时，Visible Label 可以直接显示当前子页或返回上下文名称，例如：

```text
任务列表
用户设置
指标仓库
```

Accessible Name 应明确动作目标；当 Visible Label 不是完整动作句时，可通过 `aria-label / title` 补充“返回到……”语义。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Weight | `font.weight.extrabold` | 800 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Hover derivation | `color.neutral.fg.4` at 6% | local interaction color |
| Focus | `color.primary` | #0071E3 |
| Gap | `space.0` | 0px |
| Radius | `radius.12` | 12px |

---

## 4. Local Geometry

```text
height         = 32px
padding        = 0 12px 0 4px
icon           = 20 × 20px
icon-label gap = 0px
border         = 0
background     = transparent
font           = 14 / 20px, 800
radius         = 12px
```

左侧较小 padding 与 20px Chevron 共同形成返回方向的视觉起点；不得改回对称 12px padding 或 16px Chevron 作为当前标准。

这些值属于 ApplicationBackButton，不进入 Foundation Token。

---

## 5. Icon

```text
iconId = chevron-left
size   = 20px
```

Icon Geometry 读取全局 Icon Registry。Icon 与可见 Label 同时存在时，Icon 对辅助技术隐藏，Button 的 accessible name 来自 Label 或显式 `aria-label`。

---

## 6. Visual State

### Default

```text
transparent background
primary application text/icon
```

### Hover

使用正文色 6% 的局部混合面：

```text
color-mix(text 6%, transparent)
```

Hover 不改变文字、图标、Padding 或 Border Geometry。

### Focus-visible

使用明确 Focus Ring / Border，颜色映射 `color.primary (#0071E3)`。

### Disabled

只有业务真实需要阻止返回时才使用 Disabled。普通“没有历史记录”应由调用方提供安全返回目标，而不是让用户困在当前页。

---

## 7. Interaction

调用方必须明确：

```text
onBack / target
```

优先级：

1. 恢复明确 sourceContext；
2. 返回明确父级页面/列表；
3. 只有产品合同明确时才退回浏览器历史。

返回时应恢复可兼容来源状态：

```text
Business View
Search / Filters / Sort
Pagination
Page Mode
Active Record / Locator
Scroll
```

ApplicationBackButton 本身不保存这些状态，只触发调用方的返回合同。

---

## 8. Composition

视觉语义等价于：

```text
SystemButton
intent = quiet
layer  = application
size   = compact
+ chevron-left icon
+ visible label
```

生成实现可以复用 SystemButton，也可以输出等价 HTML/CSS，但必须保持本合同 Geometry / State / A11y。

---

## 9. Placement

推荐放在：

```text
Sub-page / Independent Detail top-left
Content Header leading action
Special full-page flow header left
```

不要放在：

```text
Secondary Navigation Business Tabs
QueryToolbar Filter Group
Row Actions
Dialog Close position
```

Drawer 默认使用 Close，不把 Back Button 当关闭按钮。

---

## 10. Responsive

- 32px 高度保持；
- Label 默认不隐藏成 icon-only；
- 空间不足时可缩短 Visible Label，但保留可见文字；
- 200% zoom 下允许周边 Header 重排，Back Button 本身仍可访问；
- 不通过只保留 Chevron 获得空间。

---

## 11. Accessibility

- 使用真实 `<button>` 或等价可操作语义；
- Visible Label 或显式 `aria-label` 提供 accessible name；
- Chevron 为 decorative；
- Visible Label 不是完整动作语句时，accessible name 应明确返回目标；
- Focus-visible 清晰；
- 点击后焦点由目标页面的恢复合同处理。

---

## 12. 禁止事项

- 禁止 Icon-only Back 作为默认；
- 禁止使用外部 Icon Library 作为生成依赖；
- 禁止把 Close `X` 当 Back；
- 禁止默认执行不可预测的 `history.back()`；
- 禁止返回后丢失已登记 sourceContext；
- 禁止页面复制第二套返回按钮皮肤；
- 禁止把当前 Geometry 改回 `gap=4 / padding=0 12px / icon=16px`。

---

## 13. 验收

- [ ] height = 32px；
- [ ] iconId = `chevron-left`，20×20px；
- [ ] padding = `0 12px 0 4px`；
- [ ] gap = 0；
- [ ] font = 14/20px，800；
- [ ] Hover 使用正文色 6% 混合面；
- [ ] 返回目标由调用方明确；
- [ ] 200% zoom 下仍有可见 Label；
- [ ] 只凭 design-md 可生成。
