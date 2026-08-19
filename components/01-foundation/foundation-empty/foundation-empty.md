---
component_id: foundation-empty
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Empty / 空状态

## 1. 定位

基础空状态内容 Primitive，负责 Icon / Title / Description / optional Action 的稳定信息层级。空状态原因、业务文案与恢复动作由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Title Text | `color.neutral.fg.4` | #282722 |
| Description / icon | `color.neutral.fg.2` | #878682 |
| Section gap | `space.2 / space.3` | 8 / 12px |

## 3. Boundary

- Empty 默认不创建额外 Card Surface、Border 或 Shadow；容器视觉由所在区域 Owner 决定；
- Action 若存在必须使用真实 Button / Link 语义；
- 空状态原因、权限、查询条件和恢复逻辑不由本组件判断；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
