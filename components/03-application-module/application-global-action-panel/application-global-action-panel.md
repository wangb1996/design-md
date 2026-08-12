---
component_id: application-global-action-panel
system_layer: application-module
category: application-overlays
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用全局功能浮层 / ApplicationGlobalActionPopover

## 1. 组件定位

在当前应用上下文中统一承载全局动作触发器与受控 Popover，覆盖运行总览、风险预警、消息、待办等应用级能力。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/features/application-global-actions/ui/ApplicationGlobalActionPopover.jsx`
- 样式：`apps/web/src/features/application-global-actions/ui/ApplicationGlobalActionPopover.module.css`
- Owner：`features/application-global-actions`

## 3. 交互合同

- 面板动作切换不改变 hash；
- 外部点击与 Escape 关闭受控 Popover；
- 设置动作继续交由应用抽屉处理；
- 完整浮层保持 feature-owned，导航层不复制其内部内容。

## 4. 边界

本组件属于应用 Shell 的全局功能 Module；页面级业务动作、筛选和对象操作不得进入这里。
