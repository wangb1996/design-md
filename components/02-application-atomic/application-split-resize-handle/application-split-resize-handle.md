---
component_id: application-split-resize-handle
system_layer: application-atomic
category: application-lists
spec_version: v2.0.0-draft
---

# 拖动组件 / ApplicationSplitResizeHandle

## 宿主与边界

保留组件 ID。2026-12-25 用户确认复用，热区中心对齐宿主边界，绝对定位，不占布局宽度。应用中动态更新受控区域的可用范围，窄屏无调节余量时收起手柄和焦点。每个手柄指向实际受控区域。拖动期间 Esc 仅取消调宽，释放指针不触发遮罩关闭。宿主卸载时释放捕获与监听。

| 宿主 | Figma 实例 | 装配 |
|---|---|---|
| 分栏 | 584:3434 内 | 左右栏交界，沿用分栏规则 |
| [详情](../../03-application-module/application-detail-drawer/application-detail-drawer.md) | 631:12577 | 左边缘通高，右端固定 |
| [普通弹窗](../../01-foundation/foundation-dialog/foundation-dialog.md) | 631:12581、631:12585 | 内容区左右各一个，关于中心对称 |
| [平台侧栏](../../03-application-module/global-sidebar/global-sidebar.md) | 631:12589、631:12596 | 展开和收起均在右边缘通高 |

不同宿主分别管理尺寸与复位。平台两档切换，其余按对应范围调节。下文左栏指分栏场景。


[框架结构 · GAP Design Kit 584:2767](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=584-2767) · [三态参考图](../../../references/visual-assets/application-atomic/application-split-resize-handle/source.png)

## 用途和结构

在可调宽的横向 SPLIT 中，由分栏宿主在左右栏交界处叠放一个纵向分隔控件，覆盖两栏各半个热区。宿主提供左栏 ID、当前宽度、最小和最大宽度及恢复默认动作。宽度上下限与持久化由布局管理。本组件不承载业务内容。

```text
separator（垂直、可聚焦、可访问名称、指向左栏）
├─ 轨道（通高、装饰）
└─ 把手（绝对居中、装饰）
```

- 样本根节点 12×333px，透明。命中宽 12px，实际高度随分栏内容区拉伸。轨道中心与栏界重合，线宽 0.5px。没有额外列宽、间隙或侧栏边框。
- 把手 6×20px，圆角 16px，内描边 0.5px。以中心对齐，样本左上坐标 (3,157)，中心比根节点中心低 0.5px。尺寸包含描边。子层不拦截指针。
- 用实际绘制尺寸校验细线，防止低像素密度下消失或被整像素边框加粗。不得把 333px 当作运行时固定高度。

## 状态与变量

属性「状态」默认值为「默认」。以下名称在应用变量「主色中性色」下解析，主题值见[主题适配](../../../06-基础通用规范/06-主题适配/主题适配.md#拖动组件的主题绑定)。

| 状态及节点 | 轨道 | 把手填充 | 把手内描边 |
|---|---|---|---|
| 默认 584:2766 | 线条浅 | 内容卡片 | 线条深 |
| 移入 584:2768 | 纵向渐变 | 内容卡片 | 主色 |
| 点击 584:2775 | 纵向渐变 | 主色中性色/禁用 | 主色 |

渐变从上到下为主色背景（0%）→ 主色（50%）→ 主色背景（100%）。点击态是按住期间的反馈。「禁用」仅为填充变量名，组件仍可操作。

## 原型连线与运行时行为

Figma 四条 CHANGE_TO 连线均为 INSTANT，延时为零。MOUSE_ENTER 从默认进入移入，MOUSE_LEAVE 从移入回到默认，MOUSE_DOWN 从移入进入点击，MOUSE_UP 从点击回到移入。释放后若指针在热区外，按移出处理。单击不切换持久选中态。

运行时补充以下调宽和无障碍行为，区别于设计稿中四条状态连线。

- 命中区使用 col-resize 光标。主指针按下后捕获指针并持续显示点击态，拖出热区仍可调节。只在实际移动时显示独立的宽度读数，禁止改变栏宽分配。释放时提交，Escape、pointercancel、失去捕获或窗口失焦时回滚并移除读数。
- 使用 role="separator"、tabindex="0"、aria-orientation="vertical"、aria-controls 和可访问名称。同步 aria-valuemin、aria-valuemax、aria-valuenow。键盘焦点清晰可见，方向键微调、Shift 加速、Home/End 到界、Enter 或双击复位。
- 上下布局隐藏控件并移出焦点序列。分栏实例离开 SPLIT 时卸载。调宽不重置数据、选择、页码和滚动位置。

## 验收

- [ ] 浅深主题逐态核对热区、轨道、把手、渐变端点和中心色。验证按住越界与释放、取消、焦点、复位。
- [ ] 栏宽总和等于宿主可用宽度，无重复分隔线。收窄、放宽和切回列表时检查控件及焦点状态。
