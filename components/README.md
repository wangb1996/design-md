# Components 组件文档

本目录是正式组件规范层。`components/` 按项目组件中心的 **System Layer** 维护 Foundation、Application Atomic 与 Application Module；页面空间结构仍由 `03-页面布局/` 独立维护，组件分类不得替代 Page Layout。

## 目录

```text
components/
├─ 01-foundation/           # foundationComponentCatalog：58 个
│  ├─ README.md             # 5 个 Foundation Category 与接入状态
│  └─ <component-id>/
│     ├─ <component-id>.md
│     └─ <component-id>.css
├─ 02-application-atomic/   # productionComponentCatalog：7 个原子组件
│  ├─ README.md             # Atomic Category 与组件清单
│  └─ <component-id>/
│     ├─ <component-id>.md
│     └─ <component-id>.css
└─ 03-application-module/   # productionComponentCatalog：24 个模块组件
   ├─ README.md             # Module Category 与组件清单
   └─ <component-id>/
      ├─ <component-id>.md
      └─ <component-id>.css
```

## 同步事实源

- 项目仓库：`songluo-ctyl/SupervisionPlatform`
- 本次组件目录复核基线：`4578a991d960f226019c3c7fd08be2b8675b3cfa`（`main`，2026-08-12）
- 基础组件：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 产品组件：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 组件中心聚合：`apps/web/src/features/ui-component-center/data/uiComponentCenterData.js`
- Foundation 合同测试：`foundationComponentCatalog.test.mjs`
- Production 分层合同测试：`productionComponentCatalog.test.mjs`

### 本轮明确排除

本轮只同步**组件事实**。项目仓库中的 Page Type / 页面类型、Application Template、Content Architecture 等登记均不参与组件分类与组件文档判断；即使这些数据存在，也不能反向改变本文件包中的组件层级。

项目当前组件 Catalog 明确登记三层：

```text
foundation
application-atomic
application-module
```

其中 `application-module` 是由原子组件组合形成、具有稳定产品结构合同的组件层；它仍然是 Component，不等于页面空间布局。

## 分类原则

### Foundation

项目当前固定 5 个 Category：

1. `actions` / 动作组件
2. `input-selection` / 输入与选择
3. `navigation-command` / 导航与命令
4. `data-content-layout` / 数据、内容与布局
5. `feedback-overlay` / 反馈与浮层

### Application Atomic / Module

两层共同读取 `productionComponentCategories`。Category 表达产品能力域，System Layer 表达复用粒度；同一 Category 可以同时包含 Atomic 和 Module。

当前 Production Category：

- `top-navigation`
- `workbench-sidebar`
- `entry-components`
- `collaboration-workbench`
- `application-primary-navigation`
- `application-secondary-navigation`
- `application-overlays`
- `application-lists`
- `application-statistics`
- `application-content-components`
- `button-color-system`

## CSS 文档规则

1. 每个正式组件文件夹维护独立 MD 与 CSS 规范合同。
2. CSS 首先导入根 `01-设计Token.css`；路径随 System Layer 文件夹深度保持一致。
3. Foundation CSS 优先读取 `--ds-*` 与已登记的基础结构 Token。
4. Application Atomic / Module CSS 优先读取 `--application-*`，必要时读取已登记的 `--ds-radius-*` 等基础 Token。
5. CSS 是规范合同，不复制仓库生产 CSS；真实 `sourcePath / stylePaths / testPaths / propsContract / interactionContract` 始终以项目仓库当前 Catalog 为事实源。
6. `application-module` 可以维护受控组件内部结构，但不得创建新的 Page Layout；页面结构仍归 `03-页面布局/`。
7. 模板与内容架构不进入本目录，也不作为本轮组件同步事实源。
8. 所有组件共同继承 `../06-基础通用规范/01-视口适配/视口适配.md`；组件自己的响应行为由组件 Owner 持有，不在业务页面复制。

## 当前数量

| System Layer | 数量 | 说明 |
| --- | ---: | --- |
| Foundation | 58 | 40 个已接入、18 个可用未接入 |
| Application Atomic | 7 | 可独立复用的产品级 UI 能力 |
| Application Module | 24 | 由原子/基础组件组合形成的受控产品结构 |
| **合计** | **89** | 正式组件目录 |

按每个组件 `1 MD + 1 CSS` 计算，共 **178 份组件规范文件**，另含各层 README 索引文档。

## 本次同步变化

相对旧文件包，项目仓库已经明确把原先误放在 `02-application-atomic/` 的 18 个完整结构组件登记为 `application-module`；同时新增 6 个 Module：

- `application-module-switcher`
- `application-metric-trend`
- `application-metric-chart`
- `application-metric-primary-secondary`
- `application-metric-status`
- `application-filter-list`

因此 Production 从旧文件包的 25 个目录，更新为 **7 Atomic + 24 Module = 31 个正式 Production Component**。
