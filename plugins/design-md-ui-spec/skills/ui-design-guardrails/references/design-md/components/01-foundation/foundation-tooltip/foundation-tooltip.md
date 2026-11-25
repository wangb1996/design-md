---
component_id: foundation-tooltip
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Tooltip / 气泡文字提示

> Normative / 2026-11-25。视觉来源：[Figma 445:2514 / 气泡](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=445-2514)，位于「图标」页。该组件为短文本 Tooltip 的正式视觉来源，不是图标资源本身，也不是交互型 Popover。复用已有 foundation-tooltip Owner，不新增同义组件目录。

## 1. 定位及边界

Tooltip 在 hover / keyboard focus 时补充控件名称、含义或简短说明，不承载选择、表单、确认、必须操作的焦点元素或业务数据状态。点击打开且含操作控件的非模态浮层仍由 Foundation Popover 或其业务 Owner 负责；Dialog / Popover 的 20px Radius 不适用于本气泡。

## 2. Figma 方向变体（4/4）

| 方向（箭头指向） | Component ID | 箭头 Vector ID | 气泡 Body 参考尺寸 | 通常相对 Trigger 的位置 |
| --- | --- | --- | --- | --- |
| 下（默认） | 445:2513 | 445:2511 | 52×40px | 上方 |
| 上 | 445:2515 | 445:2517 | 84×40px | 下方 |
| 左 | 445:2518 | 445:2520 | 84×40px | 右方 |
| 右 | 445:2521 | 445:2523 | 84×40px | 左方 |

Figma 属性 `方向` = `下 / 上 / 左 / 右`，默认 `下`。这里的方向是**箭头所在边与指向**，与许多定位库的 side（气泡所在方位）相反，不得直接同名映射。四个变体仅方向不同，不是 Default/Hover/Pressed 四种状态。画板「提示」「提示内容」为演示文本，52/84px 为随文字 HUG 的示例宽度，并非强制固定宽。

## 3. Anatomy / Geometry

```text
FoundationTooltip / Bubble body
  Horizontal Auto Layout / horizontal HUG / vertical HUG
  radius = 12px; padding = 10px on all sides; itemSpacing = 10px
  Text: 14/20px, theme primary foreground, content-driven width
  Arrow: 12×12px right-triangle VECTOR, ABSOLUTE, centered on corresponding edge
  clipsContent = false; no visible stroke
```

- 正文单行高 20px，四边 10px Padding，故单行 Body 高 40px。箭头绝对定位，不额外占据文字布局尺寸；为箭头留出碰撞空间。
- Arrow 实际向量路径为 `M 0 0 L 0 12 L 12 12 L 0 0 Z`，旋转/翻转后形成约 16.97px 底边、8.49px 外伸的三角形。以四个节点实际方向与边缘中心对齐为准，不画成整块旋转方形、字符三角或普通 Icon。Root 不裁切，箭头与 Body 接缝不应出现双重透明叠色或缝隙。
- 参考图的 124×260px、R5、紫色边框属于 Component Set 编辑器外框，不属于任何运行时气泡。
- 长文允许按调用方 max-width 与视口可用空间换行，保持 14/20px、10px Padding、箭头正确锚定；源未规定固定 max-width、延迟与 Trigger 间距，不擅自升为全局 Token。

## 4. Theme / Surface / Effect

| 视觉 | Figma 绑定与规则 |
| --- | --- |
| Body 和 Arrow | 两端 `VariableID:349:2171 / 349:2172`，0%→100% 线性渐变，Light #372916 @ 12% → #7F6D4A @ 16%；Dark #CFC2D9 @ 12% → #95599E @ 16% |
| Body 高光 | `S:75d348450b0f57587fe43dd1e069910433363955,` 按钮高光；+0.5px 和 -0.5px 两道 INNER_SHADOW，12px BACKGROUND_BLUR |
| Arrow | 同双端渐变，无独立 Effect Style，无 Stroke；按源方向变换，不额外叠加高光或外投影 |
| Text | `VariableID:15:185` 主文字；Light #1F1E1A / Dark #D7D5D8；14/20px，字重沿源文字样式 |
| Padding | 10px，绑定 `VariableID:18:32`；Radius 12px（源为字面值） |

共享色标与高光唯一值由 [交互表面](../../../06-基础通用规范/07-交互表面/交互表面.md) 和 Theme Owner 解析。气泡固定复用 **12%/16% 渐变 + 高光**，这只是常显表面配方，不代表气泡处于按钮 Pressed 状态。四个方向 Body 和 Arrow 共 8 个可见渐变均已核对两端绑定；Arrow 不继承 Body 高光。禁止回退到旧黑底白字/R8/12px 文字，禁止普通白底卡片、额外边框或随意外投影。Backdrop Blur 不支持或对比度不足时采用主题可读回退，由实际背景对比度验收，不伪称透明表面适合任意背景。

## 5. Runtime / A11y（规范运行时合同）

- Trigger 有独立可访问名称；Hover 和键盘 Focus 能显示提示，Escape/失焦/移出相应区域后关闭；Hover 内容遵循可悬停、可关闭、可持续阅读原则。
- 内容提供 `role="tooltip"`，Trigger 通过 `aria-describedby` 或等价关系关联；不抢占焦点、不制造模态遮罩。
- 优先使用调用方指定 side，发生视口碰撞时调整气泡位置并切换正确箭头变体；滚动、缩放、Portal 与主题同步，避免被父级 overflow 裁切。
- 无内容时不渲染气泡；不复制示例文本，不把普通控件名称当成必须依赖 Tooltip 的唯一说明。
- Figma 四个变体无 Prototype Reaction，未登记明确 Trigger、打开/关闭延迟、固定间距、max-width，亦未暴露 TEXT 或 SLOT Property。上述交互是现有 Tooltip Owner 的运行时合同，不代表源已有接线。生成器必须接入真实文字和 Trigger。

## 6. 验收

- [ ] 445:2514 的 4 个方向完整，箭头方向与定位 side 正确反向映射；绝对定位向量 12×12px，边缘居中，Root 不裁切。
- [ ] Body R12、10px 四边 Padding、14/20px 文字、单行 40px；宽度 HUG，不固定 52/84px。
- [ ] 12%/16% 双端渐变绑定 Body 与 Arrow；Body 保留精确高光/12px Backdrop Blur、Arrow 无独立高光；无可见 Stroke。
- [ ] Theme / Portal / Hover / Focus / Escape / 视口碰撞与 200% Zoom 实际验证；交互型 Popover 仍为独立 R20 Owner。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：foundation/tooltip](../../../references/visual-assets/foundation/tooltip/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。源组件集编辑器边界不属于运行时描边。
