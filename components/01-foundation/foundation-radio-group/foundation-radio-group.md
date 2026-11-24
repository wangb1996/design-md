---
component_id: foundation-radio-group
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# RadioGroup / 单选组

## 1. 定位

基础单选集合 Primitive，负责单项互斥选择、键盘方向导航、focus 与 disabled 状态。业务选项来源、默认值和提交逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Disabled / secondary | `color.neutral.fg.2` | #696865 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Checked / focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #E11919 |
| Item gap | `space.2` | 8px |
| Group gap | `space.3` | 12px |

## 3. Local Geometry

```text
radio control size = 16 × 16px
```

圆形外观由等宽高几何自然形成，不新增角色型 Radius Token。

## 4. States / A11y

`unchecked / checked / focus-visible / disabled / invalid`

- Checked 与 Focus 使用 `color.primary (#0071E3)`；
- 互斥关系必须通过 RadioGroup 原生/ARIA 语义表达；
- Invalid 使用 `color.danger (#E11919)`，并配合错误说明；
- 键盘方向键在组内移动选择，不把焦点行为交给业务页面重写。

### 4.1 Figma 单选状态（2026-11-23）

Figma `252:520 / icon-单选`：16×16px 的 Default、Hover、Checked、Disabled Default、Disabled Checked 五个图标变体；`252:579 / 表单-单选` 以 `16px Icon + 8px Gap + 文本` 组合成 20px 行高。互斥、箭头键导航、必填和 Disabled 仍遵循本 Owner A11y 合同，静态变体不是业务状态机。

## 5. Boundary

- RadioGroup 不持有业务数据加载、权限、提交或校验规则；
- 业务页面只提供选项、值与变化回调；
- 不依赖已删除的历史颜色 Token ID；
- 禁止使用已删除的语义 alias。
