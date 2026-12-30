---
component_id: foundation-calendar
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Calendar / 日期选择

> Normative：2026-12-10 Figma GAP Design Kit 核查。源节点 [394:2748 日期元素](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=394-2748)、[484:235 选日期](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=484-235)。

## 1. 定位与边界

基础日期选择 Primitive，负责年/月导航、日期格、单日/范围选择、键盘焦点与 disabled 状态；不等于业务日历 Page Mode。事件、排班、时区、有效范围与提交语义由业务 Owner 明确。不得把旧通用 14px 日期字、R12 日期格、4px 网格间距或 bg.3 Hover 套入本组件。

## 2. 日期元素 / 394:2748

正式八个 Variant，均为 **24×24px、R8、2px Padding、无可见 Stroke**，日期文字 12/20px，20×20px 文本盒；导航图标 16×16px。主题色标和高光唯一来源为 [交互表面](../../../06-基础通用规范/07-交互表面/交互表面.md)。

| 节点 | 状态 | Surface | 前景 | 高光 |
|---|---|---|---|---|
| 394:2935 | 非本月 | default 4% | 文字提示 VariableID:15:188（Light #B9B8B6） | 有 |
| 394:2747 | 默认日期 | default 4% | 主文字 | 有 |
| 394:2746 | 移入日期 | hover 8% | Primary | 有 |
| 394:2745 | 点击日期 | pressed 12% | Primary | 无 |
| 394:2749 | 选中日期 | Primary #0063C8 实色 | 容器色/1 VariableID:11:91，随主题解析 | 无 |
| 401:679 | 默认切换月 | default 4% | 中性图标 | 有 |
| 401:681 | 移入切换月 | hover 8% | 蓝色图标 | 有 |
| 401:683 | 点击切换 | pressed 12% | 蓝色图标 | 无 |

七个可见单色填充均绑定对应共享色标；不得绘制默认描边、把选中等同 Pressed 或复用分页 15% 选中描边。选中日期数字复用容器色/1，浅色为白色，深色为深灰色。指针移入已选日期时维持实色底和选中前景，焦点轮廓独立。组件集 360×66/R5/紫色框为编辑器展示，不进入运行时。正式图标按仓库 Lucide 规则使用 chevron-left/right 与 chevrons-left/right；源示例名称“切换月”与末态“切换”不一致，不据此新建业务类型。

## 3. 单日选择 / 401:717

- 原始画板 **230×290px、R16、1px INSIDE 深线条、内容卡片主题色、无额外投影**；四周 Padding 12px，含边框后有效内容宽 204px。
- 7 列日期格，6px 行列间距：7×24+6×6=204px；源画板 42 格（6 周）。日期与月份由真实日历计算，不复用示例年份、月份、日期。
- Header 24px，左侧上一年/上一月，中央年份、月份文字 14/20px，右侧下一月/下一年；左右各组参考宽 50px，两个 24px 导航控件间距 2px。
- 星期行 16px，文字 12/16px；示例从周日开始。按真实业务指定周起始日；默认可复用源示例周日顺序。
- 底部「今天」复用 32px Secondary Button，参考宽 204px；调用真实当日日期，不复制画板日期。源没有证明其提交后关闭行为。
- 源单日面板无根级 Prototype Reaction；日期元素仅有局部状态 CHANGE_TO，不证明月份切换或业务提交已接线。

## 4. 日期范围 / 484:236

- 原始画板 **458×336px、R16、内容卡片色、1px INSIDE 深线条**；12px 四边 Padding，两个 204px 列之间 Gap 24px。
- 两列各含「开始日期」/「结束日期」标题（20px 高）、独立月份导航、星期、42 格日期与 32px「今天」按钮。源列高 310px，内部 GRID 7列×10行、6px 间距；样例日期实例实际被拉至约 25.6px 高，非基础元素的正式24px高度替代。保留该源几何差异，运行时不要以固定 336px 裁切内容；本地日期元素24px基准与范围面板拉伸存在待确认 Gap。
- 起止端点复用选中实蓝日期；区间内部源实例实际复用 394:2746 Hover（8% 单色填充、Primary 字、高光），两列样例分别 18、12 个此类实例。运行时必须使用真实 inRange 状态决定持续呈现，不把鼠标 Hover 当已选范围；不自行生成连续背景带或新增 Figma Variant。
- 窄视口可降为单列或顺序选择两个端点，保持日期导航、起止语义和实际选择可达；此为运行时适配建议，不宣称源已有对应画板。

## 5. 运行时状态 / 无障碍 / Gap

- 受控 selectedDate 或 startDate/endDate 与 displayedMonth 独立；日期限制、非本月是否可选、结束早于开始的校验及 Apply/Close 策略由业务明确；禁用必须语义禁用。
- Focus-visible、Today、Disabled 与选中独立，支持键盘导航、Enter/Space、Escape 及关闭后回焦；不要把原型的 CHANGE_TO 当成真实日期值。
- 源尚未给出独立 Today/Disabled/Focus/Range-middle Variant、范围确认/取消策略、宿主触发器及完整 Dark/窄屏画板。缺失状态登记 Spec Gap；不得将运行时建议称为已确认 Figma 设计。
- 与页面级 CALENDAR 分离，禁止将本面板 24px 日期格、6px Gap 或面板宽高覆盖业务日历事件网格。

## 6. 视觉参考（Informative）

- [日期元素源图](../../../references/visual-assets/foundation/date-elements/source.png)
- [单日与范围选择源图](../../../references/visual-assets/foundation/date-picker/source.png)

源图仅校准，主题、状态、宿主背景及真实交互仍需单独验收。
