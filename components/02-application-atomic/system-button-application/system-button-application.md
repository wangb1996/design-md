---
component_id: system-button-application
system_layer: application-atomic
category: button-color-system
spec_version: v2.0.0-draft
---

# 应用语义按钮 / SystemButton

## 1. 定位

SystemButton 是 Foundation Button 之上的应用动作语义适配器，负责把 `Primary / Secondary / Quiet / Icon / Link / Destructive` 等应用动作意图映射到基础 Button Variant，并补充 Loading / Disabled / Focus 等应用状态。`SystemCreateButton` 是本 Owner 登记的通用创建选择变体，视觉校准来源为 [`2077:302 / 新建选择-默认`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2077-302&m=dev) 与 [`2077:303 / 新建选择-展开`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2077-303&m=dev)。

它不得建立第二套 Button Geometry。

## 2. Props

- `intent: 'primary' | 'secondary' | 'quiet' | 'icon' | 'link' | 'destructive'`
- `size: 'default' | 'compact' | 'icon'`
- `loading?: boolean`
- `disabled?: boolean`
- 其余标准 Button 属性透传

## 3. Foundation / Button 映射

| 语义 | 当前合同 | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted / disabled | `color.neutral.fg.2` | #696865 |
| Surface (semantic; Foundation owns actual) | Foundation Button / Shared Interaction Surface | Secondary / Icon 采用可见双端 Gradient，不固定为 #FFFFFF |
| Border (only where actually visible) | Foundation Button | Figma Secondary / Danger 1px Stroke 均隐藏，不默认绘制 Outline |
| Primary / Focus | `color.primary` | #0071E3 |
| Destructive | `color.danger` | #E11919 |
| Horizontal padding | Foundation Button default | **10px** |
| Icon / label gap | Foundation Button default | **2px** |
| Radius | Foundation Button | 12px |
| Weight | `font.weight.regular` | 400 |

Neutral Hover 继承 Foundation Button 的共享 8%/10% 双端 Gradient + `按钮高光`，而非旧的正文色 6% 单色交互混合面；Pressed 使用 12%/16% 双端 Gradient。实际 Stroke 可见性由 Foundation Button 决定，SystemButton 不增加私有 Border。

## 4. Size Mapping

SystemButton 不重新定义尺寸，只映射到 Foundation Button：

```text
default -> Button default = 32px
compact -> Button sm      = 28px
icon    -> Button icon    = 32 × 32px
```

业务确需 24px / 36px Button 时，直接使用 Foundation Button 已登记的 `xs / lg / icon-xs / icon-lg` 或由本组件显式扩展映射；不得临时写局部高度。

## 5. Intent 映射

### Primary

```text
Foundation Button variant = default
background                 = color.primary (#0071E3)
text                       = on-primary / white
```

### Secondary

```text
Foundation Button variant = secondary (outline API alias still resolves secondary)
text                       = color.neutral.fg.4 (#1F1E1A), Hover/Pressed -> color.primary
visible stroke             = none (Figma visible=false)
surface                    = shared default/hover/pressed two-stop Gradient + highlight
```

### Quiet / Icon

- `quiet` 映射 Foundation Button `ghost`：默认近乎透明且无高光，Hover/Pressed 使用共享双色标与高光。
- `icon` **不能**映射为 Ghost：对应 Foundation `icon`（Figma `33:1396 / 89:3126 / 89:3142`），默认即使用共享 Default Gradient + 高光，Hover/Pressed 逐态递进。Icon-only 仍强制可访问名称。

### Link

映射 Foundation Button `link`，文字使用 `color.primary (#0071E3)`。

### Destructive

映射 Foundation Button `destructive`，使用 `color.danger (#E11919)` 文本与共享 Default/Hover/Pressed Gradient + 高光；Figma `89:3206` 的 Pressed 已绑定 12%/16% 变量，不再有独立 8%/16% 危险双色标。不得添加私人红色 Stroke 或第二套危险按钮样式。

## 6. SystemCreateButton / 新建内容选择

### 6.1 定位与边界

`SystemCreateButton` 用于执行新建动作前必须先选择创建对象的场景。它是一个完整的 Primary SystemButton 加选择菜单，不是 split button：按钮文字与箭头属于同一个点击目标，不存在独立的立即创建半区，也不允许把箭头拆成第二个按钮。

```text
SystemCreateButton
├─ Trigger / one primary button
│  ├─ label
│  └─ chevron-down | chevron-up
└─ Create Choice Menu / aligned to trigger end
   └─ Menu Item*
```

- 默认态对应 Figma `2077:302`：单个主按钮 + `chevron-down`；
- 展开态对应 Figma `2077:303`：箭头切换为 `chevron-up`，选择菜单右对齐按钮；
- 只有存在两个及以上真实创建类型时使用本变体；单一创建类型继续使用普通 Primary SystemButton；
- 菜单仅选择创建对象，最终创建仍进入真实 `ApplicationFormDialog`，不得把表单塞入菜单。

### 6.2 API

```text
label: string
items: Array<{ id: string; label: string; disabled?: boolean }>
onSelect(item)
defaultOpen?: boolean
open?: boolean
onOpenChange?(open)
align?: 'start' | 'center' | 'end'  # default end
sideOffset?: number
disabled?: boolean
```

`defaultOpen` 用于非受控初始状态；`open + onOpenChange` 用于受控状态，两套模式不得同时维护第二份真值。选择后关闭菜单并回传选项给 `onSelect`；调用方使用该选项预填创建类型并打开真实新建表单。Disabled 时 Trigger 不打开菜单，禁用 Item 不触发 `onSelect`。

### 6.3 Geometry / Token Mapping

- 按钮本体：`radius.12`（`--ds-radius-12`）/ 12px 圆角 / 高 32px；必须继承 Foundation Button；
- 菜单卡片：`radius.16`（`--ds-radius-16`）/ 16px 圆角 / 宽 208px / 内边距 8px；
- 菜单项目间距：8px；
- 菜单项：`radius.12`（`--ds-radius-12`）/ 12px 圆角 / 高 32px / 内边距 6px 12px；
- 菜单项 hover 使用浅色 accent 背景和 accent 文字，不能改变 32px 高度或 12px 圆角；
- Trigger 与 Menu 的圆角属于不同物理对象：按钮 12px，菜单卡片 16px，菜单项 12px，不得互相继承覆盖。

### 6.4 Interaction / Accessibility

- Trigger 使用 `aria-haspopup="menu"` 与受控 `aria-expanded`，展开/关闭时箭头方向同步；
- 菜单默认 `align = end`，使用 `sideOffset` 控制与按钮的垂直间距，并在视口碰撞时安全调整；
- Enter / Space 打开菜单，Arrow Keys 移动选项，Enter 选择，Escape 关闭并恢复 Trigger 焦点；
- 选择成功后先关闭菜单，再由调用方预填创建类型并打开 Form Dialog；失败时不得伪报已创建；
- `label`、Item Label 和 Disabled 状态必须可被辅助技术读取。

### 6.5 已验证实现基线（2026-10）

浏览器实测：Trigger = 12px Radius / 32px Height；Menu = 16px Radius / 208px Width / 8px Padding / 8px Item Gap；Menu Item = 12px Radius / 32px Height。定向交互测试、Geometry Contract 测试与生产构建均已通过。该记录用于校准实现漂移，不允许用 Menu 的 16px Radius 覆盖 Trigger 的 12px Radius。

## 7. State

- Loading 与 Disabled 阻止交互；Loading 设置 `aria-busy="true"`；
- Focus-visible 继承 Foundation Button 的 Primary Border + 3px Ring；
- Invalid / destructive focus 使用 Danger Ring；
- Disabled 保留可识别状态，不允许只通过极低对比文字表达；
- Icon-only 必须提供 `aria-label` 或 `aria-labelledby`；
- Hover / Active 不改变控件宽高；
- Active 可以继承基础 Button 1px 位移反馈。

## 8. Boundary

- 页面决定动作位置、主次和权限，不重建 Button 视觉体系；
- `Primary` 一般对应当前区域唯一最高优先级动作；
- `SystemCreateButton` 只负责选择创建对象并上报选项，不持有业务表单字段、保存请求或创建成功状态；
- 菜单卡片的 `radius.16` 不得回写或覆盖按钮本体的 Foundation `radius.12`；
- SystemButton 只做语义映射，不覆盖 Foundation Button 的 Radius / Size / Focus 基础合同；
- 不依赖已删除的历史颜色 Token ID；
- 不使用未登记的第二套 `--application-* / --ui-*` Button Geometry。

## 9. 验收

- [ ] Default = 32px；Compact = 28px；Icon = 32×32px；
- [ ] Radius = 12px；
- [ ] Padding / Gap 继承 Foundation Button；
- [ ] Primary 使用 `color.primary (#0071E3)`；
- [ ] Destructive 使用 `color.danger (#E11919)`；
- [ ] Neutral Hover 与 Foundation Button 一致；
- [ ] Focus-visible 与 Foundation Button 一致；
- [ ] SystemCreateButton 默认态为单个 Primary Button + 向下箭头，展开态为向上箭头 + 右对齐菜单，且不是 split button；
- [ ] SystemCreateButton 按钮本体 = 32px 高 / 12px Radius；
- [ ] SystemCreateButton 菜单卡片 = 208px 宽 / 8px Padding / 16px Radius；菜单项 = 32px 高 / 6px 12px Padding / 12px Radius / 8px Gap；
- [ ] `label / items / onSelect / defaultOpen / open / onOpenChange / align / sideOffset / disabled` 合同完整，选择后关闭菜单并回传选项；
- [ ] 不存在历史颜色 Token 引用。


### GAP 2026-11-24 动作按钮与页面操作 Slot 的对齐

Figma `24:1521 / 数据更新操作` 的真实 `页面操作#207:11` SLOT 中，Button 示例为 Primary `96×32px` 与 Secondary `94×32px`，两者的 Slot `itemSpacing=4px`；这些宽度仅由示例文字与 Icon 决定。真实操作由 `ApplicationPageHeader` 根据权限提供，不能复制“主要操作/次要操作”或双下载图标。二级按钮实例已有隐藏 Solid/Stroke，**视觉只渲染可见双色 Gradient + 精确高光**；本 SystemButton 只负责动作语义与 Loading/Disabled，不生成 12px Padding、4px Icon Gap 或可见 Outline。
