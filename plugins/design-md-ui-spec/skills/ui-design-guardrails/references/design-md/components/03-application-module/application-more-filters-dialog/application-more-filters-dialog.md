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
ApplicationMoreFiltersDialog / 435:2401 (reference 400×240, R20, clipped)
├─ Header / 435:2336 (400×48; pad top/bottom 8, left/right 12)
│  ├─ Title / 435:2337 (更多筛选, 16/20px)
│  └─ Close / 435:2338 (Foundation Icon Button, 32×32)
├─ Body / 435:2339 (400×136 reference, pad 12)
│  └─ Filter Grid / 435:2340 (376×116; two columns)
│     ├─ Column 1: ApplicationFilterMenu.Trigger / 183×32
│     └─ Column 2: ApplicationFilterMenu.Trigger / 183×32
└─ Shared Footer / 435:2347 (354:2226, 400×56)
   └─ 操作按钮#354:3 / real SLOT, right aligned, gap 4
      ├─ 取消 (Secondary, 48×32 sample)
      ├─ 清空 (Secondary, 48×32 sample)
      └─ 筛选 (Primary, 50×32 sample)
```

- Header / Body / Footer 三段首尾连接：**48 + 136 + 56 = 240px**，不另加一张卡片或 12px Header-to-Body Gap。Root 画板宽 400px、高 240px、**Radius 20px**（`cornerRadius=20`）、`clipsContent=true`，无可见 Root Fill、Stroke 或独立 Drop Shadow。
- **真实主题背景**绘制在各段的 Fill，而不是 Root：`435:2336`、`435:2339`、`435:2347` 均使用 Figma `主色中性色/导航背景` (`VariableID:11:131`)；Light `#FAF9F7`，Dark `#2F2D32`，由 Theme Owner 的双模式 Alias 解析。不得把 Root 的空 Fill 生成透明悬浮弹层，也不得将 Light 白色写死到 Dark。
- Header 16/20px Primary Text，右侧 Close 是现有 32px Foundation Icon Button（内部 16px `icon/关闭`），样式与状态回到 Foundation Button；Header 分区含 0.5px 级内阴影边缘，Footer 含对应相反方向边缘，具体来源为 Figma 已登记的 Effect Style，**不新增可见 1px Border**。
- Body 为 12px 四周 Padding；`435:2340` 是实际 **2 列 GRID**，列间距 **10px**、行间距 **10px**。画板宽 376px，示例每列 `(376−10)/2=183px`、每个 Trigger 高 32px；这不是所有屏幕强制固定 183px 的绝对宽。
- Footer 使用真正共享组件 `354:2226 / 弹窗操作`：高度 **56px**、四边 Padding **12px**、Actions Group Gap **4px**。实际 Button 内容由调用方提供，不用静态组件外面另造一套 Footer。按钮高度 32px / 主要蓝色与二级渐变表面均归 Foundation Button。

## 3. 内容字段与 Filter Trigger

- Figma GRID 内 `435:2341` 至 `435:2346` 有**6 个示例** Trigger（3 行×2 列），全部是 `39:2328 / 快捷筛选` 的 INSTANCE：首项 `435:2341` 使用 `39:2349 / 已选择`，另五项使用 `39:2322 / 默认`。屏幕上重复的“筛选名称”是演示 Placeholder，**不是固定六个字段**，不能当作 6 个真实业务字段。
- 每个字段结构为 `label` + 16px Chevron，Trigger **高 32px、Radius 12px、左右 Padding 10px、文案/箭头 Gap 2px**。Default/Hover/Pressed 采用 Shared Interaction Surface 双端 Gradient/高光；Selected closed 用 Default Gradient + Primary Label + Chevron Down；Open 用 Primary 6% Solid + Chevron Up。**不应使用普通 Foundation Select 白底描边替换这些 Trigger**。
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

**定位模式 Gap**：Figma `435:2401` 只有独立组件，尚无从 `39:2626 / 更多` 到该弹窗的 Click / Overlay 连线，也未定义遮罩/锚点。业务如采用模态需 `role=dialog`、`aria-modal`、焦点陷阱与遮罩/关闭策略；如采用触发器附近的非模态弹层，仍须提供弹层命名、`aria-expanded`/`aria-controls`、Esc 关闭和回焦，避免同时显示多个弹层。**不能因为画板是 400px 就推断它一定居中或一定右侧贴边**。

## 5. 源设计需要复查的两个细节（Spec Gap，非本次修复）

- **伪 Slot**：`435:2339 / 内容插槽` 的真实 Figma `type=FRAME`，整个 `435:2401` 的 `componentPropertyDefinitions={}`，因此**不是正式可替换 SLOT**。若以后希望在 Figma 实例中直接替换整块 Filter Grid，应在源 Figma 将 Frame 暴露为 SLOT Property；规范运行时可以由 `availableFields` 受控渲染，不允许在文档里谎称 Figma 已绑定 SLOT。
- **Body Padding 与固定高度存在 4px 数值冲突**：Body 高 **136px**，Padding Top/Bottom 均 12px，而 Grid 固定高 **116px**，数学上需要 `12+116+12=140px`；当前 Figma 因 `clipsContent=true` 底部有效空白仅约 8px。实际生成应让 Body 按内容自适应高度并保留 12px 下内边距，或由设计师明确调整 136/12 的其中一项；禁止为压进 240px 而裁掉第三行 Trigger。
- **Root Padding 重复风险**：Figma `435:2401` 的 `paddingBottom=56` 元数据与三段高度已经合计 240px 同时存在；生成 CSS **不要**在完整 48+136+56 结构后再额外叠加 56px Bottom Padding。正式以 Header/Body/Footer 三段视觉结构为准，保持 Footer 操作可见。

## 6. Responsive / A11y / Dark

- 400px 是 Figma 参考宽度，窄屏、1024×576 和 200% Zoom 时将 Dialog 宽度限制在有效 Viewport 内并留安全间距；如果不足两列，每行降为单列，保留 10px 间距与 32px 字段 Trigger。多字段时 Body 单独滚动，Header 48px 与 Footer 56px 始终可见，不能固定弹窗高 240px 导致字段裁切。
- 标题提供可访问名称；Close、取消、清空、筛选均有文字或 Accessible Label，Dialog 内顺序 Tab / Shift+Tab 可达，单个 Filter Menu 的 Esc 应先关闭当前菜单而不是丢弃整个弹窗，随后 Esc 才关闭弹窗；焦点在关闭后返回入口。
- 所有 Surface、文字、渐变与选中颜色依其 **Theme Owner** 切换 Light/Dark。Figma Light 截图无法证明完整 Dark 弹窗、场景焦点或对比度已经通过；必须做实际视觉与键盘检查。

## 7. 禁止事项与验收

- 禁止将这个 400px 轻量筛选弹窗当成 `Foundation Dialog` 的通用“新建 680px”Form Dialog 模板；禁止复制六个「筛选名称」或首项预选作为业务默认值。
- 禁止把 `内容插槽` 的 Frame 误报为真正 Figma SLOT、把 Footer 的真实 Actions SLOT 说成普通 Frame；禁止将 Footer 三个示例按钮私有复制出 Foundation Button 系统。
- 禁止将弹窗内「清空草稿」与 Toolbar Tag「清空已应用」混为一个即时操作；禁止自行假设 Figma 上已存在 `NODE` 打开弹层的原型。

- [ ] 当前源节点 `435:2401` 400×240/R20/clip 的 Header48、Body136、Footer56 正确复用各 Owner；Body 高度按实际字段数扩展而不裁切。
- [ ] 2 列 GRID、10px 行列 Gap、183×32px 画板筛选 Trigger，全部复用 `ApplicationFilterMenu` 的真实五态与业务字段数据。
- [ ] Footer `435:2347` 引用真实 `354:2226 / 弹窗操作` 与 `操作按钮#354:3` SLOT；按钮顺序取消→清空→筛选，二级/二级/主要，与真实回调一致。
- [ ] Draft 与 Applied 分离；取消/关闭丢弃 Draft，弹窗清空只改 Draft，筛选成功才更新 Query/Feedback/Pagination；失败保留 Draft。
- [ ] 内容名为「插槽」却是 FRAME、Body 高度与 Padding 差 4px、Click Overlay 连线未建三个缺口明确保留给 Figma 设计源处理，不得假称已通过完整交互验收。
- [ ] 1024×576 / 200% Zoom、键盘、焦点回归、Light/Dark 和错误状态在真实生成页面中单独验收。
