---
component_id: foundation-table
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Table / 表格

## 1. 定位

基础结构化数据表格 Primitive，负责 Table / Header / Body / Row / Cell / Caption 的通用视觉与语义。业务列定义、排序、筛选、选择、固定列、行操作与分页由上层列表 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Header Surface | `color.neutral.bg.2` | #FAFAF9 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / meta | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Row hover | `color.neutral.bg.3` | #F5F4F1 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Cell padding rhythm | `space.2 / space.3` | 8 / 12px |

## 3. Local Geometry / States

Table 的行高、列最小宽度、密度 Variant、sticky header / column 等属于 Table 或上层列表 Owner，不能提升为 Foundation Token。

状态：`default / hover-row / selected-row / focus-within / empty-body`。

- Hover 使用 bg.3；
- Selected 必须有真实 selection 状态，不只依赖背景色；
- Header 与 Data Cell 使用正确表格语义；
- 横向空间不足时由明确的 Table/List 容器承担受控横向滚动。

## 4. Boundary

- Foundation Table 不持有业务列、排序、筛选、选择、分页或数据请求；
- `ApplicationRecordList` / `DataTable` 等上层组件负责完整业务列表合同；
- 页面不得复制另一套表格基础 Surface / Border / Hover；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
