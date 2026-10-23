---
component_id: application-module-switcher
system_layer: application-module
category: application-secondary-navigation
spec_version: v2.0.0-draft
---

# 应用模块选择器 / ApplicationModuleSwitcher

## 1. 定位

应用二级导航左侧的共享模块选择器。调用方提供模块目录、当前模块与选择回调；Trigger、展开层与键盘交互由组件统一维护。

## 2. Props

- `items: ModuleItem[]`
- `selectedItem: ModuleItem`
- `onSelect(item)`
- `preview?: boolean`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Module name | `font.size.16 / line.height.20` | 16 / 20px |
| Menu item | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Panel surface | `color.neutral.bg.1` | #FFFFFF |
| Hover / selected surface | `color.neutral.bg.3` | #F5F4F1 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Internal gap | `space.2` | 8px |
| Panel padding | `space.3` | 12px |
| Trigger / item radius | `radius.12` | 12px |
| Panel radius | `radius.20` | 20px |

## 4. Local Geometry

与 Outer Shell 合同一致：

| Property | Standard | Compact |
| --- | ---: | ---: |
| Trigger min-width | 168px | 148px |
| Trigger height | 40px | 32px |
| Icon box | 32px | 28px |
| Icon glyph | 18px | 16px |
| Chevron | 14px | 14px |
| Panel width | 320px | 320px（受 viewport 限制） |
| Menu item min-height | 40px | 40px |

Module Switcher 所在导航槽在基础版、集团版和平台版均固定为 168px。Compact 下控件本身可使用 148px 最小宽度，但不得收缩、移除或重排导航槽；Panel 实际宽度不得超过 viewport 可用宽度。

## 5. 交互

- 展开/关闭由组件维护；
- 当前模块不重复触发选择；
- 业务路由计算留在调用方；
- 点击模块项后关闭 Panel，并把新的 selected item 回传；
- Escape 关闭并返回 Trigger；
- 键盘方向键/Tab 的实际菜单模式必须保持可访问；
- 业务页面不得复制一套模块展开层。

## 6. 响应式

- Compact Trigger 使用 148×32px 最小几何；
- 模块名称过长使用 ellipsis，不隐藏当前模块名称；
- Panel 与 viewport 保持至少 `space.2 (8px)` 安全间距；
- 200% zoom 下 Trigger、Panel 和当前模块可访问。

## 7. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止业务页面重建 Module Picker；
- 禁止依赖外部源码决定尺寸；
- 禁止当前模块点击产生无意义重复路由。
