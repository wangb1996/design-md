---
component_id: application-page-layout-container
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面布局容器 / ApplicationPageLayoutContainer

## 内容模式与切换预览

[内容模式 584:3436](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=584-3436) 是页面布局容器的五变体组件集。[切换预览图 584:6346](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=584-6346) 是装配示例。GAP Design Kit 的 PC SaaS 生成与改造优先读取本节。下文旧版平台画板的几何、入口位置及记录卡结构仅供旧版复现。保留各模式的数据、权限、响应式与操作要求。以下截图为缩略参考，尺寸取自节点。

| pageMode | 变体与参考图 | 内容槽 | 示例装配 |
|---|---|---|---|
| SPLIT | [分栏 584:3434](../../../references/visual-assets/application-module/application-page-layout-container/584-3434.png) | 584:3213 · 内容区域#584:6 | 左侧定位与拖动组件，右侧范围标题、统计、查询、表格和分页 |
| LIST | [列表 584:3437](../../../references/visual-assets/application-module/application-page-layout-container/584-3437.png) | 584:3453 · 内容区域2#584:9 | 全宽统计、查询、表格和分页 |
| CARD | [卡片 584:5118](../../../references/visual-assets/application-module/application-page-layout-container/584-5118.png) | 584:5119 · 内容区域2#584:9 | 等宽卡片网格，与列表表达相同信息 |
| BOARD | [看板 584:8349](../../../references/visual-assets/application-module/application-page-layout-container/584-8349.png) | 584:8350 · 内容区域2#584:9 | 按业务维度分列，列头与记录卡纵向排列 |
| CALENDAR | [日历 584:9352](../../../references/visual-assets/application-module/application-page-layout-container/584-9352.png) | 584:9353 · 内容区域2#584:9 | 时间范围、粒度、星期与事件 |
| 预览 | [框架 584:6346](../../../references/visual-assets/application-module/application-page-layout-container/584-6346.png) | 框架 584:6199 → 24:1545 → 584:6349 | 1920×1080 中导航 96px、数据更新操作 52px、内容槽余高 932px，示例实例为日历 |

### 默认模式范围

普通 PC SaaS 内容页未特意指定范围时，默认开放全部五种页面模式 LIST / SPLIT / CARD / BOARD / CALENDAR。默认选中项独立配置，不能据此缩减可选范围。明确限定某一层时只收窄指定层。工作台、详情、弹窗等专用结构沿用各自职责。切换不授予额外的数据或操作权限。

进入分栏后保持 `pageMode = SPLIT`。左侧唯一入口控制页面模式。右侧承载结果集合时，查询区另设呈现入口，默认提供 LIST / CARD / BOARD / CALENDAR，分别复用 DataTable / CardList / KanbanBoard / Calendar，更新 `splitState.dataPresentation`。禁止再次分栏。右侧没有第二套导航、定位器、分隔线、页面头部或根模式菜单。普通模式使用内容区域2，右侧呈现复用其结果组件，始终留在分栏的内容区域槽内。

两层分别维护当前值和可用集合。按[列表视图切换与返回](../application-query-toolbar/application-query-toolbar.md#列表视图切换与返回)核对共用查询和各呈现独有的偏好。右侧切换保留定位项、查询、排序、有效页码和栏宽。卡片、看板与日历都只展示定位范围内的数据。离开分栏后取消定位约束，重进时恢复内部呈现。日历粒度由当前日历自己管理。某层明确只剩一种选择时，只收起该层切换入口。

生成前从业务资料核实定位、分组、日期与权限。真实字段缺失时集中核实该字段，保留默认模式计划，不自动缩减为单列表，也不把演示映射当成通用值。

### 装配与切换

- 属性「模式」设计默认分栏。运行时按宿主的 availablePageModes、权限和有效默认模式显示。预览中选中的日历、组件默认值、示例控件与业务默认值分别处理。1920×900 是五个变体的参考尺寸，实际填充可用空间，预览余高不生成固定底栏。
- 多模式使用唯一入口，显示当前模式文字和下箭头，参考 66×32px。分栏把入口放在左栏标题右端，搜索独占下一行。分栏右侧工具栏实例中示例「列表」是独立呈现入口。其余模式在查询区右端、可选设置之前。弹层遵循单行菜单规则。
- 切换替换整个内容槽，清理旧滚动监听与分隔线，保留兼容查询、筛选、排序、对象和各模式的滚动位置。分栏定位条件只在分栏生效。重算结果、汇总与有效分页，入口恢复焦点。回切复用定位选择和栏宽。头部位置按[分栏标题与数据更新](#分栏标题与数据更新)确定。
- 录入业务前核对各模式所需字段。看板需明确维度、映射、顺序、空列和迁移权限。日历需明确日期字段、范围、周起点、事件与详情。预览实例未提供五种根模式之间的完整点击链，业务行为以宿主合同为准。

### 分栏标题与数据更新

先按页面用途选择结构。三种装配共享可拖动边界，按定位对象选择右侧内容。进入分栏或切换右侧呈现时，仅在启用页头时保留一组数据更新时间、刷新和获授权的操作。

| 用途 | 数据更新操作 | 分栏右侧首项 |
|---|---|---|
| 常规列表切换分栏 | 沿用列表的[页头显隐](../application-page-header/application-page-header.md#页头显隐)。一级页默认从导航直接进入两栏，启用时才在两栏上方通栏显示一次。 | 当前定位项的内容标题，随后是可选统计和结果面板。标题不含时间、刷新、渐变饰条或第二套页面操作。 |
| 记录详情分栏 | 沿用来源页的页头显隐。选择记录时不新增数据更新区。 | 当前记录的编号、标题、状态与详情正文。无结果时清除上次详情。 |
| 设置页分栏 | 导航下方直接进入两栏。沿用页头显隐规则，启用时将唯一的数据更新操作放在右栏顶部，标题与时间上下排列。 | 启用时设置项名称进入右栏数据更新区，随后是设置内容。不要再加独立范围标题或通栏数据更新区。 |

[GAP 分栏变体 584:3434](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=584-3434) 的右栏槽 `584:3213` 新增标题 `607:12369`。常规列表在槽内首行显示当前定位范围的真实名称，切换定位时与统计和结果一起更新。左侧搜索不改变当前选择。标题使用主题文字主要、苹方 600、20px 字号和 24px 行高，随内容填满可用宽度，长名称允许增高。桌面右栏内容槽四边内边距统一绑定 `间距/间距12`（12px），标题与统计区之间不再加间距。1920×900 参考内容区里，标题、统计区、面板相对右栏顶部分别从 12、36、114px 开始，面板参考高 774px，底部保留 12px。右侧四种呈现共用该内容槽，紧凑布局四边同步收紧。此处间距不应用到其他模式的内容区域2、设置页数据更新区或列表分页栏内部。缺失统计时收起对应区域。

框架集 24:1547 的[基础版 24:1546](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=24-1546) 在导航后挂载 52px 数据更新区，随后进入内容槽。[设置 230:1104](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=230-1104) 在导航后直接挂载内容槽。设置分栏内的装配顺序另参照[核算配置示例](https://www.figma.com/design/2jiOr8qG3dNceTijwEoYfs/?node-id=276-13112)。设置仅指设置页面的宿主用途，表格列设置、模式设置或打开设置抽屉均不改变原页面用途。数据更新区内部结构读取[页面上下文组件](../application-page-header/application-page-header.md)。

### 分栏右侧记录详情

右侧可直接显示[选中记录的详情](../../../references/visual-assets/standards-showcase/index.html#record-pane)。先判断左栏定位的是结果范围还是单个对象。没有指定时保留原有分组结果结构。设置页按上表的设置页结构装配。

- 左侧为分组时，右侧默认提供列表、卡片、看板、日历四种结果呈现。左侧为单个对象时，根模式仍为 SPLIT，右侧直接挂载[详情正文](../application-record-detail-body/application-record-detail-body.md)，不把 DETAIL 加入模式菜单，不增加嵌套分栏、重复导航、面包屑、列表查询栏和结果分页。明细子表可有自身的局部滚动。
- 左侧保留页面模式入口、对象搜索、唯一选中标识和可调宽边界。切换对象时同步替换标题、状态、分组字段、子表和授权历史。旧对象的数据及迟到的请求不得覆盖新选择。无有效对象时清空右侧。调宽保留搜索、选中项和业务状态。
- 流程记录按右侧容器实际可用宽度重排。空间充足时在正文右侧，按[详情正文](../application-record-detail-body/application-record-detail-body.md)与正文等高。紧凑时在正文下方，按内容定高。没有可展示的历史时省略流程区域。流程辅助栏不重复挂载拖动组件。
- 可以按业务需要提供完整详情入口。进入[独立详情页](../../../references/visual-assets/standards-showcase/index.html#record-page)后按来源返回，优先恢复选中记录、搜索、栏宽、两侧滚动及焦点。选择失效时反馈并定位有效范围。

### 五种变体的共同尺寸

标准桌面内容区左右和底部各 12px。可选无框统计区高 78px，内边距和列距各 12px。统计组件 380:2530 使用 12/16 标签、6px 行距、32/32 半粗数值。按真实指标数分配，窄屏换行。统计区直接相接一个无外框无阴影的内容面板，圆角 16px，内边距 12px。无统计时保留顶部边距。查询组件到结果间距 10px。列表与分栏表格有分页时按[列表面板底部间距](#列表面板底部间距)去掉面板底部内边距。

查询区内部行距 8px。样例列表和分栏有页签、查询、条件反馈共 108px，卡片有页签、查询共 72px，看板和日历只有查询 32px。无真实业务视图或已用筛选时收起对应行与间距。看板分类已由列头表达，不重复生成同维度页签。日历的设计备注沿用了看板文字，按日历实际层级读取。

### 记录和日期

- 分栏桌面参考左宽 360px，内边距与区段间距 12px。标题行和搜索各高 32px。定位卡 336×66px，间距 8px，标题和计数 14/20，辅助文字 12/16。拖动与窄屏重排使用独立分栏约定。
- 内容卡片 584:2987 有常规、卡片模式、日历模式三类，各含默认和移入。鼠标移出恢复。常规卡默认描边同卡面，记录卡使用浅线，移入时两者使用主色。日历卡从导航背景切至页面背景。键盘焦点和持久选中独立处理。颜色按主题变量解析。
- CARD 和 BOARD 共用记录卡。1872px 内宽参考四列，间距 8px，记录卡参考 462×182px、圆角和内边距 12px、描边 1px。内容槽纵距 4px。14/20 半粗标题与状态同排，接辅助标识、字段名值对、右对齐的 32px 操作。按内容增高，不补示例空行。网格窄时减列，看板保留业务列并局部滚动。
- 看板状态 584:9226 用作列头，高 44px、圆角和内边距 12px、14/20 中等字重，示例渐变从辅助色「黄色不透明10」到页面背景。与首卡及相邻卡间距 8px。列轨道透明，未授权迁移时无拖拽。
- CALENDAR 顶部范围标题 20/32 半粗，右侧日、周、月粒度控件高 32px。示例月网格为七等列，星期头复用 584:9226 的中性背景实例，高 44px。日期格高 124px 为参考，间距 8px，圆角和内边距 12px，日期 32/32 中等字重。按真实年月生成周数、邻月日期和事件，选中粒度必须对应实际内容。超量事件提供可访问展开或局部滚动。日周月切换只变更时间粒度，日期选择器另按 FoundationCalendar。

## 传统布局与公共行为

以下描述旧平台布局及共享行为。使用 GAP 内容模式时，组件外观与插槽优先按上节。

> Canvas 内页面级编排容器。Page Mode 的状态属于页面根状态；普通模式由 Data Control 右侧承载物理入口，SPLIT 由左侧 Locator 标题行 承载。

## 1. 标准职责

```text
ApplicationPageLayoutContainer
├─ ContextArea
│  ├─ Page Context
│  └─ Page Actions
├─ MetricsSlot (optional)
└─ PageModeSurface / DataRegion
   ├─ DataControl / Toolbar (when required; ordinary Page Mode Switch optional)
   └─ DataDisplay / WorkSurface
```

对于标准数据页，Data Control 可以与 Data Display 组合成同一 Surface，例如 LIST 的 List Toolbar + DataTable。Container 只传递页面根状态，不复制入口；实际物理位置由当前 Page Mode 的文字合同确定。

Container 负责：

- 维护 Context Area、Metrics、Page Mode Surface 的稳定层级；
- 接收 `pageType` 与 `pageMode`；
- 根据 `pageMode` 挂载 LIST / CARD / SPLIT / BOARD / CALENDAR Surface；
- 把特殊详情/复合结构交给对应结构 Owner；
- 同一路由切换 Page Mode 时保留可兼容数据上下文；
- 统一 Canvas 主纵向 Scroll Owner；
- 为 Loading / Empty / Error / No Permission 等系统状态提供稳定承载位置。

---

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Standard section gap | `space.3` | 12px |
| Compact section gap | `space.2` | 8px |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Canvas subtle background | `color.neutral.bg.3` | #F5F5F3 |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

Surface、Sidebar、Card Grid、Board Lane、Calendar、Drawer 等专用几何由对应 Owner 持有。

---

## 3. Page Mode Contract

正式 Page Mode：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

`DETAIL / COMPOSITE` 是特殊结构资产，不进入 `pageMode`。

页面根状态：

```text
PageState.pageMode
```

按页面结构分配唯一入口：

```text
LIST / CARD / BOARD / CALENDAR
→ DataControl / Toolbar / Body Right

SPLIT
→ Left Locator / 标题行 / Right
```

规则：

- Page Mode Switch 仅在当前 Page Type 开放两个及以上模式时渲染；
- 普通模式由对应 Data Control 承载；SPLIT 由左侧 Locator Control 承载；
- Container 不建立第二个 Page Mode Slot；
- 不在 PageHeader、Data Display 或 SPLIT Right Content 复制；
- 任一页面同一时刻最多一组 Page Mode Switch；
- 当同一页面同时开放 LIST 与 SPLIT 时，Container 只有在 `splitLocatorDimension` 已由用户或业务合同确认后才能暴露 SPLIT；未确认时必须由生成阶段提问，不能由 Container 猜测；
- 模式切换按 `pageMode` 挂载目标 Owner 的完整 Surface，不通过隐藏/显示局部区域把 LIST 与 SPLIT 组合成混合 DOM 结构。

---

## 4. Page Mode Surface Mapping

```text
pageMode = LIST
→ List Surface
   ├─ QueryToolbar / Page Mode? / 列设置
   └─ DataTable / Pagination

pageMode = CARD
→ Card Surface
   ├─ QueryToolbar / Page Mode? / 卡片设置
   └─ Card Grid

pageMode = SPLIT
→ Split Surface
   ├─ Left Locator Header / Page Mode? / Locator / Directory
   └─ Right Metrics? / Tabs? / Query / View Mode? / Presentation Settings? / Data Display

pageMode = BOARD
→ Board Surface
   ├─ QueryToolbar / Page Mode? / 看板设置
   └─ KanbanBoard

pageMode = CALENDAR
→ Calendar Surface
   ├─ QueryToolbar / Page Mode? / 日历设置
   └─ Calendar Presentation
```

Surface 内的 Settings 属于 Data Presentation，不改变 Page Mode。

以上五种 Surface 互斥。共享 Query State、Selection 或基础组件不授权修改各自的结构合同；尤其 LIST 必须保持全宽内容区，SPLIT 必须保持左 Locator + 右 Content，不能因为代码复用而交换 Toolbar、Sidebar、Surface、间距或控制位置。

### 列表面板底部间距

LIST 与 SPLIT 右栏中，若 List Surface 的末项是实际渲染的分页栏，面板使用 `padding-bottom: 0px`。分页栏底边与面板内底边对齐，中间不留 margin、空槽或占位。仅调整面板底部，顶部及左右内边距、面板外侧页面间距均沿用对应布局。紧凑、换行及缩放状态同样适用。

- 标准桌面面板内边距按上、右、下、左为 `12px 12px 0px 12px`。分页栏按 [ListTablePagination](../../02-application-atomic/list-table-pagination/list-table-pagination.md) 保留自身内边距与高度。标准单行高 56px，32px 控件下方只保留分页栏自身的 12px。空间不足时允许换行增高。
- 无分页栏时保留面板默认内边距。判断以实际渲染为准，禁用翻页按钮不等于隐藏分页栏。其他面板沿用各自规范。

### LEDGER / LIST 标准装配

Figma `1979:2` 固定以下普通台账列表层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ List Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ List Surface / white / 20px radius / 12px top and side padding / border none / shadow none / min-height fills remainder
      ├─ Business View + Query Toolbar
      ├─ 12px gap
      ├─ DataTable
      └─ Result Footer + Pagination
```

- LIST Content 没有 Locator 或 Split Sidebar；
- Summary 与 List Surface 使用同一 Result Scope，但 Summary 不受 Pagination 影响；
- 如果没有可信 Ledger Metrics，Summary 整段收起，List Surface 上移，不保留 64px 空槽；
- 画板 2186px 只用于比例校准，运行时使用可用内容宽度，禁止固定页面宽度或整体缩放。

---

### LEDGER / CARD 标准装配

Figma `1998:164` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Card Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ Card Surface / white / 20px radius / 12px inner padding / border none / shadow none
      ├─ Business View / 32px pill Tabs (optional; present in current reference)
      ├─ 12px gap (only when Business View exists)
      ├─ QueryToolbar / 32px / Result Summary + Search + Filters | Page Mode + Settings
      ├─ 12px gap
      └─ Card Grid / 12px gap / 418px desktop reference cards
```

- Card Surface 内的 Business View、QueryToolbar、Card Grid 与分页属于同一连续工作区；
- 当前参考存在 Business View；按 Figma `2015:480` 的最新 Toolbar 节奏，业务没有真实 Tabs 时整行与 8px Gap 一并收起；
- 记录 Card 使用 12px Radius、12px Padding、1px Border，不继承外层内容背景 Surface 的 20px Radius；
- 2186px 画板中的 5×418px Grid 仅用于桌面校准，运行时按 CARD Owner 减少列数；
- CARD 不生成 Lane Header，也不按 BOARD 的横向 Track 滚动。

### LEDGER / BOARD 标准装配

Figma `1998:1087` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Board Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ Board Surface / white / 20px radius / 12px inner padding / border none / shadow none
      ├─ QueryToolbar / one 32px row
      ├─ 12px gap
      └─ KanbanBoard / horizontal track
         └─ Lane* / 418px desktop reference
            ├─ Lane Header / 46px
            ├─ 12px gap
            └─ Record Card* / 195px reference / 12px vertical gap
```

- 当前参考没有 Business View Row；仅在页面合同明确登记时条件插入，不保留默认空行；
- Lane 是透明纵向 Track，不创建旧式浅灰 Lane Container；
- Lane Header 与 Record Card 都使用白色背景、1px Border、12px Radius、12px Padding；
- BOARD 仅在 `boardLaneDimension`、Lane 顺序与 Record → Lane 映射已确认后开放；
- 画板中的 5×418px Lane 只用于校准，窄屏由 Board Surface 横向滚动，不压缩 Lane 或整页缩放。

---

## 5. SPLIT 特殊边界

```text
Split Surface
├─ Left Sidebar
│  ├─ Locator Title → Page Mode Switch (optional)
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Ledger Metrics / Context Summary (optional)
   └─ Right Work Surface
      ├─ Content Tabs / Business View (optional)
      ├─ Query / Result Summary (optional)
      ├─ View Mode Switch (optional)
      ├─ Presentation Settings (optional)
      └─ Data Display / Work Surface
```

明确：

```text
Left Locator 标题行 Page Mode Switch
→ changes PageState.pageMode

SPLIT Right View Mode
→ changes splitState.dataPresentation
→ pageMode remains SPLIT
```

SPLIT Left Sidebar 只承载受控入口，不持有第二份 Page Mode 状态。右侧没有 Tabs / View Mode / Settings 时，对应空容器全部收起，Data Display 直接上移。

SPLIT 不使用通用 Data Control 作为 Split Surface 上方的全宽独立工具栏。右侧结果的查询控制归 Right Content；只有页面合同明确要求且作用于左右两侧的全局控制才可留在 Split Surface 之前。任何全宽控制都不得复制左侧持有的根 Page Mode。

### LEDGER / SPLIT 标准装配

Figma `1973:17259` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Split Surface / min-height fills remaining canvas
   ├─ ApplicationSplitListSidebar / 360px
   └─ Right Content / minmax(0, 1fr) / 12px padding
      ├─ Ledger Summary / 64px
      ├─ 12px gap
      └─ List Surface / white / 20px radius / 12px top and side padding / border none / shadow none
         ├─ Business View (optional; absent in current Figma reference)
         ├─ Query Toolbar / one 32px row
         ├─ 12px gap
         ├─ DataTable
         └─ Result Footer + Pagination
```

解释：Right Content 顶部 12px Padding 后先放 64px Ledger Summary；Summary 与 List Surface 之间是 12px Gap。List Surface 内部从 12px Padding 开始，当前 Figma 参考直接组织一行 32px Toolbar；Toolbar 与 Table 之间保持 12px 间距。Table 与 Footer 连续排列，底部按上文「列表面板底部间距」执行。Business View 仅在业务合同真实要求时条件插入 Toolbar 之前；缺失时不保留空行或额外间距。不得把 Metrics 塞进白色 List Surface，也不得把 Toolbar、Table、Pagination 拆成多张卡片。List / Card / Board Surface 均是无 Border、无 Shadow 的外层内容背景面；只有 Record Card、Lane Header、Table Divider 等已登记的内部元素可以使用 Border。

- Context Area 横跨完整内容宽度，不能缩进到右栏，也不能被左侧 Locator 截断；
- 360px Sidebar 是页面内部 Locator，不是应用外层左侧导航或平台 `GlobalSidebar`；
- Sidebar 与 Right Content 共用浅色页面背景，固定分栏使用 1px Divider，可调宽分栏使用[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md)覆盖边界，禁止再画静态分隔线；
- 画板 2186px 只用于比例校准，运行时使用 `360px minmax(0, 1fr)`，禁止固定页面宽度或整体缩放；
- 切换 Locator 后，Right Metrics、Result Summary、Table 与 Pagination 共享同一 Result Scope；
- 如果业务没有可信 Ledger Metrics，整段 Summary 收起，List Surface 上移，不保留 64px 空槽。

---

## 6. 状态保持

Page Mode 切换默认保留可兼容的：

```text
businessView
search
filters
sort
pagination semantics
active object / selection when valid
source context
recoverable scroll state
```

Container 不建立第二个 `pageMode` 副本，也不把 `splitState.viewMode` 当成 Page Mode。

目标模式不支持某项状态时，由目标 Page Mode Owner 明确降级，不能静默丢失。

---

## 7. Scroll Owner

默认：

```text
Content Canvas / PageLayoutContainer
→ primary vertical scroll owner
```

局部结构可拥有有边界的局部滚动：

- DataTable：必要横向滚动；
- SPLIT Left Sidebar：目录过长时局部纵向滚动；
- SPLIT Right Data Surface：必要横向滚动；
- BOARD：泳道横向滚动；
- Calendar：由 Calendar Owner 登记必要局部滚动。

禁止多个无边界纵向 Scroll Owner 相互嵌套。

### 统计区与列表滚动

适用于列表上方有统计区的 LIST，SPLIT 右侧呈现列表的同类结构，以及工作台全部待办等统计区下方只有一个主列表的页面。保留初始布局。无统计区或切到卡片、看板、日历时，不预留这段滚动距离。

1. 向下滚动时，应用导航和已显示的数据更新模块保持原位，统计卡片和列表面板一起上移，表体从首行开始显示。分栏右侧的范围标题随统计区上移，左右并排时左侧定位区独立滚动。
2. 未显示页头时，列表面板外框顶边停在 **应用导航实际底边 + 12px**。显示页头时停在 **数据更新模块实际底边 + 12px**。计算两者在同一视口的距离，不能写死页面坐标、统计高度或标题高度。统计内容不能露在停靠间距中。
3. 到达停靠点后面板不再上移。继续向下只滚动表体，单次跨过停靠点的剩余滚动量交给表体。保留查询、表头、横向滚动和[分页底部间距](#列表面板底部间距)。极矮窗口在面板内保证末行及分页可达。短列表不制造虚假数据行。
4. 反向滚动先让表体回到顶部，再让面板和统计区随剩余距离回到原位。宽度、缩放、标题或统计换行变化时重新测量。切换呈现时移除旧监听，保留各模式独立滚动位置。

---

## 8. System State Placement

Loading / Empty / Error / No Permission / Partial Failure 应替换或覆盖受影响的 Data Region，不改变 Page Type / Page Mode 的分类身份。

- 页面级失败：在 PageModeSurface / DataRegion 稳定承载；
- 局部失败：就地替换对应 Module / DataDisplay；
- Retry 成功后恢复可兼容查询、Page Mode 和来源上下文。

---

## 9. 非职责

- 不负责搜索请求；
- 不保存筛选业务事实；
- 不决定权限；
- 不拥有 Page Mode Switch 内部视觉；
- 不拥有 View Mode / Presentation Settings 内部状态；
- 不重新定义 Component / Layout 私有几何；
- 不因为历史 API 存在就增加 `pageLayout` 或其它运行时层级。

---

## 10. 响应式

- Standard section gap：`space.3 (12px)`；
- Compact：`space.2 (8px)`；
- Page Mode Switch 始终留在当前结构规定的控制作用域；
- Surface 可以按各自 Owner 换行、减少列数或建立局部横向滚动；
- Container 不通过 `scale()` / `zoom` 改变页面结构；
- 最低支持 1024px，并验收浏览器 200% zoom。

---

## 11. 禁止事项

- 禁止在 PageHeader 或 Data Display 创建 Page Mode Slot；
- 禁止在 SPLIT 右侧内容区重复创建根 Page Mode Slot；
- 禁止把 View Mode 提升为 Page Mode；
- 禁止在缺少 `splitLocatorDimension` 时从 LIST 列、Filter 或示例数据推断 SPLIT 左侧卡片逻辑；
- 禁止在缺少 `boardLaneDimension`、Lane 顺序或 Record → Lane 映射时从 Status、Filter 或示例文案推断 BOARD；
- 禁止把 LIST 与 SPLIT 同时挂载后通过 CSS 隐藏实现切换，或保留目标 Page Mode 合同之外的布局和细节；
- 禁止把 CARD Grid 与 BOARD Lane Track 折中成同一套布局；
- 禁止使用通用 View Settings 代替 Presentation-specific Settings；
- 禁止消费 `--application-* / --ui-*`；
- 禁止把 DETAIL / COMPOSITE 写入 `pageMode`；
- 禁止恢复 `pageLayout` 作为五层模型字段。

---

## 12. 验收

- [ ] `pageType / pageMode` 使用 v2 正式字段；
- [ ] 普通模式 Page Mode Switch（如有）仅在 Data Control 右侧；
- [ ] LEDGER / LIST 的 Context Area 横跨全宽，随后按 Ledger Summary（如有）→ 单一 List Surface 排列；
- [ ] LEDGER / CARD 按 Context Area → Ledger Summary → 单一 Card Surface → Card Grid 排列，记录 Card 为 12px Radius；
- [ ] LEDGER / BOARD 按 Context Area → Ledger Summary → 单一 Board Surface → Lane Track 排列，且 Lane Dimension 已确认；
- [ ] SPLIT Page Mode Switch（如有）仅在左侧 Locator 标题行；
- [ ] PageHeader 与 Data Display 不复制 Page Mode；
- [ ] SPLIT Right View Mode 只改变 Data Presentation；
- [ ] LIST + SPLIT 同时开放时，`splitLocatorDimension` 与卡片展示逻辑已确认；
- [ ] 当前只挂载当前 Page Mode 的完整标准 Surface，未混合两套布局；
- [ ] LEDGER / SPLIT 的 Context Area 横跨全宽，随后才进入 360px + `minmax(0,1fr)` 分栏；
- [ ] 右栏按 Ledger Summary → 单一 List Surface 排列，Toolbar / Table / Pagination 不拆卡；
- [ ] 页面内部 Locator 不被误生成成平台 `GlobalSidebar` 或第二套应用导航；
- [ ] 没有 `pageMode` 状态副本；
- [ ] 主纵向 Scroll Owner 唯一；
- [ ] 系统状态有稳定承载区；
- [ ] 1024px / 200% zoom 可访问。
