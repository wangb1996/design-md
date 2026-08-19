# 历史溯源 / PROVENANCE

> 状态：Informative / Non-normative  
> 本目录**不参与正式页面生成**。

---

## 1. 目录目的

`99-历史溯源/` 用于保存 design-md 与历史产品项目之间的来源映射、同步记录和审计信息。

允许保存：

- 上游 repository 名称；
- commit SHA；
- 原始源码路径；
- Catalog / Registry / Test 路径；
- 规范从哪一次实现或设计决策中提炼；
- 上游与当前 design-md 的差异记录；
- 迁移前后的字段/组件映射。

这些信息用于**维护和追溯**，不是页面生成依赖。

---

## 2. 禁止生成依赖

正式生成器不得通过本目录决定：

- Token 数值；
- 组件 Anatomy；
- 组件尺寸；
- 页面结构；
- Shell 高度；
- Icon / Asset；
- Hover / Focus / Active 状态；
- 响应式策略；
- 页面交互。

如果某项事实只存在于本目录，说明对应正式 Owner 仍存在 Spec Gap，应先补入正式规范。

---

## 3. 与正式规范的关系

```text
Upstream Project / Historical Evidence
              ↓
       99-历史溯源/
              ↓  audit / calibration only
       Normative Owner Docs
              ↓
       Page Generation
```

禁止反向形成：

```text
Generator
→ 99-历史溯源/
→ 原始项目仓库
→ 猜出最终页面
```

---

## 4. 上游变化流程

当原始项目发生变化：

1. 记录变化及来源；
2. 判断这是实现变化还是新的正式设计决策；
3. 如果只是实现差异，不自动修改 design-md；
4. 如果确认升级为设计规范，更新对应 Normative Owner；
5. 完成一致性检查与 Isolation Test；
6. 更新 design-md spec version；
7. 可在本目录保留对应上游映射作为审计记录。

---

## 5. v2.0 迁移目标

v1.x 中散落在组件/Token 文档里的以下字段将逐步迁入本目录：

```text
repository_commit
项目来源
源码路径
生产样式路径
Catalog 路径
测试合同路径
同步提交
Owner（当它指的是上游代码 Owner 时）
Runtime sources of truth
```

正式组件可以保留自己的 **Spec Owner / Responsibility Owner**，但不能把上游源码 Owner 当成生成时事实源。
