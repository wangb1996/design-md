---
component_id: application-record-list
system_layer: application-module
category: application-lists
spec_version: v2.0.0-draft
---

# 列表 / ApplicationRecordList

## 1. 定位

统一业务记录表模块，负责列定义、记录行、选择、行操作和分页插槽的稳定装配。

## 2. Props

- `columns: ApplicationRecordColumn[]`
- `rows: unknown[]`
- `renderCell(context)`
- `renderRowActions(context)`
- `tableMinWidth`
- `tableProps`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Table header | `color.neutral.bg.3` | #F2F2EF |
| Row hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Cell horizontal gap | `space.3` | 12px |
| Cell vertical gap | `space.2` | 8px |
| Container radius | `radius.16` | 16px |
| Checkbox radius | `radius.4` | 4px |

列宽、`tableMinWidth`、sticky actions、Row Density 属于 RecordList / Table 局部几何，由列配置和本组件 Owner 持有，不进入 Foundation Token。

## 4. 交互

- Selection 与 Batch Actions 只作用于当前列表上下文；
- Checkbox、Button、More 等行内操作不得触发行详情；
- 操作列在横向滚动场景可固定在右侧；
- 容器更宽时表格铺满；较窄时遵循 `tableMinWidth` 并由表格容器横向滚动；
- Sort、Pagination 等改变必须同步真实数据结果；
- 业务页面只提供数据、列和动作，不复制第二套表格视觉。

## 5. 响应式

- 只有显式登记 `columnPriority` 时可收起 optional 列；
- 表格自己承担横向滚动，不让 Canvas 横向滚动；
- 1024px 与 200% zoom 下主标识、关键列和操作仍可访问。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止页面重新定义共享 Table 的基础色、字体、Border；
- 禁止隐藏未登记为 optional 的业务关键列；
- 禁止行内控件冒泡触发详情。
