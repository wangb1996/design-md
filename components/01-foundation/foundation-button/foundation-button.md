---
component_id: foundation-button
system_layer: foundation
category: actions
spec_version: v2.0.0-draft
---

# Button / 按钮

## 1. 定位

基础动作 Primitive，负责按钮的排版、尺寸、圆角、基础 Variant 与状态。业务页面不得建立第二套按钮基础视觉；Application 级动作语义优先由 `system-button-application` 组合。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Weight | `font.weight.regular` | 400 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / disabled | `color.neutral.fg.2` | #696865 |
| Neutral hover | `color.neutral.fg.4` 6% mix | shared neutral interaction |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Primary / Focus | `color.primary` | #0071E3 |
| Danger | `color.danger` | #E11919 |
| Horizontal padding | Owner-local | 10px |
| Icon / label gap | Owner-local | 2px |
| Radius | `radius.12` | 12px |

## 3. Size Variants

当前基础 Button 正式使用以下尺寸：

| `size` | Height / Size | 默认文字/图标 |
| --- | ---: | --- |
| `xs` | 24px | 12px line-height 16px / 12px icon |
| `sm` | 28px | compact text / 14px icon |
| `default` | 32px | 14 / 20px / 16px icon |
| `lg` | 36px | 14 / 20px / 16px icon |
| `icon-xs` | 24×24px | 12px icon |
| `icon-sm` | 28×28px | compact icon |
| `icon` | 32×32px | 16px icon |
| `icon-lg` | 36×36px | 16px icon |

规则：

- 默认 horizontal padding = 10px；
- 默认 Icon / Label gap = 2px；
- 有 inline-start / inline-end Icon 时，保留 10px 横向内边距；不得擅自收紧到 8px；
- 所有尺寸共用 `radius.12 (12px)`，不再以 `radius.16` 作为当前 Button 标准；
- 尺寸变体只改变局部 Geometry，不改变动作意图。

## 4. Variants

基础视觉变体：

```text
default / secondary / destructive / ghost-primary / ghost / icon（以及经业务单独登记的 link）
```

- `default`：主要动作，使用 `#0071E3` 背景与白色文字；Hover `#157FEB`；Pressed `#006AD5`；Disabled 背景 `#569FE9`。
- `outline`：边框 + 当前 Surface，Hover 使用中性 Hover 面；
- `secondary`：白色背景、`#DBD9CE` 边框、主要文字；Hover 保持白色背景和边框、文字变为 `#0071E3`；Pressed 使用 15% Primary 背景与 `#157FEB` 边框。
- `ghost-primary`：透明背景与边框、Primary 文字；Hover 使用 6% Primary 背景，Pressed 使用 15% Primary 背景。\n- `ghost`：透明背景与边框、主要文字；Hover 使用 6% 主要文字背景，Pressed 使用 25% 主要文字背景。
- `destructive`：默认白色背景 + `#DBD9CE` 边框 + `#E11919` 文字；Hover 保留白色背景但边框变为 `#E11919`；Pressed 使用 10% Danger 背景与 Danger Border。
- `link`：Primary 文字，Hover 使用 underline。

Hover / selected / expanded 的交互面属于组件交互语义，不通过新增 Foundation Primitive 表达。

### 4.1 GAP Design Kit 实测状态（2026-11-23）

Figma `24:2110 / Button` 的当前标准预览为 32px 高、12px Radius，常规按钮的左右内边距各 10px、内部 Icon / Label 间距 2px，Icon 16px。示例包含两侧 Icon 插槽；是否展示由具体用例确定，不得因示例同时有两个图标而强制生成双图标。

Icon-only 使用 32×32px、12px Radius；Hover 使用主要文字 6% 背景，Pressed 使用主要文字 25% 背景。Figma 展示的“点击”是 Pressed 视觉状态，不自动等同持续 Selected。

本文件声明的其它尺寸（24/28/36px）属兼容规范，尚未在本次 Figma Button 页面验证，应在后续设计校准中复核。

## 5. States

```text
default / hover / active / focus-visible / disabled / aria-expanded / aria-invalid
```

- Focus-visible：使用 Primary Focus Border + 3px Focus Ring；
- Active：允许 1px 向下位移反馈，但不得改变按钮宽高；
- Disabled：阻止 pointer event，并保持可读的弱化状态；
- Invalid：使用 Danger Border + 3px Danger Ring；
- `aria-expanded` 的 selected 面必须与 Hover 区分；
- Icon-only 必须提供 `aria-label` 或 `aria-labelledby`。

## 6. Boundary

- Foundation Button 不持有业务权限、业务路由或数据状态；
- 页面不得复制第二套 Button Radius / Hover / Focus；
- `SystemButton` 可以把这些基础 Variant 映射为应用动作意图，但不能回写 Foundation Geometry；
- `SystemCreateButton` 的 Trigger 继续使用 Foundation `radius.12 (12px)`；其 16px 菜单卡片是独立 Overlay Surface，不得把按钮本体改成 `radius.16`；
- 不依赖已删除的历史颜色 Token ID；
- 不使用外部框架默认值补齐未登记 Geometry。

## 7. 验收

- [ ] Default height = 32px；
- [ ] `xs / sm / default / lg` = 24 / 28 / 32 / 36px；
- [ ] Icon-only 同步支持对应四档；
- [ ] Radius = 12px；
- [ ] Default padding = 10px，Icon/Label gap = 2px；
- [ ] Primary / Focus 使用 `color.primary (#0071E3)`；
- [ ] Destructive 使用 `color.danger (#E11919)`；
- [ ] Neutral Hover 不依赖旧 bg.3 固定色块；
- [ ] Focus / Invalid 有明确 Ring；
- [ ] 不存在历史颜色 Token 引用。
