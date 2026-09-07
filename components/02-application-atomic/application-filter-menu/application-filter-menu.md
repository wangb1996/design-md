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

状态：

```text
default
hover
focus-visible
open
active
disabled
```

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #282722 |
| Muted / Chevron | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Trigger radius | `radius.12` | 12px |
| Menu radius | `radius.16` | 16px |
| Option gap | `space.2` | 8px |
| Menu padding | `space.2` | 8px |

## 5. Local Geometry

```text
trigger height = 32px
trigger horizontal padding = 12px
label ↔ chevron gap = 8px
chevron = 14–16px
border = 1px
```

Trigger / Menu 最终宽度由所在 Data Control 或调用方约束。

## 6. Focus / Active

- Default：中性 Border；
- Hover：中性 Surface；
- Focus-visible：**只将现有 Trigger Border 切换为 `color.blue.2 (#0071E3)`，不增加外层矩形 ring；**
- Open / Active：允许使用 blue.2 Border，并可使 Label / Chevron 使用 Accent；
- Disabled：保留可识别结构但不可操作；
- Focus、Active、Open 不得引发布局跳动。

## 7. Menu 交互合同

- 默认值时 Trigger 不高亮；非默认值或显式 `active` 才表达已生效状态；
- 单选和多选都使用 Check Indicator 表达选择；
- Hover / keyboard-highlight 使用中性行背景；
- **Selected Item 默认保持透明/中性背景，主要通过 Check Indicator + Accent 表达，不使用高饱和整行选中底色；**
- 多选切换后菜单保持打开；
- Escape 关闭并把焦点返回 Trigger；
- Trigger 必须显示当前字段名称，已选数量/摘要可作为辅助信息，但不得让字段身份消失。

## 8. Advanced Filter 边界

本组件是快捷字段筛选，不等于完整高级筛选面板。

当业务需要多字段组合、Apply / Reset、复杂条件编辑时，应由 `More Filters / Advanced Filter` 上层 Owner 承载。若采用独立 Popover，该 Owner 必须登记自己的宽度；常规快捷 FilterMenu 不因为高级筛选存在而扩大到面板尺寸。

## 9. 使用边界

- 本组件只表达一个筛选字段的选择，不拥有页面级 Query 事实；
- Apply / Reset、跨字段组合和请求提交由上层 Module 持有；
- 不承担 Business View、Page Mode 或 Sort 语义；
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
- [ ] Focus-visible 只改变 Border，不增加外层矩形 ring；
- [ ] Hover 使用中性背景；
- [ ] Selected Item 主要通过 Check + Accent 表达；
- [ ] 多选不会每次点击都关闭 Menu；
- [ ] Escape 返回 Trigger；
- [ ] 不依赖外部源码或历史 Token alias。
