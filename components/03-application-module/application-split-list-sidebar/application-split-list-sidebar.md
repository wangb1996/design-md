---
component_id: application-split-list-sidebar
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 分栏定位导航 / ApplicationSplitListSidebar

## 1. 定位

SPLIT Left Sidebar 中的定位/目录模块，提供 Navigation Header、目录搜索、Locator / Directory、当前选择和可选目录设置。Figma `1973:17298` 是标准 360px 分类定位器校准：它属于页面内容分栏，不是平台 `GlobalSidebar`，两者不得混用。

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
locatorDimension: {
  id
  label
  itemTitleField / labelSource
  countScope
  itemMetaRule
  sortRule?
  resultScopeMapping
}
searchValue?: string
onSearchValueChange?(value)
availablePageModes?: PageMode[]
pageMode?: PageMode
onPageModeChange?(mode)
directorySettings?: optional action
```

具体框架 API 可以不同，但生成结果必须保留相同插槽职责。

在 LIST + SPLIT 多模式台账中，`locatorDimension` 是进入 SPLIT 前必须确认的配置，不提供隐式默认值。生成阶段需要向用户确认左侧卡片按什么维度展示；组件不得读取 LIST 第一列、Filter、Business View 或 Figma 示例来猜测分组逻辑。运行时组件只消费已确认配置，不负责弹出设计询问。

---

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.20 / line.height.28` | 20 / 28px Semibold |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Sidebar background | `color.neutral.bg.3` | #F5F5F3 |
| Item surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border / Divider | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0071E3 |
| Item gap | `space.2` | 8px |
| Section gap | `space.3` | 12px |
| Sidebar padding | `space.3` | 12px |
| Item padding | `space.3` | 12px |
| Item radius | `radius.12` | 12px |

Sidebar 360px / 300px 宽度由 SPLIT Layout Owner 持有，本组件不重复定义。

固定分栏右侧使用 1px Divider。可调宽时由宿主使用[拖动组件](../../02-application-atomic/application-split-resize-handle/application-split-resize-handle.md)，Sidebar 取消右侧边框。Search-Control Row 使用 8px 间距并占满 Sidebar 宽度；Directory Search 弹性占据剩余空间。标准 360px Sidebar 下，画板参考为 Search 约 233px、Page Mode 入口约 94px；运行时以弹性布局为准，不能把 2186px 画板尺寸写成固定页面宽度。Page Mode 入口高 32px、圆角 12px，显示模式图标、当前模式文字和下拉指示。展开菜单只列出实际开放模式，当前项带勾选与 selected/current 语义；不得退化成只显示图标的无名称按钮。

### Locator Item

```text
Locator Item / 70px desktop reference
├─ Row 1  Label (14/20 Semibold)                    Count (12/16 Semibold)
└─ Row 2  Scope description / locating rule (12/16)
```

- Item 间距 8px，桌面参考高度 70px，内边距 12px，圆角 12px；内容增长时允许自然增高；
- 默认 Item 为白色 Surface，无装饰性 Border；
- Current Item 使用 `rgba(0,113,227,0.06)` 低强度背景与 1px Primary Border；
- Count 位于首行末端，使用 Primary 文字，不用独立实底 Badge；
- “全部”项的说明可表达“当前查询范围”，其它项说明应解释定位维度，不能复制无意义占位文案。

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
- Locator 类型必须由业务合同确定；可以是资产类别、组织、空间、资产组、层级或保存集合，不能固定生成“业务目录”，也不能无依据固定生成“资产类别”；
- Locator Item 的 Label、Count、Meta、排序与右侧 Result Scope 必须全部来自同一份已确认的 `locatorDimension` 配置，不能在渲染层各自猜测；
- 切换 Locator 只改变右侧 Result Scope，并联动重算右侧 Ledger Metrics、Result Summary 与结果集；不得隐式切换 Page Mode、Business View 或 Data Presentation。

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
- 禁止缺少 Locator Dimension 时退回“资产分类”示例或任意字段分组；

---

## 11. 验收

- [ ] Navigation Header 只显示 Locator 身份；
- [ ] LEDGER / SPLIT 可在 Search-Control Row 右侧呈现唯一 Page Mode Switch；
- [ ] Sidebar 不拥有 Page Mode 状态副本；
- [ ] Search 与 Page Mode 状态分离但物理同行；
- [ ] LIST + SPLIT 多模式台账的 Locator Dimension 与 Item 展示逻辑已确认且同源；
- [ ] 标准 Sidebar 为 360px、12px Padding、右侧只保留静态分隔线或拖动组件之一；Locator Item 为 12px Padding / 12px Radius / 8px Gap；
- [ ] Current Item 的背景、Border、Count 与说明文字均可辨识；
- [ ] Right View Mode / Settings 不进入 Sidebar；
- [ ] 360px / 300px 下内容可读且 200% zoom 可访问。
