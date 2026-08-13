---
component_id: system-button-application
system_layer: application-atomic
category: button-color-system
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# 应用语义按钮 / SystemButton

## 1. 组件定位

全项目复用的应用主题语义按钮，是 Foundation Button 之上的薄语义适配器。SystemButton 负责 Application intent、loading / disabled、可访问状态与主题语义，不复制 Button 的基础排版和几何实现。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/SystemButton.jsx`
- 样式：`apps/web/src/shared/ui/SystemButton.module.css`
- 基础实现：`apps/web/src/components/ui/button.tsx`
- 合同：`apps/web/src/shared/ui/systemButtonContract.test.mjs`
- Owner：`shared/ui`
- 同步提交：`32c20377`

## 3. Props 合同

- `layer: 'application'`
- `intent: 'primary' | 'secondary' | 'quiet' | 'icon' | 'link' | 'destructive'`
- `size: 'default' | 'compact' | 'icon'`
- `loading?: boolean`
- 其余按钮原生属性按生产适配器透传。

## 4. 交互合同

- 应用内统一使用 application layer；
- loading 与 disabled 阻止交互，loading 同时设置 `aria-busy`；
- icon-only 必须提供 `aria-label` 或 `aria-labelledby`；
- secondary / quiet 的 hover 使用中性反馈，选中态使用当前 Application Accent；
- 应用 accent 变化统一影响 SystemButton，不允许页面自建平台/业务按钮基础变体。

## 5. Token

SystemButton 颜色只消费当前 Application 语义：

- `--application-surface`
- `--application-text`
- `--application-border`
- `--application-accent`
- `--application-on-accent`
- `--application-focus`
- `--application-disabled`
- `--application-danger`
- `--application-button-height-compact`

基础 Button 排版和间距直接继承当前 Foundation 合同：

- `--ds-font-size-14`
- `--ds-line-height-20`
- `--ds-space-3` — 12px 横向内边距
- `--ds-space-1` — 4px 图标文字间距
- `--ds-radius-16`

不再使用 `--application-button-padding-inline / --application-button-content-gap` 作为正式合同，也不建立 `application-default-*` 中转层。

## 6. 视觉与所有权边界

- Foundation Button 负责字号、行高、基础 padding、gap、圆角和基础交互结构。
- SystemButton 只增加 Application 语义映射和必要的产品状态；当前适配器将文字按钮字重收敛为 regular。
- 页面可以决定动作位置、优先级和业务权限，不得复制或重写一套 SystemButton 主题系统。
