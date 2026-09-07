# design-md v2.0 UI 生成规范包

当前目标版本：**v2.0.0-draft**  
生成期最高合同：`GENERATIVE-SPEC.md`

本仓库用于维护可独立读取、可独立生成的 PC 端业务应用 UI 规范。正式生成只依赖本仓库 Normative Markdown，不需要读取外部源码、外部仓库或第三方 UI Framework 默认实现。

---

## 1. v2.0 核心原则

```text
design-md Normative Markdown
        ↓
Any Generator / Any Person
        ↓
HTML / CSS / React / Vue / Prototype
```

- Markdown 是规范事实源；
- CSS / HTML / framework code 是派生产物；
- 规范缺失时登记 Spec Gap，不由生成器猜测；
- Foundation Token 只保存跨组件稳定复用的最小视觉尺度；
- Shell、Component、Page Mode 的专用几何由各自 Owner 文档维护；
- Icon / Asset 必须在本仓库拥有 deterministic geometry / fallback；
- Page Mode 是页面级状态，但 Page Mode Switch 的物理位置由 Page Type + Page Mode 组合决定。

---

## 2. 仓库目录

```text
GENERATIVE-SPEC.md          # 生成执行合同
00-应用UI框架总纲.md        # 架构与五层模型
01-设计Token.md             # Foundation Token 唯一事实源
01-设计Token.css            # 派生 CSS 镜像，非规范源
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
  05-图标与视觉资产/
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

不维护：

```text
Shell / Navigation geometry
Drawer / Dialog / Toolbar / Table / Metrics geometry
Page Mode / Layout geometry
Theme / Responsive / State composition
Icon geometry
Legacy / Compatibility alias
```

规范引用基础值：

```text
space.3 (12px)
radius.12 (12px)
font.size.14 (14px)
color.neutral.bg.1 (#FFFFFF)
```

---

## 4. Icon / Asset

全局 Icon 与资产 fallback 读取：

`06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

基础线性 Icon 合同：

```text
viewBox       = 0 0 24 24
fill          = none
stroke        = currentColor
strokeWidth   = 2
strokeLinecap = round
strokeLinejoin= round
```

本仓库已登记 Search / Close / Add / More / Chevron / Check / Refresh / Settings / Filter / Sort / User / Users / Calendar / List / Grid / Board / Chart / Report / Folder / Building / Clock / View / Edit / Download 等核心 SVG Geometry。

规则：

- 不以外部 Icon Library 作为生成依赖；
- 不用 Emoji / Unicode 字符替代正式 Icon；
- Secondary Business Tab 必须提供可解析 `iconId`；
- Brand / Avatar 缺失时使用 deterministic fallback；
- 新 Icon 没有 geometry 时属于 Spec Gap。

---

## 5. 核心模型

```text
Application
├─ Shell
├─ Canvas
└─ Overlay
```

Canvas 五层：

```text
L1 Page Type
L2 Page Mode
L3 Business View
L4 Data Control
L5 Data Presentation
```

### Page Type

```text
WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL
```

### Page Mode

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

`DETAIL` 与 `COMPOSITE` 不是 Page Mode。

### Runtime Fields

```text
pageType
pageMode
businessView
dataControl
dataPresentation
integrationMode   # only when required
```

禁止把 `pageLayout` 恢复为 L2 字段。`layoutVariant / structureVariant` 只能作为 Owner-local 物理结构描述。

---

## 6. Shell

### Standard Shell

```text
Top User Bar                  52px
Application Primary Nav       56px
Application Secondary Nav     48px
Total                        156px
```

### Basic Shell

```text
Application Primary Nav       56px
Application Secondary Nav     48px
Total                        104px
```

Basic 不渲染 Top User Bar，其账号 / 显示模式等 Shell Utility 可以放到 Secondary Navigation trailing utility cluster。

Application Primary Navigation 当前身份合同：

```text
32×32px Application Logo + Application Title
```

不生成 Title 下辅助 Description。

Secondary Business Tabs 全部使用：

```text
16px Icon + Visible Label
```

每个 Business Tab 还必须登记可由本仓库解析的 `iconId`。可选 Navigation Settings 支持调整 Business Tab 显示与顺序，并至少保留 1 个可见 Tab。

---

## 7. Page Mode 与物理入口

Page Mode Switch 修改：

```text
PageState.pageMode
```

但不固定属于 Context Area。

当前标准：

```text
LIST
→ List Toolbar / List Header 右侧

CARD
→ Card Surface Toolbar 右侧

SPLIT
→ Left Sidebar / Navigation Header 右侧

BOARD
→ Board Surface Toolbar 右侧

CALENDAR
→ Calendar Surface Toolbar 右侧
```

规则：

- 页面只开放一种模式时不渲染、不占位；
- 同一时刻最多一组 Page Mode Switch；
- PageHeader 不固定拥有 Page Mode；
- SPLIT Right Content 不出现 Page Mode Switch；
- 未登记的新模式位置属于 Spec Gap，不自动回退到 Header。

---

## 8. Query Toolbar / Data Control

Enterprise `ApplicationQueryToolbar`：

```text
Row 1 / Header
├─ Business View Tabs
└─ Header / Trailing Actions

Row 2 / Body
├─ Left   Result Summary → Search → Sort / Filters / More
└─ Right  Body Actions

Row 3 / Feedback
└─ Applied Filter Tags
```

`Body Actions` 可以按宿主合同装配：

```text
Page Mode Switch
Presentation-specific Settings
Local Display Actions
```

LIST 中这一区域构成列表表头 / List Toolbar 右侧动作区。

搜索默认 Enter 或明确 Search 提交，不采用逐字请求。

---

## 9. Presentation-specific Settings

| Data Presentation | Setting |
| --- | --- |
| DataTable / list | 列设置 |
| CardList | 卡片设置 |
| KanbanBoard | 看板设置 |
| Calendar | 日历设置 |
| Chart | 图表设置 |
| Timeline | 时间轴设置 |

没有真实配置项时不渲染按钮、不留占位。不同 Presentation 的设置状态独立保存。

---

## 10. SPLIT

`03-页面布局/03-分栏布局/分栏布局.md` 是 SPLIT 唯一布局规范入口。

```text
Split Surface
├─ Left Sidebar
│  ├─ Navigation Header
│  │  ├─ Locator / Directory Title
│  │  └─ Page Mode Switch (optional)
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings (optional)
   └─ Data Display / Work Surface
```

核心边界：

- Left Page Mode 修改页面根 `pageMode`；
- Right View Mode 只修改 `dataPresentation`；
- 没有 Tabs 时不保留空行、Divider、固定高度或 gap；
- Tabs / View Mode / Settings 都没有时，Data Display 直接成为右侧第一块内容。

---

## 11. Context Area / Metrics / Detail

Context Area 负责：

```text
Page Identity / Title
Data Status + Refresh
Page Actions
```

它不固定承载 Page Mode。

Metrics 默认只读；需要钻取时使用明确局部 Action，不默认整卡点击。同一区域建议 4–6 张且等高。

Drawer 与独立详情默认共享同一业务详情内容：

- Drawer 标准宽度由 Drawer Owner 登记；
- Drawer 使用“关闭”；
- 独立详情使用“返回”；
- 深链接指向独立详情；
- 返回来源恢复查询、分页、Page Mode、当前对象和滚动上下文。

---

## 12. 页面生成前置询问

生成页面前读取：

`06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`

解析顺序：

```text
pageType
→ Role / Permission
→ availablePageModes + defaultPageMode 或 specialStructureAsset
→ Business View / Data Control / Data Presentation
→ Page Type Questions
→ Spec Gap Check
→ Generate
```

Generation Intake 不是运行时页面层级。

---

## 13. Viewport / 验收

参考：1920×1080。最低支持：1024×576。必须验收浏览器 200% zoom。

正式 PC 范围中：

- Standard Shell 维持 52 / 56 / 48；
- Basic Shell 维持 56 / 48；
- LIST Page Mode 仍在 List Toolbar；
- SPLIT Page Mode 仍在 Left Navigation Header；
- Secondary Tabs 仍为 Icon + Label；
- 不通过整页 scale / CSS zoom 适配。

---

## 14. v2.0 Ready 标准

文件只有满足以下要求才可视为 v2 Ready：

- 自身足以理解并生成；
- 不包含外部 repository / commit / Catalog / source path 等生成提示；
- Foundation 基础值引用 `01-设计Token.md`；
- Icon / Asset 可通过全局 Registry、Owner-local Geometry 或 deterministic fallback 得到；
- Component / Shell / Layout 专用几何由自身 Owner 持有；
- 不依赖 CSS 变量链才能得到最终设计值；
- 使用当前 `pageType / pageMode / businessView / dataControl / dataPresentation` 模型；
- Page Mode / View Mode / Presentation Settings 作用域清晰；
- State / Responsive / A11y / Acceptance 明确；
- 同一事实只有一个 Owner；
- 可以通过 `GENERATIVE-SPEC.md` 定义的 Isolation Test。
