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

## SPLIT

SPLIT 右侧可在业务允许的 Data Presentation 间切换；View Mode Switch 只改变右侧展示，不改变左侧目录、Page Mode、Business View 或查询条件。

## 状态

Data Display 必须支持 Loading、Empty、Error、Partial Failure，并服从 `06-基础通用规范/03-系统状态页面/系统状态页面.md`。

## 约束

- 展示组件不拥有页面级搜索与筛选；
- View Settings 只影响展示参数；
- 数据权限和查询口径由上层数据上下文提供；
- 切换展示方式不得无理由重置当前对象或滚动来源状态。
