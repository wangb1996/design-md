---
component_id: schedule-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 日程协同工作台 / Schedule Collaboration Workspace

## 1. 定位

组合迷你日历导航、周期工具栏、日/周/月观察方式、Calendar Surface、编辑器与详情 Overlay 的日程工作区 Module。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / grid line | `color.neutral.bg.5` | #DAD9D3 |
| Current / Focus | `color.blue.2` | #0071E3 |
| Region gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Radius | `radius.16` | 16px |

日历时间格点、事件块、编辑器宽度等属于 Calendar / Workspace 局部几何，不进入 Foundation Token。

## 3. 交互

- 跨能力 intent 只消费一次；
- Event 点击先打开详情，再按明确动作进入编辑；
- 参与人和附件只保存稳定 ID；
- 人员选择复用 `PeoplePickerDialog`；
- 顶栏动作与搜索复用 `SystemButton`、`SearchField`；
- 月/周/日是 Calendar Presentation 观察粒度，不创建新的 Page Mode 或 Business View。

## 4. 响应式

Calendar Surface 负责必要局部滚动；空间不足时工具栏换行或收纳低频动作，不缩小 Body。1024px 与 200% zoom 下周期导航、当前范围和事件操作可访问。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码决定 Token；
- 禁止重定义 SearchField / SystemButton / PeoplePicker 的内部视觉；
- 禁止把月/周/日写成新的 Page Mode。
