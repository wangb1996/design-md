---
component_id: list-table-pagination
system_layer: application-atomic
category: application-lists
spec_version: v2.0.0-draft
---

# 列表分页 / ListTablePagination

## 1. 定位

统一展示记录总数、每页条数、当前页和前后翻页动作。组件只负责分页交互，不请求数据、不持有列表记录。

## 2. Props

- `totalRecords: number`
- `pageSize: number`
- `currentPage: number`
- `onPageChange(page)`
- `onPageSizeChange?(pageSize)`
- `renderPageSizeControl?(context)`

## 3. Anatomy

```text
ListTablePagination
├─ Total Summary
├─ Page Size Control (optional)
└─ Page Controls
   ├─ Previous
   ├─ Page Item*
   └─ Next
```

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Current / Focus | `color.blue.2` | #0071E3 |
| Control gap | `space.2` | 8px |
| Control radius | `radius.8` | 8px |

## 5. Local Geometry

```text
page control min-height = 32px
page control min-width  = 32px
```

这是 Pagination 局部几何，不进入 Foundation Token。

## 6. 交互

- 当前页自动限制在有效页码范围；
- 页码变化只通过回调通知列表 Owner；
- 每页条数变化由上层决定是否重置到第一页；
- Disabled Previous / Next 不触发变化；
- Current Page 必须同时具有视觉状态和 `aria-current="page"`。

## 7. 响应式

空间不足时优先保留 Previous / Current / Next 和结果摘要；低优先级页码可折叠，但不能把控件缩小到不可操作。200% zoom 下分页仍可键盘访问。

## 8. 禁止事项

- 禁止使用 `--application-* / --ui-*`；
- 禁止 Pagination 自己请求业务数据；
- 禁止仅靠颜色表达当前页；
- 禁止为了窄屏将 Body 字号降到 14px 以下。
