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

平台最顶部固定身份栏，只负责：

- 公司/产品品牌；
- 应用切换入口；
- 账户入口。

不得承载 Search、通知堆叠、页面新增、记录操作、Page Mode 或模块业务 Tabs。

## 2. 标准结构

```text
Top User Bar
├─ Brand
├─ Flexible Spacer
└─ Account Cluster
   ├─ App Switch
   └─ Account Trigger
```

品牌内容由调用方提供。真实品牌资产不可用时必须使用受控 Mock：纯色色块 + “企业名称”，不能留空，也不能使用 Emoji/伪 Logo。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Brand mock text | `font.size.14 / line.height.20` | 14 / 20px |
| Brand mock weight | `font.weight.bold` | 700 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Text | `color.neutral.fg.4` | #282722 |
| Muted | `color.neutral.fg.2` | #878682 |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Standard inline padding | `space.3` | 12px |
| Compact inline padding | `space.2` | 8px |
| Standard column gap | `space.5` | 24px |
| Compact column gap | `space.3` | 12px |
| Action radius | `radius.16` | 16px |
| Mock mark radius | `radius.4` | 4px |

## 4. Local Geometry

与 Outer Shell Owner 一致：

| Property | Standard | Compact |
| --- | ---: | ---: |
| Bar height | 52px | 44px |
| Brand lockup | 120 × 32px | 116 × 28px |
| Mock mark | 28px | 24px |
| Account cluster height | 32px | 32px |
| App switch / account trigger | 32 × 32px | 32 × 32px |
| App switch icon | 16px | 16px |
| Account cluster gap | 10px | 8px |
| Backdrop blur | 20px | 20px |
| Bottom divider | 1px | 1px |

## 5. 固定 App Switch Icon

使用确定性 SVG 几何，不依赖外部图标库：

```html
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="4" width="18" height="16" rx="2" />
  <path d="M3 8h18" />
  <path d="M7 12h4v4H7zM13 12h4v4h-4z" />
</svg>
```

显示尺寸固定 16×16px。

## 6. Brand

- Brand 在 Standard 占 120×32px，Compact 116×28px；
- 真实 Brand Asset 使用 `object-fit: contain`，不得裁切字标；
- Mock 使用纯色 28/24px Mark + 14/20px Bold“企业名称”；
- Brand Asset 是业务输入，不是 Token，也不允许通过外部项目路径作为生成依赖。

## 7. Account Cluster

- Cluster 右对齐；
- App Switch 使用 32×32px hit area；
- Hover 使用 `color.neutral.bg.3 (#F2F2EF)`；
- Focus-visible 使用 `color.blue.2 (#0071E3)`；
- Account Trigger 为 32×32px Avatar-only；
- 无头像时必须保留可见 Avatar Fallback，不显示用户名/角色文字。

## 8. 交互与 A11y

- App Switch 与 Account Popover 互斥打开；
- Trigger 必须有可访问名称；
- Top User Bar 固定，不参与 Content Canvas 纵向滚动；
- 200% zoom 下 Brand、App Switch、Account Trigger 仍可访问。

## 9. 禁止事项

- 禁止使用 `--application-* / --ui-*`；
- 禁止引用外部项目源码/资产路径决定生成结果；
- 禁止新增 Search、通知、页面动作或模块 Tabs；
- 禁止资产缺失时留空品牌区；
- 禁止用 Emoji 或字体字符替代固定 Icon。
