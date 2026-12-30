---
component_id: application-detail-drawer
system_layer: application-module
category: application-overlays
spec_version: v2.0.0-draft
---

# 业务详情抽屉 / ApplicationDetailDrawer

## 拖动调宽

[151:2115](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=151-2115) 左缘使用[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md#宿主与边界)，包含头部全高，向左拖变宽。用户确认桌面 960–1280px 连续调节，保留按内容选取的初始宽度。视口安全上限优先，调宽不切换详情类型、重取数据或清空滚动与输入。

主内容槽 `151:2136` 可放 `619:12378 / Tabs`（544:3415，示例 224×32，左上各 12px，距下方模块标题 16px）。仅多组真实内容时使用。主图、流程区域、统计项分别由 `主图#619:13`、`流程区域#619:14`、`统计项#619:15` 控制，按数据和权限收起。


> 以右侧附着、全高 Drawer 承载 DETAIL 业务能力；与独立详情页默认复用同一 `ApplicationRecordDetailBody`。台账详情的桌面视觉基准为 Figma `GAP平台 / 1981:727 / 抽屉-常规`、`1981:920 / 抽屉-带图片`、`1984:1026 / 抽屉-常规-左右分区` 与 [`2006:3706 / 抽屉-常规-字段与文件内容`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2006-3706&m=dev)。

## 1. 正式变体与布局

```text
detailDrawerVariant = regular | media-summary
contentLayout       = single | main-aside
```

内容语义与物理布局是两个独立状态轴：

| Content Variant | 使用条件 | 首屏结构 |
| --- | --- | --- |
| `regular` | 单条记录以文本详情为主，没有必须前置的媒体或统计摘要 | Main Title + Status → Detail Content |
| `media-summary` | 图片、视频或 VR 是对象识别的重要部分，且存在真实摘要、标签或核心指标 | Media + Identity Summary + Metrics → Tabbed Detail Content |

| Content Layout | 使用条件 | 详情内容结构 |
| --- | --- | --- |
| `single` | 一个连续详情工作区足以承载对象内容 | One Detail Surface |
| `main-aside` | 主详情与辅助详情需要同时可见、分别成组 | Full-width Core Metrics → Flexible Main Surface + 360px Aside Surface |

`media-summary` 只能在存在真实媒体和摘要数据时使用；不得为了丰富视觉而生成占位媒体、虚构标签或虚构指标。没有这些内容时使用 `regular`。

当前已登记组合：

| Figma | `detailDrawerVariant` | `contentLayout` | Calibration Scope |
| --- | --- | --- | --- |
| `1981:727` | `regular` | `single` | Regular Shell / Body |
| `1981:920` | `media-summary` | `single` | Media Summary |
| `1984:1026` | `regular` | `main-aside` | Main + Aside |
| `2006:3706` | `regular` | `single` | Common Field Grid + File List |
| GAP `151:2115` | `media-summary` | `main-aside` | 240×160 Media + flexible Main + 360px Aside |

`media-summary + main-aside` 在 GAP Design Kit `151:2115 / 图文详情` 中正式存在；仅当真实媒体与 Aside 同时存在时启用，否则按两个状态轴分别回退。

## 2. 标准结构

```text
ApplicationDetailDrawer
├─ Header / fixed / 48px
│  ├─ Shared Drawer Header (Figma 348:2217)
│  │  ├─ Drawer Context Label
│  │  └─ Record Identifier (optional, true business data)
│  └─ Header Actions
│     ├─ Primary Action (optional, 0–1)
│     ├─ Secondary Actions (optional)
│     └─ Close
└─ Content / independent vertical scroll
   └─ ApplicationRecordDetailBody
      ├─ Content Variant / regular | media-summary
      └─ Content Layout / single | main-aside
```

已登记的 Figma 校准组合都使用 Header Actions，不生成 Bottom Actions。只有 PRD 明确指定详情抽屉底部操作栏及持续可见的动作时才允许增加固定 Footer；没有真实 Footer Actions 时 Footer 整体不渲染、不留占位。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Header label / Action | `font.size.14 / line.height.20` | 14 / 20px |
| Header | `主色中性色/内容卡片` | #FFFFFF / #29272D |
| Drawer | `主色中性色/导航背景` | #FAF9F7 / #2F2D32 |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #9A9994 |
| Border / Divider | `color.neutral.bg.5` | #DBD9CE |
| Primary action / Focus | `color.primary` | #0063C8 |
| Content padding | `space.3` | 12px |
| Header action gap | `space.1` | 4px |
| Full-height Drawer radius | `radius.0` | 0px |
| Action radius | `radius.12` | 12px |
| Close radius | `radius.12` | 12px |

## 4. Drawer Shell Geometry

```text
desktop reference width = 1280px
allowed design width     = 960–1280px
height                   = 100% available viewport height
edge-attached            = right
border-radius            = 0px
header                   = 48px / fixed within drawer
content                  = min-height: 0 / independent vertical scroll owner
content padding          = 12px
```

设计目标宽度 1280px 为历史取整参考，当前 GAP Design Kit 抽屉 `151:2115` 的组件画板实测为 1278px；960–1280px 是业务允许范围。实际宽度必须满足：

```text
actual width <= min(chosen design width, viewport width - 64px)  # desktop
```

Standard viewport gutter = 16px；Compact = 8px。视口不足 960px 或 200% zoom 时，以安全可访问的可用宽度为上限，不得强行造成横向溢出。该业务宽度是 `ApplicationDetailDrawer` 的局部几何，不进入 Foundation Token。

## 5. Header

```text
Header
├─ height / min-height = 48px
├─ horizontal padding = 12px
├─ bottom divider = 0.5px / #DBD9CE
├─ Left  Context Label + optional Record Identifier / 14px / 20px / Regular / gap 10px
└─ Right Header Actions / gap 4px
```

动作规则：

- Primary Action 最多 1 个，高 32px、水平 Padding 10px、Radius 12px，背景和交互状态复用 Foundation Button 的主要按钮规则；
- Secondary Action 为 32px 高、水平 Padding 10px、Radius 12px，使用 Foundation Button 的当前主题单色填充、Border 与高光；
- Close 固定排在最右，32×32px 点击区、16×16px 图标、12px Radius，并具有明确可访问名称；
- Header Context Label 表达承载语义，例如“资产详情”，不重复业务主标题；旁侧 Record Identifier 仅在存在真实唯一编号且当前业务需要辨识时显示（不复制 Figma 示意编号），二者间距 10px；
- 只渲染当前对象状态与权限允许的真实动作，不按 Figma 示例机械生成四个次要按钮；
- 空间不足时，低优先级动作进入“更多”菜单，Primary Action 与 Close 保持可达，不允许动作覆盖标题或换行撑高 Header。

### 业务操作示例

详情抽屉默认使用 Header Actions。复用原型、旧页面或历史代码时以本组件合同为准。PRD 只列出“通过、退回”等业务能力时，仍使用头部右侧。抽屉内打开的独立表单或确认弹窗遵循各自的弹窗规范。

[离线采购审批示例](../../../references/visual-assets/standards-showcase/index.html#review) · [浅色](../../../references/visual-assets/standards-showcase/approval-actions.png) · [深色](../../../references/visual-assets/standards-showcase/dark/approval-actions.png)

| 示例状态 | 头部左侧 | 头部右侧，从左到右 | 底部 |
|---|---|---|---|
| 部门负责人，待初审 | 申请详情、申请编号 | 初审通过（主） → 退回修改（次） → 关闭 | 无 |
| 同一对象，空间不足 | 申请详情，必要时隐藏编号 | 初审通过 → 更多（退回修改） → 关闭 | 无 |
| 无操作权限但可读 | 申请详情、申请编号 | 关闭 | 无 |

先按实际权限与记录状态确定操作，再按抽屉可用宽度收纳低优先级操作。窄屏示例可将浏览器调至 375px 查看。更多菜单支持键盘选择、Esc 关闭与回焦。放宽后恢复直显。这里的业务用语、按钮数量和示例视口只适用于演示。

### 5.1 独立可复用抽屉头部（2026-11-24）

当前抽屉外壳 `151:2115` 使用独立头部 `348:2217`，设计参考为 1278×48px。常规、流程、媒体摘要均复用头部，正文由内容语义和布局共同决定。

```text
ApplicationDetailDrawer.Header (shared reusable slot)
├─ Left Context Group / horizontal / gap 10px
│  ├─ contextLabel / 14/20px Regular / text-secondary
│  └─ recordIdentifier? / 14/20px Regular / text-secondary
└─ Right Actions / horizontal / gap 4px
   ├─ primaryAction? / 0..1 / Foundation Button
   ├─ secondaryActions[] / 0..N / Foundation Button
   └─ closeAction / 32×32px / icon-only, required
```

Header `348:2217` 使用内容卡片 `11:132`，底部 0.5px 内分隔线。根 `151:2115` 使用导航背景 `11:131`，透明内容槽透出根色。标题栏高度 48px、左右 Padding 各 12px，Action Group 的示例尺寸 372×32px。Figma 示例包含 1 个主要按钮 96×32、3 个次要按钮各 76×32、1 个关闭按钮 32×32，间距 4px；这些宽度与数量**仅为示例，不是必须生成五个动作**。右侧动作仍按已有业务权限、风险确认与响应式溢出规则裁决。

新 Figma 独立组件尚未暴露 `componentPropertyDefinitions`（空对象）。因此规范只定义生成/业务集成需要的 `contextLabel`、可选 `recordIdentifier` 和有权限的 `actions[]`，不可声称 Figma 已经创建了对应的 Text/Boolean/Slot 组件属性。Header 源数据由调用方传入，不反向更新 RecordDetailBody 的真实业务标识或形成另一个 Action Owner。

与 Foundation Button 的新版契约保持一致：常规文本按钮默认水平 Padding 10px，背景/高光/单色填充由 Button Owner 持有，抽屉 Header 不复制按钮底色和状态样式。只有实际业务给出 5 个动作且宽度足够时才显示对应的 5 个 Button；空间不足时按优先级进入“更多”菜单并保留可达 Close。
## 6. Content 与 Body 组合

Content 使用 `color.neutral.bg.2 (#FAF9F7)`、12px Padding。内部信息层级、媒体摘要、指标和 Tabs 的几何由 `ApplicationRecordDetailBody` 持有。

```text
regular
└─ Title + Status / 32px reference row
   ↓ 12px
   Detail Surface / white / 20px radius / 12px padding
   ├─ Common Field Grid / 4 columns desktop reference (conditional)
   └─ File List / one column (conditional)

media-summary
└─ Media Summary / 160px desktop reference
   ↓ 12px
   Tabbed Detail Surface / white / 20px radius / 12px padding

regular + main-aside
└─ Title + Status / 32px reference row
   ↓ 12px
   Object Core Metrics / 4 columns / 72px reference / unboxed (when real)
   ↓ 12px
   Detail Content / minmax(0, 1fr) 360px / gap 12px
   ├─ Main Surface / white / 20px radius / 12px padding
   │  ├─ Main Tabs / 32px reference / conditional
   │  └─ Active Main Section
   └─ Aside Surface / white / 20px radius / 12px padding
```

Detail Surface 或 Main / Aside Surfaces 填充剩余可用高度，但不得用示例画板高度固定业务内容。`main-aside` 的主区必须使用 `minmax(0, 1fr)`，右侧辅助区固定为 360px；两块 Surface 是同级白色区域，不在外层再包一张白色 Card。

常见字段与文件只是 `ApplicationRecordDetailBody` 内的条件内容块：Field Grid、File Item、Preview / Download、降列与换行规则全部由 Body Owner 持有。Drawer 只提供 Content 背景、Padding 与统一滚动，不为字段或文件复制第二套局部样式。摘要/详情字段 Label 由 Body 的八种字段变体持有：竖向 regular 为 12/16px、`#9A9994`，横向 regular 为 14/20px；禁止读取已废弃的实现时颜色变量作为生成事实。Figma `2006:3706` 的示例字段、文件名、创建人、时间和大小都不是业务默认值。

`regular + main-aside` 有真实指标时，在 Identity Row 与两列 Detail Content 之间放置一条对象级 Core Metrics：桌面参考 4 个等宽指标，Label / Meta 为 12/16px，Value 为 32/32px Semibold，单项内部间距 8px，整条参考高度 72px。指标直接位于浅色 Content 背景，不生成 Card、Border、Shadow 或 Icon。Main Surface 内部可以使用 24px Drawer Tab（Figma `151:2024`），Tab Gap 16px、Current Indicator 2px；Tabs 只切换 Main，不改变 Aside。

正文超过可用高度时由 Drawer Content 纵向滚动；Main / Aside 默认共用该滚动上下文，不各自创建整列纵向滚动。内部 Table、Timeline 或媒体查看器只有确有需要时建立自己的局部滚动，不得形成无法操作的双重滚动。

### 6.1 抽屉历史示例（2026-11-23）

2026-12-30 复核时旧节点 `151:1096` 和 `151:1941` 均未挂在当前页面树上。以下为历史构图记录，当前外壳以[抽屉 151:2115](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=151-2115)为准。按第 1 节选择正文布局，不根据历史名称强制生成媒体区。

- `151:1096 / 常规`：参考 1278×900px、Header 48px、单一内容工作区；
- `151:1941 / 流程类左右`：主内容 882px + Gap 12px + Aside 360px；
- `151:2115 / 图文详情`：顶部 240×160px Media + 文本摘要，下方同时存在 Main + Aside，明确支持 `media-summary + main-aside`；
- 三种均为固定 Header / 贴右全高 / 0px 外圆角，900px 仅为示意画板高；没有真实业务内容时不能保留假媒体、空辅助区、假字段和假数据。

## 7. 内容复用

Drawer 与独立详情默认共享：字段定义、分区结构、权限、业务动作、Loading / Empty / Error / Partial Failure，以及记录刷新逻辑。

Drawer 使用“关闭”，独立详情使用“返回”。需要深链接、长时停留、复杂编辑或跨区域操作时优先使用独立详情。

## 8. 来源状态恢复

关闭后恢复可兼容的：

```text
Business View
Search / Filters / Sort
Pagination semantics
Page Mode
Current object / Locator
Selection (when valid)
Scroll position
Focus to Trigger / Row
```

Drawer 本身不得修改来源页 Page Mode、Query 或 Data Presentation。

### 详情状态与请求隔离

- 打开或切换对象时先清除上一对象的标识、正文和动作。加载期间提示进度，保留可用的关闭入口。可恢复的详情读取失败提供原对象重试，重试期间防止重复提交。
- 无权限或对象不存在时，只展示业务允许的提示和返回路径，不闪现受限字段、标识或操作。业务要求隐藏对象是否存在时，使用统一提示。
- 详情和附属内容都要校验当前打开实例、对象键和请求版本。关闭、切换或重试后取消旧请求或忽略迟到的结果和错误，重复打开同一对象也不得串用。
- 关闭后按上述来源状态恢复。若触发器已消失，优先回到同一对象的可用入口。若来源记录不再可见，将焦点移到来源区域内可操作的控件并提示变化，不强制重置筛选、翻页或恢复失效选择。

## 9. Action / Mutation

- Header / Footer Actions 只承载当前对象真实动作；
- 危险动作有确认；
- Mutation 处理中防止重复提交；
- 失败时保留用户输入和当前对象上下文；
- 成功后的 Close / Stay / Navigate 由业务 Owner 明确；
- Footer Actions 仅限 PRD 明确指定的底部动作，记录原文位置，不重复头部或菜单的动作。无指定时禁止生成底栏或预留高度。

## 10. A11y / Responsive

- Drawer 使用 dialog 等价语义并拥有可访问标题；
- 打开后焦点进入 Drawer，关闭后焦点返回来源 Trigger / Row；
- 按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，默认点击遮罩关闭。仅明确的特殊要求可覆盖。调宽或内容区起拖后在遮罩释放不关闭。Esc 依抽屉的键盘约定执行。
- Content 支持键盘滚动；
- 200% zoom 下 Header、Close、主要动作和正文均可达；
- `media-summary` 在水平空间不足时改为纵向排列，媒体区最大宽度为 100%，摘要与指标在其后自然重排；
- 指标从 4 列降为 2 列或 1 列，不能压缩文字到 14px 以下；
- `main-aside` 在 Standard / Condensed 使用 `minmax(0, 1fr) 360px`；Compact 改为单列，Main 在前、Aside 在后，两区均为 `width: 100%`；
- `main-aside` 的 Core Metrics 在 Compact 从 4 列降为 2 列或 1 列；Main Tabs 保持可访问，必要时使用自身横向滚动；
- Compact 重排不得隐藏 Aside、改变两区业务语义或创建新的 Page Mode；
- Full-height 形态保持 0px Radius，不因为 Compact 恢复圆角。

## 11. 禁止事项

- 禁止把 Dialog / Popover 的 20px Radius 用到 full-height Drawer；
- 禁止恢复 680px 作为台账详情抽屉默认宽度；
- 禁止使用废弃全局 Drawer width Token；
- 禁止消费 `--application-* / --ui-*`；
- 禁止复制完整独立详情形成双事实源；
- 禁止 Drawer 改变来源 Page Mode / Query；
- 禁止 Fixed Header / Footer 遮挡正文；
- 禁止把媒体、标签、指标或 Tabs 当作两个变体都必须出现的装饰项。
- 禁止把 `main-aside` 误写为来源页 `pageMode = SPLIT`；
- `media-summary + main-aside` 已登记；禁止在缺失真实媒体/Aside 时造假，或把双 Surface 套入额外共享白色 Card；
- 禁止将 360px Aside 等分为 50/50 两列或在外层增加共享白色容器。
- 禁止让 Main Tabs 同时切换、清空或替换 Aside；
- 禁止把对象 Core Metrics 误写为来源台账列表汇总，或用虚构值补齐 4 项。
- 禁止在 Drawer Shell 中复制 Common Field Grid 或 File List 样式；
- 禁止用 `2006:3706` 的示例字段或文件数据填充真实详情。

## 12. 验收

- [ ] 已分别选择 `detailDrawerVariant` 与 `contentLayout`，并使用已登记组合；
- [ ] 充足桌面视口下目标宽度在 960–1280px，Figma 校准目标为 1280px；
- [ ] Height = full-height，Radius = 0px；
- [ ] 3 类 Drawer 都复用 348:2217 同一 Header 结构，Header 48px、左右 Padding 12px、左侧两段文字可选 / gap 10px；
- [ ] Primary / Secondary 按 Button Owner 的 10px 内边距和主题样式渲染，动作顺序为 Primary → Secondary → Close；
- [ ] Content 使用 12px Padding 并是独立 Scroll Owner；
- [ ] 次要操作在窄屏可通过“更多”访问，主操作和关闭不被遮挡。没有明确 PRD 依据时 Footer Actions 和底部占位均不存在。
- [ ] Close 后来源状态与焦点可恢复；
- [ ] 1024×576 / 200% zoom 下媒体、动作、Tabs 与正文可访问；
- [ ] `main-aside` 桌面为弹性 Main + 360px Aside + 12px Gap，Compact 为 Main → Aside 单列；
- [ ] `regular + main-aside` 有真实指标时在分栏前使用对象 Core Metrics；Main Tabs 只控制 Main；
- [ ] `regular + single` 的 Common Field Grid / File List 已复用 Body Owner，并按真实数据条件渲染；
- [ ] 未生成虚构媒体、指标、标签或操作。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：standards-showcase/figma/drawer-regular](../../../references/visual-assets/standards-showcase/figma/drawer-regular/source.png)
- [Figma 源 PNG：standards-showcase/figma/drawer-main-aside](../../../references/visual-assets/standards-showcase/figma/drawer-main-aside/source.png)
- [Figma 源 PNG：standards-showcase/figma/drawer-media-summary](../../../references/visual-assets/standards-showcase/figma/drawer-media-summary/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。页面源只用于未冲突的空间及结构校准。
