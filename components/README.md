# Components / v2.0 Component Contracts

> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../01-设计Token.md`  
> 全局生成合同：`../GENERATIVE-SPEC.md`

---

## 1. 定位

`components/` 是可复用组件的正式规范层。

组件规范必须做到：**只凭本仓库即可确定组件结构、视觉、状态、交互和响应式行为。**

不得要求生成器访问外部源码、Catalog、Registry、测试文件或第三方 UI Framework 才能还原组件。

---

## 2. 目录层级

```text
components/
├─ 01-foundation/
├─ 02-application-atomic/
└─ 03-application-module/
```

### Foundation

最基础的 UI Primitive，例如 Button、Card、Dialog、Input、Tabs 等。

### Application Atomic

带有稳定应用语义但仍可独立复用的原子能力，例如 SearchField、FilterMenu、Selection Checkbox。

### Application Module

由多个 Primitive / Atomic 能力组合出的稳定应用结构，例如 Page Header、Query Toolbar、Secondary Navigation、Metric、Detail Drawer。

组件层不创建 Page Type 或 Page Mode；页面空间结构由 `03-页面布局/` 持有。

---

## 3. v2.0 Token 规则

组件 Normative MD 只使用 `01-设计Token.md` 的 Foundation Token：

```text
Typography
Spacing
Radius
Color Primitive
```

统一写法：

```text
<Token ID> (<resolved value>)
```

例如：

```text
Body = font.size.14 (14px) / line.height.20 (20px)
Gap = space.2 (8px)
Radius = radius.12 (12px)
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Focus = color.primary (#0071E3)
```

### 3.1 组件局部几何

以下内容不写回 Foundation Token，而由组件自己登记：

```text
Control height
Component width
Icon size
Indicator thickness
Grid columns
Drawer / Dialog width
Table row height
Component-specific breakpoint behavior
```

### 3.2 禁止历史 alias / 转发层

Normative MD 与 Derived CSS 都不得重新建立隐藏的语义 Token 层。

禁止：

```text
--application-*
--ui-*
--component-token-*
application-default-*
--ds-color-surface
--ds-color-text
--ds-color-text-secondary
--ds-color-text-placeholder
--ds-color-border
--ds-color-hover-neutral
--ds-color-application-accent
--ds-color-overlay
--ds-color-danger
var(...) 作为 Normative MD 的唯一设计说明
```

语义需要在组件 MD 中直接映射到 Foundation Token ID + resolved value，例如：

```text
Surface = color.neutral.bg.1 (#FFFFFF)
Text = color.neutral.fg.4 (#1F1E1A)
Border = color.neutral.bg.5 (#DBD9CE)
Focus = color.primary (#0071E3)
```

Derived CSS 只允许消费 `01-设计Token.css` 中当前真实存在的 `--ds-*` Foundation mirror，或者使用组件 Owner 已登记的局部字面值。

---

## 4. 组件 MD 最低合同

每个 v2 Ready 组件至少回答：

```text
component_id
role / responsibility
anatomy
reference DOM
content / data contract
variants
states
interaction
foundation token mapping
local geometry
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

如果缺少其中一项且影响确定性生成，应标记 Spec Gap。

---

## 5. CSS 角色

组件 CSS 是 **Derived / Non-normative Reference CSS**。

规则：

1. 只导入根 `01-设计Token.css`；
2. 只使用当前实际存在的 `--ds-*` Foundation mirror；
3. 组件局部几何可以使用 Owner MD 已登记的字面值；
4. 不定义第二套全局 Token 或组件级 Token 转发层；
5. 不通过外部 CSS Module 或第三方框架默认样式补齐缺口；
6. CSS 与 MD 冲突时，修正 CSS，使其符合 Normative MD。

---

## 6. 状态色与语义色

Foundation Token 只提供基础色值，不提供全局 `success / warning / danger / accent / surface / focus / overlay` alias。

组件若需要语义映射，必须在自己的 MD 中明确登记，例如：

```text
Primary / Focus = color.primary (#0071E3)
Success = color.success (#0DBE73)
Warning = color.warning (#FF7B00)
Danger = color.danger (#E11919)
Surface = color.neutral.bg.1 (#FFFFFF)
```

不同 Owner 不得通过隐藏 alias 建立第二套不可见的全局语义层。

如果组件需要 Foundation 未登记的新基础色值，先视为 Spec Gap；只有确认其已经具备跨组件、跨页面的 Foundation 价值后，才修改 `01-设计Token.md`。

---

## 7. 响应式

所有组件继承：

`../06-基础通用规范/01-视口适配/视口适配.md`

组件只登记自身响应行为，例如：

- 是否换行；
- 哪些辅助信息可隐藏；
- 自身局部宽度如何压缩；
- 是否拥有横向滚动；
- 200% zoom 下如何保持可访问。

组件不得重新定义全局 viewport breakpoint。

---

### Finance Module 的新增 Owner

`03-application-module/application-invoice-document/application-invoice-document.md` 负责当前 GAP Design Kit 电子发票的 read/edit 结构、局部几何和编辑响应；它是新增业务组件，不在 Foundation 建立第二套输入/表格，也不把 Figma 示例上升为税务、冲红或会计处理流程。

## 8. v2 Ready 门禁

- [ ] 不依赖外部仓库/源码/Catalog；
- [ ] MD Token 全部来自 `01-设计Token.md`；
- [ ] Normative Token 引用包含 resolved value；
- [ ] 不再使用 `--application-* / --ui-* / --component-token-*`；
- [ ] 不再使用已删除的 `--ds-color-surface / text / border / application-accent` 等旧 alias；
- [ ] 局部几何由组件 Owner 明确登记；
- [ ] CSS 只消费当前存在的 `--ds-*` Foundation mirror；
- [ ] 状态、Responsive、A11y、验收完整；
- [ ] 1024px 和 200% zoom 有确定行为；
- [ ] 单独提供 design-md 即可还原组件。


---

## GAP Design Kit 全库盘点索引（Informative / 首次 2026-11-23，更新至 2026-11-24）

设计来源：Figma `PS4I3rCMCtVQzYouWtQtKP`。本节仅用于规范维护与覆盖审计；**生成时关键尺寸、状态、交互仍以对应唯一 Owner 文档为准**，不因本索引复制造型参数。

当前盘点：此前全库 10 页基线为 42 Sets / 279 Nodes；本次复核图标页新增 1 Set / 4 Nodes 后为 **43 个 Component Sets、283 个 Component Nodes**（含变体，不代表 279 个独立业务组件）、**124 个变量**（基础 **61** 个、`浅色/深色` 两个 Mode；应用 **63** 个、仅 `浅色` Mode）、8 个 Effect Styles。前次检查发现的 91 个交互节点和 124 条原型反应属于**此前快照**，本轮未重新统计全部 Prototype 连线；完整视觉回归尚未执行。

| Figma 页面 | Component Sets / Nodes | 主要对应 Normative Owner / 处理结果 |
| --- | ---: | --- |
| 框架结构 | 11 / 39 | `02-应用外层框架`、Primary/SecondaryNavigation、ModuleSwitcher、GlobalSidebar；身份区/平台侧栏已校准 |
| 数据更新、操作 | 2 / 9 | ApplicationPageHeader（3 类型×2 布局=6）与数据更新（3 状态）；有操作真实 SLOT、12/16px 时间文字、12px 刷新图标、上下 Gradient Accent 均已校准；SystemButton 复用 Foundation Button |
| 图标 | 3 / 61 | 全局 Icon & Asset Contract；新增 `445:2514 / 气泡` 4 个方向 Variant，由 Foundation Tooltip 持有视觉/运行时合同 |
| 标签 | 1 / 15 | Foundation Badge；3 尺寸 × 5 色调已校准 |
| 按钮 | 1 / 21 | Foundation Button；32px 基准已校准；共享双色标与高光由跨组件交互表面 Owner 持有 |
| 搜索筛选 | **1 / 9** | 新增 `435:2401 / 更多筛选` 独立 Component（400×244 / 双列 Grid / 3 个 Footer Actions）；查询组合 `84:2803` 仍保留 2 SLOT + 6 Boolean，弹窗独立 Owner |
| 输入选择 | **11 / 60** | Input、Select、Combobox、Field、Checkbox、RadioGroup、Switch、日期元素；较上轮另增 5 个节点（含日期元素衍生态），**尚未按本次更多筛选任务审查其视觉/交互** |
| 列表 | **7 / 47** | `375:2350 / 表体行`分级、`375:2137 / 表格组合`与 BatchBar；`142:1535 / 分页元素`新增数字 Selected `394:2759`，现为 20 正式 Variant，56px Footer 校准 |
| 抽屉弹窗 | **5 / 20** | 原 Drawer / Dialog Owner 仍有效；新增 `380:2530 / 统计` 组件集和两个新统计变体，本次仅核对数量，**不声称已完成其视觉与业务 Owner 审查** |
| 财务组件 | 1 / 2 | 新增 ApplicationInvoiceDocument Owner；只读/编辑两种发票视图 |

**已确认的限制 / 维护待办**：

- Figma 基础变量集现含 `浅色` / `深色`，应用变量仅有 `浅色` 模式但存在 Alias；这证明已登记主题基础色，**不代表所有组件的 Dark 视觉态都已验收**。Theme 映射以 `06-基础通用规范/06-主题适配/主题适配.md` 为唯一 Owner。
- Switch 两个变体的 `Mouse Enter` 原型连线具有空目标；其 `On Click` 双向切换目标正常。不可将空目标原型当成设计行为。
- Figma 存在 `Property 1`、`Variant2`、`类型10` 等非语义化命名，后续可在原 Figma 文件逐步改名，但不影响本仓库使用稳定组件 ID。
- Icon 需要官方 Lucide SVG 的实际几何核验与离线资产验证；本次只完成图标语义/尺寸/变换核对，不声称所有 SVG 已逐一与 Lucide 对应。
- 某些旧 Foundation 中性色阶（例如仍有历史 Hover 色和数值重复项）缺乏最新 Figma 一一映射证据，不能凭猜测改成其它色值；合并前应人工评估保留或去重。
- **本次已完成组件结构、Token、局部视觉属性与原型的批量对照及 Markdown 校准；尚无所有生成页面的自动化视觉截图对比、完整 A11y/Responsive 执行结果。**

### GAP Design Kit 2026-11-24 增量（Informative）

- 相较 2026-11-23 盘点，组件从 259→260→**261**：先新增 `348:2217 / 抽屉头部`，随后新增 `354:2226 / 弹窗操作`；三种 Drawer 统一复用 Header，普通/提示 Dialog 统一复用 Actions Footer。组件集仍为 38、页面仍为 10。
- 本地变量依次 **110→116→118→120**：六个 `按钮背景/*` 渐变端点；后新增 `容器色/5`、`主色中性色/线条浅`；再新增 `中性色/白50`、`主色中性色/文字白`。基础变量集在本轮新增四个不透明辅助背景色后现为 **61 项**、应用变量集仍为 **63 项**；效果样式维持 8 项，包含 `按钮高光`。
- Button 目前 **15/15 个可见 Gradient 节点已绑定两端 Gradient Stop**；最后修正的 `89:3071 / 危险 Hover` 绑定 `VariableID:349:2169 / 349:2170`，并已去掉隐藏 Solid + 未绑定渐变的旧层级。2/15、11/15、14/15 为历史盘点数据。Search 5 个、Quick Filter 4 个先前核验的渐变保持共享色标规则。
- 当前依然为 91 个有交互的组件节点、124 条原型反应；没有新增交互连线数量的证据。
- 以上是已核实的结构与样式变化，不能据此断言文件其它非组件节点没有微调。


### GAP 2026-11-24 二次深度检查（维护索引）

- **跨组件表面**：Figma `24:2110` 的 Button、`39:2199` 的 Search、`39:2328` 的筛选 Trigger、`39:2304` 的 Query Result Summary 共用双色标及 `按钮高光`；新增唯一规范 `06-基础通用规范/07-交互表面/交互表面.md`，各 Owner 按自身状态采用。普通表单 Input/Select、Table、Badge 未升级为渐变。
- **主题状态**：Figma 基础/应用变量总计 **124**；`线条浅` 指向 `容器色/5`，`文字白` 指向不透明 `中性色/白`，而非 `白50`。背景/前景配对不能靠相似命名推导。
- **仍待验收的设计缺口**：Button 15/15 可见 Gradient Stop 绑定已完成，**不再存在 Button 渐变绑定债务**；但 Search `has-value` 示例含 Focus Ring、失焦+有值组合仍未单独登记，且部分 Dark 小字 Primary/Danger/三级文字对比度不足 4.5:1。上述情况仍需视觉与 A11y 验收；本次 Figma 只读核验，没有代替设计评审。
- **组件命名治理**：筛选激活态上收起箭头，筛选已选但未展开为下拉箭头；Figma 的 Badge `Property 1` 和 Button `类型10/类型11` 仍需设计源语义化命名。


### GAP Design Kit 新增 Dialog Footer（2026-11-24 最终补录）

Figma `354:2226 / 弹窗操作` 是独立 Component，尺寸 680×56px，四边 Padding 12px、按钮间 Gap 4px、背景主题导航 Surface，含可复用真实 `SLOT` 属性 `操作按钮#354:3`。它已经被 `188:685 / 默认` 和 `188:687 / 提示` 弹窗复用，规范由 `components/01-foundation/foundation-dialog/foundation-dialog.md` 持有，FormDialog 只消费。Figma 左侧的“共100条数据，当前第6条”是样例文案，不允许静态生成。此段所述组件新增当时为 **261** 个 Component Nodes、38 个 Component Sets；现行总数以本文件顶部索引的 **283 Nodes / 43 Sets** 为准。


### 2026-11-24 早期补查（39 Sets / 263 Nodes；历史快照）

- 该次历史快照为 10 页、39 组件集、263 组件节点、120 变量；图标页增至 57 个 Component Nodes，当时列表页新添 `375:2137 / 表格组合` 两态，列表页现在 6 Sets / 43 Nodes。早期表格数 5/42、库总数 38/261 已被本节替代。
- Figma `39:2328 / 快捷筛选` **已改名**（原 `筛选/选择`），5 个状态变体（默认/移入/点击/激活/已选择），仍只有 Trigger 本体。菜单组合需使用 `89:3754 / 选项卡常规` 的 4 种单选/多选/级联选项，不可直接用普通表单 Select 冒充。
- Figma Button 的 `类型10` / `类型11` 分别映射主要和二级的 Hover/Pressed；无可见白色底的渐变按钮须仅绘制 `visible=true` 的 Fill；双下载图标、字段名等演示内容不作为业务默认文案。
- 新表格组合 `375:2137` 两种 Variant：默认 `123:7771`、多选 `375:2138`；真正 `Slot#375:0` 放表体，44px Header / 56px 条件 Footer，多选仅追加 48px Action Strip。Owner 为 `application-record-list`。
- 图标页存在两个不同节点均叫 `icon/模块切换`（含新 `367:2189`），与此前 `icon/更多` 同名异义情况一致；生成必须按业务语义与实际组件/路径确定 Icon，不以同名自动替换。


### GAP 2026-11-24 Module Switcher 自包含资产

Figma 二级导航 Module Switcher 实际使用 `367:2189` 的特制 `icon/模块切换`，不再使用旧 `299:1888`。唯一源图 `references/visual-assets/icons/application-module-switch.svg`（16×16px）已纳入仓库和离线插件快照。它是图标规范特别登记的**单一特例**，不能用 Lucide 近似符号替代；其余功能 Icon 保持官方 Lucide 规则。生成器不依赖 Figma 在线导出。


### GAP 2026-11-24 数据更新操作与 Button 色标最终复查

- Button **15/15 个可见 Gradient Variant 已完整绑定两端变量**，危险 Hover `89:3071` 的最后两个 Hover Stop 已绑定 `349:2169 / 349:2170`。危险 Pressed `89:3206` 继续使用共享 12%/16% 变量；**生成/验收规则不能再声称尚有 1 个 Gradient 未绑定**。
- `33:1059 / 数据更新、操作` 页仍为 `2 Sets / 9 Nodes`。Figma `24:1521` 的 `6` 个 Header 变体（3 类型×2 布局）由 `ApplicationPageHeader` 持有；`300:2325` 三态 `Default / Hover / Pressed` 的 122×16px 时间+图标均无背景/描边，文字 12/16px，Refresh Icon 12px。
- `上下` Header 使用 4×36px `#005BB7→#56AAFF` Gradient Bar + 标题/日期双行；`左右` Header 使用 1×12px Divider。右侧 `页面操作#207:11` 是真正 SLOT（Gap 4px），不能当固定两颗示例按钮。底部 `分割线-下` 使用 0.5px `INNER_SHADOW`；系统应用操作需继承 Foundation Button 10px Padding、2px Icon Gap、Hidden Stroke / 高光规则。
- 旧 `1996:148` 灰底 Refresh Hover、`12×12 Divider`、日期字体 16/20px、以及 Button Gradient 的 13/15 未绑定结论，均已被本次复核替代。视觉渲染、Dark Theme、响应式与无障碍仍须在生成页面中实测，不能仅因文档对齐而判定通过。


### GAP 2026-11-24 表体行分级与批量操作当次快照（41 / 268 / 124）

- 当次盘点 **10 页 / 41 Component Sets / 268 Component Nodes / 124 Variables**（基础 61 / 应用 63）。列表页 **7 Sets / 46 Nodes**：新增 `375:2350 / 表体行` 四态（默认、紧急、中等、一般），其中三种事项分级背景使用已有双 Mode 的 `VariableID:375:2391 / 375:2389 / 375:2387`；新 `375:2384` 绿色辅助背景变量目前**没有**对应行 Variant。
- **分级颜色**由 `06-主题适配` 独占 Light/Dark resolved 表，`ApplicationRecordList` 负责业务 `matterLevel` 映射与整行各 Cell 一致填色；`Foundation Table` 只保持通用 Table/Cell 结构。Figma 的 `加载#375:2` 默认隐藏，仅是可选 Loading 层，不属于第五种分级或可见渐变背景。
- **批量操作**：`375:2137 / 表格组合` 的多选态增加 `375:2265` 48px 条带；左侧 16px Checkbox + 12px Gap + 真实 Count，右侧 4px Gap 的 Foundation Secondary Button。根 Padding Top/Right/Bottom/Left 为 8/12/8/16px，背景 Light #FFFFFF，独立 Stroke 不存在；**唯一几何/状态 Owner** 是 `list-batch-action-bar`，选择范围由 `ApplicationRecordList` 负责。画板的“21 条数据”和 3 个按钮是演示内容。
- 抽屉弹窗页新增 `380:2530 / 统计`，目前仅登记 5/20 的最新清单数量；本次未审其新统计变体的布局/交互，不得据此宣称整库视觉通过。旧 39/263/120 和 6/43 为先前快照，不再作为最新生成基线。


### GAP 2026-11-24 分页组件清单历史快照（42 Sets / 273 Nodes / 124 Variables）

- 该次快照记录 10 个页面合计 **42 个 Component Sets / 273 个 Component Nodes / 124 个 Variables**（Foundation 61，Application 63），取代上一轮 41/268 的当前数；页组件原型交互条数本轮未做全局重计，历史 91/124 反应计数不可当作最新。
- 列表页现为 **7 Sets / 47 Nodes**：`142:1535 / 分页元素` 当前 **20 个正式 Variant**，较前次 19 个增加数字 `394:2759 / 状态=选中`；`142:1544 / 点击` 是暂态渐变，不能代表 Current。历史四个翻页方向“选中”节点 `394:2761 / 2763 / 2765 / 2767` **不属于当前正式组件集**，不得把本分页 set 错统计成 24 态。
- `143:1724 / 分页行` 为 862×56px 画板参考、四边 12px Padding、4px Gap；当前页 **Primary 15% Solid + 1px INSIDE Stroke**，默认/移入/点击页码与翻页按钮采用共享双色 Gradient 与 `按钮高光`，具体唯一规则在 `components/02-application-atomic/list-table-pagination/list-table-pagination.md`。Page Size 触发器用 `39:2322` 外观，Jump 用 `89:3614` 输入，都是业务受控；画板页码、20/1094 数据为示例。
- 输入选择页现为 **11 Sets / 55 Nodes**：发现新增 `394:2748 / 日期元素` 4 态；该新增组件属于另一项 Figma 增量，本轮**只清点数量，不将其状态假装已经完成设计规范与视觉复核**。其它页面数量未变。


### GAP 2026-11-25 最新数据筛选搜索组件同步

该次检查时 Figma 搜索筛选页为 **1 Set / 8 Components**。完整 `84:2803` 现行三行参考 **116px**：`39:2134` Tab Slot 为 40px（Tab Gap 12px / 底部 Padding 8px / Selected Indicator 3px），`39:1906` Query Body 32px，`84:3013` Applied Filters Slot 28px（Item Gap 4px），Root 相邻 Gap 8px。Tag `84:2796` 为 Primary 6% 胶囊、12px Close；一次性 Clear `84:3009` 是 **40×28px「清空」胶囊**。六个 Boolean 均只对真实业务能力/条件生效；不能因 Figma 预览都打开而默认创建所有入口。SearchField 四态与 Quick Filter 五态本次复核无视觉结构变更。


### GAP 2026-11-25 新增 `435:2401 / 更多筛选` 的历史盘点（42 / 279 / 124）

- 该次 Figma 10 页基线合计 **42 个 Component Sets / 279 个 Component Nodes / 124 个变量**（基础 61 / 应用 63）。搜索筛选页从 1/8 增为 **1/9**：新增 `435:2401 / 更多筛选` 独立 Component（**400×244px / Radius 20px**），不是新的 Component Set、通用 Dialog Variant 或 Page Mode。
- `435:2401` 使用 Header `435:2336` **48px**、直接 Grid Body `435:2340` **140px**、Footer `435:2347` **56px**；Body 本身即两列 Grid `435:2340` 间距 10px、六个示例 183×32px Trigger 都复用 `39:2328 / 快捷筛选`。Footer **真实复用 `354:2226 / 弹窗操作` 和 `操作按钮#354:3` SLOT**，示例三个按钮「取消 / 清空 / 筛选」。完整结构、Theme、Draft/Applied 语义与异常处理由 `components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md` **唯一 Owner** 持有。
- 旧 `435:2339 / 内容插槽` 已删除；`435:2340 / Frame 1` 直接归 Root，GRID FRAME 横向 FILL、纵向 HUG、12px Padding、透明无独立 Fill；Root 绑定 `VariableID:11:131`。六字段示例 Body `12+116+12=140px`，整弹窗 `48+140+56=244px`，已解决原 4px 冲突。`componentPropertyDefinitions={}` 仍无内容 SLOT；Click→Open/Overlay 仍未建立，Root paddingBottom56 不重复叠加，不谎称完整交互已验收。
- 输入选择页为 **11 Sets / 60 Nodes**，比上一轮多 5 个新节点；属于本次任务之外的输入/日期元素变更，只更新最新盘点数量，**不表示已按此任务完成新节点的样式、交互和生成规范同步**。其他八页组件数量未变，基础/应用变量保持 61+63=124。


### GAP 2026-11-25 新增 `445:2514 / 气泡`

- 图标页已核对为 **3 Sets / 61 Component Nodes**（此前 2/57），本次增量为 1 Set / 4 Variants。按此前全库基线推得 **43 个 Component Sets、283 个 Component Nodes**；124 个变量及 8 个 Effect Styles 沿用此前盘点，并未在本轮重新逐页清点全部变量、样式或 Prototype。
- `445:2513 / 下`（默认）、`445:2515 / 上`、`445:2518 / 左`、`445:2521 / 右` 为箭头方向，不是气泡所在 side。四个变体 Body 为 R12、10px Padding、14/20px、HUG、单行 40px；Arrow 为 12×12px 三角 Vector，绝对定位，Body/Arrow 均使用 `349:2171/2172` 双端变量，Body 有共享高光。
- 正式 Owner 为 [`foundation-tooltip`](01-foundation/foundation-tooltip/foundation-tooltip.md)，不另造同义 Bubble Owner，也不计作图标资产、交互 Popover 或 Page Mode。旧 Tooltip 黑底白字/R8 和 Bubble R20 规则由本次正式视觉覆盖。
