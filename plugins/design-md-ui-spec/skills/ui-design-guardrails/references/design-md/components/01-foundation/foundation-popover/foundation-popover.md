---
component_id: foundation-popover
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Popover / 浮层

## 1. 定位

基础非模态交互 Overlay Primitive，用于承载与 Trigger 紧密相关的设置、选择或补充操作。Popover 负责 Trigger、Content、定位、碰撞处理、Escape / 外部点击关闭与焦点回归；业务内容和状态由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Padding | `space.3` | 12px |
| Internal gap | `space.2` | 8px |
| Radius | `radius.20` | 20px |

Popover 使用 20px Radius。Dropdown / Context Menu 等菜单型 Overlay 由各自组件 Owner 决定自己的 Radius，不继承 Popover Radius。

## 3. Local Geometry

```text
default content width = 320px
viewport edge clearance = 16px per side
```

宽度、side、align、offset 属于本组件或调用方的局部合同，不提升为 Foundation Token。

## 4. States & Interaction

至少覆盖：

```text
closed
open
focus-within
collision-adjusted
```

- Popover 不创建模态 scrim；
- Trigger 必须暴露 open / closed 状态；
- Escape 关闭并把焦点返回 Trigger；
- 外部点击按调用合同关闭；
- Content 中有交互控件时保持明确 Tab 顺序；
- 发生 viewport 碰撞时允许 side / align 调整，但不得让 Content 溢出可视区。

## 5. Accessibility

- Trigger 有可访问名称和 `aria-expanded` 或等价 open 状态；
- Content 与 Trigger 建立可识别关系；
- 关闭后的焦点回到原 Trigger；
- 不能只靠阴影或颜色说明 Popover 已打开；
- 200% zoom 下 Content、关闭路径和内部控件仍可访问。

## 6. Boundary

- Popover 不持有业务数据、权限或保存策略；
- 高风险确认使用 AlertDialog，不塞入普通 Popover；
- Advanced Filter 等上层能力若需要独立宽度，应由对应 Application Owner 登记；
- 禁止使用已删除的语义 alias 作为正式合同。

## 7. 验收

- [ ] Radius = 20px；
- [ ] 默认宽度 320px，且不会突破 viewport 边界；
- [ ] Escape / 外部关闭后焦点可恢复；
- [ ] 无模态 scrim；
- [ ] 200% zoom 可访问；
- [ ] 不依赖外部实现才能确定视觉与行为。
