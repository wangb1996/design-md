---
component_id: foundation-sonner
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Toaster / 消息通知

## 1. 定位

基础 Toast 通知容器 Primitive，用于非阻断式短时反馈。Toaster 负责 Toast Surface、标题/描述、可选动作、关闭与堆叠；业务事件、持续时间、去重和恢复动作由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Info | `color.primary` | #0063C8 |
| Success | `color.success` | #0DBE73 |
| Warning | `color.warning` | #FF7B00 |
| Danger | `color.danger` | #E11919 |
| Padding / gap | `space.3` | 12px |
| Radius | `radius.16` | 16px |

## 3. States / A11y

`default / info / success / warning / danger / with-action`

- Tone 必须同时有文本/图标语义，不能只靠颜色；
- 重要错误不得因为自动消失而成为唯一信息来源；
- 可操作 Toast 必须支持键盘访问；
- 通知队列不得无限堆叠遮挡核心页面操作。

按[全局动效与中断恢复](../../../06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)核对减少动态效果、中途取消和最终可操作状态。

带撤销的通知按[危险操作确认与撤销](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#危险操作确认与撤销)区分通知展示时间与业务允许的撤销期限，避免把短时提示作为唯一入口。

## 4. Boundary

- Toaster 不持有业务事件去重、重试、权限或数据请求；
- toast width、position、duration、max visible count 属于组件/产品 Owner，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
