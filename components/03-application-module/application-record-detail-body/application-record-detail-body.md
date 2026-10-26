---
component_id: application-record-detail-body
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 记录详情内容 / ApplicationRecordDetailBody

## 1. 定位

统一呈现记录 Identity、媒体摘要、Metrics、基础信息、节点/进度、时间线和摘要卡片的详情主体。可同时复用于 Detail Drawer 与独立 DETAIL 页面。

## 2. Props

- `variant = regular | media-summary`
- `title`
- `status`
- `supportingText`
- `media`
- `tags`
- `metrics`
- `tabs`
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
| Main title | `font.size.24 / line.height.32` | 24 / 32px |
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
| Surface / Compact padding | `space.3` | 12px |
| Summary inner gap | `space.2` | 8px |
| Card radius | `radius.16` | 16px |

Status tone 如 Success / Warning / Danger 由具体状态组件 Owner 映射到 `color.success / orange.1 / red.1`，本 Body 不统一重定义业务状态语义。

## 4. 正式结构变体

### 4.1 `regular`

```text
ApplicationRecordDetailBody / regular
├─ Identity Row / 32px desktop reference
│  ├─ Main Title / 24px / 32px / Semibold
│  └─ Status Badge (optional)
└─ Detail Surface / fill remaining height
   └─ Sections / Fields / Timeline / Cards
```

- Identity Row 与 Detail Surface 间距为 12px；
- Status 与 Main Title 邻近，间距 8px；
- Detail Surface 使用白色背景、16px Radius、12px Padding；
- 没有真实 Status 时不生成 Badge，也不留空位；
- `regular` 不自动生成媒体、指标或 Tabs。

### 4.2 `media-summary`

```text
ApplicationRecordDetailBody / media-summary
├─ Media Summary / 200px desktop reference
│  ├─ Media / 360×200px / 16px radius
│  └─ Identity Summary / flexible
│     ├─ Main Title + Status
│     ├─ Supporting Text
│     ├─ Tags
│     └─ Core Metrics / 4 columns reference
└─ Detail Surface / fill remaining height
   ├─ Tabs / 32px reference (conditional)
   └─ Active Section Content
```

桌面几何：

| Property | Value |
| --- | ---: |
| Media Summary height | 200px reference, content may grow when wrapping |
| Media width / height | 360 / 200px |
| Media radius | 16px |
| Media-to-summary gap | 8px |
| Identity Summary vertical padding | 12px |
| Identity internal gap | 8px |
| Main Title | 24 / 32px Semibold |
| Supporting Text | 14 / 20px Muted |
| Tag / Status text | 14 / 16px |
| Tag horizontal / vertical padding | 8 / 6px |
| Core Metric columns | 4 equal flexible columns |
| Metric label / meta | 12 / 16px Muted |
| Metric value | 24 / 24px Semibold |
| Summary-to-Detail Surface gap | 12px |
| Detail Surface | white / 16px radius / 12px padding |
| Tab list height / tab gap | 32px / 16px |
| Active Tab indicator | 2px / `color.primary` |

媒体区可以承载图片、视频或 VR 入口，但必须提供等价文本；加载失败时显示可识别的 Error / Fallback，不得只保留灰色空块。多媒体轮播、全屏或播放控制由具体媒体组件 Owner 定义。

Core Metrics 使用真实对象级摘要，不受来源列表 Pagination 影响。Figma 示例为 4 项，但实际按真实数据渲染；不存在的指标不留空列。Tabs 仅在两个及以上真实详情分区需要切换时出现；没有 Tabs 时 Active Section Content 直接成为 Surface 第一项。

## 5. 结构与交互

- 空数组/空分区不渲染占位；
- 不持有 Drawer 开关、来源页 Business View / Page Mode 或业务动作；
- 本组件的 Tabs 仅组织当前对象内部详情 Section，不是来源页面 Business View；
- 字段转换、状态语义和权限由调用方传入；
- Metrics 的点击规则服从 Metrics Owner；
- 与 `ApplicationDetailDrawer` 组合时，滚动由 Drawer Content 持有。

## 6. 响应式

- Standard section gap `space.3 (12px)`；Compact `space.2 (8px)`；
- 多列信息区在空间不足时向少列重排；
- `media-summary` 空间不足时由横向 Media + Summary 改为纵向；Media 最大宽度为 100%，保持媒体比例；
- Core Metrics 从 4 列降为 2 列或 1 列，Tag 允许换行；
- Header Actions 的折叠由 Drawer Owner 负责，Body 不创建第二组动作；
- Body 不缩小到 14px 以下；
- 200% zoom 下字段值、Section Title 和局部操作保持可访问。

## 7. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在 Body 内创建第二套 Drawer/Detail Page；
- 禁止空数据保留空 Surface；
- 禁止无媒体时仍选择 `media-summary`；
- 禁止用模拟图片、标签或指标补齐 Figma 示例；
- 禁止把对象内部 Tabs 写回来源页 Business View / Page Mode；
- 禁止依赖外部源码决定视觉。

## 8. 验收

- [ ] `regular` 只包含真实 Title / Status 与详情内容；
- [ ] `media-summary` 的媒体为 360×200px 桌面参考并支持窄屏重排；
- [ ] 媒体摘要中 Title、Status、Supporting Text、Tags、Metrics 按真实数据条件渲染；
- [ ] Detail Surface = white / 16px Radius / 12px Padding；
- [ ] Tabs 无真实切换内容时不渲染；
- [ ] 200% zoom 下内容顺序、媒体替代文本和指标均可访问。
