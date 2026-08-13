# Foundation 基础组件索引

> System Layer：`foundation`  
> 项目仓库：`songluo-ctyl/SupervisionPlatform`  
> Catalog：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`  
> 本次目录复核基线：`32c20377d947425c223b1da2c7c9c7efb9f935bc`

Foundation 是项目基于 shadcn/ui 维护的基础组件层。当前 Catalog 与合同测试共同确认 **58 个组件**，其中 **41 个已接入生产业务源码，17 个可用但尚未直接接入**。

## 1. Category

### actions / 动作组件（4）

- `foundation-button`
- `foundation-button-group`
- `foundation-toggle`
- `foundation-toggle-group`

### input-selection / 输入与选择（14）

- `foundation-input`
- `foundation-input-group`
- `foundation-input-otp`
- `foundation-textarea`
- `foundation-field`
- `foundation-label`
- `foundation-select`
- `foundation-native-select`
- `foundation-combobox`
- `foundation-checkbox`
- `foundation-radio-group`
- `foundation-switch`
- `foundation-slider`
- `foundation-calendar`

### navigation-command / 导航与命令（9）

- `foundation-accordion`
- `foundation-breadcrumb`
- `foundation-command`
- `foundation-context-menu`
- `foundation-menubar`
- `foundation-navigation-menu`
- `foundation-pagination`
- `foundation-sidebar`
- `foundation-tabs`

### data-content-layout / 数据、内容与布局（19）

- `foundation-aspect-ratio`
- `foundation-avatar`
- `foundation-badge`
- `foundation-bubble`
- `foundation-card`
- `foundation-carousel`
- `foundation-chart`
- `foundation-direction`
- `foundation-empty`
- `foundation-item`
- `foundation-kbd`
- `foundation-message`
- `foundation-message-scroller`
- `foundation-progress`
- `foundation-resizable`
- `foundation-scroll-area`
- `foundation-separator`
- `foundation-skeleton`
- `foundation-table`

### feedback-overlay / 反馈与浮层（12）

- `foundation-alert`
- `foundation-alert-dialog`
- `foundation-collapsible`
- `foundation-dialog`
- `foundation-drawer`
- `foundation-dropdown-menu`
- `foundation-hover-card`
- `foundation-popover`
- `foundation-sheet`
- `foundation-sonner`
- `foundation-spinner`
- `foundation-tooltip`

## 2. 文件规则

每个组件继续保持唯一一份现有合同：

```text
<component-id>/
├─ <component-id>.md
└─ <component-id>.css
```

同步只更新现有文件，不删除目录、不重新建立组件，也不创建同义副本。组件文件夹名称保持稳定；Category 由 Catalog 与组件 MD frontmatter 表达。

## 3. 事实源与状态

- `foundationComponentCatalog.js` 负责组件 ID、Category、导出、sourcePath、接入状态、交互合同和 Token 引用。
- `foundationComponentCatalog.test.mjs` 校验 58 个 `apps/web/src/components/ui/*.tsx` 与 Catalog 一一对应，并校验直接业务接入证据。
- 当前 `ButtonGroup` 已进入生产接入集合，因此 Foundation 接入统计从 40 / 18 更新为 41 / 17。
- `Card` 当前正式合同明确 `default / sm` 两档密度、16px 圆角与无默认装饰阴影。
- 单组件 MD 记录具体源码、样式和使用边界；本索引负责当前 Catalog 级分类与数量复核。

## 4. Token 合同

Foundation 新规范使用当前正式基础 Token：

- Typography：`--ds-font-size-12/14/16/20/24`、`--ds-line-height-16/20/24/28/32`
- Spacing：`--ds-space-0/1/2/3/4/5`
- Radius：`--ds-radius-0/4/8/12/16/20`
- Color：当前 `--ds-color-*` Foundation 与语义别名

旧语义字号、Button 专属间距和重复颜色别名只属于文件包兼容层，不再作为新组件合同的正式写法。

## 5. 层级边界

Foundation 只提供通用 UI 能力，不持有页面级业务数据、业务权限、跨模块路由或 Page Layout。存在稳定产品语义时优先使用 `02-application-atomic/`；存在完整受控产品结构时使用 `03-application-module/`。
