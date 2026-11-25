---
component_id: foundation-pagination
system_layer: foundation
category: navigation-command
spec_version: v2.0.0-draft
---

# Pagination / 分页

## 1. 定位

基础分页导航 Primitive，负责页码、上一页/下一页、省略项、current 与 disabled 状态。总数、pageSize、数据请求和业务分页策略由上层 Owner 持有。

## 2. Foundation / Button / 交互表面映射

> 规范来源：Figma [142:1535 / 分页元素](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=142-1535)，正式组件集 **20 个 Variant**，其中 `394:2759 / 状态=选中, 类型=数字` 是唯一持久选中态。分页保留 Foundation Button 的 12px Radius、焦点与键盘合同，同时复用 [共享交互表面](../../../06-基础通用规范/07-交互表面/交互表面.md) 的渐变与高光，不能退回旧的白底细描边分页皮肤。

| 语义 | Figma / 规范 Owner | 当前值 |
| --- | --- | --- |
| Typography | `font.family.default / font.size.14 / line.height.20` | 14/20px，数字 Medium |
| Default / Hover / Pressed surface | Shared Interaction Surface | 双端 Gradient **4%/6%、8%/10%、12%/16%** |
| Default / Hover effect | `按钮高光` | 0.5px 内阴影 / Blur，Pressed 不带高光 |
| Selected surface | `VariableID:89:3325 / 主色背景点击` | **Primary 15% Solid** |
| Selected stroke | `VariableID:11:136 / color.primary` | **1px INSIDE Primary Stroke** |
| Foreground | Primary `#0071E3` / Theme Owner | Selected 文字主色；禁用数字示例 `#B9B8B6` |
| Item radius / gap | Foundation Button / Local | **12px** / **4px** |

```text
default page/arrow -> 32×32px Default 4%/6% gradient + shared highlight; no visible stroke
hover page/arrow   -> 32×32px Hover 8%/10% gradient + shared highlight; no visible stroke
pressed page/arrow -> 32×32px Pressed 12%/16% gradient; no highlight or visible stroke
current number     -> 32×32px Primary 15% Solid + 1px INSIDE Primary Stroke + Primary text
disabled supported -> default gradient + muted label/icon; semantically noninteractive
```

**Selected 不等于 Pressed。** Figma `142:1544 / 点击` 是临时按压的共享 Gradient，不能被用作当前页；只有正式 `394:2759 / 选中` 表达持久的 `aria-current="page"`。默认、移入、点击与禁用没有常驻中性色描边，禁止再套 `#FFFFFF + #DBD9CE` 的历史 Owner-local Skin。

## 3. Local Geometry

```text
page item / ellipsis = 32 × 32px
item padding         = 6px on all sides
item radius          = 12px
content gap          = 4px
first/previous/next/last = 32 × 32px, icon 16px
ellipsis icon        = 16px
```

实际可用页码、方向动作与业务页容量由上层 Owner 配置；Figma 示例数字不是固定业务数据。省略项默认只承担信息展示，不从图标推断存在跳转菜单。

## 4. States / A11y

`default / hover / pressed / selected(current number) / focus-visible / disabled`

- **Current**：真实数字页码使用 `394:2759` 的 Primary **15% Solid + 1px INSIDE Stroke**，提供 `aria-current="page"`；焦点可见，但不得用 Hover 或 Pressed 冒充持久 Current。
- **Default / Hover / Pressed**：Figma `142:1535` 复用共享 4%/6%、8%/10%、12%/16% 双端渐变；Default、Hover 有高光，Pressed 无高光；三态都**没有可见中性 Border**。
- **Disabled**：保持已有默认 Gradient 与弱化文字/Icon，禁用点击及键盘激活。Figma 有数字、第一、最后的正式 Disabled；上一/下一没有独立正式 Disabled Variant，不可伪称源 Figma 已覆盖。
- **Keyboard / Focus**：继承 Foundation Button 的可见焦点、键盘 Enter/Space 触发及主题规则；页码控件需明确可访问名称。
- **Boundary**：第一页禁用 Previous / First，末页禁用 Next / Last。省略项为不可操作的 32px 信息项；Pagination 容器提供 `navigation` 语义和 Accessible Label。
- **Responsive**：不要缩减 32px 页面项或伪造额外页码；移动视口应保留当前页与必要方向动作。业务级分页摘要、Page Size 和 Jump 规则由 `ListTablePagination` Owner 承担。

## 5. Boundary

- Pagination 不持有 total、pageSize、数据请求或 URL 同步策略，由页面 Query / Result Set Owner 统一控制。
- `ListTablePagination` 增加结果摘要、Page Size Trigger、Jump Input、Footer Layout；本基础 Owner 不复制业务行为。
- 不依赖已删除的历史颜色 Token ID，不覆盖 Foundation Button 的 Radius / Focus / Keyboard，也不重造共享交互表面。
- 普通页码不得变为旧白底中性 Border；Selected 不得退化为 Primary 6% 或永久 Pressed 渐变。

## 6. 验收

- [ ] Figma `142:1535` 正式 **20 个 Variant**；仅数字 `394:2759` 有持久 Selected，点击态 `142:1544` 只表达临时 Pressed。
- [ ] Item **32×32px / Radius 12px / Padding 6px**；Icon 16px，Content Gap 4px。
- [ ] Default、Hover、Pressed：共享 Gradient **4%/6%、8%/10%、12%/16%**；默认与移入带共享高光，按压无高光；普通页码无可见中性 Border。
- [ ] Current = **15% Primary Solid + 1px INSIDE Primary Stroke** + `aria-current="page"`；不是旧 6% Solid / 12%/16% Pressed。
- [ ] Disabled 仍使用默认渐变与弱化文字/Icon，交互禁用；不得编造 Prev/Next 正式禁用变体。
- [ ] First / Previous / Next / Last 操作受合法页码边界控制，省略项默认不可点击；键盘、Focus、Light/Dark 与真实业务分页保持一致。
- [ ] Foundation 文档与 `plugins/design-md-ui-spec` 镜像逐字一致，回归测试包含以上 Selected/Pressed 区分。

## 7. GAP Design Kit 变体矩阵（2026-11-25 核查）

| 类型 | 正式状态 | 变体数 |
| --- | --- | --- |
| 数字 | 默认 `142:1534` / 移入 `142:1536` / 点击 `142:1544` / **选中 `394:2759`** / 禁用 `142:1550` | 5 |
| 省略 | 默认 `142:1572`（16px `icon/更多`） | 1 |
| 上一 | 默认 `142:1552` / 移入 `142:1560` / 点击 `142:1566` | 3 |
| 下一 | 默认 `142:1556` / 移入 `142:1562` / 点击 `142:1568` | 3 |
| 第一 | 默认 `142:1638` / 移入 `142:1640` / 点击 `142:1642` / 禁用 `142:1656` | 4 |
| 最后 | 默认 `142:1623` / 移入 `142:1625` / 点击 `142:1627` / 禁用 `142:1660` | 4 |

合计 **20/20**。Figma 中尚无上一/下一的正式 Disabled；语义禁用必须实现，但精确设计状态应标记源设计缺口。页数/按钮出现条件均以业务真实 Pagination State 为准。
