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
| Placeholder / disabled | `color.neutral.fg.2` | #696865 |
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
| `default` | 32px | 常规表单与筛选 |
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
panel padding    = 2px
item gap         = 2px
base item radius = 12px
item padding     = 4px 32px 4px 6px
check indicator  = 16px, right 8px
```

基础 Primitive 的 highlighted / checked 状态不强制绘制整块矩形选中底色：

- highlighted 通过文字强调、焦点状态或上层语义组合表达；
- checked 默认保持透明背景，并显示 Check Indicator；
- 组件中心的 FilterMenu 示例可以由上层 Overlay Owner 增加中性 Hover 面，但不能反向改变基础 Select 合同。

### 4.1 GAP Design Kit Trigger 校准（2026-11-23）

Figma `39:2309 / 表单选择` 中当前 320×32px Trigger 的左右 Padding 均为 10px、图文 Gap 4px，Radius 12px，Chevron 16px；Default 白色 + `#DBD9CE` Border；Hover / Active 使用 Primary Border；Pressed 使用 `#FAF9F7` 背景与 Primary Border；Disabled 使用 `#FAF9F7` 背景及 Neutral Border；Invalid 使用 `#E11919` Border 和可访问的错误文案。已选择为默认白色背景与 `#1F1E1A` 文本。

该 Figma 控件的 Active / Open 视觉不自动改变已登记的 Option Panel 交互逻辑，Panel 仍遵循本 Owner 对选中、键盘和 Overlay 的合同。

## 5. States

`default / hover / open / focus-visible / disabled / invalid / highlighted-option / selected-option`

- Trigger 与展开 Panel 使用不同圆角层级；
- Focus-visible 将现有 Trigger Border 切换为 `color.primary (#0071E3)`；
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
- FilterMenu / QueryToolbar 可组合 Select，但其菜单宽度、业务 Hover 与筛选提交由上层 Owner 持有；
- 页面不得覆盖第二套 Trigger Focus 视觉；
- 组件规范只引用当前 Foundation Token，不依赖历史颜色别名。

## 8. 验收

- [ ] Default Trigger = 32px，Small Trigger = 28px；
- [ ] Trigger Radius = 12px，Panel Radius = 16px；
- [ ] Chevron 使用 16×16px Lucide `chevron-down`，无浏览器原生箭头或 CSS 三角形；
- [ ] Panel Padding / Item Gap = 2px；
- [ ] Focus-visible 只切换基础 Border；
- [ ] Selected 通过 Check / selected state 表达；
- [ ] Base Primitive 不依赖矩形 selected fill；
- [ ] Escape 后焦点恢复；
- [ ] 不依赖外部实现。
