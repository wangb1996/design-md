---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas Context Area 的唯一组件 Owner。台账形态以 Figma LIST `1979:2` / Header `1979:4` 与 SPLIT `1973:17259` / Header `1973:17267` 为视觉校准来源；本 MD 是生成时唯一文字合同，不依赖项目代码或 Figma 在线可用性。

## 1. 职责与作用域

承担页面标题、数据更新时间、刷新及状态、页面级主操作和 More 操作。对于台账（`variant='ledger'`）必须呈现**页面标题 + 时间胶囊/刷新入口 + 页面动作**，是页面级上下文，不是查询工具栏。

明确不承担 Business View Tabs、Search、Filters、Sort、Batch Actions、Record Actions、Presentation Settings 及 Page Mode Switch。根 Page Mode Switch 在普通 LIST/CARD/BOARD/CALENDAR 的 Data Control 右侧，在 SPLIT 左侧 Locator Search-Control Row 右侧；SPLIT 右侧 Data Presentation Switch 独立留在右侧。任何旧文档把 Page Mode Switch 固定在 Context Area 的描述都视作已废弃。

## 2. Variants 与组件中心预设

| variant | 内容 | 动作 |
| --- | --- | --- |
| `default` | 更新时间辅助文案、时钟图标/时间、刷新 | 有权限时支持主操作和 More |
| `compact` / 缩略 | 页面标题、时间胶囊及刷新；默认省略「更新时间」文案 | 可选页面动作；不为缺失动作留空位 |
| `ledger` / 台账 | **页面标题 + 标题/更新时间分隔线 + 时间胶囊及刷新**横向同行；默认省略「更新时间」文案与 default 版时钟图标 | 右侧主按钮与已登记的次操作；溢出时才收纳到 More |

画板示例为：标题「页面名称」、更新时间「2026-07-28 10:00」、主操作「新增资产」、次操作「导出」。这些是演示数据，不是固定业务词条；生成器必须替换成当前业务对象和真实动作。

### 台账 anatomy

```text
ApplicationPageHeader [variant=ledger]
├─ Leading (inline context)
│  ├─ Page Title
│  ├─ Title / Update Divider (when title and update shown)
│  └─ Update Group = Time value + Refresh Trigger / state
└─ Actions
   ├─ Primary Action (conditional, at most one)
   ├─ Secondary / Header Supplement (conditional)
   └─ More Actions Dropdown (conditional)
Bottom Divider
```

台账 Header 的 Leading 必须横向排列为“标题 → 12×12px 分隔符 → 时间与刷新”，不能拆成标题行和更新时间行，也不能把刷新图标移成独立按钮。右侧只渲染存在并获授权的页面动作；Primary、Secondary 与 More 均属于同一 32px 动作行。

## 3. API / 业务数据合同

`title?`, `headerLead?`, `updatedAt`, `updatedAtMeta?`, `showUpdate?`, `showUpdateLabel?`, `updatePlacement?: 'leading'|'actions'`, `variant?: 'default'|'compact'|'ledger'`, `onRefresh?`, `primaryAction?`, `onPrimaryAction?`, `headerSupplement?`, `moreActions?`, `onMoreAction?`。

`viewModes/activeViewMode/onViewModeChange` 可作为历史组件兼容属性，但**台账页面不能依赖这些属性把 Page Mode Switch 放回 Header**。应用级展示设置和查询状态由对应 Toolbar Owner 管理。无 title 时可使用明确定义的 `headerLead`，不能凭空虚构业务标题。

## 4. Geometry / Foundation Mapping

- 台账 Context Area 桌面参考高度 52px，横向内边距 12px；内容垂直居中，底部分割线 1px。内容换行时允许自然增高，不能固定 52px 后裁切。
- 台账标题为 16/28px；更新时间为 16/20px；标题与更新时间之间使用 12×12px 的竖向分隔符，不用文字斜杠或额外标签代替。
- 更新组高度 32px、水平内边距 12px、内容间距 4px、圆角 12px；刷新图标 16×16px。台账预设不渲染 default 版额外时钟 Icon。
- Header Actions 高度 32px、圆角 12px、水平内边距 12px，按钮间距 4px；Primary 使用强调色，Secondary 使用白色 Surface 与 1px Border。
- Header 背景为 `color.neutral.bg.3 (#F5F4F1)`，不是白色悬浮卡片；下方直接衔接页面模式 Surface。
- 应用色值来自 `01-设计Token.md`（背景 #FFFFFF、主字 #1F1E1A、次字 #4D4B45、弱字 #6E6C64、分隔 #DDDBD5、强调 #0071E3）。交互 Button 复用系统 Button Owner，不创建私有按钮视觉。
- 图标必须采用 Lucide 官方 SVG：`refresh-cw`、`loader-circle`、`check`、`more-horizontal` 等按状态使用，遵循全局 Icon Owner。

## 5. Refresh / Action 交互

- 时间胶囊中的刷新入口有明确 `aria-label='刷新数据'`；仅在提供 `onRefresh` 时可触发刷新，没有回调时展示只读时间信息。
- 刷新经过 `idle → loading → success → idle` 可感知状态；加载期间避免重复点击。异常由业务页提供反馈，不将错误吞掉后误报成功。
- 刷新不清空 Business View、Search、Filters、Sort、Page Mode、当前 Locator、滚动与来源状态。
- Primary Action 有且最多一个；「新建」按钮的后续操作载体使用全局规定的**水平、垂直居中 Dialog，680–1280px 宽、540px–80vh 高**，不可使用详情 Drawer 冒充新建窗。Dialog Header 未获明确业务输入时只显示 Title，不自动生成辅助信息。
- More 通过 Dropdown 展开，由调用方传入页面级动作。无动作时 More 入口整个隐藏；操作菜单具备聚焦、Escape 关闭及焦点恢复。
- 内容分栏等场景可按任务隐藏 Primary，但**仍保留标题、更新时间、刷新和底部 Divider**；不因隐藏动作而压缩出错误的空行。

## 6. 响应式与状态

- 1024×576 / 200% zoom 下 Leading 与 Actions 可安全换行，保留标题与时间、刷新及有权限的主操作；次要操作可折入 More，禁止整页 scale。
- 无时间显示 `--:--:--` 或业务明确的未知值；无权限不渲染相应动作，Disabled / Loading / Success / Error 不只用颜色表达。
- Refresh、Primary、More 均有键盘可访问名称和 visible focus，Popovers 关闭恢复触发器焦点。

## 7. 强制生成与验收

生成前按本文件核对台账 Header，并可用 Figma LIST `1979:2`、SPLIT `1973:17259` 或仓库内已登记台账参考图做视觉复核。参考图仅用于校准，本 MD 是正式生成依据。

- [ ] 台账上下文为标题 + 时间胶囊/刷新 + 主操作/More，且保留底部分割线。
- [ ] `ledger` 的 Leading 是 inline：标题、12×12px 分隔符、时间与刷新横向同行，不把 default 的时钟装饰图标照搬。
- [ ] 不存在 Query、Filters、Business View、批量操作、Page Mode Switch 或右侧视图切换进入 Header。
- [ ] 刷新和主操作真实响应；空动作不留占位；时间胶囊加载/完成状态可见。
- [ ] SPLIT 下 Header 不移动页面模式入口；标题与数据更新时间仍在页面上下文区。
- [ ] 样式沿用 Token 与已有 Button/Icon 合同；1024×576 和 200% zoom 核心能力可访问。

## 8. 校准来源（不作为运行时依赖）

- Figma `GAP平台 / 1979:2 / 内容区域-列表`，其中 Header 节点为 `1979:4`。
- Figma `GAP平台 / 1973:17259 / 内容区域-分栏`，其中 Header 节点为 `1973:17267`。
- 画板宽度 2186px 仅是设计校准尺寸，不是运行时固定宽度；实现必须在可用内容宽度内保持同一层级和动作归属。
