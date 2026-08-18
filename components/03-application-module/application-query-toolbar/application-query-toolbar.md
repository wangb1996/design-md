# 应用查询工具栏 / ApplicationQueryToolbar

> 组件角色：Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。  
> 适用：LIST / CARD / BOARD / CALENDAR，以及 SPLIT 的右侧控制区。

## 1. 结构

默认采用三行结构：

```text
ApplicationQueryToolbar
├─ Row 1  Business View Tabs
├─ Row 2  Result Summary | Search + Common Filters + More | Sort + Page Mode + View Mode + View Settings
└─ Row 3  Applied Filter Tags（有已应用筛选时出现）
```

### Row 1 — Business View

- 建议 2–4 个业务视图；
- 业务视图表达工作口径，不等于单字段状态筛选；
- 可记忆用户最近使用的默认视图；
- 切换时默认保留搜索、筛选和排序。

### Row 2 — 主控制行

分为三个控制组：

1. **结果摘要**：总数、当前结果范围等；
2. **查询组**：Search、2–3 个 Common Filters、More Filters；
3. **展示组**：Sort、Page Mode Switch、View Mode Switch、View Settings。

组之间使用明确间距或分隔，不把所有按钮视觉上挤成一组。

#### Search

- 默认通过 Enter 或明确搜索按钮提交；
- 不默认使用逐字实时搜索；
- 清空后需有明确重置行为。

#### Common Filters

- 常驻 2–3 个最高频筛选；
- 低频筛选进入 More Filters。

#### More Filters

- 包含 Search 及完整可筛选维度；
- 使用“应用”统一提交；
- 已应用条件回写到 Row 3。

#### Sort

只负责排序，不承载分组、筛选或视图切换。

#### Page Mode Switch

只允许：`LIST / CARD / SPLIT / BOARD / CALENDAR`。

进入 SPLIT 后，Page Mode Switch 移至左侧 Sidebar，避免右侧控制区同时出现两个页面级入口。

#### View Mode Switch

只在 SPLIT 右侧出现，只改变右侧 Data Presentation，不改变 Page Mode。

#### View Settings

只调整当前展示方式的显示参数，例如列显隐、密度、分组、图表展示项。

### Row 3 — Applied Filter Tags

- 仅在存在已应用筛选条件时显示；
- Tag 默认只显示值，不重复字段名；
- 支持逐项移除；
- 提供 Reset All；
- 移除后立即刷新结果并同步 More Filters 状态。

## 2. 状态保持

以下操作默认保留已应用查询上下文：

- Business View 切换；
- Page Mode 切换；
- SPLIT 右侧 View Mode 切换；
- 打开并关闭详情后返回来源页。

需要保留：`businessView / search / filters / sort / pagination semantics / source context`。

## 3. 响应式

- 最低支持 1024px；
- 窄屏优先保留 Search、More Filters 和当前模式；
- 低频控制可折叠进 More；
- 折叠只改变入口，不允许丢失能力。

## 4. 禁止事项

- 禁止两行结构把 Business View 和页面级动作混在同一行；
- 禁止把 Page Mode、View Mode、View Settings 合并成一个模糊的“视图”菜单；
- 禁止 Search 默认逐字请求；
- 禁止把筛选控制移动到 Shell；
- 禁止在非 SPLIT 页面出现 View Mode Switch。
