---
component_id: application-filter-menu
system_layer: application-atomic
category: application-content-components
spec_version: v2.0.0-draft
---

# 筛选菜单 / ApplicationFilterMenu

## 1. 定位

应用快捷筛选的共享原子组件。字段 Trigger 固定显示筛选名称；单选/多选通过下拉勾选表达，不以已选值替换字段名。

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
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Neutral interaction | `color.neutral.fg.4` 6% mix | shared neutral interaction |
| Trigger Border | `color.neutral.fg.4` 6% mix | rgba(31, 30, 26, 0.06) |
| Active / Focus | `color.primary` | #0071E3 |
| Active Surface | `color.primary` 6% mix | rgba(0, 113, 227, 0.06) |
| Trigger radius | `radius.12` | 12px |
| Menu radius | `radius.16` | 16px |
| Option gap | `space.2` | 8px |
| Menu padding | `space.2` | 8px |

## 5. Local Geometry

```text
trigger height = 32px
trigger horizontal padding = 10px
label ↔ chevron gap = 4px
chevron iconId = chevron-down
chevron box = 16 × 16px
chevron path @ 16px = M4 6L8 10L12 6
border = 1px
```

Trigger / Menu 最终宽度由所在 Data Control 或调用方约束。

## 6. Focus / Active

- Default：中性 Border；
- Hover：使用统一中性交互面；
- Focus-visible：现有 Trigger Border 切换为 `color.primary (#0071E3)`；
- Open / Active / Emphasized 可使用 Primary 文字 / Chevron + 6% Primary Surface，现有 Border 不增粗；三种语义必须由结构状态、`aria-expanded`、已应用 Tag 或其它非颜色反馈区分；
- Disabled：保留可识别结构但不可操作；
- Focus、Active、Open 不得引发布局跳动。

Chevron 必须使用正式 Lucide `chevron-down`，不得使用原生 Select 箭头、字符或 CSS 三角形；open 时保持向下，展开状态由 Menu 与 `aria-expanded` 表达。

Figma `2015:480 / 2015:562` 的默认画面中，“单据类型”在无 Feedback Row 时已使用 Primary + 6% Primary Surface。设计没有说明这是 open、active、focus 还是常驻 emphasis；因此不得把该颜色组合无条件等同于“筛选已生效”。

## 7. Menu 交互合同

- 默认值时 Trigger 不高亮；非默认值或显式 `active` 才表达已生效状态；
- 单选和多选都使用 Check Indicator 表达选择；
- Hover / keyboard-highlight 使用中性交互面；
- Selected Item 默认保持透明/中性背景，主要通过 Check Indicator + Primary 表达，不使用高饱和整行选中底色；
- 多选切换后菜单保持打开；
- Escape 关闭并把焦点返回 Trigger；
- Trigger 必须显示当前字段名称，已选数量/摘要可作为辅助信息，但不得让字段身份消失。

## 8. Advanced Filter 边界

本组件是快捷字段筛选，不等于完整高级筛选面板。

当业务需要多字段组合、Apply / Reset、复杂条件编辑时，应由 `More Filters / Advanced Filter` 上层 Owner 承载。若采用独立 Popover，该 Owner 必须登记自己的宽度；常规快捷 FilterMenu 不因为高级筛选存在而扩大到面板尺寸。

工具栏中的 Custom Quick Filters Action 与 Detailed Filter 由 `ApplicationQueryToolbar` 持有：前者配置内联快捷字段，后者打开包含全部筛选项的弹窗。本组件只渲染一个字段 Trigger，不拥有快捷字段数量、自定义面板、Detailed Filter Dialog 或 Sort 可见性。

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
- [ ] Chevron = 16×16px Lucide `chevron-down`，Label gap = 4px；
- [ ] Focus-visible 使用 Primary Border；
- [ ] Hover 使用中性交互面；
- [ ] Selected Item 主要通过 Check + Primary 表达；
- [ ] 多选不会每次点击都关闭 Menu；
- [ ] Escape 返回 Trigger；
- [ ] 不存在历史 Token 引用。


## GAP Design Kit 筛选触发器校准（2026-11-23）

Figma `39:2328 / 筛选-选择` 实测高 32px、水平 Padding 10px、图标间距 2px、Radius 12px、Chevron 16px；默认白底 + `#DBD9CE` Border；Hover 使用 Primary Border；Pressed 使用 `#FAF9F7` 背景与 Primary Border；Active 为 Primary 6% 背景、Primary Border 与文字；已选择但关闭的状态恢复白底与中性 Border，Label 使用 Primary 文字。不能凭蓝色文字推断 Popover 已展开。Figma 仅确认 Trigger 视觉与上述状态；选择结果、提交、键盘和高级筛选依然按既有业务合同。
