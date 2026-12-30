---
component_id: foundation-dialog
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# Dialog / 弹窗

## 弹层分区背景

**用户确认的全局规则**　所有弹窗标题使用导航背景 `11:131`（浅色 #FAF9F7，深色 #2F2D32）。正文与操作区 `354:2226` 使用内容卡片色 `11:132`（浅色 #FFFFFF，深色 #29272D）。标题下边和底栏上边各保留 0.5px 内分隔线 `11:134`。无底栏时不占位。详情抽屉独立按[详情抽屉](../../03-application-module/application-detail-drawer/application-detail-drawer.md)装配，标题保持卡片色。

**设计来源与覆盖范围**　普通 `188:685`、提示 `188:687` 的标题 `151:2541`、`188:688` 读图时仍为卡片色。生成时按用户确认统一改用导航色，与[更多筛选](../../03-application-module/application-more-filters-dialog/application-more-filters-dialog.md)的 `435:2336` 一致。普通和提示弹窗根无独立填充，保留原有圆角和手柄规则。

## 左右调宽

[188:685 默认弹窗](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=188-685) 内容两侧复用[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md#宿主与边界)。上避开 48px 标题，下避开 56px 操作区，保持视口居中。左右拖动等量改变两侧，保留草稿与焦点。新建弹窗用户确认宽度 680–1280px，优先限制在安全视口内。其他默认弹窗沿用自身可用范围，无余量不显示手柄。提示变体 `188:687` 与独立更多筛选 `435:2401` 不加手柄。


## 1. 定位

基础模态 Overlay Primitive，负责 Overlay、Content、Header、Body、Footer、关闭入口、焦点陷阱与焦点回归。表单字段、业务动作、保存逻辑和尺寸 Variant 由上层 Dialog Owner 明确。所有**新建**业务操作必须采用视口居中的模态 Dialog，不能以 Drawer、独立页面或 Popover 替代。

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
- 按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，只允许提交成功、取消或关闭控件退出。Esc 和点击遮罩均不关闭。
- Content 溢出时建立明确内部滚动，不让固定操作区遮挡内容。

### 3.1 GAP Design Kit Dialog（2026-11-23）

Figma `188:686 / 弹窗` 含普通 680×401px 和提示 680×240px 两种内容模板，Radius 20px、Header 高 48px、Footer 高 56px。上述高度是 Figma 展示样例，不是任何业务都固定的高度；尤其所有“新建”业务仍受 680–1280px 宽、540px–80vh 高的独立合同约束。高风险确认使用正式 AlertDialog 语义，不能仅凭“提示”字样跳过确认。当前两种弹窗的 Footer 均复用 Figma `354:2226 / 弹窗操作` 独立组件实例，其正式合同见 3.2。

### 3.2 GAP Design Kit 可复用弹窗操作 / Dialog Action Footer（2026-11-24）

Figma 新增独立 `354:2226 / 弹窗操作`，示例尺寸 **680×56px**、Auto Layout Horizontal、四边 Padding **12px**、左右组间距 **4px**、背景为内容卡片色（Light `#FFFFFF`，Dark `#29272D`）。当前 Figma `188:685 / 默认`、`188:687 / 提示` **以及新增 `435:2401 / 更多筛选` 的 `435:2347`** 均复用这一 56px Footer；第三个使用者的画板宽为 **400px**，说明共享 Footer 宽度必须由容器决定，不可锁死 680px。`435:2401` 是筛选弹窗独立 COMPONENT，**不是**通用 Dialog 第三种 Variant 或新 Page Mode。

```text
Dialog.ActionsFooter (Foundation Dialog internal shared slot)
├─ ContextText? (optional, host-provided)
│  └─ example-only: “共100条数据，当前第6条”
└─ Actions Slot (right)
   ├─ Secondary Action? (Foundation Button / 32px)
   └─ Primary Action? (Foundation Button / 32px)
```

- 该 Figma **确实具有组件属性** `操作按钮#354:3`，类型 `SLOT`，并在默认值中放置 1 个 Secondary Button 与 1 个 Primary Button（示例约 48×32px 与 50×32px）。与上一轮独立 DrawerHeader 的空 `componentPropertyDefinitions` 不同，不能错误地说它没有可配置属性。
- `ContextText` 来源必须是真实记录总数、当前序号、批次等**明确业务状态**；没有真实数据或本弹窗不是在多记录操作流时，整个左侧说明文本必须隐藏，不允许复制画板示例句子，也不允许用假“第6条”填充。
- Footer 的 680px 是 Figma 示例宽度；正式宽度由 Dialog Shell 的实际可用宽度决定，Context Text 弹性压缩/换行，操作按钮保持完整可见。不锁定左侧 550px / 右侧 102px 的示例比例。
- 主次按钮样式和高光复用 Foundation Button。实际按钮名称、动作数、权限、取消/提交/确认、Loading、Error、Unsaved、Destructive Confirmation 由调用方提供，**Figma 2 个按钮实例不等于业务必须强制生成 2 个动作**。动作顺序不得由 Figma 示例文字反推。
- 没有合法操作时，该 Footer 的可选性由具体 Dialog 业务 Owner 声明；不得生成带空 Slot 和假按钮的 Footer。需要关闭的非提交场景仍保留真实 Close/Cancel 能力。
- 固定 Header、滚动 Body、Footer 三者职责独立，Footer 不参与 Body Scroll，不能在 1024×576 / 200% Zoom 下被窗口裁切。所有 Portal / Actions / 背景随同 Theme 切换。

### 3.3 验收增量

- [ ] 普通/提示 Dialog **和 `435:2401 / 更多筛选`** 的 56px Footer 都复用 `354:2226`，四周 12px Padding、Actions 4px Gap；
- [ ] Figma `操作按钮#354:3` 为真实 `SLOT`，渲染的 Button 来自合法业务动作与 Foundation Button；
- [ ] 无真实记录上下文时不输出“共100条数据，当前第6条”，也不凭预览强制创建两个按钮；
- [ ] Header / Body / Footer 结构、焦点、主题、滚动与响应式满足原 Dialog 合同。

### 3.4 更多筛选复用边界（2026-11-25）

`ApplicationMoreFiltersDialog` 的 400×244px 来源于 `435:2401`，作为业务筛选动作不受**新建对象** Dialog 680–1280px 的特殊宽度下限约束；它的标题使用导航背景，根与底栏使用内容卡片色，保留可访问标题、Close 及 `354:2226` 的 Footer、`操作按钮#354:3` SLOT。筛选字段/Cancel/Clear/Apply 由独立业务 Owner 持有，Foundation Dialog 不应复制字段 Grid。当前 Figma 已删除旧 `435:2339 / 内容插槽`，Root 直接包含 `435:2340 / Frame 1` GRID FRAME（400×140px 示例、纵向 HUG、12px Padding、无独立 Fill），没有内容 SLOT；根组件绑定内容卡片色，六字段示例整体 400×244px；完整 Popup 的 Overlay/Modal 位置与触发 Click 尚未提供 Figma 连线，不得冒充已验收。

## 4. Boundary

- Dialog 不持有业务表单、保存、权限或错误处理；
- `ApplicationFormDialog` 等上层 Module 可在新建 Dialog 允许的 680–1280px 范围内选择业务宽度；此规则为新建动作专属，非新建确认/提示 Dialog 不受其约束；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。
