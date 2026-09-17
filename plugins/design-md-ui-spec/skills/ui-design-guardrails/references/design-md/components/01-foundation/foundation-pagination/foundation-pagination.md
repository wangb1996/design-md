---
component_id: foundation-pagination
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Pagination / 分页

## 1. 定位

基础分页导航 Primitive，负责页码、上一页/下一页、省略项、current 与 disabled 状态。总数、pageSize、数据请求和业务分页策略由上层 Owner 持有。

## 2. Foundation / Button 映射

| 语义 | 当前合同 | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / disabled | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Current / focus | `color.primary` | #0071E3 |
| Item radius | Foundation Button | 12px |
| Content gap | local geometry | 2px |

Pagination Link 直接复用 Foundation Button：

```text
inactive page -> Button ghost / icon
current page  -> Button outline / icon
previous/next -> Button default size
```

因此页码的 Radius、Focus 与 Hover 不建立第二套视觉合同。

## 3. Local Geometry

```text
page item / ellipsis = 32 × 32px
content gap          = 2px
previous / next      = 32px height, width by label
ellipsis icon        = 16px
```

Previous / Next 在紧凑宽度下可以隐藏可见文字但保留方向 Icon 与 `aria-label`；在有空间时显示文字。

## 4. States / A11y

`default / hover / current / focus-visible / disabled`

- Current 使用 `aria-current="page"`；
- Current 映射 Button `outline`，Inactive 映射 `ghost`；
- Hover / Focus 继承 Foundation Button 当前中性交互面与 Primary Focus；
- 首页禁用 Previous，末页禁用 Next；
- 省略项为不可操作的 32px 信息项，不伪装成可点击页码；
- Pagination 容器使用 navigation 语义并有 accessible label。

## 5. Boundary

- Pagination 不持有 total、pageSize、数据请求或 URL 同步策略；
- `ListTablePagination` 可以在此基础上增加结果摘要与 pageSize 语义；
- 不依赖 `color.blue.2` 等历史 Token ID；
- Pagination 不覆盖 Foundation Button 的 Radius / Focus / Hover。

## 6. 验收

- [ ] Page Link = 32×32px；
- [ ] Content gap = 2px；
- [ ] Radius = 12px，继承 Button；
- [ ] Current = outline + `aria-current="page"`；
- [ ] Inactive = ghost；
- [ ] Previous / Next 有明确 `aria-label`；
- [ ] Ellipsis 不可点击；
- [ ] 不存在历史颜色 Token 引用。
