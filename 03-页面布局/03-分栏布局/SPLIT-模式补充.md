# SPLIT 页面模式补充规则

> 本文件补充 `分栏布局.md` 的 Page Mode 语义，不替代原有布局 CSS 与具体 Variant。

## 1. 标准结构

Page Mode Switch 不属于 SPLIT 左右分栏内部。页面开放多个 Page Mode 时，它固定由上方 `Context Area` 承载：

```text
Context Area
└─ Right
   ├─ Page Actions
   └─ Page Mode Switch (optional, page-global)

SPLIT
├─ Left Sidebar
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings Button (optional)
   └─ Data Display
```

进入 SPLIT 后，Page Mode Switch **保持在 Context Area 原位置**，不隐藏、不下移到 Data Control，也不迁移进 Left Sidebar。

左侧只负责目录与定位；右侧只负责当前内容及其 Data Presentation。

右侧 `Content Tabs` 是按业务需要出现的局部内容导航，不是 SPLIT 的固定占位。只有存在真实 Tab 项时才渲染对应区域。

## 2. Page Mode 与 View Mode 分层

### Page Mode Switch

Page Mode Switch 是页面级全局入口：

- 位于 `ApplicationPageHeader / Context Area` 右侧，紧邻页面动作组右侧；
- 在 LIST / CARD / SPLIT / BOARD / CALENDAR 下保持同一位置；
- 当前 `SPLIT` 必须显示 Selected / Current 状态；
- 同时显示其它实际开放的 Page Mode；
- 标准可选集合为 `LIST / CARD / SPLIT / BOARD / CALENDAR`，只渲染业务实际开放项；
- 点击其它模式时更新页面根 `pageMode` 并离开 SPLIT；
- 保留 Business View、搜索、筛选、排序和当前对象语义；
- 不得在 Left Sidebar、Right Content 或 Data Control 再复制一组 Page Mode Switch。

如果页面只开放 LIST 与 SPLIT，最小合法页面级控制仍然是：

```text
Context Area
└─ Right
   ├─ Page Actions
   └─ [列表] [分栏✓]
```

进入分栏后可以从同一个固定位置直接切回列表。

### View Mode Switch

View Mode Switch 是 SPLIT 右侧局部展示切换入口：

- 位于右侧内容区；
- 只改变右侧 `Data Presentation / View Mode`；
- 不改变页面根 `pageMode`；
- 不改变左侧定位目录与目录选择；
- 右侧切换到 Table / List Presentation 时，页面仍然保持 `pageMode = SPLIT`；
- 不承担离开 SPLIT 的职责，也不能替代 Context Area 的 Page Mode Switch。

### Presentation Settings Button

SPLIT 右侧的展示设置按钮必须与当前 Data Presentation 一一对应，不能固定显示通用的“视图设置”。

默认映射：

| 当前 Data Presentation | 用户可见按钮 |
| --- | --- |
| `DataTable / structured list` | **列设置** |
| `CardList` | **卡片设置** |
| `KanbanBoard` | **看板设置** |
| `Calendar` | **日历设置** |
| `Chart` | **图表设置** |
| `Timeline` | **时间轴设置** |

推荐组合：

```text
View Mode: [列表✓] [卡片] [看板]    [列设置]
View Mode: [列表] [卡片✓] [看板]    [卡片设置]
View Mode: [列表] [卡片] [看板✓]    [看板设置]
```

规则：

- View Mode 切换成功后，专属设置按钮必须同步更新文案和设置面板；
- `列设置` 只配置表格/列表展示，例如列显隐、顺序、固定列和密度；
- `卡片设置` 只配置卡片展示，例如字段、摘要和密度；
- `看板设置` 只配置看板展示，例如泳道展示、卡片字段和密度；
- 其它 Presentation 以同样原则提供专属设置；
- 当前 Presentation 没有可配置项时，不渲染该设置按钮，也不保留占位；
- 各 Presentation 的设置状态分别保存，切回对应 View Mode 时恢复对应设置；
- 设置按钮不能修改 `pageMode`、Business View、Search 或 Filters。

### 状态边界

```text
Context Area / Page Mode Switch
→ PageState.pageMode
→ 可以离开 SPLIT

Right Content / View Mode Switch
→ splitState.dataPresentation / splitState.viewMode
→ PageState.pageMode 始终保持 SPLIT

Right Content / Presentation Settings
→ splitState.presentationSettings[currentPresentation]
→ 只改变当前展示参数
```

禁止这些控制共用或覆盖错误的状态字段。

## 3. 右侧 Content Tabs 条件渲染

`Content Tabs` 只用于右侧内容确实存在多个同级业务内容入口时，例如同一对象的“概览 / 记录 / 关系”等局部内容切换。

规则：

- `contentTabs.length > 0` 时才渲染 Tab Navigation；
- 没有 Tab 时，不渲染 Tab 容器、Tab 行、空白栏、Divider 或为 Tabs 预留的固定高度；
- 没有 Tab 时，后续存在的 View Mode / Presentation Settings / Data Display 应直接上移，占用原 Tab 区域；
- 不允许用空 `<div>`、透明 Tab、占位 skeleton 或固定 `min-height` 保持一条“空 Tab 行”；
- Tabs 是否存在不得改变右侧内容区的基础 padding，只取消 Tabs 自身及其后置 gap；
- Content Tabs 与 View Mode Switch 语义不同：Tabs 切换右侧业务内容上下文，View Mode Switch 只切换当前内容的展示方式；
- 没有 Content Tabs 不影响右侧 View Mode Switch、Presentation Settings 或 Data Display 的正常存在。

无 Tab 的合法结构：

```text
Right Content
├─ View Mode Switch (optional)
├─ Presentation Settings Button (optional)
└─ Data Display
```

如果 View Mode Switch 和 Presentation Settings 也都不存在，则进一步收敛为：

```text
Right Content
└─ Data Display
```

也就是说，SPLIT 右侧只为**真实存在的区域**占据空间，不为可选区域预留空位。

## 4. 双设置

### Directory Settings

只负责左侧目录：显示字段、分组、排序、展开策略等。

### Presentation Settings

只负责右侧当前 Data Presentation，并使用对应的专属按钮名称，例如 `列设置 / 卡片设置 / 看板设置 / 日历设置 / 图表设置 / 时间轴设置`。

两个设置入口必须视觉上分别贴近其控制对象，不允许合并为一个无法判断作用域的“设置”。

## 5. 搜索与查询

左侧 Directory Search 只用于定位目录/对象，不替代页面 Data Control Search。右侧数据查询继续继承页面 Business View 与已应用筛选。

页面级公共 Data Control 可以继续位于 Split Surface 上方，但只负责 Business View、结果摘要、Search、Filters、Sort 和已应用筛选反馈；不重复渲染 Page Mode Switch。

## 6. 状态保持

进入或离开 SPLIT 时应保留：

`businessView / search / filters / sort / currentObject / source / pagination semantics`。

推荐状态边界：

```text
PageState
├─ pageMode = SPLIT
└─ splitState
   ├─ locator
   ├─ directorySettings
   ├─ contentTab (optional)
   ├─ viewMode
   ├─ dataPresentation
   ├─ presentationSettings
   │  ├─ DataTable
   │  ├─ CardList
   │  ├─ KanbanBoard
   │  ├─ Calendar
   │  ├─ Chart
   │  └─ Timeline
   └─ presentationState
```

Page Mode Switch 操作 `PageState.pageMode`，不得把页面级模式复制成 `splitState.pageMode`。

若目标模式不支持某个右侧 View Mode，只降级展示方式，不清空业务查询上下文。

## 7. 验收

- 进入 SPLIT 后 Context Area 的 Page Mode Switch 仍可见且位置不变；
- 当前 SPLIT 有明确 Selected / Current 状态；
- 可从 Context Area 切回 LIST 等已开放 Page Mode；
- Page Mode Switch 改变页面根 `pageMode`；
- Left Sidebar 不重复出现 Page Mode Switch；
- 右侧 View Mode Switch 只改变右侧 Data Presentation；
- 右侧切换到列表/表格展示不会退出 SPLIT；
- 当前为列表/表格展示时显示 `列设置`；
- 当前为卡片展示时显示 `卡片设置`；
- 当前为看板展示时显示 `看板设置`；
- 其它 Data Presentation 使用对应的专属设置按钮；
- View Mode 切换后设置按钮和面板内容同步更新；
- 当前 Presentation 无设置项时不显示设置按钮、不留空位；
- 各 Presentation 的设置状态互不污染；
- Page Mode、View Mode、Presentation Settings 不覆盖彼此状态；
- Directory Settings 与 Presentation Settings 作用域清晰；
- 有 Content Tabs 时才渲染右侧 Tab Navigation；
- 无 Content Tabs 时不保留空 Tab 行、固定高度、Divider 或额外 gap；
- 无 Content Tabs 时 View Controls / Data Display 自动上移；
- 当右侧除 Data Display 外无其它区域时，Data Display 直接占据 Right Content 的首个内容位置。
