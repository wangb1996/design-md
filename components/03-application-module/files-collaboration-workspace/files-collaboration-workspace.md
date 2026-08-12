---
component_id: files-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 文件协同工作台 / Files Collaboration Workspace

## 1. 组件定位

文件中心工作区模块，组合空间/目录、上传、筛选、回收站、列表/宫格、批量选择、详情与跨协同分享能力。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/pages/collaboration/ui/FilesTool.jsx`
- 样式：`apps/web/src/pages/collaboration/ui/FilesTool.css`
- Owner：`pages/collaboration/ui`

## 3. 交互合同

- 上传、移动回收站和恢复保持当前目录语义；
- 详情与批量操作只传稳定 `fileId`；
- 文件分享和日程关联通过稳定 ID / intent 交给目标能力消费；
- 详情、筛选和选择态由文件中心 feature 持有。

## 4. 边界

该工作区保持 feature-owned；组件文件包只登记稳定结构合同，不复制文件仓储或跨业务数据逻辑。
