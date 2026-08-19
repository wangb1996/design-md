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

## 3. Props / State

- `label: string`
- `options: FilterOption[]`
- `value / onValueChange`
- `values / onOptionChange`
- `active?: boolean`

状态：`default / hover / focus / open / active / disabled`。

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

Trigger / menu 的最终宽度由所在 Data Control 或调用方约束，不能通过隐藏全局 Token 决定。

## 5. 交互合同

- 默认值时 Trigger 不高亮；非默认值或显式 `active` 才显示已生效状态；
- 单选和多选都使用勾选表达；
- 选中项不需要高饱和整行背景，Active 主要通过 Check + Accent 表达；
- 多选切换后菜单保持打开；
- Escape 关闭并把焦点返回 Trigger；
- 排序与高级筛选内部字段选择器可复用本组件，不另建视觉不同的原生 Select。

## 6. 使用边界

- 本组件只表达筛选字段的选择，不拥有页面级筛选事实；
- Apply / Reset、筛选组合和请求提交由上层 Module 持有；
- 不承担 Business View、Page Mode 或 Sort 语义；
- 不允许使用 `--application-* / --ui-*` 作为 Normative Token。

## 7. 验收

- [ ] Trigger 始终可识别字段名称；
- [ ] Active / Focus 使用 `color.blue.2 (#0071E3)`；
- [ ] Hover 使用中性 `color.neutral.bg.3 (#F2F2EF)`；
- [ ] Trigger radius 12px、Menu radius 16px；
- [ ] 多选不会每次点击都关闭 Menu；
- [ ] Escape 返回 Trigger；
- [ ] 不依赖外部源码或历史 Token alias。
