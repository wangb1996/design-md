---
component_id: top-navigation-primary-bar
system_layer: application-module
spec_id: PLATFORM.TOP_USER_BAR
category: top-navigation
spec_version: v2.0.0-draft
generation_policy: document-only-with-controlled-mock
---

# 顶部导航 / TopNavigationPrimaryBar

## 1. 定位

平台最顶部身份栏，负责：

- 公司 / 产品品牌；
- 应用切换入口；
- 账户入口；
- Shell Variant 允许的全局 Utility。

不得承载 Search、页面新增、记录操作、Page Mode 或模块业务 Tabs。

Standard / Pro-like Shell 默认渲染本栏；Basic Shell 可以明确不渲染本栏，并把账号 / 显示模式等 Utility 注入 Application Secondary Navigation 的 Trailing Utility Slot。

---

## 2. 标准结构

```text
Top User Bar
├─ Brand
├─ Flexible Spacer
└─ Account / Utility Cluster
   ├─ App Switch (optional)
   └─ Account Trigger
```

品牌内容由调用方提供。真实品牌资产不可用时使用受控 Mock；不能留空，也不能使用 Emoji / 字体字符伪造 Logo。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Brand mock text | `font.size.14 / line.height.20` | 14 / 20px |
| Brand mock weight | `font.weight.bold` | 700 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Divider | `color.neutral.bg.5` | #DDDBD5 |
| Focus | `color.primary` | #0071E3 |
| Inline padding | `space.3` | 12px |
| Column gap | `space.5` | 24px |
| Action radius | `radius.16` | 16px |
| Mock mark radius | `radius.4` | 4px |

---

## 4. Local Geometry

```text
Bar height                 = 52px
Brand lockup               = 120 × 32px
Mock mark                  = 28px
Account / utility cluster  = 32px high
App switch / account       = 32 × 32px
App switch icon            = 16px
Account cluster gap        = 10px
Backdrop blur              = 20px
Bottom divider             = 1px
```

这些值属于 Top User Bar，不进入 Foundation Token。

---

## 5. Brand

- Brand 占 120×32px；
- 真实资产使用 `object-fit: contain`，不得裁切字标；
- Mock 使用纯色 Mark + 14/20px Bold“企业名称”或调用方明确名称；
- Brand Asset 是业务输入，不是 Token；
- 不允许通过外部项目资产路径作为生成依赖。

---

## 6. Account / Utility Cluster

- Cluster 右对齐；
- Trigger 使用 32×32px hit area；
- Hover 使用中性色；
- Focus-visible 使用 `color.primary (#0071E3)`；
- Account Trigger 为 Avatar-only 时必须有可访问名称；
- 无头像时保留正式 Avatar Fallback；
- App Switch、Account Popover、其它冲突 Overlay 应采用互斥打开策略。

---

## 7. Basic Shell Variant

Basic Shell 明确启用时：

```text
Top User Bar
→ not rendered

Account / Display / App Utilities
→ injected into Secondary Navigation trailing utility cluster
```

规则：

- 不保留 52px 空占位；
- 不在页面 Canvas 补一个伪 Top Bar；
- 同一 Utility 不同时出现在隐藏 Top Bar 和 Secondary Navigation；
- 账号 / 显示模式的业务能力和交互保持一致，只改变物理承载区域；
- Basic / Standard Variant 由 Outer Shell Owner 决定。

---

## 8. 交互与 A11y

- Trigger 必须有可访问名称；
- Standard Shell 中 Top User Bar 固定，不参与 Content Canvas 纵向滚动；
- Basic Shell 中本组件不渲染，焦点顺序直接进入 Application Navigation；
- 200% zoom 下 Brand 和所有 Utility 仍可访问。

---

## 9. 禁止事项

- 禁止使用 `--application-* / --ui-*`；
- 禁止引用外部项目源码/资产路径决定生成结果；
- 禁止新增 Search、页面动作、Page Mode 或模块 Tabs；
- 禁止资产缺失时留空品牌区；
- 禁止用 Emoji / 字体字符替代固定 Icon；
- 禁止 Basic Shell 隐藏 Top Bar 后仍保留高度占位；
- 禁止重复两套 Account / Display Utilities。

---

## 10. 验收

- [ ] Standard Shell Top User Bar = 52px；
- [ ] Brand = 120×32px；
- [ ] Utility action = 32×32px；
- [ ] Basic Shell 可以完全不渲染 Top User Bar；
- [ ] Basic Utility 正确移交 Secondary Navigation trailing cluster；
- [ ] 无重复账号/显示模式入口；
- [ ] 200% zoom 可访问。
