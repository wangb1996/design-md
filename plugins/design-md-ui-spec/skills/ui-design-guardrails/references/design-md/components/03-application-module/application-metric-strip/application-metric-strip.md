---
component_id: application-metric-strip
system_layer: application-module
category: application-statistics
statistics_type: basic
spec_version: v2.0.0-draft
---

# 指标区域 / ApplicationMetricStrip

> GAP Design Kit 584:3436 采用[内容模式与切换预览](../application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。统计使用内容模式内的无框文本变体。保留字段单位与解释，必要时提供可访问说明，不套用工作台卡片。 下文传统布局的冲突尺寸和位置仅用于旧版复现。
> 列表上方有统计区时按[统计区与列表滚动](../application-page-layout-container/application-page-layout-container.md#统计区与列表滚动)处理上移、停靠和反向恢复。

> 本文件是 Metrics 区域与基础 Metric Strip 的唯一 Normative Owner。

## 1. 定位

Metrics 是 Canvas 的可选展示区，用于快速理解当前业务口径下的关键数字与状态。

默认：

```text
read-only
cursor: default
no implicit card click
```

Metrics 不承担 Search / Filter / Pagination，也不默认承担导航。

---

## 2. 标准 Metrics 语义

| 类型 | 适用内容 |
| --- | --- |
| `numeric` | 基础数值型指标 |
| `icon` | 图标 + 数值 / 状态概览 |
| `primary-secondary` | 主指标 + 次指标 |
| `status` | 状态分布 / 状态摘要 |
| `progress / trend / chart` | 进度、趋势、小型图形 |

已登记的 Metric Component 应复用对应语义，不为同一信息重新创建第二套组件。

页面装配至少区分两种容器形态：

| variant | 使用位置 | 外观 |
| --- | --- | --- |
| `card-strip` | WORKBENCH 或需要独立卡片分组的页面 | 等高 Card，可有 16px Padding 与 20px Radius |
| `ledger-summary` | LEDGER 当前结果汇总；用于 LIST 全宽内容区或 SPLIT Right Content | 64px 紧凑无框条带；不得包成工作台数据卡片 |

---

## 3. Data Contract

最小 Item：

```text
MetricItem
├─ id
├─ label
├─ value
├─ unit (optional)
├─ meta / comparison (optional)
├─ status / trend (optional)
└─ explicitAction (optional)
```

数值精度、单位、时间口径必须由业务数据合同明确，本组件不自行计算真实业务指标。

---

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Metric value | `font.size.24 / line.height.32` | 24 / 32px |
| Label / body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle surface | `color.neutral.bg.3` | #F5F5F3 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Gap | `space.3` | 12px |
| Card padding | `space.4` | 16px |
| Card radius | `radius.20` | 20px |

状态/趋势/Series 颜色必须由对应 Metric / Page Owner 显式映射 Foundation Color Primitive 或 local resolved value，不建立全局语义 alias。

---

## 5. Local Geometry

```text
card-strip target height      = 84px

ledger-summary target height  = 64px
ledger-summary item anatomy   = 16px label + 4px gap + 24px value + 4px gap + 16px meta
ledger-summary item gap       = 12px
```

84px / 64px 都是对应 Variant 的桌面目标高度，不是硬最大高度。内容增长、语言变化或 200% zoom 时允许自然增高，禁止裁切。

`ledger-summary` 的 Label 与 Meta 为 12/16px Muted，Value 为 24/24px Semibold；每项直接位于页面浅色背景上，不添加 Card 背景、Border、Shadow、Radius 或内部 Padding。它可以复用 Metric 数据语义，但不能继承 WORKBENCH 卡片皮肤。

---

## 6. Layout

- 单个 Metrics 区建议 4–6 项；Figma LIST `1979:29` 与 SPLIT `1973:17376` 的 LEDGER 标准示例均为 4 项；
- `card-strip` 卡片等高；`ledger-summary` 各项按同一 64px 文本节奏顶对齐；
- 数值精度、单位和更新时间口径一致；
- 空间不足时换行；
- 不通过缩小核心指标到不可读来维持单行；
- Metrics 区完全没有业务价值时不渲染，也不留空区域。
- 只渲染真实存在的指标，不为“最多 6 项”预留空 Article、空列或透明卡片；剩余横向空间自然留给 Right Content。
- LEDGER 指标跟随 Permission Scope、Business View、Search 与 Filters 重算；SPLIT 时还跟随当前 Locator，但始终不受 Pagination 影响。

---

## 7. 交互

### 默认

```text
Metric Card
→ not interactive
→ cursor: default
```

### 需要 Drilldown / Navigation 时

必须提供**明确可见的局部交互元素**，例如：

```text
Metric Card
├─ Label / Value
└─ 查看详情 / 查看明细 / Link / Button
```

规则：

- 不因为存在跳转就把整个 Card 偷偷变成按钮；
- Action 必须有可访问名称；
- Drilldown 后保留来源指标口径；
- 如果 Action 实际改变 Filter / Business View，必须在 Page Type 明确登记状态映射；
- Hover / Focus 只作用于真实 Action，不制造整卡“好像能点”的视觉暗示。

如果未来确实需要“整卡选择型 Metric”，必须新登记明确的 selectable Metric Variant、选中状态与 A11y 合同，不能通过通用 `onItemSelect` 隐式启用。

---

## 8. 响应式

- Standard 推荐 4–6 项单行或业务允许的 Grid；
- Compact 可以换行；
- Metric Value 在明确组件合同下可以降为 `font.size.20 (20px)`；
- Body 保持 14px；
- 200% zoom 下允许卡片增高和重排；
- explicitAction 始终可访问。

---

## 9. Accessibility

- 只读 Metric 不添加 button/link role；
- 数值与单位按自然阅读顺序输出；
- Trend / Status 不只靠颜色；
- Explicit Action 使用真实 Button / Link 语义；
- 200% zoom 不裁切 Value / Label / Action。

---

## 10. 禁止事项

- 禁止默认整卡可点击；
- 禁止通过通用 `onItemSelect` 隐式改变 Metrics 区语义；
- 禁止 Metric 直接偷偷修改筛选条件；
- 禁止无业务口径的随机数字/趋势；
- 禁止把 `ledger-summary` 包成 WORKBENCH 指标卡、加入图标装饰或与待办/快捷操作混排；
- 禁止为未提供的指标保留空列或占位卡；
- 禁止状态色包装成未登记全局 alias；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码决定 Token 或交互。

---

## 11. 验收

- [ ] Metrics 默认只读；
- [ ] `cursor: default`；
- [ ] Drilldown 使用明确局部 Action；
- [ ] 4–6 项建议与等高规则明确；
- [ ] LEDGER `ledger-summary` 使用 64px 无框条带与 12/16 → 24/24 → 12/16 文本节奏；
- [ ] Ledger Metrics 不套用 WORKBENCH 卡片皮肤，也不受 Pagination 影响；
- [ ] Unit / precision / data time 口径可解释；
- [ ] 200% zoom 不裁切；
- [ ] 本目录不存在第二份冲突的 Metrics Normative 合同。
