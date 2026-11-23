---
component_id: contacts-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 通讯录协同工作台 / Contacts Collaboration Workspace

## 1. 定位

通讯录工作区组合：

```text
组织定位
人员统一列表
人员详情
会话 / 日程等协同动作
```

当前标准结构不再维护通讯录专用 Table / Toolbar 视觉，而复用统一 `ApplicationFilterList → ApplicationQueryToolbar + ApplicationRecordList`。

---

## 2. 标准结构

```text
Contacts Workspace
├─ Resizable Split Surface
│  ├─ Left Organization Rail
│  │  ├─ Organization Header
│  │  ├─ Organization Search
│  │  └─ Organization Tree
│  └─ Right Primary Content
│     ├─ Current Organization Identity
│     └─ ApplicationFilterList
│        ├─ QueryToolbar
│        │  ├─ Result Summary
│        │  ├─ Person Search
│        │  ├─ Status Filter
│        │  ├─ Level Filter
│        │  └─ Applied Filter Feedback
│        ├─ ApplicationRecordList
│        │  ├─ Person
│        │  ├─ Organization Path
│        │  ├─ Contact
│        │  ├─ Online Status
│        │  ├─ Level
│        │  └─ Row Actions
│        └─ Pagination
└─ Person Detail Drawer
```

这是一个 Application Module，不创建新的 Page Type / Page Mode。

---

## 3. Left Organization Rail

### 作用域

左侧组织树只改变：

```text
organization scope
```

不替代右侧 Search / Filters。

### Structure

```text
Organization Rail
├─ Header: 组织架构
├─ SearchField: 搜索组织
└─ OrganizationTree
```

规则：

- Organization Search 只过滤/定位树节点；
- 当前组织节点有明确 Current 状态；
- 树很长时 Left Rail 自己拥有受限纵向滚动；
- 组织节点变化后重新计算右侧 Result Set；
- Organization Tree 与右侧 Person Search 作用域分离。

### Local Geometry

当前推荐初始 Left Rail：

```text
defaultLeftWidth = 264px
resizable = true
```

264px 是 Contacts Workspace 局部结构值，不进入 Foundation Token。

最小/最大 Resize 边界若未被当前宿主明确登记，应标记 Spec Gap，不由生成器猜测。

---

## 4. Right Primary Content

Right Content 首先表达当前组织身份，然后进入统一人员列表。

不要在列表内部再重复一套“通讯录人员”大标题；当前组织名是主要上下文，List `pageName` 负责列表可访问名称/实例身份。

---

## 5. ApplicationFilterList

人员列表必须复用统一列表能力：

```text
ApplicationFilterList
├─ QueryToolbar
├─ ApplicationRecordList
└─ Pagination
```

禁止恢复：

```text
contacts-specific toolbar
contacts-specific table shell
contacts-specific pagination
```

### Query

推荐：

```text
Result Summary = 当前组织范围内匹配人数
Search = 姓名 / 部门 / 岗位 / 联系方式 / 当前事项
Common Filters
├─ 在线状态
└─ 岗位层级
Feedback = 已应用关键词 / 状态 / 层级
```

Search 默认 Enter / 明确提交；Clear 同步结果。

---

## 6. Person Columns

标准人员列表可以使用：

| Column | Role |
| --- | --- |
| 人员 | primary：Avatar + Name + Role |
| 组织路径 | Department + Team stack |
| 联系方式 | Phone + Email stack |
| 在线状态 | status |
| 岗位层级 | text |
| 操作 | inline actions |

具体字段由业务数据合同决定；不因为模板完整性展示不存在的信息。

### Avatar

- 真实头像可用时显示头像；
- 没有头像时使用确定性 Avatar Fallback；
- Fallback 不使用随机颜色；
- 姓名首字符只是 Fallback 内容，不替代可见姓名。

---

## 7. Row Detail

点击人员 Row 可以打开 Person Detail Drawer，但只有 `onRowDetail` 已明确登记时才让 Row 具有 Detail 交互。

Row 内：

```text
发起会话
创建日程
```

等 Inline Action 必须阻断 Row Detail 冒泡。

---

## 8. Person Detail Drawer

推荐内容：

```text
Person Detail
├─ Identity
│  ├─ Avatar
│  ├─ Name
│  └─ Department / Role
├─ Duty / Description
├─ Organization Facts
│  ├─ Company
│  ├─ Department
│  ├─ Team
│  └─ Level
├─ Collaboration Facts
│  ├─ Permission Identity
│  ├─ Current Matter
│  ├─ Collaboration Status
│  └─ Recent Collaboration
└─ Actions
   ├─ 发起会话
   └─ 创建日程
```

字段不存在时不生成空占位。

Drawer 复用 `ApplicationDetailDrawer`，不自行定义 Overlay 行为。

---

## 9. Cross-collaboration Actions

会话 / 日程等跨能力动作必须使用明确 Intent / Callback：

```text
StartConversation(person)
CreateSchedule(person)
```

规则：

- 当前 Contacts Workspace 不直接复制 Chat / Schedule 实现；
- 动作成功后由目标能力接管；
- 关闭 Person Drawer 的策略由动作合同明确；
- 无对应能力/权限时不展示假入口。

---

## 10. Foundation Token 映射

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
| Border / Divider | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0071E3 |
| Region gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Radius | `radius.20` | 20px |

人员 Table、QueryToolbar、Drawer 的内部几何由对应共享 Owner 持有。

---

## 11. Responsive

- Left Rail 与 Right Content 优先保持双栏；
- Rail 可以 Resize，但 Right Content 使用 `minmax(0, 1fr)` 等价收缩逻辑；
- 人员表自己横向滚动；
- QueryToolbar 可以换行；
- 1024×576 下组织定位、人员搜索、Row Action 和详情可访问；
- 200% zoom 下不通过缩小 Body 字号维持双栏；空间不足时由宿主已登记策略重排。

---

## 12. Accessibility

- Left Rail 使用可访问的区域名称“组织架构”；
- Organization Search 有明确 label；
- Tree Current Node 可被读取；
- Person Row Detail 与 Inline Actions 都可键盘访问；
- Person Status 不只靠颜色；
- Drawer 有可访问标题且关闭后焦点回到来源人员行。

---

## 13. 禁止事项

- 禁止恢复通讯录专用 Table / Pagination 视觉；
- 禁止 Organization Search 与 Person Search 共用同一状态；
- 禁止 Inline Action 冒泡触发行详情；
- 禁止 Workspace 重定义 ApplicationFilterList / Table / Drawer 的内部 Token；
- 禁止用外部源码/Catalog 作为生成依赖；
- 禁止消费 `--application-* / --ui-*`；
- 禁止无权限却显示会话/日程假动作。

---

## 14. 验收

- [ ] 左侧 = Organization Search + Tree；
- [ ] 右侧人员列表统一使用 ApplicationFilterList；
- [ ] QueryToolbar / RecordList / Pagination 不重复造轮子；
- [ ] Row Detail 与会话/日程 Action 不冲突；
- [ ] Detail Drawer 复用共享组件；
- [ ] 264px 默认 Rail 为 Owner-local 值；
- [ ] 1024×576 / 200% zoom 可访问。
