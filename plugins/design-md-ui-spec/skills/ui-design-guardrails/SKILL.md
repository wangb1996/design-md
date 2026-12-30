---
name: ui-design-guardrails
description: 依据 design-md v2.0 自包含规范设计、实现或评审 PC 端业务应用 UI。用于工作台、管理、台账、分析、报表、详情，以及列表、卡片、分栏、看板、日历等页面；当需要确定 pageType/pageMode、页面结构、组件几何、状态、响应式、无障碍或设计验收时使用。
---

# design-md UI 生成规范

此 Plugin 内的 `references/design-md/` 是从仓库 **main HEAD 根目录 Normative Markdown 自动镜像生成**的发布快照，而不是可独立维护的第二套规范。仓库内规范唯一事实源是 main 根目录；已安装的离线 Plugin 使用随包快照。不要以外部设计稿、代码库、UI 框架默认值或常见后台模式补齐缺失事实；缺失或冲突时登记 Spec Gap。

## 工作流

1. 读取 [GENERATIVE-SPEC.md](references/design-md/GENERATIVE-SPEC.md)、[应用 UI 框架总纲](references/design-md/00-应用UI框架总纲.md)、[设计 Token](references/design-md/01-设计Token.md)，再读取 [页面生成前置询问](references/design-md/06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md)。
2. 明确或标注假设：Page Mission、`pageType`、角色/权限、可用及默认 `pageMode`、`businessView`、`dataControl`、`dataPresentation`、页面/批量/记录动作、状态矩阵和目标交付格式。
3. 按此顺序读取所需 Owner 文档：Shell → Page Type → Page Mode 或特殊结构 → 所用组件 → 集成模式（仅嵌入时）。使用 `rg --files references/design-md` 定位具体 Markdown；只加载与当前页面有关的文件。
4. 将规范转译为目标产物（方案、Figma 结构或代码）。保持页面的五层运行时模型：`pageType`、`pageMode`、`businessView`、`dataControl`、`dataPresentation`。
5. 按[业务页面迭代与验收时机](references/design-md/06-基础通用规范/04-验收与治理/验收与治理.md#业务页面迭代与验收时机)执行。业务修改默认明确反馈「未测试」，累计到用户要求测试或验证时再实测。明确委托的审查立即进行，规范与工作流维护每轮严格验证。验证阶段按 Owner 文档验证结构、状态、几何、图标资产、响应式、键盘与读屏行为；若缺少确定性答案，列出 Spec Gap 和需要补充的 Owner。

## 结构规则

- 仅使用 `WORKBENCH`、`MANAGEMENT`、`LEDGER`、`ANALYSIS`、`REPORT`、`DETAIL` 作为 `pageType`；仅使用 `LIST`、`CARD`、`SPLIT`、`BOARD`、`CALENDAR` 作为 `pageMode`。不要恢复 `pageLayout`，也不要把 `DETAIL` 或 `COMPOSITE` 当作 `pageMode`。
- 让 Page Type 定义任务与业务内容，让 Page Mode 定义工作 Surface，让组件文档定义 anatomy、状态、交互和局部几何。每项事实只从它的 Normative Owner 获取。
- 使用 `<Token ID> (<resolved value>)` 表达 Foundation 值。Shell、Drawer/Dialog、控件、表格、卡片、页面模式和响应式的专用几何仍从各自 Owner 获取，不能伪造为全局 Token。
- 不使用外部 icon 库名称、Emoji 或字体字符充当正式图标；采用规范中的资产或确定性 SVG geometry/fallback。

## 关键切换规则

- Page Mode Switch 只修改 `PageState.pageMode`。普通模式置于 Query Toolbar / Data Control 的右侧；SPLIT 置于左侧 Locator 的 Search-Control Row 右侧。只开放一个模式时不渲染，也不留占位。
- SPLIT 右侧 View Mode 只修改 `splitState.dataPresentation`，不能与 Page Mode Switch 合并，也不能改写根 `pageMode`。
- Presentation Settings 必须与展示类型对应：DataTable=列设置、CardList=卡片设置、KanbanBoard=看板设置、Calendar=日历设置、Chart=图表设置、Timeline=时间轴设置。没有真实配置项时不渲染。

## 输出与验收

交付设计或实现时，至少提供：页面任务卡、页面结构图、默认态、状态矩阵、交互说明、字段与文案，以及验收清单。代码必须直接实现规范中的 Token、几何、状态与交互，而不是把代码反写成规范来源。

最低验收：支持 1024×576 和 200% 缩放；键盘顺序符合任务顺序；图标按钮有可访问名称；Selected、Error 与 Permission 不仅依赖颜色；不使用整页 `scale()` 或 CSS `zoom` 适配；所有高风险动作有明确反馈和确认。

## 参考资料

`references/design-md/` 包含与本次 main 根目录一致的 Markdown、图片和交互参考。生成前后按 `references/visual-reference-index.md` 选择 `references/visual-assets/standards-showcase/index.html` 场景与同主题配图，排除演示工具栏、示例业务与 legacy-showcase 历史图。优先从 `GENERATIVE-SPEC.md` 开始；再依照其“标准读取顺序”加载对应 Owner。仅使用本 Plugin 随包快照，或者仓库 main 的正式 Normative 文件；两者由同步脚本校验相同，不允许混入旧分支内容。

## SaaS 场景核对
详情抽屉按 ApplicationDetailDrawer 使用头部右侧业务操作，默认不生成 Footer Actions。仅 PRD 明确指定底部操作栏时允许例外。核对窄屏更多菜单与最右关闭，旧代码不得覆盖组件合同。

查询业务视图读取 Foundation Tabs 与 ApplicationQueryToolbar。按有无业务视图、有无反馈交叉验证，不挪用导航或抽屉变体。发生流程历史、账户菜单时分别读取 ApplicationRecordDetailBody、ApplicationPrimaryNavigation。按验收与治理文档逐项检查，记录证据与不适用项。
