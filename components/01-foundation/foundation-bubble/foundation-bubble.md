---
component_id: foundation-bubble
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Bubble / 对话气泡

## 1. 定位

基础对话内容气泡 Primitive，负责消息内容的文本 Surface、间距与发送方/接收方基础视觉结构。消息业务状态、时间、发送逻辑和身份数据由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Neutral Surface | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Meta | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Accent Surface reference | `color.blue.2` | #0071E3 |
| Padding | `space.2 / space.3` | 8 / 12px |
| Radius | `radius.16` | 16px |

## 3. Boundary

- Bubble 不持有消息发送、重试、已读、附件或会话路由；
- 发送方/接收方颜色语义由消息模块明确映射，Foundation Token 只提供基础颜色值；
- 不把聊天专用尾角、最大宽度等提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
