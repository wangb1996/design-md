# Application Module / v2.0

> System Layer：`application-module`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Application Module 由 Foundation / Application Atomic 组合形成稳定应用结构，仍属于 Component Layer，不创建 Page Type / Page Mode，也不决定整个页面空间组织。

---

## 1. 当前组件域

```text
Navigation
├─ top-navigation-primary-bar
├─ application-primary-navigation
├─ application-secondary-navigation
└─ application-module-switcher

Page Content
├─ application-page-header
├─ application-query-toolbar
├─ application-data-display
├─ application-page-layout-container
├─ application-split-list-sidebar
├─ application-filter-list
├─ application-filter-list
├─ application-record-list
├─ list-batch-action-bar
├─ application-detail-drawer
├─ application-form-dialog
└─ application-record-detail-body

Statistics
├─ application-metric-strip
├─ application-metric-trend
├─ application-metric-chart
├─ application-metric-primary-secondary
└─ application-metric-status

Application Utilities / Workspaces
├─ application-global-action-panel
├─ global-sidebar
├─ people-picker-dialog
├─ contacts-collaboration-workspace
├─ files-collaboration-workspace
└─ schedule-collaboration-workspace
```

实际可生成能力以当前目录中的 Normative MD 为准，不依赖外部 Catalog 数量作为生成条件。

> 若目录新增/删除组件，本索引必须同步；索引不是组件存在与否的唯一事实源，实际目录 + 组件 MD 才是最终事实。

---

## 2. Module 判定

Module 通常满足：

- 组合多个 Atomic / Foundation 能力形成稳定结构；
- 对内部顺序、状态协作或动作归属有明确合同；
- 可以作为多个业务界面的整块能力复用；
- 拥有自己的 Anatomy / Interaction / Local Geometry / Responsive / A11y；
- 不把调用方 Page Type / Page Mode 状态复制进组件内部。

页面级空间结构仍由 `../../03-页面布局/` 与对应 Page Type 组合持有。

---

## 3. v2 Token 规则

Normative MD 只引用 Foundation Token：

```text
font.*
line.height.*
space.*
radius.*
color.neutral.*
color.blue.*
color.green.*
color.orange.*
color.red.*
```

统一：

```text
<Token ID> (<resolved value>)
```

Module 局部几何直接登记，例如：

```text
Drawer width = 680px
Toolbar control height = 32px
Navigation row height = 48px
Metric target height = 84px
```

这些值不得重新包装成 Foundation Token。

禁止：

```text
--application-*
--ui-*
--component-token-*
application-default-*
外部源码 / Catalog / 测试作为生成事实源
```

Derived CSS 只消费根 `01-设计Token.css` 的现有 Foundation mirror，或 Owner MD 已登记的局部字面值。

---

## 4. 文件合同

标准目录：

```text
<component-id>/
├─ <component-id>.md      # 唯一 Normative Owner
└─ <component-id>.css     # Derived / Non-normative（可选）
```

### 单一 Normative Owner

一个 Component 目录默认只能有一份主 Normative MD。

禁止出现：

```text
component.md              # Normative
component-contract.md     # 另一份相互独立 Normative
component-rules.md        # 又一份相互独立 Normative
```

如果确实需要其它 Markdown：

```text
example-*.md
migration-*.md
notes-*.md
```

必须显式标记 `Informative / Example / Migration`，并且不能拥有与主组件合同冲突的关键事实。

Metrics 的通用区域合同已经并入 `application-metric-strip/application-metric-strip.md`，不再维护第二份 `metrics-contract.md`。

---

## 5. v2 Ready 最低合同

每个 Module 至少登记：

```text
component_id
role / responsibility
anatomy / structure
content / data contract
variants
states
interaction
Foundation Token mapping
local geometry
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

缺失会影响确定性生成的项目必须标记 Spec Gap。

---

## 6. Page Mode / View Mode 作用域

Module 可以提供物理插槽，但不能擅自拥有页面级状态。

### PageHeader

```text
owns:
Page Identity / Status / Refresh / Page Actions

does not own:
Page Mode
View Mode
Presentation Settings
```

### QueryToolbar

可以提供 `Body Actions` 物理插槽：

```text
LIST
→ Page Mode + 列设置
```

但 Page Mode 状态仍属于 `PageState.pageMode`。

### SplitListSidebar

可以提供 Navigation Header Action：

```text
SPLIT
→ Page Mode
```

但 Sidebar 不创建第二份 Page Mode 状态。

### DataDisplay

只承载当前 Data Presentation，不拥有 Search / Page Mode。

### ApplicationFilterList

组合 QueryToolbar + RecordList，可以成为 LIST Page Mode 的物理承载容器；SPLIT Right 复用时不得复制 Page Mode。

---

## 7. Navigation Module

当前 Shell 关键合同：

```text
Top User Bar                  = 52px (Standard only)
Application Primary Nav       = 56px
Application Secondary Nav     = 48px
Primary Logo                  = 32×32px
Secondary Business Tab Icon   = 16×16px
```

Primary Identity = Logo + Title，无 Title Description。

Secondary Business Tabs = Icon + Label；可选 Navigation Settings / trailing utilities 不属于 Business Tab。

---

## 8. Statistics Module

Metrics 默认：

```text
read-only
cursor: default
no implicit whole-card click
```

需要钻取时使用明确可见的 Button / Link 等局部 Action。

`application-metric-strip` 是 Metrics 区域通用合同的唯一主 Owner。

---

## 9. Derived CSS

CSS 是 Reference Implementation，不是事实源。

规则：

- MD 改变后 CSS 应同步；
- CSS 不得拥有 MD 未登记的结构/关键尺寸；
- CSS 不得引用已经从 Foundation Token 删除的变量；
- CSS 过期属于仓库一致性缺陷，但不改变 Normative Owner 的结论。

---

## 10. v2 Ready 门禁

- [ ] 只有一个主 Normative MD；
- [ ] 不依赖外部仓库 / Catalog / Source；
- [ ] Token 全部来自 Foundation 或 Owner-local resolved value；
- [ ] 不使用旧 Alias；
- [ ] Page Mode / View Mode 状态不被 Module 复制；
- [ ] Structure / State / Interaction / Geometry 完整；
- [ ] Responsive / A11y / Acceptance 完整；
- [ ] Derived CSS 与 MD 不冲突；
- [ ] 1024×576 / 200% zoom 有确定行为；
- [ ] 单独提供 design-md 可以还原组件。
