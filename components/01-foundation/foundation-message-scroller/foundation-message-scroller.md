---
component_id: foundation-message-scroller
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# MessageScroller / 消息滚动

## 1. 定位

基础消息滚动容器 Primitive，负责消息区局部滚动、底部跟随与“返回最新消息”入口的基础承载。消息加载、分页、未读计数和会话状态由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Jump control hover | `color.neutral.bg.3` | #F5F5F3 |
| Focus | `color.primary` | #0063C8 |
| Stack gap | `space.2 / space.3` | 8 / 12px |
| Jump control radius | `radius.16` | 16px |

## 3. Scroll Contract

- 用户停留在底部时，新消息可以继续跟随到底部；
- 用户主动向上查看历史消息时，不得强制抢回到底部；
- 有新消息且用户不在底部时，可显示“返回最新消息”入口；
- 滚动策略不改变消息数据顺序。

## 4. Boundary

- 不持有历史消息加载、分页、未读计数或会话业务；
- Scroll threshold 等局部几何属于组件 Owner，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
