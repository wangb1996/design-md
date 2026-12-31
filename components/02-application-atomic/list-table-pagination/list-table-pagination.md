---
component_id: list-table-pagination
system_layer: application-atomic
category: application-lists
spec_version: v2.0.0-draft
---

# 列表分页 / ListTablePagination

## 1. 定位

统一展示记录范围、总记录数、每页条数、当前页和前后翻页动作。组件只负责分页交互，不请求数据、不持有列表记录。

## 2. Props / Business State

- `totalRecords: number`、`pageSize: number`、`currentPage: number`（1-based，均由列表 Owner 控制）
- `pageSizeOptions?: number[]`、`onPageChange(page)`、`onPageSizeChange?(size)`
- `showFirstLast?: boolean`、`showPageJump?: boolean`、`onPageJump?(page)`
- `renderPageSizeControl?(context)`：仅允许业务定制选项与数据，不得改变本页的视觉/可访问性合同

本组件**不请求数据、不管理 Result Set、不自主产生分页记录**。`pageCount = ceil(totalRecords / pageSize)`；`totalRecords=0` 时不能伪造第一页有数据。边界、是否重置页码、查询和分页协同均由 `ApplicationRecordList` 持有。

## 3. Figma Source / Anatomy（2026-11-24 实时复核）

Figma `123:5483 / 列表` 的 `142:1535 / 分页元素` 现有 **20 个正式 Component Variant**，`143:1724 / 分页行` 是独立 56px Component，组合在 Table Assembly `375:2137` 的 Pagination 实例中；没有第七种 Page Type 或新的页面模式。

```text
ListTablePagination / 143:1724 / 862×56px reference
├─ Summary: 每页 {pageSize} 条，共 {totalRecords} 条数据 (14/20px)
├─ Page-size Trigger: 筛选/选择 Trigger visual / 97×32px reference
├─ First / Previous (each 32×32px)
├─ Number Item / Current Number / Ellipsis (each 32×32px)
├─ Next / Last (each 32×32px)
└─ Jump (conditional): 第 + Form Input 64×32px + 页
```

Footer 使用 Auto Layout Horizontal；参考宽 **862px 不是 CSS 固定宽**，高 56px，Padding Top/Right/Bottom/Left **12px**，所有紧邻组件 Gap **4px**。Figma Root Fill 为 `主色中性色/内容卡片` Alias（Light `#FFFFFF`，Dark 由 Theme Owner 解析），**在同一 Table/List Surface 内连续衔接**，不另造白色分页 Card、独立分隔线或固定 862px 的内容宽。

分页栏内边距属于组件自身。列表和分栏的外围留白遵循[列表面板底部间距](../../03-application-module/application-page-layout-container/application-page-layout-container.md#列表面板底部间距)，不得通过裁减分页栏自身内边距来消除重复留白。

Figma 示例 `每页 20条，共1094条数据`、页码 `1/2/19/20`、跳转输入和选项 `每页20条` 都是画板演示内容；数据一律取当前真实 Result Set / `pageSize`。左侧 Summary **当前优先使用 Figma 句式** `每页 {pageSize} 条，共 {totalRecords} 条数据`，不是旧版默认 `显示 {start} 到 {end} 条记录`；若业务明确要求范围信息才可以额外显示准确 `start/end`，不能用假范围。

## 4. Figma 分页元素变体矩阵（20/20）

| `类型` | 正式 `状态` / Figma 节点 | 数量与限制 |
| --- | --- | --- |
| `数字` | `默认 142:1534`、`移入 142:1536`、`点击 142:1544`、**`选中 394:2759`**、`禁用 142:1550` | **5**；只有数字类型有正式 `选中` Variant |
| `省略` | `默认 142:1572` | **1**；16px `icon/更多`；Figma 未证明点击后一定弹出菜单 |
| `上一` | `默认 142:1552`、`移入 142:1560`、`点击 142:1566` | **3**；16px 返回图标，正式 Figma 集内没有单独禁用态 |
| `下一` | `默认 142:1556`、`移入 142:1562`、`点击 142:1568` | **3**；16px 进入图标，正式 Figma 集内没有单独禁用态 |
| `第一` | `默认 142:1638`、`移入 142:1640`、`点击 142:1642`、`禁用 142:1656` | **4**；16px 首项图标 |
| `最后` | `默认 142:1623`、`移入 142:1625`、`点击 142:1627`、`禁用 142:1660` | **4**；16px 末项图标 |

此前曾显示的 `394:2761 / 2763 / 2765 / 2767`（上一/下一/最后/第一“选中”）**不在最新 `142:1535` 正式组件集内**，不能当作四个可用 Variant 自动生成。运行时只有当前**数字页码**需要持久选中语义；翻页方向的点击/按下不是“选中一个方向”。

## 5. 视觉状态与共享交互表面（Normative）

所有正式 Pagination Element 均为 **32×32px、12px Radius、6px 四边 Padding**；数字文字 `14/20px Regular（400）`，各方向/Icon 为 **16×16px**。默认、Hover、Pressed 复用 `06-基础通用规范/07-交互表面/交互表面.md` 的变量与可见效果，**不得**退化为旧的白底 + `#DBD9CE` 1px Border 或 Primary 6% 单色 Hover。

| 状态 | Figma Surface | Foreground / Effect | 交互解释 |
| --- | --- | --- | --- |
| `默认` | SOLID `VariableID:349:2167`（4%） | `按钮高光`：两层 0.5px INNER_SHADOW，无背景模糊；**无可见 Stroke** | 常规页码、首/末/前/后与省略项默认 |
| `移入` / Hover | SOLID `VariableID:349:2169`（8%） | 同样有 `按钮高光`；数字与可交互方向图标转 Primary | Pointer Hover，不改变 `currentPage` |
| `点击` / Pressed | SOLID `VariableID:349:2171`（12%） | **无高光、无可见 Stroke**；数字与可用方向图标 Primary | 临时按压状态，不代表当前页 |
| **`选中` / Current** | **`color.primary` 15% Solid**，Figma `VariableID:89:3325 / 主色背景点击` | **1px INSIDE Primary Stroke**（`VariableID:11:136`）+ Primary 文字 `#0063C8`，没有高光 | **仅数字页码**持久表现，受控 `currentPage` + `aria-current="page"` |
| `禁用` / Disabled | 仍为默认 4% SOLID 与高光（**不是无背景白色块**） | 数字 `#B9B8B6`，方向图标遵循可访问的禁用视觉；不响应操作 | Figma 明确给出了数字、第一、最后的禁用变体；Prev/Next 禁用视觉没有独立正式变体 |

**禁止把 `142:1544 / 点击` 的 Pressed 单色填充永久当作 Selected。** 必须使用新增 `394:2759` 的 15% Primary Surface + 可见 1px 内描边，`aria-current` 与真实页码同步。Selected 的 15% 不等于旧文档写的 6%，也不得将 Selected 描边套到默认/Hover/Pressed/Disabled。

[分页元素 142:1535](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=142-1535)的数字各态均用 14/20px Regular。移入其他页码或可用方向键时，文字或图标转主色，当前页仍保留主色数字、15% 主色底与 1px 内描边。指针停留在当前页时保留选中样式。按下非当前页仅显示临时按压态，松开并切页成功后再转移选中态。焦点轮廓独立显示。禁用项不响应悬停和按压。

Pressed 结束后应按真实 `currentPage` 重新计算最终显示（若请求尚未完成则等待列表 Owner 状态）；Figma Prototype 中的 `MOUSE_UP` 跳转只证明视觉 Demo 连线，不代表网络请求成功或真实数据翻页已完成。

## 6. Page Size / Jump Control

- `143:1724` 的 Page-size Trigger 实例是 Figma `39:2322`，来自组件集 `39:2328 / 快捷筛选`；**仅复用其 32px SOLID Trigger / Chevron 视觉**（画板当前 97×32px），实际行为是 `pageSizeOptions` 单选与 `onPageSizeChange`，不是往业务 QueryToolbar 新增一个数据筛选条件。
- Page Size 下拉菜单按 DropdownMenu 的[单行选项宽度](../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#单行选项宽度)展开，在页脚靠右时优先调整面板位置。
- 此 Trigger 的 Default/Hover/Pressed/Open 对应 `ApplicationFilterMenu` 的已登记视觉状态（包括箭头变化和隐藏 Stroke）。Page Size Menu 内容与选择反馈必须按实际业务选项决定，当前 Figma Footer 未展示一个可据此锁定选项数的展开菜单；不能把表单 `FoundationSelect` 白底渲染逻辑套回此 Trigger。
- Page Size 默认标签为 `每页 {pageSize} 条`，选项只有 `pageSizeOptions` 有可信选项时才出现；选中项保留 Check/Radio 和可访问当前值语义。`pageSize` 变化是否重置到第一页由列表 Owner 统一处理，不能由视觉 Component 私自重置。
- `第 + Input + 页` 为 Figma Jump 结构，输入框使用 `89:3614 / 表单/输入 / 默认`（**64×32px**）；仅业务支持有效跳转时启用。输入仅接受 `1..pageCount` 的整数，失效页码不得触发 `onPageJump`；Enter 和明确确认动作必须可操作。Figma 里并没有能证明跳转接口成功的真实行为。
- Figma 页码 Item 是 32px 的最小目标；窄屏/200% Zoom 不得压缩到 32px 以下。跳转项和低优先级页码可以依业务响应式策略收起，但必须保留 Summary、必要 Page Size 入口、上一/当前/下一和焦点路径。

## 7. 交互与无障碍

- `totalRecords`、`currentPage`、`pageSize` 来自同一个 Result Set；Filter/Query/Page Size 变更时，上层必须保证页码合法、数据不串页；`totalRecords=0` 显示真实 0 条并禁止无意义翻页。
- Current Number 使用 `aria-current="page"` 或等价语义；不可将 Pressed/Hover、`focus-visible`、业务行 Selection 混为同一个状态。数字页码与方向按钮须有明确 `aria-label` 和键盘 Enter/Space 操作。
- 第一页时 `First` / `Previous` 不可操作；末页时 `Next` / `Last` 不可操作。Figma 对 First/Last 有禁用组件，对 Prev/Next **尚无正式禁用变体**：运行时仍必须语义禁用，并按已有 Theme 弱化语义保证可读；**不可杜撰“Figma Prev/Next Disabled”源图**，需要精确视觉时登记 Spec Gap。
- 省略项只是当前 Figma 的 Default 图标组件；没有证实其具有打开菜单或跳页行为，默认用于呈现省略范围。只有产品真实定义跳页交互时才变成可操作控件。
- 若 `showPageJump` 为真但未提供有效 `onPageJump`，不生成可提交的假输入；所有边界变化、加载中状态和错误回显仍由真实分页数据/动作管理。

按[跨页勾选与全选匹配结果](../../../components/03-application-module/application-record-list/application-record-list.md#跨页勾选与全选匹配结果)核对换页和调整每页条数后的勾选。分页组件只展示查询结果总数，不自行清空或扩展选择。

## 8. 响应式、禁止事项与验收

- 不固定 Figma Footer 862px 宽度；使用同一 Table Surface 中的弹性 Footer，业务真实需要时可重新排布或收起跳页和部分数字页码；200% Zoom 下摘要、前后页、当前页保持可达。
- 不在 Footer 外新建 Card；不得将 Table 与 Footer 因 Figma 演示中的边框/颜色拆分，也不得让 Page Size Trigger 变成 QueryToolbar 的业务 Filter。
- **不得**生成 6% Primary 的“当前页”底、永久 Pressed 单色填充、普通白底中性 Border、未绑定的临时 CSS Glow，或固定的“20条/1094条”演示数据。

验收门禁：
- [ ] 正式 `142:1535` 按 **20 个 Variant** 渲染，`394:2759` 是数字 Selected 唯一持久页码态，不把临时 Pressed 当 Selected；
- [ ] Default 4%、Hover 8%、Pressed 12% 共享 SOLID；Default/Hover/Disabled 有精确高光，Pressed/Selected 无高光；未选页码无可见 Stroke；
- [ ] Current Number 为 Primary **15%** Solid + **1px INSIDE** Primary Stroke + `aria-current`，不再使用旧 Primary 6% / Pressed 规则；
- [ ] Footer **56px / 四边 Padding 12px / Gap 4px**；正文 14/20px、Item 32×32px/R12、方向 Icon 16px；
- [ ] Page Size 使用 `39:2328` Trigger 的状态皮肤并与 Query Filter 语义隔离；Jump 使用 64×32px 正式 Form Input 与有效页码校验；
- [ ] 数据、分页、业务权限真实受控；无真实分页时不生成假的 Page Items；Disabled、Keyboard、Dark Theme、1024×576/200% Zoom 均可操作。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-atomic/list-table-pagination](../../../references/visual-assets/application-atomic/list-table-pagination/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。源组件集编辑器边界不属于运行时描边。
