---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用查询工具栏 / ApplicationQueryToolbar

## 条件组与已保存视图

仅用于产品支持组合逻辑或保存查询的场景。保留[更多筛选](../application-more-filters-dialog/application-more-filters-dialog.md#筛选浮层定位)和自定义快捷项原有入口与提交方式，独立高级筛选按需求单独提供。

- 条件行按字段、运算符、值、移除排列。按类型替换值控件，空值判断收起无用输入，区间保留两端含义。窄时先让值区域换行，错误靠近对应字段。
- 条件组头部包含组名、组内关系与添加条件。组间关系放在所有组外层，分别显示「且」「或」的作用范围。条件草稿经明确应用后才替换结果条件。清空草稿、取消与清除生效条件分开处理。
- 当前范围与已保存配置不一致时，在已生效条件附近提供恢复原筛选、另存和获准的覆盖操作。区分清空查询与恢复上次保存的查询。默认或只读对象未获授权时不提供覆盖。保存失败保留调整内容，恢复或成功保存后重新判断差异。
- 标签与操作按组换行，避免遮挡结果。无变化时移除差异操作占位。与普通查询摘要的显隐分开处理。

## 筛选和列设置排序

2026-12-29 用户确认。「更多筛选」和「自定义筛选项」均按[筛选浮层定位](../application-more-filters-dialog/application-more-filters-dialog.md#筛选浮层定位)在「更多」下方打开，非模态、无遮罩。列设置在自己的按钮下方打开非模态浮层，默认右边缘对齐，间隔 4px，禁止全局居中和遮罩。普通列表和分栏右侧列表遵循相同规则。

列设置随入口滚动、换行和缩放重新定位。靠近边缘时避让，下方空间不足时可向上展开，长列表只滚动正文。三个浮层互斥，点外部时丢弃草稿并允许目标响应。再次点击入口可收起，按 Esc 关闭并回焦入口，Tab 可离开。

- [自定义筛选项](../../../references/visual-assets/standards-showcase/index.html#quick)与[列表列设置](../../../references/visual-assets/standards-showcase/index.html#columns)复用 Tab 栏设置的拖动排序。行首显示抓手，拖动到目标行上半区插入前方，下半区插入后方，显示插入线。放弃拖动不改变顺序。保留上下移按钮和手柄上的 ↑ / ↓ 键，边界不可越过，移动后焦点跟随该项。
- 拖动只改顺序，勾选只改显示。保留隐藏项的位置，按稳定字段标识维护完整顺序。快捷筛选最多直显 4 项，隐藏不清除已应用条件。「更多」仍含全部获授权字段。列设置只排序可配置列，表头与行值同步，选择、标识和操作等固定列保持原位。
- 两处设置分别维护草稿，保存后才更新当前页面和角色的偏好。取消、关闭或 Esc 丢弃草稿。恢复默认也需保存才生效。Tab 栏设置保留即时生效规则。不得改变数据排序、业务条件或其他页面配置。

列显隐和重排后按[列宽调整与固定列](../application-record-list/application-record-list.md#列宽调整与固定列)重算实际列边界。列设置中的拖动只改顺序，不为表头自动开启调宽。

复测时按[长列表重排与取消](../../../06-基础通用规范/01-视口适配/视口适配.md#拖动排序与边缘自动滚动)核对滚动范围及交互结束后的状态。

## 查询摘要和独立刷新

2026-12-29 用户确认，查询摘要和独立刷新按钮默认隐藏。两项分别由用户明确要求才展示，适用于列表、分栏右侧、卡片、看板和日历。参考图里的完整控件只表示启用后的样式与顺序。

- 查询摘要包括记录总数和已选数。未启用时连同相邻分隔线、间距和占位移除，左侧从第一个可用筛选项开始。存在多选能力、数据量较大、已勾选记录均不自动启用摘要。启用时总数按当前查询结果计算，已选数只在支持勾选的呈现中使用。
- 独立刷新只在明确要求时进入操作区，按[列表刷新与数据时间](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表刷新与数据时间)保留适用的查询条件和视图，失败可重试。隐藏时不生成空按钮、键盘停靠点或额外间距。业务视图、新建等操作独立控制。
- 分页总数、勾选后的批量操作栏、统计卡片、提交后的数据联动、失败重试和二级页头已有的更新时间与刷新入口保持原有规则。工作台总览的独立刷新遵循同一默认值。

## 搜索框位置

2026-12-25 用户确认全局采用 [84:2803](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=84-2803) 的最新顺序。[当前参考](../../../references/visual-assets/application-module/application-query-toolbar/source.png) 覆盖旧画板的搜索位置。

- 首行 `657:12771` 高 32px。左侧业务视图 `544:3503` 和右侧弹性操作区 `657:13072` 间距 10px。操作按权限靠右排列，间距 4px。只有两侧都为空才收起整行及行距。
- 第二行 `39:1906` 左组 `39:1907` 填充剩余宽度，右组 `39:1944` 按内容撑开。组间 12px，各组内部 4px。左侧默认从快捷筛选开始，后接更多和自定义筛选。启用时在组首放摘要及其分隔线。摘要参考 220×32px，记录数 14/20px 半粗，实际已选数 12/16px。没有勾选能力时省略已选数。
- 右组按 Search → Sort → 模式 → 设置排列。完整列表桌面参考宽 420px，高 32px。2026-12-29 用户确认，排序入口固定显示「排序」，可访问名称同为「排序」。各模式和分栏右侧切换选项后文案不变。按钮按内容撑宽，参考 66×32px。当前值通过悬停提示、读屏描述和菜单勾选反馈，长选项按内容撑宽。
- 全部内容模式及分栏右侧共用。窄屏按原顺序换行，视觉、DOM 与键盘顺序一致。缺少可选动作时移除对应占位及多余间距。分栏左侧定位搜索独立。


> GAP Design Kit 584:3436 采用[内容模式与切换预览](../application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。保留业务筛选状态，区分根模式、分栏右侧展示与日历粒度。模式入口只出现一次。 下文传统布局的冲突尺寸和位置仅用于旧版复现。

> Canvas 内 L3 Business View + L4 Data Control 的统一控制组件。Page Mode 状态不属于本组件；普通模式可由本组件右侧承载唯一的受控物理入口。

Figma 视觉参考：

- **[现行 `84:2803 / 数据筛选搜索`](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=84-2803)**；[筛选标签 `84:2796`](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=84-2796)；[「清空」按钮 `84:3009`](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=84-3009)。旧 `2015:*` 仅为历史台账场景参考。


- [`2015:386 / 已选择筛选项、下拉卡片`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-386&m=dev)
- [`2015:480 / 默认`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-480&m=dev)
- [`2015:562 / 无 Tab 切换`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-562&m=dev)

当前页面示例见[列表](../../../references/visual-assets/standards-showcase/index.html#list)、[无业务视图](../../../references/visual-assets/standards-showcase/index.html#simple)、[选择条件](../../../references/visual-assets/standards-showcase/index.html#query)与[更多筛选](../../../references/visual-assets/standards-showcase/index.html#filter)。[浅深配图](../../../references/visual-reference-index.md)供静态对照。

以下仅存档旧节点。

- [`2015:386 / 已选择筛选项、下拉卡片`](../../../references/visual-assets/legacy-showcase/query-toolbar-selected-filters-dropdown.png)
- [`2015:480 / 默认`](../../../references/visual-assets/legacy-showcase/query-toolbar-default.png)
- [`2015:562 / 无 Tab 切换`](../../../references/visual-assets/legacy-showcase/query-toolbar-without-tabs.png)

Figma 链接用于设计来源与在线校准；仓库图片用于离线视觉校准。结构、Token、状态、文案和交互仍以本 Owner 的自包含文字合同为准。

## 1. 标准结构

```text
ApplicationQueryToolbar
├─ Row 1 / Header (conditional)
│  ├─ Left   Business View Tabs (optional)
│  └─ Right  Header Actions / Trailing Action (optional)
├─ Row 2 / Body
│  ├─ Left
│  │  ├─ Context Summary (optional; selection / result semantics declared by host)
│  │  ├─ Divider (between Summary and filters)
│  │  ├─ Inline Quick Filters (selected, max 4, all visible)
│  │  ├─ More Filters Trigger「更多」（optional; opens 435:2401 / ApplicationMoreFiltersDialog when authorized）
│  │  └─ Custom Quick Filters Action（Icon-only; optional, 36×32px）
│  └─ Right  Search → Sort → Presentation / Local Display Actions (optional)
└─ Row 3 / Feedback (conditional; SLOT `84:3013`)
   ├─ Applied Filter Tags × N
   └─ 唯一 Clear All「清空」胶囊（有条件才出现）
```

固定物理顺序：

```text
[Context Summary → Divider] → All Selected Quick Filters (max 4) → More Filters (conditional) → Custom Quick Filters (conditional) → Search → Sort → Presentation Actions
```

Summary 缺失时一并收起 Divider。Sort 固定在右组搜索之后，不进入用户显隐配置。

LIST / CARD / BOARD / CALENDAR 开放多个模式时，Page Mode Switch 位于 Row 2 Body Right Actions，并排在 Presentation Settings 之前。SPLIT 的根模式入口位于左侧 Locator 标题行，不进入右侧本 Toolbar。

---

## 2. 语义边界

QueryToolbar 自己拥有：

```text
Business View
Search
Sort
Inline Quick Filters
Custom Quick Filters Action
Detailed Filter entry
Applied Filter Feedback
```

QueryToolbar 可物理承载 `Context Summary`，但不默认拥有其数据语义。Figma `2015:386` 的“已选 0 张”是列表勾选数量，不是筛选条件数或总结果数；宿主必须明确登记 `selection-summary / result-summary`，不得由文案自动推断。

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
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F5F3 |
| Border / Divider | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0063C8 |
| Query Tabs | [Foundation Tabs · pill](../../01-foundation/foundation-tabs/foundation-tabs.md) | 实例 32px，内层真 SLOT 28px，Gap **4px** |
| Query Left / Applied Chip gap | Figma Local | **4px**；Root Row gap 另为 8px |
| Major group gap | `space.3` | 12px |
| Toolbar row gap | `space.2` | 8px |
| Filter / Select trigger radius | `radius.12` | 12px |
| SearchField radius (by SearchField Owner) | `radius.12` | 12px |

## 4. Local Geometry

```text
standard control height = 32px
Business View pill Tabs = 32px including 2px padding on each side
Query body row height     = 32px single-line reference
Applied feedback height   = 28px
conditional row gap       = 8px
```

Figma `84:2803` 单行条件高度为 **32/68/72/108px**。仅 Query=32px，Query+Feedback=68px，Tabs+Query=72px，完整三行=108px。相邻可见行 Gap 8px，不再叠加底部留白。内容换行时按实际行高自适应。

完全为空的首行或 Feedback 需连同 Root Row Gap 一起收起；独立 `更多筛选` Boolean **不能被推断为旧版快捷字段展开按钮**，菜单/弹窗行为必须由业务 Owner 另行定义。

```text
Context Summary height      = 32px
Summary ↔ Filters divider    = 1 × 20px
Applied Filter Tag height   = 28px
Applied Filter Tag radius   = 8px
Applied Filter remove icon  = 12 × 12px
```

SearchField、FilterMenu、SystemButton、Select 等内部几何由各自 Owner 持有。QueryToolbar 不用一个统一 radius 覆盖所有子组件。

---

## 5. Row 1 / Header

Row 1 只有存在 Business View Tabs 或真实 Header Actions 时渲染；没有内容时整个 Row 不占位。

### Business View

- 建议 2–4 个稳定业务口径；
- 单字段状态不是 Business View；
- `544:3503` 消费 `544:3415` 及其内部 `544:3352`，样式与四态按 Foundation Tabs 的 pill 变体；选中用内容卡片底和主色 Medium，无底部指示线。
- `tab开关#576:6` 只控制实例显隐。内容替换在实例内的 `Slot#576:5` 完成。按业务视图生成，单一视图收起，不复制示例数量。
- 切换默认保留 Search / Filters / Sort；
- 当前项必须有明确 Selected 状态。

### Header Actions / Trailing Action

仅用于与查询主体不同作用域、但需要紧邻查询区的已登记局部动作。不得把 Page Mode 或页面主动作塞入此处。

---

## 6. Row 2 / Body Left

### Context Summary

表达宿主明确登记的列表上下文，只保留核心结果数量、范围以及“已选 N 张”等业务计数。Figma 参考中的“已选 0 张”必须连接 Selection State，不随 Filter Tag 数量变化；不得在 Result Summary 混入金额精度、存储方式或实现说明。Summary 与筛选组 同时存在时插入 `1×20px` Divider；Summary 缺失时 Divider 不渲染。

查询结果摘要组件 `39:2304` 的实例 `39:2305` 展示一种 **220×32px 的紧凑摘要胶囊视觉示例**：12px 水平 Padding、12px Radius、共享 Default 4% 主题填充 与 `按钮高光`（跨组件规则由 `06-基础通用规范/07-交互表面/交互表面.md` 持有）。它并非 `Selection Summary` 或 `Result Summary` 的唯一强制形态；只有宿主明确选择该展示模式且提供真实摘要数据时使用，宽度随文案自适应，**不强制固定 220px，不把它变成可点击 Button**。

### Search

- 默认使用 `inline-submit`：可输入搜索框通过 Enter 或明确 Search 动作提交；
- 不默认逐字实时请求；
- Clear 有明确重置行为；
- Search 位于右侧工具组首位、Sort 之前；
- SearchField 的尺寸、12px 圆角、共享单色填充/高光使用状态与**仅 Active/Focus 可见的 Primary Inside Stroke + 低强度 Focus Ring**由 SearchField Owner 持有；QueryToolbar 不重画第二层单色填充。
- 台账桌面校准宽度为 240px；Figma `2015:386 / 2015:480 / 2015:562` 中 Search 控件均高 32px、圆角 12px，运行时空间不足可弹性收缩或换行；不得复制第二套输入结构。
- Figma 图层的完整搜索语义为“搜索平台编号、外部单号、往来对象或摘要”，可见紧凑 Placeholder 为“搜索编号、外部单号、对方…”。完整范围必须进入 accessible description / 搜索帮助，不只依赖被截断的 Placeholder。
- 上述 Enter / Clear 是框架的默认 `inline-submit` 合同，不是这三个 Figma 静态节点已证明的原型连线。

需要在一次提交中组合关键词与多项条件时，可选择 `query-dialog`：Toolbar 显示只读搜索入口，入口展示当前已应用关键词或提示文案；点击、Enter 或 Space 打开居中综合查询弹窗。弹窗内编辑草稿关键词与条件，用 Apply 提交，明确启用的查询关键词框也可用 Enter 提交查询。按[键盘操作与焦点恢复](../../../06-基础通用规范/07-交互表面/交互表面.md#键盘操作与焦点恢复)先处理输入法和候选选择，不能在弹窗根节点把任意回车绑定为提交或关闭。查询提交成功后才按约定退出，Cancel 关闭且不改变已应用条件，Clear 同步清空关键词、条件、反馈标签、页码与结果集。两种模式必须由页面合同明确选择，不能在同一搜索入口混用。

### Sort / Quick Filters / Custom / Detailed

- Sort 是右组固定显示项，紧随 Search，位于模式和设置之前。用户配置不得隐藏、移动或重排 Sort；
- Sort 只修改结果顺序；具体排序项、默认项和选中反馈由当前页面 Owner 登记，三个 Figma 节点未给出菜单内容；
- 用户最多选择 4 个 Quick Filter，**全部直接展示**；真实已选字段按业务配置顺序放在左组可选摘要之后、独立「更多」之前，不折叠、不隐藏。示例的三个「筛选名称」只用于 Figma 校准，必须替换为已登记真实字段；
- 自定义快捷筛选最新 `39:2414` 为 **36×32px** Secondary Icon-only Button（16px `icon/更多` + 10px 左右 Padding），Hover/Focus Tooltip「自定义筛选项」与 Accessible Name 必须存在；显隐受 `自定义筛选#248:1` 和真实业务权限控制，最多 4 个快捷字段的既有约束不变。
- 当前 `更多筛选#248:0` 对应 `39:2626` 的 **66×32px「更多」** Trigger，已新增独立 `435:2401 / 更多筛选` 弹窗，正式 Owner 为 `application-more-filters-dialog/application-more-filters-dialog.md`。入口获授权后打开该多字段筛选弹窗，**不是**旧版隐藏 Quick Filter 展开；Figma 仅有源组件，尚未记录从 Trigger 到 Popup 的点击连线，运行时交互以弹窗 Owner 的明确合同为准。
- 当前 Figma 的 `更多筛选`（打开 `435:2401`）与 `自定义筛选`（仅配置最多 4 个内联字段）是两个独立显隐开关，**均不创建快捷字段展开状态**；前者的字段 GRID/取消/清空/筛选草稿生命周期只由 `ApplicationMoreFiltersDialog` 持有，后者保持独立设置行为。
- 已生效条件必须通过 Trigger 或 Row 3 Feedback 可感知；
- Inline Quick Filter Trigger 必须使用 `ApplicationFilterMenu / Figma 39:2328 快捷筛选`，**不是 Foundation Select**。Filter / Select Trigger 的 32px 高度、12px 圆角由对应 Owner 持有；Filter Trigger 使用 10px 水平 Padding、Label 与 16px Chevron 间距 2px，关闭 `chevron-down`、打开 `chevron-up`；Default/Hover/Pressed 采用共享交互表面，Open 为 6% Primary Solid。普通表单 Select **不使用该单色填充**；不使用浏览器原生箭头、字符或 CSS 三角形；
- 左右两组内部 Gap **4px**，Body 左右组 Gap **12px**。右组搜索与排序之后的模式和设置分别由 `内容模式切换#248:2`、`自定义列表#248:3` 与当前业务能力决定。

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

模式入口使用单个紧凑下拉触发器：高度 32px、圆角 12px、10px 水平内边距、Label / Chevron gap 2px，显示当前模式的可理解名称与 16px Lucide `chevron-down`；展开后只列出当前页面实际开放的模式，当前项同时显示 16px 勾选与 selected/current 语义。旧 Figma `2015:386` 的下拉卡片为 `136×170px`，排序、快捷筛选和模式菜单均按 DropdownMenu 的[单行选项宽度](../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#单行选项宽度)计算实际宽度；使用 4px 内边距、16px 圆角、0.5px 内描边与单层主题投影。Item 为 32px 高、6px 12px 内边距、12px 圆角。顺序固定为 LIST、SPLIT、CARD、BOARD、CALENDAR 中的实际子集。不得临时改成横排分段按钮，也不得只用图标隐藏当前模式名称。

旧版 Figma `2015:480` 的 LEDGER / LIST 历史工具栏为：

`2015:480 / 2015:562` 的“单据类型”在无 Feedback Row 时仍显示 Primary 文字和 6% Primary Surface。设计没有标注该样式是 open、active、focus 还是常驻 emphasis；实现不得仅根据颜色将其绑定为“已应用筛选”，必须由宿主显式给出状态。

旧 Figma `2015:386` 仅作历史反馈/下拉场景参考。**现行 `84:2803` 高 108px**，其中 `84:3013` Slot 高 28px、Item Gap **4px**；当前用 `84:2796` Tag + `84:3009` **40×28px「清空」胶囊**，而非无底的旧「重置」文字链接。摘要中的已选 N 张必须与真实 Selection 对应，不与过滤标签数量绑定。

Figma `2015:562` 是“无 Tab 切换”状态：Row 1 与它后面的 8px Gap 一并收起，只保留一行 32px Query Body；不得为了对齐其它页面生成空 Tab 容器。

LEDGER / CARD 沿用 `1998:218` 的两行结构，搜索位置按现行组件更新：Row 1 为 Business View pill Tabs，Row 2 左侧为 [Result Summary] → Add Filter，右侧 240px Search → Sort → 显示“卡片”的 Page Mode Dropdown → 独立 32×32px 卡片设置。Business View 是条件行；按 `84:2803` 的条件行规则，业务没有真实 Tabs 和授权操作时，Row 1 和 8px Block Gap 一并收起。

LEDGER / BOARD 沿用 `1998:1141` 的单行 32px Row 2，搜索位置按现行组件更新：左侧 [Result Summary] → Add Filter，右侧 240px Search → Sort → 显示“看板”的 Page Mode Dropdown → 独立 32×32px 看板设置。不得仅为了与 CARD 对齐而生成空 Business View Row。

CARD 与 BOARD 的 32×32px设置入口在视觉上可为 Icon-only，但 Accessible Name 必须分别为“卡片设置”“看板设置”；Figma 图层中的历史名称不能覆盖当前 Presentation 的语义名称。

### SPLIT

SPLIT 的根 Page Mode Switch 位于左侧 Locator 标题行 右侧；右侧 QueryToolbar 仅组合独立的 Data Presentation View Mode 和 Presentation Settings，不能复制根 Page Mode Switch。

Figma `1973:17408` 的 LEDGER / SPLIT 右侧工具栏采用以下稳定装配：

```text
List Surface / 12px top and side padding
└─ QueryToolbar / one 32px row
   ├─ Left   [Result Summary] → Add Filter
   └─ Right  Search → Sort → Data Presentation Dropdown → Presentation Settings
```

分页栏与面板的衔接遵循 ApplicationPageLayoutContainer 的[列表面板底部间距](../application-page-layout-container/application-page-layout-container.md#列表面板底部间距)。

- 当前 Figma 参考不渲染 Business View，QueryToolbar 直接成为 List Surface 第一行；页面合同确有多个业务视图时，才在它之前条件插入 Business View pill Tabs，并保持 8px 间距；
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

### 查询与展示偏好联动

- 查询由已提交关键词、已应用条件与排序共同决定。输入、弹窗草稿、快捷字段配置与列设置各自独立。修改偏好不提交正在输入的关键词，不清除条件，不重置页码。改变生效条件后按业务合同恢复有效页码，先重算整个授权结果及汇总，再取当前页。
- 快捷入口固定显示字段名称，值通过可移除标签和可访问名称表达。弹窗和快捷入口共用同一字段标识与已应用值。仅隐藏入口时，该条件仍可见、可移除、可在更多筛选中回显。权限收回时须剔除失效字段、反馈和选项。日期等范围字段按业务口径校验上下界，非法草稿不得覆盖结果。
- 自定义筛选只管理快捷字段的显隐与顺序，最多 4 项。不能移动搜索和排序，不能限制更多筛选的授权字段。列设置只管理当前表格可配置列，不影响其他呈现、筛选或勾选。分别提供取消、保存和恢复默认，恢复默认仅修改当前编辑内容，保存后生效。
- 有偏好持久化需求时按用户、页面和适用呈现隔离。读取偏好时校验类型、字段白名单、数量和重复项。存储不可用时保留会话内可用性，不记录查询内容、记录标识或选择集。深色下复查已选与未选入口的可辨性，同时保留已应用条件的文字反馈。

按[列表空结果与加载失败](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表空结果与加载失败)区分搜索框清除、标签清空与清除查询。结果区的恢复动作与查询栏共用同一组已生效条件。

### 列表视图切换与返回

先判断入口改变的是业务范围、结果呈现，还是一次明确的配置应用。以最近一次生效的查询为准。输入中关键词、筛选草稿和未保存的列设置不能借切换或返回自动提交。

| 入口 | 默认保留 | 需要重新判断 |
| --- | --- | --- |
| 切换业务视图 | 仍适用的已提交关键词、筛选和排序 | 换用目标业务范围，按字段标识核对权限与取值。清除不适用的条件和反馈，重新取数并校正页码。产品另有默认值时明确覆盖项。 |
| 应用已保存视图 | 保存内容以外的设置 | 只应用该视图明确保存且仍有权限的字段。临时调整不覆盖原配置。恢复已保存查询与恢复默认列分别操作。 |
| LIST、CARD、BOARD、CALENDAR 互切 | 同一范围的生效查询、适用排序和有效页码 | 表格列显隐与顺序只影响对应表格。返回列表时表头与行值按同一顺序恢复。看板分组、日历粒度留在各自呈现内。 |
| 分栏右侧结果切换 | 页面仍为 SPLIT，保留定位项、栏宽、查询、排序和有效页码 | 只改右侧呈现。离开分栏时解除定位约束，再核对结果。单条详情按记录键恢复。 |
| 关闭抽屉、独立详情返回或浏览器回退 | 同一来源仍有效的查询、呈现、列设置与位置 | 先复核权限和结果，再按记录键恢复滚动与焦点。记录移出时回到有效页的列表入口，末页消失时回退到最后有效页，无结果时保留查询入口。 |

- 隐藏快捷入口后仍能查看和移除条件。仅隐藏排序列时，保留仍适用的排序，通过「排序」的悬停提示、读屏描述和菜单勾选说明当前值。列重排不改变数据顺序或扩大勾选范围。结果变化时按[本页选择与结果变化](../application-record-list/application-record-list.md#本页选择与结果变化)核对。
- 按用户、页面、角色和适用呈现校验偏好。取消恢复默认时沿用上次保存值。直达、重载与重新登录分别按允许的保存范围读取，不能从列偏好恢复临时查询或勾选。
- 撤权后清理受限字段的筛选、排序、列、选项及反馈，重新核对结果与汇总。返回历史页面也要复核。迟到的旧请求不得覆盖当前范围或恢复失效字段。

## 9. Row 3 / Feedback — 两个独立 Figma 组件

`84:3013 / 已筛选标签插槽` 是真正的 **SLOT**：28px 高、Gap **4px**、Padding 0、`clipsContent=false`。Slot 本身画板参考宽 128px，但内部 Tag 128px + Gap 4px + 清空按钮 40px 合计 **172px** 并向右延伸；实现不能强制把 Slot 截为 128px，须按真实条件自适应/可访问换行。

- **`84:2796 / 筛选标签`**：28px 高、Radius 8px、Padding 6px 8px、Gap 4px；背景为 `VariableID:11:138` 所代表的 **Primary 6% Solid**（Figma opacity=.06），无 Stroke/高光；标签文字为 Primary `VariableID:11:136`，12/16px。尾部 12×12px `icon/12/关闭` 的两条 Stroke 均为 Primary；真实字段和值由业务提供，不直接复制“筛选项：筛选内容”。
- **`84:3009 / 筛选标签重置按钮`**：40×28px、Radius 8px、Padding 6px 8px，Primary 6% Solid 背景和 12/16px Primary 文本 **「清空」**。这是独立的可操作胶囊，在全部 Tag 之后仅渲染一次；不能当作旧版无底「重置」链接，也不能让它隐形于 128px Slot 裁切。
- 标签反馈只有在 `appliedFilters` 非空且有对应真实业务权限时渲染；源组件 `标签开关` 的默认 `true` 只是设计预览。单个 Close 移除对应条件；「清空」清除全部已应用过滤条件，并同步 Trigger、合法页码和结果集。是否也清除关键词或 Sort 必须由业务另行规定；它不能替代 SearchField 自己的清除输入按钮。Figma Chip 与 Clear 均无原型行为连线，必须由应用提供真实动作。
- 200% Zoom/窄屏需要保留每条 Tag 的可访问全文、移除动作及唯一「清空」；允许完整控件换行/横向滚动，不固定标签数或照搬示例数量。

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
└─ visibleQuickFilterIds / max 4 / ordered / all visible
```

受控 Props 合同：

```text
visibleQuickFilterIds: string[]          # 0..4, ordered
onVisibleQuickFilterIdsChange(nextIds)   # nextIds length <= 4
```

该偏好只控制最多 4 个内联 Quick Filter 字段及其顺序，不复制真实 `filters/sort` 查询状态。全部 ID 直接渲染；QueryToolbar **不持有额外快捷字段展开状态**，也不提供 `showMore/expanded` 类 Props。`更多筛选` 是独立入口，不是上述 `expanded`。自定义面板阻止第 5 个字段加入并给出反馈。**固定 Sort 不可隐藏**；`更多筛选`/`自定义筛选` 的显隐由真实页面能力决定，不再把旧「详细筛选」视为固定无条件元素。

页面模式状态：

```text
PageState.pageMode
```

最后一项由普通模式 QueryToolbar 右侧的 Page Mode Switch 更新；在 SPLIT 中则由左侧 Locator 标题行 的同类控件更新。本组件只接收并上报该根状态，不维护第二份。

---

## 11. 响应式

- 最低支持 1024px，验收 200% zoom；
- Row 2 空间不足时允许查询组换行；
- Presentation Settings 保持可访问；
- Quick Filters → More（conditional）→ Custom（conditional）→ Search → Sort → 列表工具 的相对顺序在换行后仍保持；
- 固定 Sort 始终保持可达；启用的 `更多筛选`、`自定义筛选` 与其它获授权筛选动作也应在换行或低宽度下可达，不能无条件隐藏已开启的业务入口；
- 能力不得因换行或折叠丢失；
- Row 1 / Row 3 没有内容时必须完全收起。

---

## 12. Accessibility

- Search 使用 `role=search` 或等价语义；
- Filter Trigger 有可访问名称和 active/open 状态；
- Business View Tabs 支持键盘切换；
- Applied Filter Tag 的移除动作可命名；
- Custom Quick Filters 的 Icon-only Action 必须具有可访问名称，Hover 与 keyboard focus 都能显示“自定义筛选项” Tooltip；
- Detailed Filter 入口使用 `aria-haspopup="dialog"` 或等价语义，弹窗关闭后焦点返回入口；
- Settings 使用与当前 Presentation 对应的明确名称；
- 不通过颜色单独表达 active / selected。

---

## 13. 禁止事项

- 禁止在 Header Row 承载 Page Mode Switch；普通模式必须在 Body Right Actions 承载，SPLIT 必须在左侧 Locator 标题行 承载；
- 禁止把 Page Mode / View Mode / Presentation Settings 合并成泛化“视图”菜单；
- 禁止所有 Presentation 固定显示“视图设置”；
- 禁止 Search 默认逐字请求；
- 禁止 Search / Filters 进入 Shell；
- 禁止凭“更多”文字臆造旧版快捷筛选展开状态、隐藏已选 Quick Filter Trigger，或把 `更多筛选` 与 `自定义筛选` 两个独立显隐开关合并；
- 禁止隐藏、移动或重排 Sort；禁止把 Sort 纳入 Quick Filter 自定义范围；
- 禁止空 Row / 空 Action Slot 保留透明占位；
- 禁止消费 `--application-* / --ui-*`。

---

## 14. 验收

- [ ] 普通模式下 Page Mode Switch 位于 Body Right Actions，且与 Presentation Settings 独立；
- [ ] 查询区 Tabs 使用 pill，不影响二级导航 line、抽屉局部 Tabs 和工作台分类；
- [ ] 本组合 Row 2 的 Source 顺序为 [Context Summary → Divider] → 全部已选 Quick Filters（最多 4 个）→ 可选「更多」Trigger → 可选自定义筛选 Icon-only → Search → Sort；右侧模式入口和设置按钮独立受控；
- [ ] Sort 固定显示于右组搜索框后、模式切换前，不允许隐藏或重排；
- [ ] 现行自定义筛选按钮是 **36×32px** Secondary Icon-only Action，Tooltip / Accessible Name「自定义筛选项」；
- [ ] 获授权 `39:2626 / 更多`（66×32px）打开 `435:2401 / 更多筛选`；`39:2414 / 自定义筛选`（36×32px）只负责内联字段配置，二者不合并，也不生成旧隐藏快捷筛选展开态。Figma 点击连线尚未建立，运行时必须接入真实打开/关闭回调；
- [ ] 现行 `84:2803` 的完整三行 **108px**、Tab+Query **72px**、Query+Feedback **68px**、Query Only **32px**；Root Gap 8px，关闭的 Slot 不留透明占位或 Gap，仍在同一 List Surface；
- [ ] CARD 有真实 Business View 且无反馈时高 72px。无页签且无授权操作时整行及对应间距收起。
- [ ] LEDGER / BOARD 当前使用单行 32px Toolbar，未凭空生成 Business View Row；
- [ ] CARD / BOARD 的右侧顺序均为 Page Mode Dropdown → 对应 32×32px Presentation Settings；
- [ ] LEDGER / SPLIT 默认只有一行 32px QueryToolbar；Business View 缺失时不生成空 Row 1，且 Toolbar 与 Table 同处一个 List Surface；
- [ ] Presentation Settings 名称与当前 Presentation 一致；
- [ ] 无设置能力时无按钮和占位；
- [ ] Feedback 只在有筛选时出现；
- [ ] 1024px / 200% zoom 可访问；
- [ ] 不依赖外部实现即可确定结构与作用域。

---

## 14.1 最新 `84:2803 / 数据筛选搜索` 规范优先级（2026-12-25）

现行 Root 参考 1876×108px，宽度随内容区适配。`657:12771 / 视图与操作`、`39:1906 / Body`、`84:3013 / 已筛选标签插槽` 依次高 32、32、28px，行距 8px。首行关闭时保留独立的已筛选标签行。仅后一插槽在 Root 直接暴露，不能把内层属性挂到 Root。

## 14.2 Figma 六个显隐 Boolean + 根层与嵌套各一个真实 SLOT（Normative）

| Figma 属性 | 实际受控节点 | 生成条件与默认行为 |
| --- | --- | --- |
| `tab开关#576:6` (BOOLEAN) | `544:3503` 可见性，内容在 Tabs 内层 `Slot#576:5` | 真实多视图才启用 |
| `标签开关#247:17` + `已筛选标签插槽#84:30` (SLOT) | `84:3013`，28px，Tag gap 4px | 只有真实已应用条件时显示 Tag×N + 一个「清空」；否则收起行及 Gap。 |
| `更多筛选#248:0` | `39:2626`，66×32px「更多」Trigger | 有真实授权能力时打开独立 `435:2401 / 更多筛选`；行为及字段草稿由 `ApplicationMoreFiltersDialog` 唯一 Owner 持有，Figma Click 连线仍缺。 |
| `自定义筛选#248:1` | `39:2414`，36×32px Secondary Icon-only Button | 真实可配置快捷字段且有权限时显示，Accessible Name/Tooltip 完整。 |
| `内容模式切换#248:2` | `70:2661`，66×32px，示例「列表」 | 仅多模式业务开放时显示，Page Mode State 仍由宿主控制。 |
| `自定义列表#248:3` | `70:2662`，36×32px「设置」Icon-only Button | 仅存在当前 Presentation Settings 时显示；非 LIST 时须按实际类型切换。 |

六个 BOOLEAN 在 Figma Main Component 的 `defaultValue=true` **仅属于画板预览状态**，不授权创建不存在的业务动作。Figma 源节点 `657:12694 / 排序规则` 没有显隐 Boolean，运行时固定显示「排序」。`84:2803` 本体没有 Prototype Reaction；真实 Apply/Cancel/Reset、过滤数据请求、权限校验、键盘和焦点管理须由业务合同提供。

启用摘要时的 Row 2 左组：`39:2305 / 查询摘要`（220×32）→ `39:1913 / Divider`（1×20）→ 真实快捷字段 → `39:2626 / 更多`（66×32）→ `39:2414 / 自定义筛选`（36×32）。右组 `39:1944`：`657:12693 / 搜索`（240×32）→ `657:12694 / 排序`（运行时 66×32）→ `70:2661 / 模式`（列表 66×32）→ `70:2662 / 设置`（36×32）。示例字段、数量与 1876px 宽度不能硬编码。

## 14.3 「更多筛选」弹窗的唯一组合入口（2026-11-25）

- 当前源 `435:2401` 是 **400×244px / R20** 的独立「更多筛选」COMPONENT，Header **48px** + 双列 Grid Body **140px** + 复用 `354:2226` 的 Footer **56px**。弹窗字段是 `39:2328 / 快捷筛选` 的 INSTANCE（画板 2 列 3 行、183×32px、Gap 10px），**不是固定六个字段**。
- Footer 右侧**真正**使用 `操作按钮#354:3` SLOT，动作从左到右为「取消」（次要）、「清空」（次要）、「筛选」（主要），只通过该弹窗 Owner 处理 Draft；不能误把 `84:3009` 的 Feedback「清空」胶囊与弹窗内清空草稿混为一个立即生效的行为。
- 旧 `435:2339 / 内容插槽` 已删除；`435:2340 / Frame 1` 是 Root 直接 Grid FRAME（横向 FILL、纵向 HUG、12px Padding、无独立 Fill），内容仍无正式 SLOT Property；Root 已绑定导航背景。Figma Click→Open/Overlay 仍未建立。实际使用时必须可访问打开/关闭/回焦，Apply 成功后同步 Query、Filter Tags、Pagination。
- 精确尺寸、Theme、内边距、字段网格、关闭/取消/清空/筛选、响应式及已修复的 4px 高度差，全部参见唯一 Owner：`components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md`。QueryToolbar 只负责 `更多筛选#248:0` 可见性、入口位置与向上层传递状态，不复制弹窗内部组件。

## 15. Figma 台账组合校准

Figma LIST `1979:2`、SPLIT `1973:17259`、CARD `1998:164` 与 BOARD `1998:1087` 共同确认：普通 Page Mode 的 Toolbar 可在 Row 2 右侧承载 Page Mode Dropdown；CARD 可有条件显示 Business View Row，当前 BOARD 参考没有该行；SPLIT 不得复制根 Page Mode 入口。不同控制分别映射 `businessView`、`pageMode`、`dataPresentation`、`presentationSettingsByType`，不得共用状态。以上为自包含文字合同，不将 Figma 或项目代码作为运行时依赖。

当前条件高度按 14.1 装配。Search 位于右组首位，紧接固定 Sort；已选 Quick Filter 仍按业务上限最多 4 项直显；Figma 的「更多筛选」与「自定义筛选」是不同可见性开关，不能擅自推断旧快捷字段自动展开。

---

## 台账项目已验证的 Query Search / Filter 交互合同（2026-10）

- 台账可明确选择 `query-dialog` 搜索模式：**只读搜索入口 → 综合查询 Dialog → Apply**，而非在工具栏每次输入字符就过滤。只读入口点击、Enter 或 Space 打开查询弹窗；显示当前已应用关键词，支持 Clear。未选择该模式时继续使用 `inline-submit`。
- 综合查询 Dialog 分离编辑中 `draftKeyword / draftFilters` 与 `appliedKeyword / appliedFilters`；打开时从 applied 初始化 draft，按本组件的综合查询规则提交，Cancel 关闭不保存草稿，清空已应用条件需同步刷新当前结果。
- Business View 只在有多个业务视图时使用 32px pill 首行，Root Gap 8px；Query Row 按 [Context Summary → Divider] → Quick Filters → 可选「更多」 → 可选自定义筛选 → Search → Sort → 列表工具排列，右侧模式/展示设置按权限显示。Feedback 仅实际应用条件非空时插入 28px Slot（根 Gap 8px），内部 Tag Gap 4px + 独立「清空」胶囊。SPLIT 左右定位仍由独立 Owner 持有，不混用根 Page Mode；
- Quick Filter Trigger 固定显示字段名称，不由选项值覆盖；Custom Quick Filters 最多 4 个字段且全部直显；「更多」`39:2626` 已有新弹窗 `435:2401`，须使用独立多字段 Draft→Apply 合同而非展开旧 Quick Filter。每个 Trigger 32px 高、Radius 12px、真实选项菜单由 FilterMenu Owner 持有；Search 位于右组首位，紧接固定 Sort，不可隐藏。
- Applied Filter Feedback 使用可移除条件标签，单条移除 / Clear All 必须同步 applied 状态、字段 Trigger、统计、分页以及结果集。搜索触发器、弹窗、筛选菜单各自维护焦点与关闭恢复。
- SPLIT 左侧 Locator Search 不属于右侧此全局 QueryToolbar，左侧筛选仅作用左侧导航；右侧 Search / Filter 仅作用当前业务结果。
- `references/visual-assets/legacy-showcase/query-toolbar-default.png`、`query-toolbar-without-tabs.png`、`query-toolbar-selected-filters-dropdown.png` 只是旧 `2015:*` 场景的**离线历史参考**；目前完整 Toolbar 的 108px、分层 SLOT、六个显隐属性与 Tags/Clear 的实际几何只认现行 `84:2803` 与本 Owner，不得让旧截图反向覆盖。
- `references/visual-assets/legacy-showcase/query-toolbar-more-filters.png` 是旧版历史入口和反馈的视觉记录，其中自动展开隐藏快捷字段、隐藏 Sort 的机制均不属于现行事实。当前应使用独立的 `更多筛选`、`自定义筛选` Boolean 和真实字段状态，不把历史 Tooltip/弹窗描述当强制样式。



### GAP 2026-11-24 交互表面组合审查

本模块只决定 `[Context Summary → Divider] → Quick Filter → Detailed Filter → Custom → Search → Sort` 位置、条件行与查询数据。摘要可按 Figma `39:2305` 使用共享 Default 4% 单色填充加高光；SearchField 负责自身单色填充与 Focus Ring；ApplicationFilterMenu 负责 Quick Filter 的单色填充、打开/选中、箭头；各子组件均读取 `06-基础通用规范/07-交互表面/交互表面.md` 的唯一单色填充/高光合同。不得给完整 Toolbar Surface 添加一整层单色填充，也不能把应用筛选触发器的背景强加给普通 Select。应用 Theme 切换时，摘要/搜索/筛选跟随动态色标变化，原查询参数及分页保持不变。


### GAP 2026-11-24 快捷筛选组合强制分流

Query Toolbar Body 的每个 Inline Quick Filter 都使用 `ApplicationFilterMenu`，装配 `39:2328 / 快捷筛选` Trigger 与按业务选择的 `89:3754 / 选项卡常规` 四种菜单形态。字段名来自真实字段 Schema，不能复制“筛选名称”。默认/移入/点击/激活/已选择的实际视觉状态由组件 Owner 定义；Open 向上、已选关闭向下。普通 Foundation Select **仅用于表单和分页等对应场景**。页面不可自行把快捷筛选重绘成普通白底 Select、空白 Outline Button 或自定义 Segment Control。


### 2026-11-24 查询工具栏子组件样式禁止覆盖项

`QueryToolbar` 自身的 List Surface 可使用 Theme 内容背景，但**不得将该 Surface 的 `#FFFFFF` / 中性 Border 层复制到 SearchField 或快捷筛选 Trigger 上**。SearchField 默认/Hover 仅单色填充+高光、`stroke.visible=false`，Focus/有值画板为可见 Primary Inside Stroke + 2px outside 15% Ring（真正运行时按 Focus 决定）；快捷筛选五态 Stroke 全部隐藏。详细边框/背景顺序见 `07-交互表面`，具体状态语义见 SearchField 与 ApplicationFilterMenu 的 Owner。

快捷筛选不能因为基础 Select 默认自带边框而套用 `Foundation Select`；组合层只提供字段名、查询值、菜单数据与应用状态。主题色映射与背景高光由共享 Owner 解析，模块不添加 `:hover { border-color: primary }` 之类的第二层视觉规则。


### 2026-11-25 新版数据筛选搜索样式不可被历史记录覆盖

历史截图只说明业务场景。查询页签、筛选标签和工具按钮均按现行组件及各自 Owner 实现。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-module/application-query-toolbar](../../../references/visual-assets/application-module/application-query-toolbar/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。页面源只用于未冲突的空间及结构校准。
