---
component_id: list-table-pagination
system_layer: application-atomic
category: application-lists
spec_version: v2.0.0-draft
---

# 列表分页 / ListTablePagination

## 1. 定位

统一展示记录范围、总记录数、每页条数、当前页和前后翻页动作。组件只负责分页交互，不请求数据、不持有列表记录。

## 2. Props

- `totalRecords: number`
- `pageSize: number`
- `currentPage: number`
- `pageSizeOptions?: number[]`
- `onPageChange(page)`
- `onPageSizeChange?(pageSize)`
- `renderPageSizeControl?(context)`

## 3. Anatomy

```text
ListTablePagination
├─ Total Summary
└─ Controls
   ├─ Page Size Control (optional)
   ├─ Previous
   ├─ Page Item*
   └─ Next
```

Summary 默认表达：

```text
显示 {start} 到 {end} 条记录，共 {total} 条数据
```

Page Size 默认表达：

```text
每页 {pageSize} 条
```

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Pagination text | `font.size.14 / line.height.20` | 14 / 20px |
| Summary / secondary | `color.neutral.fg.3` | #4D4B45 |
| Control text | `color.neutral.fg.4` | #1F1E1A |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover | `color.neutral.bg.3` | #F5F4F1 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Current / Focus | `color.primary` | #0071E3 |
| Outer gap | `space.3` | 12px |
| Control gap | `space.1` | 4px |
| Page-size inline padding | `space.2` | 8px |
| Control radius | `radius.12` | 12px |

**分页摘要、页码和每页条数统一使用 14px / 20px。** 12px / 16px 不再作为当前分页默认文字规格。

## 5. Local Geometry

```text
page / nav control width  = 32px
page / nav control height = 32px
control radius            = 12px
previous / next icon      = 14px
page-size chevron         = 12px
page-size control width   = auto
page-size option min-h    = 32px
page-size option padding  = 6px 10px
page-size check           = 16px
```

这些值属于 Pagination 局部几何，不进入 Foundation Token。

## 6. Current Page

Current Page：

- Border 与文字使用 `color.primary (#0071E3)`；
- 字重使用 `font.weight.bold (700)`；
- 必须暴露 `aria-current="page"` 或等价当前页语义；
- 不只靠颜色表达当前页；
- Current Page 不重复触发无意义的同页切换。

## 7. Page Size Control

- 只有 `pageSizeOptions` 有真实可选值时才渲染可选择菜单；
- 当前项使用 Check Indicator，不只依赖文字颜色；
- Option min-height = 32px；
- Option 文本继续使用 14 / 20px；
- Page Size 变化由上层决定是否回到第一页；
- 自定义 `renderPageSizeControl` 必须保持相同可访问名称与当前值语义。

## 8. 交互

- 当前页自动限制在有效页码范围；
- 页码变化只通过回调通知列表 Owner；
- Disabled Previous / Next 不触发变化；
- Previous / Next 具有明确 `aria-label`；
- 总数为 0 时显示 0 到 0，不伪造记录范围。

## 9. 响应式

空间不足时优先保留：

```text
Result Summary
Page Size (when required)
Previous
Current
Next
```

低优先级页码可折叠，但不能把控件缩小到 32px 以下。200% zoom 下分页仍可键盘访问；不通过把字号降回 12px 获得空间。

## 10. 禁止事项

- 禁止 Pagination 自己请求业务数据；
- 禁止仅靠颜色表达当前页；
- 禁止当前页缺失 `aria-current` / 等价语义；
- 禁止为了窄屏将分页文字降到 14px 以下；
- 禁止把 Control Radius 改回 8px 作为当前标准；
- 禁止依赖历史颜色 Token alias。

## 11. 验收

- [ ] Summary / Controls = 14 / 20px；
- [ ] Page / Navigation Control = 32×32px；
- [ ] Control Radius = 12px；
- [ ] Controls gap = 4px；
- [ ] Current = primary border/text + bold + `aria-current`；
- [ ] Page Size Option = min-height 32px，6×10px padding；
- [ ] Previous / Next disabled 边界正确；
- [ ] 200% zoom 下仍可访问。
