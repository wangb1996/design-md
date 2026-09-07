# design-md v2.0 UI 生成规范包

当前目标版本：**v2.0.0-draft**  
生成期最高合同：`GENERATIVE-SPEC.md`

本仓库是一套可独立读取、可独立生成的 PC 端业务应用 UI 规范。正式页面生成只读取本仓库 Normative Markdown；外部项目仅可由规范维护者用于校准，不是生成器运行时依赖。

---

## 1. 核心原则

```text
design-md Normative Markdown
        ↓
Any Generator / Any Person
        ↓
HTML / CSS / React / Vue / Prototype
```

- Markdown 是规范事实源；
- CSS / HTML / framework code 是派生产物；
- 规范缺失登记 Spec Gap，不由生成器猜测；
- Foundation Token 只保存 Typography / Spacing / Radius / Color Primitive；
- Shell、Component、Page Mode 的专用几何由各自 Owner 持有；
- Icon / Asset 必须有仓库内 deterministic geometry / fallback；
- 同一事实只有一个 Normative Owner。

---

## 2. 目录与 Owner

```text
GENERATIVE-SPEC.md          # 生成执行合同
00-应用UI框架总纲.md        # 应用架构与五层模型
01-设计Token.md             # Foundation Token 唯一事实源
01-设计Token.css            # 派生镜像，非规范源
02-应用外层框架/            # Shell
03-页面布局/                # LIST / CARD / SPLIT / BOARD / CALENDAR + 特殊结构资产
04-集成模式/                # Embedded 等
05-页面类型/                # WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL
06-基础通用规范/            # Viewport / Intake / System State / Governance / Icon & Asset
components/                 # Foundation / Application Atomic / Application Module
```

`03-页面布局/06-独立详情布局` 与 `07-复合布局` 是特殊结构资产，不是 Page Mode。

---

## 3. Foundation Token

唯一 Normative Source：`01-设计Token.md`。

只维护：

```text
Typography
Spacing
Radius
Color Primitive
```

统一引用方式：

```text
space.3 (12px)
radius.12 (12px)
font.size.14 (14px)
color.neutral.bg.1 (#FFFFFF)
```

以下值由自身 Owner 持有，不回填 Foundation Token：Shell 高度、Drawer / Dialog 尺寸、Control Size、Table / Card / Metrics 几何、Page Mode 几何、Responsive 行为、状态组合、Icon Geometry。

当前已校准的基础组件事实包括：

```text
Button horizontal padding  = 12px
Button icon-label gap       = 4px
SearchField radius          = 16px
Input / Select radius       = 12px
Checkbox radius             = 4px
Card radius                 = 16px
Dialog / Popover / Bubble   = 20px
Full-height side Drawer     = 0px radius
Filter trigger height       = 32px
```

Input / Select / Textarea / Search / Filter 等输入选择控件的 Focus 默认通过**现有 Border 切换为 Focus Color**表达，不额外绘制外围矩形 Focus ring；Icon-only Action 仍必须保留自身可见键盘焦点。

---

## 4. 核心模型

```text
Application
├─ Shell
├─ Canvas
└─ Overlay
```

Canvas：

```text
L1 Page Type          → pageType
L2 Page Mode          → pageMode
L3 Business View      → businessView
L4 Data Control       → dataControl
L5 Data Presentation  → dataPresentation
```

Page Type：

```text
WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL
```

Page Mode：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

正式 Runtime Fields：

```text
pageType
pageMode
businessView
dataControl
dataPresentation
integrationMode   # only when required
```

禁止恢复 `pageLayout` 作为 L2。`layoutVariant / structureVariant` 只能作为 Owner-local 的物理结构描述。

---

## 5. Shell

当前 Shell：

```text
Standard
Top User Bar                  52px
Application Primary Nav       56px
Application Secondary Nav     48px

Basic
Application Primary Nav       56px
Application Secondary Nav     48px
```

Primary Identity：`32×32px Application Logo + Visible Title`。

Secondary Business Tabs：

```text
16px Icon + Visible Label
```

每个业务 Tab 必须有可解析 `iconId`；禁止纯文字业务 Tab、Emoji 或依赖外部 Icon Library 的未解析名称。

---

## 6. Page Mode Switch 唯一入口

Page Mode Switch 修改：

```text
PageState.pageMode
```

唯一物理位置：

```text
ApplicationPageHeader / Context Area / Right
Page Actions → Page Mode Switch
```

规则：

- 当前 Page Type 开放两个及以上 Page Mode 时才出现；
- LIST / CARD / SPLIT / BOARD / CALENDAR 下保持同一位置；
- 单一模式不渲染、不留占位；
- 同一页面最多一组 Page Mode Switch；
- 不进入 QueryToolbar、List/Card/Board/Calendar Toolbar；
- 不进入 SPLIT Left Sidebar 或 Right Content。

---

## 7. QueryToolbar / Data Control

```text
Row 1 / Header (conditional)
├─ Business View Tabs
└─ Local Header Actions

Row 2 / Body
├─ Left   Result Summary → Search → Sort / Common Filters / More
└─ Right  Presentation-specific Settings / Local Display Actions

Row 3 / Feedback (conditional)
└─ Applied Filter Tags
```

QueryToolbar **不承载 Page Mode**。

关键校准：

```text
Business View Tabs gap = 4px
SearchField radius      = 16px
Filter / Select radius  = 12px
Filter Trigger height   = 32px
```

Search 默认 Enter 或明确 Search 提交，不采用逐字请求。

---

## 8. Presentation-specific Settings

| Data Presentation | Setting |
| --- | --- |
| DataTable / list | 列设置 |
| CardList | 卡片设置 |
| KanbanBoard | 看板设置 |
| Calendar | 日历设置 |
| Chart | 图表设置 |
| Timeline | 时间轴设置 |

没有真实配置项时不渲染、不留占位；不同 Presentation 的设置状态独立保存。

---

## 9. SPLIT

```text
Context Area
└─ Page Actions + Page Mode Switch (optional)

Split Surface
├─ Left Sidebar
│  ├─ Locator Title / Header (optional)
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings (optional)
   └─ Data Display / Work Surface
```

- Left 不承载 Page Mode；
- Right View Mode 只修改 `splitState.dataPresentation`；
- `pageMode` 始终保持 `SPLIT`；
- 无 Tabs 时不保留空行 / Divider / 固定高度 / gap；
- Standard Sidebar 360px，Compact 300px；
- Right Content 使用 `minmax(0, 1fr)`。

---

## 10. Overlay

- Dialog / Popover / Bubble：20px Radius；
- full-height side Drawer：0px Radius；
- ApplicationDetailDrawer 的业务宽度由自己的 Owner 登记；
- Drawer / Independent Detail 默认复用同一业务详情内容；
- Close / Return 后恢复来源查询、Page Mode、当前对象和滚动上下文。

---

## 11. 页面生成前置询问

读取：`06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`。

至少确定：

```text
Page Mission
pageType
Role / Permission
availablePageModes + defaultPageMode 或 specialStructureAsset
Business View
Data Control
Data Presentation
Page / Batch / Record Actions
State Matrix
outputFormat
```

页面交付信息至少覆盖：页面任务卡、页面结构图、默认态、状态矩阵、交互说明、字段与文案、验收清单。

---

## 12. Viewport / A11y

参考视口：1920×1080。最低支持：1024×576。必须验收浏览器 200% zoom。

- 不通过整页 `scale()` / CSS `zoom` 适配；
- 控件按任务顺序键盘可达；
- Icon-only Action 必须有可访问名称；
- Selected / Error / Permission 不只靠颜色表达；
- Reduced Motion 不能破坏最终结果、导航、关闭和焦点恢复。

---

## 13. v2.0 Ready

- [ ] 文档自身足以理解并生成；
- [ ] 不包含外部 repository / commit / Catalog / source path 等生成提示；
- [ ] Foundation 值只来自 `01-设计Token.md`；
- [ ] Owner-local Geometry 明确；
- [ ] Icon / Asset 有 deterministic geometry / fallback；
- [ ] 使用当前五层模型；
- [ ] Page Mode / View Mode / Presentation Settings 作用域正确；
- [ ] States / Interaction / Responsive / A11y / Acceptance 完整；
- [ ] CSS 只是派生产物；
- [ ] 同一事实只有一个 Owner；
- [ ] 可通过 `GENERATIVE-SPEC.md` 的 Isolation Test。
