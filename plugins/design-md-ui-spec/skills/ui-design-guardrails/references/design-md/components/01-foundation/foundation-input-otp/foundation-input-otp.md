---
component_id: foundation-input-otp
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# InputOTP / 验证码输入

## 1. 定位

基础分段验证码输入 Primitive，负责多个字符槽位的输入、焦点移动与基础状态。验证码校验、发送、过期和提交逻辑由业务 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder / disabled | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #E11919 |
| Slot gap | `space.2` | 8px |
| Radius | `radius.12` | 12px |

## 3. States

`default / active-slot / focus-visible / disabled / invalid`

- 当前输入槽位使用 blue.2 表达 focus；
- Invalid 使用 red.1，并通过错误文本或可访问描述补充含义；
- 焦点移动不得导致整组布局跳动。

## 4. Boundary

- 不持有验证码发送、倒计时、校验或业务提交；
- 不把单个 slot 的临时几何提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-placeholder / border / application-accent / danger` 等旧 alias。
