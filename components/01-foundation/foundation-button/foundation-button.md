---
component_id: foundation-button
system_layer: foundation
category: actions
spec_version: v2.0.0-draft
---

# Button / 按钮

## 1. 定位

基础动作 Primitive，负责按钮的排版、间距、圆角、基础 Variant 与状态。业务页面不得建立第二套按钮基础视觉；Application 级动作语义优先由 `system-button-application` 组合。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Weight | `font.weight.regular` | 400 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Muted / disabled | `color.neutral.fg.2` | #878682 |
| Hover neutral | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Primary / Focus | `color.blue.2` | #0071E3 |
| Danger | `color.red.1` | #F23030 |
| Horizontal padding | `space.3` | 12px |
| Icon / label gap | `space.1` | 4px |
| Radius | `radius.16` | 16px |

## 3. Local Geometry

```text
default height = 32px
icon-only size = 32 × 32px
focus outline  = 2px
```

其它尺寸 Variant 必须在本组件中显式登记后才能使用；不得以外部框架默认尺寸作为事实源。

## 4. Variants / States

支持基础动作语义：`primary / secondary / outline / ghost / destructive / link`。

状态：`default / hover / active / focus-visible / disabled / aria-expanded / aria-invalid`。

- Primary：blue.2 Surface + bg.1 Text；
- Secondary / Outline：bg.1 Surface + bg.5 Border + fg.4 Text；
- Ghost：透明 Surface，Hover 使用 bg.3；
- Destructive：red.1；
- Link：blue.2 Text；
- Focus-visible：2px blue.2 outline。

## 5. A11y / Boundary

- disabled 不触发动作；
- icon-only 必须有 `aria-label` 或 `aria-labelledby`；
- Hover / Focus 不改变控件几何；
- Foundation Button 不持有业务权限、业务路由或数据状态；
- 禁止使用已删除的 `--ds-color-surface / text / border / application-accent / on-accent / danger` 等旧 alias。
