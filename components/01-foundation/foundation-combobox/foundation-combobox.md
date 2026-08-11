---
component_id: foundation-combobox
system_layer: foundation
category: input-selection
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# Combobox / 组合框

## 1. 组件定位

- **类型**：基础组件（Foundation）
- **仓库登记状态**：可用未接入
- **目录分类**：输入与选择
- **用途**：组合框的 shadcn/ui 基础实现，作为原子组件与业务模块的可复用底座。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 组件源码：`apps/web/src/components/ui/combobox.tsx`
- 生产样式来源：`apps/web/index.css`、`apps/web/styles/13-shadcn-adapter.css`
- 同步提交：`e67d238`

> 本地 `foundation-combobox.css` 是规范 CSS，不复制仓库 Tailwind/shadcn 实现；它只声明本组件允许消费的 Design Token。

## 3. Design Token

- `--ds-color-surface`
- `--ds-color-text`
- `--ds-color-text-placeholder`
- `--ds-color-border`
- `--ds-color-application-accent`
- `--ds-color-danger`
- `--ds-radius-12`
- `--ds-radius-16`

规则：基础组件优先读取 `--ds-*` Foundation Token；业务页面不得在组件外重新定义其颜色、字体、间距或圆角。

## 4. 组成与状态

- 主导出：`Combobox`
- 源模块：`combobox.tsx`
- 常见状态：默认、hover/focus、active/open、disabled；具体状态以生产源码可用能力为准。

## 5. 使用边界

- 基础组件只提供通用 UI 能力，不持有业务权限、业务路由和业务数据口径。
- 业务侧需要更稳定的产品语义时，应优先使用已登记的 `application-atomic` 组件，而不是在页面内重复封装。

## 6. 交互规范

- 输入、选择与焦点状态遵循控件原生语义。
- 校验和提交由业务表单或页面容器负责。
- 字段与展开列表的圆角层级必须通过 Design Token 区分。

## 7. 使用场景建议

- 用于采集、编辑、筛选和选择业务数据。
- 只有在上层没有对应 `application-atomic` 语义组件时，才直接组合 Foundation 组件。
