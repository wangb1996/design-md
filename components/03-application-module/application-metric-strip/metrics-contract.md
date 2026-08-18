# Metrics 区域补充合同

## 1. 角色

Metrics 是 Canvas 的可选展示区，用于快速理解当前业务口径下的关键数字与状态。默认只读，不承担导航职责。

## 2. 五类语义

| 类型 | 适用组件 |
| --- | --- |
| numeric | 基础数值型指标 |
| icon | 带图标的数值/状态概览 |
| primary-secondary | 主指标 + 次指标 |
| status | 状态分布或状态摘要 |
| progress | 进度、趋势、小型图形 |

仓库现有 `application-metric-primary-secondary / status / trend / chart / strip` 继续复用，不新增重复组件。

## 3. 交互

- 默认无点击；
- 默认 `cursor: default`；
- 若业务确需跳转，必须把可交互区域做成明确链接/按钮，而不是让整张指标卡隐式可点；
- 指标不直接修改筛选条件。

## 4. 布局

- 单个 Metrics 区建议 4–6 张卡片；
- 同一区域卡片等高；
- 数值精度、单位和更新时间口径一致；
- 窄屏可换行，但不得把核心指标压缩到不可读。
