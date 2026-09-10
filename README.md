# 平台建设规范文件

> SupervisionPlatform UI 框架规范文件包 v1.3.3

> 本包为正式规范交付物。只保留可维护、可引用、可直接参与页面生成的规范文件。  
> 仓库事实源：`songluo-ctyl/SupervisionPlatform`  
> 当前外层框架与导航组件校准基线：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`  
> 架构梳理日期：2026-08-11

## 1. 本版结构调整

### v1.3.3

依据 SupervisionPlatform `main@02395bdf18b3b14e39c51c2b6c33f4d04f94cbe1` 的“规范展示应用”同步工作台与台账规范（2026-09-10）：

- WORKBENCH 更新为 v1.4：`COMPOSITE / hybrid` 下登记默认、缺省和单条 3 种展示状态，补充标题/更新时间位置、共享 Tabs、指标内容变体、快捷操作管理和 4 类分析图表。
- LEDGER 更新为 v1.3：完整登记 LIST / CARD / SPLIT / BOARD / CALENDAR 的 16 个布局变体，页面结构菜单归入内容工具栏，分栏菜单位于左栏搜索行右侧；右侧业务视图、内容视图与设置分别管理。
- 补充分类分栏右侧统计与 5 类内容视图、列/密度设置、查询 Dialog、只读看板概览、年/月/日日历、共享详情与 URL 合同。
- 7 个台账业务 Tab 当前仅“暂无信息”，保留的布局配置与真实挂载状态分别说明，不计作已完成业务页面。
- 直接关联的总纲、布局与组件说明同步到已有文件；不新增文件、目录、Page Type CSS 或独立变体文档。
- 以下 v1.3.1/v1.3.2 段落是历史记录；WORKBENCH 控件和 LEDGER 页面结构以本次更新后的 Page Type 合同为准。权限、Intake 与全局视口合同继续保留。

### v1.3.2

v1.3.2 新增 **页面生成前置询问 / Page Generation Intake** 基础通用合同：

- 新增 `06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`；
- 规定所有业务页面在真正生成前先完成统一 Intake；
- Intake 分为 `Global Questions + Page Type Questions` 两层；
- Global Questions 负责角色/权限模式、角色是否可主动切换、默认输出格式等跨 Page Type 信息；
- 未指定输出格式时，默认输出独立 `.html` 文件，不额外询问；
- 具体 Page Type 的业务问题不进入全局合同，而由 `05-页面类型/<Page Type>/` 自己维护；
- 当前 WORKBENCH 已升级至 v1.3，并登记自己的生成前问题：Core Metrics、Pending 分类与角色权限、Quick Actions 与角色权限、Analysis 图表数量/类型/维度/指标，以及角色切换影响范围；
- Intake 只属于生成阶段元数据，不新增五层页面模型层级，也不自动成为运行时 DOM / URL / 数据字段；
- 生成前增加规范冲突检查：用户答案若超出现有组件/Page Type 规则，必须显式处理，不允许静默在业务 HTML 中发明正式规则。

本版不改变 v1.3.1 已确认的 WORKBENCH 结构合同，也不改变 v1.3.0 的全局视口适配规则。

### v1.3.1

v1.3.1 在 v1.3.0 的全局视口适配基础上，更新 `05-页面类型/01-工作台/工作台.md` 至 WORKBENCH v1.2。此次更新收紧 Hybrid 工作台的组件使用合同：Pending Type Switch 必须使用填满内容宽度且等分的 Toggle Group；Pending Record List 明确表头语义、最多 4 条和最右固定 Row Action，并继续引用正式 `application-record-list` 组件能力；Chart Header 在存在多个高频口径/类型时必须提供 Local Type Switch；Core Metrics 只允许最左侧 1–2 个指标使用受控业务色强化。全局 1920×1080 → 1024×576 视口适配规则保持不变。

### v1.3.0

v1.3.0 在 v1.2.0 的 Page Type / Page Layout 分层基础上，新增 **基础通用规范层**，首个正式规则为 `06-基础通用规范/01-视口适配/视口适配.md`。该规则把 1920×1080 → 1024×576 的桌面适配提升为所有 Shell、Component、Page Layout、Page Type 与 Embedded 共同遵守的全局合同。

本版视口适配核心变化：

- 正式参考设计尺寸登记为 `1920 × 1080`，正式最低支持尺寸登记为 `1024 × 576`；
- 新增 Standard / Condensed / Compact 三档桌面适配；
- Compact 条件为 `width <= 1180px` 或 `height <= 720px`；
- Compact Shell 使用 44 / 52 / 40px 三层导航，总高 136px；
- 禁止整页 `scale / zoom`，统一采用间距压缩、列数重排、局部横滚、辅助信息降级和 Canvas 纵向滚动；
- Meta / Body / Title 的 12 / 14 / 16px 可读性底线保持不变；
- Responsive Semantic Token 进入 `01-设计Token.css`，具体响应实现继续由 Shell / Layout / Component Owner 各自维护；
- 业务页面不得建立第二套全局 breakpoint、Shell 尺寸、页面 gutter 或基础字号。

v1.2.0 已建立的 Page Type 规范文件层继续保持。Page Type 仍不建立独立 CSS，但允许用 MD 维护业务目的、可选 Page Layout、Page Type 特有约束与已确认的页面结构变体。

v1.1.0 已建立的基础规则继续保持：取消独立 `pageMode` 分类层，页面结构文件直接对应总纲中的 **Page Layout / 页面布局**；原有 Page Mode 内容迁移为对应布局内部的 `layoutVariant`。

## 2. 正式目录

```text
SupervisionPlatform_UI_Framework_v1.3.3_clean/
├─ README.md
├─ 00-应用UI框架总纲.md
├─ 01-设计Token.css
│
├─ 02-应用外层框架/
│  ├─ 应用外层框架.md
│  └─ 应用外层框架.css
│
├─ components/
│  ├─ README.md
│  ├─ 01-foundation/
│  │  └─ <component-id>/
│  │     ├─ <component-id>.md
│  │     └─ <component-id>.css
│  └─ 02-application-atomic/
│     └─ <component-id>/
│        ├─ <component-id>.md
│        └─ <component-id>.css
│
├─ 03-页面布局/
│  ├─ 01-列表布局/列表布局.md + .css
│  ├─ 02-卡片布局/卡片布局.md + .css
│  ├─ 03-分栏布局/分栏布局.md + .css
│  ├─ 04-看板布局/看板布局.md + .css
│  ├─ 05-日历布局/日历布局.md + .css
│  ├─ 06-独立详情布局/独立详情布局.md + .css
│  └─ 07-复合布局/复合布局.md + .css
│
├─ 04-集成模式/
│  ├─ Embedded.md
│  └─ Embedded.css
│
├─ 05-页面类型/
│  ├─ 01-工作台/
│  │  └─ 工作台.md
│  └─ 02-台账/
│     └─ 台账.md
│
└─ 06-基础通用规范/
   ├─ 01-视口适配/
   │  └─ 视口适配.md
   └─ 02-页面生成前置询问/
      └─ 页面生成前置询问.md
```

## 3. 各目录职责

| 位置 | 职责 |
| --- | --- |
| `00-应用UI框架总纲.md` | 三层架构、五层模型、Page Type / Page Layout 关系、命名、选型、生成与治理 |
| `01-设计Token.css` | 全包唯一视觉数值源；颜色、字体、间距、圆角、尺寸及 Shell/Layout 结构 Token |
| `02-应用外层框架/` | 顶部导航、应用一级导航、应用二级导航、内容背景区域的固定外层骨架 |
| `components/01-foundation/` | Foundation 基础组件；一个组件一个文件夹，一份 MD + 一份 CSS |
| `components/02-application-atomic/` | Application Atomic 原子组件；一个组件一个文件夹，一份 MD + 一份 CSS |
| `03-页面布局/` | 页面内容区的七种正式空间组织方式及其 Layout Variant |
| `04-集成模式/` | 外部系统、微前端、受控子应用的 Embedded 承载规则；不属于 Page Layout |
| `05-页面类型/` | Page Type 的业务目的、可选 Layout、类型特有内容/交互约束，以及该类型自己的生成前专属 Questions；只维护 MD，不建立 Page Type CSS |
| `06-基础通用规范/` | 跨 Shell / Component / Layout / Page Type 的基础合同；当前登记视口适配与页面生成前置询问，不建立集中式业务 CSS |

## 4. 页面类型与页面布局的关系

页面类型与页面布局是两个不同维度：

```text
Page Type = 业务目的
Page Layout = 空间结构
```

六种 Page Type：`WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL`。

七种 Page Layout：`LIST / CARD / SPLIT / BOARD / CALENDAR / DETAIL / COMPOSITE`。

它们不要求一一对应。例如 `MANAGEMENT` 可以使用 `LIST`、`CARD`、`SPLIT`、`BOARD` 或 `CALENDAR`；`WORKBENCH` 常用 `COMPOSITE`，但若业务本身就是日程工作台，也可以使用 `CALENDAR`。

当前 `WORKBENCH` 与 `LEDGER` 均有正式 Page Type 规范及专属 Questions：`05-页面类型/01-工作台/工作台.md`、`05-页面类型/02-台账/台账.md`。

| Page Type | 已登记结构 | 状态/变体边界 |
| --- | --- | --- |
| WORKBENCH | `COMPOSITE / hybrid` | `default / empty / single-record` 是展示状态，不是新 Layout Variant |
| LEDGER | 5 类 Layout / 16 个布局变体 | 页面结构、SPLIT 内容视图、业务 Tab 与显示设置各自独立；DETAIL 仅用于对象穿透 |

具体规则与当前演示限制直接维护在上述已有页面文件中。

## 5. 推荐读取与生成顺序

页面生成分为两个阶段。

### 5.1 Phase A：生成前需求采集

```text
识别业务目的
        ↓
确定 pageType
        ↓
06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md
        ↓
05-页面类型/<当前 Page Type>/ 对应 MD 中的专属 Questions
        ↓
规范冲突检查
        ↓
形成完整 generationIntake
```

如果当前上下文已经明确答案，不重复询问；如果 Page Type 尚未登记专属 Questions，只执行 Global Questions，不得借用其他 Page Type 的问题模板。

未指定输出格式时：

```text
outputFormat = HTML
```

默认直接生成独立 `.html` 文件。

### 5.2 Phase B：页面实现

Intake 完成后再进入正式实现读取链：

```text
00-应用UI框架总纲.md
        ↓
01-设计Token.css
        ↓
06-基础通用规范/01-视口适配/视口适配.md
        ↓
02-应用外层框架/应用外层框架.md + .css
        ↓
components/ 中被框架或布局明确引用的组件 MD + CSS
        ↓
03-页面布局/ 中按 pageLayout 选定的一份布局 MD + CSS
        ↓
05-页面类型/ 当前 Page Type MD 的实现规则
        ↓
若为外部承载，再读取 04-集成模式/Embedded.md + .css
        ↓
业务页面实现
```

生成实现时，不允许以仓库代码、常见后台模板或模型经验作为隐藏补充输入。仓库只用于规范文件的同步更新阶段。

## 6. 页面结构字段

正式结构字段只保留：

| 概念 | 字段 | 示例 |
| --- | --- | --- |
| 页面类型 | `pageType` | `LEDGER` |
| 页面布局 | `pageLayout` | `SPLIT` |
| 布局变体 | `layoutVariant` | `master-detail` |
| 业务视图 | `businessView` | `MY_RESPONSIBILITY` |
| 数据控制 | `dataControl` | `search + filters + sort + pagination` |
| 内容呈现 | `contentPresentation` | `DETAIL`（仅 SPLIT 右侧） |
| 集成模式 | `integrationMode` | `EMBEDDED`（仅需要外部承载时） |

不再使用 `pageMode` / `pageModeVariant`。

`generationIntake / roleMode / roles / defaultRole / roleSwitchable / outputFormat / pageTypeAnswers` 属于生成阶段元数据，不是五层页面模型的新字段层级。

## 7. 组件规则

- Foundation：58 个组件。
- Application Atomic：25 个组件。
- 合计：83 个组件文件夹 / 166 份组件规范文件。
- 每个组件目录只维护本组件的 MD 与 CSS。
- 组件 CSS 必须读取 `01-设计Token.css`，不得维护第二套全局颜色、字号、间距或圆角。
- 框架关键 Icon 使用组件 MD 中登记的固定内联 SVG 几何；生成器不得临时换用其他图标库、Emoji 或系统字体符号。

## 8. 外层框架与视口适配规则

外层框架固定管理：顶部导航 → 应用一级导航 → 应用二级导航 → Content Canvas。它不因 Page Type 或 Page Layout 改变。

页面标题、筛选、指标、列表、卡片、图表、表单、详情和业务动作全部在 Content Canvas 内完成。

全局桌面适配读取 `06-基础通用规范/01-视口适配/视口适配.md`：Standard 使用 52 / 64 / 48px Shell，Compact 使用 44 / 52 / 40px Shell；两种密度保持相同 DOM 和四层顺序。1024×576 是最低正式支持尺寸，允许 Content Canvas 纵向滚动，不要求与 1920×1080 保持相同首屏信息量。

## 9. 正式包不包含的内容

以下内容不属于规范交付物：

- HTML 预览、验证页和示例页；
- 临时 QA JSON；
- 机器生成的 component index / package manifest；
- 仓库现有 `application-template` 的复制或映射说明；
- 旧 `page-modes/` 目录及 `pageMode` 注册表。

需要验证视觉时，应基于正式 MD/CSS/Token 临时生成预览，验证完成后不回写到规范包。默认 HTML 是**生成输出格式**，并不意味着 HTML 示例进入正式规范目录。
