---
component_id: global-sidebar
system_layer: application-module
category: platform-global-navigation
spec_version: v2.1.0-draft
---

# 平台全局导航 / GlobalSidebar

## 手动切换宽度

[24:1069](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=24-1069) 两态均在右侧叠放通高的[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md#宿主与边界)。初始与复位遵循 1180px 断点。手动拖动或方向键仅在 76px、260px 两档间切换，与折叠按钮共享状态，内容随实际宽度偏移。基础版、集团版及二级导航设置面板不套用。


## 1. 定位

仅属于 `PLATFORM_APP` 平台版外层，承载平台身份、平台级目的地、共享工具、业务应用入口及当前用户区。基础版和集团版不得显示本组件或为其保留空白。它不是 SPLIT Page Mode 的 Left Sidebar。

## 2. 结构

```text
GlobalSidebar
├─ Platform Header (48px)
│  ├─ Return to Basic Version / Platform Mark
│  ├─ Platform Name
│  └─ Collapse Trigger
├─ Common Tools
├─ Divider
├─ Management Destinations
├─ Divider
├─ Business Application List
└─ Current User Bar (56px)
   ├─ Account Trigger
   ├─ Display Mode
   └─ User Settings
```

各导航分组的具体名称与入口只按平台配置呈现；内部复用 `SidebarRailButton` 与 `SidebarAppLinkButton`。不得生成配置之外的分组或入口。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0063C8 |
| Group gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Sidebar padding | `space.3` | 12px |

## 4. Local Geometry

```text
expanded width                      = 260px
collapsed width                     = 76px
horizontal inset                    = 12px
expanded content width              = 235px
platform header height              = 48px
current user bar height             = 56px
navigation item height              = 40px
navigation item gap                 = 2px
common tool / management icon box = 36px
business application logo box     = 36px
```

全局导航栏贯穿应用视口高度并固定在最左侧。有效视口宽度大于 1180px 时展开宽度固定为 260px；宽度不超过 1180px 时折叠为 76px。视口高度不触发折叠；不得在两种宽度之间自行挑选中间值。右侧应用主区必须按当前展开/折叠宽度完整偏移，不能覆盖、挤压或重复绘制全局导航。默认宽度由断点决定，手动切换按 GlobalSidebar 执行。

业务应用列表/卡片切换属于 GlobalSidebar 内部状态，不进入 Foundation Token；导航栏宽度也不是 Page Mode 或页面内容的可选布局。

### 4.1 GAP Design Kit 校准（2026-11-23）

Figma `24:1069 / 导航组合-平台版本`：展开宽 260px、折叠宽 **76px**（左右各 12px Padding，内部图标/项目槽 52px），Header 高 48px；展开的导航项为 236×40px，折叠项为 52×40px，用户区展开 56px、折叠 112px。以上为组件库当前视觉事实。

原规范的 `collapsed width = 56px` 已过时，折叠后是 76px 的 Sidebar 外框，不能把内部 52px 控件误认为 Sidebar 宽度。折叠态的用户区也不应被原有 56px 高的展开态规则裁切。

## 5. 交互

- 展开态显示平台身份、已登记菜单和当前用户区；
- Platform Header 固定为返回基础版入口 / 平台标识、平台名称和收起侧栏动作；
- Current User Bar 固定为用户菜单、显示模式和用户设置，顺序不变；
- 收起态仍保留三组语义与两条 Divider；
- 折叠后业务应用入口恢复已登记列表模式；
- 列表/卡片展示状态只影响 Sidebar 内部；
- Route 点击只上报统一导航意图；
- 折叠态 Icon-only 必须提供 Tooltip / accessible name。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在基础版或集团版装配 GlobalSidebar；
- 禁止在平台版省略 GlobalSidebar、改变为任意中间宽度或在右侧重复绘制；
- 禁止把 Current User Bar 复制到应用一级或二级导航；
- 禁止把 GlobalSidebar 当作 SPLIT Left Sidebar；
- 禁止页面复制 Sidebar 内部结构；
- 禁止引用外部生产 CSS 作为生成依赖。

## 7. 验收

- [ ] 只在平台版显示，基础版与集团版无侧栏或占位；
- [ ] 视口宽度 >1180px 时为 260px，<=1180px 时为 76px；默认宽度由断点决定，手动切换按 GlobalSidebar 执行。
- [ ] 展开态依次包含 48px Platform Header、三组已登记导航内容和 56px Current User Bar；
- [ ] Platform Header 与 Current User Bar 内部动作未省略、复制或重排；
- [ ] 右侧应用区按侧栏实际宽度偏移且没有重叠。
