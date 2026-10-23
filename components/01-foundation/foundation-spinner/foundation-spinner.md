---
component_id: foundation-spinner
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Spinner / 加载指示器

## 1. 定位

基础不定进度指示 Primitive，用于无法表达确定百分比的短时 Loading。Spinner 只负责视觉运动与基础加载语义；请求、超时、错误与重试由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Primary indicator | `color.primary` | #0071E3 |
| Neutral indicator | `color.neutral.fg.2` | #6E6C64 |
| Label text | `color.neutral.fg.3` | #4D4B45 |
| Label gap | `space.2` | 8px |

## 3. Local Geometry / Motion

```text
default size = 16 × 16px
large size   = 24 × 24px
```

- Size 属于 Spinner Owner，不提升为 Foundation Token；
- Spinner 动效必须尊重 `prefers-reduced-motion`；
- 单独出现且无法从上下文理解 Loading 对象时，应提供可访问名称或伴随 Loading 文案。

## 4. Boundary

- Spinner 不持有请求状态、超时、错误、重试或进度计算；
- 已知百分比时使用 Progress，而不是无限 Spinner；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
