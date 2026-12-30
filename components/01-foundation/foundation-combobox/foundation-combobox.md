---
component_id: foundation-combobox
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Combobox / 组合框

## 1. 定位

基础可搜索选择 Primitive，组合输入、候选列表、键盘导航、清除动作与选中状态。它负责通用选择交互，不持有业务搜索接口、权限或提交逻辑。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Panel Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder / disabled | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus / selected cue | `color.primary` | #0063C8 |
| Invalid | `color.danger` | #E11919 |
| Field / chips radius | `radius.12` | 12px |
| Panel radius | `radius.16` | 16px |
| Chip radius | `radius.4` | 4px |

## 3. Anatomy

```text
Combobox
├─ Input Group
│  ├─ Input
│  └─ Inline-end Addon
│     ├─ Trigger Chevron (optional)
│     └─ Clear Action (optional)
└─ Popup
   ├─ Optional Search/Input Group
   └─ List
      ├─ Group / Label (optional)
      ├─ Item*
      │  └─ Check Indicator
      └─ Empty / Separator (optional)
```

多选场景可以使用 Chips 容器，但不改变 Combobox 的搜索与候选列表语义。

## 4. Local Geometry

```text
field / chips min-height = 32px
field / chips radius     = 12px
field horizontal padding = 10px
popup radius             = 16px
popup padding            = 4px
popup side offset        = 6px
list / group gap         = 2px
item radius              = 12px
item padding             = 6px 10px
indicator                = 16px inline-end or checkbox slot
chip radius              = 4px
trigger chevron iconId   = chevron-down
trigger chevron box      = 16 × 16px
```

Trigger / Clear 的图标按钮位于 InputGroup inline-end，不另外扩大输入框外壳。

Trigger Chevron 存在时必须使用正式 Lucide `chevron-down`（16×16px；16px 坐标下 `M4 6L8 10L12 6`），不得使用浏览器箭头、字符或 CSS 三角形。展开态保持向下，open 由 Popup 与 `aria-expanded` 表达；Clear 与 Chevron 同时存在时必须分别保留可点击 / 惰性区域，不得重叠。

## 5. States

`default / typing / open / highlighted / selected / focus-visible / disabled / invalid / empty`

- 输入 Focus 与候选项 Highlighted 必须可区分；
- Base Item Highlighted = neutral `#1F1E1A` at 6% 背景；Selected = Primary `#0063C8` at 6% 背景及 Check/Checkbox/级联状态；选择仍用 ARIA 状态表达；
- Selected 必须提供 Check Indicator 或等价结构语义，不只依赖颜色；
- Clear Action 仅在有可清除值且产品允许时显示；
- Invalid 使用 `color.danger (#E11919)`，并配合可访问错误说明；
- Empty 发生在 Popup 内，不伪造候选项。

### 5.1 选项项几何来源

Figma `89:3720 / 选项卡-原子` 和 `89:3754 / 选项卡常规` 的普通选项高度为 32px、Radius 12px、左右 Padding 10px、上下 Padding 6px、内部 Gap 4px；菜单卡片 Radius 16px、Padding 4px、Item Gap 2px。Combobox 只在自身复用该选项列表时采用此视觉，不强制 SearchField 等其它弹层照搬。

## 6. Chips

多选 Chips：

- Chips 容器 min-height = 32px、radius = 12px；
- Chip 使用 12px 文字、medium 字重与 `radius.4 (4px)`；
- Remove Action 使用正式 Icon Button 语义；
- Disabled Chip 不可删除；
- Chips 只表达已选值，不取代 Popup 中的 selected / checked 状态。

## 7. Keyboard / A11y

- 输入、Trigger、Clear 和 Popup 使用标准 Combobox 语义；
- Arrow 导航候选项，Enter 确认，Escape 关闭；
- Check Indicator 不作为唯一 accessible name；
- Clear Action 有明确名称；
- Popup 关闭后 Focus 保持在当前 Combobox 工作流中；
- 200% zoom 下输入、Popup、候选项与 Chips 均可访问。

## 8. Boundary

- Combobox 不持有业务远程查询、权限、提交或字段校验规则；
- 候选数据加载策略由调用方持有；
- 业务页面不得复制第二套 Popup / Item 视觉；
- 组件规范只引用当前 Foundation Token，不依赖历史颜色别名。

## 9. 验收

- [ ] Field / Chips min-height = 32px；
- [ ] Field radius = 12px，Popup radius = 16px；
- [ ] Popup padding = 4px / List gap = 2px；
- [ ] Trigger / Clear 属于 InputGroup inline-end；
- [ ] Trigger Chevron 使用 16×16px Lucide `chevron-down`，无重复原生箭头；
- [ ] Selected 有 Check / checked state；
- [ ] Base Item Selected 使用 Primary 6% 填充并保留 Check/Checkbox/级联指示；
- [ ] Empty / Disabled / Invalid 均有明确语义。
