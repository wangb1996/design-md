---
component_id: search-field
system_layer: application-atomic
category: entry-components
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# 搜索框 / SearchField

## 1. 组件定位

基于 InputGroup 的共享紧凑搜索入口，是普通文本检索输入外壳的 Application Atomic Owner。统一搜索图标、受控值、可访问名称、工作栏尺寸、圆角和 focus 视觉；上层 Module / Page 只负责业务查询语义和布局。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/common/SearchField.jsx`
- 样式：`apps/web/src/shared/ui/common/SearchField.module.css`
- 基础输入：`apps/web/src/components/ui/input-group.tsx`
- 合同：`apps/web/src/shared/ui/common/searchFieldContract.test.mjs`
- Owner：`shared/ui/common`
- 同步提交：`32c20377`

## 3. Props 合同

- `value?: string`
- `onChange(event)` / 当前生产适配所需的受控查询回调
- `placeholder?: string`
- `ariaLabel: string`
- `inputProps` 透传普通搜索输入属性
- **不提供 `variant`**；当前 SearchField 只保留一个紧凑工作栏形态。

## 4. 视觉合同

- 最小高度：32px。
- 圆角：`--ds-radius-16`。
- idle / hover 使用当前 application text 的低强度中性混合反馈。
- focus-within 使用当前 `--application-surface`、`--application-accent` 边界与同源轻量 ring。
- 输入 control 本身不再叠加第二个外部矩形 focus ring；focus 由 SearchField 外壳统一表达。
- 颜色从当前 `--application-accent / surface / text / muted` 语义直接解析，不在页面建立私有色值或第二套主题回退链。

## 5. 交互合同

- 支持受控与非受控输入；
- 统一紧凑工作栏 hover 与 focus 状态；
- 组件不持有业务过滤状态；
- 查询提交策略由所属 Module / feature 决定；
- 不提供 expandable / collapsed 等历史搜索变体。

## 6. 使用边界

- 普通文本搜索统一复用 SearchField，不直接用原始 `input / Input` 复制搜索外壳。
- `ApplicationSearchField` 只负责把 SearchField 放入应用工具栏，并可拥有宽度、flex 与高度等布局约束；不得覆盖 SearchField 的颜色、边框、圆角、背景或 focus 视觉。
- `ApplicationQuerySearchControl` 只负责记录查询的提交、清除和按钮组合；不得复制 SearchField 输入外壳。
- 页面可以决定搜索作用域、提交时机和查询数据，但不重新设计 SearchField。

## 7. 当前使用场景

项目当前合同覆盖消息、日程、人员与组织、文件、工具/工具市场等普通检索入口。新增同类入口应优先复用本组件。
