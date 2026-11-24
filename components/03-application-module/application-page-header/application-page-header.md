---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas Context Area 与 Data Update 栏目的唯一组件 Owner。通用数据更新状态以 Figma `1996:103`（有操作）、`1996:126`（无操作）、`1996:148`（刷新 Hover）为视觉校准来源；台账完整页面继续参考 LIST `1979:2` / Header `1979:4` 与 SPLIT `1973:17259` / Header `1973:17267`。本 MD 是生成时唯一文字合同，不依赖项目代码或 Figma 在线可用性。

## 1. 职责与作用域

承担页面标题、数据更新时间、刷新及状态、页面级主操作和次要操作。Data Update 是 Context Area 左侧 Leading 的固定组成，不是右侧 Page Actions，也不是独立 Card / Region。对于台账（`variant='ledger'`）必须呈现**页面标题 + 分隔符 + 更新时间/刷新入口**；页面动作只在真实存在且获授权时出现在右侧。

在默认 `BASIC_BUSINESS_APP` 中，数据型 Page Type 默认以本组件作为 Context Area。生成器只替换 Page Title、真实更新时间、刷新能力与获授权 Page Actions；不得改变 `Title → Divider → Data Update Trigger` 的 Leading 顺序、右侧 Actions 归属、52px 桌面节奏或状态样式。只有 Page Type Owner 明确登记为非数据页面或无 Context Area 时才可省略。

明确不承担 Business View Tabs、Search、Filters、Sort、Batch Actions、Record Actions、Presentation Settings 及 Page Mode Switch。根 Page Mode Switch 在普通 LIST/CARD/BOARD/CALENDAR 的 Data Control 右侧，在 SPLIT 左侧 Locator Search-Control Row 右侧；SPLIT 右侧 Data Presentation Switch 独立留在右侧。任何旧文档把 Page Mode Switch 固定在 Context Area 的描述都视作已废弃。

## 2. Variants 与组件中心预设

| variant | 内容 | 动作 |
| --- | --- | --- |
| `default` | 页面标题 + 12×12px Divider + Data Update Trigger | 有权限时支持主操作和 More；无动作时整组收起 |
| `compact` / 缩略 | 与标准 Data Update Leading 相同；按窄空间安全换行 | 可选页面动作；不为缺失动作留空位 |
| `ledger` / 台账 | **页面标题 + 12×12px Divider + Data Update Trigger** 横向同行 | 右侧主按钮与已登记的次操作；溢出时才收纳到 More |

数据更新画板示例为：标题「页面名称」、更新时间「2026-07-28 10:00」、动作「主要操作 / 次要操作」；完整台账画板另示例「新增资产 / 导出」。这些都是演示数据，不是固定业务词条；生成器必须替换成当前业务对象、真实更新时间和真实动作。

### Data Update 状态

| Figma node | 状态 | 结构要求 |
| --- | --- | --- |
| `1996:103` | `with-actions` / 有操作 | 左侧 Title + Data Update；右侧渲染已登记的 Primary 与 Secondary Actions |
| `1996:126` | `without-actions` / 无操作 | 左侧结构不变；右侧 Actions 容器整体不渲染，不留宽度、占位或空按钮 |
| `1996:148` | `refresh-hover` | 整个 Data Update Trigger 使用 `#EAE9E5` Hover 背景；尺寸、文字、图标与顺序不变 |

`with-actions / without-actions` 是内容条件状态，不是两套 Header Variant；两者都保持同一 52px 高度、背景、Leading 结构和底部分割线。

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

Header Leading 必须横向排列为“标题 → 12×12px 分隔符 → 更新时间文字 → 刷新图标”。时间与刷新图标共同组成一个 32px 高 Trigger；不能拆成标题行和更新时间行，不能只让图标可点击，也不能把 Data Update 移到右侧 Actions。右侧只渲染存在并获授权的页面动作；Primary、Secondary 与 More 均属于同一 32px 动作行。没有动作时整个 Actions 容器收起，Leading 位置与宽度不因此改变。

## 3. API / 业务数据合同

`title?`, `headerLead?`, `updatedAt`, `updatedAtMeta?`, `showUpdate?`, `showUpdateLabel?`, `variant?: 'default'|'compact'|'ledger'`, `refreshState?: 'idle'|'refreshing'|'success'|'error'`, `onRefresh?`, `primaryAction?`, `onPrimaryAction?`, `secondaryActions?`, `headerSupplement?`, `moreActions?`, `onMoreAction?`。

`updatePlacement='actions'` 与 `showUpdateLabel=true` 仅作为历史兼容输入读取，不得用于新生成结果；新结果的 Data Update 固定在 Leading，也不额外显示“更新时间”标签或时钟装饰图标。`updatedAt` 表达当前数据最后一次成功更新的业务时间，不得用不断变化的客户端当前时钟冒充；显示格式、时区和未知值策略由页面数据合同明确。

`viewModes/activeViewMode/onViewModeChange` 可作为历史组件兼容属性，但**台账页面不能依赖这些属性把 Page Mode Switch 放回 Header**。应用级展示设置和查询状态由对应 Toolbar Owner 管理。无 title 时可使用明确定义的 `headerLead`，不能凭空虚构业务标题。

## 4. Geometry / Foundation Mapping

- Data Update Context Area 桌面参考高度 52px，横向内边距 12px；32px 内容行垂直居中，底部分割线 1px。内容换行时允许自然增高，不能固定 52px 后裁切。
- 标题为 16/28px；更新时间为 16/20px；标题与更新时间之间使用 12×12px 的竖向分隔元素，其右边界为 1px `#DBD9CE`，不用文字斜杠或额外标签代替。
- Data Update Trigger 最小高度 32px、水平内边距 12px、内容间距 4px、圆角 12px；刷新图标 12×12px（当前 GAP Data Update 实测），位于时间文字之后。旧 Figma 示例 Trigger 宽 185px 由时间内容自然形成；新 Figma `300:2325` 的时间 + 12px 图标内容本体为 122×16px，不能误作完整点击热区，不是固定宽度；不渲染额外时钟 Icon。
- Header Actions 高度 32px、圆角 12px、水平内边距 12px，按钮间距 4px；Primary 使用强调色，Secondary 使用白色 Surface 与 1px Border。
- Data Update 默认背景透明；Hover 背景为 `color.neutral.bg.4 (#EAE9E5)`，不增加 Border、Shadow，不改变 32px 高度或内部 Padding。
- Header 背景为 `color.neutral.bg.3 (#F5F5F3)`，不是白色悬浮卡片；下方直接衔接页面模式 Surface。
- 应用色值来自 `01-设计Token.md`（背景 #FFFFFF、主字 #1F1E1A、二级 #696865、三级 #9A9994、分隔 #DBD9CE、强调 #0071E3）。交互 Button 复用系统 Button Owner，不创建私有按钮视觉。
- 图标必须采用 Lucide 官方 SVG：`refresh-cw`、`loader-circle`、`check`、`more-horizontal` 等按状态使用，遵循全局 Icon Owner。

## 5. Refresh / Action 交互

- 整个 Data Update Trigger 有明确 `aria-label='刷新数据，最近更新时间 …'`；时间文字与刷新图标共享同一交互目标。仅在提供 `onRefresh` 时可触发刷新，没有回调时展示只读更新时间且不伪装为 Button。
- 刷新经过 `idle → loading → success → idle` 可感知状态；加载期间避免重复点击。异常由业务页提供反馈，不将错误吞掉后误报成功。
- 刷新成功后才更新 `updatedAt`；失败时保留上一次成功更新时间，并提供可感知错误反馈。
- 刷新不清空 Business View、Search、Filters、Sort、Page Mode、当前 Locator、滚动与来源状态。
- Primary Action 有且最多一个；「新建」按钮的后续操作载体使用全局规定的**水平、垂直居中 Dialog，680–1280px 宽、540px–80vh 高**，不可使用详情 Drawer 冒充新建窗。Dialog Header 未获明确业务输入时只显示 Title，不自动生成辅助信息。
- 新建前必须先选择创建对象时，Primary Action 使用 `SystemCreateButton`：单个 32px、12px Radius 按钮打开右对齐选择菜单；选择后预填创建类型并打开上述真实新建 Dialog。它不是 split button，也不把 Form Dialog 内容放进菜单。
- More 通过 Dropdown 展开，由调用方传入页面级动作。无动作时 More 入口整个隐藏；操作菜单具备聚焦、Escape 关闭及焦点恢复。
- 内容分栏或无页面动作场景可隐藏整组 Actions，但**仍保留标题、Data Update 和底部 Divider**；不渲染空 Actions 容器，也不因隐藏动作而改变 Leading 的顺序。

## 6. 响应式与状态

- 1024×576 / 200% zoom 下 Leading 与 Actions 可安全换行，保留标题与 Data Update；有权限的主操作保持可达，次要操作可折入 More，禁止整页 scale。换行后仍保持 Title → Divider → Data Update 的阅读顺序。
- 无时间显示 `--:--:--` 或业务明确的未知值；无权限不渲染相应动作，Disabled / Loading / Success / Error 不只用颜色表达。
- Refresh、Primary、More 均有键盘可访问名称和 visible focus，Popovers 关闭恢复触发器焦点。

### 6.1 GAP Design Kit 更新组件几何（2026-11-23）

`300:2325` 包含默认/移入/点击三种视觉状态：时间 106×16px + 4px Gap + Refresh Icon 12×12px，内容合计 122×16px；整个刷新点击区仍须至少 32px 高。仅 Data Update 使用局部 12px Refresh，不修改其它工具按钮的 16px 图标。

`24:1521` 的数据更新组件有六个 52px 变体：有操作/无操作/二级页面 × 布局左右/上下。上下/左右是 Context Area 的局部组织形式，非新 Shell / Page Mode；无动作时仍应彻底收起动作占位。

## 7. 强制生成与验收

生成前按本文件核对 Data Update Header，并可用 Figma `1996:103`、`1996:126`、`1996:148` 及完整台账画板做视觉复核。参考图仅用于校准，本 MD 是正式生成依据。

- [ ] Context Area 为标题 + 12×12px 分隔符 + Data Update，且保留浅色背景与底部分割线。
- [ ] Data Update 是 32px 单一 Trigger：更新时间在前、12×12px 刷新图标在后；Hover 只使用 `#EAE9E5` 背景。
- [ ] 有操作时右侧动作真实存在；无操作时 Actions 容器整体收起且不留占位。
- [ ] 不存在 Query、Filters、Business View、批量操作、Page Mode Switch 或右侧视图切换进入 Header。
- [ ] 刷新和主操作真实响应；空动作不留占位；Data Update Trigger 的加载/完成状态可见。
- [ ] SPLIT 下 Header 不移动页面模式入口；标题与数据更新时间仍在页面上下文区。
- [ ] 样式沿用 Token 与已有 Button/Icon 合同；1024×576 和 200% zoom 核心能力可访问。
- [ ] 默认基础版数据页面只替换标题、更新时间与获授权动作，未改变 Context Area 固定装配。

## 8. 校准来源（不作为运行时依赖）

- Figma `GAP平台 / 1979:2 / 内容区域-列表`，其中 Header 节点为 `1979:4`。
- Figma `GAP平台 / 1973:17259 / 内容区域-分栏`，其中 Header 节点为 `1973:17267`。
- Figma `GAP平台 / 1996:103 / 数据更新-有操作`。
- Figma `GAP平台 / 1996:126 / 数据更新-无操作`。
- Figma `GAP平台 / 1996:148 / 数据更新-刷新hover`。
- 画板宽度 2186px 仅是设计校准尺寸，不是运行时固定宽度；实现必须在可用内容宽度内保持同一层级和动作归属。


## GAP Design Kit 新版组件差异（2026-11-23）

最新参考文件 `PS4I3rCMCtVQzYouWtQtKP` 的 `33:1059` 登记 `数据更新-二级页面 / 有操作 / 无操作` 三种类型，分别具有 `布局=左右`、`布局=上下` 两种物理组织变体，均为 52px 高；这些是 Context Area Owner-local 变体，不创建新的 Shell、Page Type 或 Page Mode。Figma `300:2325` 的 Data Update 时间内容区域为 122×16px，刷新图标为 **12×12px**，与旧文档的 16px 有明确差异。文字及刷新图标共同归属现有受控数据更新触发器，122px 是示例内容自然宽度，不是固定 Trigger 宽度；交互和 Loading/Error 仍按当前合同实现。该 12px 仅属于 Data Update 图标，不修改全局 `refresh-cw` 的其它组件尺寸。
