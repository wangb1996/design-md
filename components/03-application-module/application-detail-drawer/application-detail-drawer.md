---
component_id: application-detail-drawer
system_layer: application-module
category: application-overlays
spec_version: v2.0.0-draft
---

# 业务详情抽屉 / ApplicationDetailDrawer

> 以右侧附着、全高 Drawer 承载 DETAIL 业务能力；与独立详情页默认复用同一 `ApplicationRecordDetailBody`。台账详情的桌面视觉基准为 Figma `GAP平台 / 1981:727 / 抽屉-常规` 与 `1981:920 / 抽屉-带图片`。

## 1. 正式变体

```text
detailDrawerVariant = regular | media-summary
```

| Variant | 使用条件 | 首屏结构 |
| --- | --- | --- |
| `regular` | 单条记录以文本详情为主，没有必须前置的媒体或统计摘要 | Main Title + Status → Detail Surface |
| `media-summary` | 图片、视频或 VR 是对象识别的重要部分，且存在真实摘要、标签或核心指标 | Media + Identity Summary + Metrics → Tabbed Detail Surface |

`media-summary` 只能在存在真实媒体和摘要数据时使用；不得为了丰富视觉而生成占位媒体、虚构标签或虚构指标。没有这些内容时使用 `regular`。

## 2. 标准结构

```text
ApplicationDetailDrawer
├─ Header / fixed / 48px
│  ├─ Drawer Context Label
│  └─ Header Actions
│     ├─ Primary Action (optional, 0–1)
│     ├─ Secondary Actions (optional)
│     └─ Close
└─ Content / independent vertical scroll
   └─ ApplicationRecordDetailBody
      ├─ regular
      └─ media-summary
```

两个 Figma 校准变体都使用 Header Actions，不生成 Bottom Actions。只有业务流程明确要求持续可见的提交/办理动作时才允许增加固定 Footer；没有真实 Footer Actions 时 Footer 整体不渲染、不留占位。

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Header label / Action | `font.size.14 / line.height.20` | 14 / 20px |
| Header surface / Content background | `color.neutral.bg.3` | #F5F4F1 |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #4D4B45 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Primary action / Focus | `color.primary` | #0071E3 |
| Content padding | `space.3` | 12px |
| Header action gap | `space.1` | 4px |
| Full-height Drawer radius | `radius.0` | 0px |
| Action radius | `radius.16` | 16px |
| Close radius | `radius.12` | 12px |

## 4. Drawer Shell Geometry

```text
desktop reference width = 1280px
allowed design width     = 960–1280px
height                   = 100% available viewport height
edge-attached            = right
border-radius            = 0px
header                   = 48px / fixed within drawer
content                  = min-height: 0 / independent vertical scroll owner
content padding          = 12px
```

1280px 是两个 Figma 节点的桌面校准宽度；960–1280px 是业务允许范围。实际宽度必须满足：

```text
actual width <= min(chosen design width, viewport width - 64px)  # desktop
```

Standard viewport gutter = 16px；Compact = 8px。视口不足 960px 或 200% zoom 时，以安全可访问的可用宽度为上限，不得强行造成横向溢出。该业务宽度是 `ApplicationDetailDrawer` 的局部几何，不进入 Foundation Token。

## 5. Header

```text
Header
├─ height / min-height = 48px
├─ horizontal padding = 12px
├─ bottom divider = 0.5px / #DDDBD5
├─ Left  Drawer Context Label / 14px / 20px / Medium
└─ Right Header Actions / gap 4px
```

动作规则：

- Primary Action 最多 1 个，32px 高、16px 水平内边距、16px Radius，使用 `color.primary`；
- Secondary Action 为 32px 高、16px 水平内边距、16px Radius，使用浅色背景与 1px Border；
- Close 固定排在最右，32×32px 点击区、16×16px 图标、12px Radius，并具有明确可访问名称；
- Header Context Label 表达当前承载语义，例如“资产详情”，不重复业务主标题；
- 只渲染当前对象状态与权限允许的真实动作，不按 Figma 示例机械生成四个次要按钮；
- 空间不足时，低优先级动作进入“更多”菜单，Primary Action 与 Close 保持可达，不允许动作覆盖标题或换行撑高 Header。

## 6. Content 与 Body 组合

Content 使用 `color.neutral.bg.3 (#F5F4F1)`、12px Padding。内部信息层级、媒体摘要、指标和 Tabs 的几何由 `ApplicationRecordDetailBody` 持有。

```text
regular
└─ Title + Status / 32px reference row
   ↓ 12px
   Detail Surface / white / 16px radius / 12px padding

media-summary
└─ Media Summary / 200px desktop reference
   ↓ 12px
   Tabbed Detail Surface / white / 16px radius / 12px padding
```

Detail Surface 填充剩余可用高度，但不得用示例画板高度固定业务内容。正文超过可用高度时由 Drawer Content 纵向滚动；内部 Table、Timeline 或媒体查看器只有确有需要时建立自己的局部滚动，不得形成无法操作的双重滚动。

## 7. 内容复用

Drawer 与独立详情默认共享：字段定义、分区结构、权限、业务动作、Loading / Empty / Error / Partial Failure，以及记录刷新逻辑。

Drawer 使用“关闭”，独立详情使用“返回”。需要深链接、长时停留、复杂编辑或跨区域操作时优先使用独立详情。

## 8. 来源状态恢复

关闭后恢复可兼容的：

```text
Business View
Search / Filters / Sort
Pagination semantics
Page Mode
Current object / Locator
Selection (when valid)
Scroll position
Focus to Trigger / Row
```

Drawer 本身不得修改来源页 Page Mode、Query 或 Data Presentation。

## 9. Action / Mutation

- Header / Footer Actions 只承载当前对象真实动作；
- 危险动作有确认；
- Mutation 处理中防止重复提交；
- 失败时保留用户输入和当前对象上下文；
- 成功后的 Close / Stay / Navigate 由业务 Owner 明确；
- Footer 仅在业务明确需要持续可见动作时出现，并且不得复制 Header 中的同一动作。

## 10. A11y / Responsive

- Drawer 使用 dialog 等价语义并拥有可访问标题；
- 打开后焦点进入 Drawer，关闭后焦点返回来源 Trigger / Row；
- Escape / Mask Close 是否启用按业务风险明确；
- Content 支持键盘滚动；
- 200% zoom 下 Header、Close、主要动作和正文均可达；
- `media-summary` 在水平空间不足时改为纵向排列，媒体区最大宽度为 100%，摘要与指标在其后自然重排；
- 指标从 4 列降为 2 列或 1 列，不能压缩文字到 14px 以下；
- Full-height 形态保持 0px Radius，不因为 Compact 恢复圆角。

## 11. 禁止事项

- 禁止把 Dialog / Popover 的 20px Radius 用到 full-height Drawer；
- 禁止恢复 680px 作为台账详情抽屉默认宽度；
- 禁止使用废弃全局 Drawer width Token；
- 禁止消费 `--application-* / --ui-*`；
- 禁止复制完整独立详情形成双事实源；
- 禁止 Drawer 改变来源 Page Mode / Query；
- 禁止 Fixed Header / Footer 遮挡正文；
- 禁止把媒体、标签、指标或 Tabs 当作两个变体都必须出现的装饰项。

## 12. 验收

- [ ] 已按真实数据选择 `regular` 或 `media-summary`；
- [ ] 充足桌面视口下目标宽度在 960–1280px，Figma 校准目标为 1280px；
- [ ] Height = full-height，Radius = 0px；
- [ ] Header = 48px，动作顺序为 Primary → Secondary → Close；
- [ ] Content 使用 12px Padding 并是独立 Scroll Owner；
- [ ] 没有真实 Footer Actions 时 Footer 不渲染；
- [ ] Close 后来源状态与焦点可恢复；
- [ ] 1024×576 / 200% zoom 下媒体、动作、Tabs 与正文可访问；
- [ ] 未生成虚构媒体、指标、标签或操作。
