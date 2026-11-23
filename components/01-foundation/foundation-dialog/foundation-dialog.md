---
component_id: foundation-dialog
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Dialog / 弹窗

## 1. 定位

基础模态 Overlay Primitive，负责 Overlay、Content、Header、Body、Footer、关闭入口、焦点陷阱与焦点回归。表单字段、业务动作、保存逻辑和尺寸 Variant 由上层 Dialog Owner 明确。所有**新建**业务操作必须采用视口居中的模态 Dialog，不能以 Drawer、独立页面或 Popover 替代。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Padding | `space.4` | 16px |
| Section gap | `space.3` | 12px |
| Radius | `radius.20` | 20px |

Overlay scrim 由 `color.neutral.fg.4` 的透明混合派生，不建立 `overlay` Token。

## 3. Local Geometry / A11y

```text
generic dialog reference width = 680px (non-create default / notice)
create dialog width = 680–1280px (design target)
create dialog height = 540px–80vh (design target)
create dialog placement = exact horizontal + vertical viewport center
```

- 新建 Dialog 在可用视口允许时保持宽度 680–1280px、高度 540px 至视口高度 80%；Shell 必须相对有效 viewport 水平、垂直完全居中，不使用固定 Top Offset；
- 小视口或 200% zoom 下以可用宽高为上限并保留安全边距；当 80vh 小于 540px 时允许低于设计下限，不强制撑出屏幕；
- 新建 Dialog 的 Header / Body / Footer 分区稳定，正文单独滚动，主操作固定可见；
- 打开后焦点进入 Dialog，关闭后回到触发元素；
- Title 必须提供可访问名称；Dialog Header 默认不渲染 Description / Subtitle / Summary，只有上层业务明确提供时才按可访问关系关联；
- Escape / 外部点击关闭策略由具体上层合同明确；
- Content 溢出时建立明确内部滚动，不让固定操作区遮挡内容。

### 3.1 GAP Design Kit Dialog（2026-11-23）

Figma `188:686 / 弹窗` 含普通 680×401px 和提示 680×240px 两种内容模板，Radius 20px、Header 高 48px、Footer 高 56px。上述高度是 Figma 展示样例，不是任何业务都固定的高度；尤其所有“新建”业务仍受 680–1280px 宽、540px–80vh 高的独立合同约束。高风险确认使用正式 AlertDialog 语义，不能仅凭“提示”字样跳过确认。

## 4. Boundary

- Dialog 不持有业务表单、保存、权限或错误处理；
- `ApplicationFormDialog` 等上层 Module 可在新建 Dialog 允许的 680–1280px 范围内选择业务宽度；此规则为新建动作专属，非新建确认/提示 Dialog 不受其约束；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
