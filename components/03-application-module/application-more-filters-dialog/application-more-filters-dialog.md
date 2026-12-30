---
component_id: application-more-filters-dialog
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 更多筛选弹窗 / ApplicationMoreFiltersDialog

> Normative 2026-11-25。Figma: [435:2401 / 更多筛选](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=435-2401)。此文件是多字段筛选弹窗的**唯一结构、视觉和草稿交互 Owner**；`ApplicationQueryToolbar` 负责入口和组合位置，`ApplicationFilterMenu` 负责每个筛选 Trigger / Menu 的视觉，`Foundation Dialog` 负责适用的 Overlay / Focus 原语。

## 1. 定位、触发关系与边界

- 在 `84:2803 / 数据筛选搜索` 中，`更多筛选#248:0` 控制 `39:2626 / 更多`（66×32px，复用 `39:2328 / 快捷筛选` Trigger 外观）的可见性。该业务入口**打开本 `435:2401` 筛选弹窗**，不是打开/折叠隐藏的第 5 个内联 Quick Filter，也不是 `自定义筛选#248:1` 的 36×32px Icon-only 设置按钮。
- `ApplicationQueryToolbar` 中可配置的 Inline Quick Filters 仍最多 **4 项，全部直显**；弹窗中的 Filter Field 集合来自业务 Query Schema 的全部获授权筛选字段，**不受快捷栏“最多 4 个”限制**，但也不凭空增加字段。
- 这是**筛选/查询**弹层，非“新建业务对象”的 Form Dialog，不受新建动作专属 680–1280px、540px 下限约束；它也不是 PAGE TYPE、PAGE MODE 或新全局 Token。
- Figma `435:2401` 是独立 `COMPONENT`（**不是** `188:686 / 弹窗` 的第三个 Variant），无 Component Variant、无原型反应；Figma 画板没有明确记录 Overlay 遮罩、入口点击目标或定位方式。运行时关联入口是本规范的业务交互合同，不得伪称 Figma 已画好 Click → Open 连线。

## 2. Figma Anatomy / 层次

```text
ApplicationMoreFiltersDialog / 435:2401 (reference 400×244, R20, clipped, vertical HUG)
├─ Header / 435:2336 (400×48; pad top/bottom 8, left/right 12)
│  ├─ Title / 435:2337 (更多筛选, 16/20px)
│  └─ Close / 435:2338 (Foundation Icon Button, 32×32)
├─ Body = Filter Grid / 435:2340 (400×140, horizontal FILL, vertical HUG, pad 12)
│  ├─ Inner content 376×116; two columns, row/column gap 10
│  ├─ Column 1: ApplicationFilterMenu.Trigger / 183×32
│  └─ Column 2: ApplicationFilterMenu.Trigger / 183×32
└─ Shared Footer / 435:2347 (354:2226, 400×56)
   └─ 操作按钮#354:3 / real SLOT, right aligned, gap 4
      ├─ 取消 (Secondary, 48×32 sample)
      ├─ 清空 (Secondary, 48×32 sample)
      └─ 筛选 (Primary, 50×32 sample)
```

- Header / Body / Footer 三段首尾连接，Y 坐标依次 0 / 48 / 188：**48 + 140 + 56 = 244px**。Root 宽 400px、垂直 Auto Layout、纵向 HUG、**Radius 20px**、`clipsContent=true`、`itemSpacing=0`，无可见 Stroke 或独立 Drop Shadow。244px 是六字段示例高度，不是运行时固定高度。
- 根 `435:2401` 和底栏 `435:2347` 使用内容卡片 `VariableID:11:132`（#FFFFFF / #29272D）。仅标题 `435:2336` 保留 `主色中性色/导航背景`（`VariableID:11:131`，#FAF9F7 / #2F2D32）。直接子 Grid `435:2340` 没有独立 Fill。
- Header 16/20px Primary Text，右侧 Close 是现有 32px Foundation Icon Button（内部 16px `icon/关闭`），样式与状态回到 Foundation Button；Header 分区含 0.5px 级内阴影边缘，Footer 含对应相反方向边缘，具体来源为 Figma 已登记的 Effect Style，**不新增可见 1px Border**。
- Body 即 `435:2340`（Figma `Frame 1`）直接 Grid FRAME，横向 FILL、纵向 HUG、`clipsContent=false`，四周 Padding **12px**、两列行列 Gap **10px**。实际容器宽 400px、内宽 376px、每列 `(376−10)/2=183px`、每行 Trigger 32px；六字段内容高 `3×32+2×10=116px`，加上下内边距 **12+116+12=140px**。字段数增减时按真实内容自适应。
- Footer 使用真正共享组件 `354:2226 / 弹窗操作`：高度 **56px**、四边 Padding **12px**、Actions Group Gap **4px**。实际 Button 内容由调用方提供，不用静态组件外面另造一套 Footer。按钮高度 32px / 主要蓝色与二级单色填充表面均归 Foundation Button。

## 3. 内容字段与 Filter Trigger

- Figma GRID 内 `435:2341` 至 `435:2346` 有**6 个示例** Trigger（3 行×2 列），全部是 `39:2328 / 快捷筛选` 的 INSTANCE：首项 `435:2341` 使用 `39:2349 / 已选择`，另五项使用 `39:2322 / 默认`。屏幕上重复的“筛选名称”是演示 Placeholder，**不是固定六个字段**，不能当作 6 个真实业务字段。
- 每个字段结构为 `label` + 16px Chevron，Trigger **高 32px、Radius 12px、左右 Padding 10px、文案/箭头 Gap 2px**。Default/Hover/Pressed 采用 Shared Interaction Surface SOLID/高光；Selected closed 用 Default SOLID + Primary Label + Chevron Down；Open 用 Primary 6% Solid + Chevron Up。**不应使用普通 Foundation Select 白底描边替换这些 Trigger**。
- 菜单具体选项、Single/Multi/级联与选中状态由业务 Field Schema 提供；已有 `ApplicationFilterMenu` 与 `89:3754 / 选项卡常规` 只在真实选择类型匹配时复用，弹窗 Owner 不复制第二套单/多选 Item 样式。
- GRID 根据**真实筛选字段数**生成 0..N 个项，排列顺序由页面已登记字段 Schema 决定；无可用字段时必须显示明确 Empty/No Permission 状态而不是六个虚拟 Trigger，不执行无数据的“筛选”。候选字段不应与已配置 Quick Filter 偏好做强制四项截断。

## 4. 受控状态 / 推荐运行时交互合同

```text
open: boolean
availableFields: FilterFieldSchema[]
appliedFilters: AppliedFilter[]           # 页面 Query Owner 唯一事实
draftFilters: DraftFilter[]               # 弹窗编辑中状态
activeFieldMenuId?: string               # 同时只打开一个字段菜单
busy?: boolean                           # 提交中保护
onOpen / onClose
onDraftFilterChange(fieldId, value)
onClearDraft / onApply(draftFilters)
```

这是依据“更多筛选”业务用途整理的**规范运行时合同**，不是对 Figma Prototype 的虚假声明。用户启用该业务能力时：

1. **打开**：点击/键盘激活 Toolbar 中「更多」Trigger，打开 `ApplicationMoreFiltersDialog`；使用当前 `appliedFilters` 的业务条件深拷贝初始化 `draftFilters`，已有条件应在对应 Trigger 中回显“已选择”状态。只打开弹窗不发请求、不改结果集。
2. **字段编辑**：点击一个 32px Trigger 显示该字段的真实 Option Menu，在 `draftFilters` 中更新选择。菜单的打开/关闭/选中状态与键盘语义复用 `ApplicationFilterMenu`，不可直接更改已提交的列表 Query State。
3. **取消**（Figma Secondary `435:2306`）：关闭弹窗并丢弃未提交 Draft，不覆盖 `appliedFilters`、结果集或当前查询参数；Header Close / Escape 默认执行同一取消语义，并把焦点送回「更多」入口。
4. **清空**（Figma Secondary `435:2305`）：**仅清空当前弹窗 Draft**，使所有字段变为未选择，弹窗保持打开；该操作本身不直接清空列表已应用筛选。只有再次点击「筛选」才提交空 Draft。它不同于 Toolbar Feedback 中 `84:3009` 的「清空」胶囊，后者对已应用过滤条件直接执行列表级清除。
5. **筛选**（Figma Primary `435:2307`）：按页面业务合同校验 Draft 并触发 `onApply(draftFilters)`；提交成功后统一刷新当前 Result Set、有效分页（通常第一页）、已应用标签和各 Trigger 的 Selected 状态，再关闭弹窗。提交失败应保留 Draft 和弹窗，显示可访问错误提示，不伪报“筛选成功”。
6. **防重复提交**：Busy 时限制重复提交，不在未经确认成功前擦除当前列表结果；如页面允许不变更结果，Apply 也应根据真实差异决定请求。筛选不暗改 Sort、Search Keyword 或跨页 Selection 的业务语义，相关联动由 Query Owner 明确登记。

### 筛选浮层定位

2026-12-29 用户确认运行时行为。Figma `435:2401` 提供面板结构，未提供 Overlay 连线。**更多筛选和自定义筛选项共用「更多」按钮下方的非模态浮层位置**。两个入口各自维护内容和焦点，同时只显示一个面板。禁止全屏遮罩、全局居中、锁定背景滚动、背景 inert 和焦点陷阱。[列设置](../application-query-toolbar/application-query-toolbar.md#筛选和列设置排序)跟随列设置按钮，沿用非模态和关闭规则。新建与详情保持各自的容器规则。

- 默认左边缘对齐 `39:2626 / 更多`，示例沿用下拉间距 4px。仅在未提供「更多」时跟随实际入口。随滚动、缩放和工具栏换行重新定位，锚点离开可视区时关闭。横向防越界，下方空间不足时可上翻。保持标题和操作可见，内容区独立滚动。
- 实际触发按钮维护 `aria-expanded` 与 `aria-controls`，面板有可读标题。打开后聚焦首项，Tab 可离开。Esc 先收字段菜单，再关闭面板并回焦入口。再次点击入口收起，切换入口丢弃旧草稿。点外部取消且允许目标控件响应这次点击。
- 「更多」只在筛选成功时应用条件。「自定义」的显示与顺序按[筛选和列设置排序](../application-query-toolbar/application-query-toolbar.md#筛选和列设置排序)保存。

## 5. 本轮源结构修正与剩余设计缺口（2026-11-25）

- **内容结构已简化**：旧 `435:2339 / 内容插槽` 已删除；`435:2340 / Frame 1` 成为 Root 的直接 GRID FRAME。Root `componentPropertyDefinitions={}`，因此内容没有正式可替换 SLOT；运行时由 `availableFields` 渲染，不将普通 GRID 宣称为 Figma SLOT。Footer 的正式 Actions SLOT 不变。
- **4px 高度冲突已修复**：Body 从 136px 变为 140px；`12+116+12=140px`，第三行底部保留完整 12px。Root 六字段示例高度由 240px 更新为 244px，横向 FILL / 纵向 HUG 支持实际字段数量。
- **Root Padding 重复风险仍在**：Root `paddingBottom=56` 元数据仍存在，但实际 Footer 从 Y=188 到 244，Root 高 244px；生成时按真实 Header48 + Grid140 + Footer56 装配，不在 Footer 之后额外累加 56px。源 metadata 与可见几何不一致，不将其宣称为已修复。

## 6. Responsive / A11y / Dark

- 400px 是 Figma 参考宽度，窄屏、1024×576 和 200% Zoom 时将 Dialog 宽度限制在有效 Viewport 内并留安全间距；如果不足两列，每行降为单列，保留 10px 间距与 32px 字段 Trigger。多字段时 Body 单独滚动，Header 48px 与 Footer 56px 始终可见，不能固定弹窗高 244px 导致字段裁切。
- 标题提供可访问名称；Close、取消、清空、筛选均有文字或 Accessible Label，Dialog 内顺序 Tab / Shift+Tab 可达，单个 Filter Menu 的 Esc 先收起当前菜单，随后 Esc 才关闭非模态面板，见[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)。点外部目标时保留目标操作与焦点。
- 所有 Surface、文字、单色填充与选中颜色依其 **Theme Owner** 切换 Light/Dark。Figma Light 截图无法证明完整 Dark 弹窗、场景焦点或对比度已经通过；必须做实际视觉与键盘检查。

## 7. 禁止事项与验收

- 禁止将这个 400px 轻量筛选弹窗当成 `Foundation Dialog` 的通用“新建 680px”Form Dialog 模板；禁止复制六个「筛选名称」或首项预选作为业务默认值。
- 禁止复刻已删除的 `435:2339` 容器，或把直接 Grid FRAME 误作真实 SLOT；Footer 的真实 Actions SLOT 必须保留，不私有复制 Foundation Button。
- 禁止将弹窗内「清空草稿」与 Toolbar Tag「清空已应用」混为一个即时操作；禁止自行假设 Figma 上已存在 `NODE` 打开弹层的原型。

- [ ] 当前源节点 `435:2401` 400×244/R20/clip，Header48、直接 Grid Body140、Footer56，根与底栏用卡片色，标题用导航色；Grid 透明无独立 Fill，纵向 HUG，不裁切。
- [ ] 2 列 GRID、10px 行列 Gap、183×32px 画板筛选 Trigger，全部复用 `ApplicationFilterMenu` 的真实五态与业务字段数据。
- [ ] Footer `435:2347` 引用真实 `354:2226 / 弹窗操作` 与 `操作按钮#354:3` SLOT；按钮顺序取消→清空→筛选，二级/二级/主要，与真实回调一致。
- [ ] Draft 与 Applied 分离；取消/关闭丢弃 Draft，弹窗清空只改 Draft，筛选成功才更新 Query/Feedback/Pagination；失败保留 Draft。
- [ ] 旧内容容器 `435:2339` 已删除、4px 高度冲突已修复；直接 Grid `435:2340` 不是正式 SLOT，Click→Open 连线和 Overlay 位置仍未定义，Root paddingBottom56 不重复累加。
- [ ] 1024×576 / 200% Zoom、键盘、焦点回归、Light/Dark 和错误状态在真实生成页面中单独验收。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-module/application-more-filters-dialog](../../../references/visual-assets/application-module/application-more-filters-dialog/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。页面源只用于未冲突的空间及结构校准。


### 2026-12-10 字段内容对齐复核（Normative）

`435:2341..435:2346` 六个 Trigger 仍为 183×32px、R12、横向 FILL，内部 `primaryAxisAlignItems=MIN`、垂直 CENTER、左右 Padding 10px、Gap 2px。当前 Label 示例宽56px、局部 x=10，Chevron 16px、局部 x=68；两者紧邻且整体靠左，**不再将箭头推到字段最右端**。剩余空间在箭头之后。禁止 space-between、给 Label 强制 flex:1 或以普通 Select 的右对齐箭头替代。Root 400×244px、Header48/Grid140/Footer56 与两列10px Gap 均保持不变；源 paddingBottom56 元数据冲突仍存在。源图已原位替换。
