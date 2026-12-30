---
component_id: foundation-accordion
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Accordion / 手风琴

## 1. 定位

基础折叠内容 Primitive，负责 Trigger、Content、展开/收起状态与键盘可访问性。业务内容、权限和加载逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Focus | `color.primary` | #0063C8 |
| Item radius | `radius.16` | 16px |
| Content gap | `space.2 / space.3` | 8 / 12px |

## 3. States / A11y

`closed / open / hover / focus-visible / disabled`

- Open 状态必须通过 `aria-expanded` 或等价语义表达；
- Focus 使用 blue.2；Hover 使用 bg.3；
- 展开/收起不得依赖仅颜色提示；
- Trigger 顺序与键盘导航不由业务页面重写。

按[全局动效与中断恢复](../../../06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)核对减少动态效果、中途取消和最终可操作状态。

## 4. Boundary

- Accordion 不持有业务权限、数据请求或页面路由；
- 折叠内容高度与动画属于组件本身，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
