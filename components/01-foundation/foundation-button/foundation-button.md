---
component_id: foundation-button
system_layer: foundation
category: actions
repository_commit: e67d2387539a07c08766c493885d0ac52bd489c3
---

# Button / 按钮

## 1. 组件定位

- **类型**：基础组件（Foundation）
- **仓库登记状态**：已接入
- **目录分类**：动作组件
- **用途**：按钮的 shadcn/ui 基础实现，作为原子组件与业务模块的可复用底座。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 组件源码：`apps/web/src/components/ui/button.tsx`
- 生产样式来源：`apps/web/index.css`、`apps/web/styles/13-shadcn-adapter.css`
- 同步提交：`e67d238`

> 本地 `foundation-button.css` 是规范 CSS，不复制仓库 Tailwind/shadcn 实现；它只声明本组件允许消费的 Design Token。

## 3. Design Token

- `--ds-color-surface`
- `--ds-color-text`
- `--ds-color-border`
- `--ds-color-application-accent`
- `--ds-color-on-accent`
- `--ds-color-danger`
- `--ds-font-size-body`
- `--ds-line-height-body`
- `--ds-button-padding-inline`
- `--ds-button-content-gap`
- `--ds-radius-16`

规则：基础组件优先读取 `--ds-*` Foundation Token；业务页面不得在组件外重新定义其颜色、字体、间距或圆角。

## 4. 组成与状态

- 主导出：`Button`
- 源模块：`button.tsx`
- 常见状态：默认、hover/focus、active/open、disabled；具体状态以生产源码可用能力为准。

## 5. 使用边界

- 基础组件只提供通用 UI 能力，不持有业务权限、业务路由和业务数据口径。
- 业务侧需要更稳定的产品语义时，应优先使用已登记的 `application-atomic` 组件，而不是在页面内重复封装。

## 6. 交互规范

- 支持鼠标与键盘触发。
- 禁用状态不得继续触发动作。
- 文本 Button 的字号、行高、内边距和图标间距必须由基础 Token 提供。

## 7. 使用场景建议

- 用于触发操作、切换状态或组织动作组。
- 只有在上层没有对应 `application-atomic` 语义组件时，才直接组合 Foundation 组件。
