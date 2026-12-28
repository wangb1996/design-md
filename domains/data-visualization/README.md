# 可视化大屏设计规范

适用于独立大屏、全屏驾驶舱及其弹窗。业务应用内的图表和数据看板走 [PC SaaS](../pc-saas/README.md)。

| 文档 | 使用边界 |
|---|---|
| [规则与确认记录](candidates-候选规则.json) | 保留历史文件名。逐条按 status、scope 和 decision 判断，当前 7 条 confirmed。 |
| [设计合同](design-contract-大屏候选设计合同.md) | 查画布、三主题、首页、地图、弹窗和组件装配。历史试验与候选条款保持原状态。 |
| [设计变量目录](token-catalog-设计变量目录.md) · [原始值](token-observations-Token原始观测.json) | 88 项本地变量、264 个模式值的观测记录，不能推断所有实例已验证。 |
| [组件索引](component-index-组件索引.json) | 用于查找定义和节点，来源覆盖仍为局部。 |
| [规范缺口](gaps-规范缺口.md) | 未决事项与复核记录，按适用范围补证。 |

以上六份文件在此维护。[生成与优化流程](https://github.com/wangb1996/gongzuoliu/tree/main/04-workflows/data-visualization)、[实现代码、观测证据和回归入口](https://github.com/wangb1996/gongzuoliu/tree/main/02-design-systems/data-visualization)由工作流仓库维护。原始材料来自 [gongzuoliu 的迁移基线](https://github.com/wangb1996/gongzuoliu/tree/72176f186d0f76ff95aa1023d79f0081a2875346/02-design-systems/data-visualization)。正文内指向该版本的链接用于追溯来源，实际执行按任务锁定工作流版本。

维护时保留原规则 ID、适用条件和决策记录。新增或调整确认项须有审批证据。更新后在工作流仓库刷新来源锁定与兼容副本，验证生成、优化及安装流程。

[返回设计规范中心](../../README.md)
