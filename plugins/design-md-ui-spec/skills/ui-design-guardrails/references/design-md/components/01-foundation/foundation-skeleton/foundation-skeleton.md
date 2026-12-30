---
component_id: foundation-skeleton
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Skeleton / 骨架屏

## 1. 定位

基础加载占位 Primitive，用于在内容结构已知但数据尚未返回时表达稳定布局。Skeleton 只模拟形状与节奏，不显示虚假业务数据。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Base | `color.neutral.bg.3` | #F5F5F3 |
| Highlight | `color.neutral.bg.4` | #EAE9E5 |
| Default radius | `radius.8` | 8px |
| Large block radius | `radius.16` | 16px |
| Stack gap | `space.2 / space.3` | 8 / 12px |

## 3. States / Motion

- Skeleton 只在 `loading` 状态显示；数据返回后被真实内容替换；
- 动效如使用 shimmer / pulse，应保持低强度并尊重 `prefers-reduced-motion`；
- Skeleton 的宽高应近似真实内容结构，避免加载完成时大幅跳动。

按[全局动效与中断恢复](../../../06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)核对减少动态效果、中途取消和最终可操作状态。

## 4. Boundary

- Skeleton 不持有请求、错误、重试或业务 Loading 判断；
- 具体行数、块高和宽度由使用场景 Owner 持有，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
