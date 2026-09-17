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
| Off track | `color.neutral.bg.4` | #EAE9E5 |
| On track / focus | `color.primary` | #0071E3 |
| Thumb | `color.neutral.bg.1` | #FFFFFF |
| Disabled | `color.neutral.fg.2` | #6E6C64 |
| Label text | `color.neutral.fg.4` | #1F1E1A |
| Label gap | `space.2` | 8px |

## 3. Local Geometry

```text
track size = 32 × 18px
thumb size = 14 × 14px
```

这些尺寸属于 Switch Owner，不提升为 Foundation Token。

## 4. States / A11y

`off / on / focus-visible / disabled`

- On 使用 `color.primary (#0071E3)`；Off 使用 `color.neutral.bg.4 (#EAE9E5)`；
- Focus-visible 使用 `color.primary`；
- checked 状态必须通过原生/ARIA switch 语义表达，不能只依赖颜色；
- disabled 不触发状态变化。

## 5. Boundary

- Switch 不持有自动保存、失败回滚、权限或业务副作用；
- 若切换会触发高风险动作，应由上层业务增加确认，而不是改变基础 Switch 语义；
- 不依赖 `color.blue.2` 等历史 Token ID；
- 禁止使用已删除的语义 alias。
