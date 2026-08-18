# 应用查询工具栏 / ApplicationQueryToolbar

> 组件角色：Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。  
> 适用：LIST / CARD / BOARD / CALENDAR，以及 SPLIT 的页面级公共查询区或右侧局部控制区。

## 1. 结构

默认采用三行结构：

```text
ApplicationQueryToolbar
├─ Row 1  Business View Tabs
├─ Row 2  Result Summary | Search + Common Filters + More | Sort + Presentation Settings
└─ Row 3  Applied Filter Tags（有已应用筛选时出现）
```

Page Mode Switch 不属于本组件。页面开放多个 Page Mode 时，统一由 `ApplicationPageHeader / Context Area` 右侧承载。

### Row 1 — Business View

- 建议 2–4 个业务视图；
- 业务视图表达工作口径，不等于单字段状态筛选；
- 可记忆用户最近使用的默认视图；
- 切换时默认保留搜索、筛选和排序。

### Row 2 — 主控制行

分为三个控制组：

1. **结果摘要**：总数、当前结果范围等；
2. **查询组**：Search、2–3 个 Common Filters、More Filters；
3. **展示组**：Sort、当前 Data Presentation 的专属设置按钮。

组之间使用明确间距或分隔，不把所有按钮视觉上挤成一组。

SPLIT 右侧如果存在 View Mode Switch，它属于右侧局部内容控制，可以与对应的 Presentation Settings Button 就近组合，但不能回到页面级 Data Control 中冒充 Page Mode。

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

#### View Mode Switch

- 只在 SPLIT 右侧局部内容区按业务需要出现；
- 只改变右侧 Data Presentation；
- 不改变页面根 `pageMode`；
- 不承担离开 SPLIT 的职责。

#### Presentation Settings Button

展示设置的**语义作用域跟随当前 Data Presentation**，UI 不使用长期固定的通用“视图设置”文案。

默认按钮文案：

| 当前 Data Presentation | 按钮文案 | 典型设置内容 |
| --- | --- | --- |
| `DataTable / structured list` | **列设置** | 列显隐、列顺序、固定列、密度 |
| `CardList` | **卡片设置** | 卡片字段、密度、摘要信息 |
| `KanbanBoard` | **看板设置** | 泳道展示、卡片字段、密度 |
| `Calendar` | **日历设置** | 时间粒度、显示字段、周起始等 |
| `Chart` | **图表设置** | 指标、维度、图例、展示项 |
| `Timeline` | **时间轴设置** | 时间字段、节点信息、密度 |

规则：

- View Mode / Data Presentation 切换完成后，设置按钮文案与设置面板内容必须同步更新；
- 例如 SPLIT 右侧从“列表”切换为“卡片”后，`列设置` 必须同步变为 `卡片设置`；
- 设置面板只能修改当前 Data Presentation 的展示参数，不改变 Search、Filters、Business View 或 Page Mode；
- 当前 Data Presentation 没有任何真实可配置项时，整个设置按钮不渲染，也不保留空位；
- 新增 Data Presentation 时必须登记清晰的专属设置名称，优先使用“对象名称 + 设置”，禁止长期使用含义模糊的统一“视图设置”。

内部状态字段可以继续使用 `viewSettings / presentationSettings`，但用户可见文案必须遵循上述专属命名。

### Row 3 — Applied Filter Tags

- 仅在存在已应用筛选条件时显示；
- Tag 默认只显示值，不重复字段名；
- 支持逐项移除；
- 提供 Reset All；
- 移除后立即刷新结果并同步 More Filters 状态。

## 2. 与 Page Mode 的边界

Page Mode 属于 L2 页面级全局状态，但其物理入口不在 Data Control：

```text
ApplicationPageHeader / Context Area
└─ Page Mode Switch

ApplicationQueryToolbar
└─ Business View / Search / Filters / Sort / Presentation Settings
```

规则：

- 禁止在 Row 2 再放一组 LIST / CARD / SPLIT / BOARD / CALENDAR；
- 禁止进入 SPLIT 后把 Page Mode Switch 移到 QueryToolbar 或右侧内容区；
- Page Mode 切换后，本组件已应用的 Business View / Search / Filters / Sort 默认继续保留；
- 页面只开放一种 Page Mode 时 Context Area 不显示 Page Mode Switch，本组件结构不受影响。

## 3. 状态保持

以下操作默认保留已应用查询上下文：

- Business View 切换；
- Context Area 的 Page Mode 切换；
- SPLIT 右侧 View Mode 切换；
- 打开并关闭详情后返回来源页。

需要保留：`businessView / search / filters / sort / pagination semantics / source context`。

不同 Data Presentation 的设置状态可以分别保存，切回该展示方式时恢复其上次有效设置；不得把表格列设置错误应用到卡片、看板等其它 Presentation。

## 4. 响应式

- 最低支持 1024px；
- 窄屏优先保留 Search、More Filters 和关键查询能力；
- 低频控制可折叠进 More；
- 折叠只改变入口，不允许丢失能力；
- 当前 Data Presentation 的专属设置按钮应保持可达；
- Page Mode 的响应式策略由 Context Area 负责，不占用 QueryToolbar 的响应式预算。

## 5. 禁止事项

- 禁止两行结构把 Business View 和页面级动作混在同一行；
- 禁止把 Page Mode、View Mode、Presentation Settings 合并成一个模糊的“视图”菜单；
- 禁止对所有 Data Presentation 固定显示同一个“视图设置”按钮；
- 禁止 Search 默认逐字请求；
- 禁止把筛选控制移动到 Shell；
- 禁止在非 SPLIT 页面出现 View Mode Switch；
- 禁止在 QueryToolbar 重复渲染 Context Area 已存在的 Page Mode Switch。
