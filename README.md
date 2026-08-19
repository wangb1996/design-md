# design-md v2.0 UI 生成规范包

当前目标版本：**v2.0.0-draft**  
生成期最高合同：`GENERATIVE-SPEC.md`

本仓库用于维护可独立读取、可独立生成的 PC 端业务应用 UI 规范。正式生成只依赖仓库中的 Normative Markdown，不需要读取外部源码、外部仓库或第三方 UI Framework 默认实现。

---

## 1. v2.0 核心原则

```text
design-md Normative Markdown
        ↓
Any Generator / Any Person
        ↓
HTML / CSS / React / Vue / Prototype
```

规则：

- Markdown 是规范事实源；
- CSS / HTML / framework code 都是派生产物；
- 规范缺失时登记 Spec Gap，不由生成器猜测；
- 基础 Token 只保存跨组件稳定复用的最小视觉尺度；
- Shell、Component、Layout 的专用几何由各自 Owner 文档维护。

---

## 2. 仓库目录

```text
GENERATIVE-SPEC.md          # 生成执行合同
00-应用UI框架总纲.md        # 架构与五层模型
01-设计Token.md             # Foundation Token 唯一事实源
01-设计Token.css            # Foundation Token 派生 CSS 镜像，非规范源
02-应用外层框架/
03-页面布局/
  01-列表布局/
  02-卡片布局/
  03-分栏布局/
  04-看板布局/
  05-日历布局/
  06-独立详情布局/          # 特殊结构资产，非 Page Mode
  07-复合布局/              # 特殊结构资产，非 Page Mode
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

---

## 3. Foundation Token

`01-设计Token.md` 只维护：

```text
Typography
Spacing
Radius
Color Primitive
```

不在 Token 文件中维护：

- Shell / Navigation 尺寸；
- Drawer / Dialog / Toolbar / Table / Metrics 等组件几何；
- Page Mode / Layout 几何；
- Theme / Responsive / State 规则；
- Legacy / Compatibility alias。

规范引用基础值时使用：

```text
space.3 (12px)
radius.12 (12px)
font.size.14 (14px)
```

不要求使用者解析 CSS `var(...)` 链才能获得最终值。

---

## 4. 核心认知模型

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

`DETAIL` 与 `COMPOSITE` 不是 Page Mode；现有对应目录作为特殊物理结构资产保留。

### 页面状态字段

```text
pageType
pageMode
businessView
dataControl
dataPresentation
integrationMode   # 仅在需要集成承载时
```

不得把 `pageLayout` 作为五层模型 L2 字段。

---

## 5. 页面模式与物理结构映射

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

## 6. Canvas 标准区域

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

## 7. Page Mode、Data Control 与展示设置

### Page Mode

Page Mode Switch 是页面级全局控制，统一放在 `ApplicationPageHeader / Context Area` 右侧、页面动作组之后。

- 只在页面开放两个及以上 Page Mode 时出现；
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

- `DataTable / list` → **列设置**；
- `CardList` → **卡片设置**；
- `KanbanBoard` → **看板设置**；
- `Calendar` → **日历设置**；
- `Chart` → **图表设置**；
- `Timeline` → **时间轴设置**。

当前 Presentation 没有真实可配置项时，设置按钮不渲染且不留空位。各 Presentation 的设置状态独立保存。

---

## 8. SPLIT

`03-页面布局/03-分栏布局/分栏布局.md` 是 SPLIT 唯一 Markdown 规范入口。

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

- Page Mode Switch 固定在 Context Area；
- Left Sidebar 只负责目录与定位；
- Right Content 的 View Mode 只修改 `dataPresentation`；
- Content Tabs 没有真实 Tab 时不保留空行、Divider、固定高度或额外 gap；
- Presentation Settings 随当前 Data Presentation 切换；
- 当右侧没有 Tabs、View Mode 或 Presentation Settings 时，Data Display 直接成为首个内容区域。

---

## 9. Context Area、Metrics 与详情

Context Area 负责页面标题、数据状态/刷新、页面级动作，以及页面开放多个 Page Mode 时的全局 Page Mode Switch。

Metrics 默认只读、整卡不可点击、`cursor: default`；同一区域建议 4–6 张且等高。

Drawer 与独立详情页共享同一业务详情内容：

- Drawer 建议宽度 680px；
- Bottom Actions 固定；
- Drawer 使用“关闭”，独立页面使用“返回”；
- 深链接只指向独立详情页；
- 返回来源页恢复筛选、分页、Page Mode、当前对象和滚动位置。

---

## 10. 系统状态与验收

最低支持宽度：**1024px**。评审必须覆盖浏览器 **200% 缩放**。

完整规则见：

- `06-基础通用规范/03-系统状态页面/系统状态页面.md`
- `06-基础通用规范/04-验收与治理/验收与治理.md`

---

## 11. 页面生成前置询问

生成页面前读取：

`06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`

先确认跨页面共性信息，再读取具体 Page Type 的专属规则。

---

## 12. v2.0 Ready 标准

一份文件只有满足以下要求，才可标记为 v2.0 Ready：

- 文档自身足以理解并生成；
- 不包含外部 repository / commit / Catalog / source path 等生成提示；
- 基础值引用 `01-设计Token.md`；
- 组件、Shell、Layout 的专用几何由自身 Owner 持有；
- 不依赖 CSS 变量链才能知道最终设计值；
- 状态、响应式、A11y 和验收要求明确；
- 同一事实只有一个 Owner。
