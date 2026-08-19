# Application Module / v2.0

> System Layer：`application-module`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Application Module 由 Foundation / Application Atomic 组合形成稳定应用结构，仍属于 Component Layer，不负责页面空间组织。

## 典型组件域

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

Other Modules
├─ application-global-action-panel
├─ global-sidebar
├─ people-picker-dialog
└─ collaboration workspaces
```

实际可生成能力以当前目录中的 Normative MD 为准，不依赖外部 Catalog 数量作为生成条件。

## Module 判定

Module 通常满足：

- 组合多个 Atomic / Foundation 能力形成稳定结构；
- 对内部顺序、状态协作或动作归属有明确合同；
- 可作为多个业务界面的整块能力复用；
- 调用方不得复制内部结构后自行改写 Owner 事实。

页面结构仍由 `../../03-页面布局/` 持有。

## v2 Token 规则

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

统一写法：

```text
<Token ID> (<resolved value>)
```

Module 自己的局部几何直接登记，例如：

```text
Drawer width = 680px
Toolbar control height = 32px
Tab indicator = 2px
Metric icon box = 36px
```

这些局部数值不得重新包装成 Foundation Token。

禁止：

```text
--application-*
--ui-*
application-default-*
外部源码/Catalog/测试文件作为生成事实源
```

Derived CSS 只消费根 `01-设计Token.css` 的 `--ds-*` mirror 和 Owner 已登记的局部几何。

## 文件合同

```text
<component-id>/
├─ <component-id>.md      # Normative
└─ <component-id>.css     # Derived / Non-normative（如存在）
```

v2 Ready MD 至少登记 Anatomy、Reference DOM、Interaction、Foundation Token mapping、Local Geometry、Responsive、A11y 和 Acceptance。
