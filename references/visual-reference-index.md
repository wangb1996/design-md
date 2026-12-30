# PC SaaS 页面与组件参考

2026-12-30 · [数据更新操作标题字阶](../components/03-application-module/application-page-header/application-page-header.md#数据更新操作标题字阶)　24:1521 六个变体的当前页均用 16/20px Medium 500，上级含斜杠用 16/20px Regular 400。留档页头图、时间三态图及整页示例只作结构参考，字重、行高与刷新色按本次复核。

## 当前页面参考 · 2026-12-29

[下载单文件 HTML](https://raw.githubusercontent.com/wangb1996/design-md/main/references/visual-assets/standards-showcase/index.html) · [仓库文件](visual-assets/standards-showcase/index.html)

在 GitHub 查看下表配图，交互请保存 HTML 后用浏览器打开。用顶部菜单切换场景或主题，点「仅看页面」隐藏参考工具栏。也可在本地文件名后加 `?bare=1&theme=dark#split-card` 直达深色分栏卡片。工具栏不属于应用。

![列表浅色预览](visual-assets/standards-showcase/ledger-list.png)

查询栏按钮固定显示「排序」，当前选项由悬停提示、读屏描述和菜单勾选反馈。「更多筛选」和「自定义筛选项」在「更多」下方打开，列设置在自己的按钮下方打开。三者均为非模态浮层，无遮罩。自定义筛选项与列表列设置复用 Tab 栏的拖动排序，保存后生效。

默认参考隐藏查询摘要、关联分隔线与独立刷新按钮。用户要求时按[查询摘要和独立刷新](../components/03-application-module/application-query-toolbar/application-query-toolbar.md#查询摘要和独立刷新)分别启用。

页面来自采购申请、设备维保、系统设置、汇总报表和采购详情五份虚构演示，审批仅作交互示意。示例离线运行，重置、切换场景或刷新会清空修改。字段、日期、数据、权限和流程不可作为业务默认值。组件样式、结构与交互以对应 Normative Owner 为准，未覆盖的状态单独登记。

| 分组 | 交互场景 | 浅色 | 深色 |
|---|---|---|---|
| 台账与呈现 | [列表 `#list`](visual-assets/standards-showcase/index.html#list) | [浅色](visual-assets/standards-showcase/ledger-list.png) | [深色](visual-assets/standards-showcase/dark/ledger-list.png) |
| 台账与呈现 | [分栏 `#split`](visual-assets/standards-showcase/index.html#split) | [浅色](visual-assets/standards-showcase/ledger-split.png) | [深色](visual-assets/standards-showcase/dark/ledger-split.png) |
| 台账与呈现 | [卡片 `#card`](visual-assets/standards-showcase/index.html#card) | [浅色](visual-assets/standards-showcase/ledger-card.png) | [深色](visual-assets/standards-showcase/dark/ledger-card.png) |
| 台账与呈现 | [看板 `#board`](visual-assets/standards-showcase/index.html#board) | [浅色](visual-assets/standards-showcase/ledger-board.png) | [深色](visual-assets/standards-showcase/dark/ledger-board.png) |
| 台账与呈现 | [日历 `#calendar`](visual-assets/standards-showcase/index.html#calendar) | [浅色](visual-assets/standards-showcase/ledger-calendar.png) | [深色](visual-assets/standards-showcase/dark/ledger-calendar.png) |
| 台账与呈现 | [分栏 · 卡片 `#split-card`](visual-assets/standards-showcase/index.html#split-card) | [浅色](visual-assets/standards-showcase/split-card.png) | [深色](visual-assets/standards-showcase/dark/split-card.png) |
| 台账与呈现 | [分栏 · 看板 `#split-board`](visual-assets/standards-showcase/index.html#split-board) | [浅色](visual-assets/standards-showcase/split-board.png) | [深色](visual-assets/standards-showcase/dark/split-board.png) |
| 台账与呈现 | [分栏 · 日历 `#split-calendar`](visual-assets/standards-showcase/index.html#split-calendar) | [浅色](visual-assets/standards-showcase/split-calendar.png) | [深色](visual-assets/standards-showcase/dark/split-calendar.png) |
| 查询与操作 | [条件反馈与下拉 `#query`](visual-assets/standards-showcase/index.html#query) | [浅色](visual-assets/standards-showcase/query-toolbar-selected-filters-dropdown.png) | [深色](visual-assets/standards-showcase/dark/query-toolbar-selected-filters-dropdown.png) |
| 查询与操作 | [无业务视图 `#simple`](visual-assets/standards-showcase/index.html#simple) | [浅色](visual-assets/standards-showcase/query-toolbar-without-tabs.png) | [深色](visual-assets/standards-showcase/dark/query-toolbar-without-tabs.png) |
| 查询与操作 | [更多筛选 `#filter`](visual-assets/standards-showcase/index.html#filter) | [浅色](visual-assets/standards-showcase/query-toolbar-more-filters.png) | [深色](visual-assets/standards-showcase/dark/query-toolbar-more-filters.png) |
| 查询与操作 | [自定义筛选项 `#quick`](visual-assets/standards-showcase/index.html#quick) | [浅色](visual-assets/standards-showcase/query-quick-settings.png) | [深色](visual-assets/standards-showcase/dark/query-quick-settings.png) |
| 查询与操作 | [列表列设置 `#columns`](visual-assets/standards-showcase/index.html#columns) | [浅色](visual-assets/standards-showcase/query-column-settings.png) | [深色](visual-assets/standards-showcase/dark/query-column-settings.png) |
| 查询与操作 | [勾选与批量操作 `#selected`](visual-assets/standards-showcase/index.html#selected) | [浅色](visual-assets/standards-showcase/ledger-selected.png) | [深色](visual-assets/standards-showcase/dark/ledger-selected.png) |
| 查询与操作 | [查询无结果 `#empty`](visual-assets/standards-showcase/index.html#empty) | [浅色](visual-assets/standards-showcase/ledger-empty.png) | [深色](visual-assets/standards-showcase/dark/ledger-empty.png) |
| 表单与详情 | [新建表单 `#create`](visual-assets/standards-showcase/index.html#create) | [浅色](visual-assets/standards-showcase/form-create.png) | [深色](visual-assets/standards-showcase/dark/form-create.png) |
| 表单与详情 | [详情与流程记录 `#detail`](visual-assets/standards-showcase/index.html#detail) | [浅色](visual-assets/standards-showcase/ledger-detail-drawer.png) | [深色](visual-assets/standards-showcase/dark/ledger-detail-drawer.png) |
| 表单与详情 | [详情头部审批操作 `#review`](visual-assets/standards-showcase/index.html#review) | [浅色](visual-assets/standards-showcase/approval-actions.png) | [深色](visual-assets/standards-showcase/dark/approval-actions.png) |
| 导航与工作台 | [多模块切换](../components/03-application-module/application-module-switcher/application-module-switcher.md#应用配置与切换验收)（组件配图） | [浅色](visual-assets/application-module/application-secondary-navigation/modules-light.png) | [深色](visual-assets/application-module/application-secondary-navigation/modules-dark.png) |
| 导航与工作台 | [二级导航设置 `#settings`](visual-assets/standards-showcase/index.html#settings) | [浅色](visual-assets/standards-showcase/secondary-navigation-settings-drawer.png) | [深色](visual-assets/standards-showcase/dark/secondary-navigation-settings-drawer.png) |
| 导航与工作台 | [用户资料 `#profile`](visual-assets/standards-showcase/index.html#profile) | [浅色](visual-assets/standards-showcase/user-profile.png) | [深色](visual-assets/standards-showcase/dark/user-profile.png) |
| 导航与工作台 | [工作台 `#workbench`](visual-assets/standards-showcase/index.html#workbench) | [浅色](visual-assets/standards-showcase/workbench-default.png) | [深色](visual-assets/standards-showcase/dark/workbench-default.png) |
| 导航与工作台 | [二级页与面包屑 `#pending`](visual-assets/standards-showcase/index.html#pending) | [浅色](visual-assets/standards-showcase/workbench-pending.png) | [深色](visual-assets/standards-showcase/dark/workbench-pending.png) |
| 系统设置 | [系统设置 `#system-settings`](visual-assets/standards-showcase/index.html#system-settings) | [浅色](visual-assets/standards-showcase/system-settings.png) | [深色](visual-assets/standards-showcase/dark/system-settings.png) |
| 系统设置 | [未保存切换保护 `#settings-pending`](visual-assets/standards-showcase/index.html#settings-pending) | [浅色](visual-assets/standards-showcase/system-settings-pending.png) | [深色](visual-assets/standards-showcase/dark/system-settings-pending.png) |
| 汇总报表 | [销售回款汇总 `#report`](visual-assets/standards-showcase/index.html#report) | [浅色](visual-assets/standards-showcase/report.png) | [深色](visual-assets/standards-showcase/dark/report.png) |
| 汇总报表 | [明细下钻 `#report-detail`](visual-assets/standards-showcase/index.html#report-detail) | [浅色](visual-assets/standards-showcase/report-detail.png) | [深色](visual-assets/standards-showcase/dark/report-detail.png) |
| 记录详情 | [分栏右侧详情 `#record-pane`](visual-assets/standards-showcase/index.html#record-pane) | [浅色](visual-assets/standards-showcase/record-pane.png) | [深色](visual-assets/standards-showcase/dark/record-pane.png) |
| 记录详情 | [独立详情页 · 审核人 `#record-page`](visual-assets/standards-showcase/index.html#record-page) | [浅色](visual-assets/standards-showcase/record-page.png) | [深色](visual-assets/standards-showcase/dark/record-page.png) |
| 局部截图 | [默认查询栏 `#list`](visual-assets/standards-showcase/index.html#list) | [浅色](visual-assets/standards-showcase/query-toolbar-default.png) | [深色](visual-assets/standards-showcase/dark/query-toolbar-default.png) |

截图由同一 HTML 在 Chromium 151 离线生成，整页 1440×900、查询栏局部 1392×72，像素比 1。截图尺寸只记录当前视口。维护时在仓库根目录使用已安装 Chromium 的 Playwright Python 1.60 运行 `python3 scripts/capture-page-reference.py`。更新示例需先审查五份脱敏的虚构单文件。系统设置、汇总报表和采购详情取生成器 `--example settings --example report --example detail` 的默认导出，再运行 `python3 scripts/build-page-reference.py 维保文件路径 采购文件路径 --system 设置文件路径 --report 报表文件路径 --record 采购详情文件路径 --controls ../gongzuoliu/03-skills/generation/pc-saas-generation/assets/ledger`，重新截图并更新插件镜像。原任务目录不随附。

[带业务操作的详情抽屉](../components/03-application-module/application-detail-drawer/application-detail-drawer.md#业务操作示例)见 `#review`。桌面核对头部右侧的初审通过、退回修改、关闭。375px 视口打开“更多”核对退回修改。确认弹窗的底部按钮仅属于该弹窗。

## 组件校准

[下拉选项](visual-assets/foundation/select-options/source.png) 与[用户资料卡片](visual-assets/application-module/application-primary-navigation/source.png)按 0.5px 内描边校准。普通及提示弹窗原图保留来源，所有弹窗标题按[弹层分区背景](../components/01-foundation/foundation-dialog/foundation-dialog.md#弹层分区背景)统一使用导航色。

[次要按钮 24:2110](visual-assets/foundation/button/source.png) · [普通和提示弹窗 188:686](visual-assets/foundation/dialog/source.png) · [更多筛选 435:2401](visual-assets/application-module/application-more-filters-dialog/source.png) · [详情抽屉 151:2115](visual-assets/application-module/application-detail-drawer/source.png)。参考图包含手柄溢出区域，业务尺寸按组件规范计算。

[数据筛选搜索 84:2803](visual-assets/application-module/application-query-toolbar/source.png) · [二级导航 24:166](visual-assets/application-module/application-secondary-navigation/source.png)。历史画板只用于对应场景，当前装配读取这两个组件。

[查询栏最新位置 84:2803](visual-assets/application-module/application-query-toolbar/source.png) 左侧筛选，右侧搜索、排序、模式和设置。下方 2015 系列仅记录旧画板结构，不能用来确定现行搜索位置。

> GAP Design Kit 584:3436 见[内容模式与切换预览](../components/03-application-module/application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。五个变体和框架示例的六张缩略图见对应表格。优先于下列历史页面图。

## 历史参考 · 不用于当前还原

[消息](visual-assets/legacy-showcase/shell-message-panel.png)、[系统设置](visual-assets/legacy-showcase/shell-system-settings-page.png)、[更新管理](visual-assets/legacy-showcase/shell-update-manager-panel.png) 尚缺新版整页样例。旧图仅供追溯。
旧查询栏 [2015:480](visual-assets/legacy-showcase/query-toolbar-default.png)、[2015:562](visual-assets/legacy-showcase/query-toolbar-without-tabs.png)、[2015:386](visual-assets/legacy-showcase/query-toolbar-selected-filters-dropdown.png) 和[更多筛选](visual-assets/legacy-showcase/query-toolbar-more-filters.png) 保留原始出处。当前查询栏按 84:2803 和组件合同校准。

## Figma 节点校准

| Figma 节点 | 页面/区域 | 结构或模式 | 校准要点 |
|---|---|---|---|
| [`2015:386 / 已选择筛选项、下拉卡片`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-386&m=dev) | QueryToolbar | `Tabs + Query + Feedback / dropdown open` | 固定顺序、最多 4 个 Quick Filter 全部直显、28px Applied Filter Tag、“重置”、136×170px Page Mode Dropdown |
| [`2015:480 / 默认`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-480&m=dev) | QueryToolbar | `Tabs + Query` | 历史排序位置，当前按 84:2803；最多 4 个已选 Quick Filter 全部直显；Custom 为 Icon-only + Tooltip；Detailed Filter 打开全部筛选弹窗 |
| [`2015:562 / 无 Tab 切换`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2015-562&m=dev) | QueryToolbar | `Query only` | Tab Row 与 8px Gap 同时收起，仅保留 32px Query Row |
| [`2077:302 / 新建选择-默认`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2077-302&m=dev) | SystemCreateButton | `新建选择 / 默认` | 单个 Primary Button + 向下箭头；按钮高 32px、Radius 12px，不是 split button |
| [`2077:303 / 新建选择-展开`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2077-303&m=dev) | SystemCreateButton | `新建选择 / 展开` | 按钮向上箭头；右对齐 208px 菜单，卡片 Radius 16px、菜单项 Radius 12px |
| [`2026:1267 / 工作台结构`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2026-1267&m=dev) | WORKBENCH | `overview / COMPOSITE / hybrid` | 52px Context、6 项 Metrics、左列 Analysis → Pending、右侧跨高单列 Quick Actions Rail |
| [`2038:2548 / 全部待办`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2038-2548&m=dev) | WORKBENCH | `all-pending / list-dominant scene` | Header 返回 + 2 个筛选 + Refresh；保留 6 项 Metrics；20px 圆角 Surface 内为纯文本 Tabs + 4 列表格，当前节点无 Pagination |

Figma 节点链接用于规范维护和人工校准，不是页面生成时的网络依赖。节点更新后应把已确认的结构、几何、状态与交互同步回对应 Normative Owner；如链接与 Owner 文字合同冲突，在修订合同前仍以 Owner 为准。

## 维护约定

- 命名：`{domain}-{state-or-mode}.png`，避免覆盖其它版本；只保留真实项目截图或 Figma 原节点渲染，禁止用生成结果代替设计源。
- 截图更新时记录来源、日期、页面模式及界面状态；视觉参考不得覆盖 `GENERATIVE-SPEC.md` 或对应 Normative Owner。
- 截图中的业务演示文案和模拟数据不作为规范字段或数据口径。
- 若截图与 Normative Owner 冲突，以 Owner 为准并明确标记 Drift。
- 截图如包含账户、联系方式、真实业务对象或敏感信息，合入前应完成审查和脱敏。
- 既有整页截图约 2048×1040；新增 QueryToolbar 条带分别为 1878×72、1878×32、1878×255px，具体像素尺寸以各文件为准。

## 对应规范

- `02-应用外层框架/应用外层框架.md`：Shell 系列。
- `05-页面类型/01-工作台/工作台.md`：工作台。
- `05-页面类型/02-台账/台账.md`：五种台账模式。
- `05-页面类型/06-详情页面/详情页面.md`：资产详情抽屉。
- `components/03-application-module/application-query-toolbar/application-query-toolbar.md`：Context Summary、Search、固定 Sort、Quick Filters、Custom Quick Filters、Detailed Filter 与 Applied Feedback。


## GAP 2026-11-24 最新组件视觉优先级（Informative）

旧 `M0LYoEPnwKuqzX268RT1Fr` 截图只用于业务工具栏结构与历史场景对照；当前 **Button / 快捷筛选 / 表格组合** 外观应读取最新 Figma `PS4I3rCMCtVQzYouWtQtKP`，但交付生成仍以 Owner 自包含文档为 Normative。具体节点：`24:2110 / Button`、`39:2328 / 快捷筛选`、`89:3754 / 选项卡常规`、`375:2137 / 表格组合`。最新 Feedback Tag 28px、Toolbar 历史流内高 32/72/108px；当前为 32/68/72/108px。禁止因旧图片的 104px/24px 数值覆盖新规范。


## GAP Design Kit 2026-11-24 固定 SVG 图标索引

| Asset | Figma source | Owner | Rule |
| --- | --- | --- | --- |
| [`application-module-switch.svg`](visual-assets/icons/application-module-switch.svg) | `367:2189 / icon/模块切换` | `ApplicationModuleSwitcher.Trigger` | 16×16px，Figma 源导出彩色 SVG；仅此功能图标允许独立于 Lucide，不能回退 `299:1888 / icon/模块切换旧` |

文件原始包含 `#A79C96` / `#5D4138` 两层圆角方块、半透明模糊层和白色循环箭头；所有颜色/路径/滤镜以仓库内 SVG 为准，不要求生成器运行时访问 Figma。


## 2026-11-25 直接导出的三级视觉参考（Informative）

2026-12-30 已从源节点更新 24:2110、142:1535、394:2748 的浅色截图与交互图库双主题配图。其他历史截图沿用采集时配色，生成时按[主色与交互前景](../06-基础通用规范/06-主题适配/主题适配.md#主色与交互前景)解析。

以下 PNG 直接来自 Figma 已存在的 Node，未重绘、未拼接、未改色。截图为源节点原始像素尺寸（非 2x 资源）；组件集可能包含编辑器边界及透明底，不能将其当运行时边框或宿主合成色。主题为当前源节点显示状态，不能仅凭本次导出宣称深色状态已核验。组件源优先于历史页面的控件外观；页面源用于结构和密度；如与 Normative Owner 不符，标记 Drift，不反向修改规范值。

| 级别 / PNG | 来源节点 | 原始尺寸 | Owner |
|---|---|---|---|
| [foundation/button](visual-assets/foundation/button/source.png) | [24:2110](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-2110) | 1118×158 | [Owner](../components/01-foundation/foundation-button/foundation-button.md) |
| [application-atomic/search-field](visual-assets/application-atomic/search-field/source.png) | [39:2199](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=39-2199) | 280×228 | [Owner](../components/02-application-atomic/search-field/search-field.md) |
| [application-atomic/application-filter-menu](visual-assets/application-atomic/application-filter-menu/source.png) | [39:2328](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=39-2328) | 142×280 | [Owner](../components/02-application-atomic/application-filter-menu/application-filter-menu.md) |
| [application-atomic/list-table-pagination](visual-assets/application-atomic/list-table-pagination/source.png) | [142:1535](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=142-1535) | 1020×70 | [Owner](../components/02-application-atomic/list-table-pagination/list-table-pagination.md) |
| [foundation/tooltip](visual-assets/foundation/tooltip/source.png) | [445:2514](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=445-2514) | 124×260 | [Owner](../components/01-foundation/foundation-tooltip/foundation-tooltip.md) |
| [foundation/select-options](visual-assets/foundation/select-options/source.png) | [89:3754](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=89-3754) | 674×210 | [Owner](../components/01-foundation/foundation-select/foundation-select.md) |
| [application-module/application-query-toolbar](visual-assets/application-module/application-query-toolbar/source.png) | [84:2803](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=84-2803) | 1876×108 | [Owner](../components/03-application-module/application-query-toolbar/application-query-toolbar.md) |
| [foundation/pill-tabs](visual-assets/foundation/pill-tabs/source.png) | [544:3415](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=544-3415) | 224×32 | [Owner](../components/01-foundation/foundation-tabs/foundation-tabs.md) |
| [foundation/pill-tab-states](visual-assets/foundation/pill-tab-states/source.png) | [544:3296](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=544-3296) | 364×68 | [Owner](../components/01-foundation/foundation-tabs/foundation-tabs.md) |
| [application-module/process-start](visual-assets/application-module/process-start/source.png) | [513:1369](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=513-1369) | 336×178（含延伸线导出高 206） | [Owner](../components/03-application-module/application-record-detail-body/application-record-detail-body.md) |
| [application-module/process-end](visual-assets/application-module/process-end/source.png) | [513:1370](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=513-1370) | 336×178 | [Owner](../components/03-application-module/application-record-detail-body/application-record-detail-body.md) |
| [application-module/application-more-filters-dialog](visual-assets/application-module/application-more-filters-dialog/source.png) | [435:2401](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=435-2401) | 400×244 | [Owner](../components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md) |
| [application-module/application-record-list](visual-assets/application-module/application-record-list/source.png) | [375:2137](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=375-2137) | 1023×454 | [Owner](../components/03-application-module/application-record-list/application-record-list.md) |
| [application-module/matter-level-rows](visual-assets/application-module/matter-level-rows/source.png) | [375:2350](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=375-2350) | 788×390 | [Owner](../components/03-application-module/application-record-list/application-record-list.md) |
| [application-module/application-page-header](visual-assets/application-module/application-page-header/source.png) | [24:1521](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-1521) | 1920×504 | [Owner](../components/03-application-module/application-page-header/application-page-header.md) |
| [application-module/data-update](visual-assets/application-module/data-update/source.png) | [300:2325](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=300-2325) | 183×140 | [Owner](../components/03-application-module/application-page-header/application-page-header.md) |
| [standards-showcase/figma/workbench-overview](visual-assets/standards-showcase/figma/workbench-overview/source.png) | [2026:1267](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2026-1267) | 1920×1080 | [Owner](../05-页面类型/01-工作台/工作台.md) |
| [standards-showcase/figma/workbench-all-pending](visual-assets/standards-showcase/figma/workbench-all-pending/source.png) | [2038:2548](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2038-2548) | 1920×1080 | [Owner](../05-页面类型/01-工作台/工作台.md) |
| [standards-showcase/figma/ledger-list](visual-assets/standards-showcase/figma/ledger-list/source.png) | [2006:2360](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-2360) | 2186×1130 | [Owner](../03-页面布局/01-列表布局/列表布局.md) |
| [standards-showcase/figma/ledger-split](visual-assets/standards-showcase/figma/ledger-split/source.png) | [2006:2031](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-2031) | 2186×1130 | [Owner](../03-页面布局/03-分栏布局/分栏布局.md) |
| [standards-showcase/figma/ledger-card](visual-assets/standards-showcase/figma/ledger-card/source.png) | [2006:2628](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-2628) | 2186×1130 | [Owner](../03-页面布局/02-卡片布局/卡片布局.md) |
| [standards-showcase/figma/ledger-board](visual-assets/standards-showcase/figma/ledger-board/source.png) | [2006:2791](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-2791) | 2186×1130 | [Owner](../03-页面布局/04-看板布局/看板布局.md) |
| [standards-showcase/figma/shell-basic](visual-assets/standards-showcase/figma/shell-basic/source.png) | [2006:3037](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3037) | 2186×96 | [Owner](../02-应用外层框架/应用外层框架.md) |
| [standards-showcase/figma/shell-group](visual-assets/standards-showcase/figma/shell-group/source.png) | [2006:3185](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3185) | 2186×144 | [Owner](../02-应用外层框架/应用外层框架.md) |
| [standards-showcase/figma/shell-platform](visual-assets/standards-showcase/figma/shell-platform/source.png) | [2006:3359](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3359) | 2186×1142 | [Owner](../02-应用外层框架/应用外层框架.md) |
| [standards-showcase/figma/drawer-regular](visual-assets/standards-showcase/figma/drawer-regular/source.png) | [2006:3706](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3706) | 1280×1142 | [Owner](../components/03-application-module/application-detail-drawer/application-detail-drawer.md) |
| [standards-showcase/figma/drawer-main-aside](visual-assets/standards-showcase/figma/drawer-main-aside/source.png) | [2006:3734](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3734) | 1280×1142 | [Owner](../components/03-application-module/application-detail-drawer/application-detail-drawer.md) |
| [standards-showcase/figma/drawer-media-summary](visual-assets/standards-showcase/figma/drawer-media-summary/source.png) | [2006:3803](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr?node-id=2006-3803) | 1280×1142 | [Owner](../components/03-application-module/application-detail-drawer/application-detail-drawer.md) |

### 生成与维护

- 生成前先从本索引选出所用组件、组合和页面的适用参考，阅读其 Normative Owner；有新版组件参考时不得用旧页面截图覆盖组件视觉事实。
- 生成后对同主题、状态、背景、视口的截图分别进行组件 / 组合 / 页面校准；测量实际 CSS 与交互，静态图片不证明运行时行为。
- 维护按 Node ID 重取原始图像，保持稳定路径、登记日期/来源/像素尺寸/主题/适用状态；同步根规范与插件镜像。禁止以生成 HTML 截图作为 Figma 原图。
- 缺口：尚未完整覆盖所有 Foundation、Dark、宿主背景、窄视口、日历及其余页面类型。旧台账节点 `1979:2`、`1973:17259` 本次未找到，改用当前 Page 9 的 `2006:2360`、`2006:2031` 作结构参考；不据此推断源规范节点已替换。历史参考继续保留，不冒充新版组件。


## 2026-12-10 GAP Design Kit 增量校准

| PNG | Figma Node | 源尺寸 | 更新 |
|---|---|---|---|
| [日期元素](visual-assets/foundation/date-elements/source.png) | 394:2748 | 360×66 | 新增：8 个正式 Variant |
| [日期选择](visual-assets/foundation/date-picker/source.png) | 484:235 | 499×686 | 新增：单日、范围 |
| [更多筛选](visual-assets/application-module/application-more-filters-dialog/source.png) | 435:2401 | 400×244 | 原位替换：字段文案和箭头紧邻靠左 |

12 张已有核心组件源图重新导出，11 张 PNG blob SHA 一致，更多筛选发生变化。上述新增图为当前源节点原始渲染，编辑器边框不是运行时描边。日期选择 Owner 已覆盖，当时业务日历整页参考待补，现可查看上方日历演示，Figma 页面源仍待补。10 个页面做了结构目录盘点，变量集合数量基础61、应用63不变；本次未逐项复核所有变量值或全部未入库组件，不宣称全库像素验收。源主题/真实 Dark、范围缺失变体与宿主交互仍待验收。

## GAP 分栏调宽

2026-12-28 已更新三态原图并复核弹窗两侧实例。默认轨道和把手内描边使用同一线条深变量，查看[新建弹窗](visual-assets/standards-showcase/index.html#create)、[详情](visual-assets/standards-showcase/index.html#detail)及[分栏](visual-assets/standards-showcase/index.html#split)。

[584:2767 默认、移入与点击](visual-assets/application-atomic/application-split-resize-handle/source.png) · [拖动组件](../components/02-application-atomic/application-split-resize-handle/application-split-resize-handle.md)。组件集画布仅用于状态校准，三列之间的留白不进入页面。
