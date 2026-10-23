---
component_id: foundation-toggle
system_layer: foundation
category: actions
spec_version: v2.0.0-draft
---

# Toggle / 切换按钮

## 定位

用于切换一个局部状态的基础按钮 Primitive。

## Foundation Token 映射

- Body：`font.size.14 (14px) / line.height.20 (20px)`；
- Surface：`color.neutral.bg.1 (#FFFFFF)`；
- Text：`color.neutral.fg.4 (#1F1E1A)`；
- Hover：`color.neutral.bg.3 (#F5F4F1)`；
- Border：`color.neutral.bg.5 (#DDDBD5)`；
- Pressed / Focus：`color.primary (#0071E3)`；
- Padding：`space.3 (12px)`；
- Content gap：`space.1 (4px)`；
- Radius：`radius.16 (16px)`。

## Local Geometry

默认高度 `32px`。Icon-only 为 `32 × 32px`。这些尺寸属于 Toggle Owner，不进入 Foundation Token。

## State / Interaction

状态：`default / hover / pressed / focus-visible / disabled`。

`aria-pressed` 或等价受控状态必须与视觉 Selected 一致。Disabled 不触发动作。Pressed 不能仅靠颜色表达，应保留形状、Icon 或状态属性可识别性。

## 禁止事项

禁止使用旧 `--ds-color-surface / text / border / application-accent`、`--ds-font-size-body` 等 alias，也不得依赖外部 UI 框架默认值。
