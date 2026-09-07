---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 分栏定位导航 / ApplicationSplitListSidebar

## 1. 定位

SPLIT Left Sidebar 中的定位/目录模块，提供 Navigation Header、目录搜索、Locator / Directory、当前选择和可选目录设置。

本组件**不拥有页面根 `pageMode` 状态**，但提供受控 `Navigation Header Action` 插槽。Page Type / SPLIT Owner 可以把唯一 Page Mode Switch 挂载到该插槽。

---

## 2. 标准结构

```text
ApplicationSplitListSidebar
├─ Navigation Header (conditional)
│  ├─ Left   Title / Summary
│  └─ Right  Header Action (optional)
├─ Directory Search (optional)
├─ Locator / Directory Items
└─ Directory Settings (optional)
```

### Header Action

允许：

```text
Page Mode Switch
    仅当宿主 Page Type 明确要求 SPLIT 的页面模式入口位于左侧标题右侧

Directory-local action
    仅限明确登记且不会与 Page Mode / View Mode 混淆的目录动作
```

LEDGER / SPLIT：`Header Action = Page Mode Switch (optional)`。

没有 Title、Summary、Header Action 时，不生成空 Header。

---

## 3. Props / Generation Contract

至少支持等价能力：

```text
items: SplitSidebarItem[]
activeItemId?: string
onItemSelect(item)
title?: string
summary?: string
headerAction?: ReactNode / equivalent
searchValue?: string
onSearchValueChange?(value)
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
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / Divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Item gap | `space.2` | 8px |
| Section gap | `space.3` | 12px |
| Item padding | `space.2` | 8px |
| Item radius | `radius.16` | 16px |

Sidebar 360px / 300px 宽度由 SPLIT Layout Owner 持有，本组件不重复定义。

---

## 5. Navigation Header

```text
Title / Summary                 Header Action
```

规则：

- Title 是当前 Locator / Directory 的身份，不是页面主标题的重复副本；
- Header Action 与 Title 垂直居中；
- Page Mode Switch 放入此处时必须显示当前模式；
- Page Mode Switch 只修改调用方传入的页面根状态；
- Header Action 不允许放 SPLIT Right View Mode 或 Presentation Settings；
- 没有 Action 时右侧不留固定宽度。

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
Page Mode physical slot (when assigned)
Directory Search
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
- Header Title 可截断，但 Header Action 仍可访问；
- 200% zoom 下允许 Header 内部换行/重排，不把 Page Mode 丢入右侧内容；
- Directory Search 与 Items 不得被 Header Action 覆盖。

---

## 9. Accessibility

- Sidebar 使用 `<aside>` 或等价 landmark，并有可访问名称；
- Header Action 的 Page Mode Switch 有独立 aria-label；
- Current Item 使用 `aria-current` 或等价语义；
- Search 有明确 label；
- Item 可以完全通过键盘选择；
- Header Action 不破坏 Locator 的 Tab 顺序。

---

## 10. 禁止事项

- 禁止在 Sidebar 内维护第二份 `pageMode`；
- 禁止把 Page Mode Switch 放到 Directory Search 行冒充搜索动作；
- 禁止把 Right View Mode / Presentation Settings 放进 Navigation Header；
- 禁止同时在 Header 与其它区域重复 Page Mode Switch；
- 禁止消费 `--application-* / --ui-*`；
- 禁止本组件定义 SPLIT 根宽度；
- 禁止依赖外部源码决定颜色/间距。

---

## 11. 验收

- [ ] Navigation Header 支持右侧 Header Action；
- [ ] LEDGER / SPLIT 可在标题右侧挂载唯一 Page Mode Switch；
- [ ] Sidebar 不拥有 Page Mode 状态副本；
- [ ] Search 与 Header Action 作用域分离；
- [ ] Right View Mode / Settings 不进入 Sidebar；
- [ ] 360px / 300px 下内容可读且 200% zoom 可访问。
