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
├─ Left    Module Switcher
├─ Center  Business Tabs
└─ Right   Utility Actions (optional)
```

Business Tabs 与 Utility Actions 必须保持语义分离。

---

## 2. 标准结构

```text
Application Secondary Navigation
├─ Module Switcher
├─ Business Tab Navigation
│  ├─ Icon + Label
│  ├─ Icon + Label
│  └─ ...
└─ Trailing Utility Cluster (optional)
   ├─ Navigation Settings (optional)
   └─ Shell Trailing Actions (optional, variant-controlled)
```

右侧业务 Tab 每项必须为 `Icon + Label`。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #282722 |
| Muted | `color.neutral.fg.2` | #878682 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Tab group gap | `space.2` | 8px |
| Icon / Label gap | `space.1` | 4px |
| Tab inline padding | `space.3` | 12px |
| Utility gap | `space.2` | 8px |
| Popover padding | `space.3` | 12px |

---

## 4. Local Geometry

```text
Secondary Navigation height = 48px
Business Tab height          = 32px
Tab Icon                      = 16 × 16px
Active indicator              = 2px bottom line
Utility icon action           = 32 × 32px
```

这些值属于 Shell / Secondary Navigation，不进入 Foundation Token。

---

## 5. Business Tab 合同

每个业务 Tab 强制：

```text
[Icon][Visible Label]
```

每个 Tab 数据至少登记：

```text
id
label
iconId
route / navigation target
```

`iconId` 必须来自全局 Icon Registry，或由当前业务 Owner 在本仓库明确登记 SVG Geometry。

规则：

- Icon 固定在 Label 左侧；
- 禁止纯文字 Tab；
- Icon 不替代可见 Label；
- Icon 语义在 Default / Hover / Active 中保持稳定；
- 优先使用已登记的业务语义 Icon；
- 缺失专属语义时可以使用全局 Registry 已登记的稳定 fallback；
- Registry 也没有合适语义时视为 Spec Gap，应新增 `iconId`，不得随机挑选；
- Icon + Label 作为完整交互单元响应 Hover / Active / Focus / Disabled；
- Active 使用 `color.blue.2 (#0071E3)` + 2px bottom indicator，不使用胶囊 Active 背景；
- Hover 使用中性背景；
- 当前 Tab 来自真实路由/模块状态，不创建视觉-only selected 状态。

Icon Geometry 使用全局 24×24 / stroke 2 线性合同，再缩放到本组件 16×16px。

Icon 要求只适用于本组件 Business Tabs，不自动扩展到 Business View Tabs、状态 Tabs 或局部内容 Tabs。

---

## 6. Navigation Settings / 二级导航设置

当业务允许用户自定义二级业务 Tab 的可见性和顺序时，可以显示独立设置入口。

```text
Trailing Utility Cluster
└─ Navigation Settings Trigger
   └─ Popover
      ├─ Title: 二级导航设置
      ├─ Description: 调整显示与顺序
      └─ Item*
         ├─ Drag Handle
         ├─ Label
         └─ Visibility Switch
```

规则：

- 只有存在可自定义 Business Tabs 时渲染 Settings；
- Settings 是 Shell Utility，不是一个 Business Tab；
- 支持拖拽重排；
- Visibility 使用可键盘操作的 Switch / Checkbox 等正式控件；
- **至少保留 1 个可见 Business Tab**，不得隐藏全部；
- 设置入口不可用时整个 Utility 不渲染，不留占位；
- 修改顺序/可见性不改变 Tab 的业务 ID、Route 或 Icon 语义；
- 当前 Active Tab 的隐藏策略必须由宿主明确登记。若未登记，默认禁止直接隐藏当前 Active Tab，以避免导航状态失联。

拖拽不是唯一操作路径；如产品要求完整键盘可重排，应提供上移/下移等替代方式。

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
- 与 Navigation Settings 使用明确间距/Divider；
- Standard Shell 已在 Top User Bar 提供同类动作时，不重复渲染；
- Icon-only Utility 必须引用 Registry / Owner-local deterministic SVG，并有 accessible name。

Basic Shell 可使用这一能力把显示模式与账号入口放到应用导航尾部，同时不渲染最顶层 Top User Bar。

---

## 8. 交互

- Business Tabs 使用受控切换；
- Active 来自真实路由状态；
- 当前项不重复导航；
- Module 切换由 `ApplicationModuleSwitcher` 持有；
- Business Tab 点击只切换模块内业务导航；
- Business Tab 不承载 Page Mode、Search、Filters 或对象动作；
- Focus 与 Active / Hover 可区分；
- Settings Popover 关闭后焦点回到 Trigger。

---

## 9. 响应式

- Business Tabs 保持单行；
- 空间不足时 Tabs 区自己横向滚动；
- Active Tab 可以滚入可见区；
- 仍保持 `Icon + Label`，不通过隐藏全部 Icon 获得空间；
- Trailing Utility Cluster 固定可访问，不被 Tab overflow 覆盖；
- 200% zoom 下允许 Tabs 横向滚动，但 Module Switcher、Active Tab 和 Utility Actions 均可键盘到达。

---

## 10. Accessibility

- Business Tab 使用标准 tab / navigation link 语义之一，不混用；
- Active 使用 `aria-current` / `aria-selected` 等正确状态；
- Icon + Visible Label 时 Icon 通常 `aria-hidden="true"`；
- Navigation Settings Trigger 有明确名称“自定义二级导航”；
- Visibility Switch 的名称表达“显示/隐藏 + Tab Label”；
- 不只靠拖拽完成必要配置；
- Trailing account/display actions 保持自己的可访问名称。

---

## 11. 禁止事项

- 禁止纯文字业务 Tab；
- 禁止用外部 Icon Library 名称代替 `iconId / geometry`；
- 禁止 Emoji / Unicode 字符充当正式 Tab Icon；
- 禁止用 Settings Trigger 冒充业务 Tab；
- 禁止隐藏所有 Business Tabs；
- 禁止自定义设置改变真实 Route / ID；
- 禁止 Standard 与 Basic 同时重复两套账号/显示模式入口；
- 禁止使用 `--application-* / --ui-*`；
- 禁止把 Page Mode / Business View / Search 放进 Secondary Navigation；
- 禁止依赖外部项目源码决定 Tab 几何、Icon 或状态。

---

## 12. 验收

- [ ] 所有 Business Tabs = Icon + Label；
- [ ] 每个 Tab 有可解析 `iconId`；
- [ ] Tab Icon = 16×16px；
- [ ] Icon Geometry 可由本仓库确定；
- [ ] Active = 2px bottom line；
- [ ] Navigation Settings 仅在支持自定义时出现；
- [ ] 至少保留 1 个可见 Tab；
- [ ] Settings 与 Shell Trailing Actions 不进入 Tab selection；
- [ ] Basic Variant 可以在尾部承载账号/显示模式；
- [ ] 200% zoom 下导航与设置可访问。
