---
component_id: application-record-detail-body
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 记录详情内容 / ApplicationRecordDetailBody

> 常见字段与文件内容视觉校准：[`GAP平台 / 2006:3706 / 抽屉-常规`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2006-3706&m=dev)。Figma 用于规范维护时校准；本文件是生成时的自包含 Owner 合同。

## 1. 定位

统一呈现记录 Identity、媒体摘要、Metrics、基础信息、节点/进度、时间线和摘要卡片的详情主体。可同时复用于 Detail Drawer 与独立 DETAIL 页面。

## 2. Props

- `variant = regular | media-summary`
- `contentLayout = single | main-aside`
- `title`
- `status`
- `supportingText`
- `media`
- `tags`
- `metrics`
- `tabs`
- `infoSectionTitle`
- `infoItems`
- `fileSectionTitle`
- `fileItems`
- `primarySectionTitle`
- `mainPanel`
- `asidePanel`
- `secondarySectionTitle`
- `cards`
- `ariaLabel`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Main title | `font.size.24 / line.height.32` | 24 / 32px |
| Section title | `font.size.16 / line.height.24` | 16 / 24px |
| Field / file content block title | `font.size.16 / line.height.20` | 16 / 20px |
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
| Content background radius | `radius.20` | 20px |
| Summary field label | `color.neutral.fg.2` / `--ds-color-text-tertiary` | #6E6C64 / value color unchanged |
| Basic information field label | `font.size.14 / line.height.20` + `color.neutral.fg.2` / `--ds-color-text-tertiary` | 14 / 20px / #6E6C64 |
| Field value | `font.size.14 / line.height.20` + `font.weight.medium` | 14 / 20px / Medium |
| File item surface | `color.neutral.bg.3` | #F5F4F1 |
| File action surface | `color.neutral.fg.4` 6% mix | shared neutral interaction |
| File item / action radius | `radius.12` | 12px |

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
- Detail Surface 使用白色背景、20px Radius、12px Padding；
- 没有真实 Status 时不生成 Badge，也不留空位；
- `regular + single` 不自动生成媒体、指标或 Tabs；已登记的 `regular + main-aside` 结构按 4.3 节处理。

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
| Metric label / meta | 12 / 16px / tertiary (`--ds-color-text-tertiary`) |
| Metric value | 24 / 24px Semibold |
| Summary-to-Detail Surface gap | 12px |
| Detail Surface | white / 20px radius / 12px padding |
| Tab list height / tab gap | 32px / 16px |
| Active Tab indicator | 2px / `color.primary` |

媒体区可以承载图片、视频或 VR 入口，但必须提供等价文本；加载失败时显示可识别的 Error / Fallback，不得只保留灰色空块。多媒体轮播、全屏或播放控制由具体媒体组件 Owner 定义。

Core Metrics 使用真实对象级摘要，不受来源列表 Pagination 影响。Figma 示例为 4 项，但实际按真实数据渲染；不存在的指标不留空列。Tabs 仅在两个及以上真实详情分区需要切换时出现；没有 Tabs 时 Active Section Content 直接成为 Surface 第一项。

摘要字段名（例如“主要金额 / 业务日期 / 来源 / 入账状态”）统一使用 `color.neutral.fg.2` 对应实现变量 `--ds-color-text-tertiary`，字段值颜色保持不变，字号与字重继续遵守各自既有合同。

### 4.3 `contentLayout = main-aside`

`contentLayout` 是详情内容内部的物理布局，不是第三种内容语义，也不是来源页 `pageMode = SPLIT`。Figma `1984:1026 / 抽屉-常规-左右分区` 正式登记为 `variant = regular` + `contentLayout = main-aside`。

```text
ApplicationRecordDetailBody / regular / main-aside
├─ Identity Row / 32px desktop reference
│  ├─ Main Title / 24px / 32px / Semibold
│  └─ Status Badge (optional)
├─ Object Core Metrics / 4 columns / unboxed (conditional)
└─ Detail Content / fill remaining height
   ├─ Main Surface / minmax(0, 1fr)
   │  ├─ Main Tabs (conditional)
   │  └─ Primary Sections / Fields / Timeline / Cards
   └─ Aside Surface / 320px
      └─ Auxiliary Sections / Related Context / Supporting Actions
```

桌面几何：

| Property | Value |
| --- | ---: |
| Identity-to-Metrics gap | 12px |
| Object Core Metrics | 4 equal columns / 72px reference / unboxed |
| Metric label / meta | 12 / 16px / tertiary (`--ds-color-text-tertiary`) |
| Metric value | 24 / 24px Semibold |
| Metric internal gap | 8px |
| Metrics-to-Detail Content gap | 12px |
| Detail Content columns | `minmax(0, 1fr) 320px` |
| Main-to-Aside gap | 12px |
| Main Surface | white / 20px radius / 12px padding |
| Main Surface internal gap | 12px |
| Main Tab list height / tab gap | 32px / 16px |
| Main Active Tab indicator | 2px / `color.primary` |
| Aside Surface | white / 20px radius / 12px padding |
| Surface height | fill remaining available height |
| Outer shared white container | none |

Core Metrics 是当前对象的摘要，不是来源 LEDGER 的列表汇总，也不受来源列表 Pagination 影响。Figma 为 4 项桌面参考；实际只渲染真实存在且对当前对象有判断价值的指标，不存在的指标不留空列。

Main 承载对象的主要详情任务；其 Tabs 只切换 Main 内部 Section，不切换、清空或替换 Aside。Aside 只承载与当前对象直接相关、需要并行查看的辅助信息或辅助动作。没有真实 Aside 内容时必须回退 `contentLayout = single`，不保留 320px 空列。Main / Aside 的业务内容与优先级由 Page Type / Feature 明确，本组件不凭示例“模块标题”推断字段。

## 5. 常见字段与文件内容块

常见字段与文件属于 Detail Surface 内的内容块，不创建新的 Drawer Variant、Page Mode 或外层 Card。两个内容块同时存在时，按“字段 → 文件”的业务阅读顺序排列，内容块间距为 20px；各内容块标题到内容的间距为 10px。

### 5.1 Common Field Grid

```text
Field Content Block
├─ Section Title / 16px / 20px / Semibold
└─ Field Grid / desktop 4 columns / row gap 12px / column gap 12px
   └─ Field Item*
      ├─ Label / 14px / 20px / Regular / Tertiary
      └─ Value / 14px / 20px / Medium / Primary
```

桌面几何：

| Property | Value |
| --- | ---: |
| Section title | 16 / 20px Semibold |
| Title-to-grid gap | 10px |
| Grid columns | 4 equal flexible columns |
| Row / column gap | 12 / 12px |
| Field item surface / border / shadow | none |
| Label-to-value gap | 4px |
| Label | 14 / 20px Regular / Tertiary (`--ds-color-text-tertiary`) |
| Value | 14 / 20px Medium / Primary |

`infoItems` 按业务定义的稳定顺序渲染，不为了补齐 4 列或 2 行复制字段。基础信息字段名（例如“平台单据编号”）统一使用 `--ds-color-text-tertiary`，字号 / 行高固定为 14 / 20px；字段值继续使用正文色与原有字号，不随 Label 调整。字段值保留自身语义：日期、金额、数量、状态、链接等先由业务格式化，再进入同一 Label / Value 信息层级；交互值必须使用对应可访问控件，不能把链接或动作伪装成普通文本。长值默认在当前列内安全换行；确需截断时必须可查看完整值。空值按业务合同使用明确的空值文本或不渲染该字段，不使用 Figma 示例文案。

### 5.2 File List

```text
File Content Block
├─ Section Title / 16px / 20px / Semibold
└─ File List / one column / 12px gap
   └─ File Item* / subtle surface / 12px radius / 12px padding
      ├─ File Identity Row
      │  ├─ File Name / flexible / 16px / 20px
      │  └─ File Size / 12px / 16px
      └─ File Meta + Actions Row
         ├─ Creator + Created At / 12px / 16px / 16px gap
         └─ Preview → Download / conditional
```

桌面几何：

| Property | Value |
| --- | ---: |
| Section title | 16 / 20px Semibold |
| Title-to-list gap | 10px |
| File list columns / gap | 1 / 12px |
| File item | `color.neutral.bg.3` / 12px radius / 12px padding |
| File item internal gap | 8px |
| File name-to-size gap | 6px |
| File name | 16 / 20px Regular / Primary / flexible `min-width: 0` |
| File size | 12 / 16px Regular / Muted / no wrap |
| Creator-to-time gap | 16px |
| Creator / time | 12 / 16px Regular / Muted |
| Action group gap | 8px reference |
| Preview / Download | 28px compact neutral Button / 12 / 16px label + trailing 16px icon |

File Item 无 Border、无 Shadow。Preview 与 Download 使用 Foundation Button 的紧凑中性动作视觉，采用当前 `radius.12`；Figma 中 14px 胶囊圆角不建立第二套 Button 标准。动作顺序固定为 Preview → Download，但只渲染格式、权限与能力真实支持的动作；不可预览的文件不显示 Preview，无下载权限时不显示 Download。图标必须使用已登记且字形匹配的 Preview / Download Asset 或 Icon Owner，不手绘替代图标。

文件名保留扩展名并具有完整名称访问方式；文件大小使用可读单位；创建人和创建时间只在真实存在时显示，时间使用语义化 `time` 或等价实现。点击文件名是否打开预览由业务 Owner 明确，不能与 Preview 按钮形成两个不一致入口。文件项为空时不渲染空壳条目，也不复制示例文件。

### 5.3 内容块组合

- Field Grid 与 File List 可以分别独立出现；没有真实数据的内容块整体不渲染；
- 多个字段分组使用业务 Section Title 分隔，不把全部字段塞入一个无限增长的 4 列网格；
- File List 是当前对象的附件/材料内容，不等于文件中心的 `FileBrowserRow`；
- 上传、替换、删除、审核等文件操作只有业务能力真实存在时才扩展，并由 Feature / Materials Owner 登记；当前视觉基准只证明 Preview 与 Download；
- 字段或文件权限在渲染前过滤，不先显示敏感名称、文件名或大小再遮盖。

## 6. 结构与交互

- 空数组/空分区不渲染占位；
- 不持有 Drawer 开关、来源页 Business View / Page Mode 或业务动作；
- 本组件的 Tabs 仅组织当前对象内部详情 Section，不是来源页面 Business View；
- `main-aside` 只改变详情 Body 内部排列，不修改来源页 Page Mode / Split State；
- `main-aside` 的 Metrics 与 Tabs 都属于当前对象详情；Metrics 在分栏之前，Tabs 只属于 Main；
- 字段转换、状态语义和权限由调用方传入；
- `infoItems` 使用 Common Field Grid；`fileItems` 使用单列 File List；
- 字段与文件的 Preview / Download、链接与状态控件必须保留键盘、Focus 与 Accessible Name；
- Metrics 的点击规则服从 Metrics Owner；
- 与 `ApplicationDetailDrawer` 组合时，滚动由 Drawer Content 持有。

## 7. 响应式

- Standard section gap `space.3 (12px)`；Compact `space.2 (8px)`；
- 多列信息区在空间不足时向少列重排；
- `media-summary` 空间不足时由横向 Media + Summary 改为纵向；Media 最大宽度为 100%，保持媒体比例；
- Core Metrics 从 4 列降为 2 列或 1 列，Tag 允许换行；
- `main-aside` 在 Standard / Condensed 保持弹性 Main + 320px Aside；Compact 改为 Main → Aside 单列，两区宽度均为 100%；
- `main-aside` 的 Object Core Metrics 从 4 列降为 2 列或 1 列；Main Tabs 必要时在自身范围横向滚动；
- Main / Aside 默认跟随 Drawer Content 共同纵向滚动，不创建两个等高独立滚动列；
- Common Field Grid 在 Standard 使用 4 列，Condensed 降为 2 列，Compact 降为 1 列；字段值换行时不得覆盖相邻列；
- File List 始终为单列；空间不足时 Meta 与 Actions Row 可换行，Actions 作为完整组移动到下一行，不压缩或裁切按钮；
- Compact 下 Creator 与 Created At 可换行，Preview / Download 保持 28px 高和清晰 Focus，不隐藏文件大小；
- Header Actions 的折叠由 Drawer Owner 负责，Body 不创建第二组动作；
- Primary Body / Field Value 与基础信息 Field Label 不缩小到 14px；File Meta 与 Compact Action Label 可使用已登记的 12/16px；
- 200% zoom 下字段值、Section Title 和局部操作保持可访问。

## 8. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在 Body 内创建第二套 Drawer/Detail Page；
- 禁止空数据保留空 Surface；
- 禁止无媒体时仍选择 `media-summary`；
- 禁止用模拟图片、标签或指标补齐 Figma 示例；
- 禁止把对象内部 Tabs 写回来源页 Business View / Page Mode；
- 禁止把 `main-aside` 当作 `pageMode = SPLIT` 或创建 `splitState`；
- 禁止无真实 Aside 内容时保留 320px 空列；
- 禁止自行生成尚未登记的 `media-summary + main-aside`；
- 禁止让 Main Tabs 控制 Aside；
- 禁止把 Object Core Metrics 与来源台账 Ledger Summary 混为同一数据口径；
- 禁止给 Common Field Item 增加 Card、Border、Shadow 或图标装饰；
- 禁止为了对齐桌面网格补齐空字段或复制示例字段；
- 禁止把文件渲染为只有文件名的裸链接，或把 Preview / Download 做成无可访问名称的图标；
- 禁止用 Figma 示例文件名、创建人、时间或大小填充缺失业务数据；
- 禁止将 File List 误用为文件中心的目录/文件浏览器；
- 禁止依赖外部源码决定视觉。

## 9. 验收

- [ ] `regular` 只包含真实 Title / Status 与详情内容；
- [ ] `media-summary` 的媒体为 360×200px 桌面参考并支持窄屏重排；
- [ ] 媒体摘要中 Title、Status、Supporting Text、Tags、Metrics 按真实数据条件渲染；
- [ ] Detail Surface = white / 20px Radius / 12px Padding；
- [ ] Tabs 无真实切换内容时不渲染；
- [ ] `main-aside` = `minmax(0, 1fr) 320px` / 12px Gap / 两张独立白色 Surface；
- [ ] 分栏前 Object Core Metrics 为 4 列桌面参考、72px、无框，并使用真实对象数据；
- [ ] Main Tabs = 32px / 16px Gap / 2px Indicator，且只控制 Main；
- [ ] Common Field Grid = 4 列桌面参考 / 12px Gap；Label = 14/20px Tertiary、Value = 14/20px Medium 正文色、内部间距 4px；
- [ ] File List = 单列 / 12px Gap；Item = subtle surface / 12px Radius / 12px Padding / 8px Internal Gap；
- [ ] File Item 首行为 Name + Size，次行为 Creator + Created At | Preview → Download；动作按能力与权限条件渲染；
- [ ] Condensed / Compact 下字段网格降列，文件 Meta / Actions 可换行且不裁切；
- [ ] Compact 下 `main-aside` 按 Main → Aside 单列重排，内容不丢失；
- [ ] 200% zoom 下内容顺序、媒体替代文本和指标均可访问。
