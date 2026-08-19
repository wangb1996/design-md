# design-md v2.0 生成执行合同 / GENERATIVE SPEC PACKAGE

> 版本：v2.0.0-draft  
> 状态：Normative / 生成期最高优先级合同  
> 目标：**任何人或生成器只使用本仓库内容，即可生成结构、视觉、交互和响应式行为确定的业务页面。**

---

## 1. 核心原则

`design-md` 自 v2.0 起是独立的 **Self-contained Generative UI Specification Package**。

正式生成时：

- 本仓库是唯一生成事实源；
- 不要求访问原始产品项目、React/Vue 源码、CSS Module、测试文件、Catalog、设计稿或外部知识库；
- 不允许通过 Ant Design、Material、Bootstrap 或“常见后台经验”补齐规范缺口；
- 不允许生成器临时搜索原始项目来决定尺寸、颜色、结构或交互；
- 原始项目仓库只能用于规范维护者进行历史校准或差异审计，不属于生成依赖。

如果本仓库无法回答一个生成所必需的问题，应将其视为 **Spec Gap**，而不是由生成器猜测。

---

## 2. 规范所有权模型

不同类型的信息由固定 Owner 持有，不使用一个简单的“后读覆盖先读”模型。

| 规范域 | Owner | 负责内容 |
| --- | --- | --- |
| 架构与五层模型 | `00-应用UI框架总纲.md` | Shell / Canvas / Overlay、Page Type / Page Mode / Business View / Data Control / Data Presentation |
| 全局视觉值 | `01-设计Token.css` + `01-设计Token.md` | 字体、颜色、间距、圆角、语义尺寸、主题、响应式 Token |
| 外层应用 | `02-应用外层框架/` | Shell 三层导航与 Content Canvas |
| 页面模式/结构 | `03-页面布局/` | LIST / CARD / SPLIT / BOARD / CALENDAR 及特殊物理结构资产 |
| 集成承载 | `04-集成模式/` | Embedded 等宿主/子应用关系 |
| 页面业务语义 | `05-页面类型/` | WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL |
| 跨页面规则 | `06-基础通用规范/` | Viewport、生成前询问、系统状态、验收与治理 |
| 组件自身 | `components/` | Anatomy、DOM、状态、视觉、交互、响应式、A11y |
| 历史来源 | `99-历史溯源/` | 上游项目映射、同步记录，仅供审计，不参与生成 |

### 2.1 冲突处理

发生冲突时，先判断冲突属于哪个规范域：

- 全局颜色/字号/间距/圆角冲突 → Token Owner 决定；
- 组件内部结构/状态/几何冲突 → Component Owner 决定；
- 页面区域顺序和 Page Mode 结构冲突 → Page Mode/Layout Owner 决定；
- 页面业务内容、字段、权限和动作语义冲突 → Page Type Owner 决定；
- Shell 导航层级冲突 → Outer Shell Owner 决定；
- 响应式、系统状态、可访问性最低要求冲突 → Global Common Contract 决定。

局部规范可以补充或收窄上层规则，但不得重新定义不属于自身 Owner 的全局事实。

仍无法裁决时，停止该部分的确定性生成并登记 Spec Gap。

---

## 3. 标准读取顺序

生成一个正式业务页面时，按以下顺序加载规范：

```text
GENERATIVE-SPEC.md
        ↓
00-应用UI框架总纲.md
        ↓
01-设计Token.css + 01-设计Token.md
        ↓
06-基础通用规范/
        ↓
02-应用外层框架/
        ↓
所需 components/
        ↓
03-页面布局/<pageMode 或特殊结构资产>/
        ↓
05-页面类型/<pageType>/
        ↓
04-集成模式/（仅在需要时）
        ↓
生成 + 验收
```

页面生成前需求采集继续由 `06-基础通用规范/02-页面生成前置询问/` 负责，但其输出必须落入当前五层模型，不得创建新的 `pageLayout` 运行时层级。

---

## 4. Component 自包含合同

v2.0 中，每个可生成组件必须仅凭本仓库回答以下内容：

```text
component_id
role / responsibility
anatomy
reference DOM
data/content contract
variants
states
interaction
geometry
typography
color / token mapping
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

组件 MD 中可以保留历史来源标识，但**不得要求生成器去原项目读取源码后才能完成组件**。

### 4.1 Reference DOM

需要确定性结构的组件统一优先使用：

```html
<div data-component-id="..." data-state="..." data-variant="...">
  <div data-component-part="..."></div>
</div>
```

这些 `data-*` 标记属于 design-md 的生成合同，不要求任何上游产品仓库拥有相同 DOM。

---

## 5. CSS 合同

v2.0 组件 CSS 的角色从“Token 消费说明”升级为 **Executable Reference CSS**。

正式要求：

- 仅依赖本仓库内 `01-设计Token.css` 和显式登记的本地依赖；
- 必须包含足以稳定还原组件的 layout / size / spacing / surface / border / typography / state 样式；
- 不允许以“生产 CSS 为准”“请读取原项目 CSS Module”等方式省略关键样式；
- 不要求业务生成器复刻框架私有 className；
- 页面级 CSS 不得重新定义组件内部 Owner 已持有的视觉合同。

如果某个组件暂时只有 MD 而没有 Reference CSS，必须在 MD 中明确 `reference_css_status = pending`，不得伪装成已完成的确定性视觉合同。

---

## 6. Asset 合同

生成所需的非字体视觉资产必须满足以下至少一种：

1. 资产文件包含在本仓库 `assets/`；
2. 使用规范中明确登记的确定性 SVG geometry；
3. 使用 Token + CSS 可完整生成的几何图形。

禁止：

- 依赖原项目私有 asset path；
- 用 Emoji 替代正式 Icon；
- 用系统字体字符临时代替 Icon；
- 因资产缺失而默默删除规范要求的视觉元素。

真实品牌资产无法打包时，应提供规范化 Mock/Fallback 合同，而不是引用不可访问的上游文件。

---

## 7. 上游项目与历史溯源

原始产品项目在 v2.0 中的角色是：

```text
Upstream Project
      │
      │ optional calibration / audit
      ↓
design-md Spec Package
      ↓
Any Generator / Any Person
```

上游发生变化时，不自动覆盖 design-md。维护流程必须是：

```text
发现上游变化
→ 判断是否属于新的正式设计决策
→ 更新 design-md 对应 Owner
→ 执行规范一致性与 Isolation Test
→ 提升 spec version
```

项目路径、commit、Catalog、测试文件等内容逐步迁移到 `99-历史溯源/`。

---

## 8. Spec Gap

出现以下任一情况即属于 Spec Gap：

- 关键尺寸只能从原项目源码获得；
- MD 只描述语义，但没有足以生成视觉的数值/Token/Reference CSS；
- 两份规范对同一 Owner 事实给出不同答案；
- 需要的 Icon/Logo/Asset 不在本仓库且没有 fallback；
- 状态、响应式或可访问行为没有定义；
- 生成器必须依赖某个外部 UI 框架默认样式才能“看起来正确”。

Spec Gap 不允许通过生成器猜测永久解决。应更新对应 Owner 文档后再视为正式能力。

---

## 9. Isolation Test / 独立生成验收

v2.0 发布前必须在**完全不访问原始产品仓库**的条件下，只提供 design-md，至少生成并验收：

1. `LEDGER / LIST`
2. `LEDGER / SPLIT`
3. `MANAGEMENT / BOARD`
4. `REPORT / LIST`
5. `WORKBENCH`
6. `DETAIL Drawer + Independent Detail`

通过标准：

- 无外部源码读取；
- 无外部仓库搜索；
- 无 UI 框架默认样式猜测；
- Shell、Page Mode、View Mode、Presentation Settings 位置确定；
- 关键 Component 可仅凭 MD + Reference CSS + Token 还原；
- 所有必要 Icon/Asset 有本地来源或确定性 fallback；
- 1024px 与浏览器 200% 缩放行为可由规范直接判断；
- 无 `TODO: check production code`、`以生产实现为准` 等生成阻断语句；
- 同一事实只有一个明确 Owner。

---

## 10. v2.0 迁移门禁

文件迁移为 v2.0 Ready 至少满足：

- [ ] 正文不依赖外部源码才能理解或生成；
- [ ] Owner 与职责范围明确；
- [ ] 使用当前 `pageType / pageMode / businessView / dataControl / dataPresentation` 模型；
- [ ] 所有视觉值来自 Token 或组件明确登记的局部几何；
- [ ] 组件 CSS 为可执行 Reference CSS，或明确标记为 pending；
- [ ] 关键状态、响应式、A11y 和验收已登记；
- [ ] 外部项目路径/commit/Catalog 信息仅作为 provenance，不参与生成；
- [ ] 可通过 Isolation Test。
