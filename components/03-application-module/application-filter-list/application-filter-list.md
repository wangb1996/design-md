---
component_id: application-filter-list
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 筛选列表 / ApplicationFilterList

## 1. 定位

在同一列表容器中组合 `ApplicationQueryToolbar`、`ApplicationRecordList`、Selection、Batch Action 与 Pagination 的标准模块。

## 2. 结构

```text
ApplicationFilterList
├─ ApplicationQueryToolbar
├─ ApplicationRecordList
│  ├─ Selection (optional)
│  └─ Batch Action Bar (conditional)
└─ ListTablePagination (optional)
```

Page Mode Switch 不属于本组件；如页面开放多个 Page Mode，由 Context Area 持有。

## 3. Foundation Token 映射

本模块只持有组合 Surface，不重定义子组件内部 Token。

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Text | `color.neutral.fg.4` | #282722 |
| Standard section gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Container radius | `radius.16` | 16px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

QueryToolbar、RecordList、Pagination、Checkbox 与 Batch Action 的内部几何由各自 Owner 持有。

## 4. 交互

- Search / Filters / Sort / Pagination 只更新模块受控状态；
- Page Mode 不在模块内部复制；
- 模块不直接写业务路由或全局数据；
- `toolbar / toolbarFooter` 只用于兼容或补充，不替代标准 QueryToolbar 合同；
- 应用页面优先复用本 Module，不复制一套查询 + 列表结构。

## 5. 响应式

- Standard 使用 `space.3 (12px)` section gap；
- Compact 使用 `space.2 (8px)`；
- 表格横向滚动由 RecordList/DataTable 持有；
- 1024px 与 200% zoom 下查询、列表与分页仍可访问。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在本模块重定义 SearchField / Pagination / Checkbox 视觉；
- 禁止把 Page Mode Switch 塞进列表工具栏；
- 禁止依赖外部源码决定组合结构。
