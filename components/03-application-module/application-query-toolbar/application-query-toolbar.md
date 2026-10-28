---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用查询工具栏 / ApplicationQueryToolbar

> Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。Page Mode 状态不属于本组件；普通模式可由本组件右侧承载唯一的受控物理入口。

Figma 视觉参考：

- [`2015:386 / 已选择筛选项、下拉卡片`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-386&m=dev)
- [`2015:480 / 默认`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-480&m=dev)
- [`2015:562 / 无 Tab 切换`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-562&m=dev)

链接只用于设计来源与视觉校准；结构、Token、状态、文案和交互仍以本 Owner 的自包含文字合同为准。

## 1. 标准结构

```text
ApplicationQueryToolbar
├─ Row 1 / Header (conditional)
│  ├─ Left   Business View Tabs (optional)
│  └─ Right  Header Actions / Trailing Action (optional)
├─ Row 2 / Body
│  ├─ Left
│  │  ├─ Result Summary (optional)
│  │  ├─ Search
│  │  ├─ Inline Quick Filters (2 by default)
│  │  ├─ Show More / 收起 (conditional; reveals filter 3–4)
│  │  ├─ Custom / 自定义
│  │  ├─ More / Advanced Filters (optional)
│  │  └─ Sort (visible by default; user-hideable)
│  └─ Right  Presentation / Local Display Actions (optional)
└─ Row 3 / Feedback (conditional)
   └─ Applied Filter Tags
```

推荐物理顺序：

```text
Result Summary → Search → 2 Inline Filters → 显示更多（条件）→ 自定义 → More / Advanced Filters（条件）→ Sort
```

LIST / CARD / BOARD / CALENDAR 开放多个模式时，Page Mode Switch 位于 Row 2 Body Right Actions，并排在 Presentation Settings 之前。SPLIT 的根模式入口位于左侧 Locator Search-Control Row，不进入右侧本 Toolbar。

---

## 2. 语义边界

QueryToolbar 自己拥有：

```text
Business View
Result Summary
Search
Sort + visibility preference
Inline / Custom / Show More / Advanced Filters
Applied Filter Feedback
```

可以承载当前 Data Presentation 的专属设置入口：

```text
列设置 / 卡片设置 / 看板设置 / 日历设置 / 图表设置 / 时间轴设置
```

但设置状态仍由当前 Data Presentation Owner 持有。

QueryToolbar 不拥有以下状态或作用域：

```text
Page Mode State（普通模式只接收并上报受控值）
SPLIT Left Locator
SPLIT Right View Mode（除非某个具体 Right Content Owner 明确组合本 Toolbar）
Page Actions
Batch Actions
```

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F4F1 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Business View tab gap | `space.4` | 16px |
| Control gap | `space.2` | 8px |
| Major group gap | `space.3` | 12px |
| Toolbar row gap | `space.2` | 8px |
| Filter / Select trigger radius | `radius.12` | 12px |
| SearchField radius (by SearchField Owner) | `radius.12` | 12px |

## 4. Local Geometry

```text
standard control height = 32px
Business View row height = 32px
Query body row height     = 32px single-line reference
Applied feedback height   = 24px
conditional row gap       = 8px
```

`32 / 72 / 104px` 是默认折叠、桌面单行状态的基准高度。“显示更多”展开第 3–4 个筛选时不创建新的语义 Row；空间足够则仍保持单行，空间不足时 Query Body 按内容换行并自然增高。

SearchField、FilterMenu、SystemButton、Select 等内部几何由各自 Owner 持有。QueryToolbar 不用一个统一 radius 覆盖所有子组件。

---

## 5. Row 1 / Header

Row 1 只有存在 Business View Tabs 或真实 Header Actions 时渲染；没有内容时整个 Row 不占位。

### Business View

- 建议 2–4 个稳定业务口径；
- 单字段状态不是 Business View；
- Line Tabs 之间使用 `space.4 (16px)`；Tab 本身无盒状背景，Current 使用 Primary 文字与底部 2px Indicator；
- Business View TabList 高 32px；Tab Trigger 使用 2px 0 内边距，不生成分段式容器底色；
- 切换默认保留 Search / Filters / Sort；
- 当前项必须有明确 Selected 状态。

### Header Actions / Trailing Action

仅用于与查询主体不同作用域、但需要紧邻查询区的已登记局部动作。不得把 Page Mode 或页面主动作塞入此处。

---

## 6. Row 2 / Body Left

### Result Summary

表达当前结果数量 / 范围，不在 Context Area 重复展示同一 Count。

### Search

- 默认使用 `inline-submit`：可输入搜索框通过 Enter 或明确 Search 动作提交；
- 不默认逐字实时请求；
- Clear 有明确重置行为；
- Search 位于 Result Summary 之后、主要 Filter 之前；
- SearchField 的尺寸、12px 圆角及 Primary Border + 低强度 Focus Ring 由 SearchField Owner 持有。
- 台账桌面校准宽度为 240px；Figma `2015:386 / 2015:480 / 2015:562` 中 Search 控件均高 32px、圆角 12px，运行时空间不足可弹性收缩或换行；不得复制第二套输入结构。

需要在一次提交中组合关键词与多项条件时，可选择 `query-dialog`：Toolbar 显示只读搜索入口，入口展示当前已应用关键词或提示文案；点击、Enter 或 Space 打开居中综合查询弹窗。弹窗内编辑草稿关键词与条件，Apply 或弹窗内 Enter 才提交，Cancel 关闭且不改变已应用条件，Clear 同步清空关键词、条件、反馈标签、页码与结果集。两种模式必须由页面合同明确选择，不能在同一搜索入口混用。

### Filters / More / Sort

- 快捷筛选默认内联展示 2 个最高频维度；自定义配置最多启用 4 个字段；
- 启用字段超过 2 个时，第 3–4 个默认折叠到“显示更多”之后；点击后在同一 Query Body 展开并把按钮文案切换为“收起”，再次点击恢复 2 个内联项；只有 2 个及以下时不渲染空的“显示更多”；
- 工具栏配置入口的可见文案固定为“自定义”，不得继续显示“+筛选条件”“自定义筛选项”等旧 Trigger 文案；配置面板标题可以使用“自定义筛选项”；
- 自定义面板使用复选语义并显示当前数量（例如 `2 / 4`）；达到 4 项后必须阻止第 5 项并提供“最多选择 4 项”的可理解反馈。已启用字段的配置顺序决定前 2 个内联项与第 3–4 个展开项；
- Sort 显隐是独立偏好：面板中的 Sort 可见性默认开启，关闭后保留再次进入“自定义”恢复的路径；
- “自定义”选择字段，“显示更多”只展开当前已启用的第 3–4 个字段；二者都不等于 More / Advanced Filters。More / Advanced Filters 包含低频或复杂组合条件并显式 Apply；
- Sort 只控制结果顺序，默认展示；用户可以按需隐藏 Sort Trigger。`showSort` 不计入最多 4 个快捷筛选字段的数量；
- 隐藏 Sort Trigger 不得静默改变已应用排序；非默认排序仍生效时，必须通过 Feedback / 可恢复偏好让用户感知并可重置；
- 已生效条件必须通过 Trigger 或 Row 3 Feedback 可感知；
- Filter / Select Trigger 的 32px 高度、12px 圆角等由对应组件 Owner 持有。
- 同组 Summary / Search / Filter 的紧邻间距为 4px；Query Left 与 Right Actions 之间保持弹性空间，左右大组的最小分组间距为 12px。
- Filter Trigger 使用 12px 水平内边距、Label 与 16px Lucide `chevron-down` 间距 4px；不得使用浏览器原生箭头、字符或 CSS 三角形。

---

## 7. Row 2 / Right Actions

仅允许与当前数据展示直接相关的局部动作，例如：

```text
Presentation-specific Settings
其它已登记 local display action
```

### LIST / CARD / BOARD / CALENDAR

QueryToolbar 右侧按顺序容纳 Page Mode Switch（开放两个及以上模式时）与当前 Presentation Settings，例如：

```text
LIST      → 列设置
CARD      → 卡片设置
BOARD     → 看板设置
CALENDAR  → 日历设置
```

Page Mode Switch 修改 PageState.pageMode；它与 Presentation Settings 状态隔离，Page Header 不承载该切换。

模式入口使用单个紧凑下拉触发器：高度 32px、圆角 12px、12px 水平内边距、Label / Chevron gap 4px，显示当前模式的可理解名称与 16px Lucide `chevron-down`；展开后只列出当前页面实际开放的模式，当前项同时显示 16px 勾选与 selected/current 语义。Figma `2015:386` 的下拉卡片为 170px 宽、4px 内边距、16px 圆角、1px Border 与双层低强度 Shadow；Item 为 32px 高、6px 12px 内边距、12px 圆角。顺序固定为 LIST、SPLIT、CARD、BOARD、CALENDAR 中的实际子集。不得临时改成横排分段按钮，也不得只用图标隐藏当前模式名称。

Figma `2015:480` 的 LEDGER / LIST 默认工具栏更新为：Row 1 与 Row 2 均为 32px，中间 8px，总高 72px；Row 1 使用无盒 Business View line Tabs，16px Tab gap 与 2px Current Indicator；Row 2 左侧依次为 Result Summary、240px Search 参考宽度、默认 2 个快捷筛选、“显示更多”（存在第 3–4 个已启用字段时）、“自定义”与默认可见 Sort，右侧依次为显示“列表”的 Page Mode Dropdown 和独立 32×32px 列设置。240px 只用于桌面比例校准，运行时允许 Search 弹性增长或换行。本节点替代 `1979:60–92` 对 Toolbar 内部垂直间距的旧校准。

Figma `2015:386` 是“已选择筛选项 + 展开下拉卡片”状态：在上述 72px 后以 8px 间距增加 24px Feedback Row，总高 104px；Feedback 内 Chip 间距 8px。Chip 高 24px、4px 8px 内边距、Label / Remove Icon gap 4px、12px 圆角；单条移除后同步更新 Trigger、统计、分页与结果集，Reset 清空全部已应用条件。展开的 Dropdown Card 是 Overlay，不参与 104px 文档流高度。

Figma `2015:562` 是“无 Tab 切换”状态：Row 1 与它后面的 8px Gap 一并收起，只保留一行 32px Query Body；不得为了对齐其它页面生成空 Tab 容器。

Figma `1998:218` 的 LEDGER / CARD 延续同一两行结构：Row 1 为 Business View line Tabs，Row 2 左侧为 Result Summary → 240px Search 参考宽度 → Add Filter，右侧为显示“卡片”的 Page Mode Dropdown → 独立 32×32px 卡片设置。Business View 是条件行；按 `2015:480` 的最新 Toolbar 节奏，业务没有真实 Tabs 时，Row 1 和 8px Block Gap 一并收起。

Figma `1998:1141` 的 LEDGER / BOARD 当前仅使用一行 32px Row 2：左侧 Result Summary → 240px Search 参考宽度 → Add Filter，右侧显示“看板”的 Page Mode Dropdown → 独立 32×32px 看板设置。不得仅为了与 CARD 对齐而生成空 Business View Row。

CARD 与 BOARD 的 32×32px设置入口在视觉上可为 Icon-only，但 Accessible Name 必须分别为“卡片设置”“看板设置”；Figma 图层中的历史名称不能覆盖当前 Presentation 的语义名称。

### SPLIT

SPLIT 的根 Page Mode Switch 位于左侧 Locator Search-Control Row 右侧；右侧 QueryToolbar 仅组合独立的 Data Presentation View Mode 和 Presentation Settings，不能复制根 Page Mode Switch。

Figma `1973:17408` 的 LEDGER / SPLIT 右侧工具栏采用以下稳定装配：

```text
List Surface / 12px inner padding
└─ QueryToolbar / one 32px row
   ├─ Left   Result Summary → Search → Add Filter
   └─ Right  Data Presentation Dropdown → Presentation Settings
```

- 当前 Figma 参考不渲染 Business View，QueryToolbar 直接成为 List Surface 第一行；页面合同确有多个业务视图时，才在它之前条件插入 Business View line Tabs，并保持 8px 间距；
- QueryToolbar 与后续 DataTable 均属于同一白色 List Surface，不能拆成独立卡片；
- Result Summary、Search、Add Filter、Data Presentation 与 Settings 的控制高度统一为 32px；
- 画板中的 Search 参考宽度为 240px，但运行时可以在可用宽度内弹性增长或换行，不固定整页宽度；
- 右侧“列表”下拉只改变 `splitState.dataPresentation`，旁边 32×32px Settings 只调整当前 Presentation；
- 有 Applied Filters 时，Feedback 作为条件行插入 Toolbar 与 Table 之间；无条件时不留空行。

---

## 8. Presentation-specific Settings

| Data Presentation | 用户可见按钮 |
| --- | --- |
| DataTable / Structured List | 列设置 |
| CardList | 卡片设置 |
| KanbanBoard | 看板设置 |
| Calendar | 日历设置 |
| Chart | 图表设置 |
| Timeline | 时间轴设置 |

- 切换 Data Presentation 后按钮文案与 panel schema 同步更新；
- 不同 Presentation 的设置状态独立保存；
- 没有真实配置项时按钮、divider、container、gap 均不渲染；
- 禁止统一显示“视图设置”或泛化“设置”。

---

## 9. Row 3 / Feedback

- 仅存在 Applied Filters 时显示；
- Tag 显示可理解的筛选值；
- 支持逐项移除和 Reset / Clear；
- 超出可视数量时允许汇总，但全部条件必须可访问；
- 清除后同步 Filter Trigger 与结果集。

---

## 10. 状态

查询状态：

```text
businessView
search
filters
sort
pagination semantics
```

展示设置状态：

```text
presentationSettingsByType
```

查询控件显示偏好：

```text
queryControlPreferences
├─ enabledQuickFilterIds / 0–4
├─ quickFiltersExpanded / default false
└─ showSort / default true
```

该偏好只控制 Toolbar 呈现，不复制或替代真实 `filters / sort` 查询状态。

页面模式状态：

```text
PageState.pageMode
```

最后一项由普通模式 QueryToolbar 右侧的 Page Mode Switch 更新；在 SPLIT 中则由左侧 Locator Search-Control Row 的同类控件更新。本组件只接收并上报该根状态，不维护第二份。

---

## 11. 响应式

- 最低支持 1024px，验收 200% zoom；
- Row 2 空间不足时允许查询组换行；
- Presentation Settings 保持可访问；
- 第 3–4 个已启用快捷筛选默认折叠到“显示更多”，展开后允许换行；
- Sort 被用户隐藏时保留可恢复设置入口与已应用排序反馈；
- 能力不得因换行或折叠丢失；
- Row 1 / Row 3 没有内容时必须完全收起。

---

## 12. Accessibility

- Search 使用 `role=search` 或等价语义；
- Filter Trigger 有可访问名称和 active/open 状态；
- Business View Tabs 支持键盘切换；
- Applied Filter Tag 的移除动作可命名；
- “自定义”“显示更多 / 收起”与 Sort 可见性控制均有明确可访问名称和 `aria-expanded / aria-pressed` 等等价状态；
- Settings 使用与当前 Presentation 对应的明确名称；
- 不通过颜色单独表达 active / selected。

---

## 13. 禁止事项

- 禁止在 Header Row 承载 Page Mode Switch；普通模式必须在 Body Right Actions 承载，SPLIT 必须在左侧 Locator Search-Control Row 承载；
- 禁止把 Page Mode / View Mode / Presentation Settings 合并成泛化“视图”菜单；
- 禁止所有 Presentation 固定显示“视图设置”；
- 禁止 Search 默认逐字请求；
- 禁止 Search / Filters 进入 Shell；
- 禁止把“显示更多”实现为高级筛选面板，或把“自定义”继续命名为“+筛选条件”；
- 禁止默认隐藏 Sort；禁止把 Sort 计入最多 4 个快捷筛选项；
- 禁止空 Row / 空 Action Slot 保留透明占位；
- 禁止消费 `--application-* / --ui-*`。

---

## 14. 验收

- [ ] 普通模式下 Page Mode Switch 位于 Body Right Actions，且与 Presentation Settings 独立；
- [ ] Business View line Tab gap = 16px，Current 使用 2px 底部 Indicator；
- [ ] 台账顺序为 Summary → Search → 2 个内联快捷筛选 → 显示更多（第 3–4 个存在时）→ 自定义 → More / Advanced Filters（如有）→ Sort；
- [ ] 自定义快捷筛选最多 4 个；默认只展开前 2 个，“显示更多 / 收起”只控制第 3–4 个；
- [ ] Sort 默认展示且可由用户隐藏，隐藏偏好不清空已应用排序；
- [ ] LEDGER / LIST 的 Row 1、Row 2 均为 32px 且相隔 8px；有 Feedback 时再以 8px 插入 24px Row，并与 Table / Footer 同处一个 List Surface；
- [ ] LEDGER / CARD 在有 Business View 时使用两行 32px Toolbar；无 Tabs 时 Row 1 与 Gap 完全收起；
- [ ] LEDGER / BOARD 当前使用单行 32px Toolbar，未凭空生成 Business View Row；
- [ ] CARD / BOARD 的右侧顺序均为 Page Mode Dropdown → 对应 32×32px Presentation Settings；
- [ ] LEDGER / SPLIT 默认只有一行 32px QueryToolbar；Business View 缺失时不生成空 Row 1，且 Toolbar 与 Table 同处一个 List Surface；
- [ ] Presentation Settings 名称与当前 Presentation 一致；
- [ ] 无设置能力时无按钮和占位；
- [ ] Feedback 只在有筛选时出现；
- [ ] 1024px / 200% zoom 可访问；
- [ ] 不依赖外部实现即可确定结构与作用域。

---

## 15. Figma 台账组合校准

Figma LIST `1979:2`、SPLIT `1973:17259`、CARD `1998:164` 与 BOARD `1998:1087` 共同确认：普通 Page Mode 的 Toolbar 可在 Row 2 右侧承载 Page Mode Dropdown；CARD 可有条件显示 Business View Row，当前 BOARD 参考没有该行；SPLIT 不得复制根 Page Mode 入口。不同控制分别映射 `businessView`、`pageMode`、`dataPresentation`、`presentationSettingsByType`，不得共用状态。以上为自包含文字合同，不将 Figma 或项目代码作为运行时依赖。

Figma `2015:386 / 2015:480 / 2015:562` 进一步固化同一 Toolbar 的三种条件装配：`Tabs + Query + Feedback = 104px`、`Tabs + Query = 72px`、`Query only = 32px`；条件行之间统一 8px，Dropdown Card 作为 Overlay 不增加 Toolbar 文档流高度。最新筛选显示规则为默认 2 个快捷筛选、最多配置 4 个，第 3–4 个由“显示更多 / 收起”控制；配置 Trigger 文案为“自定义”，Sort 默认显示且可隐藏。此最新校准优先于早期画板中 Toolbar 内部的 12px 行距描述。

---

## 台账项目已验证的 Query Search / Filter 交互合同（2026-10）

- 台账可明确选择 `query-dialog` 搜索模式：**只读搜索入口 → 综合查询 Dialog → Apply**，而非在工具栏每次输入字符就过滤。只读入口点击、Enter 或 Space 打开查询弹窗；显示当前已应用关键词，支持 Clear。未选择该模式时继续使用 `inline-submit`。
- 综合查询 Dialog 分离编辑中 `draftKeyword / draftFilters` 与 `appliedKeyword / appliedFilters`；打开时从 applied 初始化 draft，Enter 或 Apply 提交、Cancel 关闭不保存草稿，清空已应用条件需同步刷新当前结果。
- Business View line Tabs 只在业务合同真实要求时作为条件首行出现，并与 Query Body 保持 8px block gap；没有 Business View 时 Query Body 直接成为第一行，不保留空 Header。Query Body 顺序：Result Summary、Search Trigger、默认 2 个 Inline Quick Filters、“显示更多”（条件）、“自定义”、More / Advanced Filters（条件）、默认可见 Sort / 其它动作、右侧模式入口和单独的 Presentation Settings；Feedback 仅条件存在时以 8px 间距追加 24px Row。SPLIT 例外：根 Page Mode 位于左侧 Locator Search-Control Row，右侧若提供模式切换，只能是独立的 Data Presentation View Mode。
- 快捷筛选 Trigger 固定显示字段名称，不以选项值取代字段名；“自定义”配置入口允许启用最多 4 个当前页面已登记字段，默认只内联前 2 个，第 3–4 个由“显示更多 / 收起”控制。Sort 默认显示并可按用户偏好隐藏，不计入 4 项上限。More / Advanced Filters 不用单字段快捷菜单或“显示更多”冒充复杂组合面板。筛选入口统一采用 32px 高、12px 圆角、字段名 + 下拉指示；已选项在菜单中用勾选和状态文字表达。
- Applied Filter Feedback 使用可移除条件标签，单条移除 / Clear All 必须同步 applied 状态、字段 Trigger、统计、分页以及结果集。搜索触发器、弹窗、筛选菜单各自维护焦点与关闭恢复。
- SPLIT 左侧 Locator Search 不属于右侧此全局 QueryToolbar，左侧筛选仅作用左侧导航；右侧 Search / Filter 仅作用当前业务结果。
- `references/visual-assets/standards-showcase/query-toolbar-more-filters.png` 仅保留旧版搜索入口、Dropdown、筛选反馈与两行间距的几何参考；其中“+筛选条件”等旧文案不再作为当前事实。按钮文案、2 / 4 数量、显示更多与 Sort 显隐以本 Owner 最新文字合同为准。

