---
component_id: application-record-list
system_layer: application-module
category: application-lists
spec_version: v2.0.0-draft
---

# 业务记录列表 / ApplicationRecordList

> 统一业务记录表 Module。负责列、记录、选择、Row Action、空状态、分页插槽与受控 Detail 行为。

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
- `status`：Status Badge；
- `text`：普通文本。

### Rows

```text
rows
rowKey(row)
```

`rowKey` 必须稳定，不使用可变化的数组 index 作为持久业务标识。

### Missing value

空字符串 / null / undefined 的普通显示值统一使用可识别占位：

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
├─ Table Scroll Container
│  └─ Table
│     ├─ Header
│     │  ├─ Selection Header (optional)
│     │  ├─ Data Columns
│     │  └─ Action Header (optional)
│     └─ Body
│        └─ Row*
│           ├─ Selection Cell (optional)
│           ├─ Data Cells
│           └─ Row Actions (optional)
├─ Empty State (when rows = 0)
└─ Pagination (optional)
```

Toolbar、Table、Batch、Pagination 在视觉上属于同一个 List Surface，不拆成彼此独立的卡片堆叠。

---

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Table header / hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Cell horizontal spacing | `space.3` | 12px |
| Cell compact spacing | `space.2` | 8px |
| Container radius | `radius.16` | 16px |
| Selection radius | `radius.4` | 4px |

---

## 5. Local Geometry

以下属于 RecordList / Table Owner：

```text
tableMinWidth
column width / min-width
row density / row height
sticky action column
selection column width
fill-height behavior
```

业务页面可以提供 `tableMinWidth`，但必须基于真实字段密度，不为“更像桌面表格”随意设超宽。

如果最后一列是 Row Actions，可以使用 sticky-right，以保证横向滚动时关键记录动作仍可访问。

---

## 6. Cell Rendering

### Primary Cell

推荐：

```text
Primary Cell
├─ Strong primary value
└─ Small secondary meta (optional)
```

### Status Cell

使用明确状态 Badge / Dot Status，不只靠颜色表达状态。

### Custom Cell

业务可以覆盖某列内容，例如：

```text
Avatar + Person Name
Primary + Secondary Stack
Money + Unit
Progress
Related Object Summary
```

Custom Cell 只替换该业务单元格内容，不得重定义整个 Table 的共享 Header、Border、Pagination 或 Selection 视觉。

---

## 7. Row Detail

如果提供明确 Detail 行为，Row 可以作为记录详情入口。

规则：

- 没有 Detail 行为时 Row 不使用 pointer / button-like 视觉；
- Row Detail 必须基于稳定 `rowKey / rowDetailKey`；
- Detail 打开后记录来源列表上下文；
- 返回时恢复 Query / Pagination / Scroll；
- Row 点击范围不能吞掉内部 Interactive Controls。

---

## 8. Row Actions

Row Actions 是记录级动作，固定靠近当前记录。

典型：

```text
查看
编辑
处理
发起会话
创建日程
More
```

规则：

- 使用明确 Button / Inline Action；
- 点击必须 `stopPropagation` 或等价阻断 Row Detail；
- Action 列存在时可以 sticky-right；
- 无权限动作的隐藏/disabled 策略由业务合同决定；
- 不生成没有实现能力的假动作。

---

## 9. Selection / Batch

Selection 只有业务真实支持时出现。

需要提供等价状态：

```text
isSelected(rowKey)
toggle(rowKey, checked)
selectAll / indeterminate when supported
selectionLabel
```

规则：

- Checkbox 不触发行详情；
- Select All 的作用域必须明确；
- Batch Bar 只在 selection > 0 时显示；
- Query / Pagination 导致选择对象失效时显式更新；
- Selection 不是视觉-only 状态。

---

## 10. Pagination

Pagination 可选，由 ListTablePagination 或等价正式组件承载。

```text
page size
current page
total result
page navigation
```

规则：

- 默认 page size 必须是明确业务/产品配置；
- Page Size options 只有真实支持时出现；
- 分页只作用于当前 Result Set；
- Query 改变通常回到第一页；
- Pagination 不能与列表 Row 数据脱节。

---

## 11. Empty / Loading / Error

### Empty

- 明确“当前结果为空”；
- 有 Query 时可以提示调整/清除筛选；
- Empty 不等于 No Permission；
- 不填充假记录。

### Loading

- 保持 Toolbar / Table 骨架稳定；
- 不让表格宽度反复跳动。

### Error

- 提供 Retry；
- 保留当前 Query / Page Context；
- 不把 Error 当 Empty。

---

## 12. Toolbar Slot

`toolbar` 可以承载 `ApplicationQueryToolbar`。

在 `ApplicationFilterList` 中，`queryToolbarProps` 默认被组合为该 Toolbar。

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
- 1024×576 / 200% zoom 下主标识、关键列、Selection、Row Action、Pagination 可访问。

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
- 禁止用可变化的 index 作为稳定业务 row identity；
- 禁止未登记 columnPriority 就响应式隐藏关键列；
- 禁止 Row Action 冒泡触发行详情；
- 禁止无 Selection 能力显示 Checkbox；
- 禁止无真实分页能力显示 Pagination；
- 禁止消费 `--application-* / --ui-*`；
- 禁止外部源码成为生成依赖。

---

## 16. 验收

- [ ] Column / Row contract 可独立生成；
- [ ] Missing value 与 0/否区分；
- [ ] Row Detail 与 Row Actions 不冲突；
- [ ] Selection / Batch 作用域明确；
- [ ] Pagination 与 Result Set 一致；
- [ ] Table 自己承担横向滚动；
- [ ] 1024×576 / 200% zoom 可访问；
- [ ] 只凭本仓库即可还原列表行为。
