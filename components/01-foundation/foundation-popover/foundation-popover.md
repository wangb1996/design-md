---
component_id: foundation-popover
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Popover / 浮层

## 1. 定位

基础非模态交互 Overlay Primitive，用于承载与 Trigger 紧密相关的设置、选择或补充操作。它负责 Trigger、Content、定位、碰撞处理、Escape / 外部点击关闭与焦点回归；业务内容和状态由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Padding | `space.3` | 12px |
| Internal gap | `space.2` | 8px |
| Radius | `radius.16` | 16px |

## 3. Local Geometry / A11y

```text
default content width = 320px
```

- Popover 不创建模态 scrim；
- Trigger 必须暴露 open 状态；
- Escape / 外部点击关闭后焦点回到 Trigger；
- Content 可包含真实交互控件，但应保持明确 Tab 顺序。

## 4. Boundary

- Popover 不持有业务数据、权限或保存策略；
- 宽度、side、align、offset 属于组件/调用合同，不提升为 Foundation Token；
- 高风险确认应使用 AlertDialog，不塞入普通 Popover；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
