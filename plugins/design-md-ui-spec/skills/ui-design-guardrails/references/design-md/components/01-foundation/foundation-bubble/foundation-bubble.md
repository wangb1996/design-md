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
| Neutral Surface | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Meta | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Accent Surface reference | `color.primary` | #0063C8 |
| Padding | `space.2 / space.3` | 8 / 12px |
| Radius | `radius.20` | 20px |

Bubble 使用 20px 圆角。发送方/接收方不同的颜色、尾角或特殊形态必须由消息模块 Owner 显式登记，不修改 Foundation Bubble 的基础 Radius。

## 3. Local Geometry

最大宽度、尾角、头像间距、消息组间距等属于消息模块或具体 Bubble Variant，不提升为 Foundation Token。

## 4. Boundary

- Bubble 不持有消息发送、重试、已读、附件或会话路由；
- 发送方/接收方颜色语义由消息模块明确映射；
- 不把聊天专用尾角、最大宽度等提升为 Foundation Token；
- 禁止使用已删除的语义 alias。

## 5. 验收

- [ ] Foundation Bubble Radius = 20px；
- [ ] Body 14/20px；
- [ ] 上层业务状态不反向修改基础 Token；
- [ ] 200% zoom 下消息正文和 Meta 可读。
