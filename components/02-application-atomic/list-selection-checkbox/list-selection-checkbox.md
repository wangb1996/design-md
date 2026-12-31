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
| Subtle / hover | `color.neutral.bg.3` | #F5F5F3 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Text / glyph | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Checked / Focus | `color.primary` | #0063C8 |
| Radius | `radius.4` | 4px |
| Adjacent gap | `space.2` | 8px |

Checkbox 复用 Foundation Checkbox 的 16×16px Control Size；Selection Column 的整体宽度由 ApplicationRecordList Owner 持有（当前 48px），不得把 16px Icon 误当成 Selection Column。

## 4. 交互合同

- 支持未选、已选、半选与禁用；
- 点击 Checkbox 不得触发行详情；
- `indeterminate` 是视觉/选择汇总状态，不等于第三种业务值；
- Focus 必须清晰可见；
- 批量选择、跨页选择与批量动作由列表/Batch Action Owner 决定。

按[跨页勾选与全选匹配结果](../../../components/03-application-module/application-record-list/application-record-list.md#跨页勾选与全选匹配结果)核对作用范围。表头的半选按本页可选行判断，不能直接使用跨页已选总数。

## 5. 使用边界

通常由 `ApplicationRecordList` / DataTable 组合使用，不单独管理 Selection 数据集。

禁止使用 `--application-* / --ui-*` 作为 Normative Token。

### 5.1 Figma 校准覆盖

`123:3867` 的默认/移入/选中/半选/禁用/选中禁用/部分选中禁用七态可复用；列表行点击/选框点击的事件隔离由 RecordList 持有。Figma 展示图标不能覆盖业务的全选作用域、跨页选择与权限判断。

## 6. 验收

- [ ] Radius 使用 `radius.4 (4px)`；
- [ ] Checked / Focus 使用 `color.primary (#0063C8)`；
- [ ] Border 使用 `color.neutral.bg.5 (#DBD9CE)`；
- [ ] Checkbox 操作不触发行详情；
- [ ] 不依赖外部源码或历史 Token alias。


### GAP 2026-11-24 表格批量操作栏的 Checkbox 适配

Figma `375:2265` 批量栏左侧为 16×16px 多选 Checkbox，当前示例使用 `Property 1=部分选中`。**正式生成不能永远显示半选**：依据 `selectedRowKeys`、总数和真实 Select All 作用域，分别呈现 unchecked/checked/indeterminate。它属于本组件的原子状态，48px 批量条的布局、14/20px 计数和 4px Button Gap 由 `ListBatchActionBar` 持有，整行事项分级颜色与 Selection 是独立状态轴，由 `ApplicationRecordList` 持有。
