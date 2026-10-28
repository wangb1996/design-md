# 规范展示应用视觉参考索引

> 截图由用户提供；仅用于视觉校准，Normative Markdown 仍为结构、Token、状态、交互的唯一规范事实。
> 来源：SupervisionPlatform / 规范展示应用；收录：2026-10-12；原始图片无裁剪、无重绘。

| 图片 | 页面/区域 | 结构或模式 | 校准要点 |
|---|---|---|---|
| [![workbench-default.png](visual-assets/standards-showcase/workbench-default.png)](visual-assets/standards-showcase/workbench-default.png) | WORKBENCH | `COMPOSITE / hybrid` | 默认工作台：指标、待办、快捷操作、图表 |
| [![ledger-list.png](visual-assets/standards-showcase/ledger-list.png)](visual-assets/standards-showcase/ledger-list.png) | LEDGER | `LIST / DataTable` | 资产台账列表 |
| [![ledger-split.png](visual-assets/standards-showcase/ledger-split.png)](visual-assets/standards-showcase/ledger-split.png) | LEDGER | `SPLIT / category-list` | 左侧分类定位与右侧数据表 |
| [![ledger-board.png](visual-assets/standards-showcase/ledger-board.png)](visual-assets/standards-showcase/ledger-board.png) | LEDGER | `BOARD / KanbanBoard` | 按资产使用状态分组 |
| [![ledger-calendar.png](visual-assets/standards-showcase/ledger-calendar.png)](visual-assets/standards-showcase/ledger-calendar.png) | LEDGER | `CALENDAR` | 巡查维护月历 |
| [![ledger-detail-drawer.png](visual-assets/standards-showcase/ledger-detail-drawer.png)](visual-assets/standards-showcase/ledger-detail-drawer.png) | DETAIL | `ApplicationDetailDrawer` | 右侧资产详情抽屉 |
| [![ledger-card.png](visual-assets/standards-showcase/ledger-card.png)](visual-assets/standards-showcase/ledger-card.png) | LEDGER | `CARD / CardList` | 资产卡片网格 |
| [![shell-message-panel.png](visual-assets/standards-showcase/shell-message-panel.png)](visual-assets/standards-showcase/shell-message-panel.png) | SHELL | `Global Action Popover` | 消息面板 |
| [![shell-system-settings-page.png](visual-assets/standards-showcase/shell-system-settings-page.png)](visual-assets/standards-showcase/shell-system-settings-page.png) | SHELL | `Settings Route` | 系统设置页面（非抽屉） |
| [![shell-update-manager-panel.png](visual-assets/standards-showcase/shell-update-manager-panel.png)](visual-assets/standards-showcase/shell-update-manager-panel.png) | SHELL | `Global Action Popover` | 更新管理版本比较 |
| [![secondary-navigation-settings-drawer.png](visual-assets/standards-showcase/secondary-navigation-settings-drawer.png)](visual-assets/standards-showcase/secondary-navigation-settings-drawer.png) | SHELL | `Secondary Navigation Drawer` | 二级导航显隐与顺序 |
| [![module-switcher-menu.png](visual-assets/standards-showcase/module-switcher-menu.png)](visual-assets/standards-showcase/module-switcher-menu.png) | SHELL | `Module Switcher` | 模块组切换 |
| [![query-toolbar-more-filters.png](visual-assets/standards-showcase/query-toolbar-more-filters.png)](visual-assets/standards-showcase/query-toolbar-more-filters.png) | LEDGER | `QueryToolbar / Filters` | 旧版几何参考；当前“自定义 / 显示更多 / Sort 显隐”以 Owner 文字合同为准 |

## Figma 节点校准

| Figma 节点 | 页面/区域 | 结构或模式 | 校准要点 |
|---|---|---|---|
| [`2026:1267 / 工作台结构`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2026-1267&m=dev) | WORKBENCH | `overview / COMPOSITE / hybrid` | 52px Context、6 项 Metrics、左列 Analysis → Pending、右侧跨高单列 Quick Actions Rail |
| [`2038:2548 / 全部待办`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2038-2548&m=dev) | WORKBENCH | `all-pending / list-dominant scene` | Header 返回 + 2 个筛选 + Refresh；保留 6 项 Metrics；20px 圆角 Surface 内为纯文本 Tabs + 4 列表格，当前节点无 Pagination |

Figma 节点链接用于规范维护和人工校准，不是页面生成时的网络依赖。节点更新后应把已确认的结构、几何、状态与交互同步回对应 Normative Owner；如链接与 Owner 文字合同冲突，在修订合同前仍以 Owner 为准。

## 维护约定

- 命名：`{domain}-{state-or-mode}.png`，避免覆盖其它版本；只保留真实项目截图。
- 截图更新时记录来源、日期、页面模式及界面状态；视觉参考不得覆盖 `GENERATIVE-SPEC.md` 或对应 Normative Owner。
- 截图中的业务演示文案和模拟数据不作为规范字段或数据口径。
- 若截图与 Normative Owner 冲突，以 Owner 为准并明确标记 Drift。
- 截图如包含账户、联系方式、真实业务对象或敏感信息，合入前应完成审查和脱敏。
- 这批截图约 2048×1040，具体像素尺寸以各文件为准。

## 对应规范

- `02-应用外层框架/应用外层框架.md`：Shell 系列。
- `05-页面类型/01-工作台/工作台.md`：工作台。
- `05-页面类型/02-台账/台账.md`：五种台账模式。
- `05-页面类型/06-详情页面/详情页面.md`：资产详情抽屉。
- `components/03-application-module/application-query-toolbar/application-query-toolbar.md`：默认 2 个快捷筛选、最多 4 个、“自定义 / 显示更多”与 Sort 显隐。
