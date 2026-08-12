---
component_id: contacts-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 通讯录协同工作台 / Contacts Collaboration Workspace

## 1. 组件定位

组织树、人员表、人员详情与会话/日程流转组成的通讯录工作区模块，保持 feature-owned。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/pages/collaboration/ui/ContactsTool.jsx`
- 样式：`apps/web/src/pages/collaboration/ui/ContactsTool.css`
- Owner：`pages/collaboration/ui`

## 3. 交互合同

- 组织树只影响当前人员列表筛选；
- 点击人员行打开详情；
- 会话和日程动作不得触发行详情；
- 人员选择优先复用共享 `PeoplePickerDialog`；
- 跨协同能力的动作通过稳定 intent / 回调流转，不在组件内直接写路由。

## 4. 边界

该组件是完整协同工作区 Module；通讯录业务数据、权限与组织模型保持 feature owner 所有。
