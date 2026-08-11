# Controlled Variation 实验分支说明

> 分支：`Jnfuwfdh`  
> 实验版本：`CV.1`  
> 基线：`main / v1.3.2`  
> 目标：约 70% 固定产品 DNA + 约 30% 受控变化，让相同需求每次生成大体一致但不完全相同。

本分支只用于实验“受控变化生成”。`main` 继续保持严格规范，不受本分支修改影响。

## 分支读取顺序

```text
README.md
→ EXPERIMENTAL_CONTROLLED_VARIATION.md
→ 00-应用UI框架总纲.md
→ 06-基础通用规范/03-受控变化生成/受控变化生成.md
→ 06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md
→ Token / Viewport / Shell / Component / Layout
→ 当前 Page Type MD
→ 若当前 Page Type 存在“<页面类型>-受控变化.md”，继续读取该 Variation Profile
→ 业务页面生成
```

当前已登记的 Page Type Variation Profile：

```text
WORKBENCH
→ 05-页面类型/01-工作台/工作台-受控变化.md
```

后续 MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL 的变化候选应分别维护在自己的 Page Type 目录，不继续堆进全局受控变化文件。

当本分支的“受控变化生成”规则与基线中仅针对生成自由度的保守规则发生冲突时，以本分支的受控变化规则为准；当某个 Page Type 的 Variation Profile 与通用变化合同存在更具体的候选定义时，以 Page Type Variation Profile 为准。

但任何实验规则都不得覆盖：

- Design Token；
- Application Shell；
- 权限语义；
- 可访问性；
- 响应式底线；
- 正式组件基本交互合同。

## 默认实验行为

```text
variationLevel = moderate
variationBudget = 2–4 dimensions / generation
outputFormat = HTML
```

未指定设计细节时，生成器可以在已登记 Allowed Variants 中自行选择，不需要为了 Metric 数量、Chart Type、卡片列数等普通设计项反复询问。

`variationSeed` 可以用于记录和近似复现某次构图，但不属于运行时五层页面模型。

## 实验成功标准

对同一业务输入连续生成多次时：

- 应明显属于同一个 SupervisionPlatform 产品家族；
- Page Type 身份与核心业务语义保持稳定；
- 不应每次得到完全相同的构图；
- 变化应集中在局部组合、强调、密度、图表选择和区域比例；
- 默认一次只变化 2–4 个维度；
- 不允许为了制造差异而改变权限、数据含义、Shell 或基础 Design System。

本分支的实验规则在人工验证前不得自动合并回 `main`。