---
component_id: application-detail-drawer
system_layer: application-module
category: application-overlays
spec_version: v2.0.0-draft
---

# 业务详情抽屉 / ApplicationDetailDrawer

> 以 full-height side Drawer 承载 DETAIL 业务能力；与独立详情页默认复用同一业务详情 Body。

## 1. 标准结构

```text
ApplicationDetailDrawer
├─ Header (fixed)
├─ Content (independent vertical scroll)
│  └─ ApplicationRecordDetailBody
└─ Bottom Actions (fixed, conditional)
```

没有真实 Bottom Actions 时 Footer 整体不渲染、不留占位。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle section | `color.neutral.bg.3` | #F5F4F1 |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Focus / Primary action | `color.primary` | #0071E3 |
| Content padding | `space.4` | 16px |
| Compact padding | `space.3` | 12px |
| Action gap | `space.2` | 8px |
| Full-height Drawer radius | `radius.0` | 0px |

## 3. Local Geometry

```text
design width = 960–1280px
height         = 100% available viewport height
edge-attached  = right
border-radius  = 0px
header         = fixed within drawer
content        = independent vertical scroll owner
bottom actions = fixed within drawer when actions exist
```

960–1280px 是 ApplicationDetailDrawer Owner 的业务设计宽度范围，不进入 Foundation Token。

实际宽度必须满足：

```text
actual width <= min(chosen design width, viewport width - 64px) (desktop)
compact: preserve safe viewport gutter
```

Standard viewport gutter = 16px；Compact = 8px。

## 4. 内容复用

Drawer 与独立详情默认共享：字段定义、分区结构、权限、业务动作、Loading / Empty / Error / Partial Failure，以及记录刷新逻辑。

Drawer 使用“关闭”，独立详情使用“返回”。需要深链接、长时停留、复杂编辑或跨区域操作时优先使用独立详情。

## 5. 来源状态恢复

关闭/返回后恢复可兼容的：

```text
Business View
Search / Filters / Sort
Pagination semantics
Page Mode
Current object / Locator
Selection (when valid)
Scroll position
```

Drawer 本身不得修改来源页 Page Mode。

## 6. Action / Mutation

- Bottom Actions 只承载当前对象真实动作；
- 危险动作有确认；
- Mutation 处理中防止重复提交；
- 失败时保留用户输入和当前对象上下文；
- 成功后的 Close / Stay / Navigate 由业务 Owner 明确。

## 7. 专用精简例外

只有信息区块多、字段多、操作流差异明显或性能要求特殊时，允许精简 Drawer Body。精简版本不能成为第二套完整业务事实源。

## 8. A11y / Responsive

- Drawer 使用 dialog 等价语义并拥有可访问标题；
- 打开后焦点进入 Drawer；
- 关闭后焦点返回来源 Trigger / Row；
- Escape / Mask Close 是否启用按业务风险明确；
- Content 支持键盘滚动；
- 200% zoom 下 Header / Bottom Actions 不遮挡核心内容；
- 1024px 下宽度受 viewport gutter 约束；
- Full-height 形态保持 0px Radius，不因为 Compact 恢复圆角。

## 9. 禁止事项

- 禁止把 Dialog / Popover 的 20px Radius 用到 full-height Drawer；
- 禁止使用废弃全局 Drawer width Token；
- 禁止消费 `--application-* / --ui-*`；
- 禁止复制完整独立详情形成双事实源；
- 禁止 Drawer 改变来源 Page Mode / Query；
- 禁止 Fixed Footer 遮挡正文。

## 10. 验收

- [ ] Width chosen within 960–1280px on sufficient desktop viewport; otherwise adapt to safe viewport width；
- [ ] Height = full-height；
- [ ] Radius = 0px；
- [ ] Header / Footer 固定时 Content 是独立 Scroll Owner；
- [ ] 无动作时 Footer 不占位；
- [ ] 关闭后来源状态与焦点可恢复；
- [ ] 1024×576 / 200% zoom 可访问。

---

## 详情抽屉宽度修订（2026-10）

- 业务详情抽屉采用右侧附着、全视口可用高度的 Drawer；**桌面设计宽度范围为 960–1280px**，由对象信息复杂度、变体及业务 Owner 选择具体宽度；不得继续使用旧版 680px 作为默认生成宽度。
- 响应式实际宽度必须受 `max-width: calc(100vw - 64px)` 或等价视口安全约束限制；当 viewport 不足以满足 960px 时优先保证内容可访问，不强行导致溢出。保持独立滚动、全高与 0px radius。
- 采用项目 `ApplicationDetailDrawer` 的结构变体：标准 Head / Body / conditional Footer；对 `supervision-approval` + `headerMode='actions-only'`，操作栏浮于右上，Body 可覆盖全容器行区域，不要强制插入重复标题栏。详情字段、事实摘要与业务 Tabs 属于同一详情 Body。
- 项目当前组件以 `--application-drawer-width` 配合 viewport max-width 控制尺寸；本规范保留 **960–1280px 的业务设计宽度合同**，不要求生成器直接消费项目 CSS 变量，也不把变量转为 Foundation Token。
- 新建操作继续使用居中 Dialog（680–1280px），不可与右侧详情 Drawer 混淆。

