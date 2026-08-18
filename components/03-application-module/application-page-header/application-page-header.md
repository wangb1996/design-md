# 页面上下文区 / ApplicationPageHeader

> 组件角色：Canvas 的 Context Area。  
> 兼容名称：仓库组件名继续使用 `application-page-header`，规范语义统一称 `Context Area`。

## 1. 职责

Context Area 负责当前页面上下文、页面级动作和页面级 Page Mode 控制：

- 页面标题；
- 数据状态与刷新；
- 页面级主动作，例如新建、导入、导出、更多；
- Page Mode Switch（仅页面开放多个 Page Mode 时出现）；
- 必要的路径/上级信息。

搜索、筛选、排序、SPLIT View Mode 和 View Settings 继续交给 `ApplicationQueryToolbar` 或 SPLIT 对应局部控制区。

Page Mode Switch 是例外：它虽然对应页面模式，但属于**页面级全局控制**，固定放在 Context Area 右侧，而不是放到下面的数据控制区或 SPLIT Sidebar。

## 2. 标准结构

```text
Context Area
├─ Left
│  ├─ Brand Accent
│  ├─ Title
│  └─ Data Status + Refresh
└─ Right
   ├─ Page Actions
   │  ├─ Primary Action
   │  ├─ Secondary Action (optional)
   │  └─ More (optional)
   └─ Page Mode Switch (optional, page-global)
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

### Page Actions

- 主动作建议不超过 1 个；
- 其它页面级动作进入 Secondary Action 或 More；
- 页面动作组与 Page Mode Switch 属于两个不同作用域，建议使用明确间距或 Divider 分隔；
- Page Mode Switch 位于页面动作组右侧，不混入动作菜单内部。

### Page Mode Switch

Page Mode Switch 作为页面全局按钮组：

- 只在当前页面真实开放两个及以上 Page Mode 时渲染；
- 标准集合：`LIST / CARD / SPLIT / BOARD / CALENDAR`，只显示实际开放项；
- 当前模式必须有明确 Selected / Current 状态；
- 在 LIST / CARD / SPLIT / BOARD / CALENDAR 下保持同一位置；
- 切换只更新页面根 `pageMode`，不创建局部重复状态；
- 切换默认保留 Business View、Search、Filters、Sort、权限范围和可兼容来源状态；
- 页面只开放一个 Page Mode 时，整个 Page Mode Switch 不渲染，也不保留占位。

## 3. 行为边界

### 允许

- 新建业务对象；
- 页面级导入入口；
- 导出/打印等页面级动作；
- 数据刷新；
- 返回路径或面包屑（页面确有层级时）；
- 页面级 Page Mode Switch。

### 禁止

- 搜索框；
- 常用筛选；
- 排序；
- SPLIT View Mode Switch；
- 表格列设置；
- 行级动作或批量选择动作；
- 把 Page Mode Switch 放入 More 菜单导致页面模式入口不可见；
- 进入 SPLIT 后把 Page Mode Switch 移到左侧 Sidebar。

## 4. 状态保持

刷新、执行页面动作后返回、Drawer 关闭以及 Page Mode 切换时，Context Area 不得主动清空来源页面的查询与滚动状态。

Page Mode Switch 操作页面根状态：

```text
PageState.pageMode
```

SPLIT 右侧 `viewMode / dataPresentation` 不得覆盖该字段。

## 5. 响应式

最低支持 1024px。空间不足时优先保证标题、数据状态、主动作和 Page Mode Switch 可访问；低频页面动作可收纳进 More，但不得把 Page Mode Switch 收进不易发现的深层菜单，也不得把 Data Control 合并进 Header。

页面只开放一种模式时不显示 Page Mode Switch，可释放对应宽度给页面动作和标题。
