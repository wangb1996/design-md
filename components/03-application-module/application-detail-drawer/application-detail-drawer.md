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
| Subtle section | `color.neutral.bg.3` | #F2F2EF |
| Primary text | `color.neutral.fg.4` | #282722 |
| Secondary text | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / Divider | `color.neutral.bg.5` | #DAD9D3 |
| Focus / Primary action | `color.blue.2` | #0071E3 |
| Content padding | `space.4` | 16px |
| Compact padding | `space.3` | 12px |
| Action gap | `space.2` | 8px |
| Full-height Drawer radius | `radius.0` | 0px |

## 3. Local Geometry

```text
standard width = 680px
height         = 100% available viewport height
edge-attached  = right
border-radius  = 0px
header         = fixed within drawer
content        = independent vertical scroll owner
bottom actions = fixed within drawer when actions exist
```

680px 是 ApplicationDetailDrawer Owner 的局部宽度，不进入 Foundation Token。

实际宽度必须满足：

```text
actual width <= viewport width - 2 × viewport gutter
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

- [ ] Width = 680px，并受 viewport gutter 限制；
- [ ] Height = full-height；
- [ ] Radius = 0px；
- [ ] Header / Footer 固定时 Content 是独立 Scroll Owner；
- [ ] 无动作时 Footer 不占位；
- [ ] 关闭后来源状态与焦点可恢复；
- [ ] 1024×576 / 200% zoom 可访问。
