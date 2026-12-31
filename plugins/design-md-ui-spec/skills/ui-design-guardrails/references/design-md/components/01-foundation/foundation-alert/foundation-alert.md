---
component_id: foundation-alert
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Alert / 提示框

## 1. 定位

基础内联反馈 Primitive，用于在当前内容流中表达 Info / Success / Warning / Danger 等提示。Alert 负责 Icon、Title、Description 与基础 tone；具体业务原因、恢复动作与严重级别由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Description | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Info | `color.primary` | #0063C8 |
| Success | `color.success` | #0DBE73 |
| Warning | `color.warning` | #FF7B00 |
| Danger | `color.danger` | #E11919 |
| Padding / gap | `space.3` | 12px |
| Radius | `radius.16` | 16px |

## 3. States / A11y

`info / success / warning / danger`

- Tone 必须同时通过图标/标题/文本语义表达，不能只依赖颜色；
- Alert 是否使用 `role="alert"` 取决于信息是否需要即时播报，普通静态提示不要滥用；
- 基础色只提供视觉值，业务严重级别映射由 Alert/调用方显式声明。

具体提示位置与操作范围见[断网与恢复时的界面反馈](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#断网与恢复时的界面反馈)。持续提示随状态在原位置更新，恢复后不重复保留相同原因的提示。

作为表单摘要时，按[长错误提示与表单错误摘要](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#长错误提示与表单错误摘要)展示标题与说明。表单负责组装定位入口、统计字段和更新焦点。

## 4. Boundary

- Alert 是内容流内反馈，不等于 Dialog / Toast / Sonner；
- 不持有业务错误恢复、权限或请求状态；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
