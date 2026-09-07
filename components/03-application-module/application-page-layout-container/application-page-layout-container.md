---
component_id: application-page-layout-container
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面布局容器 / ApplicationPageLayoutContainer

> Canvas 内页面级编排容器，不承载业务数据逻辑，也不拥有 Page Mode Switch 的固定物理位置。

## 1. 标准职责

```text
ApplicationPageLayoutContainer
├─ ContextArea
├─ MetricsSlot (optional)
└─ PageModeSurface / DataRegion
   ├─ DataControl / Toolbar (when required)
   └─ DataDisplay / WorkSurface
```

对于标准数据页，Data Control 可以与 Data Display 组合成同一 Surface，例如 LIST 的 List Toolbar + DataTable。

Container 负责：

- 维护 Context Area、Metrics、Page Mode Surface 的稳定层级；
- 接收 `pageType` 与 `pageMode`；
- 把具体结构交给 Page Mode / 特殊结构 Owner；
- 同一路由切换 Page Mode 时保留可兼容数据上下文；
- 统一 Canvas 主纵向 Scroll Owner；
- 为 Loading / Empty / Error 等系统状态提供稳定承载位置。

---

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Standard section gap | `space.3` | 12px |
| Compact section gap | `space.2` | 8px |
| Primary text | `color.neutral.fg.4` | #282722 |
| Canvas subtle background | `color.neutral.bg.3` | #F2F2EF |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

Surface、Sidebar 宽度、Card Grid、Board Lane、Calendar 等几何由对应 Owner 持有。

---

## 3. Page Mode

正式 Page Mode：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

`DETAIL / COMPOSITE` 是特殊结构资产，不进入 `pageMode`。

Page Mode Switch 修改：

```text
PageState.pageMode
```

但 **Container 不规定 Page Mode Switch 永远位于 Context Area**。

物理位置由 Page Type + Page Mode 组合确定。目前标准数据页合同：

```text
LIST
→ List Toolbar / List Header 右侧

SPLIT
→ Left Sidebar / Navigation Header 右侧

CARD / BOARD / CALENDAR
→ 由对应 Page Type / Page Mode Surface 登记；
  未登记时不得自动退回 Header，视为 Spec Gap
```

任一页面同一时刻最多渲染一组 Page Mode Switch。

---

## 4. LIST 插槽

```text
List Surface
├─ List Toolbar / Data Control
│  ├─ Query / Filter Area
│  └─ Body Actions
│     ├─ Page Mode Switch (optional)
│     └─ 列设置 (optional)
├─ Batch Actions (conditional)
├─ DataTable
└─ Pagination
```

Page Mode Switch 位于列表表头右侧，但不成为 L4 Data Control 的业务查询状态。

---

## 5. SPLIT 插槽

```text
Split Surface
├─ Left Sidebar
│  ├─ Navigation Header
│  │  └─ Page Mode Switch (optional)
│  ├─ Directory Search
│  ├─ Locator / Directory
│  └─ Directory Settings
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings (optional)
   └─ Data Display
```

SPLIT Right View Mode 只改变 `dataPresentation`；Presentation Settings 使用“列设置 / 卡片设置 / 看板设置 …”等具体名称。

---

## 6. 状态保持

Page Mode 切换默认保留：

```text
businessView
search
filters
sort
pagination semantics
source context
recoverable scroll state
```

Container 不建立第二个 `pageMode` 副本，也不把 `splitState.viewMode` 当成 Page Mode。

如果目标 Page Mode 不支持某项状态，必须由目标 Owner 定义显式降级，而不是静默丢失。

---

## 7. Scroll Owner

默认：

```text
Content Canvas / PageLayoutContainer
→ primary vertical scroll owner
```

局部结构可以拥有有边界的局部滚动：

- LIST / DataTable：必要横向滚动；
- SPLIT Left Sidebar：目录过长时局部纵向滚动；
- SPLIT Right Data Surface：表格/看板必要横向滚动；
- BOARD：泳道横向滚动。

禁止多个无边界纵向 Scroll Owner 相互嵌套。

---

## 8. 非职责

- 不负责搜索请求；
- 不保存筛选业务事实；
- 不决定业务权限；
- 不复制 Data Display 子组件；
- 不拥有 Page Mode Switch 的内部视觉；
- 不重新定义 Layout / Component 的局部几何；
- 不因为旧实现 API 存在就增加新的运行时页面字段。

---

## 9. 响应式

读取 `../../../06-基础通用规范/01-视口适配/视口适配.md`。

- Standard 使用 `space.3 (12px)` 区块间距；
- Compact 使用 `space.2 (8px)`；
- Page Mode Switch 随其 Owner 区域响应，不跨区域搬家；
- Container 不通过 `scale()` / `zoom` 改变页面结构身份；
- 1024px 与 200% zoom 下所有页面级模式入口必须可访问。

---

## 10. 禁止事项

- 禁止把 Page Mode Switch 固定写死为 Header Owner；
- 禁止 LIST / SPLIT 同时渲染两组 Page Mode Switch；
- 禁止 SPLIT Right Content 出现 Page Mode Switch；
- 禁止使用通用 `View Settings` 代替 Presentation-specific Settings；
- 禁止消费 `--application-* / --ui-*`；
- 禁止把 DETAIL / COMPOSITE 写入 `pageMode`。

---

## 11. 验收

- [ ] `pageType / pageMode` 使用 v2 正式字段；
- [ ] LIST Page Mode 位于 List Toolbar / Header 右侧；
- [ ] SPLIT Page Mode 位于 Left Navigation Header 右侧；
- [ ] Right View Mode 只改变 Data Presentation；
- [ ] 没有 Page Mode 状态副本；
- [ ] 主纵向 Scroll Owner 唯一；
- [ ] 1024px / 200% zoom 可访问。
