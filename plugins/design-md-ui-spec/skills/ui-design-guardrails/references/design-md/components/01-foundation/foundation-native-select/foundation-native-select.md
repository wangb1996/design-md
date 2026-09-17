---
component_id: foundation-native-select
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# NativeSelect / 原生选择器

## 1. 定位

基础原生选择控件 Primitive，保留浏览器原生 select 交互与可访问语义，同时统一文本、边框、圆角与 focus 视觉。业务选项来源与提交逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder / disabled | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #D93025 |
| Radius | `radius.12` | 12px |

## 3. States

`default / focus-visible / disabled / invalid`

- 浏览器原生 option 展开层不由本组件伪造第二套菜单皮肤；
- Focus 使用 `color.primary (#0071E3)`；
- Invalid 使用 `color.danger (#D93025)`，并提供可访问错误说明。

## 4. Boundary

- NativeSelect 不持有业务选项加载、权限、筛选或提交逻辑；
- 需要完全受控的自定义展开层时使用 Foundation Select，而不是覆盖原生菜单；
- 不依赖 `color.blue.2 / color.red.1` 等历史 Token ID；
- 禁止使用已删除的语义 alias。
