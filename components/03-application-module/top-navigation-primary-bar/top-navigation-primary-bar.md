---
component_id: top-navigation-primary-bar
system_layer: application-module
ued_id: UED-CMP-NAV-001
spec_id: PLATFORM.TOP_USER_BAR
category: top-navigation
repository_commit: 86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c
catalog_repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
generation_policy: document-only-with-controlled-mock
---

# 顶部导航 / TopNavigationPrimaryBar

## 1. 组件定位

平台最顶部的固定身份栏。只负责 **公司/产品品牌、应用切换入口、账户入口**；不得承载页面筛选、业务新增、记录操作或模块 Tab。

## 2. 生成硬约束

生成该组件只能读取本 MD、同目录 CSS、`../../../01-设计Token.css` 与本文列出的组成组件文档。

为了避免“资产路径不可访问导致关键元素消失”，本组件允许一种受控 Mock：

- 真实品牌资产可访问：必须使用 `assets/logo-primarynav-left.svg`；
- 真实品牌资产不可访问：**不得留空**，必须使用本文规定的 `brand-fallback`，显示 28×28px 纯色色块 + Mock 公司名“企业名称”；
- Mock 只补“内容”，不能改变当前档位登记的品牌锁定区几何、字体层级、颜色或位置；导航高度只允许由全局视口合同在 Standard 52px / Compact 44px 之间切换。

不得根据常见 SaaS 顶栏经验增加搜索、通知铃铛、产品口号、第二行副标题、阴影或其他未登记元素。

## 3. 仓库来源

- 组件源码：`apps/web/src/widgets/navigation/ui/TopNavigationPrimaryBar.jsx`
- 品牌资产：`apps/web/assets/logo-primarynav-left.svg`
- 生产 CSS：`apps/web/styles/02-navigation.css`
- Token：`apps/web/index.css`
- UED Spec：`PLATFORM.TOP_USER_BAR`
- 几何与生成合同复核：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`
- 当前组件 Catalog 分层复核：`4578a991d960f226019c3c7fd08be2b8675b3cfa`

仓库品牌 SVG 的固有画布就是 120×32px，且为“图形标志 + 中文文字字标”的组合锁定图，不是单独图标。

## 4. 标准桌面结构

### 4.1 真实资产模式

```html
<header data-component-id="top-navigation-primary-bar" aria-label="平台顶部导航">
  <div data-component-part="brand" data-brand-mode="asset">
    <img data-component-part="brand-logo" src="assets/logo-primarynav-left.svg" alt="公司品牌" />
  </div>
  <div data-component-part="topbar-spacer"></div>
  <div data-component-part="account-cluster">
    <button data-component-part="app-switch" aria-label="切换应用">
      <!-- 固定 16×16 AppWindow 内联 SVG，见 4.3 -->
    </button>
    <button data-component-part="account-trigger" aria-label="打开用户菜单">
      <span data-component-part="account-avatar-fallback" aria-hidden="true"></span>
    </button>
  </div>
</header>
```

### 4.2 受控 Mock 品牌模式

```html
<div data-component-part="brand" data-brand-mode="mock">
  <span data-component-part="brand-fallback" aria-label="企业名称">
    <span data-component-part="brand-fallback-mark" aria-hidden="true"></span>
    <span data-component-part="brand-fallback-name">企业名称</span>
  </span>
</div>
```

色块不绘制字母、图案或伪 Logo；只用于占据企业 Logo 位置。Mock 公司名只用于生成验收，不代表真实企业名称。

### 4.3 固定 App Switch Icon

独立生成时，应用切换图标不得临时改用 Emoji、字体图标或其他图标库；固定使用以下内联 SVG 几何，对应仓库 `AppWindow` 语义：

```html
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="4" width="18" height="16" rx="2" />
  <path d="M3 8h18" />
  <path d="M7 12h4v4H7zM13 12h4v4h-4z" />
</svg>
```

组件 CSS 负责固定 16×16px 显示尺寸；SVG `viewBox` 始终为 `0 0 24 24`。

## 5. 外框几何与视觉

| 属性 | 规范 | 当前浅色基准 |
| --- | --- | --- |
| 宽度 | `100%` | 占满视口 |
| 高度 / 最小高度 | `--ui-shell-primary-height` | Standard 52px / Compact 44px |
| 布局 | Grid | `auto minmax(0,1fr) auto` |
| 垂直对齐 | center | 三列垂直居中 |
| 列间距 | `--ui-shell-topbar-gap` | Standard 24px / Compact 12px |
| Padding | block / inline | Standard 12 / 12px；Compact 6 / 8px |
| 背景 | `--application-canvas` | #fbfaf8 |
| 底边 | `--ui-shell-divider` | 1px Border |
| 圆角 | 0 | 不做卡片化 |
| Backdrop blur | `--ui-shell-topbar-backdrop-blur` | 20px |
| 默认文字 | `--application-text` | #282722 |

## 6. 左侧品牌锁定区

- 左缘由顶栏 12px inline padding 决定。
- 品牌锁定区读取 Token：Standard `min-width:120px; height:32px`；Compact `min-width:116px; height:28px`。
- 真实品牌 SVG 的固有画布仍为 120×32px；渲染尺寸读取 Token：Standard 120×32px / Compact 116×28px，`object-fit:contain`。
- 真实 SVG 已包含公司图形标志与文字字标，**不能裁切成只剩图形标志**。
- Mock fallback 跟随品牌区：Standard 120×32px、mark 28px；Compact 116×28px、mark 24px。背景、圆角、gap 与文字均读取 Token；文字保持 14/20px、700。
- 不再允许资产缺失时保留空白品牌区；任何档位都必须显示真实品牌或受控 Mock。

## 7. 右侧账户动作簇

- 固定在 Grid 第 3 列，右缘距视口 12px。
- 高度 32px；inline-flex；gap 10px。
- 应用切换 Trigger：32×32px；16px 圆角；0 padding；图标 16×16px。
- 应用切换默认背景：`--ds-color-hover-neutral`；hover/open 使用 `--ui-shell-control-hover`。
- 用户 Trigger：32×32px；16px 圆角；0 padding。
- 真实头像可用时使用 32×32px 图片；无头像时必须至少保留可见的 32×32px Avatar 圆形，不显示用户名/角色文字。

## 8. 组成组件来源

| 能力 | MD | CSS |
| --- | --- | --- |
| Button | `../../01-foundation/foundation-button/foundation-button.md` | `../../01-foundation/foundation-button/foundation-button.css` |
| Avatar | `../../01-foundation/foundation-avatar/foundation-avatar.md` | `../../01-foundation/foundation-avatar/foundation-avatar.css` |
| Popover | `../../01-foundation/foundation-popover/foundation-popover.md` | `../../01-foundation/foundation-popover/foundation-popover.css` |
| Card | `../../01-foundation/foundation-card/foundation-card.md` | `../../01-foundation/foundation-card/foundation-card.css` |
| Dialog | `../../01-foundation/foundation-dialog/foundation-dialog.md` | `../../01-foundation/foundation-dialog/foundation-dialog.css` |

## 9. 交互规范

- 应用切换与账户 Popover 互斥打开。
- Trigger 必须有可访问名称；账户入口保持 Avatar-only。
- 顶栏固定，不参与内容区域纵向滚动。

## 10. 使用场景建议

用于所有标准应用壳层顶部。生成独立预览时，即使缺少真实业务资产，也必须通过“纯色色块 + 企业名称”的受控 Mock 让品牌、应用切换、账户入口三个核心元素可见；Icon 必须使用本文固定内联 SVG。

## 11. Responsive 补充

读取 `../../../06-基础通用规范/01-视口适配/视口适配.md`。Compact 中品牌区使用已登记的 116×28px 密度，Mock mark 24px；账户动作仍保持 32px 可点击尺寸。不得通过整体缩放或隐藏账户核心入口完成适配。
