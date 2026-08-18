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
   ├─ View Mode Switch
   ├─ View Settings
   └─ Data Display
```

## 2. 双切换

### Page Mode Switch

- 位于左侧 Sidebar；
- 允许切回 `LIST / CARD / BOARD / CALENDAR`；
- 改变页面级模式；
- 保留 Business View、搜索、筛选、排序和当前对象语义。

### View Mode Switch

- 位于右侧内容区；
- 只改变右侧 Data Presentation；
- 不改变 Page Mode；
- 不改变左侧定位目录与目录选择。

## 3. 双设置

### Directory Settings

只负责左侧目录：显示字段、分组、排序、展开策略等。

### View Settings

只负责右侧展示：表格列、卡片密度、图表项、时间轴选项等。

两个设置入口必须视觉上分别贴近其控制对象，不允许合并为一个无法判断作用域的“设置”。

## 4. 搜索与查询

左侧 Directory Search 只用于定位目录/对象，不替代页面 Data Control Search。右侧数据查询继续继承页面 Business View 与已应用筛选。

## 5. 状态保持

进入或离开 SPLIT 时应保留：

`businessView / search / filters / sort / currentObject / source / pagination semantics`。

若目标模式不支持某个右侧 View Mode，只降级展示方式，不清空业务查询上下文。
