---
component_id: application-page-layout-container
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面布局容器 / ApplicationPageLayoutContainer

> Canvas 内页面级编排容器。Page Mode 的状态属于页面根状态，Page Mode Switch 的唯一物理 Owner 是 `ApplicationPageHeader / Context Area`。

## 1. 标准职责

```text
ApplicationPageLayoutContainer
├─ ContextArea
│  ├─ Page Context
│  └─ Page Actions + Page Mode Switch (optional)
├─ MetricsSlot (optional)
└─ PageModeSurface / DataRegion
   ├─ DataControl / Toolbar (when required)
   └─ DataDisplay / WorkSurface
```

对于标准数据页，Data Control 可以与 Data Display 组合成同一 Surface，例如 LIST 的 List Toolbar + DataTable；这种组合不改变 Page Mode Switch 的 Owner。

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
| Primary text | `color.neutral.fg.4` | #282722 |
| Canvas subtle background | `color.neutral.bg.3` | #F2F2EF |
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

唯一入口：

```text
ContextArea
└─ Right
   ├─ Page Actions
   └─ Page Mode Switch (optional)
```

规则：

- Page Mode Switch 仅在当前 Page Type 开放两个及以上模式时渲染；
- LIST / CARD / SPLIT / BOARD / CALENDAR 下入口物理位置不变；
- Container 不在 Surface 内建立 Page Mode Slot；
- 不在 LIST Toolbar、CARD Toolbar、BOARD Toolbar、CALENDAR Toolbar 或 SPLIT Left/Right 复制；
- 任一页面同一时刻最多一组 Page Mode Switch。

---

## 4. Page Mode Surface Mapping

```text
pageMode = LIST
→ List Surface
   ├─ QueryToolbar / 列设置
   └─ DataTable / Pagination

pageMode = CARD
→ Card Surface
   ├─ QueryToolbar / 卡片设置
   └─ Card Grid

pageMode = SPLIT
→ Split Surface
   ├─ Left Locator / Directory
   └─ Right Tabs? / View Mode? / Presentation Settings? / Data Display

pageMode = BOARD
→ Board Surface
   ├─ QueryToolbar / 看板设置
   └─ KanbanBoard

pageMode = CALENDAR
→ Calendar Surface
   ├─ QueryToolbar / 日历设置
   └─ Calendar Presentation
```

Surface 内的 Settings 属于 Data Presentation，不改变 Page Mode。

---

## 5. SPLIT 特殊边界

```text
Split Surface
├─ Left Sidebar
│  ├─ Locator Title / Header (optional)
│  ├─ Directory Search (optional)
│  ├─ Locator / Directory
│  └─ Directory Settings (optional)
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings (optional)
   └─ Data Display / Work Surface
```

明确：

```text
Context Area Page Mode Switch
→ changes PageState.pageMode

SPLIT Right View Mode
→ changes splitState.dataPresentation
→ pageMode remains SPLIT
```

SPLIT Left Sidebar 不持有 Page Mode。右侧没有 Tabs / View Mode / Settings 时，对应空容器全部收起，Data Display 直接上移。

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
- Page Mode Switch 始终留在 Context Area 作用域；
- Surface 可以按各自 Owner 换行、减少列数或建立局部横向滚动；
- Container 不通过 `scale()` / `zoom` 改变页面结构；
- 最低支持 1024px，并验收浏览器 200% zoom。

---

## 11. 禁止事项

- 禁止在 List / Card / Board / Calendar Toolbar 创建 Page Mode Slot；
- 禁止在 SPLIT Left Sidebar / Right Content 创建 Page Mode Slot；
- 禁止把 View Mode 提升为 Page Mode；
- 禁止使用通用 View Settings 代替 Presentation-specific Settings；
- 禁止消费 `--application-* / --ui-*`；
- 禁止把 DETAIL / COMPOSITE 写入 `pageMode`；
- 禁止恢复 `pageLayout` 作为五层模型字段。

---

## 12. 验收

- [ ] `pageType / pageMode` 使用 v2 正式字段；
- [ ] Page Mode Switch（如有）仅在 Context Area；
- [ ] 所有 Page Mode Surface 不复制 Page Mode；
- [ ] SPLIT Right View Mode 只改变 Data Presentation；
- [ ] 没有 `pageMode` 状态副本；
- [ ] 主纵向 Scroll Owner 唯一；
- [ ] 系统状态有稳定承载区；
- [ ] 1024px / 200% zoom 可访问。
