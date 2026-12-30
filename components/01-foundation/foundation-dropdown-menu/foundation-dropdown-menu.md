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
| Secondary / shortcut | `color.neutral.fg.2` | #696865 |
| Border / divider | `color.neutral.bg.5` | #DBD9CE |
| Highlight | `color.neutral.bg.3` | #F5F5F3 |
| Focus / selected cue | `color.primary` | #0063C8 |
| Danger command | `color.danger` | #E11919 |
| Panel radius | `radius.16` | 16px |
| Item horizontal padding | `space.3` | 12px |

## 3. Local Geometry

### 下拉与资料卡片边框

[下拉选项 89:3754](../../../references/visual-assets/foundation/select-options/source.png) 的单选、多选、两种级联菜单与[用户资料卡片 256:2170](../../../references/visual-assets/application-module/application-primary-navigation/source.png) 使用同一外观。此处只定义共享外框，资料内容与入口权限由应用一级导航持有。

- 底色为内容卡片 `11:132`（#FFFFFF / #29272D），圆角 16px。线条 `11:134`（#DBD9CE / #423F46）为 0.5px 内描边，四边可见。保留单层外投影，偏移 (0,6px)、模糊半径 12px、扩散 0，使用中性背景 `15:189`，两主题均为 6%。不能叠加旧边框或按钮高光。
- 描边参与布局。下拉内容内距 4px，首项距外缘 4.5px。资料卡内距 8px，首行距外缘 8.5px。浏览器把半像素边框进位时，用内阴影绘制并预留对应空间。分隔线独立，不重复描边。实测 1 倍和 2 倍屏幕，检查四角、滚动与可见焦点。
- 下拉五项校准按 32px 行高、2px 行间距，加上下内距和描边，合计 177px。按内容与视口限制高度。旧 `2015:386` 只参考业务选项。

```text
content width       = 140px current reference
content height      = 177px current five-item reference
min width           = 140px (subject to available viewport width)
preferred width     = max-content including trailing slot
max height          = 814px（仍需受 viewport collision 约束）
content padding     = 4px
content radius      = 16px
content border      = 0.5px inside / 11:134
trigger side offset = 4px
item min-height     = 32px
item padding        = 6px 12px
item radius         = 12px
item layout         = label ↔ check / trailing semantic, space-between
check box           = 16 × 16px
```

当前项以 Primary 文字 + 16px Check + selected / checked 语义表达；不得依赖整行高饱和底色。

该实例包含“列表 / 分栏 / 卡片 / 看板 / 日历”五项；实际生成只渲染页面合同开放的子集，顺序保持登记顺序，不用占位项补满五项。

### 单行选项宽度

适用于排序、快捷筛选、页面模式、每页条数及同类单行选择菜单。宽度按最长选项撑开，文字不换行。仅调整展开面板，保留触发器及工具栏布局。自由排版的复合面板、原生选择框与专用导航菜单仍按各自合同执行。

- 按实际字体测量所有选项，计入选中态字重、左右内边距、图标、间隙、面板内边距、边框及必要的滚动条。可选菜单为每一行预留相同的勾选位置，切换选中项不挤压文字。命令菜单只计入实际需要的图标或快捷键。
- 面板目标宽度取参考最小宽度、触发器宽度、完整选项所需宽度中的最大值。140px 是短选项的校准值，禁止将 320px 设为固定上限。保留单行标准行高。
- 先计算内容宽度，再避让窗口边界。右侧空间不足时优先向左平移。仅当整个视口可用宽度仍不足时才对文字使用单行省略，保留勾选图标、完整可访问名称和查看全文的方式。避免水平滚动、遮挡与越界。

在视口不足且确有省略时按[全文查看与信息边界](../../../06-基础通用规范/01-视口适配/视口适配.md#全文查看与信息边界)复核键盘入口、当前对象及授权范围。

## 4. States / A11y

`closed / open / highlighted / checked / submenu-open / disabled`

- Highlighted 使用 bg.3；
- checked / radio item 必须有结构语义，不只依赖颜色；
- disabled 命令不得执行；
- destructive item 可以使用 red.1，但实际确认策略由业务 Owner 决定。

### 键盘退出与焦点顺序

- 对单选下拉，按 Escape 收起并返回触发器。按 Tab 或 Shift+Tab 收起后，从触发器所在位置继续到下一个或上一个可用控件，跳过禁用项。浮层挂载位置不得改变页面的遍历顺序。
- 位于弹窗内时先退出下拉，保留父弹窗的焦点循环。再次按 Escape 仍不关闭父弹窗，见[弹层定位与关闭](../../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)。窗口变化使菜单关闭时，若焦点仍在菜单内且原触发器可用，恢复到触发器。已有其他有效焦点时不抢回。

## 5. Boundary

- DropdownMenu 不持有业务权限、命令执行、路由或确认策略；
- Content 最小/最大宽度与碰撞定位属于组件/调用合同，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / border / overlay / danger` 等旧 alias。

## 6. 验收

- [ ] Figma 校准 Dropdown Card = 短文案参考宽 140px / 五项参考高 177px / 4px padding / 16px radius / 0.5px inside stroke；
- [ ] Item = 32px min-height / 6px 12px padding / 12px radius；
- [ ] 分别选中最长与最短选项，核对单行、勾选占位、视口避让和极长文案的全文访问。
- [ ] Current Item 使用 Check + selected state，不只靠颜色；
- [ ] Overlay 与 Trigger 约 4px side offset，并执行 viewport collision / flip；
- [ ] Escape 关闭后焦点回到 Trigger。
