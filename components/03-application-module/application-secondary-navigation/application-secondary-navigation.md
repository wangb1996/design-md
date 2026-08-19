---
component_id: application-secondary-navigation
system_layer: application-module
category: application-secondary-navigation
spec_version: v2.0.0-draft
---

# 应用二级导航 / ApplicationSecondaryNavigation

## 1. 定位

Application Secondary Navigation 是 Shell 的稳定二级导航模块，装配左侧 Module Switcher 与右侧模块内业务 Tabs。

```text
Application Secondary Navigation
├─ Left  Module Switcher
└─ Right Business Tabs
   ├─ Icon + Label
   ├─ Icon + Label
   └─ ...
```

## 2. Foundation Token 映射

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

## 3. Local Geometry

与 Outer Shell Owner 对齐：

```text
Secondary Navigation height = 48px Standard / 40px Compact
Business Tab height          = 32px
Tab Icon                      = 16 × 16px
Active indicator              = 2px bottom line
```

这些值属于 Shell / Secondary Navigation，不进入 Foundation Token。

## 4. Business Tab 合同

每个右侧业务 Tab 强制：

```text
[Icon][Visible Label]
```

规则：

- Icon 固定在 Label 左侧；
- 禁止纯文字 Tab；
- Icon 不能替代可见 Label；
- Icon 语义在 Default / Hover / Active 中保持稳定；
- 使用仓库内正式 Icon/SVG 几何，不使用 Emoji、系统字体符号或临时第三方图标；
- Icon + Label 作为一个完整交互单元响应 Hover / Active / Focus / Disabled；
- Active 使用 `color.blue.2 (#0071E3)` + 2px 下划线，不使用胶囊 Active 背景；
- Hover 使用 `color.neutral.bg.3 (#F2F2EF)`。

Icon 要求只适用于本组件右侧业务 Tabs，不自动扩展到 Business View Tabs、状态 Tabs 或页面局部 Tabs。

## 5. 交互

- Tabs 使用受控切换；
- Active 来自真实模块/路由状态；
- 当前项不重复导航；
- Module 切换由 `ApplicationModuleSwitcher` 持有；
- Tab 点击只切换模块内业务导航，不承载 Page Mode、Search、Filters 或对象操作；
- Focus 与 Active / Hover 必须可区分。

## 6. 响应式

- Tabs 保持单行；
- 空间不足时 Right Tabs 自己横向滚动；
- Active Tab 可滚入可见区；
- Compact 下仍保持 Icon + Label，不通过隐藏全部 Icon 获得空间；
- 200% zoom 下当前 Tab、Module Switcher 与键盘焦点仍可访问。

## 7. 禁止事项

- 禁止纯文字业务 Tab；
- 禁止使用 `--application-* / --ui-*`；
- 禁止把 Page Mode / Business View / Search 放进 Secondary Navigation；
- 禁止依赖外部项目源码决定 Tab 几何或状态。
