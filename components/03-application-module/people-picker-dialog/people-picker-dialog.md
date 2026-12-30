---
component_id: people-picker-dialog
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 人员选择弹窗 / PeoplePickerDialog

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 1. 定位

统一人员/协作对象搜索、组织定位、单选/多选、已选确认 Dialog，供消息、日程、文件、审批等能力复用。

它负责**选择体验**，不拥有最终业务提交、业务权限模型或组织主数据。

---

## 2. 标准输入合同

```text
open
onOpenChange
people: Person[]
onConfirm(selectedPeople)
selectionMode = single | multiple
specialObjectSelectionMode / agentSelectionMode = single | multiple (optional)
title = 选择协作对象
confirmLabel = 确认
initialSelectedIds?: string[]
orgTree?: OrganizationNode[]
```

实现框架 API 可以不同，但选择语义必须等价。

Person 至少需要稳定 ID + 可见 Name；Avatar / Department / Role / Email 等是可选信息。

---

## 3. 两种标准布局

### 3.1 Flat List

当没有组织树：

```text
ApplicationFormDialog
├─ Header: Title
├─ SearchField
├─ Scrollable People List
│  └─ Person Row*
└─ Footer
   ├─ Cancel
   └─ Confirm
```

### 3.2 Directory Transfer

当存在组织树：

```text
ApplicationFormDialog
├─ Header: Title
├─ Transfer Layout
│  ├─ Left / Organization & People
│  │  ├─ SearchField
│  │  └─ ScrollArea
│  │     └─ OrganizationTree
│  │        └─ Person Row*
│  └─ Right / Selected People
│     ├─ Header: 已选人员 + Count
│     └─ ScrollArea
│        └─ Selected Person Row*
└─ Footer
   ├─ Cancel
   └─ Confirm（N）
```

Directory Transfer 是组织化选择的正式布局，不需要生成器自行发明“树 + 表格”组合。

---

## 4. Person Row

可选人员行：

```text
Checkbox / Selection Control
Avatar / Avatar Fallback
Visible Name
```

组织树层级可以通过左侧缩进表达，但缩进规则属于 OrganizationTree / Picker 的局部结构，不写入 Foundation Token。

规则：

- Checkbox 有明确名称“选择 + 人员姓名”；
- Avatar 有真实图片时显示图片；
- 无头像时使用 deterministic Avatar Fallback；
- Name 始终可见；
- Selected 状态不能只靠背景色；
- Person Row 点击是否整体切换选择由组件明确登记；默认以 Selection Control 为主要交互，避免和组织展开冲突。

---

## 5. Selected Person Row

```text
Checked Selection Control
Avatar / Fallback
Name
Remove Action
```

Remove：

```text
iconId = close
```

规则：

- Remove 有可访问名称“移除 + 人员姓名”；
- Remove 与取消 Checkbox 的结果一致；
- 删除后立即同步左侧 Selected 状态和 Confirm Count；
- 右侧没有选择时显示“暂未选择人员”，而不是空白面板。

---

## 6. Search

默认 Search placeholder：

```text
搜索姓名、部门、岗位或邮箱
```

Search 只过滤当前可选人员，不改变输入 `people` 的业务事实。

有组织树时：

```text
Search
→ filteredPeople
→ rebuilt visible organization/person tree
```

规则：

- 无匹配时显示“没有匹配的人员”；
- Clear 恢复完整可选范围；
- Search 不清除已经选择但当前因 Query 不可见的人员；
- Dialog 每次重新打开时 Query 重置；
- SearchField 复用共享 Owner，不在本组件复制视觉。

---

## 7. Organization Tree

当 `orgTree` 有内容时启用。

状态：

```text
activeOrgScope
expanded nodes
filtered people
```

规则：

- Active Org Scope 帮助定位，不等于 Business View；
- Tree 可以展示组织和人员混合层级；
- Tree 自己承担滚动；
- Search 后无匹配人员时保留可理解 Empty；
- Person ID 在不同组织节点中仍保持稳定 identity；
- 组织节点不被误加入 selectedPeople。

---

## 8. Selection Model

### Single

```text
selectionMode = single
```

一次只保留 1 个符合该选择类别规则的对象。

### Multiple

```text
selectionMode = multiple
```

可以保留多个对象。

### Special Object / Agent Rule

某些“协作对象”可能包含特殊对象类型（例如智能体/代理）。如果这类对象拥有与普通人员不同的单选/多选规则，必须通过独立输入明确：

```text
agentSelectionMode / specialObjectSelectionMode
```

禁止从显示名称/头像猜测对象类型。

### Initial Selection

Dialog 打开时从 `initialSelectedIds` 恢复临时选择；每次重新打开都重置为调用方传入的初始集合，不沿用上次 Cancel 的本地草稿。

---

## 9. Confirm / Cancel

### Confirm

- 0 人选择时 Disabled；
- Multiple 模式有选择时推荐显示：`确认（N）`；
- Confirm 后回调选中对象列表；
- 成功调用后关闭 Dialog；
- Picker 本身不把人员写入业务记录。

### Cancel / Close

按[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)，成功确认、取消或关闭控件可退出。Esc 和点击遮罩均不关闭。

- 不调用 `onConfirm`；
- 清理本地 Query / Draft Selection；
- 下次打开重新从 `initialSelectedIds` 初始化；
- 焦点回到打开 Picker 的 Trigger。

---

## 10. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta / Count | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover / selected subtle | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Selected / Focus | `color.primary` | #0063C8 |
| Section gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Dialog padding | `space.4` | 16px |
| Dialog radius | `radius.20` | 20px |
| Item radius | `radius.12` | 12px |

SearchField、Checkbox、SystemButton、ApplicationFormDialog、ScrollArea 等子组件使用各自 Owner。

---

## 11. Local Geometry

PeoplePicker-specific 局部值包括：

```text
Transfer left/right pane allocation
Tree indentation
Person avatar size
Scrollable list max/available height
Remove action size
```

这些值如果影响确定性生成，必须由本 Owner / OrganizationTree Owner 明确登记。当前未登记的具体像素值视为 Spec Gap，不从源实现 CSS 或第三方组件默认值猜测。

---

## 12. Avatar / Icon

- Avatar Fallback 读取全局 Asset Contract；
- Remove 使用 `iconId = close`；
- Dialog Close 使用 ApplicationFormDialog 自身合同；
- 不要求外部 Icon Library；
- Icon-only Remove 必须有 accessible name。

---

## 13. Empty / State

必须覆盖：

```text
No people available
No search match
No selected people
Selected
Disabled / unavailable person (when product supports)
```

无匹配与无权限不能使用同一提示。

---

## 14. Responsive

- Dialog 实际宽高受 viewport gutter 约束；
- 人员列表 / Tree / Selected Pane 使用局部纵向滚动；
- Transfer 布局空间不足时可以由组件 Owner 降为上下两段，但 Selection 状态和两区身份保持；
- 200% zoom 下 Search、组织树、Person Row、Selected Row、Confirm / Cancel 均可访问；
- 不通过缩小 Body 字号维持双栏。

---

## 15. Accessibility

- Dialog 有可访问标题；
- Search 有明确 label；
- Tree / Selected Pane 有区域名称；
- Person Checkbox 使用“选择 + Name”；
- Selected Remove 使用“移除 + Name”；
- Confirm Disabled 状态可识别；
- Selected 状态不只靠颜色；
- Dialog 关闭后焦点回 Trigger。

---

## 16. 禁止事项

- 禁止只实现左侧选择、没有多选的已选确认反馈；
- 禁止 Search 清掉 Query 外仍有效的已选人员；
- 禁止 Cancel 把 Draft Selection 写回业务；
- 禁止从 Name 猜特殊对象类型；
- 禁止 Selected 只靠颜色；
- 禁止复制 SearchField / Checkbox / Button / Dialog 的内部视觉；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码 / Icon Library 才能生成。

---

## 17. 验收

- [ ] 支持 Flat List；
- [ ] 有 orgTree 时支持 Directory Transfer；
- [ ] 左侧 = Search + OrganizationTree + Person；
- [ ] 右侧 = 已选人员 + Count + Remove；
- [ ] single / multiple 语义明确；
- [ ] initialSelectedIds 在每次打开时恢复；
- [ ] Confirm 0 人 Disabled，多选可显示 Count；
- [ ] Avatar / Remove Icon 可由 design-md 解析；
- [ ] 200% zoom 可访问。
