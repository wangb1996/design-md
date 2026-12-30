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
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0063C8 |
| Padding | `space.4` | 16px |
| Section gap | `space.3` | 12px |
| Full-height radius | `radius.0` | 0px |

Overlay scrim 由 `color.neutral.fg.4` 的透明混合派生，不建立全局 `overlay` Token。

## 3. Local Geometry

默认 Drawer 是贴合 viewport 边缘的 **full-height side drawer**：

```text
height = 100%
edge-attached = true
border-radius = 0px
```

`side / width / max-size` 属于组件 Variant 或上层业务 Owner。Foundation 不登记统一业务宽度。

如果未来需要非 full-height 的 bottom sheet / floating sheet，必须注册独立 Variant 并明确其圆角和尺寸；不得反向改变 full-height Drawer 的 0px Radius。

## 4. Anatomy

```text
Drawer
├─ Overlay
└─ Content
   ├─ Header (optional)
   ├─ Body
   └─ Footer (optional)
```

未使用 Header / Footer 时不留空位。

## 5. Interaction & A11y

- 打开后焦点进入 Drawer；
- 关闭后焦点返回触发元素；
- 按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，默认点击遮罩关闭。明确指定的特殊关闭方式优先。Esc 依抽屉的键盘约定执行。
- Body 溢出时建立局部纵向滚动；
- Header / Footer 固定与否由具体 Drawer Owner 明确；
- Close Action 有明确可访问名称；
- 200% zoom 下核心内容、Close 与 Footer Actions 仍可达。

## 6. Boundary

- `ApplicationDetailDrawer` 的业务宽度范围由 Application Module Owner 持有，不属于 Foundation Token；Foundation 不复制具体数值；
- Drawer 不持有业务详情、保存、权限或来源恢复；
- Dialog / Popover 的 20px Radius 不适用于 full-height Drawer；
- 禁止使用已删除的语义 alias 作为正式合同。

## 7. 验收

- [ ] 默认 side Drawer = full-height；
- [ ] full-height Drawer Radius = 0px；
- [ ] Width 由具体上层 Owner 登记；
- [ ] Body 溢出有明确 Scroll Owner；
- [ ] 焦点打开/关闭可恢复；
- [ ] 200% zoom 可访问；
- [ ] 不依赖外部实现才能生成。
