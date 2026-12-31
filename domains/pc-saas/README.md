# PC SaaS 设计规范

[配置与预览工作区](../../03-页面布局/07-复合布局/复合布局.md#配置与预览工作区) · [报表模板与结果视图](../../05-页面类型/05-报表页面/报表页面.md#报表模板与结果视图) · [条件组与已保存视图](../../components/03-application-module/application-query-toolbar/application-query-toolbar.md#条件组与已保存视图)

[全局视觉一致性联合验收](../../06-基础通用规范/04-验收与治理/验收与治理.md#全局视觉一致性联合验收)

[复杂内容与极端场景](../../06-基础通用规范/01-视口适配/视口适配.md#复杂内容与极端场景)

[表单校验与操作反馈](../../06-基础通用规范/03-系统状态页面/系统状态页面.md#表单校验与操作反馈)

[键盘操作与焦点恢复](../../06-基础通用规范/07-交互表面/交互表面.md#键盘操作与焦点恢复)

[双主题表面与状态保持](../../06-基础通用规范/06-主题适配/主题适配.md#双主题表面与状态保持) · [窄屏重排与缩放恢复](../../06-基础通用规范/01-视口适配/视口适配.md#窄屏重排与缩放恢复)

[全局动效与中断恢复](../../06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)

[滚动与拖动交互](../../06-基础通用规范/01-视口适配/视口适配.md#滚动与拖动交互)

[弹层定位与关闭](../../06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)

[页面视觉层级与排版间距](../../06-基础通用规范/07-交互表面/交互表面.md#页面视觉层级与排版间距)

[组件视觉状态组合](../../06-基础通用规范/07-交互表面/交互表面.md#组件视觉状态组合)

[异常与空状态选择](../../06-基础通用规范/03-系统状态页面/系统状态页面.md#异常与空状态选择)

[跨页面切换与恢复](../../06-基础通用规范/03-系统状态页面/系统状态页面.md#跨页面切换与恢复)

[设计还原与证据](../../06-基础通用规范/04-验收与治理/验收与治理.md#设计还原与证据) · [产品原型的设计转换](../../GENERATIVE-SPEC.md#产品原型的设计转换) · [六类页面选择与状态核对](../../GENERATIVE-SPEC.md#六类页面选择)

[分析与报表的选择](../../05-页面类型/04-分析页面/分析页面.md#分析与报表的选择) · [联动示例](../../05-页面类型/04-分析页面/分析页面.md#联动示例) · [主题与前景映射](../../06-基础通用规范/06-主题适配/主题适配.md#主色与交互前景)

[分栏右侧记录详情](../../components/03-application-module/application-page-layout-container/application-page-layout-container.md#分栏右侧记录详情) · [分栏示例](../../references/visual-assets/standards-showcase/index.html#record-pane) · [独立详情页](../../references/visual-assets/standards-showcase/index.html#record-page)

[汇总报表示例](../../05-页面类型/05-报表页面/报表页面.md#汇总报表示例) · [按维度汇总](../../references/visual-assets/standards-showcase/index.html#report) · [明细下钻](../../references/visual-assets/standards-showcase/index.html#report-detail)

[PC 页面交互参考](../../references/visual-assets/standards-showcase/index.html) · [28 个场景及浅深配图](../../references/visual-reference-index.md)。下载 HTML 后可离线切换页面与主题。

[独立设置页](../../05-页面类型/03-管理页面/管理页面.md#独立设置页)使用分类分栏和分组表单。查看[系统设置](../../references/visual-assets/standards-showcase/index.html#system-settings)及[未保存切换保护](../../references/visual-assets/standards-showcase/index.html#settings-pending)。

查询栏按钮固定显示「排序」，当前选项由悬停提示、读屏描述和菜单勾选反馈。「更多筛选」和「自定义筛选项」在「更多」下方打开，列设置在自己的按钮下方打开。三者均为非模态浮层，无遮罩。自定义筛选项与列表列设置复用 Tab 栏的拖动排序，保存后生效。见[交互规则](../../components/03-application-module/application-query-toolbar/application-query-toolbar.md#筛选和列设置排序)。

[台账模板的组件组合](../../GENERATIVE-SPEC.md#台账模板的组件组合)覆盖查询、五种呈现、普通详情、流程详情及新建表单。

[工作台与待办的组件组合](../../GENERATIVE-SPEC.md#工作台与待办的组件组合)说明总览、指标下钻、全部待办与来源恢复。

适用于桌面业务应用及其中的工作台、数据看板、分析和报表。独立全屏驾驶舱转到[可视化大屏](../data-visualization/README.md)。

1. 先读[生成合同](../../GENERATIVE-SPEC.md)、[框架总纲](../../00-应用UI框架总纲.md)与[设计变量](../../01-设计Token.md)。
2. 按任务选取[应用外层](../../02-应用外层框架/)、[页面布局](../../03-页面布局/)、[集成模式](../../04-集成模式/)、[页面类型](../../05-页面类型/)与[基础通用规范](../../06-基础通用规范/)。
3. 查阅[组件](../../components/README.md)与[参考资产](../../references/)，执行[生成与审查流程](https://github.com/wangb1996/gongzuoliu/tree/main/04-workflows/pc-saas)。

现有 v2.0 草案、组件路径与插件范围保持不变。修改规范时直接维护上述来源，按原流程更新插件镜像与测试。

[返回设计规范中心](../../README.md)
