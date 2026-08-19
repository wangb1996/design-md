# design-md v2.0 生成执行合同 / GENERATIVE SPEC PACKAGE

> 版本：v2.0.0-draft  
> 状态：Normative / 生成期最高优先级合同  
> 目标：**任何人或生成器只使用本仓库的规范文档，即可生成结构、视觉、交互和响应式行为确定的业务页面。**

---

## 1. 核心原则

`design-md` v2.0 是独立的 **Self-contained Generative UI Specification Package**。

正式生成时：

- 本仓库中的 Normative Markdown 是唯一生成事实源；
- 不要求读取外部源码、外部仓库、设计稿、Registry、Catalog 或测试文件；
- 不允许通过 Ant Design、Material、Bootstrap 或“常见后台经验”补齐规范缺口；
- CSS、HTML、React、Vue 等实现文件都可以从规范派生，但不能反向覆盖 Normative Markdown；
- 如果规范无法回答一个生成所必需的问题，应将其视为 **Spec Gap**，而不是由生成器猜测。

---

## 2. 规范所有权模型

| 规范域 | Normative Owner | 负责内容 |
| --- | --- | --- |
| 架构与五层模型 | `00-应用UI框架总纲.md` | Shell / Canvas / Overlay、Page Type / Page Mode / Business View / Data Control / Data Presentation |
| 基础视觉尺度 | `01-设计Token.md` | Typography / Spacing / Radius / Color Primitive |
| 外层应用 | `02-应用外层框架/` | Shell 三层导航、Content Canvas、Shell 自身几何 |
| 页面模式/结构 | `03-页面布局/` | LIST / CARD / SPLIT / BOARD / CALENDAR 及特殊物理结构资产 |
| 集成承载 | `04-集成模式/` | Embedded 等宿主/子应用关系 |
| 页面业务语义 | `05-页面类型/` | WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL |
| 跨页面规则 | `06-基础通用规范/` | Viewport、生成前询问、系统状态、验收与治理 |
| 组件自身 | `components/` | Anatomy、状态、交互、局部几何、响应式、A11y |

### 2.1 Token Owner 边界

`01-设计Token.md` **只维护基础 Token**。

以下值不允许回填到基础 Token：

```text
Shell height / Navigation geometry
Drawer / Dialog geometry
Toolbar / Search / Button geometry
Table / Card / Metrics geometry
Page Mode / Layout geometry
Theme semantic mapping
Responsive layout behavior
Component state composition
```

它们必须由自己的 Normative Owner 直接登记，并可引用基础 Token。

### 2.2 冲突处理

发生冲突时，先按规范域确定 Owner：

- 基础字体、色值、间距、圆角 → `01-设计Token.md`；
- 组件内部结构、状态、局部几何 → Component Owner；
- 页面区域顺序和 Page Mode 结构 → Page Mode / Layout Owner；
- 页面业务内容、权限与动作语义 → Page Type Owner；
- Shell 导航与 Shell 几何 → Outer Shell Owner；
- 响应式、系统状态、可访问性最低要求 → Global Common Contract。

局部规范可以引用基础 Token，但不得把组件专用值重新包装成所谓“全局 Token”。

仍无法裁决时，停止该部分的确定性生成并登记 Spec Gap。

---

## 3. 标准读取顺序

```text
GENERATIVE-SPEC.md
        ↓
00-应用UI框架总纲.md
        ↓
01-设计Token.md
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

`01-设计Token.css` 若存在，仅是由 Markdown 基础值派生的非规范镜像，不属于正式读取链路。

页面生成前需求采集由 `06-基础通用规范/02-页面生成前置询问/` 负责，其输出必须落入当前五层模型，不得创建新的 `pageLayout` 运行时层级。

---

## 4. Markdown 可生成合同

每个可生成 Component / Shell / Layout 文档必须直接回答：

```text
role / responsibility
anatomy
content contract
variants
states
interaction
geometry
typography
color mapping
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

### 4.1 数值表达

基础值统一引用：

```text
<Token ID> (<resolved value>)
```

例如：

```text
padding = space.3 (12px)
radius = radius.12 (12px)
body = font.size.14 (14px) / line.height.20 (20px)
```

组件或 Shell 的专用几何直接由 Owner 文档登记最终值，例如：

```text
Secondary Navigation height = 48px
Detail Drawer width = 680px
```

不要求为了这些局部值创建新的全局 Token。

### 4.2 Reference DOM

需要确定性结构时，可以在 Markdown 内登记框架无关的 Reference DOM：

```html
<div data-component-id="..." data-state="..." data-variant="...">
  <div data-component-part="..."></div>
</div>
```

该结构用于说明生成结果，不要求绑定某个实现框架或私有 className。

---

## 5. CSS 的角色

v2.0 中 CSS 是 **Derived Implementation Artifact**，不是规范事实源。

规则：

- Token CSS 只能由 `01-设计Token.md` 的基础值派生；
- Component CSS 可以作为实现示例或验证产物，但不能拥有 Markdown 未登记的关键事实；
- 如果 CSS 与对应 Normative Markdown 冲突，以 Markdown 为准；
- 生成器可以直接从 Markdown 生成 CSS，不需要仓库预先维护所有实现 CSS；
- 不允许用 CSS 变量链隐藏最终数值，导致只有解析实现文件才能理解规范。

---

## 6. Asset 合同

生成所需的非字体视觉资产必须满足以下至少一种：

1. 资产文件包含在本仓库；
2. 使用规范中明确登记的确定性 SVG geometry；
3. 使用基础 Token + CSS 可完整生成的几何图形。

禁止：

- 依赖不可访问的外部 asset path；
- 用 Emoji 替代正式 Icon；
- 用系统字体字符临时代替 Icon；
- 因资产缺失而默默删除规范要求的视觉元素。

真实品牌资产无法打包时，应提供规范化 Mock / Fallback 合同。

---

## 7. Spec Gap

以下情况属于 Spec Gap：

- 关键尺寸没有写在对应 Normative Owner；
- 文档只描述语义，没有足以生成视觉的数值或基础 Token 映射；
- 两份规范对同一 Owner 事实给出不同答案；
- 需要的 Icon / Logo / Asset 不在本仓库且没有 fallback；
- 状态、响应式或可访问行为没有定义；
- 必须依赖外部 UI Framework 默认样式才能“看起来正确”。

Spec Gap 不允许通过生成器猜测永久解决。应更新对应 Owner 文档。

---

## 8. Isolation Test / 独立生成验收

v2.0 发布前必须只提供 design-md 的 Normative 文档，至少生成并验收：

1. `LEDGER / LIST`
2. `LEDGER / SPLIT`
3. `MANAGEMENT / BOARD`
4. `REPORT / LIST`
5. `WORKBENCH`
6. `DETAIL Drawer + Independent Detail`

通过标准：

- 无外部源码或仓库读取；
- 无 UI 框架默认样式猜测；
- Shell、Page Mode、View Mode、Presentation Settings 位置确定；
- Component 可仅凭 Markdown 合同还原；
- 所有必要 Icon / Asset 有本地来源或确定性 fallback；
- 1024px 与浏览器 200% 缩放行为可由规范直接判断；
- 不出现“以其它实现为准”或“去源码确认”的生成阻断语句；
- 同一事实只有一个明确 Owner。

---

## 9. v2.0 迁移门禁

文件迁移为 v2.0 Ready 至少满足：

- [ ] 正文自身足以理解和生成；
- [ ] 不包含外部 repository / commit / Catalog / source path 等生成提示；
- [ ] Owner 与职责范围明确；
- [ ] 使用当前 `pageType / pageMode / businessView / dataControl / dataPresentation` 模型；
- [ ] 基础值引用 `01-设计Token.md`；
- [ ] Shell / Component / Layout 专用几何由自身 Owner 持有；
- [ ] 关键状态、响应式、A11y 和验收已登记；
- [ ] CSS 仅作为派生产物，不反向成为事实源；
- [ ] 可通过 Isolation Test。
