---
component_id: foundation-toggle-group
system_layer: foundation
category: actions
spec_version: v2.0.0-draft
---

# ToggleGroup / 切换组

## 定位

组织多个 Toggle 形成单选或多选切换组。只负责组合、选择关系和键盘导航，不复制 Toggle 视觉。

## Foundation Token 映射

- Group gap：`space.1 (4px)`；
- Divider / Border：`color.neutral.bg.5 (#DBD9CE)`；
- Selected / Focus：`color.primary (#0063C8)`；
- Font：`font.family.default`。

子项字体、Padding、Radius、Hover 等由 `foundation-toggle` 持有。

## Interaction

支持单选或多选受控状态；Selected 必须与 `aria-pressed` / group selection semantics 一致；禁用子项不触发；键盘可达。

## 禁止事项

禁止通过 Group 重定义 Toggle Token，禁止使用已删除语义 alias 或外部实现作为生成事实源。
