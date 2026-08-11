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
→ 业务页面生成
```

当本分支的“受控变化生成”规则与基线中仅针对生成自由度的保守规则发生冲突时，以本分支的受控变化规则为准；但它不得覆盖 Design Token、Application Shell、权限语义、可访问性、响应式底线和正式组件基本交互合同。

## 实验成功标准

对同一业务输入连续生成多次时：

- 应明显属于同一个 SupervisionPlatform 产品家族；
- Page Type 身份与核心业务语义保持稳定；
- 不应每次得到完全相同的构图；
- 变化应集中在局部组合、强调、密度、图表选择和区域比例；
- 不允许为了制造差异而改变权限、数据含义、Shell 或基础 Design System。

本分支的实验规则在人工验证前不得自动合并回 `main`。