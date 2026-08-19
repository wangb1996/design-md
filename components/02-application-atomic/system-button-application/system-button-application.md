---
component_id: system-button-application
system_layer: application-atomic
category: button-color-system
spec_version: v2.0.0-draft
---

# 应用语义按钮 / SystemButton

## 1. 定位

SystemButton 是 Foundation Button 之上的应用动作语义适配器，负责 Primary / Secondary / Quiet / Icon / Link / Destructive 的视觉意图以及 Loading / Disabled / Focus 状态。

## 2. Props

- `intent: 'primary' | 'secondary' | 'quiet' | 'icon' | 'link' | 'destructive'`
- `size: 'default' | 'compact' | 'icon'`
- `loading?: boolean`
- `disabled?: boolean`
- 其余标准 Button 属性透传

## 3. Foundation Token 映射

基础几何：

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #282722 |
| Muted / disabled text | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover neutral | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Primary / Focus | `color.blue.2` | #0071E3 |
| Destructive | `color.red.1` | #F23030 |
| Horizontal padding | `space.3` | 12px |
| Icon / label gap | `space.1` | 4px |
| Radius | `radius.16` | 16px |
| Weight | `font.weight.regular` | 400 |

## 4. Local Geometry

```text
standard control height = 32px
icon-only control       = 32 × 32px
focus outline           = 2px
```

这些值属于 SystemButton / Foundation Button 局部合同，不进入 Foundation Token。

## 5. Intent 映射

### Primary

```text
background = color.blue.2 (#0071E3)
text       = color.neutral.bg.1 (#FFFFFF)
border     = color.blue.2 (#0071E3)
```

### Secondary

```text
background = color.neutral.bg.1 (#FFFFFF)
text       = color.neutral.fg.4 (#282722)
border     = color.neutral.bg.5 (#DAD9D3)
hover      = color.neutral.bg.3 (#F2F2EF)
```

### Quiet / Icon

默认透明/无强调 Surface；Hover 使用 `color.neutral.bg.3 (#F2F2EF)`，文字使用 `color.neutral.fg.4 (#282722)`。

### Link

文字使用 `color.blue.2 (#0071E3)`，不创建独立高饱和 Surface。

### Destructive

边界/文字或主要危险动作 Surface 使用 `color.red.1 (#F23030)`；具体实心或描边形态由调用场景选择已登记 intent，不允许页面发明第二套危险按钮样式。

## 6. State

- Loading 与 Disabled 阻止交互；Loading 设置 `aria-busy="true"`；
- Focus-visible 使用 2px `color.blue.2 (#0071E3)` outline；
- Disabled 使用弱化中性色，不允许仅通过 opacity 使文字低于可读程度；
- Icon-only 必须提供 `aria-label` 或 `aria-labelledby`；
- Hover 不改变控件尺寸。

## 7. 边界

- 页面决定动作位置、主次和权限，不重建 Button 视觉体系；
- `Primary` 一般对应当前区域唯一最高优先级动作；
- 不使用 `--application-* / --ui-* / application-default-*`；
- 不依赖外部框架默认 Button 样式。

## 8. 验收

- [ ] Control height 32px；
- [ ] Padding 12px，Icon/Label gap 4px；
- [ ] Radius 16px；
- [ ] Primary 使用 blue.2 + white；
- [ ] Secondary/Quiet Hover 使用中性 bg.3；
- [ ] Destructive 使用 red.1；
- [ ] Focus-visible 清晰；
- [ ] 不存在历史 Application Token alias。
