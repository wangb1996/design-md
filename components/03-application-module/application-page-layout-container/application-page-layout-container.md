# 页面布局容器 / ApplicationPageLayoutContainer

> 组件角色：Canvas 内页面级编排容器，不承载业务数据逻辑。

## 结构

```text
ApplicationPageLayoutContainer
├─ ContextArea
├─ MetricsSlot（optional）
├─ DataControlSlot
└─ DataDisplaySlot
```

## 职责

- 维护 Context Area、Metrics、Data Control、Data Display 的稳定顺序与间距；
- 接收 `pageType` 与 `pageMode`，把结构选择交给对应布局实现；
- 同一路由切换 Page Mode 时保留业务数据上下文；
- 统一 Canvas Scroll Owner；
- 为 Loading / Empty / Error 等系统状态提供稳定承载位置。

## 非职责

- 不负责搜索请求；
- 不保存筛选事实；
- 不决定业务权限；
- 不复制 Data Display 子组件；
- 不把 DETAIL / COMPOSITE 作为 Page Mode。

## Page Mode

只接受：`LIST / CARD / SPLIT / BOARD / CALENDAR`。

SPLIT 时将 Page Mode Switch 交给左侧 Sidebar，并为右侧提供独立 View Mode / View Settings 插槽。
