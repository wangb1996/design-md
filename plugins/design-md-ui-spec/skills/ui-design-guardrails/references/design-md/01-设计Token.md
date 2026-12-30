# 基础设计 Token / FOUNDATION TOKEN CONTRACT

> 版本：v2.0.0-draft  
> 状态：Normative  
> 唯一事实源：**本文件**

---

## 1. 定位

本文件只维护生成页面所需的 **Foundation / Base Token**。

Foundation Token 是可以被 Shell、Component、Page Mode、Page Type 和基础规范共同引用的最小视觉尺度，不描述任何具体页面或组件。

正式生成时：

- Token 值只从本文件读取；
- 不需要读取任何外部 CSS、源码、Registry、Catalog 或测试文件；
- 不使用第三方 UI Framework 默认值补齐缺失 Token；
- 组件和页面只能引用这里登记的基础 Token，或在自己的 Owner 文档中登记局部几何；
- 如果某个跨组件基础值未登记，应视为 Spec Gap，不允许生成器猜测。

---

## 2. Foundation Token 范围

本文件只允许维护：

```text
Foundation Token
├─ Typography
├─ Spacing
├─ Radius
└─ Color Primitive
```

以下内容**不属于基础 Token**，不得写入本文件：

- Shell 高度、导航尺寸、Sidebar 宽度；
- Button / SearchField / Drawer / Dialog / Table / Metrics 等组件几何；
- Page Mode / Layout 尺寸；
- Canvas / Surface / Accent / Status 等语义映射；
- Light / Dark 等主题映射；
- Standard / Condensed / Compact 等响应式行为；
- 组件状态、Hover / Focus / Active 组合规则；
- Chart / Category 专用调色板；
- Legacy / Compatibility alias；
- 文件路径、commit、代码 Owner、实现来源等维护信息。

上述规则应分别由对应 Shell、Component、Layout、Theme 或基础通用规范持有。其中 `06-基础通用规范/06-主题适配/主题适配.md` 是 Light / Dark 主题映射、语义别名与主题选择行为的唯一 Owner，Theme 变量不进入本 Foundation 表。

---

## 3. Typography

### 3.1 Font Family

| Token | Value |
| --- | --- |
| `font.family.default` | `PingFang SC, PingFang TC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif` |

### 3.2 Font Size

| Token | Value |
| --- | ---: |
| `font.size.10` | `10px` |
| `font.size.12` | `12px` |
| `font.size.14` | `14px` |
| `font.size.16` | `16px` |
| `font.size.20` | `20px` |
| `font.size.24` | `24px` |

### 3.3 Line Height

| Token | Value |
| --- | ---: |
| `line.height.12` | `12px` |
| `line.height.16` | `16px` |
| `line.height.20` | `20px` |
| `line.height.24` | `24px` |
| `line.height.28` | `28px` |
| `line.height.32` | `32px` |

### 3.4 Font Weight

| Token | Value |
| --- | ---: |
| `font.weight.regular` | `400` |
| `font.weight.medium` | `500` |
| `font.weight.semibold` | `600` |
| `font.weight.bold` | `700` |
| `font.weight.extrabold` | `800` |

规则：

- `font.size.10 / line.height.12` 仅用于确有超小字号需求的辅助信息，不替代 12px 以上的常规正文体系；
- `font.weight.extrabold` 用于需要明确高强调的标题或数值，不作为正文默认字重。

---

## 4. Spacing

| Token | Value |
| --- | ---: |
| `space.0` | `0px` |
| `space.1` | `4px` |
| `space.2` | `8px` |
| `space.3` | `12px` |
| `space.4` | `16px` |
| `space.5` | `24px` |

规则：

- 组件内部 gap、padding、页面 section gap 等优先引用该尺度；
- 某个局部尺寸如果不能合理映射到该尺度，由对应 Owner 文档直接登记，不向 Foundation 强行追加组件专用 Token；
- 当一个局部值稳定成为跨组件共性后，再评审是否提升为 Foundation Token。

---

## 5. Radius

| Token | Value |
| --- | ---: |
| `radius.0` | `0px` |
| `radius.4` | `4px` |
| `radius.8` | `8px` |
| `radius.12` | `12px` |
| `radius.16` | `16px` |
| `radius.20` | `20px` |

内容背景卡片统一使用 `radius.20 (20px)`。该规则适用于承载主要内容的 List / Card / Board / Calendar / Detail / Composite Surface，以及具有卡片背景的指标与图表容器；无框 `ledger-summary` 不因此增加背景或圆角。Record Card、下拉卡片、按钮与表单控件继续读取各自 Owner 的局部圆角，不随内容背景卡片一起放大。

---

## 6. Color Primitive

### 6.1 Neutral Background Scale

| Token | Value |
| --- | --- |
| `color.neutral.bg.1` | `#FFFFFF` |
| `color.neutral.bg.2` | `#FAF9F7` |
| `color.neutral.bg.3` | `#F5F5F3` |
| `color.neutral.bg.4` | `#EAE9E5` |
| `color.neutral.bg.5` | `#DBD9CE` |
| `color.neutral.bg.6` | `#DBD9CE` |

### 6.2 Neutral Foreground Scale

| Token | Value |
| --- | --- |
| `color.neutral.fg.1` | `#B9B8B6` |
| `color.neutral.fg.2` | `#696865` |
| `color.neutral.fg.3` | `#9A9994` |
| `color.neutral.fg.4` | `#1F1E1A` |

### 6.3 Base Chromatic Colors

| Token | Value |
| --- | --- |
| `color.primary` | `#0063C8` |
| `color.info` | `#0063C8` |
| `color.success` | `#0DBE73` |
| `color.warning` | `#FF7B00` |
| `color.danger` | `#E11919` |

这些条目只登记直接 resolved value。即使名称表达了用途，也不在本文件建立 `Accent / Status / Surface / Canvas / Hover` 等派生关系；具体语义映射仍由正式 Theme / Component / Page Owner 持有。

旧颜色族名称或运行时兼容 alias 不属于 Foundation 事实源，新规范不得依赖兼容 alias 作为唯一 Token 引用。

---

### 6.4 GAP Design Kit 校准基线（2026-11-23）

此节记录 Figma `PS4I3rCMCtVQzYouWtQtKP` 的 **Light 默认**基础色实测值；上表数值已更新为此版本。2026-11-24 已出现 `浅色 / 深色` 双模式，Dark 色的确定值只从 Theme Owner 读取，本表不增加主题派生列。上述 `neutral.fg` Token 按旧编号保留以维持引用稳定，其视觉语义依次对应第四级浅文字、二级文字、三级文字、主要文字；新写文档应在对应 Owner 声明使用场景，不能根据数字大小推断深浅。

- 容器色：`#FFFFFF`、`#FAF9F7`、`#F5F5F3`、`#DBD9CE`。
- 主要文字 `#1F1E1A`；二级 `#696865`；三级 `#9A9994`；浅色 `#B9B8B6`。
- [主色与交互前景](06-基础通用规范/06-主题适配/主题适配.md#主色与交互前景)按主题解析。浅色主要操作色 `#0063C8`；Hover `#006CD9`；Pressed `#0059B5`；禁用表面 `#569FE9`。
- 业务辅助色：成功 `#0DBE73`、等待 `#FF7B00`、进行 `#0066FF`、危险 `#E11919`。蓝色状态徽标采用 `#0066FF`，不要把它与主操作蓝色混为同一色值。
- 组件的 Hover、透明度与状态映射仍由自身 Owner 负责；Figma 中的应用语义变量不因此升级为 Foundation 组件状态 Token。
- 2026-11-24 新增的 `按钮背景/*` 六个色标变量已经在 Button / SearchField / Filter Trigger / Query Summary 间共享，属于 `06-基础通用规范/07-交互表面/交互表面.md` 的跨组件状态视觉，不在这里新增六个 Foundation Primitive。
- Figma `基础token` 当前为 61 项（Light / Dark），`应用token` 63 项（仅 Light + Alias）。其中新增的 `容器色/5` 基础值 Light `#EBE9E1` / Dark `#4E4B52`，经应用 `主色中性色/线条浅` 引用；`中性色/白50` 为半透明基础色，不能替代不透明的 `主色中性色/文字白`。
- 历史 `color.neutral.bg.4 (#EAE9E5)` 与 Figma 新 `容器色/5 (#EBE9E1)` 并不相同；未正式迁移 ID 前不得无条件将其重命名、覆盖或拿来填补 Dark 缺失值。两模式映射由 Theme Owner 持有。

## 7. 引用方式

规范正文统一使用：

```text
<Token ID> (<resolved value>)
```

例如：

```text
Button horizontal padding = Owner-local (10px)
Content background Card radius = radius.20 (20px)
Body text = font.size.14 (14px) / line.height.20 (20px)
Primary focus color = color.primary (#0063C8)
```

这样任何人只阅读 Markdown 就能获得最终数值，不需要解析 CSS 变量链。

禁止把以下形式作为 v2.0 的唯一说明：

```text
var(--application-space-3)
var(--ui-shell-xxx)
参考实现中的变量
```

如果为了生成 CSS 需要 custom property，可从本文件派生；派生文件不能反向成为规范事实源。

---

## 8. 完成标准

Foundation Token 必须满足：

- [ ] 只包含 Typography / Spacing / Radius / Color Primitive；
- [ ] 每个 Token 都有直接可读的最终值；
- [ ] 不包含组件、Shell、Layout、响应式或主题专用值；
- [ ] 不包含 Legacy / Compatibility alias；
- [ ] 不包含外部实现路径、commit 或来源说明；
- [ ] 不需要解析 CSS 才能理解；
- [ ] 任何新增基础值都必须先证明具有跨组件稳定复用价值。


### GAP 2026-11-24 事项分级基础变量增量

Figma 基础 Token 现有 **61 个变量**（Light/Dark），应用 Token **63 个**（单模式 Alias），合计 **124 个变量**。新增 `辅助色/危险不透明10`、`辅助色/黄色不透明10`、`辅助色/蓝色透不明10`、`辅助色/绿色不透明10`，均为 alpha=1 的完整背景颜色，不能用已有 `danger/warning/primary` 颜色乘以 10% 透明度替代。完整 Light/Dark resolved 映射由 `06-基础通用规范/06-主题适配/主题适配.md` 持有；当前 Figma `375:2350 / 表体行` 只使用红/黄/蓝三个分级背景，绿色没有对应 Row Variant。禁止将这些背景色套用于所有通用表格行或其它组件。
