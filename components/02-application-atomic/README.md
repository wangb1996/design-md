# Application Atomic 应用原子组件索引

> System Layer：`application-atomic`  
> 项目仓库：`songluo-ctyl/SupervisionPlatform`  
> Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`  
> 本次目录复核基线：`4578a991d960f226019c3c7fd08be2b8675b3cfa`

Application Atomic 表达可单独复用的产品级 UI 能力。当前项目 Catalog 正式登记 **7 个原子组件**。

## 1. 当前组件

### entry-components / 入口组件（3）

- `sidebar-rail-button` — 工作台菜单栏按钮
- `sidebar-app-link-button` — 应用快捷入口
- `search-field` — 共享紧凑搜索框

### application-content-components / 应用内容组件（1）

- `application-filter-menu` — 应用快捷筛选菜单

### application-lists / 应用列表（2）

- `list-table-pagination` — 列表分页
- `list-selection-checkbox` — 列表选择框

### button-color-system / 按钮与色彩（1）

- `system-button-application` — 应用语义按钮

## 2. Atomic 判定

Atomic 必须满足：

- 能作为独立产品语义能力被多个 Module / Page 复用；
- 只持有自身受控交互，不拥有完整页面任务结构；
- 不复制 Page Layout；
- 业务数据、权限与跨模块路由由调用方负责，除非组件合同明确声明局部状态所有权。

项目合同测试明确把上述 7 个组件保留在 `application-atomic`，而完整任务结构归入 `application-module`。

## 3. 文件规则

```text
<component-id>/
├─ <component-id>.md
└─ <component-id>.css
```

MD 记录项目事实源、Props / Interaction / Token 与使用边界；CSS 只记录组件可消费的规范 Token 与稳定视觉合同，不复制生产 CSS。
