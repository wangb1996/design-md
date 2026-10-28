---
component_id: foundation-dropdown-menu
system_layer: foundation
category: feedback-overlay
spec_version: v2.0.0-draft
---

# DropdownMenu / 下拉菜单

## 1. 定位

基础触发式命令菜单 Overlay Primitive，负责 Trigger、Content、Item、Group、Separator、Submenu、键盘导航与焦点回归。业务命令、权限、确认和路由由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font / body | `font.family.default / font.size.14 / line.height.20` | default / 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary / shortcut | `color.neutral.fg.2` | #6E6C64 |
| Border / divider | `color.neutral.bg.5` | #DDDBD5 |
| Highlight | `color.neutral.bg.3` | #F5F4F1 |
| Focus / selected cue | `color.primary` | #0071E3 |
| Danger command | `color.danger` | #D93025 |
| Panel radius | `radius.16` | 16px |
| Item horizontal padding | `space.3` | 12px |

## 3. Local Geometry

Figma `2015:386` 的 Page Mode Dropdown Card 是本组件的台账校准实例：

```text
content width       = 136px current reference
content height      = 170px current five-item reference
min / max width     = 136 / 320px
max height          = 814px（仍需受 viewport collision 约束）
content padding     = 4px
content radius      = 16px
content border      = 1px #DDDBD5
trigger side offset = 4px
item min-height     = 32px
item padding        = 6px 12px
item radius         = 12px
item layout         = label ↔ check / trailing semantic, space-between
check box           = 16 × 16px
```

Elevation：`0 4px 6px -1px rgba(0,0,0,.10), 0 2px 4px -2px rgba(0,0,0,.10)`。当前项保持中性 / 透明 Item Surface，以 Primary 文字 + 16px Check + selected / checked 语义表达；不得依赖整行高饱和底色。

该实例包含“列表 / 分栏 / 卡片 / 看板 / 日历”五项；实际生成只渲染页面合同开放的子集，顺序保持登记顺序，不用占位项补满五项。

## 4. States / A11y

`closed / open / highlighted / checked / submenu-open / disabled`

- Highlighted 使用 bg.3；
- checked / radio item 必须有结构语义，不只依赖颜色；
- disabled 命令不得执行；
- destructive item 可以使用 red.1，但实际确认策略由业务 Owner 决定。

## 5. Boundary

- DropdownMenu 不持有业务权限、命令执行、路由或确认策略；
- Content 最小/最大宽度与碰撞定位属于组件/调用合同，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。

## 6. 验收

- [ ] Figma 校准 Dropdown Card = 136px current width / 170px current five-item height / 4px padding / 16px radius / 1px border；
- [ ] Item = 32px min-height / 6px 12px padding / 12px radius；
- [ ] Current Item 使用 Check + selected state，不只靠颜色；
- [ ] Overlay 与 Trigger 约 4px side offset，并执行 viewport collision / flip；
- [ ] Escape 关闭后焦点回到 Trigger。
