# Application Atomic / v2.0

> System Layer：`application-atomic`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

Application Atomic 表达可单独复用的应用级 UI 能力，不拥有完整页面任务结构。

## 当前组件

### entry-components
- `sidebar-rail-button`
- `sidebar-app-link-button`
- `search-field`

### application-content-components
- `application-filter-menu`

### application-lists
- `list-table-pagination`
- `list-selection-checkbox`

### button-color-system
- `system-button-application`

## Atomic 判定

Atomic 必须满足：

- 可被多个 Module / Page 复用；
- 只持有自身受控交互；
- 不创建 Page Type / Page Mode；
- 业务数据、权限与跨模块路由由调用方负责，除非合同明确声明局部状态所有权。

## v2 Token 规则

Normative MD 统一使用 Foundation Token ID + resolved value：

```text
font.size.14 (14px)
line.height.20 (20px)
space.3 (12px)
radius.16 (16px)
color.neutral.bg.1 (#FFFFFF)
color.neutral.fg.4 (#282722)
color.blue.2 (#0071E3)
```

组件高度、宽度、Icon 尺寸等由各 Atomic Owner 直接登记。

禁止：

```text
--application-*
--ui-*
application-default-*
外部项目/Catalog/源码作为生成事实源
```

Derived CSS 只消费根 `01-设计Token.css` 的 `--ds-*` Foundation mirror，或者使用 Atomic Owner 已登记的局部几何。

## 文件合同

```text
<component-id>/
├─ <component-id>.md      # Normative
└─ <component-id>.css     # Derived / Non-normative
```

MD 至少登记 Anatomy、Interaction、Foundation Token mapping、Local Geometry、Responsive、A11y 与 Acceptance。CSS 与 MD 冲突时修正 CSS。
