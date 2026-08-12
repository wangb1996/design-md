---
component_id: system-button-application
system_layer: application-atomic
category: button-color-system
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用语义按钮 / SystemButton

## 1. 组件定位

全项目复用的应用主题紧凑语义按钮，是产品层动作控件的 Application Atomic。

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/SystemButton.jsx`
- 样式：`apps/web/src/shared/ui/SystemButton.module.css`、`apps/web/index.css`
- Owner：`shared/ui`

## 3. Props 合同

- `layer: 'application'`
- `intent: 'primary' | 'secondary' | 'quiet' | 'icon' | 'link' | 'destructive'`
- `size: 'default' | 'compact' | 'icon'`
- `loading?: boolean`

## 4. 交互合同

- 应用内统一使用 application layer；
- loading 与 disabled 阻止交互，loading 同时设置 `aria-busy`；
- icon-only 必须提供可访问名称；
- 应用 accent 变化统一影响 SystemButton，不允许页面自建平台/业务按钮变体。

## 5. Token

文本按钮间距继续映射正式 Button Token；颜色消费 `--application-surface / text / border / accent / on-accent / focus / success / warning / danger / info`。
