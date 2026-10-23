---
component_id: foundation-button-group
system_layer: foundation
category: actions
spec_version: v2.0.0-draft
---

# ButtonGroup / 按钮组

## 定位

组织多个 Foundation Button 的紧凑动作组，只负责组合关系，不建立第二套按钮视觉。

## Foundation Token 映射

ButtonGroup 本身仅使用组合间距与边界：

- Group gap：`space.1 (4px)`；
- Divider/Border：`color.neutral.bg.5 (#DDDBD5)`；
- Focus：`color.primary (#0071E3)`；
- Font：`font.family.default`。

子按钮的字体、Padding、Radius、Primary/Danger 等全部由 `foundation-button` 持有，不在 ButtonGroup 重复登记。

## 组合与状态

支持 `default / disabled-child / mixed-intent / with-icon-button`。子按钮继续保持自身 Hover / Focus / Disabled 语义和可访问名称。

## 边界

- 不持有业务权限、命令执行或路由；
- 不通过组合层覆盖 Button Token；
- 禁止使用已删除的语义 alias 或外部实现作为生成事实源。
