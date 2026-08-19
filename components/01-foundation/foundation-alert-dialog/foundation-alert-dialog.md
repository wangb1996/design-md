---
component_id: foundation-alert-dialog
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# AlertDialog / 确认弹窗

## 1. 定位

基础阻断式确认 Overlay Primitive，用于需要用户明确确认或取消才能继续的高风险/不可逆动作。它负责焦点陷阱、Title / Description / Actions、关闭与焦点回归；具体风险文案和业务执行由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Description | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Danger action reference | `color.red.1` | #F23030 |
| Padding / section gap | `space.4` | 16px |
| Action gap | `space.2` | 8px |
| Radius | `radius.20` | 20px |

Overlay scrim 由本组件以 `color.neutral.fg.4` 的透明混合派生，不建立 `overlay` Token。

## 3. Local Geometry / A11y

```text
default max width = 480px
```

- 打开后焦点进入 Dialog；关闭后回到触发元素；
- Confirm / Cancel 文案必须说明真实动作；
- 高风险确认不得只靠 red.1 表达危险性；
- Escape / 外部点击是否允许关闭由具体风险合同显式决定。

## 4. Boundary

- AlertDialog 不持有业务风险判断、权限或实际提交；
- 宽度属于组件 Owner，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
