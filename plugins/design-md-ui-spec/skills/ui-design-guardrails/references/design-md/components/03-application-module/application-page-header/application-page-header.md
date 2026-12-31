---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> [分栏标题与数据更新](../application-page-layout-container/application-page-layout-container.md#分栏标题与数据更新)　常规列表的通栏数据更新区与设置页的右栏数据更新区均复用本组件。GAP 示例的上下式布局使用 stacked。右侧独立范围标题不生成第二个 PageHeader。

> Canvas Context Area、Data Update Trigger 和页面级操作 Slot 的唯一组件 Owner。**最新视觉事实以 GAP Design Kit `24:1521 / 数据更新操作`（6 个状态/布局组合）和 `300:2325 / 数据更新`（3 个交互状态）为准**；旧 Figma `1996:103 / 1996:126 / 1996:148` 及台账页面仅作历史场景参考，不能覆盖最新文字颜色、Layout 和背景。无需在生成时在线访问 Figma。

## 1. 职责与作用域

承担页面标题、数据更新时间、刷新及状态、页面级主操作和次要操作。Data Update 是 Context Area 左侧 Leading 的固定组成，不是右侧 Page Actions，也不是独立 Card / Region。对于台账（`variant='ledger'`）默认选用 **`contextLayout='inline'` 的 Title + 1×12 Divider + Data Update**；业务明确选择上下布局时改用 **`contextLayout='stacked'` 的 4×36 渐变边条 + Title/Update 双行**。页面动作只在真实存在且获授权时出现在右侧。

### 页头显隐

2026-12-25 用户确认。先判定页面层级和是否启用，再决定变体。以下尺寸和槽位规则仅适用于已显示的页头。

- 一级页面默认隐藏整个数据更新操作区（`showPageHeader=false`），包括标题、时间、刷新、渐变条、分隔线与占位。导航后直接进入内容，不扣除 52px。保留页面可访问名称和正常内容内边距。是否启用属于页面配置，无须额外弹出选择。显式启用时按现有 inline 或 stacked 布局显示一次，真实操作须有可用入口。
- 二级页面有真实上级时显示[二级页面面包屑](#二级页面面包屑)，优先于一级页隐藏配置。按 `24:1517` 或 `281:222` 显示上级、斜线和当前页。返回保留上级上下文，时间刷新独立。分栏、切换模式、打开详情抽屉不提升页面层级。
- 普通列表切到分栏时保留显隐配置和独立范围标题。设置分栏按[分栏标题与数据更新](../application-page-layout-container/application-page-layout-container.md#分栏标题与数据更新)决定启用时的位置。

明确不承担 Business View Tabs、Search、Filters、Sort、Batch Actions、Record Actions、Presentation Settings 及 Page Mode Switch。根 Page Mode Switch 在普通 LIST/CARD/BOARD/CALENDAR 的 Data Control 右侧，在 SPLIT 左侧 Locator 标题行 右侧；SPLIT 右侧 Data Presentation Switch 独立留在右侧。任何旧文档把 Page Mode Switch 固定在 Context Area 的描述都视作已废弃。

## 2. Variants 与组件中心预设

| variant | 内容 | 动作 |
| --- | --- | --- |
| `default` | 默认 `inline`：Title + 1×12px Divider + Data Update Trigger；明确选用 `stacked` 时使用双行与左侧渐变饰条 | 有权限时支持真实操作 Slot；无动作时整组收起 |
| `compact` / 缩略 | 默认采用 `inline` 的视觉 Owner，响应式按内容宽度安全重排 | 可选页面动作；不为缺失动作留空位 |
| `ledger` / 台账 | 默认 `inline`：Title + 1×12px Divider + Data Update；指定 `stacked` 时使用 Title/Time 双行 + 4×36px 饰条 | 操作由真实 `页面操作` Slot 组合，未授权项不出现 |

数据更新画板示例为：标题「页面名称」、更新时间「2026-07-28 10:00」、动作「主要操作 / 次要操作」；完整台账画板另示例「新增资产 / 导出」。这些都是演示数据，不是固定业务词条；生成器必须替换成当前业务对象、真实更新时间和真实动作。

### Figma 组件状态与布局（2026-12-25 二级页面更新）

`24:1521 / 数据更新操作` 只有**3 种内容类型 × 2 种明确布局 = 6 个真实变体**，不是新的 Page Type 或 Page Mode。二级页面类以[面包屑](#二级页面面包屑)替换标题；有操作类包含真实 `页面操作#207:11` SLOT；无操作类不创建该 SLOT。此处的二级页面示例仍有真实页面操作，不能将“二级页面”误认为“无操作”。

| `类型` | `布局=左右` ID | `布局=上下` ID | 独有结构 |
| --- | --- | --- | --- |
| `数据更新-二级页面` | `24:1517` | `281:222` | 左侧为上级名称/ 当前页名称，再接 Data Update；有权限时可装配 Page Actions |
| `数据更新-有操作` | `24:1520` | `281:233` | 右侧真实 `页面操作#207:11` SLOT，示例 2 个 Foundation Button |
| `数据更新-无操作` | `24:1519` | `281:242` | **没有页面操作 Slot**，剩余 Leading 自行占用宽度 |

`布局=左右`：Title `16/20px` → 8px Gap → **1×12px** 中性 Divider → 8px Gap → `122×16px` Data Update 内容；`布局=上下`：左侧 **4×36px** 不透明蓝色纵向渐变饰条（0% `#005BB7` → 100% `#56AAFF`，Figma transform `[[0,1,0],[-1,0,1]]`）；右侧 Title `16/20px` 与更新时间 `12/16px` 上下排列，之间无 Gap 和 1×12 Divider。二级页面按下节替换标题，保持数据更新时间在后。

`300:2325 / 数据更新` 是独立状态组件，并非整个 32px 点击框：

| 状态 | Figma ID | 时间与刷新 Icon 同色（浅色） | 实际背景/Stroke/Effect |
| --- | --- | --- | --- |
| Default | `300:2324` | `#696865` | 均无（透明） |
| Hover | `300:2326` | `#006CD9` | 均无（透明） |
| Pressed | `300:2333` | `#0059B5` | 均无（透明） |

三态实际由 Figma `MOUSE_ENTER → MOUSE_DOWN → MOUSE_UP` 与 `MOUSE_LEAVE` 做视觉转场；**这些 Prototype 线不提供真实数据刷新 API**，`onRefresh`、Loading/Success/Error 仍需业务方实现。历史 `#EAE9E5` Hover 填充已经过期，**不能再给 Date Update 增加一个灰色 Hover Background**。

### 数据更新操作标题字阶

2026-12-30 核对 GAP Design Kit [数据更新操作 24:1521](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=24-1521)。以文字图层为准。六个变体的**当前页名称统一为 PingFang SC Medium 500，16/20px**，字距 0，文字主要 `15:185`。仅在二级页面显示的**上级名称及斜杠为 Regular 400，16/20px**，文字次要 `15:186`。右侧按钮高 32px，不能用作标题行高。此规则仅适用于已启用的数据更新操作区，不改分栏右侧独立标题或弹窗标题。

| 文字图层 | 左右 | 上下 |
| --- | --- | --- |
| 二级页上级名称及斜杠 | `614:12375` | `281:227` |
| 二级页当前名称 | `614:12376` | `614:12372` |
| 有操作页当前名称 | `24:1443` | `281:236` |
| 无操作页当前名称 | `24:1492` | `281:245` |

桌面单行左右布局中，标题、分隔线、时间与操作围绕 52px 页头中线对齐，标题顶距 16px，时间顶距 18px。上下布局中，标题顶距 8px，时间顶距 28px。外层左右布局间距 12px，上下布局间距 8px。窄屏重排不固定这些坐标。

[数据更新 300:2325](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=300-2325)的时间保持 Regular 400，12/16px。时间及图标按默认 `15:186`、移入 `11:139`、按下 `11:142` 同步解析。三态表中的颜色为浅色示例。深色依次为 `#BEBBBF`、`#66B4FF`、`#3897F5`。按实际背景另验对比度。留档参考图的当前页字重及旧交互色不参与判定。

### 二级页面面包屑

GAP Design Kit [24:1521](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=24-1521) 的两个二级页变体共用同一标题结构。一级页仅在显式启用页头时显示当前标题。此规则仅适用于数据更新操作组件，独立详情的返回按钮及抽屉关闭入口沿用各自合同。

| 布局 | 层级与位置 |
| --- | --- |
| 左右 24:1517 | 标题组 614:12374（614:12375、614:12376）→ 8px → 1×12px 分隔线 → 8px → 时间与刷新图标。整体垂直居中。 |
| 上下 281:222 | 4×36px 渐变饰条右侧间隔 8px。标题组 614:12371（281:227、614:12372）下方紧接 16px 高的更新时间行，不显示中间分隔线。 |

- 两段文字均为 16/20px，按[数据更新操作标题字阶](#数据更新操作标题字阶)分别使用上级 400 和当前页 500。第一段为“上级名称/”，斜杠紧跟名称，使用文字次要（浅色 #696865）。间距 4px 后显示当前页名，使用文字主要（浅色 #1F1E1A）。深色跟随语义变量。保持单行，长名称省略时仍提供全称。移除旧返回图标与独立按钮占位。
- 只在有真实上级名称和返回目标时使用 secondary。导航区有可访问名称，上级支持点击及键盘激活，绑定 backAction，恢复来源筛选、选择、滚动和焦点。当前页不可点击，作为页面标题并标记 aria-current="page"。数据更新与页面操作各自独立，不触发返回。以上行为由业务合同提供，设计节点只提供样式和层级。
- 桌面标准高度 52px，水平内边距 12px，垂直内边距 8px。右侧按权限装配真实操作，空时收起。回归覆盖两种布局、双主题、窄屏、返回与刷新失败重试。

### 台账 anatomy

```text
ApplicationPageHeader [variant=ledger]
├─ Leading (inline context)
│  ├─ Page Title
│  ├─ Title / Update Divider (when title and update shown)
│  └─ Data Update Trigger = Last successful update time + Refresh icon / state
├─ Header Supplement (conditional; separate from Data Update and Page Actions)
└─ Actions (conditional; remove container when empty)
   ├─ Primary Action (conditional, at most one)
   ├─ Secondary Action (conditional)
   └─ More Actions Dropdown (conditional)
Bottom Divider
```

默认 `inline` Leading 排列为“标题 → 1×12px 分隔线 → 更新时间文字 → 刷新图标”；显式 `stacked` 则使用“4×36px 渐变饰条 → (标题 ↑ 更新时间/刷新)”的垂直内容组合，**不能把上下变体错误还原为横向加 Divider**。Data Update 在 Figma 的视觉内容仅 `122×16px`，业务交互可用透明的至少 32px 高 Click Target 包裹，但不能给它强加固定背景、Padding 或边框；不能只让刷新图标可点击，也不能把 Data Update 移到右侧 Actions。右侧只渲染存在并获授权的页面动作；Primary、Secondary 与 More 均属于同一 32px 动作行。没有动作时整个 Actions 容器收起，Leading 位置与宽度不因此改变。

## 3. API / 业务数据合同

`showPageHeader?: boolean`, `title?`, `headerLead?`, `updatedAt`, `updatedAtMeta?`, `showUpdate?`, `showUpdateLabel?`, `variant?: 'default'|'compact'|'ledger'`, **`contextLayout?: 'inline'|'stacked'`（默认 inline）**，**`contextKind?: 'standard'|'secondary'`（默认 standard，secondary 必须有真实 parentTitle 与 `backAction`）**，`backAction?`, `refreshState?: 'idle'|'refreshing'|'success'|'error'`, `onRefresh?`, `primaryAction?`, `onPrimaryAction?`, `secondaryActions?`, `headerSupplement?`, `moreActions?`, `onMoreAction?`。

`updatePlacement='actions'` 与 `showUpdateLabel=true` 仅作为历史兼容输入读取，不得用于新生成结果；新结果的 Data Update 固定在 Leading，也不额外显示“更新时间”标签或时钟装饰图标。`updatedAt` 表达当前数据最后一次成功更新的业务时间，不得用不断变化的客户端当前时钟冒充；显示格式、时区和未知值策略由页面数据合同明确。

`viewModes/activeViewMode/onViewModeChange` 可作为历史组件兼容属性，但**台账页面不能依赖这些属性把 Page Mode Switch 放回 Header**。应用级展示设置和查询状态由对应 Toolbar Owner 管理。无 title 时可使用明确定义的 `headerLead`，不能凭空虚构业务标题。

## 4. Geometry / Foundation Mapping

| Layer | GAP Design Kit 实测 | 生成约束 |
| --- | --- | --- |
| Header Root | `1878×52px` Figma 示例、背景 `#F5F5F3`、水平 Padding `12px`、纵向 Padding `8px` | 运行时宽度弹性；52px 为桌面标准行高，宽度不足可安全重排 |
| Bottom separator | Figma Effect Style `分割线-下`，**INNER_SHADOW offset (0,-0.5px)**、Blur 0、Spread 0、`#DBD9CE` | `box-shadow: inset 0 -0.5px 0 0 var(--line)`，不是另外生成的 1px 实体 Border |
| Inline / 左右 | 首级 Title `16/20px`，中间 **1×12px** Divider，两个间隔各 `8px` | 仅此布局显示中间 Divider；日期视觉内容 `122×16px`，跟随业务文本自适应 |
| Stacked / 上下 | 前导 **4×36px** 不透明 Gradient Bar：`#005BB7 → #56AAFF`；Title `16/20px` + Date `12/16px`，Gap 0 | 不出现中间 Divider；Gradient Bar 仅属于 stacked；不得将 4×36 视为普通线性 Icon |
| Secondary Page | [二级页面面包屑](#二级页面面包屑)替换 Title，左右和上下均用 16/20px | 仅有真实返回目标时生成；返回操作不等于右侧 Page Actions |
| Data Update Content | 时间 `106×16px` 示例 + `4px` Gap + Refresh Icon `12×12px`，合计 `122×16px` | 字体 `12/16px`；文案宽度随真实时间变化。三态无 Fill/Stroke/Effect，仅时间与图标变色 |
| Data Update Hit Target | Figma 仅给 16px 内容节点，**没有定义独立的 32px 填充框** | 如支持刷新，使用透明且不改变布局的 ≥32px 交互热区；不凭空生成 `#EAE9E5` 灰色 Hover 面、1px Border 或 12px Radius 可见盒子 |
| Actions Slot | Figma `页面操作#207:11` 为真正的 `SLOT`，示例 194×32px，两个 Button 宽 96/94px、Gap `4px` | 主次动作由业务传入且获授权，宽度动态；按钮继承 Foundation Button **10px 横向 Padding / 2px 内容 Gap / 12px Radius / 32px 高**及最新 Gradient/Highlight；不画私有白底/边框 |
| Action-less | 无操作的两种布局根本无 Actions Slot | 删除容器及占位，不强制生成两个示例操作 |

上面的组件底部效果取自 Figma `S:8069a2ca91a16576fd19da939cd6b1f74a3c9d58, / 分割线-下`。如 Theme 变化，灰色分割与背景按 Theme Owner 的语义 Token 解析，不把 Light 字面色值锁到 Dark。Row/Slot 的实测参考宽度不是运行时固定 CSS Width。Figma 示例“页面名称”“2026-07-28 10:00”“主要操作”“次要操作”和双下载图标只用于展示，必须由真实业务字段/动作替换。

## 5. Refresh / Action 交互

- 整个 Data Update Trigger 有明确 `aria-label='刷新数据，最近更新时间 …'`；时间文字与刷新图标共享同一交互目标。仅在提供 `onRefresh` 时可触发刷新，没有回调时展示只读更新时间且不伪装为 Button。
- 刷新沿用 `refreshState`。成功路径为 `idle → refreshing → success → idle`，失败进入 `error`，重试时回到 `refreshing`。按[列表刷新与数据时间](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表刷新与数据时间)核对重复触发、状态提示与数据归属。
- 刷新成功后才更新 `updatedAt`；失败时保留上一次成功更新时间，并提供可感知错误反馈。
- 刷新不清空 Business View、Search、Filters、Sort、Page Mode、当前 Locator、滚动与来源状态。
- Primary Action 有且最多一个；「新建」按钮的后续操作载体使用全局规定的**水平、垂直居中 Dialog，680–1280px 宽、540px–80vh 高**，不可使用详情 Drawer 冒充新建窗。Dialog Header 未获明确业务输入时只显示 Title，不自动生成辅助信息。
- 新建前必须先选择创建对象时，Primary Action 使用 `SystemCreateButton`：单个 32px、12px Radius 按钮打开右对齐选择菜单；选择后预填创建类型并打开上述真实新建 Dialog。它不是 split button，也不把 Form Dialog 内容放进菜单。
- More 通过 Dropdown 展开，由调用方传入页面级动作。无动作时 More 入口整个隐藏；操作菜单具备聚焦、Escape 关闭及焦点恢复。
- 无页面动作时整组 Actions 不占位；标题、Data Update 和底部分隔效果依然保留，`inline` 的 Title/Divider/Date 顺序与 `stacked` 的渐变饰条/双行结构分别保持，不得因为无动作发生结构切换。

## 6. 响应式与状态

- 1024×576 / 200% zoom 下 Leading 与 Actions 可安全换行，保留标题与 Data Update；有权限的主操作保持可达，次要操作可折入 More，禁止整页 scale。换行后 `inline` 保持 Title → 1×12 Divider → Date，`stacked` 保持 4×36 Accent → Title ↑ Date；Secondary Page 还必须保留真实返回操作。
- 无时间显示 `--:--:--` 或业务明确的未知值；无权限不渲染相应动作，Disabled / Loading / Success / Error 不只用颜色表达。
- Refresh、Primary、More 均有键盘可访问名称和 visible focus，Popovers 关闭恢复触发器焦点。

### 6.1 GAP Design Kit 更新组件几何（2026-11-23）

`300:2325` 包含默认/移入/点击三种视觉状态：时间 106×16px + 4px Gap + Refresh Icon 12×12px，内容合计 122×16px；整个刷新点击区仍须至少 32px 高。仅 Data Update 使用局部 12px Refresh，不修改其它工具按钮的 16px 图标。

`24:1521` 的数据更新组件有六个 52px 变体：有操作/无操作/二级页面 × 布局左右/上下。上下/左右是 Context Area 的局部组织形式，非新 Shell / Page Mode；无动作时仍应彻底收起动作占位。

## 7. 强制生成与验收

生成前先核对页头显隐。启用时按本文件核对 Data Update Header，并可用 Figma `1996:103`、`1996:126`、`1996:148` 及完整台账画板做视觉复核。参考图仅用于校准，本 MD 是正式生成依据。

- [ ] 默认 `inline` 的 Context Area 为 Title + **1×12px 分隔线** + Data Update；显式 `stacked` 为 **4×36px 蓝色渐变饰条 + Title/Date 双行**；底部分隔效果准确且高度标准 52px。
- [ ] Data Update 是 `122×16px` 视觉内容（时间 12/16px + 4px Gap + 12×12px 刷新 Icon），交互热区透明且至少 32px 高；Default `#696865`、Hover `#006CD9`、Pressed `#0059B5`，**三态都没有 Hover 背景或 Border**。
- [ ] 六个 Figma 内容/布局变体正确；有操作时右侧使用真实 `页面操作#207:11` SLOT（Gap 4px）并复用 Foundation Button 最新样式；无操作时该容器完全不存在，不留占位。
- [ ] 不存在 Query、Filters、Business View、批量操作、Page Mode Switch 或右侧视图切换进入 Header。
- [ ] 刷新和主操作真实响应；空动作不留占位；Data Update Trigger 的加载/完成状态可见。
- [ ] SPLIT 下已启用的 Header 不移动页面模式入口；标题与数据更新时间仍在页面上下文区。
- [ ] 样式沿用 Token 与已有 Button/Icon 合同；1024×576 和 200% zoom 核心能力可访问。
- [ ] 默认基础版数据页面采用默认 `inline` 布局；只有明确配置才使用 `stacked` 或 `secondary`；真实返回、更新时间和获授权动作替换 Figma 演示数据。

## 8. 校准来源（不作为运行时依赖）

- Figma `GAP平台 / 1979:2 / 内容区域-列表`，其中 Header 节点为 `1979:4`。
- Figma `GAP平台 / 1973:17259 / 内容区域-分栏`，其中 Header 节点为 `1973:17267`。
- Figma `GAP平台 / 1996:103 / 数据更新-有操作`。
- Figma `GAP平台 / 1996:126 / 数据更新-无操作`。
- Figma `GAP平台 / 1996:148 / 数据更新-刷新hover`。
- 画板宽度 2186px 仅是设计校准尺寸，不是运行时固定宽度；实现必须在可用内容宽度内保持同一层级和动作归属。


## GAP Design Kit 新版组件差异（2026-11-23）

最新参考文件 `PS4I3rCMCtVQzYouWtQtKP` 的 `33:1059` 登记 `数据更新-二级页面 / 有操作 / 无操作` 三种类型，分别具有 `布局=左右`、`布局=上下` 两种物理组织变体，均为 52px 高；这些是 Context Area Owner-local 变体，不创建新的 Shell、Page Type 或 Page Mode。Figma `300:2325` 的 Data Update 时间内容区域为 122×16px，刷新图标为 **12×12px**，与旧文档的 16px 有明确差异。文字及刷新图标共同归属现有受控数据更新触发器，122px 是示例内容自然宽度，不是固定 Trigger 宽度；交互和 Loading/Error 仍按当前合同实现。该 12px 仅属于 Data Update 图标，不修改全局 `refresh-cw` 的其它组件尺寸。


### GAP 2026-11-24 复核结论（优先于历史记录）

Figma `24:1521` 的六个组件变体、`300:2325` 的三态及 Header `分割线-下` 效果已经完整对齐上述 Contract；历史校准记录里出现的「Hover 背景 `#EAE9E5`」「数据更新时间 16/20」「12×12px Divider」「上下布局仍强制 Title/Divider/Date 同行」「12px 操作按钮水平 Padding / 4px Icon Gap / 白底 1px Border」都是已废弃值，**不允许生成器回退使用**。未在 Figma 证实的 Loading / Error / 网络刷新反馈继续由业务状态合同承担。


## 视觉参考资源（Informative / 2026-11-25）

以下留档图仅用于结构定位。标题字重、行高与刷新三态以[本次图层复核](#数据更新操作标题字阶)为准。

- [Figma 源 PNG：application-module/application-page-header](../../../references/visual-assets/application-module/application-page-header/source.png)
- [Figma 源 PNG：application-module/data-update](../../../references/visual-assets/application-module/data-update/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。页面源只用于未冲突的空间及结构校准。
