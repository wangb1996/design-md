# Design Token 规范 / TOKEN CONTRACT

> 版本：v2.0.0-draft  
> 状态：Normative  
> 可执行事实源：`01-设计Token.css`

---

## 1. 定位

`01-设计Token.css` 是 design-md v2.0 的全局视觉数值事实源。本 MD 负责解释 Token 分层、使用边界和迁移规则。

正式页面生成时：

- 不访问原始产品仓库寻找 Token；
- 不读取外部 CSS/JS Registry 来确认颜色或尺寸；
- 不以第三方 UI Framework 默认值补齐缺失 Token；
- 如果 CSS 与其它文档对全局视觉值发生冲突，以本 Token Owner 为准，并修正冲突文档。

历史上 Token 可能来自某个产品项目，但来源信息只属于 provenance，不影响当前规范的独立有效性。

---

## 2. Token 分层

v2.0 使用以下固定分层：

```text
Foundation Tokens
├─ Typography
├─ Spacing
├─ Color
├─ Radius
└─ Elevation / Motion

Semantic Tokens
├─ Canvas / Surface
├─ Text
├─ Border / Divider
├─ Accent
├─ Status
└─ Interaction

Application Tokens
├─ Control Geometry
├─ Shell
├─ Toolbar
├─ Drawer / Dialog
├─ Table / Data Display
└─ Metrics

Responsive Tokens
├─ Standard
├─ Condensed
└─ Compact
```

### 2.1 Foundation

Foundation Token 是原始尺度，不直接表达具体业务组件。

例如：

```text
--ds-font-size-14
--ds-space-3
--ds-radius-12
--ds-color-bg-1
```

### 2.2 Semantic

Semantic Token 表达跨组件稳定含义。页面和组件优先消费 Semantic / Application Token，不应直接绑定某个 primitive 色阶。

例如：

```text
--application-surface
--application-text
--application-muted
--application-border
--application-accent
--application-focus
--application-danger
```

### 2.3 Application

Application Token 负责设计系统中稳定的应用级几何和语义尺寸，例如 Shell 高度、Toolbar 高度、Overlay 宽度等。

组件若拥有仅对自身有效的局部几何，可以在组件 Reference CSS 中登记局部 custom property，但不得反向重定义全局 Token。

### 2.4 Responsive

响应式改变密度、排列和局部几何，不通过整页 `scale()` 或浏览器 `zoom` 适配。

正式档位继续由 `06-基础通用规范/01-视口适配/` 解释，Token CSS 提供实际变量变化。

---

## 3. 使用规则

组件与页面 CSS 应优先按照以下顺序取值：

```text
Application Semantic Token
        ↓
Foundation Semantic Token
        ↓
Foundation Primitive
```

只有以下情况允许组件登记局部字面值：

- 该数值是组件自身唯一几何，不具有跨组件复用价值；
- Owner 文档明确登记该数值及作用域；
- 不覆盖全局 Typography / Color / Spacing / Radius 体系；
- 后续如果该值成为跨组件共性，应提升为 Token。

---

## 4. 禁止事项

v2.0 正式生成中禁止：

- “以生产项目 Token 为准”；
- 从 `apps/web/...`、外部 Registry 或测试文件读取 Token；
- 在业务页面新增第二套色值、字号、间距或圆角体系；
- 因某个组件缺少 Token 就直接引用 Ant Design / Material 默认值；
- 同一个全局语义同时维护两个互相冲突的 Token；
- 新规范消费已标记为 Legacy / Compatibility 的别名。

---

## 5. Legacy / Compatibility Token

历史别名只用于迁移旧组件，不是 v2.0 新生成合同。

迁移目标：

```text
01-设计Token.css
└─ 只保留正式 Foundation / Semantic / Application / Responsive Token

compatibility/legacy-token-aliases.css
└─ 旧规范迁移期别名（新页面禁止消费）
```

在迁移完成前，如果旧别名仍临时存在于 `01-设计Token.css`，必须明确标记 `Legacy / Do not use in new specs`。

---

## 6. Token 与组件合同的边界

Token 负责“系统级值”，组件负责“如何使用这些值”。

例如 SearchField：

```text
Token Owner
├─ control height
├─ surface
├─ text
├─ border
├─ focus color
└─ radius scale

SearchField Owner
├─ Icon / Input Anatomy
├─ internal gap
├─ padding mapping
├─ idle / hover / focus composition
└─ Reference DOM / CSS
```

组件 MD 不得要求生成器回到原项目源码才能知道这些组合方式。

---

## 7. 当前 v2.0 Token 迁移检查项

从 v1.x 进入 v2.0 时需要逐项处理：

- [ ] 删除文件头部 `Repository-synced` / `Runtime sources of truth` 生成依赖表达；
- [ ] 将上游 repository / commit / runtime path 移至 `99-历史溯源/`；
- [ ] 清理正式 Token 与 Legacy alias 的混放；
- [ ] 检查 Shell Token 与最新外层框架规范是否一致；
- [ ] 检查 Drawer / Dialog / Toolbar / Metrics 等 Application Token 与当前组件 Owner 是否冲突；
- [ ] 确认二级导航 `Icon + Label` 所需 icon size / gap / active indicator Token 完整；
- [ ] 确认 Page Mode / Presentation-specific Settings 新规则所需控制尺寸可从 Token 得到；
- [ ] Dark Theme 不依赖外部 runtime CSS；
- [ ] Standard / Condensed / Compact 的 Token 变化完整；
- [ ] 1024px 和 200% 缩放验收所需语义有明确规则。

### 已识别冲突示例

当前 v1.x Token 中的 `--application-drawer-width` 与最新 `ApplicationDetailDrawer` 的 `680px` 标准合同存在不一致。v2.0 迁移必须由 Drawer/Token Owner 联合裁决后只保留一个正式答案，不能让生成器自行选择。

---

## 8. 完成标准

`01-设计Token.css` 达到 v2.0 Ready 时必须满足：

- 单独复制该 CSS 即可获得所有全局视觉 Token；
- 无外部项目路径是运行时必需信息；
- 所有正式 Token 均有明确语义层级；
- Legacy aliases 与正式 Token 可识别分离；
- 组件不能通过外部项目值覆盖本文件；
- Light / Dark / Responsive 均可直接从本文件执行；
- 与 Shell、Component、Layout 的全局数值不存在未裁决冲突。
