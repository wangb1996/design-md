---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas Context Area 的唯一组件 Owner。台账状态严格对齐项目组件中心「数据更新与操作 → ApplicationPageHeader → 台账」预设。基础布局由本 MD 规定，项目代码仅为本次规范校准证据。

## 1. 职责与作用域

承担页面标题、数据更新时间、刷新及状态、页面级主操作和 More 操作。对于台账（`variant='ledger'`）必须呈现**页面标题 + 时间胶囊/刷新入口 + 页面动作**，是页面级上下文，不是查询工具栏。

明确不承担 Business View Tabs、Search、Filters、Sort、Batch Actions、Record Actions、Presentation Settings 及 Page Mode Switch。根 Page Mode Switch 在普通 LIST/CARD/BOARD/CALENDAR 的 Data Control 右侧，在 SPLIT 左侧 Locator Search-Control Row 右侧；SPLIT 右侧 Data Presentation Switch 独立留在右侧。任何旧文档把 Page Mode Switch 固定在 Context Area 的描述都视作已废弃。

## 2. Variants 与组件中心预设

| variant | 内容 | 动作 |
| --- | --- | --- |
| `default` | 更新时间辅助文案、时钟图标/时间、刷新 | 有权限时支持主操作和 More |
| `compact` / 缩略 | 页面标题、时间胶囊及刷新；默认省略「更新时间」文案 | 可选页面动作；不为缺失动作留空位 |
| `ledger` / 台账 | **页面标题 + 标题/更新时间分隔线 + 时间胶囊及刷新**；默认省略「更新时间」文案与 default 版时钟图标 | 右侧主按钮与 More，必要时还有登记的 Header Supplement |

台账预设的示例为：标题「台账结构」、更新时间「09:32:13」、主操作「新建事项」、更多操作「导出当前页 / 查看操作日志」。这些是演示数据，不是固定业务词条。

### 台账 anatomy

```text
ApplicationPageHeader [variant=ledger]
├─ Leading (stacked context)
│  ├─ Page Title
│  ├─ Title / Update Divider (when title and update shown)
│  └─ Update Group
│     ├─ Time value (and optional updatedAtMeta)
│     └─ Refresh Trigger / idle-loading-success indicator
└─ Actions
   ├─ Primary Action (conditional, at most one)
   ├─ Header Supplement (conditional)
   └─ More Actions Dropdown (conditional)
Bottom Divider
```

台账的 Header 左侧 `data-layout='stacked'`，不能照搬 default 预设的 inline 组合；标题、更新时间及刷新构成同一个 leading context。刷新时间与刷新图标保持同一时间胶囊/交互行；不额外生成独立刷新按钮或不相关图标。右侧只渲染存在并获授权的页面动作。

## 3. API / 业务数据合同

`title?`, `headerLead?`, `updatedAt`, `updatedAtMeta?`, `showUpdate?`, `showUpdateLabel?`, `updatePlacement?: 'leading'|'actions'`, `variant?: 'default'|'compact'|'ledger'`, `onRefresh?`, `primaryAction?`, `onPrimaryAction?`, `headerSupplement?`, `moreActions?`, `onMoreAction?`。

`viewModes/activeViewMode/onViewModeChange` 可作为历史组件兼容属性，但**台账页面不能依赖这些属性把 Page Mode Switch 放回 Header**。应用级展示设置和查询状态由对应 Toolbar Owner 管理。无 title 时可使用明确定义的 `headerLead`，不能凭空虚构业务标题。

## 4. Geometry / Foundation Mapping

- Context Area 工作最小高度 48px；标题 16px/24px，正文 14px/20px，辅助信息 12px/16px。
- 主内容间距 `space.3 = 12px`，动作间距 `space.2 = 8px`；更新组采用紧凑时间胶囊，使用圆角 `radius.12`、单行垂直对齐；底部分割线 1px。
- 默认版更新图标框 32×32px，图标 18px；刷新命中区 20×20px，刷新图标 14px；台账与缩略预设不渲染 default 版额外时钟 Icon。
- 应用色值来自 `01-设计Token.md`（背景 #FFFFFF、主字 #1F1E1A、次字 #4D4B45、弱字 #6E6C64、分隔 #DDDBD5、强调 #0071E3）。交互 Button 复用系统 Button Owner，不创建私有按钮视觉。
- 图标必须采用 Lucide 官方 SVG：`refresh-cw`、`loader-circle`、`check`、`more-horizontal` 等按状态使用，遵循全局 Icon Owner。

## 5. Refresh / Action 交互

- 时间胶囊中的刷新入口有明确 `aria-label='刷新数据'`；仅在提供 `onRefresh` 时可触发刷新，没有回调时展示只读时间信息。
- 刷新经过 `idle → loading → success → idle` 可感知状态；加载期间避免重复点击。异常由业务页提供反馈，不将错误吞掉后误报成功。
- 刷新不清空 Business View、Search、Filters、Sort、Page Mode、当前 Locator、滚动与来源状态。
- Primary Action 有且最多一个；「新建」按钮的后续操作载体使用全局规定的**居中 Dialog，680–1280px 宽、480px–80vh 高**，不可使用详情 Drawer 冒充新建窗。
- More 通过 Dropdown 展开，由调用方传入页面级动作。无动作时 More 入口整个隐藏；操作菜单具备聚焦、Escape 关闭及焦点恢复。
- 内容分栏等场景可按任务隐藏 Primary，但**仍保留标题、更新时间、刷新和底部 Divider**；不因隐藏动作而压缩出错误的空行。

## 6. 响应式与状态

- 1024×576 / 200% zoom 下 Leading 与 Actions 可安全换行，保留标题与时间、刷新及有权限的主操作；次要操作可折入 More，禁止整页 scale。
- 无时间显示 `--:--:--` 或业务明确的未知值；无权限不渲染相应动作，Disabled / Loading / Success / Error 不只用颜色表达。
- Refresh、Primary、More 均有键盘可访问名称和 visible focus，Popovers 关闭恢复触发器焦点。

## 7. 强制生成与验收

生成前核对项目组件中心「数据更新与操作 → 台账」预设及 `references/visual-assets/standards-showcase/ledger-list.png` / `ledger-split.png` 中对应 Header。参考图作视觉校准，组件合同以本 MD 为正式生成依据。

- [ ] 台账上下文为标题 + 时间胶囊/刷新 + 主操作/More，且保留底部分割线。
- [ ] `ledger` 的 Leading 是 stacked，标题/更新时间按组件预设组织，不把 default 的时钟装饰图标照搬。
- [ ] 不存在 Query、Filters、Business View、批量操作、Page Mode Switch 或右侧视图切换进入 Header。
- [ ] 刷新和主操作真实响应；空动作不留占位；时间胶囊加载/完成状态可见。
- [ ] SPLIT 下 Header 不移动页面模式入口；标题与数据更新时间仍在页面上下文区。
- [ ] 样式沿用 Token 与已有 Button/Icon 合同；1024×576 和 200% zoom 核心能力可访问。

## 8. 校准来源（不作为运行时依赖）

- `SupervisionPlatform/apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`：`application-page-header` 的 `ledger` 预设及「数据更新与操作」分组。
- `SupervisionPlatform/apps/web/src/features/ui-component-center/ui/ProductionComponentPreviewAdapters.jsx`：`ApplicationPageHeaderAdapter` 的台账演示参数。
- `SupervisionPlatform/apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`：`ApplicationPageHeader`、刷新状态与 `variant='ledger'` 结构。
