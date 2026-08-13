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
- 本次组件增量复核基线：`32c20377d947425c223b1da2c7c9c7efb9f935bc`（`main`，2026-08-13）
- 基础组件：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 产品组件：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- Foundation 合同测试：`foundationComponentCatalog.test.mjs`
- Production 分层合同测试：`productionComponentCatalog.test.mjs`

### 明确排除

组件同步只读取**组件事实**。项目仓库中的 Page Type / 页面类型、Application Template、Content Architecture 等登记不参与组件分类与组件文档判断；这些数据不能反向改变本文件包中的组件层级。

项目当前组件 Catalog 仍登记三层：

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

1. 每个正式组件文件夹只维护现有的独立 MD 与 CSS 规范合同，不为同步建立副本。
2. CSS 首先导入根 `01-设计Token.css`；路径随 System Layer 文件夹深度保持一致。
3. Foundation CSS 优先读取当前 `--ds-*` Foundation Token；新规范不再使用已退役的语义字号、Button 专属间距或重复颜色别名。
4. Application Atomic / Module CSS 优先读取 `--application-*`，需要基础几何时直接读取 `--ds-space-*`、`--ds-radius-*` 等 Foundation Token。
5. CSS 是规范合同，不复制仓库生产 CSS；真实 `sourcePath / stylePaths / testPaths / propsContract / interactionContract` 始终以项目仓库当前 Catalog 与生产合同为事实源。
6. `application-module` 可以维护受控组件内部结构，但不得创建新的 Page Layout；页面结构仍归 `03-页面布局/`。
7. 模板与内容架构不进入本目录，也不作为组件同步事实源。
8. 所有组件共同继承 `../06-基础通用规范/01-视口适配/视口适配.md`；组件自己的响应行为由组件 Owner 持有，不在业务页面复制。

## 当前数量

| System Layer | 数量 | 说明 |
| --- | ---: | --- |
| Foundation | 58 | 41 个已接入、17 个可用未接入 |
| Application Atomic | 7 | 可独立复用的产品级 UI 能力 |
| Application Module | 24 | 由原子/基础组件组合形成的受控产品结构 |
| **合计** | **89** | 正式组件目录 |

按每个组件 `1 MD + 1 CSS` 计算，共 **178 份组件规范文件**，另含各层 README 索引文档。

## 本次增量同步

本次不重建目录、不删除组件、不建立副本，只在现有文件上更新已经被当前项目事实明确改变的合同：

- `ButtonGroup` 从“可用未接入”更新为“已接入”；Foundation 接入统计因此变为 41 / 17。
- `Button / ButtonGroup / SystemButton` 的文字与间距合同迁移到数值型排版 Token 与 `--ds-space-3 / --ds-space-1`，不再把已退役的 Button 专属间距别名作为正式合同。
- `Card` 明确只有 `default / sm` 两档密度，分别使用 16px / 12px 间距节奏，统一 16px 圆角且默认无装饰性阴影。
- `SearchField` 明确只保留紧凑工作栏形态，32px 高、16px 圆角，并作为普通文本检索视觉外壳的共享 Owner；上层 Application 组件只负责业务组合与布局。
- Application 组件继续直接消费当前 `--application-*` 语义接口；不恢复已移除的 `application-default-*` 转发层。
