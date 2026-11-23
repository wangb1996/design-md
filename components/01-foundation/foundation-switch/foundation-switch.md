---
component_id: foundation-switch
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Switch / 开关

## 1. 定位

基础二元开关 Primitive，用于表达即时启用/停用状态。它负责 checked、focus、disabled 等基础交互，不持有业务保存、权限或异步提交逻辑。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Off / On track | Owner-local | #1F1E1A at 6% opacity |
| Off thumb | Owner-local | #B9B8B6 |
| On thumb | Owner-local | #0DBE73 |
| Focus cue | `color.primary` | #0071E3 |
| Disabled | `color.neutral.fg.2` | #6E6C64 |
| Label text | `color.neutral.fg.4` | #1F1E1A |
| Label gap | `space.2` | 8px |

## 3. Local Geometry

```text
track size = 60 × 32px
track radius = 16px
track padding = 2px
thumb size = 26 × 26px
thumb position = off x:3px/y:3px; on x:31px/y:3px
```

这些尺寸属于 Switch Owner，不提升为 Foundation Token。

## 4. States / A11y

`off / on / focus-visible / disabled`

- Figma `147:596` 的 On 与 Off 轨道均使用 `#1F1E1A` at 6% opacity；Off Thumb 使用 `#B9B8B6`、On Thumb 使用 `#0DBE73`，不再使用蓝色 On Track；
- Focus-visible 保留独立的 Primary 可访问焦点反馈；Figma 本页只注册 Off/On 默认视觉，未注册 Focus/Disabled 变体，不得虚构为已验证的 Figma 外观；
- checked 状态必须通过原生/ARIA switch 语义表达，不能只依赖颜色；
- disabled 不触发状态变化。
- Figma 点击切换原型使用 200ms Ease Out Smart Animate；在 prefers-reduced-motion 下直接变更。Mouse Enter 的空目标连线属于待修复原型问题，不实现为功能。

## 5. Boundary

- Switch 不持有自动保存、失败回滚、权限或业务副作用；
- 若切换会触发高风险动作，应由上层业务增加确认，而不是改变基础 Switch 语义；
- 不依赖已删除的历史颜色 Token ID；
- 禁止使用已删除的语义 alias。


## GAP Design Kit 验收增量（2026-11-23）

- [ ] Track = 60×32px / Radius 16px；Thumb = 26×26px；On/Off Track 均为 Neutral 6%；
- [ ] Thumb Off = `#B9B8B6`，On = `#0DBE73`；
- [ ] 原型点击切换与真实业务保存分离，保留 Focus、Disabled 和减少动画偏好。
