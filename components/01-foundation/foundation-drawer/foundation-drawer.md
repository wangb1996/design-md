---
component_id: foundation-drawer
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Drawer / 抽屉

## 1. 定位

基础边缘抽屉 Overlay Primitive，负责 Overlay、Content、Header / Body / Footer、关闭、焦点管理与边缘进入/退出。业务内容、方向、宽高和固定操作区由上层 Drawer Owner 明确。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Padding | `space.4` | 16px |
| Section gap | `space.3` | 12px |
| Radius | `radius.20` | 20px |

Overlay scrim 由 `color.neutral.fg.4` 的透明混合派生，不建立全局 `overlay` Token。

## 3. Local Geometry / A11y

Drawer 的 `side / width / height / max-size` 属于组件 Variant 或上层业务 Owner。Foundation 不登记统一业务宽度。

- 打开后焦点进入 Drawer，关闭后回到触发元素；
- Body 溢出时局部滚动；
- Header / Footer 固定与否由具体 Drawer 合同明确；
- 200% 缩放下核心内容与关闭入口必须可达。

## 4. Boundary

- `ApplicationDetailDrawer` 的 680px 是 Application Module Owner 的业务几何，不属于 Foundation Token；
- Drawer 不持有业务详情、保存、权限或来源恢复；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
