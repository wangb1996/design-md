---
component_id: list-selection-checkbox
system_layer: application-atomic
category: application-lists
spec_version: v2.0.0-draft
---

# 列表选择框 / ListSelectionCheckbox

## 1. 定位

业务列表选择列的统一复选框原子组件。Selection 状态由列表 Owner 持有，本组件只表达单个选择控件。

## 2. Props / State

- `checked?: boolean`
- `indeterminate?: boolean`
- `disabled?: boolean`
- `onCheckedChange?(checked)`
- 必须提供可访问名称

状态：`unchecked / checked / indeterminate / disabled / focus-visible`。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / hover | `color.neutral.bg.3` | #F5F4F1 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Text / glyph | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Checked / Focus | `color.primary` | #0071E3 |
| Radius | `radius.4` | 4px |
| Adjacent gap | `space.2` | 8px |

Checkbox 的最终 control size 属于组件局部几何；当前规范未在 Foundation Token 中建立 Checkbox 专用尺寸。

## 4. 交互合同

- 支持未选、已选、半选与禁用；
- 点击 Checkbox 不得触发行详情；
- `indeterminate` 是视觉/选择汇总状态，不等于第三种业务值；
- Focus 必须清晰可见；
- 批量选择、跨页选择与批量动作由列表/Batch Action Owner 决定。

## 5. 使用边界

通常由 `ApplicationRecordList` / DataTable 组合使用，不单独管理 Selection 数据集。

禁止使用 `--application-* / --ui-*` 作为 Normative Token。

## 6. 验收

- [ ] Radius 使用 `radius.4 (4px)`；
- [ ] Checked / Focus 使用 `color.primary (#0071E3)`；
- [ ] Border 使用 `color.neutral.bg.5 (#DDDBD5)`；
- [ ] Checkbox 操作不触发行详情；
- [ ] 不依赖外部源码或历史 Token alias。
