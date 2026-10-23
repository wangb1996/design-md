---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用查询工具栏 / ApplicationQueryToolbar

> Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。Page Mode 不属于本组件。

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
│  │  ├─ Sort (optional)
│  │  ├─ Common Filters / Custom Filters
│  │  └─ More Filters (optional)
│  └─ Right  Presentation / Local Display Actions (optional)
└─ Row 3 / Feedback (conditional)
   └─ Applied Filter Tags
```

推荐物理顺序：

```text
Result Summary → Search → Sort / Filters → More
```

Page Mode Switch 固定由 `ApplicationPageHeader / Context Area` 持有，不进入本组件任一 Row 或 Action Slot。

---

## 2. 语义边界

QueryToolbar 自己拥有：

```text
Business View
Result Summary
Search
Sort
Common / Custom / More Filters
Applied Filter Feedback
```

可以承载当前 Data Presentation 的专属设置入口：

```text
列设置 / 卡片设置 / 看板设置 / 日历设置 / 图表设置 / 时间轴设置
```

但设置状态仍由当前 Data Presentation Owner 持有。

QueryToolbar 不拥有、也不提供以下物理插槽：

```text
Page Mode Switch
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
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F4F1 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Business View tab gap | `space.1` | 4px |
| Control gap | `space.2` | 8px |
| Major group gap | `space.3` | 12px |
| Filter / Select trigger radius | `radius.12` | 12px |
| SearchField radius (by SearchField Owner) | `radius.12` | 12px |

## 4. Local Geometry

```text
standard control height = 32px
```

SearchField、FilterMenu、SystemButton、Select 等内部几何由各自 Owner 持有。QueryToolbar 不用一个统一 radius 覆盖所有子组件。

---

## 5. Row 1 / Header

Row 1 只有存在 Business View Tabs 或真实 Header Actions 时渲染；没有内容时整个 Row 不占位。

### Business View

- 建议 2–4 个稳定业务口径；
- 单字段状态不是 Business View；
- Tabs 之间使用 `space.1 (4px)`；
- 切换默认保留 Search / Filters / Sort；
- 当前项必须有明确 Selected 状态。

### Header Actions / Trailing Action

仅用于与查询主体不同作用域、但需要紧邻查询区的已登记局部动作。不得把 Page Mode 或页面主动作塞入此处。

---

## 6. Row 2 / Body Left

### Result Summary

表达当前结果数量 / 范围，不在 Context Area 重复展示同一 Count。

### Search

- 默认 Enter 或明确 Search 动作提交；
- 不默认逐字实时请求；
- Clear 有明确重置行为；
- Search 位于 Result Summary 之后、主要 Filter 之前；
- SearchField 的尺寸、12px 圆角及 Primary Border + 低强度 Focus Ring 由 SearchField Owner 持有。

### Sort / Filters / More

- Common Filters 常驻 2–3 个最高频维度；
- More Filters 包含低频维度并显式 Apply；
- Sort 只控制结果顺序；
- 已生效条件必须通过 Trigger 或 Row 3 Feedback 可感知；
- Filter / Select Trigger 的 32px 高度、12px 圆角等由对应组件 Owner 持有。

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

### SPLIT

SPLIT 的根 Page Mode Switch 位于左侧 Locator Search-Control Row 右侧；右侧 QueryToolbar 仅组合独立的 Data Presentation View Mode 和 Presentation Settings，不能复制根 Page Mode Switch。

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
- 低频 Common Filters 可以进入 More；
- 能力不得因换行或折叠丢失；
- Row 1 / Row 3 没有内容时必须完全收起。

---

## 12. Accessibility

- Search 使用 `role=search` 或等价语义；
- Filter Trigger 有可访问名称和 active/open 状态；
- Business View Tabs 支持键盘切换；
- Applied Filter Tag 的移除动作可命名；
- Settings 使用与当前 Presentation 对应的明确名称；
- 不通过颜色单独表达 active / selected。

---

## 13. 禁止事项

- 禁止在 Header Row 承载 Page Mode Switch；普通模式必须在 Body Right Actions 承载，SPLIT 必须在左侧 Locator Search-Control Row 承载；
- 禁止把 Page Mode / View Mode / Presentation Settings 合并成泛化“视图”菜单；
- 禁止所有 Presentation 固定显示“视图设置”；
- 禁止 Search 默认逐字请求；
- 禁止 Search / Filters 进入 Shell；
- 禁止空 Row / 空 Action Slot 保留透明占位；
- 禁止消费 `--application-* / --ui-*`。

---

## 14. 验收

- [ ] 普通模式下 Page Mode Switch 位于 Body Right Actions，且与 Presentation Settings 独立；
- [ ] Business View Tab gap = 4px；
- [ ] Enterprise 顺序为 Summary → Search → Sort/Filters；
- [ ] Presentation Settings 名称与当前 Presentation 一致；
- [ ] 无设置能力时无按钮和占位；
- [ ] Feedback 只在有筛选时出现；
- [ ] 1024px / 200% zoom 可访问；
- [ ] 不依赖外部实现即可确定结构与作用域。

---

## 15. 当前应用组件组合补充（规范展示应用校准）

Enterprise Toolbar 按 Row 1 Business View line Tabs / local actions、约 12px block gap、Row 2 Summary → Search → Filters / Sort 与右侧 View Mode Dropdown → 独立 Settings Dropdown 组合。Business View 使用无盒状背景的 line Tabs；Mode Switch 使用 Dropdown 单选项而非横排 segmented buttons。Row 3 仅在存在 Applied Filters 时出现。不同控制分别映射 `businessView`、`pageMode`、`dataPresentation`、`presentationSettingsByType`，不得共用状态。以上为组件装配合同，不将业务数据或外部实现路径写为生成依赖。

---

## 台账项目已验证的 Query Search / Filter 交互合同（2026-10）

- Search 默认采用 **只读搜索触发器 → 综合查询 Dialog → Apply**，而非在工具栏每次输入字符就过滤台账。只读 Trigger 点击、Enter 都打开查询弹窗；显示当前已应用关键词，支持 Clear。
- 综合查询 Dialog 分离编辑中 `draftKeyword / draftFilters` 与 `appliedKeyword / appliedFilters`；打开时从 applied 初始化 draft，Enter 或 Apply 提交、Cancel 关闭不保存草稿，清空已应用条件需同步刷新当前结果。
- 第一行保持 Business View line Tabs 和 local actions；与第二行 Query Body 保持约 12px block gap。第二行顺序：Result Summary、Search Trigger、已配置的 Custom Filters / More Filters、Sort / 其它动作、右侧 View Mode Dropdown 和单独的 Presentation Settings；Feedback 仅条件存在时出现。
- 快捷 `ApplicationFilterMenu` Trigger 固定显示字段名称，不以选项值取代字段名；字段配置 `ApplicationCustomFilterMenu` 支持自定义启用（当前样例最多 4 个）。More / Advanced Filters 不用单字段快捷菜单冒充复杂组合面板。
- Applied Filter Feedback 使用可移除条件标签，单条移除 / Clear All 必须同步 applied 状态、字段 Trigger、统计、分页以及结果集。搜索触发器、弹窗、筛选菜单各自维护焦点与关闭恢复。
- SPLIT 左侧 Locator Search 不属于右侧此全局 QueryToolbar，左侧筛选仅作用左侧导航；右侧 Search / Filter 仅作用当前业务结果。
- 视觉校准参考 `references/visual-assets/standards-showcase/query-toolbar-more-filters.png`；生成时对照搜索入口、Dropdown、筛选反馈及两行间距验收。

