---
component_id: files-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 文件协同工作台 / Files Collaboration Workspace

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 1. 定位

文件中心是一个带稳定目录上下文的专用协同工作区，组合：

```text
Source / Folder Navigation
File Query
List / Grid Presentation
Selection / Batch Actions
Upload / Create Folder
Recycle Bin
File Detail
Cross-collaboration Intents
```

它不是普通 LEDGER，也不强制使用 `ApplicationFilterList`。文件行/卡片包含目录、文件、上传、回收、分享等特殊语义，由本 Workspace / File Browser Owner 持有。

---

## 2. 标准结构

```text
Files Workspace
├─ Resizable Split Surface
│  ├─ Left Source Rail
│  │  ├─ Space / Source Navigation
│  │  ├─ Folder Tree / Folder Items
│  │  ├─ Recent / Uploaded scopes
│  │  └─ Recycle Bin
│  └─ Right Primary Content
│     ├─ Primary Content Header
│     │  ├─ Current Navigation Title
│     │  └─ Page Actions
│     │     ├─ 新建文件夹
│     │     ├─ 上传文件
│     │     └─ More
│     └─ Files Main Content
│        ├─ ApplicationQueryToolbar
│        │  ├─ Search
│        │  ├─ File Type Filter
│        │  ├─ Source Filter
│        │  └─ View Mode: List / Grid
│        ├─ Selection Bar (conditional)
│        └─ File Presentation
│           ├─ File List
│           └─ File Grid
└─ File Detail Sheet / Drawer
```

`List / Grid` 是文件工作区内部 Data Presentation，不创建新的 Page Mode。

---

## 3. Left Source Rail

### Scope

左侧负责：

```text
activeFolderId
scope = all | recent | uploaded
recycleMode
space / source
```

不负责：

```text
fileName search
file type filter
source filter inside current result
list/grid presentation
```

### Local Geometry

```text
defaultLeftWidth = 240px
resizable = true
```

240px 是本 Workspace 局部值，不进入 Foundation Token。

Resize 最小/最大边界如果宿主未登记则为 Spec Gap，不由生成器猜测。

---

## 4. Primary Content Header

Title 根据当前导航上下文变化，例如：

```text
当前文件夹名称
最近
我上传的
回收站
```

标准 Actions：

```text
新建文件夹   primary
上传文件     secondary
More         icon action
```

规则：

- 回收站上下文可以禁用创建/上传；
- Upload 支持 File Input；如果支持 Drop Upload，Drop 仍必须有可访问的替代操作；
- More 只有真实菜单项时显示；
- Header 不放 List/Grid View Mode；View Mode 属于 Files Main Content。

推荐 Icon：

```text
Folder / Current Space → iconId = folder
新建文件夹             → iconId = folder；若需 add 语义组合由 Owner 明确
上传文件               → Owner-local upload geometry 或后续全局 upload iconId
More                   → iconId = more-horizontal
```

如果使用尚未进入 Global Registry 的专属 Icon，应由本 Owner 登记 geometry 或先扩充 Registry。

---

## 5. Query Toolbar

Files Main Content 使用共享 `ApplicationQueryToolbar`。

```text
QueryToolbar
├─ Search: 全空间搜索文件名
├─ Filter: 文件类型
├─ Filter: 空间来源
└─ Body Action: File View Mode
```

### Search

- 目标是文件/目录名称；
- Clear 后恢复当前 Folder/Scope 下完整结果；
- Query 不改变 active folder / recycle mode；
- Enter / 明确搜索提交是默认产品规则；若当前实现使用即时本地过滤，也必须保证对远程实现的规范语义仍是“当前列表查询”，不能把逐字网络请求当默认合同。

### Filters

至少：

```text
File Type
Space Source
```

没有适用维度时对应 Filter 不显示。

### File View Mode

```text
list

grid
```

它只改变：

```text
dataPresentation = FileList | FileGrid
```

不改变：

```text
activeFolderId
scope
query
filters
recycleMode
selection
```

View Mode Trigger 可以 Icon-only，但必须有可访问名称“文件视图”。

---

## 6. File List

专用文件列表列建议：

```text
Selection
Name
Type
Space Source
Updated At
Size
Actions
```

Folder Row 与 File Row 可以共用列表，但必须从 Icon / Label / Metadata 明确区分。

规则：

- Folder 打开 = 导航到 Folder；
- File 主动作 = 打开 Detail / Preview；
- Selection Checkbox 不触发打开；
- Row Action 不冒泡触发 Detail；
- Missing size / metadata 使用明确占位；
- List 自己承担必要横向滚动。

文件列表因为拥有 Folder/File 混合语义，可以使用专用 `FileBrowserRow` 结构，而不是强制套普通 RecordList 单元格。

---

## 7. File Grid

Grid Card 至少表达：

```text
File / Folder Icon
Name
Type / Source / Time summary
Selection state
Actions
```

规则：

- 文件夹 Card 打开目录；
- 文件 Card 打开 Detail；
- Selection / More / Batch Action 与 Card 打开作用域分离；
- Grid 从多列向少列重排；
- 不通过缩小正文维持固定列数。

---

## 8. Selection / Batch Actions

只有选中可批量操作的**文件**时显示 Selection Bar。

当前标准跨协同动作：

```text
关联日程
发送消息
取消选择
```

规则：

- Folder 是否可批量操作必须由业务明确；默认不因为被选中就当 File 批量处理；
- Recycle Mode 中批量能力按回收站规则重新判断；
- Selection 基于稳定 fileId；
- Folder 导航、Scope 改变、Recycle 切换后应重置或重新校验 Selection；
- Selection Bar 消失时不保留空高度。

推荐 Icon：

```text
关联日程 → iconId = calendar
发送消息 → 如全局 Registry 尚无 message，登记 Owner-local geometry / 新 iconId
取消选择 → iconId = close
```

---

## 9. Upload / Create Folder

### Create Folder

- 父级 = 当前有效 Folder / Space；
- 成功后保留当前导航上下文；
- 新 Folder identity 稳定；
- 不允许在系统只读节点/回收站显示假创建能力。

### Upload

- 支持多文件时必须明确；
- Upload target = 当前 active Folder；
- Upload 成功后更新当前结果；
- 上传失败不丢失其它已成功文件；
- Drag & Drop 是增强能力，不替代 Button / File Input。

---

## 10. Recycle Bin

Recycle 是文件工作区受控 Scope，不是普通 Filter。

行为：

```text
move to recycle
restore
permanently delete
```

规则：

- 文件夹移入回收站时，后代对象的删除语义必须一致；
- Permanently Delete 是危险动作，必须确认；
- Recycle 中隐藏/禁用上传与新建；
- 从 Recycle 切出后清理失效 Selection / Detail；
- Empty Recycle 与普通文件夹 Empty 文案不同。

---

## 11. File Detail

File Detail Sheet / Drawer 可以包含：

```text
identity / name
type
source
size
updated time
related schedules
sharing / collaboration state
actions
```

典型 Actions：

```text
download
create schedule
send/share
move to recycle / restore
```

Folder 可以选择导航而不是打开 File Detail；如 Folder 也支持 Detail，必须明确其专属信息合同。

---

## 12. Cross-collaboration Intents

文件中心不直接复制 Chat / Schedule 实现。

```text
CreateSchedule(fileIds[])
SendFiles(fileIds[])
```

Intent 只携带稳定 ID 与必要语义。

目标能力接管后：

- 不能静默丢失已选 File；
- 是否清除 Selection 由 Intent 成功/取消策略明确；
- Detail 中发起的 Intent 保留当前 File identity。

---

## 13. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Active / Focus | `color.primary` | #0071E3 |
| Region gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Item radius | `radius.16` | 16px |

文件行高、Grid card min-width、Detail width 等由对应 Workspace / File Browser / Detail Owner 明确登记；未登记时视为 Spec Gap。

---

## 14. Responsive

- Standard Region gap：`space.3 (12px)`；Compact：`space.2 (8px)`；
- Left Rail 默认 240px，可 Resize；
- Right 使用 `minmax(0, 1fr)` 等价收缩逻辑；
- QueryToolbar 可以换行；
- File List 自己横向滚动；
- File Grid 从多列向少列重排；
- Selection Bar 动作空间不足时可以换行，但不隐藏主批量动作；
- 1024×576 / 200% zoom 下 Folder Navigation、Upload、Query、View Mode、Selection、File Action 和 Detail 可访问。

---

## 15. Accessibility

- Left Rail 有明确区域名称；
- Folder Current / Scope Current 可被读取；
- Search / Filters 有 label；
- List/Grid View Mode 有可访问名称和 current 状态；
- File/Folder Row 或 Card 的主要打开行为可键盘触发；
- Selection Checkbox / Inline Actions 不与主打开动作冲突；
- Dangerous permanent delete 有确认和明确名称；
- File Detail 关闭后焦点回到来源 Item。

---

## 16. 禁止事项

- 禁止把 List/Grid View Mode 当 Page Mode；
- 禁止强制文件中心改成普通 ApplicationFilterList，而丢失 Folder/File 特殊语义；
- 禁止 Folder Navigation 与 File Search 共用同一状态；
- 禁止 Recycle 作为普通 Filter 隐藏其危险操作语义；
- 禁止 Drag & Drop 成为唯一上传路径；
- 禁止 Row/Card Action 冒泡触发打开；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码或 Icon Library 生成；
- 禁止把 Workspace 局部尺寸提升为 Foundation Token。

---

## 17. 验收

- [ ] 左侧 Source Rail + 右侧 Files Main Content 结构明确；
- [ ] defaultLeftWidth = 240px；
- [ ] Query = Search + File Type + Source；
- [ ] List / Grid 是 Data Presentation，不是 Page Mode；
- [ ] Selection Bar 只在有效文件 Selection 时显示；
- [ ] Recycle / Restore / Permanent Delete 语义独立；
- [ ] File Detail / Upload / Folder Create / Intents 可生成；
- [ ] Icon 可由 design-md Registry / Owner-local geometry 解析；
- [ ] 1024×576 / 200% zoom 可访问。
