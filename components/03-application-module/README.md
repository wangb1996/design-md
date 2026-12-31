# Application Module / v2.0

> GAP Design Kit 584:3436 见[内容模式与切换预览](application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。组件集由 ApplicationPageLayoutContainer 负责装配。

> System Layer：`application-module`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Application Module 由 Foundation / Application Atomic 组合形成稳定应用结构，仍属于 Component Layer，不创建 Page Type / Page Mode，也不决定整个页面空间组织。

---

## 1. 当前组件域

```text
Navigation
├─ group-context-bar（集团信息栏，仅集团版）
├─ application-primary-navigation
├─ application-secondary-navigation
└─ application-module-switcher

Page Content
├─ application-page-header
├─ application-query-toolbar
├─ application-more-filters-dialog
├─ application-data-display
├─ application-page-layout-container
├─ application-split-list-sidebar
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
color.primary
color.info
color.success
color.warning
color.danger
```

统一：

```text
<Token ID> (<resolved value>)
```

Module 局部几何直接登记，例如：

```text
Drawer business width = value or range registered by its Module Owner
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
Page Identity / Data Update (last successful update time + Refresh) / Page Actions

does not own:
Page Mode
View Mode
Presentation Settings
```

一级页默认隐藏页头，二级页有上级时显示面包屑。启用时 Data Update 固定在 PageHeader Leading：Title → 12×12px Divider → 32px Update Trigger。Actions 是独立条件区；没有真实动作时整个容器收起。Figma `1996:103` / `1996:126` / `1996:148` 分别校准有操作、无操作和 Refresh Hover。

### QueryToolbar

可以提供 `Body Actions` 物理插槽：

```text
LIST
→ Page Mode + 列设置

CARD
→ Page Mode + 卡片设置

BOARD
→ Page Mode + 看板设置
```

但 Page Mode 状态仍属于 `PageState.pageMode`。

Figma `1998:164` 的 CARD 在 QueryToolbar 上方条件显示 Business View；Figma `1998:1087` 的 BOARD 当前只显示一行 QueryToolbar。两者的 Page Mode Dropdown 均在 Row 2 右侧，后接独立 32×32px Presentation Settings；缺失 Business View 或 Settings 时对应容器与间距完全收起。

`84:2803` 现行单行组合为 32/68/72/108px，Tabs 为 32px pill，按真实业务视图装配。查询栏依次为 Summary → Divider → 最多 4 个全直显内联 Quick Filter → 可选 `39:2626 / 更多` → 可选 `39:2414 / 自定义筛选` → Search → Sort → 列表工具。`更多` 对应独立 `435:2401 / 更多筛选` 的 400×244px 轻量筛选弹窗；字段 GRID 双列 Gap 10px、共享 Footer `354:2226`，草稿/提交/取消行为由 `application-more-filters-dialog/application-more-filters-dialog.md` 唯一 Owner 持有。Sort 仍不可隐藏；自定义筛选 Icon-only 36×32px，Tooltip 为“自定义筛选项”。Page Mode Dropdown 仍归对应页面根状态；Figma 点击连线未补齐，不可伪称已通过真实原型验收。

### DataDisplay

Figma CARD `1998:164` 与 BOARD `1998:1087` 复用同一 Record Card anatomy：12px Radius、12px Padding、1px Border、418×195px 桌面参考尺寸。CARD 将其放入自适应 Grid；BOARD 将其放入横向 Lane Track，并在每列顶部使用 46px Lane Header。DataDisplay 不能用同一物理布局冒充两个 Page Mode。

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

### DetailDrawer / RecordDetailBody

`ApplicationDetailDrawer` 只持有抽屉 Shell、Header、Content Padding 与滚动；字段、摘要、文件等内容样式由 `ApplicationRecordDetailBody` 持有。当前 GAP 的默认竖向字段 Label 为 12/16px、`color.neutral.fg.3 (#9A9994)`、Value 为 14/20px，Gap 6px；横向/大号/统计按 Body Owner 的显式字段矩阵。`media-summary + main-aside` 已有 Figma 组合基准，Aside 360px。不得再引入历史 `--ds-color-text-tertiary` 别名。

---

## 7. Navigation Module

应用外层采用三种互斥形态：基础版两行 48px、集团版三行 48px（第一行为集团信息栏）、平台版左侧 `GlobalSidebar` 加右侧两行 48px。平台侧栏在视口宽度大于 1180px 时为 260px，不超过 1180px 时为 52px；基础版和集团版没有左侧导航，平台版没有集团信息栏。默认宽度由断点决定，手动切换按 GlobalSidebar 执行。

Application Primary Navigation 在三种形态中均为 48px，身份区为 112×32px（24×24px Logo + 14/20px Title），不含 Title Description。Application Secondary Navigation 为 48px，左侧模块槽固定 168px，业务 Tab 使用 16×16px Icon + Visible Label，右侧固定 32×32px Navigation Settings；账号及其它 Shell Utility 不进入本行。

未指定外层形态时默认 `BASIC_BUSINESS_APP`。基础版使用固定装配，只替换 Identity、Module、Tab、真实 Data Update 和获授权动作内容。Secondary Business Tabs 固定使用 `line`：TabList 0 Padding、页签高 36px、Item Gap 8px、3px Active Indicator；Module Switcher 的 Trigger 固定为通用 16px 模块切换 Icon + Label + Chevron，打开 168px 全高左侧菜单列，Item 为 Label + conditional Check，并同步切换 Module、Business Tabs 与 Route；Navigation Settings 使用 260px 右侧 Drawer、36px Header、4px Gap 的 40px Item 列表，显隐/排序默认即时应用且至少保留一个可见 Tab。

---

### Invoice Document / 发票查看与编辑

Figma GAP Design Kit `245:125` 的电子发票只登记只读、编辑两种业务呈现。正式 Owner 为 `application-invoice-document/application-invoice-document.md`，复用 Input、Select、Badge 和 Table；不能被自动推导为发票验真、冲红或记账流程。阅读/编辑 909px 参考宽度、8 项项目明细、总额区、Buyer/Seller 双栏等仅由其 Owner 登记，业务字段校验和保存由调用方负责。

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

查询业务视图见 ApplicationQueryToolbar 与 Foundation Tabs。流程起止节点见 ApplicationRecordDetailBody，用户资料卡进入区见 ApplicationPrimaryNavigation。
