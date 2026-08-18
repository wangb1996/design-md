# SupervisionPlatform UI 规范文件包

当前规范基线：**应用 UI 框架总纲 v1.4.2**  
对齐依据：**UI 全局设计规范 v1.6（2026-08-13）**

本仓库用于维护 PC 端业务应用的 UI 架构、Design Token、Shell、页面模式、Page Type、基础通用规范与可复用组件合同。

---

## 1. 核心认知模型

应用分为三层：

```text
Application
├─ Shell
├─ Canvas
└─ Overlay
```

Canvas 内采用五层模型：

```text
L1 Page Type
L2 Page Mode
L3 Business View
L4 Data Control
L5 Data Presentation
```

### Page Type

固定六类：

`WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL`

### Page Mode

固定五种：

`LIST / CARD / SPLIT / BOARD / CALENDAR`

> `DETAIL` 与 `COMPOSITE` 不再是 Page Mode。仓库仍保留其现有物理布局目录作为特殊结构资产，避免破坏性迁移。

### 页面结构字段

新页面统一使用：

```text
pageType
pageMode
businessView
dataControl
dataPresentation
integrationMode   # 需要外部集成时
```

不得再把 `pageLayout` 当作五层模型 L2 字段；历史文档中的 Page Layout 只作为“物理布局实现资产”的目录术语。

---

## 2. 仓库目录

```text
00-应用UI框架总纲.md
01-设计Token.css
02-应用外层框架/
03-页面布局/
  01-列表布局/
  02-卡片布局/
  03-分栏布局/
  04-看板布局/
  05-日历布局/
  06-独立详情布局/     # 特殊结构资产，非 Page Mode
  07-复合布局/         # 特殊结构资产，非 Page Mode
04-集成模式/
05-页面类型/
  01-工作台/
  02-台账/
  03-管理页面/
  04-分析页面/
  05-报表页面/
  06-详情页面/
06-基础通用规范/
  01-视口适配/
  02-页面生成前置询问/
  03-系统状态页面/
  04-验收与治理/
components/
  01-foundation/
  02-application-atomic/
  03-application-module/
```

目录编号用于仓库组织，不表示 Page Type 枚举顺序。

---

## 3. 页面模式与物理布局映射

| Page Mode | 物理目录 |
| --- | --- |
| LIST | `03-页面布局/01-列表布局/` |
| CARD | `03-页面布局/02-卡片布局/` |
| SPLIT | `03-页面布局/03-分栏布局/` |
| BOARD | `03-页面布局/04-看板布局/` |
| CALENDAR | `03-页面布局/05-日历布局/` |

`03-页面布局/06-独立详情布局/` 由 `DETAIL` Page Type 的独立路由使用。  
`03-页面布局/07-复合布局/` 可供工作台、分析、报表等复杂组合页面复用。

---

## 4. Canvas 标准区域

```text
Canvas
├─ Context Area
├─ Metrics（optional）
├─ Data Control
└─ Data Display / Page Mode Surface
```

对应核心组件：

- Context Area：`components/03-application-module/application-page-header/`
- Data Control：`components/03-application-module/application-query-toolbar/`
- PageLayoutContainer：`components/03-application-module/application-page-layout-container/`
- DataDisplay：`components/03-application-module/application-data-display/`
- Detail Drawer：`components/03-application-module/application-detail-drawer/`

---

## 5. Page Mode、Data Control 与展示设置

### Page Mode

Page Mode Switch 是页面级全局控制，统一放在 `ApplicationPageHeader / Context Area` 右侧、页面动作组之后。

规则：

- 只在页面真实开放两个及以上 Page Mode 时出现；
- LIST / CARD / SPLIT / BOARD / CALENDAR 下保持同一物理位置；
- 当前模式必须有明确 Selected / Current 状态；
- 页面只开放一种模式时不渲染且不留空位；
- 不在 Data Control、SPLIT Left Sidebar 或 Right Content 重复渲染第二组 Page Mode Switch。

### Data Control

`ApplicationQueryToolbar` 采用三行结构：

1. Business View Tabs；
2. Result Summary ｜ Search + Common Filters + More ｜ Sort + 当前 Presentation 的专属设置；
3. Applied Filter Tags（有已应用筛选时出现）。

搜索默认通过 Enter 或明确搜索动作提交，不采用逐字实时请求。

### Presentation-specific Settings

用户可见设置按钮必须随当前 Data Presentation 变化：

- `DataTable / list` → **列设置**；
- `CardList` → **卡片设置**；
- `KanbanBoard` → **看板设置**；
- `Calendar` → **日历设置**；
- `Chart` → **图表设置**；
- `Timeline` → **时间轴设置**。

当前 Presentation 没有真实可配置项时，设置按钮不渲染且不留空位。各 Presentation 的设置状态独立保存，不互相污染。

---

## 6. SPLIT

`03-页面布局/03-分栏布局/分栏布局.md` 是当前唯一 SPLIT Markdown 规范入口。

标准结构：

```text
Context Area
└─ Right
   ├─ Page Actions
   └─ Page Mode Switch (optional, page-global)

Data Control
└─ Business View / Search / Filters / Sort

Split Surface
├─ Left Sidebar
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings Button (optional)
   └─ Data Display / Work Surface
```

核心边界：

- Page Mode Switch 固定在 Context Area，不进入左右分栏；
- Left Sidebar 只负责目录与定位；
- Right Content 的 View Mode 只修改 `dataPresentation`，不会退出 SPLIT；
- Content Tabs 只有真实 Tab 项时才渲染；没有 Tabs 时不保留空 Tab 行、Divider、固定高度或额外 gap；
- 右侧展示为列表时显示“列设置”，卡片显示“卡片设置”，看板显示“看板设置”，其它展示同理；
- 当右侧没有 Tabs、View Mode 或 Presentation Settings 时，Data Display 直接成为 Right Content 的首个内容区域。

详细规则见：

`03-页面布局/03-分栏布局/分栏布局.md`

---

## 7. Context Area 与 Metrics

Context Area 负责页面标题、数据状态/刷新、页面级动作，以及页面开放多个 Page Mode 时的全局 Page Mode Switch。

搜索、筛选、排序、SPLIT View Mode 和 Presentation Settings 不放在 Header。

Metrics 默认只读、整卡不可点击、`cursor: default`。统一 numeric / icon / primary-secondary / status / progress 五类语义；同一区域建议 4–6 张且等高。

---

## 8. 详情

Drawer 与独立详情页共享同一业务详情内容：

- Drawer 建议宽度 680px；
- Bottom Actions 固定；
- Drawer 使用“关闭”，独立页面使用“返回”；
- 深链接只指向独立详情页；
- 返回来源页恢复筛选、分页、Page Mode、当前对象和滚动位置。

详见 `application-detail-drawer.md` 与 `05-页面类型/06-详情页面/详情页面.md`。

---

## 9. 系统状态与验收

系统状态统一见：

`06-基础通用规范/03-系统状态页面/系统状态页面.md`

最低支持宽度：**1024px**。评审必须额外覆盖浏览器 **200% 缩放**，并检查控制折叠、表格列优先级、Drawer/Dialog 有效视口、权限/错误/空状态以及 Page Mode 状态保持。

完整门禁与治理见：

`06-基础通用规范/04-验收与治理/验收与治理.md`

---

## 10. 页面生成前置询问

生成页面前继续遵循 `06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`：先确认跨页面共性信息，再读取具体 Page Type 的专属规则。

未指定输出格式时，继续采用仓库既有默认输出约定。

---

## 11. 本轮暂不纳入

以下能力此次不调整，保留现有仓库状态：

- AttachmentManager；
- ImportComponent / DataImporter；
- Reference / Mapping / Copy 业务对象操作规范；
- 设计叙事准则。

---

## 12. 变更摘要 · 2026-08-18

- 恢复 `pageMode` 为五层模型 L2；
- 固定五种 Page Mode；
- DETAIL / COMPOSITE 降为特殊物理结构资产；
- 补齐 MANAGEMENT / ANALYSIS / REPORT / DETAIL Page Type 文档；
- Page Mode Switch 收口到 Context Area 页面动作组右侧；
- Data Control 收口为 Business View / Search / Filters / Sort / Presentation-specific Settings；
- SPLIT 左侧只负责 Locator，右侧只负责 Content / View Mode / Presentation Settings / Data Display；
- `03-页面布局/03-分栏布局/` 的 Markdown 合并为单一 `分栏布局.md` 规范入口；
- Content Tabs 改为按需渲染，无真实 Tabs 时不留空位；
- 展示设置按钮按 Data Presentation 显示“列设置 / 卡片设置 / 看板设置 / 日历设置 / 图表设置 / 时间轴设置”；
- Context Area、Metrics、详情复用规则收口；
- 新增系统状态页面与验收治理规范；
- 去除 README 中已失效的 SPLIT 补充文档链接和旧 Page Mode 位置描述。
