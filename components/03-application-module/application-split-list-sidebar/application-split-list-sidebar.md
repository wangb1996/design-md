---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 分栏定位导航 / ApplicationSplitListSidebar

## 1. 定位

SPLIT Left Sidebar 中的定位/目录模块，提供 Navigation Header、目录搜索、Locator / Directory、当前选择和可选目录设置。

本组件**不拥有页面根 `pageMode` 状态**，但在 Locator Search-Control Row 右侧提供受控模式入口位置。Page Type / SPLIT Owner 可以在此呈现唯一 Page Mode Switch。

---

## 2. 标准结构

```text
ApplicationSplitListSidebar
├─ Navigation Header (conditional)
│  └─ Title / Summary
├─ Search-Control Row (conditional)
│  ├─ Directory Search (optional)
│  └─ Page Mode Switch (optional)
├─ Locator / Directory Items
└─ Directory Settings (optional)
```

### Search-Control Row

允许组合：

```text
Directory Search
    只过滤左侧 Locator / Directory

Page Mode Switch
    仅当宿主 Page Type 开放两个及以上 Page Mode
```

Page Mode Switch 固定在 Search-Control Row 右端；Directory Search 缺失时仍靠右对齐，但不生成空搜索框。两者都缺失时整行不渲染。

没有 Title / Summary 时不生成空 Header。

---

## 3. Props / Generation Contract

至少支持等价能力：

```text
items: SplitSidebarItem[]
activeItemId?: string
onItemSelect(item)
title?: string
summary?: string
searchValue?: string
onSearchValueChange?(value)
availablePageModes?: PageMode[]
pageMode?: PageMode
onPageModeChange?(mode)
directorySettings?: optional action
```

具体框架 API 可以不同，但生成结果必须保留相同插槽职责。

---

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Item gap | `space.2` | 8px |
| Section gap | `space.3` | 12px |
| Item padding | `space.2` | 8px |
| Item radius | `radius.16` | 16px |

Sidebar 360px / 300px 宽度由 SPLIT Layout Owner 持有，本组件不重复定义。

Search-Control Row 使用 8px 间距并占满 Sidebar 宽度。Directory Search 弹性占据剩余空间；Page Mode 入口高 32px、圆角 12px，显示当前模式文字和下拉指示。展开菜单只列出实际开放模式，当前项带勾选与 selected/current 语义；不得退化成只显示图标的无名称按钮。

---

## 5. Navigation Header 与 Search-Control Row

```text
Title / Summary

Directory Search               Page Mode Switch
```

规则：

- Title 是当前 Locator / Directory 的身份，不是页面主标题的重复副本；
- Navigation Header 只表达当前 Locator / Directory 身份，不承载 Page Mode；
- Page Mode Switch 在 Search-Control Row 中必须显示当前模式；
- Page Mode Switch 只修改调用方传入的页面根状态；
- Search-Control Row 不允许放 SPLIT Right View Mode 或 Presentation Settings；
- 没有 Page Mode 时右侧不留固定宽度。

---

## 6. Search / Directory

- Directory Search 只过滤/定位左侧目录，不自动覆盖页面级 Search；
- 搜索输入应紧邻 Directory 内容，但不与 Header Action 共用同一语义；
- Item 选择通过回调上报；
- 当前选择必须有可见和可访问的 Current 状态；
- Count / Summary 属于目录元信息，不伪装为筛选条件。

---

## 7. 作用域

Left Sidebar 可以持有：

```text
Navigation Header
Search-Control Row / Directory Search / Page Mode physical slot (when assigned)
Locator / Directory
Directory Settings
Current locator selection
```

不持有：

```text
SPLIT Right View Mode
Right Presentation Settings
Business View
Page Search / Filters / Sort
Page Actions
```

Page Mode 的**状态 Owner 仍是 PageState**，Sidebar 只提供物理挂载位。

---

## 8. 响应式

组件填满 SPLIT 分配的 Sidebar 宽度；内容过长时本区域可以拥有受控纵向滚动。

- Standard / Condensed 宽度由 SPLIT Owner 分配 360px；
- Compact 由 SPLIT Owner 分配 300px；
- Header Title 可截断；
- 200% zoom 下 Search-Control Row 允许换行，但 Page Mode 不进入 Header 或右侧内容；
- Directory Search 与 Page Mode 不能相互覆盖，搜索框优先弹性收缩且保持可输入宽度。

---

## 9. Accessibility

- Sidebar 使用 `<aside>` 或等价 landmark，并有可访问名称；
- Search-Control Row 的 Page Mode Switch 有独立 aria-label；
- Current Item 使用 `aria-current` 或等价语义；
- Search 有明确 label；
- Item 可以完全通过键盘选择；
- Search-Control Row 保持 Search → Page Mode → Locator Items 的可理解 Tab 顺序。

---

## 10. 禁止事项

- 禁止在 Sidebar 内维护第二份 `pageMode`；
- 禁止把 Page Mode Switch 放进 Navigation Header 或目录项；
- 禁止把 Right View Mode / Presentation Settings 放进 Search-Control Row；
- 禁止在 PageHeader、Search-Control Row 与其它区域重复 Page Mode Switch；
- 禁止消费 `--application-* / --ui-*`；
- 禁止本组件定义 SPLIT 根宽度；
- 禁止依赖外部源码决定颜色/间距。

---

## 11. 验收

- [ ] Navigation Header 只显示 Locator 身份；
- [ ] LEDGER / SPLIT 可在 Search-Control Row 右侧呈现唯一 Page Mode Switch；
- [ ] Sidebar 不拥有 Page Mode 状态副本；
- [ ] Search 与 Page Mode 状态分离但物理同行；
- [ ] Right View Mode / Settings 不进入 Sidebar；
- [ ] 360px / 300px 下内容可读且 200% zoom 可访问。
