---
component_id: foundation-sheet
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Sheet / 侧边面板

## 1. 定位

基础边缘模态面板 Primitive，负责 Overlay、Content、Header / Body / Footer、关闭与焦点管理。它通常从 viewport 边缘进入；业务内容、方向、宽高和动作由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0063C8 |
| Padding | `space.4` | 16px |
| Section gap | `space.3` | 12px |
| Radius reference | `radius.20` | 20px |

Overlay scrim 由 `color.neutral.fg.4` 的透明混合派生，不建立 `overlay` Token。

## 3. Local Geometry / A11y

- `side = top / right / bottom / left` 属于组件 Variant；
- width / height / max-size 由具体 Sheet Owner 明确；
- 贴合 viewport 边缘的一侧可以保持 0 Radius，其余暴露边使用 radius.20；
- 打开后焦点进入 Sheet，关闭后回到触发元素；
- Body 溢出时建立内部滚动。
- 用作带遮罩抽屉时按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，默认点击遮罩关闭。

## 4. Boundary

- Sheet 不持有业务数据、保存、权限或来源恢复；
- Application Detail Drawer 的业务宽度由其 Module Owner 持有，不能转成 Sheet/Foundation Token；Foundation 不复制具体数值；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
