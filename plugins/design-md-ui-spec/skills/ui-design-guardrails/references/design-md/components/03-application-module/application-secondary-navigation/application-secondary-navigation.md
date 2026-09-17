---
component_id: application-secondary-navigation
system_layer: application-module
category: application-secondary-navigation
spec_version: v2.0.0-draft
---

# 应用二级导航 / ApplicationSecondaryNavigation

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 1. 定位

Application Secondary Navigation 是 Shell 的模块与模块内业务导航行。

```text
Application Secondary Navigation
├─ Left    Module Switcher / Static Module Anchor
├─ Center  Business Tabs
└─ Right   Navigation Settings / Trailing Utility (optional)
```

Business Tabs、Navigation Settings 与 Trailing Utility 必须保持语义分离。

---

## 2. 标准结构

```text
Application Secondary Navigation
├─ Module Heading (optional)
│  └─ ApplicationModuleSwitcher / Static Anchor
├─ Business Tab Navigation
│  └─ Tabs variant="line"
│     └─ Tab*
│        ├─ Icon
│        └─ Visible Label
└─ Trailing Utility Cluster (optional)
   ├─ Navigation Settings Trigger
   └─ Shell Trailing Actions
```

业务 Tab 每项保持 `Icon + Label`。二级导航使用 Foundation Tabs 的 `line` 变体，不自行复制另一套 underline tabs。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text / active indicator | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Neutral hover | `color.neutral.bg.3` | #F5F4F1 |
| Divider | `color.neutral.bg.5` | #DDDBD5 |
| Focus / drop indicator | `color.primary` | #0071E3 |
| Tab item gap (`line`) | `space.4` | 16px |
| Icon / Label gap | `space.1` | 4px |
| Utility gap | `space.2` | 8px |
| Settings drawer padding | `space.1` | 4px |
| Settings item radius | `radius.12` | 12px |
| Drawer edge radius | `radius.0` | 0px |

---

## 4. Local Geometry

```text
Secondary Navigation height = 48px
Business Tab height          = 32px nominal interaction row
Tab Icon                      = 16 × 16px
Line Tab item gap             = 16px
Active indicator              = 2px bottom line
Utility icon action           = 32 × 32px nominal

Settings Drawer width         = 260px
Settings Drawer top           = current secondary row bottom
Settings Drawer bottom        = viewport bottom
Settings Item min-height      = 40px
Drag Handle                   = 16 × 16px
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
- `line` TabList：0 padding、16px item gap、透明背景；
- Active 使用正文强调 + 2px bottom indicator，不使用胶囊 Active 背景；
- 当前 Tab 来自真实路由/模块状态，不创建视觉-only selected 状态；
- 缺失专属 Icon 语义时使用已登记 deterministic fallback；Registry 也没有合适语义时视为 Spec Gap。

Icon Geometry 使用全局线性图标合同，再缩放到本组件 16×16px。

---

## 6. Navigation Settings / 二级导航设置

当业务允许用户自定义二级业务 Tab 的可见性和顺序时，右侧显示独立设置入口。

当前标准结构：

```text
Navigation Settings Trigger
└─ Right Drawer (non-modal application utility)
   ├─ Title: 二级导航设置
   └─ Item*
      ├─ Drag Handle
      ├─ Label
      └─ Visibility Switch
```

**不再使用 Popover 作为当前 Navigation Settings 标准承载。**

### 6.1 Drawer Geometry

```text
position     = right edge
width        = 260px
max-width    = 100vw
top          = Secondary Navigation Settings Trigger 所在模块行底部
bottom       = 0
height       = viewport - dynamic top
padding      = 4px
border-left  = 1px
radius       = 0
background   = application canvas equivalent
box-shadow   = none
overlay       = transparent / no backdrop blur
modal         = false
```

Drawer 从二级导航行下方开始，不遮住应用导航本身；作为非模态设置区时，背景遮罩不得阻断对应用上下文的理解。

### 6.2 Item / Drag Contract

```text
item min-height = 40px
item padding    = 0 8px
item gap        = 4px
item radius     = 12px
handle          = 16px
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

拖拽不是完整键盘可访问替代；如业务要求键盘重排，必须另外提供上移/下移等正式动作。

---

## 7. Trailing Shell Actions

某些 Shell Variant 可以在 Secondary Navigation 最右侧注入 Shell Utility，例如：

```text
Display Mode
App Switch
Account Trigger
```

这些动作：

- 必须由 Outer Shell Variant 明确启用；
- 不得作为 Business Tab；
- 不得改变 Module / Business Tab 的选中逻辑；
- 与 Navigation Settings 保持独立作用域；
- Standard Shell 已在 Top User Bar 提供同类动作时，不重复渲染；
- Icon-only Utility 必须有 accessible name。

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

---

## 9. 响应式

- Secondary Row 保持 48px；
- Business Tabs 保持单行；
- 空间不足时 Tabs 区横向滚动；
- Active Tab 可以滚入可见区；
- 保持 `Icon + Label`，不通过隐藏全部 Icon 获得空间；
- Trailing Utility Cluster 固定可访问，不被 Tab overflow 覆盖；
- Settings Drawer max-width = 100vw；
- 200% zoom 下 Module Switcher、Active Tab、Settings 与 Utility Actions 均可键盘到达。

---

## 10. Accessibility

- Business Tab 使用标准 Tabs / Navigation 语义；
- Active 使用 `aria-selected` / active state；
- Icon + Visible Label 时 Icon 通常 `aria-hidden="true"`；
- Navigation Settings Trigger 名称明确；
- Drawer 有可访问 Title；
- Visibility Switch 名称表达“显示/隐藏 + Tab Label”；
- Drag Handle 不作为唯一重排信息来源；
- Trailing account/display actions 保持自己的可访问名称。

---

## 11. 禁止事项

- 禁止纯文字业务 Tab 作为当前标准；
- 禁止用 Settings Trigger 冒充业务 Tab；
- 禁止把 Navigation Settings 恢复成无明确空间边界的 Popover 作为当前标准；
- 禁止隐藏所有 Business Tabs；
- 禁止自定义设置改变真实 Route / ID；
- 禁止把 Secondary Row 普通 PC 高度缩成 40px；
- 禁止把 Page Mode / Business View / Search 放进 Secondary Navigation；
- 禁止依赖历史颜色 Token alias；
- 禁止依赖外部项目源码决定 Tab 几何、Icon 或状态。

---

## 12. 验收

- [ ] Secondary Row = 48px；
- [ ] 所有 Business Tabs = Icon + Label；
- [ ] Tab Icon = 16×16px；
- [ ] Tabs 使用 `line`：0 padding + 16px gap；
- [ ] Active = 2px bottom indicator，无胶囊背景；
- [ ] Navigation Settings 使用右侧 260px Drawer；
- [ ] Drawer 从当前二级导航行底部开始，modal=false，overlay 透明；
- [ ] Drag Drop 有 before / after 2px 插入提示；
- [ ] 至少保留 1 个可见 Tab；
- [ ] Settings 与 Shell Trailing Actions 不进入 Tab selection；
- [ ] 200% zoom 下导航与设置可访问。
