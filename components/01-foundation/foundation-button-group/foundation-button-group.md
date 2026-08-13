---
component_id: foundation-button-group
system_layer: foundation
category: actions
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# ButtonGroup / 按钮组

## 1. 组件定位

- **类型**：基础组件（Foundation）
- **仓库登记状态**：已接入
- **目录分类**：动作组件
- **用途**：组织多个 Foundation Button 的通用按钮组；负责组合关系，不建立第二套按钮视觉。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 组件源码：`apps/web/src/components/ui/button-group.tsx`
- 当前首个登记生产消费者：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 生产样式来源：`apps/web/index.css` 与 `button-group.tsx` Tailwind classes
- 同步提交：`32c20377`

> 项目当前 Catalog 已将 `button-group` 纳入已接入集合，因此本文件不再标记为“可用未接入”。

## 3. Design Token

ButtonGroup 自身只组织基础动作，按钮排版与间距沿用当前 Button 合同：

- `--ds-font-size-14`
- `--ds-line-height-20`
- `--ds-space-3`
- `--ds-space-1`
- `--ds-radius-16`
- `--ds-color-surface`
- `--ds-color-text`
- `--ds-color-border`
- `--ds-color-application-accent`
- `--ds-color-on-accent`
- `--ds-color-danger`

旧的 `--ds-font-size-body / --ds-line-height-body / --ds-button-padding-inline / --ds-button-content-gap` 不再作为正式组件合同。

## 4. 组成与状态

- 主导出：`ButtonGroup`
- 源模块：`button-group.tsx`
- ButtonGroup 负责相邻按钮的组合与边界关系；具体按钮 variant、size、loading / disabled 等能力仍由 Button 或上层语义适配器负责。
- 常见状态：default、disabled-child、mixed-intent、with-icon-button；以生产源码可用组合为准。

## 5. 使用边界

- ButtonGroup 不重新定义 Button 的颜色、字体、间距、圆角或状态语义。
- 业务数据、权限、命令执行和跨模块路由仍由调用方负责。
- Application 组件可以使用 ButtonGroup 编排动作，但不得复制 Foundation ButtonGroup 实现。

## 6. 交互规范

- 子按钮继续支持鼠标与键盘触发；禁用子项不得继续触发动作。
- 组合结构不得牺牲单个 Button 的可访问名称、focus-visible 与 disabled 语义。

## 7. 使用场景建议

用于同一上下文中的关联动作、分段命令或紧凑动作组。若业务需要稳定的 Application 语义，应由上层 Application 组件组合，而不是在 ButtonGroup 中加入业务逻辑。
