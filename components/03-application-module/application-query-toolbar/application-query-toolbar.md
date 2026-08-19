---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用查询工具栏 / ApplicationQueryToolbar

> Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。

## 1. 结构

```text
ApplicationQueryToolbar
├─ Row 1  Business View Tabs (optional)
├─ Row 2  Result Summary | Search + Common Filters + More | Sort + Presentation Settings
└─ Row 3  Applied Filter Tags (active only)
```

**Page Mode Switch 不属于本组件。** 页面开放多个 Page Mode 时由 `ApplicationPageHeader / Context Area` 承载。

## 2. Foundation Token 映射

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
| Group gap | `space.2` | 8px |
| Row gap | `space.2` | 8px |
| Major group gap | `space.3` | 12px |
| Control radius | `radius.12` | 12px |
| Floating menu radius | `radius.16` | 16px |

## 3. Local Geometry

```text
standard control height = 32px
```

SearchField、FilterMenu、SystemButton 等子组件继续由各自 Owner 持有内部几何；QueryToolbar 不复制它们的 Token。

## 4. Row 1 — Business View

- 建议 2–4 个；
- 表达工作口径，不等于单字段状态筛选；
- 可记忆用户最近使用的默认视图；
- 切换默认保留 Search、Filters、Sort。

## 5. Row 2 — 主控制行

三个控制组：

1. **结果摘要**：总数、当前结果范围；
2. **查询组**：Search、2–3 个 Common Filters、More Filters；
3. **展示组**：Sort、当前 Data Presentation 的专属设置按钮。

组间使用 `space.3 (12px)` 或明确 Divider，不把所有按钮挤成一组。

### Search

- 默认通过 Enter 或明确搜索动作提交；
- 不默认逐字实时请求；
- 清空有明确重置行为；
- 输入外壳复用 `SearchField`。

### Common Filters / More Filters

- 常驻 2–3 个最高频筛选；
- 低频筛选进入 More Filters；
- More Filters 使用“应用”统一提交；
- 已应用条件回写 Row 3。

### Sort

只负责排序，不承载分组、筛选或 Page Mode。

### Presentation Settings

用户可见设置名称随 Data Presentation：

| Data Presentation | Button |
| --- | --- |
| DataTable / structured list | 列设置 |
| CardList | 卡片设置 |
| KanbanBoard | 看板设置 |
| Calendar | 日历设置 |
| Chart | 图表设置 |
| Timeline | 时间轴设置 |

切换 Data Presentation 后，按钮文案和设置面板内容同步更新。没有真实设置项时不渲染按钮且不留占位。

## 6. SPLIT 边界

SPLIT 右侧 View Mode Switch 属于 Right Content 局部控制：

```text
View Mode Switch
→ changes dataPresentation
→ pageMode remains SPLIT
```

它可与 Presentation Settings 就近组合，但不能进入 QueryToolbar 冒充 Page Mode。

## 7. Row 3 — Applied Filter Tags

- 仅在存在已应用筛选时显示；
- Tag 默认只显示值，不重复字段名；
- 支持逐项移除和 Reset All；
- 移除后同步结果与 More Filters 状态。

Tag 的内部视觉由 Tag/Filter 组件 Owner 持有。

## 8. 状态保持

默认保留：

```text
businessView
search
filters
sort
pagination semantics
source context
presentationSettingsByType
```

不同 Data Presentation 的设置状态独立保存，不把列设置错误应用到卡片或看板。

## 9. 响应式

- 最低 1024px，验收 200% zoom；
- 空间不足时 Row 2 可以换行；
- 优先保留 Search、More Filters、Sort 和当前 Presentation Settings；
- 低频 Common Filters 可以收纳进 More，但能力不能丢失；
- Page Mode 的响应式由 Context Area 持有。

## 10. 禁止事项

- 禁止把 Page Mode / View Mode / Presentation Settings 合并成一个“视图”菜单；
- 禁止所有 Presentation 固定显示“视图设置”；
- 禁止 Search 默认逐字请求；
- 禁止把筛选移动到 Shell；
- 禁止非 SPLIT 页面出现 View Mode Switch；
- 禁止重复渲染 Context Area 已存在的 Page Mode Switch；
- 禁止消费 `--application-* / --ui-*`。
