---
component_id: list-batch-action-bar
system_layer: application-module
category: application-lists
spec_version: v2.0.0-draft
---

# 批量操作栏 / ListBatchActionBar

## 1. 定位

列表产生 Selection 后出现的统一批量操作模块。`selectedCount = 0` 时不渲染且不留占位。

## 2. Props

- `selectedCount: number`
- `actions: Action[]`
- `onClear?: () => void`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Focus / key action | `color.primary` | #0071E3 |
| Internal gap | `space.2` | 8px |
| Inline padding | `space.3` | 12px |
| Block padding | `space.2` | 8px |
| Radius | `radius.16` | 16px |

Button 内部视觉继续由 `SystemButton` 持有。

## 4. 交互

- `selectedCount = 0` 时隐藏；
- 清空只影响当前列表 Selection；
- Action 顺序、文案、权限由调用方提供；
- 批量动作不改变 Page Mode；
- 执行动作后由列表 Owner 决定保留或清空 Selection。

## 5. 响应式

空间不足时 Action Group 可换行或把低频动作收纳到 More，但选择摘要和清除能力保持可访问。200% zoom 下不遮挡 DataTable 关键内容。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止 Selection 为 0 时保留空操作栏；
- 禁止在本组件重定义 SystemButton 内部 Token；
- 禁止依赖外部源码决定视觉。
