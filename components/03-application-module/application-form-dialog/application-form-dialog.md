---
component_id: application-form-dialog
system_layer: application-module
category: application-content-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用表单弹窗 / ApplicationFormDialog

## 1. 组件定位

新建或编辑记录的共享表单弹窗模块。项目当前提供 small / large 两种标准尺寸，并内置 schema 字段布局能力。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`、`apps/web/index.css`
- Owner：`shared/ui/application`

## 3. Props 合同

- `open / onOpenChange`
- `title`
- `size?: 'small' | 'large'`
- `fields?: ApplicationSchemaField[]`
- `values? / onValueChange?`
- `columns?: 2 | 3`
- `onSubmit`
- `children`

## 4. 交互合同

- small 默认对应 720px / 2 列，large 对应 960px / 3 列；
- 取消和关闭统一通过 `onOpenChange`；
- 提交只回传业务事件，不在组件内处理真实业务保存；
- 校验、错误和权限由调用方负责。
