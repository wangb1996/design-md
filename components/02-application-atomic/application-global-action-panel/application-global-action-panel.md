---
component_id: application-global-action-panel
system_layer: application-atomic
category: application-global-actions
repository_commit: 86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c
generation_policy: document-only
---

# 应用全局功能 / ApplicationGlobalActionPopover

## 1. 组件定位

本组件是应用一级导航右侧全局功能的唯一 owner，负责：

1. 五个标准全局功能 Trigger；
2. Trigger 的分组、Tooltip、Active 状态；
3. `运行总览 / 风险预警 / 消息 / 待办` 的共享 Popover；
4. `设置` 的 Drawer 触发；
5. Popover 关闭后的焦点恢复。

页面、Page Context 和二级导航不得复制这组全局功能。

## 2. 仓库来源

- 功能模型：`apps/web/src/features/application-global-actions/model/applicationGlobalActionModel.js`
- Trigger / Popover：`apps/web/src/features/application-global-actions/ui/ApplicationGlobalActionPopover.jsx`
- Popover 外框 CSS：`ApplicationGlobalActionPopover.module.css`
- Panel 内容：`ApplicationGlobalActionPanel.jsx`
- Panel CSS：`ApplicationGlobalActionPanel.module.css`
- 导航组合 owner：`TopNavigationSecondaryNav.jsx`
- 导航 Trigger CSS：`apps/web/styles/02-navigation.css`
- 同步提交：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`

## 3. 标准功能注册表

仓库模型固定登记五项能力：

| actionId | 文案 | 图标 | displayMode | 标准结果 |
| --- | --- | --- | --- | --- |
| `messages` | 消息 | `MessageSquareText` | `panel` | 打开消息 Panel |
| `todo` | 待办 | `FileCheck2` | `panel` | 打开待办 Panel |
| `dashboard` | 运行总览 | `LayoutGrid` | `panel` | 打开运行总览 Panel |
| `riskWarning` | 风险预警 | `ShieldAlert` | `panel` | 打开风险预警 Panel |
| `config` | 设置 | `Settings` | `drawer` | 打开应用设置 Drawer |

仓库当前标准渲染顺序：**消息 → 待办 → 运行总览 → 风险预警 → 设置**。

### 3.1 固定 Icon Registry（生成时不得替换）

五个框架级全局功能使用固定内联 SVG；语义对应仓库的 `MessageSquareText / FileCheck2 / LayoutGrid / ShieldAlert / Settings`。为保证不同生成器结果一致，生成阶段不得临时调用其他 Icon 库。统一属性：`viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、`stroke-width="1.8"`、`stroke-linecap="round"`、`stroke-linejoin="round"`；最终显示尺寸由 CSS 固定为 18×18px。

```html
<!-- messages / MessageSquareText -->
<svg data-icon="messages" viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 9h8M8 13h6"/></svg>

<!-- todo / FileCheck2 -->
<svg data-icon="todo" viewBox="0 0 24 24"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg>

<!-- dashboard / LayoutGrid -->
<svg data-icon="dashboard" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>

<!-- riskWarning / ShieldAlert -->
<svg data-icon="riskWarning" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/><path d="M12 8v4M12 16h.01"/></svg>

<!-- config / Settings -->
<svg data-icon="config" viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.09a2 2 0 0 1 1 1.74v.5a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
```

> 上述代码块只省略了重复的 SVG 外层 stroke 属性；真实生成时必须补齐本节统一属性，不得改变 path/rect/circle 几何。

仓库分组顺序：

```text
[消息][待办]  |  [运行总览][风险预警]  |  [设置]
```

生成器不得根据文案长度或自身审美重排这五项。

## 4. 标准结构

```html
<div
  data-component-id="application-global-action-panel"
  data-component-part="global-actions"
  aria-label="应用全局功能"
>
  <div data-component-part="global-action-group" aria-label="消息与待办">
    <button data-component-part="global-action" data-action-id="messages" aria-label="消息"></button>
    <button data-component-part="global-action" data-action-id="todo" aria-label="待办"></button>
  </div>

  <div data-component-part="global-action-group" aria-label="总览与预警">
    <button data-component-part="global-action" data-action-id="dashboard" aria-label="运行总览"></button>
    <button data-component-part="global-action" data-action-id="riskWarning" aria-label="风险预警"></button>
  </div>

  <button data-component-part="global-action" data-action-id="config" aria-label="设置"></button>

  <!-- panel action 打开时，由 Popover Portal 渲染： -->
  <section data-component-part="global-action-popover" hidden></section>
</div>
```

每个 Trigger 内使用对应 18px SVG；文案通过 Tooltip 展示，不在 32px Trigger 内常驻显示。

## 5. Trigger 几何

### 5.1 外层动作容器

- 高度：32px。
- `inline-flex`，垂直居中。
- 外层 gap：8px。
- 右侧 padding：8px。
- 右边界：1px `--ui-shell-action-divider-strong`。
- 两个功能组之间：第二组额外 `padding-left:8px`，并增加 1px `--ui-shell-action-divider-soft` 左分隔线。
- 每组内部 gap：4px。

### 5.2 单个 Trigger

| 属性 | 规范 |
| --- | --- |
| 尺寸 | 32×32px |
| padding | 0 |
| border | 0 |
| radius | 16px |
| 默认背景 | transparent |
| 默认文字/Icon | `--application-text` |
| Icon | 18×18px |
| Hover / focus | `--ds-color-hover-neutral` |
| Active 背景 | `--ui-shell-global-action-active-background` |
| Active 前景 | `--ui-shell-global-action-active-text` |

Active 只表达 Overlay 已打开，不代表页面路由选中。

### 5.3 Tooltip

- hover / focus-visible 时显示；Active / `aria-expanded=true` 时隐藏，避免与 Popover 重叠。
- 位于 Trigger 下方 8px，水平居中。
- 高 28px；水平 padding 10px；8px 圆角。
- Tooltip 文案固定使用对应功能 label。

## 6. Panel 与 Drawer 交互

### 6.1 四个 Panel 功能

`消息 / 待办 / 运行总览 / 风险预警` 共用同一个 Popover owner：

- `align=end`；`side=bottom`；`sideOffset=10px`。
- Popover 宽度：`min(720px, 100vw - 32px)`。
- padding 0；gap 0；border 0；20px 圆角；overflow hidden。
- Panel 最大高度：`min(680px, 100vh - 120px)`；内容超出时 Panel 自身纵向滚动。
- 点击另一个 Panel Trigger 时切换内容，不新建第二个浮层。
- 点击当前已打开 Trigger 可关闭当前 Panel。
- 点击浮层外关闭；关闭后焦点回到最后一次打开 Panel 的 Trigger。

### 6.2 Panel 演示内容结构

仓库当前 `ApplicationGlobalActionPanel` 的演示结构固定为：

```text
Global Action Panel
├─ Header
│  ├─ title / optional description
│  └─ status
├─ Metrics × 4
└─ Content Grid
   ├─ 重点队列
   └─ Side Stack
      ├─ 分布信息
      └─ 最近事项
```

四类 Panel 只替换标题、状态、指标、队列、分布和明细 Mock 数据，不改变这套演示结构。

### 6.3 设置

`设置` 使用 Drawer，不进入上述 Popover。若全局动作列表已经包含 `config`，一级导航不得再额外生成第二个独立设置 Trigger。

## 7. 组成组件来源

| 能力 | MD | CSS |
| --- | --- | --- |
| Button | `../../01-foundation/foundation-button/foundation-button.md` | `../../01-foundation/foundation-button/foundation-button.css` |
| Popover | `../../01-foundation/foundation-popover/foundation-popover.md` | `../../01-foundation/foundation-popover/foundation-popover.css` |
| Tooltip | `../../01-foundation/foundation-tooltip/foundation-tooltip.md` | `../../01-foundation/foundation-tooltip/foundation-tooltip.css` |
| Drawer | `../../01-foundation/foundation-drawer/foundation-drawer.md` | `../../01-foundation/foundation-drawer/foundation-drawer.css` |

## 8. 交互规范

- Panel Trigger 使用 `aria-expanded / aria-controls / aria-pressed` 表达打开状态。
- 设置 Trigger 使用 Drawer 的 `aria-expanded / aria-controls` 合同。
- Panel/Drawer 打开不得改变一级导航 64px 高度。
- Overlay 关闭不应改变当前 Page Layout、Module 或 Tab。
- Trigger 的位置、分组和图标样式属于框架固定信息；业务应用只绑定真实数据与处理器。

## 9. 使用场景建议

用于跨当前应用、跨页面持续可用的能力。页面级新增、导入、筛选、刷新和对象操作不属于本组件，应留在 Content 区域对应组件中。
