---
component_id: application-filter-list
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 筛选列表 / ApplicationFilterList

[查询摘要和独立刷新](../../../components/03-application-module/application-query-toolbar/application-query-toolbar.md#查询摘要和独立刷新)默认隐藏，只有用户明确要求对应项才展示。摘要隐藏时同步移除分隔线。分页总数和勾选后的批量操作不受影响。

> QueryToolbar + RecordList 的标准组合模块，用于构建统一的业务列表工作区。

## 1. 定位

ApplicationFilterList 在同一 List Surface 中组合：

```text
ApplicationQueryToolbar
ApplicationRecordList
└─ Selection / Batch Action / Pagination
```

它是业务列表页优先复用的标准组合能力，避免每个页面重新拼一套搜索、筛选和表格结构。

本组件可以**物理承载**宿主传入的 Page Mode / Presentation Settings 控件，但不拥有这些状态。

---

## 2. 标准结构

```text
ApplicationFilterList / List Surface
├─ ApplicationQueryToolbar
│  ├─ Row 1 / Header (conditional)
│  ├─ Row 2 / Body
│  │  ├─ Left   [Context Summary → Divider] → 全部已选 Quick Filters（最多 4 个）→ Detailed Filter → Custom Quick Filters
│  │  └─ Right  Search → Sort → Host Body Actions (optional)
│  └─ Row 3 / Feedback (conditional)
├─ Toolbar Footer / Supplemental Control (optional, exceptional)
└─ ApplicationRecordList
   ├─ Batch Action Bar (selection > 0, optional)
   ├─ DataTable / Structured List
   ├─ Row Actions
   └─ Pagination (optional)
```

默认优先 `queryToolbarProps` + RecordList。`toolbar / toolbarFooter` 属于受控扩展，不应绕过标准 QueryToolbar 创建第二套主查询栏。

Figma `1973:17406` 的 LEDGER / SPLIT 右侧 List Surface 使用白色背景、20px 圆角，顶部及左右内边距为 12px，底部遵循[列表面板底部间距](../application-page-layout-container/application-page-layout-container.md#列表面板底部间距)。当前参考从一行 32px QueryToolbar 直接开始，随后是 Table 和 Pagination Footer；Business View 只在业务合同真实要求时条件插入 Toolbar 之前。上述内容均在这一张连续 Surface 内；List Surface 本身不再叠加第二层 Card、Shadow 或分离 Border。Ledger Summary 位于 List Surface 之前的 Right Content 浅色背景上，不属于本组件内部。

---

## 3. Host Body Actions

QueryToolbar 的 Body Actions 允许宿主装配：

```text
Page Mode Switch
Presentation-specific Settings
Local display actions
```

### LIST

当 Page Type 开放多个 Page Mode 时：

```text
Right Actions
├─ Page Mode Switch (optional)
└─ 列设置 (optional)
```

因此 ApplicationFilterList 可以成为 LIST 页面 Page Mode Switch 的**物理承载容器**。

状态仍由宿主持有：

```text
Page Mode Switch
→ PageState.pageMode

列设置
→ DataTable presentation settings
```

禁止组件内部复制第二份 `pageMode`。

### SPLIT

如果 ApplicationFilterList 被复用于 SPLIT Right Content：

- 不允许在右侧装载 Page Mode Switch；
- 可以按 SPLIT Right Owner 装载 View Mode / Presentation Settings；
- Page Mode Switch 仍位于 Left Locator 标题行 右侧。
- Ledger Metrics 保持在本 List Surface 之外；本组件默认从 QueryToolbar 开始承载右侧列表任务，有真实 Business View 时才增加条件首行；
- Toolbar 与 DataTable 间距为 12px，DataTable 与 Pagination Footer 连续排列，不拆分为多个独立白色 Surface。

---

## 4. Data Contract

最小输入能力：

```text
pageId / list identity
columns
rows
rowKey
row detail behavior (optional)
queryToolbarProps (optional)
selection model (optional)
batch actions (optional)
pagination (optional)
empty state
row actions (optional)
```

`pageId` 只标识当前列表实例，不创建新的 Page Type / Page Mode。

---

## 5. Foundation Token 映射

本模块只持有组合 Surface，不重定义子组件内部视觉。

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Standard section gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Container radius | `radius.20` | 20px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

QueryToolbar、RecordList、Checkbox、Batch Action 的内部几何由各自 Owner 持有；Pagination 作为 RecordList 的内部可选插槽，由 RecordList 统一承载。

---

## 6. Query / Result State

同一列表上下文应保持：

```text
businessView
search
filters
sort
pagination
selection
activeRecordId
```

规则：

- Search / Filters / Sort 修改真实 Result Set；
- Query 改变后分页通常回到第一页；
- Page Mode 切换由宿主决定哪些状态可以保留；
- Selection 因 Query / Pagination 失效时显式更新；
- Toolbar、Table、Pagination 不维护彼此冲突的第二份状态。

---

## 7. Row Detail / Inline Action

- Row 可以在宿主明确提供 Detail 行为时打开详情；
- Button / Checkbox / Inline Action / More 不得冒泡触发行详情；
- Row Action 有独立可访问名称；
- 无 Detail 语义时整行不可伪装为可点击；
- Detail 返回尽量恢复 Query / Pagination / Scroll。

---

## 8. Empty / Loading / Error

- Loading 保持 Toolbar 与表格框架稳定；
- Empty 说明当前 Query 无结果；
- Empty 不等于 No Permission；
- Error 提供明确 Retry；
- Query 有条件但无结果时应允许清除/调整条件；
- 不生成假记录填满列表。

---

## 9. 响应式

- Standard 使用 `space.3 (12px)` section gap；
- Compact 使用 `space.2 (8px)`；
- QueryToolbar Left 可以换行；
- Body Actions 保持可访问；
- 表格横向滚动由 RecordList / DataTable 持有；
- optional 列只能按显式 `columnPriority` 收起；
- 1024×576 与 200% zoom 下 Query、Page Mode（如由本组件承载）、Settings、Row Action、Pagination 可访问。

---

## 10. Accessibility

- QueryToolbar 有明确 search/filter 语义；
- Table / Structured List 使用正确行列语义；
- Row Detail 与 Inline Action 的 Tab 顺序可理解；
- Selection 可键盘操作；
- Empty / Error 反馈可被辅助技术读取；
- Page Mode / Presentation Settings 的可访问名称不得混淆。

---

## 11. 禁止事项

- 禁止再声明“Page Mode 一律由 Context Area 持有”；
- 禁止 ApplicationFilterList 内部维护第二份 Page Mode 状态；
- 禁止在 SPLIT Right Content 复制 Page Mode Switch；
- 禁止 `toolbar / toolbarFooter` 创建第二套主 QueryToolbar；
- 禁止行内操作冒泡触发行详情；
- 禁止消费 `--application-* / --ui-*`；
- 禁止在本模块重定义 SearchField / Pagination / Checkbox 的内部视觉；
- 禁止依赖外部源码决定组合结构。

---

## 12. 验收

- [ ] QueryToolbar 与 RecordList 在同一 List Surface；
- [ ] LIST 可在 Body Actions 承载唯一 Page Mode + 列设置；
- [ ] SPLIT Right 不承载 Page Mode；
- [ ] LEDGER / SPLIT 的 Ledger Metrics 位于 List Surface 外，Query / Table / Footer 位于同一 List Surface 内；Business View 不存在时无空首行；
- [ ] Query / Table / Pagination 共享状态上下文；
- [ ] Row Detail 与 Inline Actions 不冲突；
- [ ] Empty / Loading / Error 明确；
- [ ] 1024×576 / 200% zoom 可访问。
