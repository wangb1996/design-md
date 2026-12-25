---
component_id: foundation-tabs
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Tabs / 标签页

应用二级导航采用[二级导航装配](../../03-application-module/application-secondary-navigation/application-secondary-navigation.md#二级导航装配)中的实例尺寸，以下为独立 Tabs 规格。

## 1. 定位

基础同层内容切换 Primitive，负责 TabList、Tab Trigger、Tab Panel、selected 与键盘导航。Business View、二级导航、状态 Tabs 等具体业务语义由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Inactive | `color.neutral.fg.2` | #696865 |
| Default list surface | `color.neutral.bg.3` | #F5F5F3 |
| Default active surface | `color.neutral.bg.1` | #FFFFFF |
| Divider / focus border | `color.neutral.bg.5 / color.primary` | #DBD9CE / #0071E3 |
| List radius | `radius.12` | 12px |
| Trigger radius | `radius.8` | 8px |
| Line list radius | `radius.0` | 0px |
| Default item gap | `space.1` | 4px |
| Line item gap | `space.4` | 16px |

## 3. Variants

组件中心正式登记：

```text
variant = default | line | pill
orientation = horizontal | vertical
```

### 3.1 default

```text
TabList
height(horizontal) = 32px
padding             = 2px
item gap            = 4px
list radius         = 12px
background          = neutral bg.3

TabTrigger
radius              = 8px
font                = 14 / 20px regular
active font         = medium
active background   = neutral bg.1
```

适用于分段式同层内容切换。

### 3.2 line

```text
TabList
height      = 32px
padding     = 0
item gap    = 16px
list radius = 0
background  = transparent

TabTrigger
padding       = 2px 0
layout border = 1px transparent（仅稳定几何，不作为可见边框）
font          = 14 / 20px regular

Active Indicator
horizontal = 2px bottom line
vertical   = 2px right line
```

`line` 适用于详情、列表或模块内容的分区导航。其核心合同是：**移除容器 padding，Tab 项间距固定 16px，不使用分段式 active surface。**

旧台账画板只作场景参考。二级导航继续使用 line，查询区 Business View 使用以下 pill。

### 3.3 pill · 横向查询业务视图

[Tabs 组合](../../../references/visual-assets/foundation/pill-tabs/source.png) · [四态](../../../references/visual-assets/foundation/pill-tab-states/source.png) · GAP Design Kit，2026-12-24。

- `544:3415` 外层横向 HUG，高 32px，R12，四边 2px。使用交互表面 Owner 的默认 4%/6% 双端渐变（349:2167、349:2168）和按钮高光。仅容器绘制一次。浅深色按主题解析。
- `544:3352` 是绑定 `Slot#576:5` 的真实 SLOT，高 28px，水平 Gap 4px。装入 `544:3296` 的实例。266px 组宽与示例四项均按内容变化，窄屏可局部横向滚动，焦点项自动进入可见区。
- `style=pill` 单项高 28px，R10，上下 4px、左右 12px，文字 14/20px，图文间距 4px。使用 `labelText#3423:18`、默认关闭的 `icon#5339:96` 和 `Instance#544:0` 替换 16px 图标。无图标时同时释放间距。
- 以下为单项绘制，均无底部指示线、额外描边或自身高光。焦点环单独表达。

| state | 节点 | 表面 | 文字 |
|---|---|---|---|
| default | 544:3297 | 透明 | 文字次要 Regular |
| hover | 544:3300 | 内容卡片 | 文字主要 Regular |
| selected | 544:3303 | 内容卡片 | 主色 Medium |
| disabled | 544:3306 | 透明 | 文字辅助 Regular |

交互实现沿用本组件键盘合同。禁用跳过，选中优先于悬停，移出还原。tablist 与 tabpanel 关联，唯一选中、单一可进入焦点；左右键、Home/End 移动，手动激活时用 Enter/Space 确认。焦点与选中分开。业务切换不得修改 pageMode 或 dataPresentation。静态变体不代表已连通 Figma 原型。

## 4. States / A11y

`inactive / hover / selected / focus-visible / disabled`

- Selected 必须通过 `aria-selected` / active state 或等价 Tabs 语义表达；
- Default active 使用正文色 + medium 字重 +内容面，不依赖仅有颜色变化；
- Line active 使用 2px indicator，并保持透明背景；
- Focus-visible 使用明确 Focus Border / Ring，颜色以 `color.primary (#0071E3)` 为基础；
- Disabled 不接收指针操作；
- Horizontal 使用左右方向导航，Vertical 使用上下方向导航。

## 5. Icon / Content

Tabs Trigger 可以组合 Icon，但 Icon 不是基础必选结构。是否要求 `Icon + Label` 由上层业务组件决定：

- Application Secondary Navigation 要求 `Icon + Label`；
- 普通 Foundation Tabs 不强制 Icon；
- Icon 存在时不得替代可见 Label / accessible name。

### 5.1 Drawer Detail Tabs 局部例外（2026-11-23）

Figma `151:2024 / 抽屉Tab` 是 24px 本地 Tab Trigger，14/20px 文字；Inactive `#696865`、Hover `#1F1E1A`、Selected `#0071E3` / Semibold / 2px 指示线。该局部高度由 ApplicationRecordDetailBody 持有，不反向覆盖基础 32px Line TabList 或查询工具栏 32px Business View Row；选中、键盘导航、可访问焦点仍沿用本 Foundation Tabs 合同。

## 6. Boundary

- Foundation Tabs 不决定 Tab 的业务含义、路由同步或内容数据；
- `default / line / pill` 是视觉与布局变体，不是业务状态；
- Application Secondary Navigation 的 `Icon + Label`、路由与设置能力由其 Module Owner 持有；
- Page Mode / View Mode / Business View 不得因为视觉相似而合并成同一状态；
- 组件规范只引用当前 Foundation Token，不依赖历史颜色别名。

## 7. 验收

- [ ] 暴露 `default / line / pill` 三个变体；
- [ ] Default List = 32px 高、2px padding、4px gap、12px radius；
- [ ] Default Trigger radius = 8px，pill 为 10px；
- [ ] Line = 0 padding、16px gap、0 radius；
- [ ] Horizontal Line TabList = 32px 高，Trigger padding = 2px 0；
- [ ] Line active = 2px indicator，无 active surface；
- [ ] Horizontal / Vertical 均有正确方向键行为；
- [ ] Selected / Focus / Disabled 均有可访问状态。
