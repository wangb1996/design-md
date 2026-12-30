---
component_id: foundation-message
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Message / 消息

## 1. 定位

基础消息内容结构 Primitive，用于组织 Avatar / Meta / Content / Actions 等通用消息区域。会话身份、发送状态、已读、附件和业务动作由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Meta | `color.neutral.fg.2` | #696865 |
| Border / divider | `color.neutral.bg.5` | #DBD9CE |
| Hover action area | `color.neutral.bg.3` | #F5F5F3 |
| Focus | `color.primary` | #0063C8 |
| Region gap | `space.2 / space.3` | 8 / 12px |

## 3. Boundary

- Message 本身不等于 Bubble；Bubble 只持有气泡 Surface，Message 负责更完整的消息结构；
- 不持有发送、重试、已读、编辑、撤回或附件业务逻辑；
- 未配置的 Actions 不保留空操作区；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
