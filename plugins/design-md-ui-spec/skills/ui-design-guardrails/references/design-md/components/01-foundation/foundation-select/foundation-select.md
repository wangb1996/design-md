---
component_id: foundation-select
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Select / 选择器

## 1. 定位

基础单选下拉 Primitive，负责 Trigger、展开列表、选项选择、键盘导航与基础状态。业务选项来源、筛选规则和提交逻辑由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Panel Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder | Figma Owner-local | #B9B8B6 |
| Disabled text | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus / checked cue | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #E11919 |
| Trigger radius | `radius.12` | 12px |
| Panel radius | `radius.16` | 16px |
| Item radius | `radius.12` | 12px |
| Group / item gap | local geometry | 2px |

## 3. Size Variants

当前基础 Select Trigger 登记两种尺寸：

| `size` | Height | 用途 |
| --- | ---: | --- |
| `default` | 32px | 常规表单 Select，不包括 QueryToolbar 的 Inline Quick Filter Trigger |
| `sm` | 28px | 紧凑工具区 |

共同规则：

```text
trigger padding-left  = 10px
trigger padding-right = 10px
trigger radius        = 12px
chevron iconId        = chevron-down
chevron box           = 16 × 16px
chevron path @ 16px   = M4 6L8 10L12 6
chevron stroke        = 1.333px / round cap / round join
```

尺寸变体只改变控件高度，不改变 Select 的状态语义。

Chevron 必须复用正式 Lucide `chevron-down`。禁止使用浏览器默认箭头、Unicode 字符（如 `▼ / ▾ / ˅`）、CSS border 三角形或项目自绘近似图形；Trigger 必须为文字预留 16px Icon Box 与既定间距，不能让箭头贴到控件最右边。Figma `2015:386` 的展开态仍保持 `chevron-down` 朝下，不通过旋转箭头表达 open；open 由展开层、`aria-expanded` 与 Focus / Active 状态表达。

## 4. Panel / Option Geometry

```text
panel radius     = 16px
panel padding    = 4px
item gap         = 2px
base item radius = 12px
item padding     = 6px 10px
check / cascade indicator = 16px, inline-end (or checkbox slot)
```

Figma `89:3720 / 选项卡-原子`：Item 高 32px、圆角 12px、左右 Padding 10px、上下 Padding 6px、Gap 4px。Default 透明背景；Hover 为 `#1F1E1A` 6% 背景；Selected 为 `#0071E3` 6% 背景 + Primary 文字和 16px Check / Checkbox / Cascade Indicator。单选、多选与级联 yes/no 具有独立变体，不能把级联箭头当成单选对勾。

Figma `89:3754 / 选项卡常规` 的四种菜单组合使用 16px 圆角、4px Popup Padding、2px Item Gap；140px 为示例宽度而非统一强制宽度。Selected 必须有 ARIA/checked 语义。
### 4.1 GAP Design Kit Trigger 校准（2026-11-23）

Figma `39:2309 / 表单选择` 中当前 320×32px Trigger 的左右 Padding 均为 10px、图文 Gap 4px，Radius 12px，Chevron 16px；Default 白色 + `#DBD9CE` Border；Hover / Active 使用 Primary Border；Pressed 使用 `#FAF9F7` 背景与 Primary Border；Disabled 使用 `#FAF9F7` 背景及 Neutral Border；Invalid 使用 `#E11919` Border 和可访问的错误文案。已选择为默认白色背景与 `#1F1E1A` 文本。

Active / Open 与真正已选值分别受控；Focus Ring、选项键盘导航、Popover 与选择结果仍按各自语义独立管理。

## 5. States

`default / hover / open / focus-visible / disabled / invalid / highlighted-option / selected-option`

- Trigger 与展开 Panel 使用不同圆角层级；
- Focus-visible 为 1px Primary Border + 2px outside `#0071E3` at 15% Ring（Figma `89:3600`），不改变控件布局；
- Selected Option 通过 Check Indicator + selected/checked state 表达，不只依赖颜色；
- Disabled 降低可见强度并阻止交互；
- Invalid 使用 `color.danger (#E11919)` 并提供文本或可访问错误描述。

## 6. Keyboard / A11y

- Trigger 可用 Enter / Space / Arrow 打开；
- Option 使用标准上下键导航；
- Enter / Space 确认当前选项；
- Escape 关闭并返回 Trigger；
- Trigger 暴露 open state；
- 当前选项通过 selected / checked 语义暴露；
- 200% zoom 下 Trigger、Panel 和选项仍可访问。

## 7. Boundary

- Select 不持有业务数据请求、权限、筛选提交或字段级业务规则；
- 下拉 Panel 属于本组件 Overlay，不由页面重复实现；
- 只有高级筛选弹窗**内部表单字段**可以复用普通 Select；QueryToolbar 直接展示的 Quick Filter Trigger 必须采用 `ApplicationFilterMenu`（Figma `39:2328 / 快捷筛选`），其单色填充/高光/展开方向与本 Foundation Select 不同；
- 页面不得覆盖第二套 Trigger Focus 视觉；
- 组件规范只引用当前 Foundation Token，不依赖历史颜色别名。

## 8. 验收

- [ ] Default Trigger = 32px，Small Trigger = 28px；
- [ ] Trigger Radius = 12px，Panel Radius = 16px；
- [ ] Chevron 使用 16×16px Lucide `chevron-down`，无浏览器原生箭头或 CSS 三角形；
- [ ] Panel Padding = 4px / Item Gap = 2px；
- [ ] Focus-visible 使用 1px Primary Border + 2px outside Primary 15% Ring；
- [ ] Selected 通过 Check / selected state 表达；
- [ ] Selected Option = 6% Primary Surface + Check/Checkbox/Cascade Indicator；
- [ ] Escape 后焦点恢复；
- [ ] 不依赖外部实现。


## GAP 2026-11-24 选择控件与筛选 Trigger 分界

Figma `89:3587 / 表单-选择` 的 Default、Hover、Active 和 Disabled 仍使用普通主题内容 Surface 与 Border，没有采用 `按钮背景/*` 单色填充；它的键盘 Focus Ring、菜单和受控选择行为继续由本 Foundation Owner 持有。Figma `39:2328 / 快捷筛选`（旧名称“筛选/选择”）是 ApplicationFilterMenu 的专用 Trigger，采用共享单色填充与高光，不应被误当作所有 Select 的新全局皮肤。Menu Item 的 Selected 6% Primary 轻底色由 Option/Combobox Owner 保持，不受 Trigger 单色填充影响。


### GAP 2026-11-24 入口选择规则

`controlType=select` 使用本 Foundation Select；`dataControl=inline-quick-filter` 强制使用 `ApplicationFilterMenu / 快捷筛选`。本文件里历史“展开态箭头不变”的描述只适用于普通 Select，不能覆盖快捷筛选的 `Chevron Up`。通过 FilterMenu 的公共 API 组合正式菜单，不把普通 Select 的纯色 Trigger 替换成按钮单色填充。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：foundation/select-options](../../../references/visual-assets/foundation/select-options/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。源组件集编辑器边界不属于运行时描边。
