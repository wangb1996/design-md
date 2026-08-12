---
component_id: application-query-toolbar
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 搜索筛选与视图切换 / ApplicationQueryToolbar

## 1. 组件定位

企业应用查询工具栏模块。当前默认是双行结构：第一行承载任务/分类 Tabs 与顶部动作组，第二行承载结果摘要、排序、快捷筛选、更多筛选与搜索；存在已选条件时输出筛选反馈。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- Owner：`shared/ui/application`

## 3. 主要子能力

- `ApplicationQuerySummary`
- `ApplicationQueryActionGroup`
- `ApplicationFilterTrigger`
- `ApplicationAdvancedFilterMenu`
- `ApplicationFilterFeedback`
- `ApplicationQuerySearchControl`
- `ApplicationFilterMenu`
- `ApplicationViewModeMenu`

## 4. 交互合同

- 排序统一复用 `ApplicationFilterMenu`；
- 普通筛选与更多筛选统一使用共享 Trigger，不由业务页自建；
- 搜索是受控输入，企业列表变体通过按钮或 Enter 显式提交；
- 已选条件统一由 `ApplicationFilterFeedback` 输出移除与重置；
- 标准记录页的刷新、视图与列设置统一由 `ApplicationQueryActionGroup` 输出；
- 切换组件内视图呈现时不得清空已应用查询条件。

## 5. 边界

查询状态由调用方持有；组件负责稳定结构与子组件编排，不持有业务过滤口径、数据请求和页面级路由。
