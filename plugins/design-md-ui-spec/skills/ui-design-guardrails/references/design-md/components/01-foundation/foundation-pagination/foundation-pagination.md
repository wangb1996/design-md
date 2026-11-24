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
| Secondary / disabled | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Current / focus | `color.primary` | #0071E3 |
| Item radius | Foundation Button | 12px |
| Content gap | local geometry | 4px |

Pagination Link 直接复用 Foundation Button：

```text
inactive page -> 32×32px white / neutral outlined page control (Owner-local skin)
current page  -> Primary 6% surface + 1px Primary border + Primary text
previous/next -> 32×32px white / neutral outlined direction control
```

Pagination 复用 Foundation Button 的交互与 Focus 基础，但以本 Owner 的 white / outlined 页面项视觉覆盖通用 Ghost 形态，不能把非当前页误渲染为透明无框。

## 3. Local Geometry

```text
page item / ellipsis = 32 × 32px
content gap          = 4px
previous / next      = 32 × 32px (icon-only reference, 16px icon)
ellipsis icon        = 16px
```

Previous / Next 在紧凑宽度下可以隐藏可见文字但保留方向 Icon 与 `aria-label`；在有空间时显示文字。

## 4. States / A11y

`default / hover / current / focus-visible / disabled`

- Current 使用 `aria-current="page"`；
- Figma `142:1535` 的数字/方向控件 Default 为白底 + 中性细边框；Hover 保留白底/中性框并强调文字；Pressed 为 Primary 6% 背景 + Primary Border；当前页由宿主额外标记 `aria-current=page`，不能把“点击”视觉本身当作持久数据状态；
- Focus 继承 Foundation Button 可见焦点与键盘规则；Pagination 状态仍以本 Owner 的明确视觉区别 Hover/Pressed/Current；
- 首页禁用 Previous，末页禁用 Next；
- 省略项为不可操作的 32px 信息项，不伪装成可点击页码；
- Pagination 容器使用 navigation 语义并有 accessible label。

## 5. Boundary

- Pagination 不持有 total、pageSize、数据请求或 URL 同步策略；
- `ListTablePagination` 可以在此基础上增加结果摘要与 pageSize 语义；
- 不依赖已删除的历史颜色 Token ID；
- Pagination 不覆盖 Foundation Button 的 Radius / Focus / Hover。

## 6. 验收

- [ ] Page Link = 32×32px；
- [ ] Content gap = 4px；
- [ ] Radius = 12px，继承 Button；
- [ ] Current = 6% Primary Surface + Primary Border + `aria-current="page"`；
- [ ] Inactive = white Surface + Neutral Border，而不是透明 Ghost；
- [ ] Previous / Next 有明确 `aria-label`；
- [ ] Ellipsis 不可点击；
- [ ] 不存在历史颜色 Token 引用。


## GAP Design Kit 完整页码变体（2026-11-23）

`142:1535` 包含数字、上一/下一、第一页/最后一页的 Default、Hover、Pressed、Disabled 视觉，均采用 32×32px、12px Radius。方向 Icon 为 16×16px。设计中两个变体均标注 `类型=上一`，但 `142:1572` 实际放置水平省略号（`icon/更多`）；此项应按省略号（不可点击跳页）理解，不能按文字名称生成为第二个 Previous。业务不应在无真实能力时强制渲染 First/Last。
