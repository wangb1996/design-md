---
component_id: application-data-display
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 数据展示容器 / ApplicationDataDisplay

> GAP Design Kit 584:3436 采用[内容模式与切换预览](../application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。按当前模式替换呈现主体。卡片和看板共用内容卡片，日历用日历卡片和星期头。 下文传统布局的冲突尺寸和位置仅用于旧版复现。

> L5 Data Presentation 的统一承载与复用层。

## 1. 支持的 Data Presentation

- `DataTable`
- `CardList`
- `KanbanBoard`
- `Calendar`
- `Chart`
- `Timeline`

同一业务数据在 LIST 与 SPLIT 右侧使用同一展示组件，不复制“分栏专用表格/卡片”。

## 2. Page Mode 默认映射

| Page Mode | 默认 Data Presentation |
| --- | --- |
| LIST | DataTable / structured list |
| CARD | CardList |
| BOARD | KanbanBoard |
| CALENDAR | Calendar |
| SPLIT | 由 Right Content View Mode 决定 |

## 3. 纯文档生成合同

DataTable / CardList / KanbanBoard / Calendar / Chart / Timeline 是数据展示语义，不要求生成器加载同名源码组件，也不要求仓库新增对应实现文件。生成器只根据本节与相应 Page Mode 文档完成结构、视觉和交互。

### 3.1 共享基线

- 展示主体使用白色 Surface；外层内容背景 Surface 不使用 Border，也不使用 Shadow；
- 主体与 Data Control 间距为 12px，Compact 为 8px；
- Loading 保持接近最终结构，Empty / Error 在主体区域内替换内容，不改变 Toolbar 位置；
- 展示切换保持同一 Result Set、查询条件、当前对象和可恢复滚动位置；
- Presentation Settings 只改变字段、密度和显示方式，不改变查询事实或 Page Mode。

### 3.2 DataTable / Structured List

- 使用单一 Table Surface，Header、Body、Pagination 属于同一视觉工作区；
- Header 高 36px，水平 padding 12px，14/20px 常规字重；Body Cell 使用 8px padding、14/20px 正文，行高由内容自然形成；
- Selection 列宽 42px，仅在真实支持批量操作时显示；
- 列顺序为 Selection（可选）→ Primary Identifier → Core Fields → Status / Owner / Time → Row Actions；
- 表格内部承担横向滚动，页面 Canvas 不被表格最小宽度撑开；
- Pagination 位于 Table Surface 底部；Footer 与 Table 连续排列，面板底部遵循[列表面板底部间距](../application-page-layout-container/application-page-layout-container.md#列表面板底部间距)，桌面分页控件高 32px；左侧表达显示范围与总数，右侧按 Page Size → Previous → Current → Next 排列；无真实分页时完全不渲染。
- Figma LIST `1979:99` 与 SPLIT `1973:17454` 共同校准 Header 36px、Selection 42px、两行主标识 Row 57px；57px 仅用于两行内容参考，其它 Row 仍按真实内容自适应。

### 3.3 CardList

- Figma `1998:164` 的 Ledger / CARD 使用一张白色、20px Radius、12px Padding 的连续 Card Surface；可选 Business View、QueryToolbar、Card Grid 与分页不得拆成多张外层卡片；
- Card Grid 标准 gap 12px；2186px 校准画板中的 2138px Grid 使用 5 个 418px 等宽列。418px 是桌面参考宽度，运行时使用 `repeat(auto-fit, minmax(min(100%, 418px), 1fr))`，空间不足时减少列数；
- Record Card 使用白色背景、1px `#DBD9CE` Border、12px Radius、12px Padding，桌面参考高度 195px、最小高度 180px；不得套用外层内容背景 Surface 的 20px Radius；
- 卡片内部纵向 gap 8px，固定顺序为 Title + Status → Primary Identifier → Secondary Meta → Divider Footer Values → Record Actions；缺失分区不留空位；
- Title 使用 16/20px Medium，Meta 使用 12/16px，Footer Primary Value 使用 14/20px Medium，Record Actions 使用 32px 控件并右对齐；Status Badge 高 20px、水平 Padding 8px、16px Radius，颜色按真实状态语义映射；
- Card 整体仅在真实存在“打开对象”语义时可点击，内部 Button / More / Checkbox 不触发整卡打开；
- 分页或 Load More 只能选择一种，且必须真实更新结果。

### 3.4 KanbanBoard

- Figma `1998:1087` 的 Ledger / BOARD 使用一张白色、20px Radius、12px Padding 的连续 Board Surface；当前参考从一行 32px QueryToolbar 直接进入 KanbanBoard，没有默认 Business View Row；
- Board 横向排列业务 Lane，Lane 与 Lane 内 Record Card 的标准 gap 均为 12px。2186px 校准画板使用 5 个 418px Lane；运行时使用 418px 参考列宽并由 Board Surface 横向滚动，不压缩字体或记录卡片；
- Lane 不渲染额外浅灰背景、Padding 或 20px 外框；它是透明纵向 Track，由 46px Lane Header、12px 间距和 Record Card 列组成；
- Lane Header 使用白色背景、1px Border、12px Radius、12px Padding，默认只显示 16/20px Medium 的 Lane Title；Count、Icon、Action 与 Collapse 仅在业务合同明确登记时出现；
- Record Card 与 CardList 复用同一 12px Radius、12px Padding、1px Border 和字段顺序，桌面参考尺寸 418×195px；不得为 BOARD 另造卡片视觉；
- 泳道代表真实业务状态、阶段或责任域，不把普通筛选结果伪装成泳道；
- 拖拽只有在业务明确允许状态迁移时出现，并保留权限、确认、必填和失败回滚。

### 3.5 Calendar

- 月视图使用 7 个等宽日期列；星期 Header 高 36px，日期格标准最小高度 96px、Compact 最小高度 72px；内容超出时在格内显示可访问的“更多”入口，不压扁文字；
- 周 / 日视图的时间列宽 56px，时间段行最小高度 48px；工作时间范围之外使用 Subtle Surface，但仍可读取；
- Calendar Header 按 Previous → Today → Next → Current Range Label → Month / Week / Day 排列；粒度切换不改变 Page Mode；
- Today、Selected、Disabled 除颜色外必须有文字或可访问状态；Event 至少显示标题和时间，支持键盘聚焦；
- Calendar Surface 自己处理必要的横向或纵向滚动。

### 3.6 Chart

- Chart 使用白色内容背景 Surface、20px Radius、16px padding；标准最小高度 280px，Compact 最小高度 240px；
- 标题 / 指标摘要位于左上，Legend 位于标题行右侧或图表上方；空间不足时 Legend 换行，不覆盖绘图区；
- 坐标轴、刻度和图例使用 12/16px，业务数值与正文不低于 14/20px；Grid 使用低强调 Border 色；
- 每个页面必须用文字登记指标、维度、Series 顺序、颜色映射、单位、Tooltip 字段和钻取行为；未登记时不得随机生成 Series 或调色板；
- Empty / Error 保持图表容器尺寸，避免页面跳动。

### 3.7 Timeline

- 默认使用垂直时间轴：左侧时间/日期，中央 1px 轨道与 8px 节点，右侧为事件内容；标准行间距 12px；
- 每个节点至少表达 actor / time / action / result-or-description；状态不能只依赖节点颜色；
- 同日多事件按时间升序，缺少精确时间时保持业务登记顺序；
- 内容较长时在当前节点内展开或进入详情，不把整个时间轴改造成独立卡片堆叠；
- 横向时间轴只有业务明确要求阶段对比时使用，并由页面登记阶段宽度与滚动方式。

## 4. Foundation Token 边界

ApplicationDataDisplay 以本文件的文字合同定义各 Presentation 的共享视觉和行为，不建立任何源码依赖。Foundation Primitive 只提供基础 Surface、文字、Border、Radius 和交互能力。

当容器自身需要 Surface / Empty / Error 承载时，可引用：

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle state area | `color.neutral.bg.3` | #F5F5F3 |
| Border Token（仅限 Table Divider / Record Card / Lane Header） | `color.neutral.bg.5` | #DBD9CE |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Accent / Focus | `color.primary` | #0071E3 |
| Standard internal gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

业务字段、具体列宽、Series、泳道名称和日历工作时间等必须由 Page Type / 业务文档登记；本文件已经提供默认结构与几何，未登记的业务事实仍作为 Spec Gap，不由生成器猜测。

CARD / BOARD 的 Figma 示例均使用相同资产记录卡片。示例中的资产名称、编码、项目、地址、状态、面积、金额及“操作按钮”不构成固定字段合同；生成时必须由当前页面登记的 Record Card Schema 替换。

## 5. Presentation Settings

用户可见设置名称必须具体：

| Data Presentation | 设置按钮 | 典型职责 |
| --- | --- | --- |
| DataTable / structured list | **列设置** | 列显隐、顺序、固定列、密度 |
| CardList | **卡片设置** | 卡片字段、摘要、密度 |
| KanbanBoard | **看板设置** | 泳道展示、卡片字段、密度 |
| Calendar | **日历设置** | 时间粒度、显示字段、周起始 |
| Chart | **图表设置** | 指标、维度、图例、展示项 |
| Timeline | **时间轴设置** | 时间字段、节点内容、密度 |

规则：

- 设置始终作用于当前 Data Presentation；
- 切换后按钮文案和设置面板同步更新；
- 各 Presentation 设置状态独立保存；
- 当前 Presentation 没有真实设置项时不渲染按钮且不留占位；
- 禁止统一显示“视图设置”。

设置入口使用 32px 高、12px 圆角的紧凑按钮。空间允许时可显示当前 Presentation 的具体名称与设置图标；Figma CARD `1998:164` 与 BOARD `1998:1087` 使用独立 32×32px Icon-only 入口，此时必须分别提供“卡片设置”“看板设置”的 `aria-label`、Tooltip 与 Accessible Name，不能沿用图层历史名称或泛化成“视图设置”。设置面板标准宽度 320–420px，字段按“显示内容 → 顺序/分组 → 密度”分区；Apply 提交当前 Presentation 的设置，Cancel 不保存草稿，Reset 只重置当前 Presentation。没有真实设置项时入口和占位全部不渲染。

## 6. SPLIT

```text
Right Content Controls
├─ View Mode Switch (optional)
└─ Presentation Settings Button (optional)
```

View Mode 只改变右侧 `dataPresentation`，不改变 `pageMode = SPLIT`、左侧 Locator、Business View 或查询条件。

View Mode 使用高 32px、圆角 12px 的文字下拉入口，显示当前 Presentation 名称与下拉指示；菜单只列出右侧真实支持的 DataTable / CardList / KanbanBoard / Calendar / Chart / Timeline 子集，当前项同时显示勾选和 selected/current 语义。它与右侧 Presentation Settings 相邻但不合并，且不得使用与根 Page Mode 相同的可访问名称。

## 7. 系统状态

必须支持：`Loading / Empty / Error / Partial Failure`，并读取 `../../../06-基础通用规范/03-系统状态页面/系统状态页面.md`。

## 8. 禁止事项

- 禁止 Data Display 拥有页面级 Search / Filters；
- 禁止 Presentation Settings 修改查询事实或 Page Mode；
- 禁止切换展示时无理由重置当前对象或来源滚动；
- 禁止用 `--application-* / --ui-*` 作为 Normative Token；
- 禁止生成器以外部 UI Framework 默认样式覆盖本文件的文字生成合同。
