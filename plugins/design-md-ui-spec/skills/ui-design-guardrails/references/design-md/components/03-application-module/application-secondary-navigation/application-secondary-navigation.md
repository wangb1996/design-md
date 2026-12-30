---
component_id: application-secondary-navigation
system_layer: application-module
category: application-secondary-navigation
spec_version: v2.0.0-draft
---

# 应用二级导航 / ApplicationSecondaryNavigation

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 二级导航装配

[完整组件 24:166](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=24-166) · [离线参考](../../../references/visual-assets/application-module/application-secondary-navigation/source.png)

- 导航高 48px，左槽 168×48px，中间 `24:216`（`Slot#163:4`）弹性填充，右侧设置 32×32px。三区间隔 8px，右留 12px。底边与左槽右边界使用 0.5px 内描边。
- 左槽左距 12px，16px 模块切换 SVG 与名称间隔 4px，文字 14/20px、600。单模块保留图标与名称，移除箭头、菜单与焦点。多模块按 Module Switcher 装配。
- 独立页签 `19:234` 高 32px。完整导航中的 `24:91/92/93` 实例高 36px，上下各 6px，左右内距 12px。48px 页签容器内间距 8px。图标和文字间隔 4px。窄屏只滚动中间区域，当前项始终可见。
- 默认文字 14/20px、400，悬停用中性色 6% 底、圆角 12px。选中图文使用主色、字重 500，底线高 3px，左右内缩 12px，贴导航底边（行内 y=45–48）。文字按主题实测对比度。此装配仅覆盖二级导航，通用 Tabs 保留自身尺寸。

## 1. 定位

Application Secondary Navigation 是 Shell 的模块与模块内业务导航行。

```text
Application Secondary Navigation
├─ Left    固定 168px Module Switcher / Static Module Anchor 导航槽
├─ Center  Business Tabs
└─ Right   Navigation Settings（固定 32×32px）
```

Business Tabs 与 Navigation Settings 保持语义分离。本行不承载 Shell Trailing Utility。

---

## 2. 标准结构

```text
Application Secondary Navigation
├─ Module Slot (168px)
│  └─ ApplicationModuleSwitcher / configured static module name
├─ Business Tab Navigation
│  └─ Tabs variant="line"
│     └─ Tab*
│        ├─ Icon
│        └─ Visible Label
└─ Navigation Settings Trigger (32×32px)
```

业务 Tab 每项保持 `Icon + Label`。二级导航使用 Foundation Tabs 的 `line` 变体，不自行复制另一套 underline tabs。
左侧导航槽始终保留当前模块标识；有多个可切换模块时显示选择器，只有一个模块时按应用配置显示静态模块名。不得因模块数、视口变化或生成器判断而移除此区域或添加第二个模块入口。

本行在默认基础版以及集团版、平台版中使用同一固定装配。生成器只替换 Module 的 `id / label / defaultRoute / tabs`、Business Tab 的 `id / label / icon / route` 及用户导航偏好；不得更改三区顺序、168px Module Slot、Tabs `line` 结构、Settings 位置或交互状态。业务内容变化不能成为复制第二套二级导航或另造 Tabs 样式的理由。

---

模块数量、默认入口、目标页面和未保存保护按[应用配置与切换验收](../application-module-switcher/application-module-switcher.md#应用配置与切换验收)执行。模块目录由应用配置维护，右侧设置只调整当前模块的页签显隐及顺序。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Navigation background | `color.neutral.bg.2` | #FAF9F7 |
| Tab hover | neutral overlay | 6% |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Active / focus / drop indicator | `color.primary` | #0063C8 |
| Tab item gap (`line`) | `space.2` | 8px |
| Icon / Label gap | `space.1` | 4px |
| Settings gap | `space.2` | 8px |
| Settings drawer padding | `space.1` | 4px |
| Settings list gap | `space.1` | 4px |
| Settings item radius | `radius.12` | 12px |
| Drawer edge radius | `radius.0` | 0px |

---

## 4. Local Geometry

```text
Secondary Navigation height = 48px
Module navigation slot      = 168px
Business Tab height          = 36px in 24:166
Tab Icon                      = 16 × 16px
Line Tab item gap             = 8px
Active indicator              = 3px bottom line
Navigation Settings action    = 32 × 32px

Settings Drawer width         = 260px
Settings Drawer top           = current secondary row bottom
Settings Drawer bottom        = viewport bottom
Settings Header height        = 36px
Settings List top             = 42px (4px outer padding + 36px Header + 2px gap)
Settings List item gap        = 4px
Settings Item min-height      = 40px
Drag Handle                   = 16 × 16px
Visibility Switch             = Foundation Switch / 40 × 22px
Drop insertion indicator      = 2px
```

二级导航高度在普通 PC 壳层中固定为 48px，不通过常规宽度变化缩成 40px。

---

## 5. Business Tab 合同

每个业务 Tab：

```text
[Icon][Visible Label]
```

每个 Tab 数据至少登记：

```text
id
label
iconId / deterministic icon resolution
route / navigation target
```

规则：

- Icon 固定在 Label 左侧；
- Icon 不替代可见 Label；
- Icon + Label 作为完整交互单元；
- Business Tabs 直接复用 `Tabs variant="line"`；
- `line` TabList：0 padding、8px item gap、透明背景；
- Active 使用主色 + 3px bottom indicator，不使用胶囊 Active 背景；
- 当前 Tab 来自真实路由/模块状态，不创建视觉-only selected 状态；
- 缺失专属 Icon 语义时使用已登记 deterministic fallback；Registry 也没有合适语义时视为 Spec Gap。

状态固定为：

```text
inactive      = muted text / transparent / no indicator
hover         = muted text / neutral 6% / no indicator
selected      = primary text / medium / 3px bottom indicator
focus-visible = selected or inactive visual + explicit Primary focus cue
disabled      = muted disabled visual / no navigation
```

Hover 不得伪造 Selected Indicator；Focus 不得修改真实 Route；当前 Tab 再次点击不重复导航。

Icon Geometry 使用全局线性图标合同，再缩放到本组件 16×16px。

Business Tab 的名称、数量、顺序与目标由应用需求或应用配置唯一确定。不得把画板中的重复示例标签复制成真实菜单、自动增加占位 Tab 或重排业务 Tab；生成完整应用而模块或 Tab 清单未提供时，先询问并确认清单。

---

## 6. Navigation Settings / 二级导航设置

三种外层的二级导航右侧固定显示独立设置入口，用于管理业务 Tab 的可见性和顺序。

**单模块与单页签**

2026-12-30 用户确认。模块数量决定左槽是否可切换，业务页签数量决定右侧设置中的可用操作，两个条件独立。

- 基础版、集团版、平台版一律保留左侧 168×48px 模块槽。单模块保留图标与名称，不出现箭头、菜单或额外键盘停靠点。平台侧栏和业务目录不能代替此槽。
- 右侧 32×32px 页签设置始终可用。只有一个业务页签时仍打开同一非模态抽屉，显示唯一页签。开关选中并禁用，手柄不可拖动，上移、下移均禁用。多个页签仅剩一个可见时仍允许重新显示其他页签。
- 单页签抽屉打开后焦点进入面板，辅助说明告知唯一页签不可隐藏或排序。Esc 关闭并回到入口。外部点击关闭且继续执行目标操作。打开或关闭均保留筛选、表单草稿、滚动与路由。
- [系统设置](../../../references/visual-assets/standards-showcase/index.html#system-settings)与[汇总报表](../../../references/visual-assets/standards-showcase/index.html#report)可验证此行为。业务设置、列设置各有独立入口。

当前标准结构：

```text
Navigation Settings Trigger
└─ Right Drawer (non-modal application utility)
   ├─ Header / 36px
   │  └─ Title: 二级导航设置
   └─ Settings List / 4px item gap
      └─ Item* / 40px
         ├─ Drag Handle
         ├─ Label
         └─ Visibility Switch
```

**不再使用 Popover 作为当前 Navigation Settings 标准承载。**

### GAP Design Kit 模块入口与开关校准（2026-12-25）

Figma `24:83 / 应用二级模块切换` 的多个模块触发器为 `16px 通用模块切换 Icon → 当前模块 Label → Chevron`，整体 Module Slot 168×48px；这不是让每个业务模块都配置一个私有 Logo。Figma `147:596 / 表单开关` 为 40×22px（Thumb 16px），本 Navigation Settings 复用[表单开关](../../01-foundation/foundation-switch/foundation-switch.md)的状态与动效。40px Item 仍应允许它完整显示且保留垂直触达区；不足时按照 Owner 的确定性布局规则处理，不得拉伸或裁切开关。

### 6.1 Drawer Geometry

```text
position     = right edge
width        = 260px
max-width    = 100vw
top          = Secondary Navigation Settings Trigger 所在模块行底部
bottom       = 0
height       = viewport - dynamic top
padding      = 4px
child-gap    = 2px
border-left  = 1px
radius       = 0
background   = application canvas equivalent
box-shadow   = none
overlay       = transparent / no backdrop blur
modal         = false
```

Drawer 从二级导航行下方开始，不遮住应用导航本身；作为非模态设置区时，背景遮罩不得阻断对应用上下文的理解。

Header 高 36px，Title 使用单行文本且不自动增加描述、副标题或 Footer。Settings List 从 Drawer 顶部 42px 处开始，宽度填满扣除 Border / Padding 后的可用空间，Item Gap 固定为 4px；在 260px 参考宽度下，Figma 校准的 List 为 251px 宽。列表超出可用高度时仅列表区纵向滚动。

### 6.2 Item / Drag Contract

```text
item min-height = 40px
item padding    = 0 8px
item gap        = 4px
item radius     = 12px
handle          = 16px
switch          = 40 × 22px (Foundation Switch)
```

拖拽重排支持明确 `before / after` 插入位置：

- Pointer 位于目标项上半区 → before；
- Pointer 位于目标项下半区 → after；
- 当前 Drop Position 使用 2px 插入线提示；
- Dragging Item 可以降低透明度，但 Label 与目标位置仍可辨识；
- Drop 完成后清空 dragging / drop-target 状态。

Visibility：

- 使用正式 Switch / Checkbox 控件；
- **至少保留 1 个可见 Business Tab**；
- 修改顺序/可见性不改变 Tab 的业务 ID、Route 或 Icon 语义；
- Active Tab 的隐藏策略由宿主登记；未登记时不得让当前路由失联。

拖拽不是完整键盘可访问替代。当前标准要求提供与拖拽等价的“上移 / 下移”键盘动作，不把拖拽作为唯一排序方式。到达首项或末项时，对应动作 Disabled 并提供可理解状态。

复测时按[长列表重排与取消](../../../06-基础通用规范/01-视口适配/视口适配.md#拖动排序与边缘自动滚动)核对滚动范围及交互结束后的状态。

### 6.3 应用、路由与持久化

- Visibility 与 Order 修改默认即时应用，不额外生成未登记的“保存”按钮；
- 每次有效修改都更新受控 `navigationPreferences`，默认作用域为 `current user + application + module`；
- 宿主有真实持久化服务时提交该偏好；没有服务时只能明确作为当前会话偏好，不得伪造“已保存”；
- 隐藏当前 Active Tab 时，必须先导航到同一模块中最近的可见 Tab：优先当前项之后的第一项，否则使用之前的最后一项；Route 更新成功后再隐藏原 Tab；
- 修改顺序只改变视觉与键盘顺序，不改变 Tab `id / route / icon`；
- Drawer 关闭后焦点返回 Settings Trigger；修改后的 Active Tab 必须滚入可见区。
- 当前设计未登记 Apply / Save / Cancel Footer；不得自行补充。即时提交失败时应恢复最近成功偏好并在 Panel 内给出可理解错误反馈。

---

## 7. 右侧导航设置

Navigation Settings 固定在二级导航最右侧，不得省略、复制或进入 Business Tab selection。账号、显示模式、应用切换、帮助及其它全局应用动作不属于本行；应用级动作由对应外层固定位置承载。

---

## 8. 交互

- Business Tabs 使用受控切换；
- Active 来自真实路由状态；
- 当前项不重复导航；
- Module 切换由 `ApplicationModuleSwitcher` 持有；
- Business Tab 点击只切换模块内业务导航；
- Business Tab 不承载 Page Mode、Search、Filters 或对象动作；
- Settings Drawer 关闭后焦点回到 Trigger；
- Navigation Settings 不参与 Tab selection。
- Tab Visibility / Order 默认即时生效，并按 `current user + application + module` 作用域持久化；

---

## 9. 响应式

- Secondary Row 保持 48px；
- Business Tabs 保持单行；
- 空间不足时 Tabs 区横向滚动；
- Active Tab 可以滚入可见区；
- 保持 `Icon + Label`，不通过隐藏全部 Icon 获得空间；
- Navigation Settings 固定可访问，不被 Tab overflow 覆盖；
- Settings Drawer max-width = 100vw；
- 200% zoom 下 Module Switcher、Active Tab 与 Navigation Settings 均可键盘到达。

---

### 当前页签可见性与返回

- 初次进入、路由切换、容器收窄、重排和显隐更新后，按业务键定位当前页签。若超出可见边界，仅在页签条内部横向滚动所需距离。模块槽和设置入口固定，不移动正文或遮挡选中项。
- 重新点击当前页签或键盘重复定位到同一项，保持原路由、查询、勾选和滚动位置，不重新创建结果区。设置关闭后焦点归还触发器，点击其它入口时将焦点交给新目标。
- 非模态导航设置按触发器的相邻顺序进入和退出。从首项按 Shift+Tab 回到设置按钮，从末项按 Tab 继续到主体的首个可用控件。关闭或重排后核对实际焦点，不能因设置区挂在文档末尾而跳到最后一个业务控件。
- 校验选中与键盘焦点时限定在本导航条，正文页签、模式切换和待办筛选各自管理。拖动取消不变更顺序，插入指示清空。短视口的设置列表内部滚动，操作和开关仍可达。

## 10. Accessibility

- Business Tab 使用标准 Tabs / Navigation 语义；
- Active 使用 `aria-selected` / active state；
- Icon + Visible Label 时 Icon 通常 `aria-hidden="true"`；
- Navigation Settings Trigger 名称明确；
- Drawer 有可访问 Title；
- Visibility Switch 名称表达“显示/隐藏 + Tab Label”；
- Drag Handle 不作为唯一重排信息来源；
- 当前模块静态名称或 Module Switcher 保持可访问名称。

---

## 11. 禁止事项

- 禁止纯文字业务 Tab 作为当前标准；
- 禁止用 Settings Trigger 冒充业务 Tab；
- 禁止把 Navigation Settings 恢复成无明确空间边界的 Popover 作为当前标准；
- 禁止为 Navigation Settings 自动增加 Save / Apply Footer、帮助描述或二级标题；
- 禁止隐藏所有 Business Tabs；
- 禁止自定义设置改变真实 Route / ID；
- 禁止把 Secondary Row 普通 PC 高度缩成 40px；
- 禁止把 Page Mode / Business View / Search 放进 Secondary Navigation；
- 禁止依赖历史颜色 Token alias；
- 禁止依赖外部项目源码决定 Tab 几何、Icon 或状态。

---

## 12. 验收

- [ ] Secondary Row = 48px；
- [ ] 左侧模块导航槽固定 168px，始终显示当前模块；
- [ ] 右侧 Navigation Settings 固定 32×32px；
- [ ] 所有 Business Tabs = Icon + Label；
- [ ] Tab Icon = 16×16px；
- [ ] Tabs 使用 `line`：0 padding + 8px gap；
- [ ] Active = 3px bottom indicator，无胶囊背景；
- [ ] Navigation Settings 使用右侧 260px Drawer；
- [ ] Drawer 从当前二级导航行底部开始，modal=false，overlay 透明，4px Padding / 2px Child Gap / 0px Radius；
- [ ] Header = 36px；List Top = 42px；Item Gap = 4px；Item = 40px / 0 8px Padding / 12px Radius；
- [ ] Visibility 使用 Foundation Switch 32×18px，未自定义另一套开关；
- [ ] Drag Drop 有 before / after 2px 插入提示；
- [ ] 至少保留 1 个可见 Tab；
- [ ] Navigation Settings 不进入 Tab selection；
- [ ] Tab 状态遵守 inactive / hover / selected / focus-visible / disabled 固定表现；
- [ ] Visibility / Order 即时应用，Active Tab 被隐藏时先安全切换 Route；
- [ ] 拖拽具有等价的上移 / 下移键盘动作；
- [ ] 200% zoom 下导航与设置可访问。

---

## 13. 校准来源（不作为运行时依赖）

- Figma `2010:4643`（“模块切换、tab设置”）：Business Tab 行、260px 右侧设置区、36px Header、4px List Gap、40px Item 与 Foundation Switch。
- `references/visual-assets/legacy-showcase/module-switcher-menu.png` 仅存档旧场景，禁止用于当前还原。原图展示模块菜单、业务 Tab 与二级导航设置同时展开的视觉校准。


### GAP 2026-11-24 Secondary Navigation Module Switch SVG（Normative）

左侧 `ApplicationModuleSwitcher` Trigger 的 16px Icon 不属于 Business Tabs 的“通用线性 Lucide 图标”范围。Figma `24:83` 三个 Trigger 状态现在均实例化 `367:2189 / icon/模块切换`（旧 `299:1888` 已废弃）。**必须固定读取本仓库 `references/visual-assets/icons/application-module-switch.svg`**，原 SVG 颜色/滤镜和 Path 均不得擅自近似重绘；该图标仅表达“切换模块”操作，不是业务 Module 私有 Logo。业务 Tab 的 Icon 则继续按自身官方 Lucide Geometry 生成。资源缺失应报 Spec Gap / 构建错误，不自动退回旧图标。
