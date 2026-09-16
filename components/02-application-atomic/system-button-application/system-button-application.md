---
component_id: system-button-application
system_layer: application-atomic
category: button-color-system
spec_version: v2.0.0-draft
---

# 应用语义按钮 / SystemButton

## 1. 定位

SystemButton 是 Foundation Button 之上的应用动作语义适配器，负责把 `Primary / Secondary / Quiet / Icon / Link / Destructive` 等应用动作意图映射到基础 Button Variant，并补充 Loading / Disabled / Focus 等应用状态。

它不得建立第二套 Button Geometry。

## 2. Props

- `intent: 'primary' | 'secondary' | 'quiet' | 'icon' | 'link' | 'destructive'`
- `size: 'default' | 'compact' | 'icon'`
- `loading?: boolean`
- `disabled?: boolean`
- 其余标准 Button 属性透传

## 3. Foundation / Button 映射

| 语义 | 当前合同 | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / disabled | `color.neutral.fg.2` | #6E6C64 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Primary / Focus | `color.primary` | #0071E3 |
| Destructive | `color.danger` | #D93025 |
| Horizontal padding | Foundation Button default | 12px |
| Icon / label gap | Foundation Button default | 4px |
| Radius | Foundation Button | 12px |
| Weight | `font.weight.regular` | 400 |

Neutral Hover 继承 Foundation Button 的正文色 6% 交互混合面，不再把旧 `bg.3` 固定色块当作 Button Hover Token。

## 4. Size Mapping

SystemButton 不重新定义尺寸，只映射到 Foundation Button：

```text
default -> Button default = 32px
compact -> Button sm      = 28px
icon    -> Button icon    = 32 × 32px
```

业务确需 24px / 36px Button 时，直接使用 Foundation Button 已登记的 `xs / lg / icon-xs / icon-lg` 或由本组件显式扩展映射；不得临时写局部高度。

## 5. Intent 映射

### Primary

```text
Foundation Button variant = default
background                 = color.primary (#0071E3)
text                       = on-primary / white
```

### Secondary

```text
Foundation Button variant = outline / secondary by context
text                       = color.neutral.fg.4 (#1F1E1A)
border                     = color.neutral.bg.5 (#DDDBD5) when outline
hover                      = neutral interaction surface
```

### Quiet / Icon

映射 Foundation Button `ghost`。默认透明，无强调 Surface；Hover 使用统一中性交互面。

### Link

映射 Foundation Button `link`，文字使用 `color.primary (#0071E3)`。

### Destructive

映射 Foundation Button `destructive`，使用 `color.danger (#D93025)` 与低强度 Danger Surface。不得在页面内再发明第二套危险按钮样式。

## 6. State

- Loading 与 Disabled 阻止交互；Loading 设置 `aria-busy="true"`；
- Focus-visible 继承 Foundation Button 的 Primary Border + 3px Ring；
- Invalid / destructive focus 使用 Danger Ring；
- Disabled 保留可识别状态，不允许只通过极低对比文字表达；
- Icon-only 必须提供 `aria-label` 或 `aria-labelledby`；
- Hover / Active 不改变控件宽高；
- Active 可以继承基础 Button 1px 位移反馈。

## 7. Boundary

- 页面决定动作位置、主次和权限，不重建 Button 视觉体系；
- `Primary` 一般对应当前区域唯一最高优先级动作；
- SystemButton 只做语义映射，不覆盖 Foundation Button 的 Radius / Size / Focus 基础合同；
- 不依赖 `color.blue.2 / color.red.1` 等历史 Token ID；
- 不使用未登记的第二套 `--application-* / --ui-*` Button Geometry。

## 8. 验收

- [ ] Default = 32px；Compact = 28px；Icon = 32×32px；
- [ ] Radius = 12px；
- [ ] Padding / Gap 继承 Foundation Button；
- [ ] Primary 使用 `color.primary (#0071E3)`；
- [ ] Destructive 使用 `color.danger (#D93025)`；
- [ ] Neutral Hover 与 Foundation Button 一致；
- [ ] Focus-visible 与 Foundation Button 一致；
- [ ] 不存在历史颜色 Token 引用。
