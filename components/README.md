# Components 组件文档

本目录是正式组件规范层。`components/` 只维护基础组件与页面原子组件；页面空间结构由 `03-页面布局/` 独立维护。

## 目录

```text
components/
├─ 01-foundation/           # 仓库 foundationComponentCatalog，58 个
│  └─ <component-id>/
│     ├─ <component-id>.md
│     └─ <component-id>.css
└─ 02-application-atomic/   # 仓库 productionComponentCatalog 中 application-atomic，25 个
   └─ <component-id>/
      ├─ <component-id>.md
      └─ <component-id>.css
```

## 同步事实源

- 仓库：`songluo-ctyl/SupervisionPlatform`
- 组件目录登记基线：`e67d2387539a07c08766c493885d0ac52bd489c3`
- 外层框架相关导航组件已单独复核到：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`
- 基础组件：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 原子组件：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`

## CSS 文档规则

1. 每个组件都有独立 CSS 规范文件。
2. 所有 CSS 都首先 `@import "../../../01-设计Token.css"`。
3. Foundation CSS 只读取 `--ds-*` 和本包公共结构 Token。
4. Application Atomic CSS 优先读取 `--application-*`，必要时读取已登记的 `--ds-radius-*`。
5. CSS 文件是“规范合同”，不是仓库生产 CSS 的复制品；真实实现来源始终记录在同文件夹 MD 中。
6. 本目录不纳入 `application-module`、`application-template`；组件分类与 Page Layout 分类相互独立。
7. 所有组件共同继承 `../06-基础通用规范/01-视口适配/视口适配.md`；组件自己的响应行为仍由本组件 CSS 拥有，不在业务页面复制。

## 数量

- Foundation：58
- Application Atomic：25
- 合计：83 个组件文件夹 / 166 份组件文档文件。
