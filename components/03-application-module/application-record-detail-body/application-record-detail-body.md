---
component_id: application-record-detail-body
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 记录详情内容 / ApplicationRecordDetailBody

## 1. 定位

统一呈现记录 Metrics、基础信息、节点/进度、时间线和摘要卡片的详情主体。可同时复用于 Detail Drawer 与独立 DETAIL 页面。

## 2. Props

- `metrics`
- `infoItems`
- `primarySectionTitle`
- `leftPanel`
- `rightPanel`
- `secondarySectionTitle`
- `cards`
- `ariaLabel`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Section title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle section | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Accent / Focus | `color.primary` | #0071E3 |
| Section gap | `space.3` | 12px |
| Card padding | `space.4` | 16px |
| Compact padding | `space.3` | 12px |
| Card radius | `radius.16` | 16px |

Status tone 如 Success / Warning / Danger 由具体状态组件 Owner 映射到 `color.success / orange.1 / red.1`，本 Body 不统一重定义业务状态语义。

## 4. 结构与交互

- 空数组/空分区不渲染占位；
- 不持有 Drawer 开关、页面 Tabs、Page Mode 或业务动作；
- 字段转换、状态语义和权限由调用方传入；
- Metrics 的点击规则服从 Metrics Owner；
- 与 `ApplicationDetailDrawer` 组合时，滚动由 Drawer Content 持有。

## 5. 响应式

- Standard section gap `space.3 (12px)`；Compact `space.2 (8px)`；
- 多列信息区在空间不足时向少列重排；
- Body 不缩小到 14px 以下；
- 200% zoom 下字段值、Section Title 和局部操作保持可访问。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在 Body 内创建第二套 Drawer/Detail Page；
- 禁止空数据保留空 Surface；
- 禁止依赖外部源码决定视觉。
