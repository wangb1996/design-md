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
| Surface (when visible) | Local Variant / Shared Interaction Surface | Primary Solid 或 Secondary/Ghost 透明渐变；不得默认强制 #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / disabled | `color.neutral.fg.2` | #696865 |
| Shared interaction surface | `06-基础通用规范/07-交互表面/交互表面.md` | Default / Hover / Pressed 两端渐变，高光由共享 Owner 持有 |
| Border Token (only when visible) | `color.neutral.bg.5` | #DBD9CE；Figma Secondary/Danger 等实际 `stroke.visible=false`，**不是常驻 1px Border** |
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
- `secondary`：仅绘制**可见的双色渐变层** + 高光，**不显示 1px 中性 Border**（Figma `stroke.visible=false`）；Figma 里额外存在的白色 SOLID 是 `visible=false`，不得当作不透明白色背景叠加。Default/Hover/Pressed 使用主题动态色标，随 Default / Hover / Pressed 增强；Hover / Pressed 使用 Primary 文字。旧版纯白无渐变/15% Primary 单色 Pressed 面已不是当前正式视觉。
- `ghost-primary`：默认透明、Primary 文字；Hover / Pressed 使用当前主题的低透明度双端渐变与按钮高光，不再用单色 6%/15% Primary 底。
- `ghost`：默认透明、主要文字；Hover / Pressed 使用同类主题渐变与按钮高光，不再用旧单色 6%/25% 中性底。
- `destructive`：保持 Danger **文字语义**和危险动作确认，Default / Hover 的 Stroke 在 Figma 为隐藏（不生成红色/中性 Outline）；使用中性渐变 + 高光，Pressed 是独立危险色双色标，见 4.2。
- `link`：Primary 文字，Hover 使用 underline。

Hover / selected / expanded 的交互面属于组件交互语义，不通过新增 Foundation Primitive 表达。

### 4.1 GAP Design Kit 实测状态（2026-11-23）

Figma `24:2110 / Button` 的当前标准预览为 32px 高、12px Radius，常规按钮的左右内边距各 10px、内部 Icon / Label 间距 2px，Icon 16px。示例包含两侧 Icon 插槽；是否展示由具体用例确定，不得因示例同时有两个图标而强制生成双图标。

Icon-only 使用 32×32px、12px Radius；新 Figma 默认 / Hover / Pressed 均使用主题渐变 + 按钮高光。Figma 的“点击”是 Pressed 视觉状态，不自动等同持续 Selected。

本文件声明的其它尺寸（24/28/36px）属兼容规范，尚未在本次 Figma Button 页面验证，应在后续设计校准中复核。

### 4.2 GAP Design Kit 状态及共享交互表面适配（2026-11-24 校准）

Figma `24:2110` 具有 21 个 Button 组件节点、32px 默认高度、12px 圆角、10px 水平 Padding、2px Icon/Label Gap。基础状态/尺寸由本 Owner 持有；**共享双色标与高光值**必须读取 `06-基础通用规范/07-交互表面/交互表面.md`，不要在本文件复制 Gradient Stop RGB 表或效果参数。

| Button Variant | Default | Hover | Pressed | Disabled |
| --- | --- | --- | --- | --- |
| Primary | `#0071E3` + 共享高光 | `#157FEB` + 高光 | `#006AD5` + 高光 | 主色弱化；不可激活 |
| Secondary | 共享 `default` 渐变 + 高光，Stroke 隐藏 | 共享 `hover` 渐变 + 高光，Stroke 隐藏 | 共享 `pressed` 渐变 + 高光，Stroke 隐藏 | 保持可识别形态，不执行交互 |
| Ghost / Ghost Primary | 透明且无高光 | 共享 `hover` 渐变 + 高光 | 共享 `pressed` 渐变 + 高光 | 不允许 Hover 或提交 |
| Icon-only | 共享 `default` 渐变 + 高光 | 共享 `hover` 渐变 + 高光 | 共享 `pressed` 渐变 + 高光 | Disabled 不可操作 |
| Destructive | 共享 `default` 渐变 + Danger 语义 | 共享 `hover` 渐变 + Danger 语义 | 独立危险渐变特例（下文） | 不响应操作 |

**Danger Pressed 局部例外**：Figma `89:3206` 的 Light 样例为 `#672010` @ 8% → `#710C0C` @ 16%。它不等于共享交互表面的 `pressed` 渐变；Dark 专属 Stop 尚未登记，保留可访问 Danger 文字/边框回退与 Spec Gap，不允许猜测新色值。

Figma 15 个渐变 Button 变体中 **13 个 Gradient Stop 未绑定最新变量**（参见共享 Owner 的 Node ID 清单）；规范生成仍按共享 Owner 的 Theme/State 动态解析。Figma `类型10 / 类型11` 等非语义化类型标签不被当作正式业务 `variant` 枚举。

### 4.3 本地焦点与危险动作

- `focus-visible`、`aria-invalid`、Disabled 和确认流程仍按 Button Owner 自己的 A11y/Action Contract 实现；Figma 本页没有覆盖全部键盘状态，不能声称已验收。
- `按钮高光` 的参数只从共享交互表面 Owner 读取。无 `backdrop-filter` / Reduced Transparency 时保留边框、真实聚焦指示与可读文字，不用视觉效果承担权限或结果状态。
- Dark Mode 的 Primary / Danger 文本小字有已知低对比度风险，须按照 Theme Owner 的对比度门禁验收，而不是因为 Button 本体用了高光就默认通过。

### 4.4 GAP Button 变体归一化及可见图层（2026-11-24，Normative）

Figma `24:2110 / Button` 的 21 个 Component 节点并非简单的 `Variant × State` 正交枚举；必须按**原节点 ID**进行规范化，不能把 Figma `类型10`、`类型11` 作为真实按钮种类。

| 规范按钮 | Default ID | Hover ID | Pressed ID | Disabled ID |
| --- | --- | --- | --- | --- |
| `default` 主要 | `24:2108` | `89:3038 / 类型10` | `89:3198 / 类型10` | `33:1220` |
| `secondary` 二级 | `24:2109` | `89:3049 / 类型11` | `89:3202 / 类型11` | `33:1168` |
| `destructive` 危险 | `33:1175` | `89:3071` | `89:3206` | Figma 未单独登记 |
| `ghost-primary` | `33:1385` | `89:3091` | `89:3210` | Figma 未单独登记 |
| `ghost` | `33:1363` | `89:3111` | `89:3214` | `33:1374` |
| `icon` | `33:1396` | `89:3126` | `89:3142` | Figma 未单独登记 |

Figma `状态=默认` 与 `状态=Default` 都归一为 default；`状态=移入` 为 hover；`状态=点击` 为 pressed。未登记 Figma 节点的 Disabled 形态不能被声称已经过视觉校准，但交互上仍必须禁止操作。

**图层渲染事实**：二级按钮 `24:2109 / 89:3049 / 89:3202` 以及危险和 Ghost 的渐变状态，Figma fills 包含不可见 `SOLID (visible=false)` + 可见 `GRADIENT_LINEAR`，并留有 **1px INSIDE Stroke 但 `visible=false`** 与 `按钮高光`。实际仅绘制可见渐变、高光与文本，**不绘制白色 Solid 或隐藏的 Stroke**；这是旧版生成结果“有边框/按钮颜色偏白”的修复关键。Primary 的可见 Surface 是纯蓝色，Ghost Default 无高光、接近透明；交互渐变 RGB 与 Alpha 的唯一值表由 `07-交互表面` 持有。

Figma `左边icon#33:0` 与 `右边icon#33:5` 两个布尔属性默认均为 true，两侧都是示例 `icon/下载`，且没有可复用的 Label Text Property。规范接口必须由业务显式提供 `label`、`leadingIcon?`、`trailingIcon?`，**默认不因为设计示例自动生成两个下载图标或“主要操作/次要操作”文字**。本仓库只做变体语义归一化，不直接修改 Figma 的类型命名。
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


### 2026-11-24 最终样式层级与状态颜色门禁

- **Primary**：单色 `#0071E3` / Hover `#157FEB` / Pressed `#006AD5` + 精确共享高光；主按钮极低透明度的 Stroke 不能因设了 `strokeWeight=1` 就画成可见线。
- **Secondary**：`24:2109` Default、`89:3049` Hover、`89:3202` Pressed 的 `strokes[0].visible=false`；只有双端半透明渐变 + 两道 `INNER_SHADOW` + `BACKGROUND_BLUR 12px`。**不得再加白底或中性 Outline**。Default 文本为主文字，Hover/Pressed 文本为 Primary。
- **Danger**：`33:1175` Default、`89:3071` Hover、`89:3206` Pressed 同样没有可见 Stroke；危险语义由文字与实际操作承担，Pressed 使用局部 Danger 渐变专例。
- **Ghost**：Default 近似透明（Figma 的可见 Solid opacity ≈0.0001），无高光；Hover/Pressed 仅绘制可见渐变与高光。
- **Disabled**：不激活，不把组件内演示下载图标复制到真实按钮；仍须有可辨识的文字/状态及业务权限。
- **全尺寸**：按 32px Figma Root、12px Radius、10px 左右 Padding、2px 内容 Gap 实现，`box-sizing:border-box`，不能因错误 Border 增加 2px 外径。准确 Gradient RGBA、内阴影与 CSS `backdrop-filter` 的参考实现均在 `07-交互表面`，这里不得再次定义另一份色标。
