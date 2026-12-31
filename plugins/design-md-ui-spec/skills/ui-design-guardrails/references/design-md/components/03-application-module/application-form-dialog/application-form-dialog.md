---
component_id: application-form-dialog
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用表单弹窗 / ApplicationFormDialog

## 从查询区打开表单

从[查询工具栏](../application-query-toolbar/application-query-toolbar.md#搜索框位置)发起新建时，先按权限决定是否在首行操作区提供入口。没有业务视图时仍保留已授权操作。筛选、搜索、排序和模式入口继续使用第二行的原有顺序。详情中发起编辑时，关闭表单应返回原详情及触发位置。

表单沿用 [Dialog 的弹层分区背景](../../01-foundation/foundation-dialog/foundation-dialog.md#弹层分区背景)。标题使用导航色，正文和操作底栏使用卡片色。正文填满标题与底栏之间的剩余空间。短表单的底栏贴合弹窗底边，长表单在正文内滚动，滚动后仍可操作首末字段和底栏按钮。

使用 [Field](../../01-foundation/foundation-field/foundation-field.md) 关联名称、必填语义与错误信息，多行内容按 [Textarea](../../01-foundation/foundation-textarea/foundation-textarea.md) 装配。提交前由调用方复核当前权限与记录状态，提交中防止重复操作。提交失败保留输入并说明恢复方式。按[长错误提示与表单错误摘要](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#长错误提示与表单错误摘要)在正文安排错误信息与跳转，保留底栏操作空间。成功后按实际业务刷新受影响的结果、数量和入口，再核对焦点。角色、审批层级、字段与金额口径由任务提供。

按[表单校验与操作反馈](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#表单校验与操作反馈)区分拒绝、未定、成功后刷新失败。不能把读取重试变成重复保存。

## 1. 定位

用于新建或编辑记录的共享表单 Dialog。所有新建记录均强制使用居中模态弹窗；支持 small / large 两种业务宽度及 2 / 3 列 Schema 字段布局。

ApplicationFormDialog 默认使用“Title only” Header。只有业务需求明确提供且辅助信息对完成当前表单任务不可缺少时，才允许增加 Header Description / Subtitle / Summary；没有明确要求时不得由生成器自动补充任何辅助信息。

## 2. Props

- `open / onOpenChange`
- `title`
- `size?: 'small' | 'large'`
- `fields?: ApplicationSchemaField[]`
- `values? / onValueChange?`
- `columns?: 2 | 3`
- `onSubmit`
- `footerContext?`：仅在业务真实提供记录序号 / 总数 / 批次等上下文时显示
- `footerActions?`：授权且受控的 Primary/Secondary/Cancel/Submit Action Slots
- `children`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta / Help | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle section | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border / Divider | `color.neutral.bg.5` | #DBD9CE |
| Primary / Focus | `color.primary` | #0063C8 |
| Content padding | `space.4` | 16px |
| Field gap | `space.3` | 12px |
| Action gap (shared Dialog Footer) | Foundation Dialog Owner-local | 4px |
| Dialog radius | `radius.20` | 20px |
| Field radius baseline | `radius.12` | 12px |

各 Input / Select / Button 的内部 Token 由对应 Foundation / Atomic Owner 持有。

## 4. Local Geometry

```text
small width = 720px
small grid  = 2 columns
large width = 960px
large grid  = 3 columns
create allowed width = 680–1280px
create allowed height = 540px–80vh
create position = horizontally + vertically centered in viewport
```

720 / 960px 是默认 FormDialog 局部几何，不进入 Foundation Token。其它新建表单可按字段复杂度选择 680–1280px 的宽度；在可用视口允许时，高度不得超过 80vh 且不得低于 540px。

Dialog Shell 必须相对有效 viewport 水平、垂直完全居中，不使用固定 Top Offset 或视觉近似居中。实际宽高仍须满足全局 Overlay viewport 约束；当小视口、1024×576 或 200% zoom 使 80vh 小于 540px 时，允许低于 680×540 设计下限以保证完整可访问，优先减少列数、限制宽高并让 Body 滚动，不做整窗 scale。新建操作禁止改用右侧 Drawer / 独立页面 / Popover。

## 5. Header 与字段装配

### Header

- Title 必须是当前新建任务的可访问名称；
- 没有业务明确要求时，Header 只渲染 Title 与必要的 Close，不生成 Description、Subtitle、Summary、说明文案、状态胶囊或其它辅助信息；
- 业务明确要求辅助信息时，文案和语义必须由业务输入提供，并与 Title 建立可访问关联；生成器不得自行编写。

### 正文分组与步骤切换

按[长表单分组与跨步骤校验](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#长表单分组与跨步骤校验)在正文组织组标题和字段。复用既有输入、选择和底栏按钮。切换步骤时保持同一弹窗，更新正文和适用动作，不能叠开另一张表单。步骤名称、允许跳转的范围与保存时点由业务提供。

正文内录入重复项目时按[明细行编辑与合计联动](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#明细行编辑与合计联动)装配可编辑表格。新增属于明细组，整单提交留在弹窗底栏。

表单明确需要材料时按[附件操作与权限](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#附件操作与权限)在正文材料组中提供允许的操作。区分单个文件进度、必需材料校验和底栏的整单保存。

### Required Label

- 必填字段名称后显示 Required Indicator，使用 `color.danger (#E11919)`；
- Required Indicator 通常为“*”，与字段名称保持 2px 间距（由 Foundation Label Owner 持有）；
- 不把整个字段名称染红；同时保留 HTML `required`、`aria-required='true'` 或框架等价语义，不能只靠红色表达必填。

### Control Reuse

字段 Control 必须优先复用仓库已登记组件：

```text
text / number / password       → Foundation Input / InputGroup
single selection               → Foundation Select / NativeSelect
searchable or multiple select  → Foundation Combobox
long text                      → Foundation Textarea
boolean / exclusive choice     → Foundation Checkbox / Switch / RadioGroup
date / date range              → Foundation Calendar 及已登记字段组合
```

Field 负责 Label / Control / Description / Error Message 关系；各 Control 的尺寸、Radius、Hover、Focus、Disabled、Selected、Popup 与键盘交互服从对应组件 Owner。禁止为新建弹窗重新绘制私有 Input / Select 或用自定义容器模拟已有控件。现有组件无法表达真实需求时登记 Spec Gap，由对应 Owner 补充正式 Variant 后再使用。

### 5.1 新版 Figma 字段组合约束（2026-11-23）

普通 Form Field 组合为 Label 20px + Gap 6px + Control 32px。Input/Select 的 Focus 采用 Primary Border + 2px outside 15% Ring，表单容器不得吞掉外侧焦点指示；错误提示时提供文本。此数值由 Foundation Field 与具体 Control Owner 持有，ApplicationFormDialog 只消费，不复制私有控件。

### 5.2 底部操作复用（2026-11-24）

`ApplicationFormDialog` 的 Actions Footer 复用 Foundation Dialog Owner 的 `354:2226 / 弹窗操作` 合同：Footer 高 56px、Padding 12px、Action 间距 4px，内部使用 Figma 已登记的 `操作按钮#354:3` Slot 结构。新建/编辑等真正业务表单须有合法 Cancel/Submit 或同等完成操作，但**不需要生成“当前第6条”**等示意上下文；只有跨记录批量编辑或明确提供 `footerContext` 时才显示真实状态。Button 不在本 Module 复制私有状态和高光，FormDialog 只持有校验、草稿、提交及 Cancel/Loading 的业务装配。Footer 固定于滚动 Body 之外，响应式适配时优先保证动作可达。

## 6. 交互

- Cancel / Close 统一通过 `onOpenChange`；
- Submit 只回传业务事件，不在组件内保存真实业务数据；
- Loading / validation error / permission 由调用方提供事实，本组件负责稳定承载；
- 打开后焦点进入 Dialog，关闭后返回触发元素；
- 按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，只通过提交成功、取消或关闭控件退出。校验或提交失败保留输入。Esc 和点击遮罩均不关闭。

## 7. 响应式

- 1024px 或 200% zoom 下 Dialog 宽度不超出有效 viewport；
- 3 列无法满足字段最小可读宽度时降为 2 列或 1 列；
- 在可用 viewport 内始终水平、垂直居中；Header / Footer 不遮挡 Content；
- Content 需要时独立纵向滚动。

## 8. 禁止事项

- 禁止消费旧 `--application-form-dialog-width-*` 或其它 `--application-* / --ui-*`；
- 禁止把 720/960px 写回 Foundation Token；
- 禁止依赖外部 UI 框架默认 Dialog 尺寸；
- 禁止通过整体缩放适配；
- 禁止在无明确业务要求时生成 Title 辅助信息；
- 禁止 Required Indicator 使用非 `color.danger` 色值或只靠颜色表达必填；
- 禁止绕过已登记 Input / Select / Combobox / Textarea 等组件自定义第二套表单控件。

## 9. 验收

- [ ] 新建 Dialog 在可用视口允许时为 680–1280px 宽、540px–80vh 高；
- [ ] Dialog Shell 水平、垂直完全居中，没有固定 Top Offset；
- [ ] Header 默认只有 Title 与必要 Close；辅助信息仅在业务明确要求时出现；
- [ ] 每个必填字段名称后都有 `color.danger (#E11919)` Required Indicator，并有等价 required 语义；
- [ ] Input / Select / Combobox / Textarea 等复用对应 Owner，未创建私有替代样式或交互；
- [ ] 小视口与 200% zoom 下通过重排、限宽高和 Body 滚动保持完整可访问。
- [ ] Footer 复用 `354:2226` 的 56px/12px Padding/4px Action Gap，所有按钮来自业务动作，不生成示意总数或第6条假数据。
