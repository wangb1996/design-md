---
component_id: application-page-layout-container
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面布局容器 / ApplicationPageLayoutContainer

> Canvas 内页面级编排容器。Page Mode 的状态属于页面根状态；普通模式由 Data Control 右侧承载物理入口，SPLIT 由左侧 Locator Search-Control Row 承载。

## 1. 标准职责

```text
ApplicationPageLayoutContainer
├─ ContextArea
│  ├─ Page Context
│  └─ Page Actions
├─ MetricsSlot (optional)
└─ PageModeSurface / DataRegion
   ├─ DataControl / Toolbar (when required; ordinary Page Mode Switch optional)
   └─ DataDisplay / WorkSurface
```

对于标准数据页，Data Control 可以与 Data Display 组合成同一 Surface，例如 LIST 的 List Toolbar + DataTable。Container 只传递页面根状态，不复制入口；实际物理位置由当前 Page Mode 的文字合同确定。

Container 负责：

- 维护 Context Area、Metrics、Page Mode Surface 的稳定层级；
- 接收 `pageType` 与 `pageMode`；
- 根据 `pageMode` 挂载 LIST / CARD / SPLIT / BOARD / CALENDAR Surface；
- 把特殊详情/复合结构交给对应结构 Owner；
- 同一路由切换 Page Mode 时保留可兼容数据上下文；
- 统一 Canvas 主纵向 Scroll Owner；
- 为 Loading / Empty / Error / No Permission 等系统状态提供稳定承载位置。

---

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Standard section gap | `space.3` | 12px |
| Compact section gap | `space.2` | 8px |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Canvas subtle background | `color.neutral.bg.3` | #F5F5F3 |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

Surface、Sidebar、Card Grid、Board Lane、Calendar、Drawer 等专用几何由对应 Owner 持有。

---

## 3. Page Mode Contract

正式 Page Mode：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

`DETAIL / COMPOSITE` 是特殊结构资产，不进入 `pageMode`。

页面根状态：

```text
PageState.pageMode
```

按页面结构分配唯一入口：

```text
LIST / CARD / BOARD / CALENDAR
→ DataControl / Toolbar / Body Right

SPLIT
→ Left Locator / Search-Control Row / Right
```

规则：

- Page Mode Switch 仅在当前 Page Type 开放两个及以上模式时渲染；
- 普通模式由对应 Data Control 承载；SPLIT 由左侧 Locator Control 承载；
- Container 不建立第二个 Page Mode Slot；
- 不在 PageHeader、Data Display 或 SPLIT Right Content 复制；
- 任一页面同一时刻最多一组 Page Mode Switch；
- 当同一页面同时开放 LIST 与 SPLIT 时，Container 只有在 `splitLocatorDimension` 已由用户或业务合同确认后才能暴露 SPLIT；未确认时必须由生成阶段提问，不能由 Container 猜测；
- 模式切换按 `pageMode` 挂载目标 Owner 的完整 Surface，不通过隐藏/显示局部区域把 LIST 与 SPLIT 组合成混合 DOM 结构。

---

## 4. Page Mode Surface Mapping

```text
pageMode = LIST
→ List Surface
   ├─ QueryToolbar / Page Mode? / 列设置
   └─ DataTable / Pagination

pageMode = CARD
→ Card Surface
   ├─ QueryToolbar / Page Mode? / 卡片设置
   └─ Card Grid

pageMode = SPLIT
→ Split Surface
   ├─ Left Search-Control Row / Page Mode? / Locator / Directory
   └─ Right Metrics? / Tabs? / Query / View Mode? / Presentation Settings? / Data Display

pageMode = BOARD
→ Board Surface
   ├─ QueryToolbar / Page Mode? / 看板设置
   └─ KanbanBoard

pageMode = CALENDAR
→ Calendar Surface
   ├─ QueryToolbar / Page Mode? / 日历设置
   └─ Calendar Presentation
```

Surface 内的 Settings 属于 Data Presentation，不改变 Page Mode。

以上五种 Surface 互斥。共享 Query State、Selection 或基础组件不授权修改各自的结构合同；尤其 LIST 必须保持全宽内容区，SPLIT 必须保持左 Locator + 右 Content，不能因为代码复用而交换 Toolbar、Sidebar、Surface、间距或控制位置。

### 列表面板底部间距

LIST 与 SPLIT 右栏中，若 List Surface 的末项是实际渲染的分页栏，面板使用 `padding-bottom: 0px`。分页栏底边与面板内底边对齐，中间不留 margin、空槽或占位。仅调整面板底部，顶部及左右内边距、面板外侧页面间距均沿用对应布局。紧凑、换行及缩放状态同样适用。

- 标准桌面面板内边距按上、右、下、左为 `12px 12px 0px 12px`。分页栏按 [ListTablePagination](../../02-application-atomic/list-table-pagination/list-table-pagination.md) 保留自身内边距与高度。标准单行高 56px，32px 控件下方只保留分页栏自身的 12px。空间不足时允许换行增高。
- 无分页栏时保留面板默认内边距。判断以实际渲染为准，禁用翻页按钮不等于隐藏分页栏。其他面板沿用各自规范。

### LEDGER / LIST 标准装配

Figma `1979:2` 固定以下普通台账列表层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ List Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ List Surface / white / 20px radius / 12px top and side padding / border none / shadow none / min-height fills remainder
      ├─ Business View + Query Toolbar
      ├─ 12px gap
      ├─ DataTable
      └─ Result Footer + Pagination
```

- LIST Content 没有 Locator 或 Split Sidebar；
- Summary 与 List Surface 使用同一 Result Scope，但 Summary 不受 Pagination 影响；
- 如果没有可信 Ledger Metrics，Summary 整段收起，List Surface 上移，不保留 64px 空槽；
- 画板 2186px 只用于比例校准，运行时使用可用内容宽度，禁止固定页面宽度或整体缩放。

---

### LEDGER / CARD 标准装配

Figma `1998:164` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Card Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ Card Surface / white / 20px radius / 12px inner padding / border none / shadow none
      ├─ Business View / 32px pill Tabs (optional; present in current reference)
      ├─ 12px gap (only when Business View exists)
      ├─ QueryToolbar / 32px / Result Summary + Search + Filters | Page Mode + Settings
      ├─ 12px gap
      └─ Card Grid / 12px gap / 418px desktop reference cards
```

- Card Surface 内的 Business View、QueryToolbar、Card Grid 与分页属于同一连续工作区；
- 当前参考存在 Business View；按 Figma `2015:480` 的最新 Toolbar 节奏，业务没有真实 Tabs 时整行与 8px Gap 一并收起；
- 记录 Card 使用 12px Radius、12px Padding、1px Border，不继承外层内容背景 Surface 的 20px Radius；
- 2186px 画板中的 5×418px Grid 仅用于桌面校准，运行时按 CARD Owner 减少列数；
- CARD 不生成 Lane Header，也不按 BOARD 的横向 Track 滚动。

### LEDGER / BOARD 标准装配

Figma `1998:1087` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Board Content / subtle background / 12px padding
   ├─ Ledger Summary / 64px / unboxed (when meaningful)
   ├─ 12px gap
   └─ Board Surface / white / 20px radius / 12px inner padding / border none / shadow none
      ├─ QueryToolbar / one 32px row
      ├─ 12px gap
      └─ KanbanBoard / horizontal track
         └─ Lane* / 418px desktop reference
            ├─ Lane Header / 46px
            ├─ 12px gap
            └─ Record Card* / 195px reference / 12px vertical gap
```

- 当前参考没有 Business View Row；仅在页面合同明确登记时条件插入，不保留默认空行；
- Lane 是透明纵向 Track，不创建旧式浅灰 Lane Container；
- Lane Header 与 Record Card 都使用白色背景、1px Border、12px Radius、12px Padding；
- BOARD 仅在 `boardLaneDimension`、Lane 顺序与 Record → Lane 映射已确认后开放；
- 画板中的 5×418px Lane 只用于校准，窄屏由 Board Surface 横向滚动，不压缩 Lane 或整页缩放。

---

## 5. SPLIT 特殊边界

```text
Split Surface
├─ Left Sidebar
│  ├─ Locator Title / Header (optional)
│  ├─ Search-Control Row
│  │  ├─ Directory Search (optional)
│  │  └─ Page Mode Switch (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Ledger Metrics / Context Summary (optional)
   └─ Right Work Surface
      ├─ Content Tabs / Business View (optional)
      ├─ Query / Result Summary (optional)
      ├─ View Mode Switch (optional)
      ├─ Presentation Settings (optional)
      └─ Data Display / Work Surface
```

明确：

```text
Left Locator Search-Control Row Page Mode Switch
→ changes PageState.pageMode

SPLIT Right View Mode
→ changes splitState.dataPresentation
→ pageMode remains SPLIT
```

SPLIT Left Sidebar 只承载受控入口，不持有第二份 Page Mode 状态。右侧没有 Tabs / View Mode / Settings 时，对应空容器全部收起，Data Display 直接上移。

SPLIT 不使用通用 Data Control 作为 Split Surface 上方的全宽独立工具栏。右侧结果的查询控制归 Right Content；只有页面合同明确要求且作用于左右两侧的全局控制才可留在 Split Surface 之前。任何全宽控制都不得复制左侧持有的根 Page Mode。

### LEDGER / SPLIT 标准装配

Figma `1973:17259` 固定以下层级：

```text
Content Canvas
├─ Context Area / full width / 52px desktop reference
└─ Split Surface / min-height fills remaining canvas
   ├─ ApplicationSplitListSidebar / 360px
   └─ Right Content / minmax(0, 1fr) / 12px padding
      ├─ Ledger Summary / 64px
      ├─ 12px gap
      └─ List Surface / white / 20px radius / 12px top and side padding / border none / shadow none
         ├─ Business View (optional; absent in current Figma reference)
         ├─ Query Toolbar / one 32px row
         ├─ 12px gap
         ├─ DataTable
         └─ Result Footer + Pagination
```

解释：Right Content 顶部 12px Padding 后先放 64px Ledger Summary；Summary 与 List Surface 之间是 12px Gap。List Surface 内部从 12px Padding 开始，当前 Figma 参考直接组织一行 32px Toolbar；Toolbar 与 Table 之间保持 12px 间距。Table 与 Footer 连续排列，底部按上文「列表面板底部间距」执行。Business View 仅在业务合同真实要求时条件插入 Toolbar 之前；缺失时不保留空行或额外间距。不得把 Metrics 塞进白色 List Surface，也不得把 Toolbar、Table、Pagination 拆成多张卡片。List / Card / Board Surface 均是无 Border、无 Shadow 的外层内容背景面；只有 Record Card、Lane Header、Table Divider 等已登记的内部元素可以使用 Border。

- Context Area 横跨完整内容宽度，不能缩进到右栏，也不能被左侧 Locator 截断；
- 360px Sidebar 是页面内部 Locator，不是应用外层左侧导航或平台 `GlobalSidebar`；
- Sidebar 与 Right Content 共用浅色页面背景，固定分栏使用 1px Divider，可调宽分栏使用[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md)覆盖边界，禁止再画静态分隔线；
- 画板 2186px 只用于比例校准，运行时使用 `360px minmax(0, 1fr)`，禁止固定页面宽度或整体缩放；
- 切换 Locator 后，Right Metrics、Result Summary、Table 与 Pagination 共享同一 Result Scope；
- 如果业务没有可信 Ledger Metrics，整段 Summary 收起，List Surface 上移，不保留 64px 空槽。

---

## 6. 状态保持

Page Mode 切换默认保留可兼容的：

```text
businessView
search
filters
sort
pagination semantics
active object / selection when valid
source context
recoverable scroll state
```

Container 不建立第二个 `pageMode` 副本，也不把 `splitState.viewMode` 当成 Page Mode。

目标模式不支持某项状态时，由目标 Page Mode Owner 明确降级，不能静默丢失。

---

## 7. Scroll Owner

默认：

```text
Content Canvas / PageLayoutContainer
→ primary vertical scroll owner
```

局部结构可拥有有边界的局部滚动：

- DataTable：必要横向滚动；
- SPLIT Left Sidebar：目录过长时局部纵向滚动；
- SPLIT Right Data Surface：必要横向滚动；
- BOARD：泳道横向滚动；
- Calendar：由 Calendar Owner 登记必要局部滚动。

禁止多个无边界纵向 Scroll Owner 相互嵌套。

---

## 8. System State Placement

Loading / Empty / Error / No Permission / Partial Failure 应替换或覆盖受影响的 Data Region，不改变 Page Type / Page Mode 的分类身份。

- 页面级失败：在 PageModeSurface / DataRegion 稳定承载；
- 局部失败：就地替换对应 Module / DataDisplay；
- Retry 成功后恢复可兼容查询、Page Mode 和来源上下文。

---

## 9. 非职责

- 不负责搜索请求；
- 不保存筛选业务事实；
- 不决定权限；
- 不拥有 Page Mode Switch 内部视觉；
- 不拥有 View Mode / Presentation Settings 内部状态；
- 不重新定义 Component / Layout 私有几何；
- 不因为历史 API 存在就增加 `pageLayout` 或其它运行时层级。

---

## 10. 响应式

- Standard section gap：`space.3 (12px)`；
- Compact：`space.2 (8px)`；
- Page Mode Switch 始终留在当前结构规定的控制作用域；
- Surface 可以按各自 Owner 换行、减少列数或建立局部横向滚动；
- Container 不通过 `scale()` / `zoom` 改变页面结构；
- 最低支持 1024px，并验收浏览器 200% zoom。

---

## 11. 禁止事项

- 禁止在 PageHeader 或 Data Display 创建 Page Mode Slot；
- 禁止在 SPLIT Navigation Header / Right Content 创建 Page Mode Slot；
- 禁止把 View Mode 提升为 Page Mode；
- 禁止在缺少 `splitLocatorDimension` 时从 LIST 列、Filter 或示例数据推断 SPLIT 左侧卡片逻辑；
- 禁止在缺少 `boardLaneDimension`、Lane 顺序或 Record → Lane 映射时从 Status、Filter 或示例文案推断 BOARD；
- 禁止把 LIST 与 SPLIT 同时挂载后通过 CSS 隐藏实现切换，或保留目标 Page Mode 合同之外的布局和细节；
- 禁止把 CARD Grid 与 BOARD Lane Track 折中成同一套布局；
- 禁止使用通用 View Settings 代替 Presentation-specific Settings；
- 禁止消费 `--application-* / --ui-*`；
- 禁止把 DETAIL / COMPOSITE 写入 `pageMode`；
- 禁止恢复 `pageLayout` 作为五层模型字段。

---

## 12. 验收

- [ ] `pageType / pageMode` 使用 v2 正式字段；
- [ ] 普通模式 Page Mode Switch（如有）仅在 Data Control 右侧；
- [ ] LEDGER / LIST 的 Context Area 横跨全宽，随后按 Ledger Summary（如有）→ 单一 List Surface 排列；
- [ ] LEDGER / CARD 按 Context Area → Ledger Summary → 单一 Card Surface → Card Grid 排列，记录 Card 为 12px Radius；
- [ ] LEDGER / BOARD 按 Context Area → Ledger Summary → 单一 Board Surface → Lane Track 排列，且 Lane Dimension 已确认；
- [ ] SPLIT Page Mode Switch（如有）仅在左侧 Locator Search-Control Row；
- [ ] PageHeader 与 Data Display 不复制 Page Mode；
- [ ] SPLIT Right View Mode 只改变 Data Presentation；
- [ ] LIST + SPLIT 同时开放时，`splitLocatorDimension` 与卡片展示逻辑已确认；
- [ ] 当前只挂载当前 Page Mode 的完整标准 Surface，未混合两套布局；
- [ ] LEDGER / SPLIT 的 Context Area 横跨全宽，随后才进入 360px + `minmax(0,1fr)` 分栏；
- [ ] 右栏按 Ledger Summary → 单一 List Surface 排列，Toolbar / Table / Pagination 不拆卡；
- [ ] 页面内部 Locator 不被误生成成平台 `GlobalSidebar` 或第二套应用导航；
- [ ] 没有 `pageMode` 状态副本；
- [ ] 主纵向 Scroll Owner 唯一；
- [ ] 系统状态有稳定承载区；
- [ ] 1024px / 200% zoom 可访问。
