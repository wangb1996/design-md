# Application Module 应用模块组件索引

> System Layer：`application-module`  
> 项目仓库：`songluo-ctyl/SupervisionPlatform`  
> Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`  
> 本次目录复核基线：`4578a991d960f226019c3c7fd08be2b8675b3cfa`

Application Module 是由 Foundation / Application Atomic 组合形成的**受控产品结构组件**。当前项目 Catalog 正式登记 **24 个模块组件**。Module 仍属于 Component Layer，不等于 Page Layout、Page Type 或 Application Template。

## 1. 当前组件

### top-navigation / 最顶部导航（1）
- `top-navigation-primary-bar`

### workbench-sidebar / 工作台左侧菜单（1）
- `global-sidebar`

### collaboration-workbench / 协同工作台（4）
- `people-picker-dialog`
- `contacts-collaboration-workspace`
- `schedule-collaboration-workspace`
- `files-collaboration-workspace`

### application-primary-navigation / 应用一级导航（1）
- `application-primary-navigation`

### application-secondary-navigation / 应用二级导航（2）
- `application-secondary-navigation`
- `application-module-switcher`

### application-overlays / 应用反馈与浮层（1）
- `application-global-action-panel`

### application-lists / 应用列表（2）
- `application-record-list`
- `list-batch-action-bar`

### application-statistics / 应用数据统计（5）
- `application-metric-strip` — basic
- `application-metric-trend` — trend
- `application-metric-chart` — chart
- `application-metric-primary-secondary` — primary-secondary
- `application-metric-status` — status

### application-content-components / 应用内容组件（7）
- `application-page-header`
- `application-split-list-sidebar`
- `application-query-toolbar`
- `application-filter-list`
- `application-detail-drawer`
- `application-form-dialog`
- `application-record-detail-body`

## 2. Module 判定

Module 通常满足以下一项或多项：

- 组合多个原子能力形成完整任务结构；
- 对内部区域顺序、状态协作或动作归属有稳定合同；
- 可以作为多个页面的整块能力直接复用；
- 由 shared/widget/feature Owner 维护，不允许业务页面复制内部结构。

但 Module 不拥有 Page Layout 分类权。LIST / SPLIT / BOARD 等页面空间组织仍由 `03-页面布局/` 决定。

## 3. 文件规则

```text
<component-id>/
├─ <component-id>.md
└─ <component-id>.css
```

MD 必须记录 `system_layer: application-module`、Catalog Category、项目源码与维护边界；CSS 只维护规范合同并消费正式 Token。

## 4. 本轮迁移

旧文件包曾把部分完整结构组件放在 `02-application-atomic/`。本轮按项目 `productionComponentCatalog` 和合同测试将其迁移至本目录，并新增项目当前已有但旧文件包缺失的 6 个 Module：

- `application-module-switcher`
- `application-metric-trend`
- `application-metric-chart`
- `application-metric-primary-secondary`
- `application-metric-status`
- `application-filter-list`
