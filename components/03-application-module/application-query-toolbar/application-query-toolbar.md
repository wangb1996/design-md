---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用查询工具栏 / ApplicationQueryToolbar

> Canvas 内 L3 Business View + L4 Data Control 的统一控制组件，同时提供受控的 Host Action Slots 供 Page Type / Page Mode 装配页面模式与展示动作。

## 1. Enterprise 标准结构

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
│  └─ Right  Body Actions (optional)
└─ Row 3 / Feedback (conditional)
   └─ Applied Filter Tags
```

物理顺序重点：

```text
Result Summary → Search → Sort / Filters → More
```

Search 位于统计摘要之后、主要筛选之前。右侧 `Body Actions` 是独立插槽，不与 Search/Filter 混成同一语义组。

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

QueryToolbar **不拥有 Page Mode 的状态语义**。但 Host Page 可以把唯一一组 Page Mode Switch 挂载到 `Body Actions`，使其物理上位于列表/内容工具栏右侧。

同理，Presentation Settings 可以挂载到 `Body Actions`，但设置状态仍由当前 Data Presentation Owner 持有。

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
| Subtle / Hover | `color.neutral.bg.3` | #F2F2EF |
| Border / Divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Control gap | `space.2` | 8px |
| Major group gap | `space.3` | 12px |
| Control radius | `radius.12` | 12px |
| Floating menu radius | `radius.16` | 16px |

## 4. Local Geometry

```text
standard control height = 32px
```

SearchField、FilterMenu、SystemButton 等内部几何由各自 Owner 持有。

---

## 5. Row 1 / Header

Row 1 只有存在 Business View Tabs、Header Actions 或 Trailing Action 时渲染；没有内容时整个 Row 不占位。

### Business View

- 建议 2–4 个稳定业务口径；
- 单字段状态不是 Business View；
- 切换默认保留 Search / Filters / Sort；
- 当前项必须有明确 Selected 状态。

### Header Actions / Trailing Action

用于与查询主体不同作用域、但需要紧邻数据工具栏的辅助动作，例如 Selection 相关入口或宿主明确登记的高层动作。

不得把常驻 Search / Filters 塞进 Header Actions。

---

## 6. Row 2 / Body Left

### Result Summary

表达当前结果数量 / 结果范围，不在 Context Area 重复展示同一 Count。

### Search

- 默认 Enter 或明确 Search 动作提交；
- 不默认逐字实时请求；
- Escape / Clear 有明确清空行为；
- 搜索入口在 Result Summary 之后、Filter 之前；
- 可以通过搜索/筛选 Dialog 统一提交复杂查询，但 Trigger 必须清楚表达当前关键词。

### Sort / Common Filters / Custom Filters / More

- Common Filters 常驻 2–3 个最高频维度；
- Custom Filter 允许用户添加受控筛选维度时，必须有数量上限；
- More Filters 包含低频维度并通过“应用”统一提交；
- Sort 只控制结果顺序；
- 所有已生效条件必须通过值、Trigger 状态或 Row 3 Feedback 可感知。

---

## 7. Row 2 / Body Actions

Body Actions 固定在第二行最右侧，与查询组保持作用域分离。

允许装配：

```text
Page Mode Switch
    仅当当前 Page Type / Page Mode 规范明确把唯一 Page Mode Switch 放在此处

Presentation-specific Settings
    列设置 / 卡片设置 / 看板设置 / 日历设置 / 图表设置 / 时间轴设置

其它已登记的 local display action
```

### LEDGER / LIST

标准组合：

```text
List Toolbar / QueryToolbar Body
├─ Left   Summary → Search → Filters
└─ Right  Page Mode Switch (optional) + 列设置 (optional)
```

因此 Page Mode Switch 物理上属于**列表表头 / List Toolbar 右侧**，但语义仍修改页面根 `pageMode`。

### LEDGER / SPLIT

Page Mode Switch 不放在 Right Body Actions，而由 Left Sidebar / Navigation Header 持有。

右侧只允许：

```text
View Mode Switch
Presentation-specific Settings
```

它们只改变 SPLIT Right Content 的 Data Presentation。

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

规则：

- 切换 Data Presentation 后按钮文案和面板 schema 同步更新；
- 不同 Presentation 的设置状态独立保存；
- 没有真实配置项时按钮不渲染、不留 gap；
- 禁止统一显示“视图设置”或泛化“设置”。

---

## 9. Row 3 / Feedback

- 仅存在已应用筛选时显示；
- Tag 默认显示筛选值；
- 支持逐项移除；
- 支持 Reset / Clear；
- 超出可视数量时允许汇总为“另有 N 项”，但全部条件必须可访问；
- 清除后同步 Filter Trigger 与结果集。

---

## 10. 状态保持

查询状态：

```text
businessView
search
filters
sort
pagination semantics
```

宿主展示状态：

```text
pageMode
presentationSettingsByType
splitState.dataPresentation (SPLIT only)
```

QueryToolbar 可以承载这些控件的物理插槽，但不得维护第二份 Page Mode / Presentation 状态。

---

## 11. 响应式

- 最低支持 1024px，验收 200% zoom；
- Row 2 空间不足时允许 Left 查询组换行；
- Body Actions 仍保持可访问，不与 Search 混排成不可辨识按钮串；
- 低频 Common Filters 可以进入 More；
- 能力不得因换行或折叠丢失；
- Row 1 / Row 3 没有内容时必须完全收起。

---

## 12. Accessibility

- Search 使用 `role=search` 或等价语义；
- Filter Trigger 有可访问名称和 active/open 状态；
- Business View Tabs 支持键盘切换；
- Applied Filter Tag 的移除动作必须可命名；
- Page Mode / View Mode / Settings 控件必须有各自不同的可访问名称。

---

## 13. 禁止事项

- 禁止把 Page Mode / View Mode / Presentation Settings 合并成一个泛化“视图”菜单；
- 禁止把 Page Mode Switch 再放回 PageHeader；
- 禁止所有 Presentation 固定显示“视图设置”；
- 禁止 Search 默认逐字请求；
- 禁止把 Search / Filters 移到 Shell；
- 禁止在 SPLIT 右侧复制第二组 Page Mode Switch；
- 禁止消费 `--application-* / --ui-*`；
- 禁止空 Row / 空 Action Slot 保留透明占位。

---

## 14. 验收

- [ ] Enterprise 顺序为 Summary → Search → Sort/Filters；
- [ ] Body Actions 独立位于第二行右侧；
- [ ] LIST Page Mode Switch 可作为 List Toolbar 右侧唯一入口；
- [ ] SPLIT Page Mode Switch 不进入右侧 Body Actions；
- [ ] Presentation Settings 名称与当前 Presentation 一致；
- [ ] Feedback 只在有已应用筛选时出现；
- [ ] 1024px / 200% zoom 可访问；
- [ ] 不依赖外部实现即可确定结构与作用域。
