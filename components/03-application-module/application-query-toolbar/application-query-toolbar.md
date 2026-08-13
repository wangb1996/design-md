---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# 搜索筛选与视图切换 / ApplicationQueryToolbar

## 1. 组件定位

企业应用查询工具栏模块。当前默认是双行结构：第一行承载任务/分类 Tabs 与顶部动作组，第二行承载结果摘要、排序、快捷筛选、更多筛选与搜索；存在已选条件时输出筛选反馈。

本模块负责**查询结构与业务组合**，不重新拥有基础搜索输入的视觉实现。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- 搜索原子：`apps/web/src/shared/ui/common/SearchField.jsx`
- Owner：`shared/ui/application`
- 同步提交：`32c20377`

## 3. 主要子能力

- `ApplicationQuerySummary`
- `ApplicationQueryActionGroup`
- `ApplicationFilterTrigger`
- `ApplicationAdvancedFilterMenu`
- `ApplicationFilterFeedback`
- `ApplicationQuerySearchControl`
- `ApplicationFilterMenu`
- `ApplicationViewModeMenu`

其中 `ApplicationQuerySearchControl` 组合 Atomic `SearchField`，负责业务记录查询的提交、清除与按钮关系；SearchField 自身继续拥有输入外壳、图标、圆角、颜色与 focus 视觉。

## 4. 交互合同

- 排序统一复用 `ApplicationFilterMenu`；
- 普通筛选与更多筛选统一使用共享 Trigger，不由业务页自建；
- 搜索是受控输入，企业列表变体通过按钮或 Enter 显式提交；
- 已选条件统一由 `ApplicationFilterFeedback` 输出移除与重置；
- 标准记录页的刷新、视图与列设置统一由 `ApplicationQueryActionGroup` 输出；
- 切换组件内视图呈现时不得清空已应用查询条件；
- Module 不得通过自己的 CSS 重写 SearchField 的 border、radius、background、color、font-size 或 focus-within 外观。

## 5. Token 与视觉边界

- Module 自身使用 `--application-*` 语义 Token 组织结果摘要、筛选、动作和布局。
- SearchField 使用当前 `--application-accent / surface / text / muted` 与 `--ds-radius-16`，其视觉合同由 `search-field` Atomic 持有。
- Application 语义直接回指 Foundation；本模块不建立 `application-default-*` 转发层。

## 6. 边界

查询状态由调用方持有；组件负责稳定结构与子组件编排，不持有业务过滤口径、数据请求和页面级路由。页面可以决定具体筛选字段、选项和查询语义，但不得复制本 Module 或其 Atomic 子组件的基础视觉实现。
