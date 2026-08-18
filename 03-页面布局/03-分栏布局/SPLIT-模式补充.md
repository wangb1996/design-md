# SPLIT 页面模式补充规则

> 本文件补充 `分栏布局.md` 的 Page Mode 语义，不替代原有布局 CSS 与具体 Variant。

## 1. 标准结构

```text
SPLIT
├─ Left Sidebar
│  ├─ Directory Search
│  ├─ Page Mode Switch
│  ├─ Locator / Directory
│  └─ Directory Settings
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ View Settings (optional)
   └─ Data Display
```

进入 SPLIT 后，Page Mode Switch 只是从页面主 Data Control 移入左侧 Sidebar，**不是隐藏或删除**。如果业务开放多个 Page Mode，左侧必须持续提供页面级模式切换能力。

右侧 `Content Tabs` 是按业务需要出现的局部内容导航，不是 SPLIT 的固定占位。只有存在真实 Tab 项时才渲染对应区域。

## 2. 双切换

### Page Mode Switch

Page Mode Switch 是页面级切换入口：

- 固定位于左侧 Sidebar；
- 必须包含当前 `SPLIT` 的 Selected / Current 状态；
- 同时显示其它实际开放的 Page Mode；
- 标准可选集合为 `LIST / CARD / SPLIT / BOARD / CALENDAR`，只渲染业务实际开放项；
- 点击其它模式时更新页面根 `pageMode` 并离开 SPLIT；
- 保留 Business View、搜索、筛选、排序和当前对象语义；
- 不得因为进入 SPLIT 后右侧已有 View Mode Switch，就省略左侧 Page Mode Switch。

如果页面只开放 LIST 与 SPLIT，最小合法结构仍然是：

```text
[列表] [分栏✓]
```

进入分栏后必须可以通过左侧按钮直接切回列表。

### View Mode Switch

View Mode Switch 是 SPLIT 右侧局部展示切换入口：

- 位于右侧内容区；
- 只改变右侧 `Data Presentation / View Mode`；
- 不改变页面根 `pageMode`；
- 不改变左侧定位目录与目录选择；
- 右侧切换到 Table / List Presentation 时，页面仍然保持 `pageMode = SPLIT`；
- 不承担离开 SPLIT 的职责，也不能替代左侧 Page Mode Switch。

### 状态边界

```text
Left Page Mode Switch
→ pageMode
→ 可以离开 SPLIT

Right View Mode Switch
→ dataPresentation / viewMode
→ pageMode 始终保持 SPLIT
```

禁止左右两组切换共用同一个状态字段。

## 3. 右侧 Content Tabs 条件渲染

`Content Tabs` 只用于右侧内容确实存在多个同级业务内容入口时，例如同一对象的“概览 / 记录 / 关系”等局部内容切换。

规则：

- `contentTabs.length > 0` 时才渲染 Tab Navigation；
- 没有 Tab 时，不渲染 Tab 容器、Tab 行、空白栏、Divider 或为 Tabs 预留的固定高度；
- 没有 Tab 时，后续存在的 View Mode / View Settings / Data Display 应直接上移，占用原 Tab 区域；
- 不允许用空 `<div>`、透明 Tab、占位 skeleton 或固定 `min-height` 保持一条“空 Tab 行”；
- Tabs 是否存在不得改变右侧内容区的基础 padding，只取消 Tabs 自身及其后置 gap；
- Content Tabs 与 View Mode Switch 语义不同：Tabs 切换右侧业务内容上下文，View Mode Switch 只切换当前内容的展示方式；
- 没有 Content Tabs 不影响右侧 View Mode Switch、View Settings 或 Data Display 的正常存在。

无 Tab 的合法结构：

```text
Right Content
├─ View Mode Switch (optional)
├─ View Settings (optional)
└─ Data Display
```

如果 View Mode Switch 和 View Settings 也都不存在，则进一步收敛为：

```text
Right Content
└─ Data Display
```

也就是说，SPLIT 右侧只为**真实存在的区域**占据空间，不为可选区域预留空位。

## 4. 双设置

### Directory Settings

只负责左侧目录：显示字段、分组、排序、展开策略等。

### View Settings

只负责右侧展示：表格列、卡片密度、图表项、时间轴选项等。

两个设置入口必须视觉上分别贴近其控制对象，不允许合并为一个无法判断作用域的“设置”。

## 5. 搜索与查询

左侧 Directory Search 只用于定位目录/对象，不替代页面 Data Control Search。右侧数据查询继续继承页面 Business View 与已应用筛选。

进入 SPLIT 后，页面级公共 Data Control 可以继续位于 Split Surface 上方，但其中不再重复渲染 Page Mode Switch；页面级 Page Mode Switch 的唯一可见入口移至左侧 Sidebar。

## 6. 状态保持

进入或离开 SPLIT 时应保留：

`businessView / search / filters / sort / currentObject / source / pagination semantics`。

推荐状态边界：

```text
PageState
├─ pageMode = SPLIT
└─ splitState
   ├─ locator
   ├─ directorySettings
   ├─ contentTab (optional)
   ├─ viewMode
   ├─ dataPresentation
   └─ viewSettings
```

Page Mode Switch 操作 `PageState.pageMode`，不得把页面级模式复制成 `splitState.pageMode`。

若目标模式不支持某个右侧 View Mode，只降级展示方式，不清空业务查询上下文。

## 7. 验收

- 进入 SPLIT 后左侧 Page Mode Switch 仍可见；
- 当前 SPLIT 有明确 Selected / Current 状态；
- 可从左侧切回 LIST 等已开放 Page Mode；
- 左侧切换改变 `pageMode`；
- 右侧 View Mode Switch 只改变右侧 Data Presentation；
- 右侧切换到列表/表格展示不会退出 SPLIT；
- 左右切换互不覆盖状态；
- Directory Settings 与 View Settings 作用域清晰；
- 有 Content Tabs 时才渲染右侧 Tab Navigation；
- 无 Content Tabs 时不保留空 Tab 行、固定高度、Divider 或额外 gap；
- 无 Content Tabs 时 View Controls / Data Display 自动上移；
- 当右侧除 Data Display 外无其它区域时，Data Display 直接占据 Right Content 的首个内容位置。
