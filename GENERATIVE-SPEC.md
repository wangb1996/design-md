# design-md v2.0 生成执行合同 / GENERATIVE SPEC PACKAGE

> 版本：v2.0.0-draft  
> 状态：Normative / 生成期最高优先级合同  
> 目标：**任何人或生成器只使用本仓库的 Normative Markdown，即可生成结构、视觉、交互、图标资产和响应式行为确定的业务页面。**

---

## 1. 核心原则

`design-md` v2.0 是独立的 **Self-contained Generative UI Specification Package**。

正式生成时：

- 本仓库中的 Normative Markdown 是唯一生成事实源；
- 不要求读取外部源码、外部仓库、设计稿、Registry、Catalog 或测试文件；
- 不允许通过 Ant Design、Material、Bootstrap、Tailwind、shadcn、外部 Icon Library 或“常见后台经验”补齐规范缺口；
- CSS、HTML、React、Vue 等实现文件都是派生产物，不能反向覆盖 Normative Markdown；
- 外部项目可以被**规范维护者**用于校准设计事实，但不能成为**页面生成器**运行时依赖；
- 规范无法回答生成所必需的问题时，登记 **Spec Gap**，不由生成器猜测。

---

## 2. 规范所有权模型

| 规范域 | Normative Owner | 负责内容 |
| --- | --- | --- |
| 架构与五层模型 | `00-应用UI框架总纲.md` | Shell / Canvas / Overlay、Page Type / Page Mode / Business View / Data Control / Data Presentation |
| 基础视觉尺度 | `01-设计Token.md` | Typography / Spacing / Radius / Color Primitive |
| 外层应用 | `02-应用外层框架/` | Shell Variant、Navigation、Content Canvas、Shell 局部几何 |
| 页面模式/结构 | `03-页面布局/` | LIST / CARD / SPLIT / BOARD / CALENDAR 及特殊结构资产 |
| 集成承载 | `04-集成模式/` | Embedded 等宿主/子应用关系 |
| 页面业务语义 | `05-页面类型/` | WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL |
| 跨页面规则 | `06-基础通用规范/` | Viewport、生成前询问、系统状态、验收治理 |
| 图标与视觉资产 | `06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md` | Global Icon Geometry / Semantic Registry / Brand & Avatar fallback / Asset accessibility |
| 组件自身 | `components/` | Anatomy、状态、交互、局部几何、响应式、A11y |

### 2.1 单一 Owner

同一个事实只能存在一个 Normative Owner。

允许其它文档：

- 引用 Owner；
- 给出当前作用域的组合示例；
- 给出更具体的业务约束。

禁止：

- 在同一组件目录维护两份相互独立的 Normative 合同；
- Page Type 复制一份 Component 内部几何后继续独立维护；
- CSS、README、示例代码拥有 Markdown 未登记的关键事实；
- 用“补充合同”长期制造不清晰优先级。

如果确实需要补充文档，必须明确标记为 `Informative / Example / Migration`，不能与主 Normative Owner 并列。

### 2.2 Token Owner 边界

`01-设计Token.md` 只维护：

```text
Typography
Spacing
Radius
Color Primitive
```

以下值不回填 Foundation Token：

```text
Shell / Navigation geometry
Drawer / Dialog geometry
Toolbar / Search / Button geometry
Table / Card / Metrics geometry
Page Mode / Layout geometry
Theme semantic mapping
Responsive behavior
Component state composition
Chart Palette
Icon Geometry
```

这些值由自己的 Owner 直接登记，并可引用 Foundation Token。

### 2.3 冲突处理

发生冲突时先按事实域确定 Owner：

```text
Foundation visual value       → 01-设计Token.md
Shell structure / geometry    → 02-应用外层框架 + shell component
Icon / visual asset geometry  → 06-基础通用规范/05-图标与视觉资产 or owner-local geometry
Component anatomy / state     → component owner
Page Mode structure           → 03-页面布局
Page Type business semantics  → 05-页面类型
Viewport / system state       → 06-基础通用规范
Generation intake             → 06-基础通用规范/02-页面生成前置询问
```

仍无法裁决时停止确定性生成并登记 Spec Gap。

---

## 3. 标准读取顺序

```text
GENERATIVE-SPEC.md
        ↓
00-应用UI框架总纲.md
        ↓
01-设计Token.md
        ↓
06-基础通用规范/
  ├─ 01-视口适配
  ├─ 02-页面生成前置询问
  ├─ 03-系统状态页面
  ├─ 04-验收与治理
  └─ 05-图标与视觉资产
        ↓
02-应用外层框架/
        ↓
05-页面类型/<pageType>/
        ↓
03-页面布局/<pageMode 或特殊结构资产>/
        ↓
所需 components/
        ↓
04-集成模式/（仅需要时）
        ↓
生成 + 验收
```

说明：

- Page Type 先确定业务目标与允许的 Page Mode；
- Page Mode 再确定当前工作区结构与 Page Mode Switch 的物理 Owner；
- Component 提供具体可复用 Anatomy / State / Geometry；
- 所有 Icon 必须能解析为 Global `iconId` 或 Owner-local deterministic SVG Geometry；
- 如果业务上下文已经明确所需 Component，可以提前预读，但最终必须执行 Owner 冲突检查。

`01-设计Token.css` 若存在，仅是 Markdown 基础值的非规范镜像，不属于正式读取链路。

---

## 4. Generation Intake

生成前读取：

`06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`

至少解析：

```text
pageType
role / permission
availablePageModes
defaultPageMode
specialStructureAsset (optional)
Business View
Data Control
Data Presentation
Page / Batch / Record Actions
output format
```

Generation Intake 可以包含 `structureVariant / layoutVariant` 作为 Owner-local 物理结构元数据，但不能重新创建 runtime `pageLayout` 层级。

正式运行时五层字段：

```text
pageType
pageMode
businessView
dataControl
dataPresentation
```

`integrationMode` 仅在集成承载时额外存在。

---

## 5. Page Mode Switch 物理 Owner

Page Mode Switch 修改：

```text
PageState.pageMode
```

它是页面级状态控制，但**不固定属于 PageHeader**。

当前正式物理位置：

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

- 同一页面同一时刻最多一组 Page Mode Switch；
- 只开放一种 Page Mode 时不渲染、不占位；
- PageHeader 不固定拥有 Page Mode；
- SPLIT Right Content 不出现 Page Mode Switch；
- Responsive 不把 Page Mode 搬到其它作用域；
- 未登记新模式位置时为 Spec Gap，不自动回退 Header。

### 5.1 SPLIT View Mode

```text
Right View Mode
→ splitState.dataPresentation
→ pageMode remains SPLIT
```

不得与 Page Mode 混用。

---

## 6. Data Control / List Surface

企业版 QueryToolbar 标准：

```text
Row 1 / Header (conditional)
├─ Business View Tabs
└─ Header / Trailing Actions

Row 2 / Body
├─ Left   Result Summary → Search → Sort / Filters / More
└─ Right  Body Actions

Row 3 / Feedback (conditional)
└─ Applied Filter Tags
```

`Body Actions` 可以物理承载：

```text
Page Mode Switch (when assigned by current Page Mode)
Presentation-specific Settings
Local display actions
```

LIST 标准采用 QueryToolbar 作为 List Surface 的唯一主工具栏；不要再在 QueryToolbar 下方叠一条独立“List Header”制造双工具条。

---

## 7. Presentation-specific Settings

用户界面必须使用具体名称：

```text
DataTable      → 列设置
CardList       → 卡片设置
KanbanBoard    → 看板设置
Calendar       → 日历设置
Chart          → 图表设置
Timeline       → 时间轴设置
```

规则：

- 没有真实配置项时不渲染、不留占位；
- Data Presentation 改变时按钮名与设置 schema 同步改变；
- 不同 Presentation 的设置状态独立；
- Settings 不修改 Page Mode / Business View / Search / Filters；
- 禁止统一使用“视图设置”。

---

## 8. Shell Variant

当前正式 Shell：

### Standard

```text
Top User Bar                  52px
Application Primary Nav       56px
Application Secondary Nav     48px
```

### Basic

```text
Application Primary Nav       56px
Application Secondary Nav     48px
Top User Bar                 not rendered
```

Primary Identity：

```text
32×32px Application Logo + Visible Title
```

不生成 Title 下 Description。

Secondary Business Tabs：

```text
16px Icon + Visible Label
```

每个 Business Tab 必须登记 `iconId`，该 ID 可由全局 Icon Registry 解析为确定 SVG Geometry。

允许受控 Navigation Settings 调整 Tab 显示/顺序，但至少保留 1 个可见 Tab。

Basic Shell 可以把 Account / Display 等 Utility 放在 Secondary trailing cluster；Standard / Basic 不重复两套相同 Utility。

---

## 9. Markdown 可生成合同

每个可生成 Component / Shell / Layout / Page Type 文档必须直接回答其适用范围内的：

```text
role / responsibility
anatomy / structure
content / data contract
variants
states
interaction
geometry
typography / token mapping
icon / asset mapping (when used)
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

Page Type 还应提供生成前专属 Questions；如果业务生成所需信息缺失，应明确 Spec Gap。

### 9.1 数值表达

基础值：

```text
<Token ID> (<resolved value>)
```

例如：

```text
padding = space.3 (12px)
radius = radius.12 (12px)
body = font.size.14 (14px) / line.height.20 (20px)
```

Owner-local 几何直接登记最终值，例如：

```text
Application Primary Navigation height = 56px
Detail Drawer width = 680px
SPLIT Sidebar width = 360px
```

不为这些局部值创建全局 Token。

### 9.2 Reference DOM

需要确定性结构时可以登记框架无关 Reference DOM：

```html
<div data-component-id="..." data-state="..." data-variant="...">
  <div data-component-part="..."></div>
</div>
```

不绑定私有 className 或特定框架 API。

---

## 10. CSS 的角色

CSS 是 **Derived / Non-normative Implementation Artifact**。

规则：

- Token CSS 只能由 `01-设计Token.md` 基础值派生；
- Component / Layout CSS 可以作为 Reference Implementation；
- CSS 不能拥有 Markdown 未登记的关键尺寸、状态或结构；
- CSS 与 MD 冲突时以 MD 为准，并更新 CSS；
- 不允许通过 CSS 变量链隐藏最终设计值；
- Derived CSS 的陈旧不改变 Normative 事实，但应作为仓库一致性缺陷修复。

---

## 11. Asset / Icon 合同

全局 Owner：

`06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

生成所需非字体视觉资产必须至少满足一种：

1. 资产文件包含在 design-md；
2. Global Icon Registry 或 Owner-local Normative 文档登记确定性 SVG Geometry；
3. Foundation Token + CSS 可以完整生成确定性几何。

全局线性 Icon 基础语言：

```text
viewBox       = 0 0 24 24
fill          = none
stroke        = currentColor
strokeWidth   = 2
strokeLinecap = round
strokeLinejoin= round
```

禁止：

- 依赖不可访问的外部 asset path；
- 仅写“使用 lucide / material / antd 对应图标”而没有本地 `iconId / geometry`；
- 用 Emoji 替代正式 Icon；
- 用系统字体字符临时代替 Icon；
- 因资产缺失默默删除规范要求的视觉元素。

真实品牌资产无法打包时提供规范化 Brand Fallback；真实头像不可用时提供确定性 Avatar Fallback。

---

## 12. Spec Gap

以下属于 Spec Gap：

- 关键尺寸没有写在对应 Owner；
- 文档只描述语义，没有足以生成视觉的值/Token；
- 两份 Normative 文档对同一 Owner 事实给出冲突答案；
- 同一组件目录存在两份相互独立且优先级不清的 Normative 合同；
- 使用了 Icon 但没有 `iconId` / Owner-local Geometry；
- 需要的 Logo / Asset 没有本地来源或 deterministic fallback；
- 状态、响应式、A11y 没有定义；
- 必须依赖外部 UI Framework / Icon Library 默认样式才能“看起来正确”；
- 必须访问外部项目源码才能确认生成结果；
- Page Mode / View Mode / Settings 的作用域或物理 Owner 不明确。

---

## 13. Isolation Test / 独立生成验收

v2.0 发布前只提供 design-md Normative 文档，至少生成：

1. `LEDGER / LIST`
2. `LEDGER / SPLIT`
3. `MANAGEMENT / BOARD`
4. `REPORT / LIST`
5. `ANALYSIS / COMPOSITE dashboard`
6. `WORKBENCH / COMPOSITE hybrid`
7. `DETAIL Drawer + Independent Detail`
8. `Standard Shell`
9. `Basic Shell`

通过标准：

- 无外部源码/仓库读取；
- 无 UI Framework / Icon Library 默认样式猜测；
- LIST Page Mode 位于 List Toolbar；
- SPLIT Page Mode 位于 Left Navigation Header；
- CARD/BOARD/CALENDAR Page Mode 位于各自 Surface Toolbar；
- SPLIT Right View Mode 只改变 Data Presentation；
- Presentation Settings 名称具体且无设置时无占位；
- Standard / Basic Shell 结构和 Utility 不重复；
- Primary Identity = 32px Logo + Title；
- Secondary Business Tabs = Icon + Label + resolvable iconId；
- 所有必要功能 Icon 可以由 design-md 内 Geometry 生成；
- Brand / Avatar 缺失时 deterministic fallback 可生成；
- Component 可仅凭 Markdown 合同还原；
- 1024×576 与 200% zoom 行为确定；
- 不出现“以其它实现为准 / 去源码确认”；
- 同一事实只有一个明确 Owner。

---

## 14. v2.0 Ready 门禁

- [ ] 正文自身足以理解和生成；
- [ ] 不包含外部 repository / commit / Catalog / source path 等生成提示；
- [ ] 每个事实只有一个 Normative Owner；
- [ ] 同一组件目录没有冲突的双 Normative 合同；
- [ ] 使用 `pageType / pageMode / businessView / dataControl / dataPresentation` 模型；
- [ ] 没有 runtime `pageLayout`；
- [ ] 基础值引用 `01-设计Token.md`；
- [ ] Shell / Component / Layout 专用几何由自身 Owner 持有；
- [ ] Icon / Asset 有本地 `iconId / geometry / deterministic fallback`；
- [ ] Page Mode / View Mode / Presentation Settings 作用域明确；
- [ ] State / Responsive / A11y / Acceptance 已登记；
- [ ] CSS 仅作为派生产物；
- [ ] 可通过 Isolation Test。
