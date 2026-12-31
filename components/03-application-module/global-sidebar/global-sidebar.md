---
component_id: global-sidebar
system_layer: application-module
category: platform-global-navigation
spec_version: v2.1.0-draft
---

# 平台全局导航 / GlobalSidebar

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
└─ Current User Bar (展开 56px / 收起 112px)
   ├─ Account Trigger
   ├─ Display Mode
   └─ User Settings
```

按平台配置和授权显示分组与入口。工具入口复用[菜单栏按钮](../../02-application-atomic/sidebar-rail-button/sidebar-rail-button.md)，业务应用入口复用[应用快捷入口](../../02-application-atomic/sidebar-app-link-button/sidebar-app-link-button.md)。两类入口在列表中共用下方的功能行尺寸与交互。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| 平台导航底色 | `color.neutral.bg.2`（容器色/2） | 浅色 #FAF9F7，深色 #2F2D32 |
| 功能行 Hover / 选中底色 | `主色中性色/中性背景` | 浅色 #1F1E1A 6%，深色 #D7D5D8 6% |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Focus-visible | `color.primary` | #0063C8 |
| 分组分隔线上下间距 | `space.3` | 各 12px |
| Item gap | 局部几何 | 2px |
| 外框左右内距 | 收起 / 展开 | 0 / 12px。收起时功能组居中，距边缘各 6px |

## 4. Local Geometry

### 4.1 平台侧栏占位

2026-12-31 复核 [GAP Design Kit · 导航组合/平台版本](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-1069)。**收起后外框 52px = 左侧留白 6px + 功能项 40px + 右侧留白 6px。** 以外框左边缘为横坐标原点，布局单位为 CSS px。

| 状态与主组件 | 外框宽 | 功能项宽 × 高 | 顶部区域宽 × 高 | 用户区高度 | 拖动热区横向范围 | 右侧应用区起点 |
| --- | ---: | --- | --- | ---: | --- | ---: |
| [收起 · 24:1070](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-1070) | 52 | 40 × 40 | 52 × 48 | 112 | 46 至 58 | 52 |
| [展开 · 24:1068](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-1068) | 260 | 236 × 40 | 236 × 48 | 56 | 254 至 266 | 260 |

- **只分配一次宽度。** 侧栏固定占用外框宽，收起时顶部和用户区各占满 52px 宽，三组功能项水平居中。展开时左右各 12px 内距含在外框内。使用 `box-sizing: border-box` 和不可压缩的侧栏，右侧应用区填充余宽并允许内容收缩。一级导航、二级导航和内容区共用同一边界。并排布局不再给主区追加同宽偏移。固定定位时仅在主区预留一次相同宽度。
- **拖动热区叠放。** 两态的 12px 热区中心均在外框右缘，各覆盖两侧 6px。轨道、把手与内描边均不占列宽。测量侧栏外框自身，排除溢出的子层、阴影和热区。
- **内部对齐。** [功能项 24:699](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-699) 收起时为 40×40px，28×28px 图标盒在行内居中，距行四边各 6px，中心位于侧栏 x=26px。系统工具图形为 18×18px。展开时行内左右各 12px，图标盒与名称相距 4px。行距 2px，行圆角 12px。顶部收起按钮 32×32px。切换选中、移入及滚动状态保持列宽。
- **初始与复位。** 有效视口宽度 ≤1180px 收起，>1180px 展开。单独改变高度不触发收起。已有手动选择时按「手动切换宽度」处理。平台侧栏独立于业务分栏、报表目录和二级模块槽。

## 5. 交互

### 手动切换宽度

折叠按钮、方向键和[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md#宿主与边界)共享同一状态，仅在 52px、260px 两档间切换。复位后按当前视口重新判断。平台侧栏切换不修改业务目录或二级模块槽的状态。

### 导航入口

- 展开态显示平台身份、已登记菜单和当前用户区；
- 展开时顶部显示平台标识或返回入口、平台名称和收起按钮。收起时仅显示居中的展开按钮。
- 用户区保留用户菜单、显示模式和用户设置。展开时横排，收起时按组件纵向排列。
- 收起态仍保留三组语义与两条 Divider；
- 折叠后业务应用入口恢复已登记列表模式；
- 列表/卡片展示状态只影响 Sidebar 内部；
- Route 点击只上报统一导航意图；
- 折叠态 Icon-only 必须提供 Tooltip / accessible name。

### 功能行悬停与选中

[左侧基础功能 24:699](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-699) 的展开与收起各有默认、移入、选中三种样式。默认透明，移入和选中共用上表的中性背景，图标和文字保持原色。底色覆盖整行，圆角 12px。收起时从 x=6 到 x=46，范围为 40×40px。展开时为 236×40px。行底色不延伸至两侧留白或拖动热区。

- 未选中项移入时显示底色，移出时恢复透明。悬停不切换当前入口。已选中项移入、移出都保留选中状态，背景只绘制一层。键盘焦点单独显示。
- 只有当前入口持续显示选中底色。示例中预设的移入状态仅用于展示，运行时随指针位置变化。
- Figma 库现状　[收起移入 24:1165](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-1165) 和展开移入 24:941 已有样式，尚未连接自动移入、移出交互。[折叠按钮 24:759](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=24-759) 只有点击切换，缺独立移入变体。拖动组件已连接移入、移出和按下交互。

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
- [ ] 视口宽度 >1180px 时为 260px，<=1180px 时为 52px；默认宽度由断点决定，手动切换按 GlobalSidebar 执行。
- [ ] 展开态依次包含 48px Platform Header、三组已登记导航内容和 56px Current User Bar；
- [ ] 展开和收起时分别核对顶部与用户区。收起时顶部 52×48px，展开按钮 32×32px，用户区 52×112px。
- [ ] 1440px 视口手动收起后，应用区从 x=52 开始，宽 1388px。展开后从 x=260 开始，宽 1180px。切换释放或占用 208px，页面无额外横滚。
- [ ] 1180px、1181px 分别以默认值进入。用按钮、拖动和方向键切换，复位后回到当前断点默认值。核对各导航行、内容区和拖动热区中心。
- [ ] 展开、收起分别实测未选中行的移入与移出，再移入已选中行。核对底色覆盖整行、移出后恢复、选中不丢失、主区起点不变。折叠按钮和拖动热区单独检查。
