---
component_id: application-filter-menu
system_layer: application-atomic
category: application-content-components
spec_version: v2.0.0-draft
---

# 快捷筛选 / ApplicationFilterMenu

## 1. 定位

应用快捷筛选的共享原子组件，当前 Figma 正式名称为 `39:2328 / 快捷筛选`（旧名“筛选/选择”）。其触发器是**专用组件**而非普通 `Foundation Select`；字段 Trigger 固定展示字段名，单选/多选通过组合 Overlay 表达，不以已选值替换字段名。

## 2. Anatomy

```text
ApplicationFilterMenu
├─ Trigger
│  ├─ Label
│  └─ Chevron
└─ Menu (overlay)
   └─ Option*
      ├─ Check Indicator
      └─ Option Label
```

Chevron 是 Trigger 的稳定组成，不因 active / open 状态消失。

## 3. Props / State

- `label: string`
- `options: FilterOption[]`
- `value / onValueChange`
- `values / onOptionChange`
- `active?: boolean`
- `emphasized?: boolean` (visual only; host must declare semantics)

状态：

```text
default
hover
focus-visible
open
active
emphasized
disabled
```

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / Chevron | `color.neutral.fg.2` | #696865 |
| Trigger Surface | Shared `InteractionSurface` | Default 4%、Hover 8%、Pressed 12%  主题填充 + Highlight |
| Shared visual Owner | `06-基础通用规范/07-交互表面/交互表面.md` | 仅 Trigger；不覆盖 Menu Item / 普通 Select |
| Trigger Stroke Token（当前全部隐藏） | `主色中性色/线条深` / `Primary` | Figma 五态 `strokes[0].visible=false`，Token 色值仅为图层元数据，**无可见 Border** |
| Active / Focus | `color.primary` | #0063C8 |
| Active Surface | `color.primary` 6% mix | color-mix(in srgb, var(--primary) 6%, transparent) |
| Trigger radius | `radius.12` | 12px |
| Menu radius | `radius.16` | 16px |
| Option item gap | `89:3754` Owner-local | 2px（Select / Combo option menu） |
| Menu padding | `89:3754` Owner-local | 4px；Radius 16px，外框见[下拉与资料卡片边框](../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#下拉与资料卡片边框) |

## 5. Local Geometry

```text
trigger height = 32px
trigger horizontal padding = 10px
label ↔ chevron gap = 2px
chevron iconId = chevron-down
chevron box = 16 × 16px
chevron path @ 16px = M4 6L8 10L12 6
stroke metadata = 1px INSIDE / visible=false (all five Figma states)
```

Trigger / Menu 最终宽度由所在 Data Control 或调用方约束。

## 6. Focus / Active

- Default：共享 4% 单色填充 + 高光、**Stroke 隐藏（无可见 Border）**、Chevron Down；
- Hover：共享 8% 单色填充 + 高光，Pressed：共享 12% 单色填充 + 高光；两态即使 Stroke Color = Primary，`visible=false`，**不绘制蓝色 Border**；
- Focus-visible：保持独立的可见键盘焦点反馈（不能用 Open/Active 的蓝色表面替代 `focus-visible`）；
- Open / Active（Figma `39:2337`）：6% Primary 单色 Surface + 高光、**无可见 Border**、Primary 文字与 **Chevron Up**，通过 `aria-expanded=true` 暴露展开；
- 已选择但关闭（Figma `39:2349`）：恢复共享 Default 4% 单色填充 + 高光、**无可见 Border**、Primary Label 与 **Chevron Down**，用真实选中语义而非背景色表达已生效；
- Disabled：保留可识别结构但不可操作；
- Focus、Active、Open 不得引发布局跳动。

Chevron 必须使用正式 Lucide `chevron-down`（关闭）/ `chevron-up`（打开），不得使用原生 Select 箭头、字符或 CSS 三角形；箭头切换与 `aria-expanded` 的真实 Open 状态保持一致。

Figma `2015:480 / 2015:562` 的默认画面中，“单据类型”在无 Feedback Row 时已使用 Primary + 6% Primary Surface。设计没有说明这是 open、active、focus 还是常驻 emphasis；因此不得把该颜色组合无条件等同于“筛选已生效”。

## 7. Menu 交互合同

普通单行选项按 DropdownMenu 的[单行选项宽度](../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#单行选项宽度)展开。保留触发器原有宽度和状态。

- 默认值时 Trigger 不高亮；非默认值或显式 `active` 才表达已生效状态；
- 单选和多选都使用 Check Indicator 表达选择；
- Hover / keyboard-highlight 使用中性交互面；
- 已登记的 Select/Combobox 选项菜单复用 Figma `89:3754`：Popup 4px 内边距、Item Gap 2px、选项高度 32px；Selected 为 6% Primary 轻底色 + Check/Checkbox + Primary Text，并具有可访问 checked 语义，**不得当作高饱和实心蓝底**。当业务使用不同高级筛选 Overlay 时，局部几何由该 Overlay Owner 持有；
- 多选切换后菜单保持打开；
- Escape 关闭并把焦点返回 Trigger；
- Trigger 必须显示当前字段名称，已选数量/摘要可作为辅助信息，但不得让字段身份消失。

## 8. Advanced Filter 边界

本组件是快捷字段筛选，不等于完整高级筛选面板。

现有独立上层 Owner 为 `components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md`，源 Figma `435:2401 / 更多筛选`，画板宽 **400px**；它持有多字段 `draftFilters`、Cancel / Clear Draft / Apply 和两列布局。每个字段仍然复用本 `ApplicationFilterMenu` 的五态 Trigger 与单/多选 OptionMenu；不把高级筛选 Grid 或业务提交状态塞入单个 FilterMenu，也不因为弹窗存在而把普通 Trigger 扩大到 400px。

工具栏中的 `39:2414 / 自定义筛选` 由 `ApplicationQueryToolbar` 持有可见性和配置入口；`39:2626 / 更多` 则调用 `ApplicationMoreFiltersDialog` 的真实 Field Grid，最多 4 个内联快捷字段的上限**不适用于高级筛选弹窗所有获授权字段**。本原子 Owner 只负责单字段 Trigger/Menu，不拥有弹窗的提交、草稿、Footer、权限或 Sort 状态。

## 9. 使用边界

- 本组件只表达一个筛选字段的选择，不拥有页面级 Query 事实；
- Apply / Reset、跨字段组合和请求提交由上层 Module 持有；
- 不承担 Business View、Page Mode 或 Sort 语义；
- 不依赖已删除的历史颜色 Token ID；
- 不允许使用历史 alias 作为 Normative Token。

## 10. Accessibility

- Trigger 有可访问名称、`aria-expanded` 或等价 open 状态；
- Menu 选项可键盘导航；
- Selected 不只靠颜色表达，必须有 Check / checked state；
- Disabled 可被辅助技术识别；
- Escape 关闭后焦点回到 Trigger；
- 200% zoom 下 Label、Chevron、Menu Item 与选中状态仍可读。

## 11. 验收

- [ ] Trigger 高度 32px；
- [ ] Trigger Radius 12px；
- [ ] Trigger 始终有 Chevron；
- [ ] Chevron 为 16×16px：关闭 `chevron-down`、展开 `chevron-up`，Label gap = 2px；
- [ ] Focus-visible 使用清晰的**独立键盘 Focus Cue**；Figma 五个 Pointer 状态均不绘制可见 Border，不能误把 Focus Cue 当常驻边框；
- [ ] Default/Hover/Pressed 分别复用共享 4%、8%、12% 主题填充 + 高光；Open 为 6% Primary Solid + Up Chevron；
- [ ] Selected Item 主要通过 Check + Primary 表达；
- [ ] 多选不会每次点击都关闭 Menu；
- [ ] Escape 返回 Trigger；
- [ ] 不存在历史 Token 引用。


## GAP Design Kit 筛选触发器校准（2026-11-23）

2026-11-24 复核：Figma `39:2328 / 快捷筛选`（原“筛选-选择”）五态均为 32px 高、Padding 10px、Gap 2px、Radius 12px、Chevron 16px。默认、移入、点击、已选择（关闭）四态的单色填充已绑定 `VariableID:349:2167..2172`；打开/激活是 6% Primary 单色背景 + 高光与向上 Chevron。旧的“白底/Pressed #FAF9F7 / 展开仍向下”描述已被此校准取代。选项菜单复用 `89:3754` 时按 4px Popup Padding / 2px Item Gap；上层业务选择结果、提交和权限不由静态变体代替。

### GAP 2026-11-24 快捷筛选 Trigger / Menu 的确定性组合合同（Normative）

Figma `39:2328 / 快捷筛选` 组件集只有 5 个 `状态` 变体，没有内置菜单、业务字段属性或 Label Text Property；`筛选名称` 是示例字样，绝不可照搬成所有字段名。Trigger 实测 `32px` 高、`10px` 左右 Padding、`2px` 文案/箭头 Gap、`12px` Radius、**1px INSIDE Stroke 元数据但 `visible=false`（不绘制可见 Border）**、14/20px 文字与 16px Chevron；`94px` 只是 Figma 示例自然宽，不是固定业务宽。

| Figma ID | 变体 | 真实 Surface / Border / 文案 / Arrow |
| --- | --- | --- |
| `39:2322` | 默认 | Default 4% SOLID + Highlight；Stroke 隐藏；中性文字；Chevron Down |
| `39:2329` | 移入 | Hover 8% SOLID + Highlight；Stroke 隐藏；中性文字；Down |
| `39:2333` | 点击 | Pressed 12% SOLID + Highlight；Stroke 隐藏；中性文字；Down |
| `39:2337` | 激活 / Open | Primary 6% **Solid** + Highlight；Stroke 隐藏，Primary 文字；**Chevron Up** |
| `39:2349` | 已选择但关闭 | Default 4% SOLID + Highlight；Stroke 隐藏；**Primary 文字**；Down |

`pressed` 是临时 Pointer Down 状态，不意味着菜单已经打开；`open=true` 对应激活；`selected=true, open=false` 对应“已选择”。`focus-visible` 是独立键盘焦点，不可和 Open 互换。

菜单组件**不在 Trigger 内部**。当业务选用 Figma `89:3754 / 选项卡常规` 时，菜单可以为 `多选` (`123:3959`)、`单选` (`89:3753`)、`级联-多选` (`123:5155`)、`级联-单选` (`123:5420`)；有 `多选插槽#123:59` SLOT 和 `搜索#123:65`、`标题#123:68` 两个默认关闭的 Boolean。只有真实业务数据和层级需要时才开启级联、搜索或标题，不能从静态示例推断。触发器的 `aria-expanded`、选项状态、关闭回焦由本 Owner 组合管理，菜单内部项的样式由 Option Owner 持有。

生成器遇到 QueryToolbar 的 Inline Quick Filter 必须选择本 `ApplicationFilterMenu`，**禁止退化成普通 `Foundation Select`**；高级筛选弹窗内部的表单字段才可使用 Foundation Select。不要以 `94px` Trigger 或 Figma `140×178px` 菜单画板尺寸限制真实业务控件。


### 2026-11-24 快捷筛选可见性纠偏（Normative）

Figma `39:2328 / 快捷筛选` 的五个 Trigger 状态 `39:2322 / 2329 / 2333 / 2337 / 2349`，**全部**具有元数据 `strokeWeight=1`、`strokeAlign=INSIDE`，但 **`strokes[0].visible=false`**。之前“默认中性 Border、Hover/Active Primary Border”的文字把图层 Token 色错误当成显示状态，导致生成器多画 1px Outline；本校准取消它。Figma 的立体边缘效果来自共享 `按钮高光` 的相向 0.5px 内阴影，而非 Stroke。

组件仍保持 `94×32px` 参考（实际宽度随字段名）、10px 左右内边距、2px Gap、16px Chevron、12px Radius。Open 使用 Primary 6% **Solid + 高光 + 向上图标**，已选但收起则恢复默认 SOLID、Primary 文案与向下图标。没有真实键盘焦点时不要硬画 Focus Outline；真实 `focus-visible` 可独立绘制并保留无障碍要求。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-atomic/application-filter-menu](../../../references/visual-assets/application-atomic/application-filter-menu/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。源组件集编辑器边界不属于运行时描边。


### 2026-12-10 FILL Trigger 内容对齐（Normative）

在 `435:2401 / 更多筛选` 的 183px FILL 实例中，Label + Chevron 按 MIN 左对齐、垂直居中、2px Gap，Label HUG、Chevron 16px 固定；不可因外框 FILL 而将 Label 扩展至全部剩余宽度或将 Chevron 推至右边。自然宽度的普通快捷筛选保持原样，真实长文案需截断或按可用宽度处理，保留箭头和可访问名称。
