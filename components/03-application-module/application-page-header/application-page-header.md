# 页面上下文区 / ApplicationPageHeader

> 组件角色：Canvas 的 Context Area。  
> 兼容名称：仓库组件名继续使用 `application-page-header`，规范语义统一称 `Context Area`。

## 1. 职责

Context Area 只负责当前页面上下文和页面级动作：

- 页面标题；
- 数据状态与刷新；
- 页面级主动作，例如新建、导入、更多；
- 必要的路径/上级信息。

搜索、筛选、排序、Page Mode、View Mode 和 View Settings 必须交给 `ApplicationQueryToolbar` 或 SPLIT 对应控制区。

## 2. 标准结构

```text
Context Area
├─ Left
│  ├─ Brand Accent
│  ├─ Title
│  └─ Data Status + Refresh
└─ Right
   ├─ Primary Action
   ├─ Secondary Action
   └─ More
```

### Brand Accent

标题左侧使用品牌竖线作为稳定识别元素。颜色应读取品牌语义 Token，不在业务页面硬编码。

### Title

- 标准字号：16px；
- 单行优先；
- 超长标题采用省略并提供完整信息访问方式；
- 不在标题中拼接搜索条件或筛选状态。

### Data Status

至少覆盖：

- `normal`：展示最近更新时间或数据状态；
- `refreshing`：明确显示正在刷新，并避免重复触发；
- `failed`：展示刷新失败并允许重试。

刷新只更新当前页面数据，不重置 Business View、搜索、筛选、排序或 Page Mode。

### Actions

右侧只放页面级动作。主动作建议不超过 1 个，其余进入次级按钮或 More。

## 3. 行为边界

### 允许

- 新建业务对象；
- 页面级导入入口；
- 导出/打印等页面级动作；
- 数据刷新；
- 返回路径或面包屑（页面确有层级时）。

### 禁止

- 搜索框；
- 常用筛选；
- 排序；
- Page Mode Switch；
- SPLIT View Mode Switch；
- 表格列设置；
- 行级动作或批量选择动作。

## 4. 状态保持

刷新、执行页面动作后返回、Drawer 关闭时，Context Area 不得主动清空来源页面的查询与滚动状态。

## 5. 响应式

最低支持 1024px。空间不足时优先保证标题、数据状态和主动作可访问；低频动作可收纳进 More，但不得把 Data Control 合并进 Header。
