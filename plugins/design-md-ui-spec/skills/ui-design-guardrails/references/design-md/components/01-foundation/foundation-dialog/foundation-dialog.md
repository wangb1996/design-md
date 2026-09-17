---
component_id: foundation-dialog
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Dialog / 弹窗

## 1. 定位

基础模态 Overlay Primitive，负责 Overlay、Content、Header、Body、Footer、关闭入口、焦点陷阱与焦点回归。表单字段、业务动作、保存逻辑和尺寸 Variant 由上层 Dialog Owner 明确。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Padding | `space.4` | 16px |
| Section gap | `space.3` | 12px |
| Radius | `radius.20` | 20px |

Overlay scrim 由 `color.neutral.fg.4` 的透明混合派生，不建立 `overlay` Token。

## 3. Local Geometry / A11y

```text
default max width = 560px
```

- 打开后焦点进入 Dialog，关闭后回到触发元素；
- Title 必须提供可访问名称；Description 按需关联；
- Escape / 外部点击关闭策略由具体上层合同明确；
- Content 溢出时建立明确内部滚动，不让固定操作区遮挡内容。

## 4. Boundary

- Dialog 不持有业务表单、保存、权限或错误处理；
- `ApplicationFormDialog` 等上层 Module 可以登记 720 / 960px 等业务尺寸；Foundation Dialog 不把这些尺寸提升为全局 Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
