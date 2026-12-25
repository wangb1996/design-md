# Application Atomic / v2.0

> System Layer：`application-atomic`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Application Atomic 表达可单独复用的应用级 UI 能力，不拥有完整页面任务结构。

## 当前组件

### navigation / entry
- `application-back-button`
- `sidebar-rail-button`
- `sidebar-app-link-button`

### query / content
- `search-field`
- `application-filter-menu`

### application-lists
- [拖动组件](application-split-resize-handle/application-split-resize-handle.md) / ApplicationSplitResizeHandle
- `list-table-pagination`
- `list-selection-checkbox`

### button-color-system
- `system-button-application`

组件中心“原子组件 → 语义按钮”必须使用真实 `SystemCreateButton` 提供以下预览，不得复制一套仅展示用的私有菜单：

- **新建选择 / 默认** — Figma `2077:302`，单个 32px Primary Button、12px Radius、向下箭头；
- **新建选择 / 展开** — Figma `2077:303`，按钮仍为 12px Radius，向上箭头；右对齐菜单为 208px 宽、8px Padding、16px Radius，菜单项为 12px Radius。

## Atomic 判定

Atomic 必须满足：

- 可被多个 Module / Page 复用；
- 只持有自身受控交互；
- 不创建 Page Type / Page Mode；
- 业务数据、权限与跨模块路由由调用方负责，除非合同明确声明局部状态所有权。

### 返回动作

`application-back-button` 是 Sub-page / Independent Detail 的统一返回动作：

```text
32px high
16px chevron-left icon
visible label
quiet application action
```

返回目标与 sourceContext 由调用方持有，组件不默认执行不可预测的 browser history。

## v2 Token 规则

Normative MD 统一使用 Foundation Token ID + resolved value：

```text
font.size.14 (14px)
line.height.20 (20px)
space.3 (12px)
radius.16 (16px)
color.neutral.bg.1 (#FFFFFF)
color.neutral.fg.4 (#1F1E1A)
color.primary (#0071E3)
```

组件高度、宽度、Icon 尺寸等由各 Atomic Owner 直接登记。

Icon Geometry 优先读取：

`../../06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md`

如果使用全局 Registry 未登记的专用 Icon，由 Atomic Owner 自己登记 deterministic SVG Geometry。

禁止：

```text
--application-*
--ui-*
--component-token-*
application-default-*
外部项目/Catalog/源码作为生成事实源
外部 Icon Library 作为唯一图标事实源
```

Derived CSS 只消费根 `01-设计Token.css` 的 `--ds-*` Foundation mirror，或者使用 Atomic Owner 已登记的局部几何。

## 文件合同

```text
<component-id>/
├─ <component-id>.md      # Normative
└─ <component-id>.css     # Derived / Non-normative（可选）
```

MD 至少登记 Anatomy、Interaction、Foundation Token mapping、Icon / Asset mapping、Local Geometry、Responsive、A11y 与 Acceptance。CSS 与 MD 冲突时修正 CSS。

## v2 Ready

- [ ] 不依赖外部源码/Catalog；
- [ ] 基础值来自 `01-设计Token.md`；
- [ ] Icon 可由本仓库解析；
- [ ] 局部几何由自身 Owner 登记；
- [ ] 不复制 Page Type / Page Mode 状态；
- [ ] Responsive / A11y / Acceptance 明确；
- [ ] 单独提供 design-md 可以生成。
