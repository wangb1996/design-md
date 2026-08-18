# 数据展示容器 / ApplicationDataDisplay

> 组件角色：L5 Data Presentation 的统一承载与复用层。

## 支持的展示组件

- `DataTable`
- `CardList`
- `KanbanBoard`
- `Calendar`
- `Chart`
- `Timeline`

## 复用原则

同一业务数据在 LIST 和 SPLIT 右侧使用同一展示组件实现，只改变容器约束与控制入口，不复制一套“分栏专用表格/卡片”。

## Page Mode 映射

| Page Mode | 默认 Data Presentation |
| --- | --- |
| LIST | DataTable / structured list |
| CARD | CardList |
| BOARD | KanbanBoard |
| CALENDAR | Calendar |
| SPLIT | 由右侧 View Mode 决定 |

## Presentation Settings 映射

每一种 Data Presentation 都拥有自己的展示设置语义。用户可见按钮必须使用具体名称，而不是统一显示“视图设置”。

| Data Presentation | 专属设置按钮 | 典型职责 |
| --- | --- | --- |
| `DataTable / structured list` | **列设置** | 列显隐、列顺序、固定列、密度 |
| `CardList` | **卡片设置** | 卡片字段、摘要信息、密度 |
| `KanbanBoard` | **看板设置** | 泳道展示、卡片字段、密度 |
| `Calendar` | **日历设置** | 时间粒度、显示字段、周起始等 |
| `Chart` | **图表设置** | 指标、维度、图例、展示项 |
| `Timeline` | **时间轴设置** | 时间字段、节点内容、密度 |

规则：

- 设置按钮始终作用于**当前 Data Presentation**；
- 切换 Data Presentation 后，按钮文案、图标（若使用）和设置面板内容同步更新；
- 各 Presentation 的设置状态相互独立，可以分别记忆；
- 不允许把 `列设置` 的状态应用到 CardList、KanbanBoard 等其它展示；
- 如果当前 Data Presentation 没有任何真实可配置项，则不渲染设置按钮，也不保留按钮占位；
- 新增 Data Presentation 时必须登记对应的专属设置名称与设置范围。

## SPLIT

SPLIT 右侧可在业务允许的 Data Presentation 间切换；View Mode Switch 只改变右侧展示，不改变左侧目录、Page Mode、Business View 或查询条件。

右侧推荐控制结构：

```text
Right Content Controls
├─ View Mode Switch (optional)
└─ Presentation Settings Button (optional, follows current Data Presentation)
```

例如：

```text
内容展示 [列表✓] [卡片] [看板]    [列设置]
内容展示 [列表] [卡片✓] [看板]    [卡片设置]
内容展示 [列表] [卡片] [看板✓]    [看板设置]
```

按钮名称变化只表示设置对象发生变化，不改变 `pageMode = SPLIT`。

## 状态

Data Display 必须支持 Loading、Empty、Error、Partial Failure，并服从 `06-基础通用规范/03-系统状态页面/系统状态页面.md`。

## 约束

- 展示组件不拥有页面级搜索与筛选；
- Presentation Settings 只影响当前展示参数；
- 数据权限和查询口径由上层数据上下文提供；
- 切换展示方式不得无理由重置当前对象或滚动来源状态；
- 禁止用一个含义模糊的“视图设置”面板同时承载表格列、卡片字段和看板泳道等不同类型配置。
