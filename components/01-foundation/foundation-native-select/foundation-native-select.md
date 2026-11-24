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
| Placeholder / disabled | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #E11919 |
| Radius | `radius.12` | 12px |

## 3. Geometry / Chevron

NativeSelect 只保留原生 `<select>` 的交互和语义，不保留浏览器 / 操作系统的默认箭头皮肤：

```text
height(default)       = 32px
height(sm)            = 28px
appearance            = none（含 WebKit 等价声明）
chevron iconId        = chevron-down
chevron box           = 16 × 16px
chevron path @ 16px   = M4 6L8 10L12 6
chevron inline-end    = 8px
text safe area        = 至少 32px inline-end padding
chevron interaction   = pointer-events: none / aria-hidden=true
```

Chevron 使用正式 Lucide 资产作为惰性覆盖层；不得使用 Data URI 自绘箭头、字符、CSS 三角形或浏览器默认箭头。Figma `2015:386 / 2015:480 / 2015:562` 的 Select-like Trigger 以这一几何作为箭头校准。

## 4. States

`default / focus-visible / disabled / invalid`

- 浏览器原生 option 展开层不由本组件伪造第二套菜单皮肤；
- Focus 使用 `color.primary (#0071E3)`；
- Invalid 使用 `color.danger (#E11919)`，并提供可访问错误说明。

## 5. Boundary

- NativeSelect 不持有业务选项加载、权限、筛选或提交逻辑；
- 需要完全受控的自定义展开层时使用 Foundation Select，而不是覆盖原生菜单；
- 不依赖已删除的历史颜色 Token ID；
- 禁止使用已删除的语义 alias。

## 6. 验收

- [ ] 原生交互与 `<select>` 语义保留；
- [ ] `appearance: none` 移除系统默认箭头；
- [ ] 16×16px Lucide `chevron-down` 位于 inline-end 8px 且不截断文字；
- [ ] Default / Small 高度分别为 32 / 28px；
- [ ] Disabled / Invalid / Focus-visible 状态不会使 Chevron 错位或重复。
