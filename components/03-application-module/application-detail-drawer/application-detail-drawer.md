---
component_id: application-detail-drawer
system_layer: application-module
category: application-overlays
spec_version: v2.0.0-draft
---

# 业务详情抽屉 / ApplicationDetailDrawer

> 以 Overlay 形态承载 DETAIL 业务能力；与独立详情页默认复用同一业务详情 Body。

## 1. 标准结构

```text
ApplicationDetailDrawer
├─ Drawer Header
├─ Scrollable Content
│  └─ ApplicationRecordDetailBody
└─ Fixed Bottom Actions
```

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
| Drawer leading radius | `radius.20` | 20px |

Overlay mask 可由 Drawer Owner 使用 `color.neutral.fg.4 (#282722)` 的受控透明混合生成，不建立全局 Overlay Token alias。

## 3. Local Geometry

```text
standard width = 680px
height         = available viewport height
header         = fixed within drawer
content        = independent vertical scroll owner
bottom actions = fixed within drawer
```

680px 是 Drawer Owner 的局部宽度，不进入 Foundation Token。

实际宽度必须满足：

```text
actual width <= viewport width - 2 × viewport gutter
```

Viewport gutter 读取全局视口规范：Standard `space.4 (16px)`；Compact `space.2 (8px)`。

## 4. 内容复用

Drawer 与独立详情共享：

- 字段定义；
- 分区结构；
- 权限；
- 业务动作；
- Loading / Empty / Error；
- 记录刷新逻辑。

独立详情适合深链接、长时间停留和复杂操作；Drawer 适合快速查看/处理。Drawer 使用“关闭”，独立页使用“返回”。

## 5. 来源状态恢复

关闭/返回后恢复：

```text
Business View
Search / Filters / Sort
Pagination semantics
Page Mode
Current object / origin
Scroll position
```

## 6. 专用 Drawer 例外

只有以下场景才允许精简 Drawer Body：

- 信息区块 > 3；
- 字段 > 15；
- Drawer 与独立页操作流明显不同；
- 性能要求使完整详情不适合加载。

精简版本仍不得成为第二套完整业务事实源。

## 7. A11y / Responsive

- 打开后焦点进入 Drawer；
- 关闭后返回触发元素；
- Escape / Mask Close 是否启用可按业务风险收紧；
- Content 支持键盘滚动；
- 200% zoom 时 Header / Bottom Actions 不遮挡核心内容；
- 1024px 下宽度自动受 viewport gutter 约束。

## 8. 禁止事项

- 禁止使用已废弃的全局 Drawer width Token；
- 禁止消费 `--application-* / --ui-*`；
- 禁止复制完整独立详情形成双事实源；
- 禁止 Drawer 改变来源页 Page Mode 或查询状态。
