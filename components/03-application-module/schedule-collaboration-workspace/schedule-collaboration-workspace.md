---
component_id: schedule-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 日程协同工作台 / Schedule Collaboration Workspace

## 1. 组件定位

日程工作区模块，组合迷你日历导航、周期工具栏、日/周/月切换、日历面板、编辑器与详情 Sheet。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/calendar/ui/CalendarWorkbench.jsx`
- 样式：`apps/web/src/features/calendar/ui/CalendarTool.css`
- Owner：`features/calendar`

## 3. 交互合同

- 跨能力 intent 只消费一次；
- 事件点击先打开详情，再进入编辑；
- 参与人和附件只保存稳定 ID；
- 人员选择复用 `PeoplePickerDialog`；
- 顶栏动作与搜索分别复用共享 `SystemButton`、`SearchField`。

## 4. 边界

日程数据、冲突判断、编辑器状态与业务规则保持 calendar feature-owned。
