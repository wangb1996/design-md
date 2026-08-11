---
component_id: application-primary-navigation
system_layer: application-atomic
ued_id: UED-CMP-NAV-003
spec_id: APPLICATION.PRIMARY_NAV
category: application-primary-navigation
repository_commit: 86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c
generation_policy: document-only-with-controlled-mock
---

# 应用一级导航 / TopNavigationSecondaryNav / Application Bar

## 1. 组件定位

应用一级导航是当前应用的固定工具栏，负责 **应用身份 + 应用级全局功能**。它不承担公司身份、页面筛选、表格操作、页面标题或二级 Tab。

应用一级导航属于固定框架。生成具体业务应用时，只允许替换应用 Logo、应用名称、应用说明以及全局功能对应的数据/路由绑定；不得改变左右结构、全局功能排列方式和交互模式。组件高度只允许由全局视口合同在 Standard 64px / Compact 52px 两套登记值之间切换。

## 2. 生成硬约束

生成该组件只能使用本 MD、同目录 CSS、`01-设计Token.css` 以及本文列出的组成组件文档。

必须满足：

1. 左侧应用身份区始终存在。
2. 应用 Logo 始终有可见背景面；背景必须是 **淡 Accent 面**，不能使用整块高饱和 Accent 色。
3. 右侧标准全局功能必须按仓库当前合同实现：`消息`、`待办`、`运行总览`、`风险预警`、`设置`。
4. 前四项为 Panel；`设置` 为 Drawer，不得把五项统一改成普通页面跳转。
5. 不得在一级导航内增加页面筛选、新增、导入、业务指标、业务表格等主体内容。
6. 不得因为生成不同业务应用而移动、删除或重绘全局功能的结构和演示交互。

## 3. 仓库事实源

- 一级导航源码：`apps/web/src/widgets/navigation/ui/TopNavigationSecondaryNav.jsx`
- 全局功能触发器：`apps/web/src/features/application-global-actions/ui/ApplicationGlobalActionPopover.jsx`
- 全局功能模型：`apps/web/src/features/application-global-actions/model/applicationGlobalActionModel.js`
- 全局功能 Panel：`apps/web/src/features/application-global-actions/ui/ApplicationGlobalActionPanel.jsx`
- 生产导航样式：`apps/web/styles/02-navigation.css`
- Popover 样式：`ApplicationGlobalActionPopover.module.css`
- UED Spec：`APPLICATION.PRIMARY_NAV`
- 同步提交：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`

仓库当前全局功能分组为：

```text
消息 + 待办
      │ 组间分隔
运行总览 + 风险预警
      │ 右侧分隔
设置
```

因此标准渲染顺序为：**消息 → 待办 → 运行总览 → 风险预警 → 设置**。

## 4. 标准结构

```html
<nav data-component-id="application-primary-navigation" aria-label="应用一级导航">
  <div data-component-part="application-identity" data-logo-mode="mock">
    <span data-component-part="application-logo-wrap">
      <img data-component-part="application-logo" alt="" />
      <span data-component-part="application-logo-mock" aria-hidden="true">
        <!-- 固定 24px Mock SVG，见 6.1 -->
      </span>
    </span>
    <span data-component-part="application-copy">
      <span data-component-part="application-title-line">
        <strong data-component-part="application-title">示例应用</strong>
      </span>
      <span data-component-part="application-summary">应用说明信息</span>
    </span>
  </div>

  <div data-component-part="application-actions">
    <div data-component-id="application-global-action-panel">
      <!-- 由 application-global-action-panel.md / .css 完整实现 -->
    </div>
  </div>
</nav>
```

一级导航不得复制 `application-global-action-panel` 的内部按钮结构；生成器应继续读取该组件的 MD/CSS。

## 5. 外框几何与视觉

| 属性 | 规范 | 浅色基准 |
| --- | --- | --- |
| 高度 | `--ui-shell-application-title-height` | Standard 64px / Compact 52px |
| 宽度 | 100% | 占满壳层 |
| 布局 | flex / space-between | 左身份，右功能 |
| Align | center | 垂直居中 |
| 主 gap | `--ui-shell-application-row-gap` | 12px |
| Padding | Responsive Token | Standard 12px；Compact 6px 8px |
| 背景 | `--application-canvas` | #fbfaf8 |
| 底边 | `--ui-shell-divider` | 1px Border |
| 阴影 | none | 不做悬浮卡片 |

## 6. 左侧应用身份

### 6.1 应用 Logo

- 应用身份 Standard 高 48px / Compact 高 40px；inline-flex；gap 读取 Token；padding 0。
- Logo 外框 Standard 48×48px / Compact 40×40px；12px 圆角；overflow hidden。
- **Logo 外框背景固定使用 `--ui-shell-application-logo-background`：Accent 仅以 8% 混入 Surface，形成淡色背景。**
- 真实 Logo 按当前 `--ui-shell-application-logo-size` 渲染：Standard 48×48px / Compact 40×40px，`object-fit:contain`，位于淡色背景之上。
- 无真实 Logo：显示 24px 受控 Mock SVG；前景使用 `--ui-shell-application-logo-foreground`，不得改成白色图标 + 整块高饱和 Accent 背景。
- 生成应用只能替换真实 Logo 资产或 Mock SVG 的业务符号，不得绕过 Standard / Compact 已登记几何、背景强度和圆角。
- 标准无资产预览的 Mock glyph 固定使用以下内联 SVG，避免生成器自行画图；真实业务应用可用真实 Logo 替换整个 glyph：

```html
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="16" height="16" rx="4" />
  <path d="M8 12h8M12 8v8" />
</svg>
```

### 6.2 应用文字

| 元素 | 字体 | 颜色 | 行为 |
| --- | --- | --- | --- |
| 应用标题 | 16 / 24px，700 | `--application-text` | 单行、ellipsis |
| 应用说明 | 12 / 16px，400 | `--ds-color-text-tertiary` | 单行、ellipsis |
| 标题行 gap | 8px | — | 可容纳已登记等级 Badge |

## 6.3 Compact 信息优先级

读取 `../../../06-基础通用规范/01-视口适配/视口适配.md`。

Compact 中：

- 应用 Logo 与应用名称必须保留；
- 应用名称保持 16px，超长时 ellipsis；
- 应用说明属于 secondary 信息，允许隐藏；
- 右侧五项标准全局功能全部保留；
- 禁止通过缩小 Body / Title 字号或删除核心全局功能换取空间。

## 7. 右侧标准全局功能

右侧动作簇固定 `display:flex`、右对齐、gap 8px。全局功能由 `application-global-action-panel` 统一拥有，一级导航不得逐个复制按钮。

### 7.1 功能注册表

| actionId | 文案 | 图标语义 | 展示模式 | 点击结果 |
| --- | --- | --- | --- | --- |
| `messages` | 消息 | `MessageSquareText` | Panel | 打开消息全局功能 Popover |
| `todo` | 待办 | `FileCheck2` | Panel | 打开待办全局功能 Popover |
| `dashboard` | 运行总览 | `LayoutGrid` | Panel | 打开运行总览 Popover |
| `riskWarning` | 风险预警 | `ShieldAlert` | Panel | 打开风险预警 Popover |
| `config` | 设置 | `Settings` | Drawer | 打开应用设置 Drawer |

### 7.2 固定交互边界

- Panel 类型的四项互斥显示；切换另一个全局功能时复用同一个 Popover owner。
- 设置使用 Drawer；当 `config` 已由全局功能拥有时，不再额外渲染第二个设置按钮。
- 按钮均为 icon-only，但 hover/focus 必须显示功能名称 Tooltip。
- Active 只表示当前 Panel/Drawer 已打开，不得改写当前业务页面 route。
- Popover 关闭后焦点回到最后触发它的全局功能按钮。

完整几何、按钮状态和 Popover 合同见：

- MD：`../application-global-action-panel/application-global-action-panel.md`
- CSS：`../application-global-action-panel/application-global-action-panel.css`

## 8. 组成组件来源

| 能力 | MD | CSS |
| --- | --- | --- |
| Button | `../../01-foundation/foundation-button/foundation-button.md` | `../../01-foundation/foundation-button/foundation-button.css` |
| Popover | `../../01-foundation/foundation-popover/foundation-popover.md` | `../../01-foundation/foundation-popover/foundation-popover.css` |
| Tooltip | `../../01-foundation/foundation-tooltip/foundation-tooltip.md` | `../../01-foundation/foundation-tooltip/foundation-tooltip.css` |
| Drawer | `../../01-foundation/foundation-drawer/foundation-drawer.md` | `../../01-foundation/foundation-drawer/foundation-drawer.css` |
| 应用全局功能 | `../application-global-action-panel/application-global-action-panel.md` | `../application-global-action-panel/application-global-action-panel.css` |

## 9. 交互规范

- 一级导航固定在内容区域上方，不参与内容滚动。
- 页面不得在内容区域重复渲染这五个全局功能触发器。
- 应用标题、模块、Tab 或主体业务数据变化时，不改变一级导航几何。
- 全局功能浮层属于 Overlay；打开时不得推动一级导航、二级导航或内容区域。

## 10. 使用场景建议

用于所有标准业务应用。生成具体应用时，优先替换应用名称、说明、Logo 和全局功能的数据绑定；**不得为了适配某个业务页面而改变一级导航结构或交互合同**。
