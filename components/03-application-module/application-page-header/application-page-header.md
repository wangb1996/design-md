---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas 的 `Context Area` Owner。

## 1. 职责

负责：

- 页面标题；
- 数据状态与刷新；
- 页面级主/次动作；
- Page Mode Switch（页面开放多个 Page Mode 时）；
- 必要的路径/上级信息。

不负责：Search、Filters、Sort、SPLIT View Mode、Presentation-specific Settings、行级动作或批量选择动作。

Page Mode Switch 是页面级全局控制，固定放在 Context Area 右侧、页面动作组之后，不进入 Data Control 或 SPLIT Sidebar。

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

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Primary text | `color.neutral.fg.4` | #282722 |
| Secondary text | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Accent / Focus | `color.blue.2` | #0071E3 |
| Warning / refresh issue | `color.orange.1` | #FF9E00 |
| Standard group gap | `space.3` | 12px |
| Action gap | `space.2` | 8px |
| Compact icon/text gap | `space.2` | 8px |

## 4. Local Geometry

```text
Context Area min-height = 48px
Update icon box          = 32 × 32px
Update icon glyph        = 18px
Refresh hit box          = 20 × 20px
Refresh glyph            = 14px
Bottom divider           = 1px
```

这些值属于 Context Area，不进入 Foundation Token。

## 5. Title / Data Status

### Title

- 16/24px；
- 单行优先；
- 超长使用 ellipsis，并提供完整信息访问方式；
- 不拼接搜索条件或筛选状态。

### Data Status

至少覆盖：

- `normal`：最近更新时间或数据状态；
- `refreshing`：明确正在刷新，避免重复触发；
- `failed`：刷新失败并允许重试。

刷新只更新当前页面数据，不重置 Business View、Search、Filters、Sort 或 Page Mode。

## 6. Page Actions

- 主动作建议不超过 1 个；
- 其它页面级动作进入 Secondary Action 或 More；
- Page Actions 与 Page Mode Switch 是两个不同作用域，使用 `space.3 (12px)` 或明确 Divider 分隔；
- Page Mode Switch 不混入 More 菜单。

按钮视觉复用 `SystemButton`，Context Area 不重定义 Button Token。

## 7. Page Mode Switch

- 只在页面真实开放两个及以上 Page Mode 时渲染；
- 只显示业务实际开放的 `LIST / CARD / SPLIT / BOARD / CALENDAR`；
- 当前模式必须有明确 Selected / Current 状态；
- 所有 Page Mode 下保持同一物理位置；
- 只更新页面根 `PageState.pageMode`；
- 默认保留 Business View、Search、Filters、Sort、权限范围和兼容来源状态；
- 只开放一种 Page Mode 时不渲染且不留占位。

SPLIT 右侧 `viewMode / dataPresentation` 不得覆盖 `PageState.pageMode`。

## 8. 响应式

最低支持 1024px，并验收 200% browser zoom。

空间不足时优先保留：

```text
Title
Data Status / Refresh
Primary Action
Page Mode Switch
```

低频页面动作可以进入 More；Page Mode Switch 不进入深层菜单。Context Area 不把 Data Control 合并进 Header。

## 9. 禁止事项

- 禁止 Search / Filter / Sort 进入 Context Area；
- 禁止 SPLIT View Mode 或列设置/卡片设置等 Presentation Settings 进入 Context Area；
- 禁止进入 SPLIT 后移动 Page Mode Switch；
- 禁止消费 `--application-* / --ui-*`；
- 禁止引用外部项目源码决定视觉。
