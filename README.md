# 平台建设规范文件

> SupervisionPlatform UI 框架规范文件包 v1.3.3

> 本包为正式规范交付物。只保留可维护、可引用、可直接参与页面生成的规范文件。  
> 仓库事实源：`songluo-ctyl/SupervisionPlatform`  
> 当前外层框架与导航组件校准基线：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`  
> 架构梳理日期：2026-08-11

## 1. 本版结构调整

### v1.3.3

本版在现有 Page Type / Page Layout / 视口适配 / 页面生成前置询问体系上，进一步明确**页面生成设计原则**：

- 新增 `06-基础通用规范/03-页面生成设计原则/页面生成设计原则.md`；
- 页面规则区分为“核心约束、推荐做法、可选表达、禁止项”；
- Token、Shell、响应式、权限语义、Page Type / Page Layout 身份和正式组件核心行为继续保持稳定；
- 同类页面不要求逐像素复制同一构图，可以根据业务重点、数据量、文字长度和可用空间选择不同的合法表达；
- 用户未指定的表现层细节不再默认阻断生成，可由生成器在正式组件与规范能力范围内合理决定；
- WORKBENCH 更新至 v1.4：Core Metrics、Pending、Quick Actions、Analysis 保留核心业务语义，同时允许多种正式构图、控件表达和语义正确的图表选择；
- 页面生成前置询问更新至 v1.1，将问题区分为 Business Required 与 Design Decisions；
- 未指定输出格式时继续默认输出独立 `.html` 文件。

### v1.3.2

新增 `06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`，建立 Global Questions + Page Type Questions 两层生成前需求采集；默认输出 HTML；WORKBENCH 登记自己的业务问题。

### v1.3.1

更新 WORKBENCH 组件使用与 Chart Local Type Control 规则，明确 Record List、Pending、Quick Actions 与 Core Metrics 的基础合同。

### v1.3.0

新增 `06-基础通用规范/01-视口适配/视口适配.md`，建立 1920×1080 → 1024×576 的统一桌面响应式合同。

### v1.2.0

建立 Page Type 规范层，并正式登记首个 WORKBENCH。

### v1.1.0

取消独立 `pageMode` 分类层，正式采用 Page Type / Page Layout / Layout Variant 模型。

---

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
│  ├─ 01-列表布局/
│  ├─ 02-卡片布局/
│  ├─ 03-分栏布局/
│  ├─ 04-看板布局/
│  ├─ 05-日历布局/
│  ├─ 06-独立详情布局/
│  └─ 07-复合布局/
│
├─ 04-集成模式/
│  ├─ Embedded.md
│  └─ Embedded.css
│
├─ 05-页面类型/
│  └─ 01-工作台/
│     └─ 工作台.md
│
└─ 06-基础通用规范/
   ├─ 01-视口适配/
   │  └─ 视口适配.md
   ├─ 02-页面生成前置询问/
   │  └─ 页面生成前置询问.md
   └─ 03-页面生成设计原则/
      └─ 页面生成设计原则.md
```

---

## 3. 各目录职责

| 位置 | 职责 |
| --- | --- |
| `00-应用UI框架总纲.md` | 三层架构、五层模型、Page Type / Page Layout、命名、选型、生成与治理 |
| `01-设计Token.css` | 全包唯一视觉数值源 |
| `02-应用外层框架/` | 顶部导航、应用一级导航、应用二级导航、Content Canvas 外层骨架 |
| `components/` | Foundation 与 Application Atomic 正式组件能力 |
| `03-页面布局/` | 七种正式 Page Layout 及其 Layout Variant |
| `04-集成模式/` | Embedded 承载规则 |
| `05-页面类型/` | Page Type 的业务目的、类型特有规则、Business Required 与 Design Decisions |
| `06-基础通用规范/` | 跨 Shell / Component / Layout / Page Type 的视口、生成前询问与页面生成设计合同 |

---

## 4. 页面类型与页面布局

```text
Page Type = 业务目的
Page Layout = 空间结构
```

六种 Page Type：

```text
WORKBENCH
MANAGEMENT
LEDGER
ANALYSIS
REPORT
DETAIL
```

七种 Page Layout：

```text
LIST
CARD
SPLIT
BOARD
CALENDAR
DETAIL
COMPOSITE
```

Page Type 与 Page Layout 不要求一一对应。

当前 WORKBENCH 的第一种正式结构：

```text
pageType = WORKBENCH
pageLayout = COMPOSITE
layoutVariant = hybrid
```

---

## 5. 推荐读取与生成顺序

### 5.1 Phase A：生成前需求采集

```text
识别业务目的
        ↓
确定 pageType
        ↓
06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md
        ↓
05-页面类型/<当前 Page Type>/ 对应 MD
        ↓
确认 Business Required
        ↓
形成 generationIntake
```

已知信息不重复询问。真正影响权限、业务语义和关键数据口径的问题需要明确；未指定的表现层细节可以进入后续设计决策。

未指定输出格式时：

```text
outputFormat = HTML
```

### 5.2 Phase B：页面设计与实现

```text
00-应用UI框架总纲.md
        ↓
01-设计Token.css
        ↓
06-基础通用规范/01-视口适配/视口适配.md
        ↓
06-基础通用规范/03-页面生成设计原则/页面生成设计原则.md
        ↓
02-应用外层框架/应用外层框架.md + .css
        ↓
components/ 中实际使用的组件 MD + CSS
        ↓
03-页面布局/ 中选定的 Layout MD + CSS
        ↓
05-页面类型/ 当前 Page Type MD
        ↓
若需要外部承载，再读取 04-集成模式/Embedded.md + .css
        ↓
业务页面实现
```

页面生成不要求机械复制已有示例。已有正式规则负责限制系统边界；在多个合法方案中，可根据当前业务内容选择更合适的构图与组件表达。

---

## 6. 页面结构字段

正式结构字段：

| 概念 | 字段 | 示例 |
| --- | --- | --- |
| 页面类型 | `pageType` | `LEDGER` |
| 页面布局 | `pageLayout` | `SPLIT` |
| 布局变体 | `layoutVariant` | `master-detail` |
| 业务视图 | `businessView` | `MY_RESPONSIBILITY` |
| 数据控制 | `dataControl` | `search + filters + sort + pagination` |
| 内容呈现 | `contentPresentation` | `DETAIL` |
| 集成模式 | `integrationMode` | `EMBEDDED` |

不使用 `pageMode / pageModeVariant`。

`generationIntake / roleMode / roles / defaultRole / roleSwitchable / outputFormat / pageTypeAnswers` 属于生成阶段元数据，不新增五层页面模型。

---

## 7. 设计生成原则

页面生成遵循：

```text
核心约束
→ 保持系统和业务准确

推荐做法
→ 作为常用默认

可选表达
→ 根据实际业务与空间选择

禁止项
→ 不允许突破
```

稳定内容包括：

- Token；
- Shell；
- Typography / Spacing / Radius 体系；
- 权限语义；
- 响应式；
- Page Type / Page Layout 身份；
- 正式组件核心交互。

允许根据页面实际情况调整：

- Region 比例；
- Grid 列组合；
- 信息密度；
- 合理的强调方法；
- 语义正确的 Chart Type；
- 局部控件的等价正式表达；
- 卡片 Span 与内容组合。

---

## 8. 组件规则

- Foundation：58 个组件；
- Application Atomic：25 个组件；
- 合计：83 个组件文件夹 / 166 份组件规范文件；
- 每个组件目录只维护本组件的 MD 与 CSS；
- 组件 CSS 必须读取 `01-设计Token.css`；
- 框架关键 Icon 使用组件 MD 中登记的固定 SVG 几何；
- 当多个正式组件都能表达同一局部业务语义时，可以根据选项数量、文字长度、操作频率与可用空间选择最适合的一个。

---

## 9. 外层框架与视口适配

外层框架固定：

```text
顶部导航
→ 应用一级导航
→ 应用二级导航
→ Content Canvas
```

全局桌面适配继续读取 `06-基础通用规范/01-视口适配/视口适配.md`：

- 参考设计：1920×1080；
- 最低正式支持：1024×576；
- Standard：52 / 64 / 48px Shell；
- Compact：44 / 52 / 40px Shell；
- 禁止整页 `scale / zoom`；
- Content Canvas 是页面主纵向 Scroll Owner。

页面构图允许变化，但不得突破这些基础合同。

---

## 10. 正式包不包含的内容

以下内容不属于规范交付物：

- HTML 预览、验证页和示例页；
- 临时 QA JSON；
- 机器生成的 component index / package manifest；
- 仓库现有 `application-template` 的复制或映射说明；
- 旧 `page-modes/` 目录及 `pageMode` 注册表。

需要验证视觉时，应基于正式 MD / CSS / Token 临时生成页面，验证产物默认不回写规范包。
