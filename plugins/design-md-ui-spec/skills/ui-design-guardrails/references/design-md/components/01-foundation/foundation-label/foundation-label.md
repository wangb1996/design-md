---
component_id: foundation-label
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Label / 标签

## 1. 定位

基础表单标签 Primitive，用于为 Input、Select、Checkbox 等控件提供稳定可访问名称。Label 负责文字层级与关联关系，不持有字段校验或业务状态。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Weight | `font.weight.medium` | 500 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Disabled / secondary | `color.neutral.fg.2` | #696865 |
| Required / error cue | `color.danger` | #E11919 |
| Required indicator gap | Owner-local | 2px |

## 3. States / A11y

`default / disabled / required`

- Label 必须通过 `for` / `id` 或等价语义与目标控件建立关系；
- disabled 使用 fg.2；
- Required 标记必须位于字段名称后，使用 `color.danger (#E11919)`；通常使用“*”，与字段名称保持 2px 间距（Figma `179:288`）；
- 不把整个 Label 染红；真实 required 状态仍必须由 `required / aria-required` 或框架等价语义表达，不能只靠红色标记；
- Label 不创建 Surface、Border 或 Focus 外框。

## 4. Boundary

- Label 不持有业务校验、提交、帮助文本或错误信息；
- Field 负责 Label、Control、Description、Error Message 的组合关系；
- 禁止使用已删除的 `--ds-color-text / text-placeholder / danger` 等旧 alias。


## GAP Design Kit Required State（2026-11-23）

`179:288` Required 文字为 14/20px，星号为 `#E11919`，Gap = 2px；`179:290` Optional 星号不可见，标签仍保留业务可访问名称。Figma Label 颜色为 `#696865`，与信息展示型详情字段的标签不应混为同一个语义。
