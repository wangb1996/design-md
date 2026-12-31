---
component_id: foundation-table
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Table / 表格

## 1. 定位

基础结构化数据表格 Primitive，负责 Table / Header / Body / Row / Cell / Caption 的通用视觉与语义。业务列定义、排序、筛选、选择、固定列、行操作与分页由上层列表 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Header text | `font.size.14 / line.height.20` | 14 / 20px Medium |
| Body cell text | `font.size.16 / line.height.20` | 16 / 20px Regular |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Header Surface | `color.neutral.bg.2` | #FAF9F7 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / meta | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Row hover | `color.neutral.bg.3` | #F5F5F3 |
| Focus / selected cue | `color.primary` | #0063C8 |
| Cell padding rhythm | `space.2 / space.3` | 8 / 12px |

## 3. GAP Design Kit 表格原子结构校准（2026-11-23）

Figma `123:5483 / 列表` 当前表头 Cell 高 44px、标题 14/20px Medium；普通 / 金额表体 Cell 为 **16/20px Regular**，单行 Cell 高 56px，左右 Padding 16px / 上下 Padding 16px；选择单元格 48×56px；辅助信息单元格为 72px；分页行高 56px。表头背景 `#FAF9F7`，表体背景 `#FFFFFF`。多级表头另有独立组件变体。

56px 与 72px 是两种有依据的单元格参考高度；存在可编辑 Input（32px 高）、状态 Badge 或溢出换行时要按真实内容调整，不可因示例组合行包含额外文字而将所有表体行强制设为 72px。业务 RecordList 与可编辑单元格的字段、对齐和溢出仍由其 Owner 决定。

## 4. Local Geometry / States

Table 的行高、列最小宽度、密度 Variant、sticky header / column 等属于 Table 或上层列表 Owner，不能提升为 Foundation Token。

状态：`default / hover-row / selected-row / focus-within / empty-body`。

- Hover 使用 bg.3；
- Selected 必须有真实 selection 状态，不只依赖背景色；
- Header 与 Data Cell 使用正确表格语义；
- 横向空间不足时由明确的 Table/List 容器承担受控横向滚动。

表单中的可编辑单元格按[明细行编辑与合计联动](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#明细行编辑与合计联动)检查多行错误、焦点和合计对齐。行操作、可编辑范围与金额规则由调用方提供。

## 5. Boundary

- Foundation Table 不持有业务列、排序、筛选、选择、分页或数据请求；
- `ApplicationRecordList` / `DataTable` 等上层组件负责完整业务列表合同；
- 页面不得复制另一套表格基础 Surface / Border / Hover；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。


## 6. GAP Design Kit 表格结构补充

- `123:5624`：普通表头支持左、中、右、金额对齐；`239:1046`：多级表头具有对应四种对齐变体，组合行 `240:1110` 高 88px，仅真实多级列启用。
- [多级表头单元格](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=239-1046)与[组合行](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=240-1110)采用导航背景、主要文字色、14/20px Medium。两层各 44px，跨行维度占满 88px 并垂直居中。内边距上下 12px、左右 16px，组合行上角 16px。表格单元格间距为 0，下边与列间使用线条色 0.5px 内描边，跨行单元格中部不画横线。
- 中间列的普通文字距左边 16px，金额变体靠右。组件中的「中」表示中间位置，文字按实例的起始边排列。右侧固定列变体仅用于确有右侧固定列的表格，左缘使用 16px 渐变。
- `123:5789`：选择、常规、金额、可编辑、标签、辅助内容、操作七种 Cell；`183:425` 可编辑 Cell 参考高 56px，包含 32px Input；`123:7599` 标签 Cell 复用 Badge Owner；`303:2672` 行内动作参考 16/20px，Default `#0063C8`、Hover `#006CD9`、Pressed `#0059B5`。
- Table 不强制所有业务页面采用 16px 数据文字。原台账两行主标识的 14/20px + 12/16px 层级属于 ApplicationRecordList 的另一个已登记内容密度；不得用单行 Cell 例子覆盖该业务行。


### GAP 2026-11-24 表格组合新增边界

Figma 列表页已新增 `375:2137 / 表格组合`，含 `123:7771 / 默认` 与 `375:2138 / 多选`，通过 `Slot#375:0` 复用 Header/Body/Pagination。**Foundation Table 仍只拥有表头/行/单元格的基础语义与视觉**；完整多选 48px Bar、Body Slot 及分页的编排由 `ApplicationRecordList` 负责，不得因为出现复合组件而在 Foundation Table 中重复写数据、分页或多选状态。


### GAP 2026-11-24 事项分级表体行的 Foundation 边界

Figma 新增 `375:2350 / 表体行`（默认、紧急、中等、一般四个 Variant），其 `Slot2#375:1` 为真实业务单元格插槽，参考行高 72px、选择单元格宽 48px。该组件是 `ApplicationRecordList` 拥有业务 `matterLevel` 的**行组合**，不扩充 Foundation Table 的通用 `hover/selected/error` 枚举。Root 行没有 Solid Fill：分级颜色实际绑定在每个 Cell（包括选择单元格）的 Fill 上；仅给父 `tr` 上色会被不透明白色 `td` 遮挡。Hover/Focus/Selection 的状态语义与分级颜色是独立状态轴，不应相互覆盖或推测新的分级 Hover 色。精确 Light/Dark 值只读取 Theme Owner。
