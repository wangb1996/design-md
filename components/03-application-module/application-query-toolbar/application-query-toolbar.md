---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
repository_commit: 02395bdf18b3b14e39c51c2b6c33f4d04f94cbe1
---

# 搜索筛选与视图切换 / ApplicationQueryToolbar

## 1. 组件定位

企业应用查询工具栏模块。企业型结构按内容显示：第一行承载业务 Tabs 与顶部业务动作，第二行左侧依次承载结果摘要、搜索、自定义筛选、排序/固定/更多筛选，右侧承载 `bodyActions`；有已选条件时输出独立筛选反馈。没有内容的行不保留空位。

本模块负责**查询结构与业务组合**，不重新拥有基础搜索输入的视觉实现。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- 搜索原子：`apps/web/src/shared/ui/common/SearchField.jsx`
- Owner：`shared/ui/application`
- 本次相关能力校准：`02395bdf18b3b14e39c51c2b6c33f4d04f94cbe1`，规范展示应用的 LEDGER 组合

## 3. 主要子能力

- `ApplicationQuerySummary`
- `ApplicationQueryActionGroup`
- `ApplicationFilterTrigger`
- `ApplicationAdvancedFilterMenu`
- `ApplicationFilterFeedback`
- `ApplicationQuerySearchControl`
- `ApplicationFilterMenu`
- `ApplicationViewModeMenu`
- `ApplicationCustomFilterMenu`
- `ApplicationQueryFilterDialog`

其中 `ApplicationQuerySearchControl` 组合 Atomic `SearchField`，负责业务记录查询的提交、清除与按钮关系；SearchField 自身继续拥有输入外壳、图标、圆角、颜色与 focus 视觉。

## 4. 交互合同

- 排序统一复用 `ApplicationFilterMenu`；
- 普通筛选与更多筛选统一使用共享 Trigger，不由业务页自建；
- 搜索是受控输入，企业列表变体通过按钮或 Enter 显式提交；
- 已选条件统一由 `ApplicationFilterFeedback` 输出移除与重置；
- 标准记录页的刷新、视图与列设置统一由 `ApplicationQueryActionGroup` 输出；
- 切换组件内视图呈现时不得清空已应用查询条件；
- Module 不得通过自己的 CSS 重写 SearchField 的 border、radius、background、color、font-size 或 focus-within 外观。

### 4.1 LEDGER 已确认组合

| 插槽 | 内容 |
| --- | --- |
| `tabs` | LIST / CARD / SPLIT 的线型业务视图 |
| `summary` | 当前查询结果数量 |
| `search` | 搜索触发器；打开 Dialog 编辑关键词与筛选草稿 |
| `customFilter` | 已选常驻字段 + 自定义筛选入口，当前最多 4 项 |
| `bodyActions` | 页面结构与设置；分类分栏右侧改为内容视图与设置 |
| `trailingAction` | 顶部业务动作，例如批量核验 |
| `feedback` | 已应用条件、逐项移除、清除全部 |

- `ApplicationViewModeMenu` 为互斥 Dropdown，显示当前值；只开放一个模式时不渲染无意义的切换入口。
- 列表仅显示一个列设置图标，支持全部列/关键列/恢复默认；其他 Surface 使用其对应设置，不显示错位的列设置。
- SPLIT 的页面结构动作由调用方移入左侧搜索行 `searchAction`；右侧只放自己的内容视图和设置，不能同时保留第二份页面结构菜单。
- 查询 Dialog 通过“应用”或 Enter 一次提交，取消不提交；只读搜索触发器不能因焦点恢复自动重开 Dialog。
- 搜索、筛选、结构、业务视图与列/密度配置分别管理状态；可交互设置必须真实改变相应 Surface。

## 5. Token 与视觉边界

- Module 自身使用 `--application-*` 语义 Token 组织结果摘要、筛选、动作和布局。
- SearchField 使用当前 `--application-accent / surface / text / muted` 与 `--ds-radius-16`，其视觉合同由 `search-field` Atomic 持有。
- Application 语义直接回指 Foundation；本模块不建立 `application-default-*` 转发层。

## 6. 边界

查询状态由调用方持有；组件负责稳定结构与子组件编排，不持有业务过滤口径、数据请求和页面级路由。页面可以决定具体筛选字段、选项和查询语义，但不得复制本 Module 或其 Atomic 子组件的基础视觉实现。
