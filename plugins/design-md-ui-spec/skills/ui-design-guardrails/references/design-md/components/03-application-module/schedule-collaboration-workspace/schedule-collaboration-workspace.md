---
component_id: schedule-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 日程协同工作台 / Schedule Collaboration Workspace

> 图标事实源：`../../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

## 1. 定位

日程协同工作台组合：

```text
Mini Calendar / Search
Date / Period Navigation
Day / Week / Month / List Presentation
Schedule Create / Meeting Booking
Calendar Surface
Schedule Detail
Schedule Edit Dialog
People / File Collaboration
```

它是 Application Module，不创建新的 Page Type / Page Mode。

日 / 周 / 月 / 清单都是当前日程工作区内部的 **Data Presentation / Calendar View**。

---

## 2. 标准结构

```text
Schedule Workspace
├─ Resizable Split Surface
│  ├─ Left Mini Calendar Rail
│  │  ├─ Calendar Visibility / Scope
│  │  ├─ Search
│  │  ├─ Mini Month Navigation
│  │  └─ Selected Date
│  └─ Right Primary Content
│     ├─ Primary Content Header
│     │  └─ Title: 日程
│     └─ Schedule Main
│        ├─ Schedule Topbar
│        │  ├─ Left   预定会议 + 新建日程
│        │  ├─ Center Previous + Current Period + Next
│        │  └─ Right  今天 + 日/周/月 + 清单
│        └─ Calendar Surface
│           ├─ Day View
│           ├─ Week View
│           ├─ Month View
│           └─ List View
├─ Schedule Dialog
└─ Schedule Detail Sheet / Drawer
```

---

## 3. Left Mini Calendar Rail

### Local Geometry

```text
defaultLeftWidth = 264px
resizable = true
```

264px 属于本 Workspace 局部几何，不进入 Foundation Token。

### State

左侧可以维护：

```text
selectedDate
mini-calendar month
calendar visibility / source scope
searchQuery
```

Mini Calendar 的月份导航主要帮助定位日期，不直接等于右侧 Calendar View。

Search 只过滤/定位当前日程数据，不改变 Page Type / Page Mode。

Resize 最小/最大边界若没有 Owner 明确登记则为 Spec Gap。

---

## 4. Schedule Topbar

### 4.1 Create Actions

标准动作：

```text
预定会议   primary
新建日程   secondary
```

两者都是页面/工作区动作，不是 Calendar View。

规则：

- 只有真实创建权限时显示；
- 新建打开 Schedule Dialog；
- 预定会议可以预填 meeting category / meeting-specific defaults；
- Mutation 成功后更新 Calendar Surface；
- Dialog 取消不修改 Calendar State。

推荐 Icon：

```text
预定会议 / 新建日程 → iconId = calendar
```

如需要区分两个动作，可以由 Owner-local geometry 增加 `check / add` 语义，但必须在本仓库可解析。

### 4.2 Period Navigation

```text
Previous Period
Current Period Label
Next Period
```

推荐 Icon：

```text
Previous → iconId = chevron-left
Next     → iconId = chevron-right
```

Current Period 必须以文本表达，不只显示日期图标。

Period 移动步长由当前 View 决定：

```text
Day   → previous / next day
Week  → previous / next week
Month → previous / next month
List  → 由 Calendar Owner 登记当前范围移动规则
```

### 4.3 View Actions

```text
今天
[ 日 | 周 | 月 ]
清单 icon action
```

规则：

- `今天` 将 selectedDate 恢复到 today；
- 日/周/月使用 single-select Toggle Group；
- 不能因为点击当前已选项而产生空 View；
- 清单动作切换到 `list`；
- Current View 必须可感知；
- 日/周/月/清单不改变 Page Mode。

推荐 Icon：

```text
清单 → iconId = list
```

---

## 5. Calendar Presentation State

```text
calendarView = day | week | month | list
```

统一视为：

```text
dataPresentation / local view state
```

不允许：

```text
pageMode = DAY
pageMode = WEEK
pageMode = MONTH
Business View = 月视图
```

切换 View 默认保留：

```text
selectedDate
searchQuery
calendar visibility scope
categories
people / resources
```

---

## 6. Calendar Surface

### Month View

适合月度事件分布与日期定位。

至少支持：

```text
current month grid
today state
selected date state
event summary
open event
add event on date (when allowed)
```

### Week View

适合一周时间安排；事件与日期/时段关系清晰。

### Day View

适合单日详细安排；可以展示更完整的时段和参与信息。

### List View

适合线性浏览当前范围内的日程记录。

List View 不需要强制复用普通 ApplicationRecordList；如果日程条目有明显时间段/参与人/类别专用结构，可以由 Calendar Owner 持有专用 List Item，但共享 Button / Status / Typography 仍复用组件层。

---

## 7. Event Interaction

Event 点击默认：

```text
Event
→ Schedule Detail Sheet
```

再由 Detail 中明确 `编辑` 动作进入 Schedule Dialog。

禁止：

```text
单击 Event 直接进入编辑
```

除非业务明确登记快速编辑模式。

新增 Event 可以从：

```text
Topbar 新建日程
Topbar 预定会议
Calendar date / slot add action
Cross-collaboration Intent
```

进入同一 Schedule Dialog，并通过预填值区分来源。

---

## 8. Schedule Dialog

最小业务字段根据产品能力确认，通常包含：

```text
title
category
start / end
all-day (when supported)
participants
organization / resources (when supported)
location / meeting data
attachments / reference files
notes / description
```

规则：

- 必填校验明确；
- End 不早于 Start；
- 人员选择复用 PeoplePicker / Contacts 能力；
- File reference 只保存稳定 ID；
- Editing 可以提供 Delete，但危险操作必须确认；
- Submit 处理中防止重复提交；
- Error 保留用户输入。

---

## 9. Schedule Detail

Detail Sheet 至少可以表达：

```text
Title
Category / Status
Date / Time
Participants
Location / Meeting info
Attachments
Description
Edit Action
```

字段不存在时不生成空行。

关闭 Detail 后焦点回到来源 Event。

---

## 10. Cross-collaboration Intent

日程可以接收来自文件、人员、会话等能力的 Intent。

例如：

```text
CreateSchedule
├─ attachmentIds[]
├─ participantIds[]
├─ sourceContext
└─ optional date/time suggestion
```

规则：

- Intent 只消费一次；
- 只传稳定 ID，不复制其它 Feature 的业务对象；
- 打开 Dialog 后允许用户检查/补充；
- Cancel 不创建 Event；
- Intent 不应静默覆盖用户已有 Calendar View / selectedDate，除非该 Intent 明确指定。

---

## 11. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border / grid line | `color.neutral.bg.5` | #DBD9CE |
| Current / Focus | `color.primary` | #0063C8 |
| Region gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Radius | `radius.20` | 20px |

Calendar cell / time slot / event block / Dialog geometry 属于 Calendar / Workspace 子 Owner，不进入 Foundation Token。

---

## 12. Event Category / Color

Foundation Token 不提供全局 Calendar Category Palette。

如果 Event Category 使用颜色，Calendar / Business Owner 必须登记：

```text
category → Foundation Color Primitive or local resolved color
```

缺失 mapping 时为 Spec Gap，不由生成器随机配色。

Current Date / Selected Date / Focus 使用明确状态，不只靠 category color。

---

## 13. Responsive

- Left Rail 默认 264px，可 Resize；
- Right 使用 `minmax(0, 1fr)` 等价收缩；
- Topbar 空间不足时三组可以换行，但 Create / Period / View 作用域保持可辨识；
- Calendar Surface 自己承担必要局部滚动；
- Month/Week 不通过缩小 Body 字号强行塞入；
- View Switch / Current Period / Create Action 始终可访问；
- 1024×576 / 200% zoom 下 Mini Calendar、Topbar、Event、Detail、Dialog 可操作。

---

## 14. Accessibility

- Left Rail / Main Calendar 有明确区域名称；
- Previous / Next 使用 accessible name；
- Current Period 有文本；
- Day / Week / Month 是 single-select group；
- List icon action 有明确名称“查看日程清单”；
- Event 可以键盘聚焦并读取 Title + Time；
- Today / Selected / Current View 不只靠颜色；
- Dialog 有可访问标题；
- Detail 关闭后焦点回到来源 Event。

---

## 15. 禁止事项

- 禁止把日/周/月/清单写成 Page Mode；
- 禁止把月/周/日默认写成 Business View；
- 禁止 Event 点击直接编辑而无明确产品合同；
- 禁止 Category 随机配色；
- 禁止把 People / File 对象整份复制到 Event，只保存稳定 ID / 必要快照；
- 禁止跨能力 Intent 重复消费；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码 / Icon Library 生成；
- 禁止重定义 PeoplePicker / Button / Dialog 的内部视觉。

---

## 16. 验收

- [ ] 左侧 Mini Calendar Rail + 右侧 Calendar Main 结构明确；
- [ ] defaultLeftWidth = 264px；
- [ ] Topbar = Create / Period / View 三组；
- [ ] `calendarView = day | week | month | list`；
- [ ] View 不创建新 Page Mode；
- [ ] Event 先 Detail，再由明确 Action Edit；
- [ ] Dialog / Detail / Intent 合同完整；
- [ ] Event Color 可解析；
- [ ] Icon 可由 design-md Registry / Owner-local geometry 解析；
- [ ] 1024×576 / 200% zoom 可访问。
