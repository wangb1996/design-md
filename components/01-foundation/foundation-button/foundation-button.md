---
component_id: foundation-button
system_layer: foundation
category: actions
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# Button / 按钮

## 1. 组件定位

- **类型**：基础组件（Foundation）
- **仓库登记状态**：已接入
- **目录分类**：动作组件
- **用途**：项目 shadcn/ui Button 的基础实现，是按钮视觉、尺寸和基础交互的唯一 Foundation Owner。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 组件源码：`apps/web/src/components/ui/button.tsx`
- 生产样式来源：`apps/web/index.css` 与 `button.tsx` Tailwind classes
- 同步提交：`32c20377`

> 本地 `foundation-button.css` 是规范 CSS，不复制仓库 Tailwind/shadcn 实现；它只声明本组件允许消费的 Design Token。

## 3. Design Token

当前基础合同使用：

- `--ds-font-size-14`
- `--ds-line-height-20`
- `--ds-space-3` — 默认文字按钮横向内边距 12px
- `--ds-space-1` — 默认图标与文字间距 4px
- `--ds-radius-16`
- `--ds-color-surface`
- `--ds-color-text`
- `--ds-color-border`
- `--ds-color-application-accent`
- `--ds-color-on-accent`
- `--ds-color-danger`

旧的 `--ds-font-size-body / --ds-line-height-body / --ds-button-padding-inline / --ds-button-content-gap` 只属于文件包兼容层，不再作为本组件正式合同。

## 4. Props 与状态

- 主导出：`Button`
- 源模块：`button.tsx`
- `variant`：表达 primary / secondary / outline / ghost / destructive / link 等基础动作外观；以生产源码当前可用值为准。
- `size`：支持默认、xs、sm、lg 与 icon 系列尺寸；具体集合以生产源码为准。
- 常见状态：default、hover、active、focus-visible、disabled、aria-expanded / aria-invalid。

## 5. 使用边界

- Button 拥有基础按钮的排版、间距、圆角与交互表面；业务页面不得通过局部 CSS 建立第二套按钮基础视觉。
- Application 级动作优先使用 `system-button-application` 作为语义适配器；SystemButton 仍复用本 Foundation Button，而不是复制按钮实现。
- 基础组件不持有业务权限、业务路由或业务数据口径。

## 6. 交互规范

- 支持鼠标与键盘触发；disabled 状态不得继续触发动作。
- 默认正文按钮使用 14/20px 排版、12px 横向内边距和 4px 图标文字间距。
- 等宽高 icon-only 按钮可通过 16px 圆角自然形成圆形，不新增角色型圆角 Token。
- focus / invalid 等状态使用当前基础或兼容语义 Token，不在业务页复制视觉。

## 7. 使用场景建议

用于基础动作、命令和按钮组合。只有在上层没有稳定 Application 语义适配器时，才由业务组合直接使用 Foundation Button。
