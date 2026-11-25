---
component_id: search-field
system_layer: application-atomic
category: entry-components
spec_version: v2.0.0-draft
---

# 搜索框 / SearchField

## 1. 定位

SearchField 是普通文本检索的共享紧凑输入外壳，统一搜索图标、输入框、可访问名称、尺寸、圆角和 Focus 反馈。上层 Module / Page 只负责搜索作用域、提交时机和查询数据。

---

## 2. Anatomy

```text
SearchField
├─ Search Icon / InputGroup Addon
├─ Input
└─ Clear Action (conditional)
```

`Clear Action` 仅在有值且产品允许清除时渲染；不存在时不留占位。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder | Figma Owner-local | #B9B8B6 |
| Muted | `color.neutral.fg.2` | #696865 |
| Focus / input content | Shared gradient Default 4/6% (Focus Ring separate) | Theme-aware surface |
| Default / Hover surface and highlight | `06-基础通用规范/07-交互表面/交互表面.md` | Default 4/6% + highlight; Hover 8/10% + highlight |
| Focus accent | `color.primary` | #0071E3 |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Input/Icon layout | Owner-local arrangement | 24px icon area + flexible text field in 240px desktop reference |
| Internal gap | `space.1` | 4px |
| Radius | `radius.12` | 12px |

SearchField 已接入 **双端主题渐变**：Default 为共享 4/6% 渐变、Hover 为 8/10% 渐变；两态引用 Figma `按钮高光`。Focus / Has Value 在当前 Figma 中为 Default 渐变且没有高光，外侧 Focus Ring 独立绘制。**仅标准 Input / Select 继续使用纯色表面**，不能把 SearchField 的渐变推送给通用输入框。

---

## 4. Local Geometry

```text
min-height            = 32px
input height          = 32px
search icon           = 16px
clear action hit box  = 24px
border                = DEFAULT / HOVER hidden; FOCUS / FIGMA HAS VALUE 1px INSIDE Primary
focus ring            = 2px outside / #0071E3 at 15% opacity
radius                = 12px
transition            = 160ms color/background/shadow
```

只保留一个紧凑工作栏形态，不提供 expandable / collapsed / large 等未登记 Variant。

Figma `2015:386 / 2015:480 / 2015:562` 的台账工具栏使用 240×32px 作为桌面比例校准；新版 GAP Design Kit (`39:2199`) 外壳为 12px 圆角、1px INSIDE Stroke 元数据**默认 `visible=false`**、共享 Default 4/6% 渐变 Surface 与高光；Search Icon 为 16px，内部内容间距为 4px。240px 不是跨页面固定宽度；运行时由 QueryToolbar 在可用宽度内 flex / wrap，但高度、圆角、图标与 Focus 合同不变。

旧 GAP 平台参照图中的图层名登记了完整搜索范围“平台编号、外部单号、往来对象或摘要”，可见 Placeholder 则为紧凑的“搜索编号、外部单号、对方…”。宿主必须将完整范围提供给 accessible name / description 或附近帮助文字，不把截断 Placeholder 当作唯一语义来源。

---

## 5. States

```text
default
hover
focus-within
disabled
has-value
```

### Default

- 外壳为 Theme-aware **Default 4/6% 双端渐变 + 按钮高光**，Figma `39:2198` 的 1px INSIDE Stroke **隐藏**（虽然 Token 记录了 Light `#DBD9CE` / Dark `#423F46`）；所以不绘制可见 Border；Placeholder 使用对应主题弱文字色；
- 搜索图标 16px；可见输入文本的内边距由 SearchField 自己安排，不覆盖基础 Input；
- 输入文字 14 / 20px。

### Hover

- Surface 改为共享 **Hover 8/10% 渐变 + 按钮高光**，Figma `39:2200` 即使 Stroke Token 已指向 Primary `#0071E3`，其 `visible=false`，**不显示蓝色 Hover Border**；
- 不改变布局、Radius 或控件高度。

### Focus-within

- Border 切换为 `color.primary (#0071E3)`；
- Background 使用共享 **Default 4/6% 双端渐变、无按钮高光**；Figma `39:2207` 聚焦节点确实有该渐变，但 `effectStyleId` 为空；
- 增加 2px outside、15% 透明 `#0071E3` Ring（Figma `39:2207`），不再使用旧 3px Ring；
- Input 本身清除浏览器/框架额外 outline 与 ring，避免双重焦点框。

这取代旧的“Focus 只切换 Border、不允许 Ring”合同。

### Disabled

- 保留 SearchField 结构；
- 不允许提交；
- 文字/图标使用弱化中性色；
- Disabled 仍必须可被辅助技术识别。

---

## 6. 交互合同

- 支持受控或非受控 value；
- 输入变化只更新输入值；
- SearchField 不决定“实时搜索还是提交搜索”；
- 页面标准查询默认由所属 Query Module 在 Enter 或明确搜索动作时提交；
- Clear Action 只负责清空输入并向上层回传清除语义；
- SearchField 不保存业务 Filter 状态。
- `value/has-value` 与 `focused` 是两条独立状态轴，键盘焦点 Ring **只在真正 Focus** 时显示。Figma `39:2218 / 已输入` 示例保留了 Ring，不能据此推断失焦且有值时也应有 Ring；真实实现失焦后保留值与默认渐变，但移除焦点框。该设计缺失的 `has-value + blur` 组合登记为待补视觉样例；

Figma `2015:386 / 2015:480 / 2015:562` 是静态视觉状态，未证明 Enter、逐字、失焦或搜索图标中的哪一种提交机制，也未展示 has-value / Clear 状态。这些交互继续由 Query Module / Page Owner 按上述合同明确，不标记为 Figma 已验证。

---

## 7. 使用边界

- 普通文本搜索复用 SearchField，不复制第二套搜索输入外壳；
- 上层 Module 可以控制宽度、flex 和摆放位置，但不得重新设计 SearchField 的 Surface、Border、Radius 或 Focus；
- SearchField 不承载筛选、排序、Page Mode 或 Business View；
- 上层可以通过正式语义 Token 映射 SearchField 的 accent / surface / text，但不得回写第二套 Geometry；
- 不依赖已删除的历史颜色 Token ID；

---

## 8. 响应式与 A11y

- Compact 下仍保持 32px 高度和 14px Body；
- 宽度由父容器约束，Input 使用 `min-width: 0`；
- 200% zoom 下输入、清除按钮和 Focus Ring 可识别；
- 必须有可访问名称，可由可见 Label 或 `aria-label` 提供；
- Search Icon 为装饰时使用 `aria-hidden="true"`；
- 清除按钮必须保持自己的键盘 Focus 可见性。

---

## 9. 验收

- [ ] min-height / input height = 32px；
- [ ] 台账桌面参考宽度 = 240px，运行时允许 flex / wrap；
- [ ] Radius = 12px；
- [ ] Body = 14 / 20px；
- [ ] Default 为共享 Theme 渐变 4/6% + 高光；Stroke 存在但 `visible=false`，**无可见 1px 中性 Border**；
- [ ] Hover 为共享 8/10% 渐变 + 高光；`stroke.visible=false`，**无可见 Primary Border**；
- [ ] 真正 Focus 为 4/6% 渐变（无高光） + 外侧 Primary Ring；有值不自动等于焦点；
- [ ] Focus = Primary Border + Default 渐变（无高光） + 2px outside `#0071E3` at 15% Ring；
- [ ] Input 不绘制第二个 outline / ring；
- [ ] Clear Action 有独立可访问名称与键盘焦点反馈；
- [ ] 不存在历史颜色 Token 引用；
- [ ] 不需要外部源码才能确定组件。


## GAP Design Kit 当前视觉来源（2026-11-23）

2026-11-24 最新根节点复核：`39:2199 / 搜索` 四态均为 240×32px、12px Radius。Default `39:2198` 与 Hover `39:2200` 的 Stroke **隐藏**，二者使用共享双色标/高光；Active `39:2207` / Has Value `39:2218` 的 Stroke **可见、1px INSIDE Primary**，并带 2px OUTSIDE Primary 15% Ring、**无高光**。Root 的 Focus Ring 由内层 `Rectangle 1` 表示。Figma `2015:386` 旧参考只能保留业务文本/查询布局，不能覆盖当前组件颜色。真实状态轴不将 Has Value 和 Focus 混为一个 Boolean。


### 2026-11-24 SearchField 精确可见层级（Normative）

```text
default (39:2198) : gradient(default) + highlight; stroke.hidden; no ring
hover   (39:2200) : gradient(hover)   + highlight; stroke.hidden; no ring
focused (39:2207) : gradient(default) + NO highlight; INSIDE 1px Primary stroke + OUTSIDE 2px Primary/15% ring
hasValue(39:2218) : Figma picture = focused appearance; runtime hasValue&&!focused keeps text but removes focus-only stroke/ring
```

内部 Search Icon 容器参考 `24×28px`、Icon 为 `16px`，整框参考 `240×32px`、圆角 12px、内容 Gap 4px、正文 14/20px。**边框和渐变是两条独立绘制轴**，根节点的 `strokes[0].color` 不等于其 `visible=true`。Figma 已输入截图包含 Focus 装饰，但 `hasValue` 本身不是聚焦；真正失焦后的控件必须移除蓝色 Ring。页面宿主不得叠加自己的通用 Input Border/Shadow 产生双重轮廓。


## 视觉参考资源（Informative / 2026-11-25）

- [Figma 源 PNG：application-atomic/search-field](../../../references/visual-assets/application-atomic/search-field/source.png)

生成及验收时按视觉参考索引选择匹配状态、主题和宿主背景；图片不覆盖本 Owner 的 Normative 数值、结构与运行时交互。源组件集编辑器边界不属于运行时描边。
