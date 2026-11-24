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
| Neutral interaction gradient | Button-local state values + Theme Owner | Two-stop Default 4/6%, Hover 8/10%, Pressed 12/16% |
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
- `outline`：仅为兼容 API，不是新版 Figma 单独登记的按钮 Variant；视觉复用已登记的 `secondary`，业务若需独立 Outline 必须另登记。
- `secondary`：主题 Content Surface + 中性线条 Border + 两端低透明线性渐变，随 Default / Hover / Pressed 增强；Hover / Pressed 使用 Primary 文字。旧版纯白无渐变/15% Primary 单色 Pressed 面已不是当前正式视觉。
- `ghost-primary`：默认透明、Primary 文字；Hover / Pressed 使用当前主题的低透明度双端渐变与按钮高光，不再用单色 6%/15% Primary 底。
- `ghost`：默认透明、主要文字；Hover / Pressed 使用同类主题渐变与按钮高光，不再用旧单色 6%/25% 中性底。
- `destructive`：保持 Danger 文字/边框语义和危险动作确认；Default / Hover 使用主题中性渐变 + 按钮高光；Pressed 使用独立的危险色双端渐变专例，见 4.2。
- `link`：Primary 文字，Hover 使用 underline。

Hover / selected / expanded 的交互面属于组件交互语义，不通过新增 Foundation Primitive 表达。

### 4.1 GAP Design Kit 实测状态（2026-11-23）

Figma `24:2110 / Button` 的当前标准预览为 32px 高、12px Radius，常规按钮的左右内边距各 10px、内部 Icon / Label 间距 2px，Icon 16px。示例包含两侧 Icon 插槽；是否展示由具体用例确定，不得因示例同时有两个图标而强制生成双图标。

Icon-only 使用 32×32px、12px Radius；新 Figma 默认 / Hover / Pressed 均使用主题渐变 + 按钮高光。Figma 的“点击”是 Pressed 视觉状态，不自动等同持续 Selected。

本文件声明的其它尺寸（24/28/36px）属兼容规范，尚未在本次 Figma Button 页面验证，应在后续设计校准中复核。

### 4.2 GAP Design Kit 渐变与高光更新（2026-11-24）

Figma `24:2110 / Button` 依然有 21 个组件节点；默认 32px 高、Radius 12px、水平 Padding 10px、Icon/Label Gap 2px 不变。此次变化是**表面/状态与效果**，不影响动作语义，也不把六个渐变色标升级为全局 Foundation Color Primitive。

| 类型 | Default | Hover | Pressed |
| --- | --- | --- | --- |
| Primary | 纯蓝 `#0071E3` + Button Highlight | `#157FEB` + Highlight | `#006AD5` + Highlight |
| Secondary | Theme Surface + 中性渐变 4/6% + Highlight | 8/10% + Highlight | 12/16% + Highlight |
| Ghost / Ghost Primary | 透明底，无高光 | 8/10% 渐变 + Highlight | 12/16% 渐变 + Highlight |
| Icon-only | 4/6% 渐变 + Highlight | 8/10% 渐变 + Highlight | 12/16% 渐变 + Highlight |
| Destructive | 中性 4/6% 渐变 + Danger Text/Border | 中性 8/10% + Danger Text/Border | 危险色专用 8/16% 渐变，保留 Danger 语义 |

六个新 Figma 变量：`按钮背景/按钮默认1/2`、`按钮背景/按钮hover1/2`、`按钮背景/按钮点击1/2`。**每个 Stop 的颜色和 Alpha 必须随当前 Theme 和状态切换**：

| State | Light 0% Stop → 100% Stop | Dark 0% Stop → 100% Stop |
| --- | --- | --- |
| Default | `#372916` 4% → `#7F6D4A` 6% | `#CFC2D9` 4% → `#95599E` 6% |
| Hover | `#372916` 8% → `#7F6D4A` 10% | `#CFC2D9` 8% → `#95599E` 10% |
| Pressed | `#372916` 12% → `#7F6D4A` 16% | `#CFC2D9` 12% → `#95599E` 16% |

Figma 线性渐变采用两个 Stop（0% / 100%）、`blendMode=NORMAL`、标准 Identity Transform；实现应保证可复现，不得混用 CSS 单色背景替代梯度。上述基准是 Button Owner-local，不影响 Table、Select、Tag 等组件的交互面。Disabled Ghost / Secondary 的展示节点仍可能保留 4/6% 低强度渐变与高光，但必须屏蔽激活事件与 Hover 状态。

**Danger Pressed 特例**：Figma `89:3206` 使用 `#672010` 8% → `#710C0C` 16% 的危险色渐变，不是通用中性 12/16% Stop；Dark Mode 专属危险 Stop 尚未确认，不能编造色值。未完成深色标定前使用可读 Danger 文本/边框的保底形态，并登记 Spec Gap。

### 4.3 按钮高光 / Button Highlight

新增 Figma Effect Style `按钮高光`，由两道约 0.5px 内阴影（横向位移 +0.5px / -0.5px，其中一侧线条色引用应用 Border Alias）以及 12px `BACKGROUND_BLUR` 组成。不是外部 Drop Shadow，不改变按钮宽高或点击区域；在不支持模糊或用户选择减少透明度时应保留可读表面、轮廓和 Focus。

在本次核对的 Figma 21 个节点中：Primary、Secondary、Danger、Icon-only 的有表面状态使用该效果；Ghost / Ghost Primary 的纯透明 Default 不使用高光，Hover 与 Pressed 使用。Figma 展示中部分 Secondary / Ghost 的 Gradient Stop **仍为直接 RGBA，未绑定新增的六个变量**，这是设计源的绑定缺口；规范生成必须按 Theme Owner 的 Light/Dark 映射正确解析 Stop，不能硬编码只支持 Light 的 RGBA。

Theme 切换、两端色标和缺失 Dark Danger 视觉值的处理参见 `06-基础通用规范/06-主题适配/主题适配.md`。当前 Figma 的 `类型10` / `类型11` 等命名仍需在设计源治理，不能误当成业务公开 Variant。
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
- [ ] Secondary / Ghost / Icon 的渐变 Default、Hover、Pressed 根据当前 Theme 解析，不复用旧纯色 Hover；
- [ ] Primary 保持蓝色单色面 + Button Highlight；Ghost Default 保持透明且无高光；
- [ ] Danger Pressed 的 8/16% 专例未被覆盖为普通 12/16% 中性渐变；
- [ ] Focus / Invalid 有明确 Ring；
- [ ] 不存在历史颜色 Token 引用。
