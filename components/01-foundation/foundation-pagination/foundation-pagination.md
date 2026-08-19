---
component_id: foundation-pagination
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Pagination / 分页

## 1. 定位

基础分页导航 Primitive，负责页码、上一页/下一页、省略项、current 与 disabled 状态。总数、pageSize、数据请求和业务分页策略由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary / disabled | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Hover | `color.neutral.bg.3` | #F2F2EF |
| Current / focus | `color.blue.2` | #0071E3 |
| Item radius | `radius.16` | 16px |
| Item gap | `space.1` | 4px |

## 3. States / A11y

`default / hover / current / focus-visible / disabled`

- Current 使用 `aria-current="page"` 或等价语义；
- Hover 使用 bg.3，Focus 使用 blue.2；
- 首页禁用 Previous，末页禁用 Next；
- 省略项不可伪装成可点击页码。

## 4. Boundary

- Pagination 不持有 total、pageSize、数据请求或 URL 同步策略；
- `ListTablePagination` 可以在此基础上增加结果摘要与 pageSize 语义；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border / hover-neutral / application-accent` 等旧 alias。
