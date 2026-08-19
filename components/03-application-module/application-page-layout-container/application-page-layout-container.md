---
component_id: application-page-layout-container
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面布局容器 / ApplicationPageLayoutContainer

> Canvas 内页面级编排容器，不承载业务数据逻辑。

## 1. 标准结构

```text
ApplicationPageLayoutContainer
├─ ContextArea
├─ MetricsSlot (optional)
├─ DataControlSlot
└─ DataDisplaySlot / PageModeSurface
```

## 2. 职责

- 维护 Context Area、Metrics、Data Control、Data Display 的稳定顺序；
- 接收 `pageType` 与 `pageMode`，把具体结构交给 Page Mode / 特殊结构 Owner；
- 同一路由切换 Page Mode 时保留可兼容的业务数据上下文；
- 统一 Canvas 主纵向 Scroll Owner；
- 为 Loading / Empty / Error 等系统状态提供稳定承载位置。

## 3. Foundation Token 映射

Container 只持有跨 Page Mode 的基础节奏：

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Standard section gap | `space.3` | 12px |
| Compact section gap | `space.2` | 8px |
| Primary text | `color.neutral.fg.4` | #282722 |
| Canvas subtle background | `color.neutral.bg.3` | #F2F2EF |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

具体 Surface、Sidebar 宽度、Card Grid、Board Lane、Calendar 等几何由对应 Page Mode Owner 持有。

## 4. Page Mode

只接受：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

`DETAIL / COMPOSITE` 是特殊结构资产，不进入 `pageMode`。

### Page Mode Switch 所有权

Page Mode Switch **始终属于 Context Area**：

```text
Context Area
└─ Right
   ├─ Page Actions
   └─ Page Mode Switch
```

进入 SPLIT 时不移动到 Left Sidebar。

### SPLIT 插槽

```text
Split Surface
├─ Left Sidebar
│  └─ Directory / Locator controls
└─ Right Content
   ├─ Content Tabs (optional)
   ├─ View Mode Switch (optional)
   ├─ Presentation Settings (optional)
   └─ Data Display
```

View Mode 只改变 SPLIT 右侧 `dataPresentation`；Presentation Settings 使用“列设置 / 卡片设置 / 看板设置 …”等具体名称。

## 5. 状态保持

Page Mode 切换默认保留：

```text
businessView
search
filters
sort
pagination semantics
source context
recoverable scroll state
```

Container 不建立第二个 `pageMode` 副本，也不把 `splitState.viewMode` 当成 Page Mode。

## 6. 非职责

- 不负责搜索请求；
- 不保存筛选业务事实；
- 不决定业务权限；
- 不复制 Data Display 子组件；
- 不拥有 Page Mode Switch 的视觉内部结构；
- 不重新定义 Layout / Component 的局部几何。

## 7. 响应式

读取 `../../../06-基础通用规范/01-视口适配/视口适配.md`。

Standard 使用 `space.3 (12px)` 区块间距，Compact 使用 `space.2 (8px)`。Container 不通过 `scale()` / `zoom` 改变页面结构身份。

## 8. 禁止事项

- 禁止进入 SPLIT 后把 Page Mode Switch 交给 Sidebar；
- 禁止使用通用 `View Settings` 代替 Presentation-specific Settings；
- 禁止消费 `--application-* / --ui-*`；
- 禁止把 DETAIL / COMPOSITE 写入 `pageMode`。
