---
component_id: application-record-list
system_layer: application-module
category: application-lists
spec_version: v2.0.0-draft
---

# 业务记录列表 / ApplicationRecordList

> GAP Design Kit 584:3436 采用[内容模式与切换预览](../application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。查询到表格的距离由内容面板决定，表格与分页保持连续。无分页时保留面板底部留白。 下文传统布局的冲突尺寸和位置仅用于旧版复现。

> 统一业务记录表 Module。负责列、记录、选择、Row Action、空状态、分页插槽与受控 Detail 行为。

列设置在自身按钮下方以非模态浮层打开，无遮罩。按[筛选和列设置排序](../application-query-toolbar/application-query-toolbar.md#筛选和列设置排序)提供与 Tab 栏设置一致的拖动排序。保存后按同一可见列序渲染表头与每行单元格，固定列不参与重排。

## 1. 定位

ApplicationRecordList 是列表数据展示的共享 Owner，不负责 Search / Filter 本身。

典型组合：

```text
ApplicationFilterList
├─ ApplicationQueryToolbar
└─ ApplicationRecordList
   ├─ Batch Action Bar (conditional)
   ├─ DataTable / Structured Rows
   ├─ Row Actions (optional)
   └─ Pagination (optional)
```

没有 Query 行为时，也可以直接使用 ApplicationRecordList 承载静态/受控记录列表。

---

## 2. Data Contract

### List identity

```text
pageId
pageName
```

用于标识列表实例、可访问名称或持久化上下文；不创建 Page Type / Page Mode。

### Columns

每列至少包含：

```text
key
label
kind = text | primary | status | owner-specific
value / accessor
meta (optional)
tone (status only, optional)
columnPriority (when responsive hiding is supported)
```

推荐通用 kind：

- `primary`：主值 + 可选 Meta；
- `status`：Status Badge / Dot Status；
- `text`：普通文本。

### Rows

```text
rows
rowKey(row)
```

`rowKey` 必须稳定，不使用可变化的数组 index 作为持久业务标识。

普通缺失值统一显示：

```text
—
```

`—` 表示缺失/未提供，不等于业务值 0 或“否”。

---

## 3. 标准 Anatomy

```text
ApplicationRecordList
├─ Toolbar Slot (optional)
├─ Batch Action Bar (selection > 0, optional)
├─ Table Container
│  ├─ Scroll Container
│  │  └─ Table
│  │     ├─ Header
│  │     └─ Body / Row*
│  └─ Pagination (optional)
└─ Empty State (when rows = 0)
```

Toolbar、Table、Batch、Pagination 在视觉上属于同一个 List 工作区，不拆成彼此独立的装饰性卡片堆叠。

---

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Table header | `color.neutral.bg.2` | #FAF9F7 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Label / tertiary | `color.neutral.fg.2` | #696865 |
| Border / divider | `color.neutral.bg.5` | #DBD9CE |
| Focus / action accent | `color.primary` | #0063C8 |
| Cell compact spacing | `space.2` | 8px |
| Header inline spacing | `space.3` | 12px |
| Table container spacing | `space.3` | 12px |
| Container radius | `radius.20` | 20px |
| Table top radius | `radius.12` | 12px |
| Selection radius | `radius.4` | 4px |

---

## 5. 当前标准密度 / Local Geometry

当前共享列表密度已经收敛为：

```text
Table Container
top and side padding = 12px
bottom padding = ApplicationPageLayoutContainer
radius  = 20px
Toolbar-to-Table gap = 12px

Table Header
height             = 44px
horizontal padding = 12px
font               = 14 / 20px Medium

Body Cell / regular table reference
height  = auto; single-line Figma Cell = 56px
padding = 16px horizontal / 16px vertical for 16px single-line cell
font    = 16 / 20px Regular

Body Cell / ledger compact two-line content
height  = auto; two-line reference = 57px including divider
padding = 8px; primary 14/20px + meta 12/16px

Two-line primary row reference
height  = 57px including divider
content = 20px primary + 4px gap + 16px meta + 8px vertical padding

Selection Column
width = 48px

Compact Row Action Column reference
width = 52px
```

**Body Cell 不再固定 68px 行高。** 当前完整 Table 单行采用 16/20px + 16px padding 作为 56px 参考；台账紧凑两行主标识则继续使用 14/20px + 12/16px、8px Padding 的已登记密度，不能混用；当主标识采用“主值 + 编码”两行结构时，Figma LIST `1979:99` 与 SPLIT `1973:17454` 的桌面参考行为均为 57px。业务不得为了保持旧视觉重新写死 68px，也不得把所有单行记录强制拉高到 57px。

其它局部几何仍由 RecordList Owner 持有：

```text
tableMinWidth
column width / min-width
sticky action column
fill-height behavior
```

业务页面可以提供 `tableMinWidth`，但必须基于真实字段密度。

---

### 5.1 GAP Design Kit 结构差异（2026-11-23）

新组件库 `123:5483 / 列表` 的表头参考高度 44px；选择列的表头/表体宽度均为 48px；普通表体单元格预览为 56px，带辅助内容的组合行预览为 72px；Pagination Row 为 56px。旧 36px 表头、42px 选择列属于旧版规范，本次以 Figma 为准。现有两行记录内容仍可按真实内容自动增高，不应因为示例 72px 就把所有记录固定为该高度。表格组合的 16px 外层圆角是内部表格组件的结构，不取代连续 List Surface 的 20px 圆角。

### 5.2 文字与行类型不得混用

GAP Design Kit `123:5788` 普通表体与 `221:492` 金额表体是 16/20px Regular；`123:5897` 两行辅助内容 Cell 为 72px。旧业务 LIST `1979:99` 仍采用紧凑的双层主标识密度（14/20px + 12/16px），只适用于业务明确要求双行布局时。默认完整 Table 以当前组件库单行样式为准。表头 `123:5630` 是 14/20px Medium，不能误认为 16px。

## 6. Table Surface / Scroll

- 外层 List Surface：`border: none; box-shadow: none`；它是连续内容背景面，不是 Foundation Card；
- Table Container 提供 20px 圆角内容背景面；
- Table 自己承担横向滚动；
- Table `min-width = max(100%, configured min-width)`；
- 最后一列需要持续可访问时允许 sticky-right；
- Sticky Action Column 使用明确分隔/阴影提示，但不新增独立卡片面。

---

### 长字段与固定操作列

- 表头和选择列按本组件当前密度执行。按实际字段选择单行、紧凑主值与编码、辅助信息组合行。末行去掉可见分隔线时保留同密度行的对齐。操作列宽度按实际动作、内距和焦点范围计算，不能把图标列参考宽度套在文字操作上。
- 名称、编号、位置等长字段不得无限撑开表格。保留完整值，选择有界换行或单行省略。省略时提供键盘和指针可达的全文查看路径，不能只靠鼠标悬停。日期、状态和操作保留可读空间。横向溢出由表格承担。
- 表头与固定列交点保持不透明且层次正确。复查水平滚动两端、首末行、选择栏、窄视口及实际 200% 缩放。极矮窗口优先保留表头下可操作的空间，工具区、表体与分页须能依次到达。检查点击命中、连续勾选和详情关闭后的记录、焦点与滚动位置。

复测时按[横纵两轴及多列偏移](../../../06-基础通用规范/01-视口适配/视口适配.md#固定表头与固定列)核对滚动范围及交互结束后的状态。

按[复杂内容与极端场景](../../../06-基础通用规范/01-视口适配/视口适配.md#复杂内容与极端场景)补查同前缀记录、大额负数、混排行及复用行的全文对应关系。

### 列宽调整与固定列

以表格滚动容器的可见内宽为准。先按字段标识列出可见顺序、固定侧、宽度约束与可收起优先级。区分随容器自适应、用户主动调列宽、列设置重排和分栏调宽。只有产品支持调列宽时才提供表头调节入口。

| 操作 | 布局与反馈 | 结束后核对 |
| --- | --- | --- |
| 分配列宽 | 按实际内容、内距、排序标记和操作热区确定最小宽度。按字段约定分配剩余空间，表头与每行共用同一列边界 | 空间不足时按已有优先级收起允许隐藏的列，剩余宽度不足由表格横向滚动。不能压扁操作、截断必要标识或撑宽页面 |
| 调整一列 | 让调宽热区与排序、菜单和列重排分开。按列的上下限反馈实际宽度，提供键盘等价操作。相邻列联动或表格总宽变化按产品约定 | 释放后只应用一次，取消恢复本次调整前的宽度与相邻列。焦点留在可用入口。调宽不触发排序、打开详情或改变勾选 |
| 改变可见列 | 显隐、重排、复位或重进时按字段标识匹配宽度。支持保存偏好时按用户、页面、角色和表格隔离 | 隐藏列不占宽或固定偏移。恢复列须复核授权及当前宽度限制。容器临时收窄不覆盖已保存的个人偏好 |
| 分栏、窄屏或 200% 缩放 | 从实际可见内宽扣除两侧固定列的当前宽度，检查余下空间能否读取和操作中间列。固定区挤满时先按产品允许的优先级调整可选列或固定范围 | 保留必要的身份与操作入口。若仍无法同时满足约束，记录冲突列和实际可用宽度，不能静默隐藏必需字段或让左右固定区重叠 |

按[固定表头与固定列](../../../06-基础通用规范/01-视口适配/视口适配.md#固定表头与固定列)核对横向起点、中段、末端和回程。首末可滚列要能完整移出固定区遮挡。列宽缩小或列数减少后，将滚动位置限制在新的有效范围。交叉滚动后按记录键核对操作入口与焦点框，确认分隔层没有拦截点击。

### 6.1 行内操作与分页

Figma `303:2672` 的列表操作使用 16/20px Regular，颜色随 Default/Hover/Pressed 分别为 `#0063C8` / `#006CD9` / `#0059B5`。Figma `143:1724` Footer 总高 56px，内部页码、导航与 Page Size 是 32px；完整 Footer 不应压成单行 32px 无上下 Padding。

## 7. Cell Rendering

### Primary Cell

```text
Primary Cell
├─ Primary value — 14 / 20px regular
└─ Secondary meta — 12 / 16px (optional)
```

主值与 Meta 间距使用 `space.1 (4px)`。

### Status Cell

使用明确 Status Badge / Dot Status，不只靠颜色表达。Dot Status 的可见圆点可以使用 8px Geometry；状态语义仍必须有文字/可访问名称。

### Custom Cell

业务可以覆盖某列内容，例如：

```text
Avatar + Person Name
Primary + Secondary Stack
Money + Unit
Progress
Related Object Summary
```

Custom Cell 只替换该业务单元格内容，不得重定义整个 Table 的 Header、Border、Pagination 或 Selection 视觉。

---

## 8. Row Detail / Row Actions

### 整行打开详情

有可访问详情的业务记录默认单击整行打开详情，覆盖普通列表、分栏右侧列表和工作台待办。正文、状态及普通单元格留白都可点击。沿用现有查看入口的权限、稳定记录键、打开方式与唯一处理逻辑，保留“查看详情”按钮。无权查看、无详情、禁用、汇总行和占位行不提供该行为。

- 勾选区、链接、编辑器、按钮、菜单及其他行内控件各自处理事件。选中文字、拖动、修饰键和非主键操作不打开详情。显式查看只触发一次。普通行点击不改变勾选。
- 在可点区域显示指针。保持原生表格和单元格语义，提供可聚焦的查看按钮或等价键盘入口，不给含控件的整行套按钮。关闭时恢复来源行的可见焦点、定位、筛选、排序、分页、滚动与有效勾选，来源消失时回退到结果区。

规则：

- 没有 Detail 行为时 Row 不使用 pointer / button-like 视觉；
- Row Detail 必须基于稳定 `rowKey / rowDetailKey`；
- 返回时恢复 Query / Pagination / Scroll；
- Row 点击范围不能吞掉内部 Interactive Controls；
- Row Actions 点击必须阻断 Row Detail；
- Inline Row Action 使用透明背景和文本强调，不创建独立实底按钮皮肤；
- 无权限动作的隐藏/disabled 策略由业务合同决定。

---

## 9. Selection / Batch

Selection 只有业务真实支持时出现。

```text
isSelected(rowKey)
toggle(rowKey, checked)
selectAll / indeterminate when supported
selectionLabel
```

- Checkbox 不触发行详情；
- Selection Column 当前标准宽度 = 48px；
- Select All 作用域必须明确；
- Batch Bar 只在 selection > 0 时显示；
- Query / Pagination 导致选择对象失效时显式更新；
- Selection 不是视觉-only 状态。

---

### 本页选择与结果变化

先按[列表视图切换与返回](../application-query-toolbar/application-query-toolbar.md#列表视图切换与返回)判断结果范围是否变化，再核对可选记录。

适用于业务明确支持本页选择的列表。是否启用及可执行动作分别由业务与授权决定。只读比较仅可使用已有读取权限范围内的记录与字段，不授予批量写入、审批或导出能力。

- 使用稳定记录键。全选仅覆盖本页可选行，表头和选择栏同步呈现未选、半选、全选。数量与当前可选键的交集一致。勾选不打开详情，最后一项取消后移除选择栏并保留有效焦点。
- 查询、排序、定位、翻页、每页条数或呈现变化时按约定清空或重新校验。禁止将旧页选择静默带入新页。刷新及授权变化后复核有效记录和动作。单纯列显隐、列顺序、调宽、筛选草稿取消和详情返回保留仍有效的选择。
- 表头与行使用同一列顺序。固定身份列、操作列和选择列遵守业务合同。窄屏复查横向滚动、选择栏、首末行及分页均可达。

### 跨页勾选与全选匹配结果

先核对产品支持哪种范围。仅支持[本页选择](#本页选择与结果变化)时维持原行为。允许跨页勾选时用稳定记录键保存用户明确选过的对象。只有业务能够确定全部匹配的可选范围，并支持相应操作时，才提供「选择全部匹配结果」。不能从分页总数或当前已加载行推断全量选择能力。

| 用户动作 | 表头与行 | [批量操作栏](../list-batch-action-bar/list-batch-action-bar.md) |
| --- | --- | --- |
| 选择本页 | [表头选择框](../../02-application-atomic/list-selection-checkbox/list-selection-checkbox.md)只控制本页可选行。部分选中时激活补选本页，其余页不变 | 标明已选数量及范围。需要扩大范围时提供独立入口，如「选择全部 100 条可选结果」。不因勾满本页自动扩大 |
| 跨页逐条勾选 | 换页后按记录键回显，排序或改页大小后同一记录只计一次 | 显示跨页总数。其他页已有选择而本页未选时，仍显示总数，例如「跨页已选 3 条，本页 0 条」 |
| 全选匹配结果 | 对当前已应用查询和授权范围内的全部可选记录生效，包括尚未加载的页。禁选行不计入 | 说明范围、可选总数和排除项。例「全部匹配中已选 98 条，已排除 2 条」。这里以 100 条可选记录为例 |
| 排除与恢复 | 取消一行将它加入排除项，重新勾选移出排除项。取消本页只排除本页可选行。再次选满本页不恢复其他页的排除项 | 按可选集合扣除仍有效的排除项，重复操作不重复扣减。提供可核对排除对象的途径，不要求用户靠记忆逐页寻找 |
| 清空全部选择 | 清除当前列表所有页的显式勾选、全选状态和排除项，保留查询与排序 | 总数为零时退出选择并移除批量栏。焦点若随入口消失，回到表头选择框或列表标题。清空后新增结果不会自动选中 |

**状态与数量**

- 表头按本页可选记录判断未选、半选、全选。没有可选记录时表头未选且不可操作。若批量栏也有复选框，以其标明的范围计算状态。两处都控制本页时保持同步。用于整体选择时明确标明范围，不能把半选样式当作「清空全部选择」的唯一说明。选择框提供键盘操作和对应范围的可访问名称。
- 查询匹配数、可选数、已选数、某项操作可执行数分别核对。因权限或状态不允许执行的记录不应静默从确认清单中消失。范围或数量暂未核实时提示「正在核对选择范围」，不以本页数量、旧总数或零冒充已核实的结果，暂停依赖该范围的批量操作。
- 复用现有批量栏的选择摘要、清除入口和授权动作。窄屏先收纳低频动作或换行，范围、已选数和清除入口仍可达。分页区的结果总数保持查询含义。

**范围变化**

- [翻页和每页条数](../../02-application-atomic/list-table-pagination/list-table-pagination.md)只改变呈现时，跨页选择按记录键保留。排序、调宽、列显隐、取消筛选草稿和详情返回不扩大选择。实际应用新筛选、搜索或切换视图后，按产品约定清空或显式核对仍有效的交集。旧的全选意图和排除项不能自动套用到新查询。
- 刷新时复核记录身份和版本，区分选择当时的结果与执行时的动态查询。新增匹配项是否计入须有业务依据。发生同数换项、记录失效或撤权时及时更新勾选、排除和操作权限，不能把失效条目重复扣减。切换组织或身份不得沿用旧选择，旧请求不能覆盖当前范围。
- 提交时按[危险操作确认与撤销](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#危险操作确认与撤销)和[批量结果](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#批量结果)处理。已确认的对象或影响变化时重新确认。提交后新勾选的对象不能追加到原批次，旧回执也不能清掉后来新增的选择。

## 10. Pagination

分页只在真实 Result Set 支持时通过 `ListTablePagination` Owner 渲染。Figma 最新 `142:1535 / 分页元素` 为 **20 个正式 Variant**，其中新增数字「选中」`394:2759`；`143:1724 / 分页行` 为 **56px**，四边 Padding **12px**，内部 Gap **4px**、数字与方向控件 **32×32px**。

当前页是 **15% Primary Solid + 1px INSIDE Primary Stroke**（`aria-current="page"`），不是旧 `142:1544 / 点击` 的 Pressed 12% SOLID。默认/移入/点击则复用共享交互表面的 4%、8%、12% 单色填充与对应高光，普通未选页码**没有**可见中性 Border。

```text
Footer (within same Table/List Surface)
├─ 每页 {pageSize} 条，共 {totalRecords} 条数据 (14/20px)
├─ Page Size Trigger (Figma 39:2322 / 97×32px reference)
├─ First / Previous / Number + Ellipsis / Next / Last (32×32px)
└─ optional 第 + Jump Input 64×32px + 页
```

分页 Trigger 复用 `39:2328 / 快捷筛选` 的**外观**，但状态属于 `pageSize`，不能混到 `QueryToolbar` 的业务 Filter；Jump Input 复用 Figma `89:3614 / 表单/输入`，只能在真实支持跳转且有合法校验时出现。Figma 示例 `20 条 / 1094 条`、选中数字 1、候选页码都不得固定生成。

在 Figma `375:2137 / 表格组合` 中 **Header → Body Slot → Footer 连续装配，`itemSpacing = 0`**；所以此结构**不增加旧版“Table 与 Footer 12px Gap”**。56px 是 Footer 自身高度，包含上/下各 12px 的 Padding。面板外层与分页栏的衔接按 [列表面板底部间距](../application-page-layout-container/application-page-layout-container.md#列表面板底部间距) 执行。

列表上方有统计区时按[统计区与列表滚动](../application-page-layout-container/application-page-layout-container.md#统计区与列表滚动)处理上移、停靠和反向恢复。

分页依赖当前 Result Set；查询、筛选、页尺寸变更由上层决定是否回第一页并清理无效 Selection，不能由分页控件内部私自请求数据。第一/末页禁用相关按钮，Figma 仅给 First/Last 明确禁用 Variant，Previous/Next 的禁用需要业务语义，不应伪造其已登记 Figma 图片。200% Zoom 下保证 Summary、前后翻页、当前页、必要 Page Size 入口及键盘焦点可达。

---
## 11. Empty / Loading / Error

按[列表空结果与加载失败](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表空结果与加载失败)核对结果区与查询栏、选择栏和分页。当前页无行先核对总数与页码，失败时不能把未知总数显示为零。

### Empty

- 明确“当前结果为空”；
- 有 Query 时可以提示调整/清除筛选；
- Empty 不等于 No Permission；
- 不填充假记录。

### Loading

按[列表刷新与数据时间](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表刷新与数据时间)区分首次读取与已有记录时刷新。用原结果区表达进度，保留可用的查询和导航。

- 保持 Toolbar / Table 骨架稳定；
- 不让表格宽度反复跳动。

### Error

- 可恢复的读取失败提供「重试」，其他情况说明可行的返回路径。
- 保留当前 Query / Page Context；
- 不把 Error 当 Empty。

---

## 12. Toolbar Slot

`toolbar` 可以承载 `ApplicationQueryToolbar`。

LIST 页面可以通过 QueryToolbar Body Actions 挂载：

```text
Page Mode Switch + 列设置
```

RecordList 本身不拥有 Page Mode 状态。

---

## 13. 响应式

- Table Scroll Container 自己承担横向滚动；
- Canvas 不因 Table min-width 整体横向滚动；
- 只有显式 `columnPriority` 时可以隐藏 optional 列；
- Primary Identifier / Status / Key Actions 优先保留；
- sticky Action Column 不应占用过多内容宽度；
- 1024×576 / 200% zoom 下主标识、关键列、Selection、Row Action、Pagination 可访问；
- 不通过恢复 68px 固定 Row Height 获得视觉整齐。

---

## 14. Accessibility

- Table 使用正式 row / column header / cell 语义；
- Selection Header / Cell 有具体可访问名称；
- Row Detail 与 Row Actions 均可键盘访问；
- Status 不只靠颜色；
- Horizontal Scroll 不阻断键盘访问 sticky Action；
- Empty / Error 状态可被辅助技术读取。

---

## 15. 禁止事项

- 禁止页面复制第二套共享 Table 视觉；
- 禁止把 Body Row 固定回 68px 作为当前标准；
- 禁止用可变化的 index 作为稳定业务 row identity；
- 禁止未登记 columnPriority 就响应式隐藏关键列；
- 禁止 Row Action 冒泡触发行详情；
- 禁止无 Selection 能力显示 Checkbox；
- 禁止无真实分页能力显示 Pagination；
- 禁止依赖历史颜色 Token alias；
- 禁止外部源码成为生成依赖。

---

## 16. 验收

- [ ] Header = 44px，高 44px / 14/20px Medium；
- [ ] Body Cell = regular 16/20px + 16px padding（56px 单行参考）或已登记 ledger-compact 8px padding；
- [ ] 两行 Primary Row 的桌面参考高度为 57px，但单行或多行内容仍按真实内容自适应；
- [ ] 不存在固定 68px Body Row 标准；
- [ ] Container = 20px radius + 12px padding/gap；
- [ ] Selection Column = 48px；
- [ ] Row Detail 与 Row Actions 不冲突；
- [ ] Selection / Batch 作用域明确；
- [ ] Pagination 与 Result Set 一致；
- [ ] Footer 与 Table 在同一 List Surface 内连续排列，分页控件高 32px；
- [ ] Table 自己承担横向滚动；
- [ ] 1024×576 / 200% zoom 可访问；
- [ ] 只凭本仓库即可还原列表行为。


## 17. GAP Design Kit 2026-11-24 表格组合 / Table Assembly（Normative）

Figma `375:2137 / 表格组合` 是新增的独立 **Component Set**，不是 Foundation Table 的基础 Cell，也不是新的 Page Mode；由本 ApplicationRecordList Owner 持有业务列表装配。存在 `状态=默认` (`123:7771`) 与 `状态=多选` (`375:2138`) 两个变体，具有真实可替换表体的 `Slot#375:0` 属性。Tab、Query Toolbar、Batch Selection 与列表数据仍由原有业务状态驱动。

```text
ApplicationRecordList / tableAssembly
├─ selectionToolbar? (only selection mode; 48px reference)
├─ headerRow / Foundation Table / 44px
├─ body / content Slot (Figma reference 72px; rows/data dynamic)
└─ pagination / ListTablePagination / 56px (when pageable)
```

| Figma Variant | 参考尺寸 | 结构说明 |
| --- | --- | --- |
| `123:7771 / 默认` | 981×172px | Header 44px + Body Slot 72px + Pagination 56px |
| `375:2138 / 多选` | 981×220px | 顶部新增 Selection Bar 48px，之后相同 Header/Body/Pagination |

Selection Bar 参考 `375:2265`：**981×48px**，Auto Layout Horizontal，Padding 上下 **8px** / 左 **16px** / 右 **12px**，Root Gap 10px、`SPACE_BETWEEN`，无独立 Border；左侧 16px Checkbox + 12px Gap + 14/20px 摘要，数字是 Primary 14/20px Semibold；右侧为 Gap 4px 的 Secondary Buttons（3×76×32px 仅是 Figma 示例）。**精确绘制、交互与权限由 `list-batch-action-bar` 唯一 Owner 持有。** 仅 `selectedCount > 0` 时显示，不能因为支持 Selection 就永久显示，更不能把示例“已选择 21 条数据”及三个按钮当默认业务值。

**边界**：Figma 中表体 Slot 当前展示 72px 参考高度，真实行数和密度由本 Owner 的单行 56px/双行紧凑 57px/辅助信息行等合同决定，不可给业务表体固定 72px。Figma 组合的 983px 是画板宽度，不是运行时列表固定宽度。分页行 56px 只在业务开启分页时渲染；无真实 Selection 能力时也不应显示选择列。该组合不能使 QueryToolbar 与 Table 被分拆成多个独立 Card。

Figma 内多选工具条所用 Icon / Batch Actions 只是设计示例；真实的 selection count、Row Keys、Selection Clear 与操作权限继续从 ApplicationRecordList 和 `list-batch-action-bar` 的业务状态读取。

验收：
- [ ] Figma 新 `375:2137 / 表格组合` 的默认和多选两态被映射为受控的 `tableAssemblyVariant`，实际业务不出现第三种虚构 Figma 变体；
- [ ] 44px Header、动态 Body Slot 与有条件的 56px Footer 组合在一个 List Surface 内，多选时才添加 48px Bar；
- [ ] 1024×576 / 200% Zoom 下 Table 横向滚动、Selection、批量动作和分页可达，工具条不遮挡表头。


## 18. 事项分级背景色 / Matter-Level Row Surface（2026-11-24 Normative）

Figma 新增 `375:2350 / 表体行` Component Set，具备四个 `Property 1` Variant、真实 `Slot2#375:1` 内容插槽，以及 `加载#375:2` Boolean（默认 `false`）。生成器将 Figma 的非语义化 `Property 1` 映射为可选 `matterLevel`，仅在记录含有真实事项分级时设置该属性。事项分级是**单行的数据属性**，批量多选则属于整个结果集的 Selection，二者不得共用状态 Boolean。

| `matterLevel` | Figma 变体/节点 | 所使用的 Mode-aware Token | 语义 |
| --- | --- | --- | --- |
| `default`（没有明确分级） | `默认` / `123:7644` | `主色中性色/内容卡片` | 无等级信息，不能直接推断成“一般” |
| `urgent` | `紧急` / `375:2351` | `辅助色/危险不透明10` / `VariableID:375:2391` | 紧急事项，淡红色整行背景 |
| `medium` | `中等` / `375:2393` | `辅助色/黄色不透明10` / `VariableID:375:2389` | 中等事项，淡橙色整行背景 |
| `general` | `一般` / `375:2425` | `辅助色/蓝色透不明10` / `VariableID:375:2387` | 一般事项，淡蓝色整行背景 |

四个状态的**精确 Light/Dark 色值唯一来源**：`06-基础通用规范/06-主题适配/主题适配.md`。Figma 同时新增绿色辅助色变量，但没有“绿色/成功/已完成”的行 Variant，不允许推断一个第五等级。新背景是已经 Mode 解析的**不透明颜色**，不允许用 Danger/Warning/Primary 的 10% Alpha 混色实现。

**真实结构**：每个行组件的 Figma Root 参考 746×72px，包含 48px Selection Cell 和真实的业务单元格 `Slot2#375:1`（画板示例 Slot 700×72px）。Row Root 自己没有 Solid Fill，**每个 Cell（含选择列、普通数据列、标签列、Sticky/操作列）都要继承相同的等级背景**；只给透明 Row 父容器加色、Cell 仍保留白底，会完全盖掉分级色。真实宽度、列数和 56/72px 高度仍按当前业务密度决定，不能把 746px 画板宽复制到全部业务表。

**加载与等级颜色分离**：`加载#375:2` 只控制每种行内 `Rectangle 3.visible`，默认 `false`；隐藏层为 x=-200 的 200×72px 蓝色→透明 Gradient（`#52A8FF` 31% → `#FFFFFF` 0%），它**不是等级色、不是 Hover/Selected**，因此默认不得渲染。Figma 此处没有证明动画时序或 Dark 专用加载 Gradient；若业务确需启用加载效果，先明确 Loading 业务状态与 Dark 视觉方案，禁止生成器凭该隐藏 Rectangle 自动添加 Shimmer 动画。

**交互独立**：选中记录不改变 `matterLevel`，必须保留 Checkbox、选中统计与可访问的 Focus；没有 Figma 分级 Hover 变体时，不臆造一套“红色 Hover/蓝色 Selected”新背景，也不能让通用灰色 Hover 覆盖整行分级的唯一视觉提示。行级操作不能冒泡触发详情，批量操作栏不因为有紧急记录便自动出现。优先级信息不能只凭背景色传达，须配合实际字段文字或有效的业务标记。

验收：
- [ ] 没有明确等级的记录为默认卡片背景；明确 `general` 才渲染蓝底，`urgent/medium` 按真实业务等级取色；
- [ ] 行内所有 Cell、选择列、Sticky 列均按同一个等级背景 Token 随 Light/Dark 解析；
- [ ] `加载#375:2` 默认关闭，200px 隐藏渐变不污染事项分级；
- [ ] 行分级状态、Selection、Row Action、Focus 各自独立，且 1024×576 / 200% Zoom 下真实可访问。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-module/application-record-list](../../../references/visual-assets/application-module/application-record-list/source.png)
- [Figma 源 PNG：application-module/matter-level-rows](../../../references/visual-assets/application-module/matter-level-rows/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。页面源只用于未冲突的空间及结构校准。
