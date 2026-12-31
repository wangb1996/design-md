---
component_id: foundation-alert-dialog
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# AlertDialog / 确认弹窗

## 1. 定位

基础阻断式确认 Overlay Primitive，用于需要用户明确确认或取消才能继续的高风险/不可逆动作。它负责焦点陷阱、Title / Description / Actions、关闭与焦点回归；具体风险文案和业务执行由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Description | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0063C8 |
| Danger action reference | `color.danger` | #E11919 |
| Padding / section gap | `space.4` | 16px |
| Action gap | `space.2` | 8px |
| Radius | `radius.20` | 20px |

Overlay scrim 由 Overlay Owner 使用中性文本色透明混合或等价低强度遮罩表达，不创建新的 Foundation `overlay` Primitive。

## 3. Size / Geometry

当前 Content 使用：

```text
padding       = 16px
gap           = 16px
radius        = 20px
base max-width = compact dialog width
```

`size = default | sm` 用于控制 Header / Footer 的组织方式，不创建第二套 Token。

### Footer

当前 Footer 默认为**横向、右对齐**：

```text
flex-direction = row
align-items    = center
justify-content = flex-end
gap            = 8px
padding        = 16px
border-top     = 1px
```

`size="sm"` 时 Footer 可以使用两列等分动作布局。

不再把常规 AlertDialog Footer 默认写成纵向按钮堆叠。

## 4. States / A11y

- 打开后焦点进入 Dialog；关闭后回到触发元素；
- Confirm / Cancel 文案必须说明真实动作；
- 高风险确认不得只靠 `color.danger` 表达危险性；
- Confirm / Cancel 使用正式 Foundation Button；
- Focus-visible 继承 Button / Dialog 的 Primary Focus 合同；
- 按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，确认提交成功、取消或关闭控件可退出。Esc 和点击遮罩均不关闭。
- 200% zoom 下 Title、Description、Footer Actions 均可访问。

按[危险操作确认与撤销](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#危险操作确认与撤销)组织对象、范围、后果与恢复条件。危险操作初始焦点优先放在安全选项，触发控件已消失时回到当前任务内的有效位置。

## 5. Boundary

- AlertDialog 不持有业务风险判断、权限或实际提交；
- 宽度属于组件 Owner，不提升为 Foundation Token；
- Action Geometry 由 Foundation Button 持有；
- 不依赖已删除的历史颜色 Token ID；
- 不使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。

## 6. 验收

- [ ] Content radius = 20px；
- [ ] Content padding / section gap = 16px；
- [ ] Footer 默认 row + right aligned + 8px gap；
- [ ] `size="sm"` 允许两列等分 Actions；
- [ ] Danger 使用 `color.danger (#E11919)`；
- [ ] Focus 使用 `color.primary (#0063C8)`；
- [ ] Confirm / Cancel 有明确可访问名称；
- [ ] 不存在历史颜色 Token 引用。
