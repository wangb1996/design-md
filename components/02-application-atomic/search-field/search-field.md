---
component_id: search-field
system_layer: application-atomic
category: entry-components
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 搜索框 / SearchField

## 1. 组件定位

基于 InputGroup 的共享紧凑搜索入口，统一搜索图标、受控值、可访问名称与工作栏尺寸。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/common/SearchField.jsx`
- 样式：`apps/web/src/shared/ui/common/SearchField.module.css`、`apps/web/src/components/ui/input-group.tsx`、`apps/web/index.css`
- Owner：`shared/ui/common`

## 3. Props 合同

- `value?: string`
- `onChange(event)`
- `placeholder?: string`
- `ariaLabel: string`
- `inputProps` 透传普通搜索输入属性

## 4. 交互合同

- 支持受控与非受控输入；
- 统一紧凑工作栏高度、hover 与 focus 状态；
- 组件不持有业务过滤状态；
- 查询提交策略由所属 Module / feature 决定。

## 5. 使用边界

产品级检索入口优先复用本组件，不复制搜索图标、输入外壳或局部搜索视觉。
