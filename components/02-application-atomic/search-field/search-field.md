---
component_id: search-field
system_layer: application-atomic
category: entry-components
spec_version: v2.0.0-draft
---

# 搜索框 / SearchField

## 1. 定位

SearchField 是普通文本检索的共享紧凑输入外壳，统一搜索图标、输入框、可访问名称、尺寸、圆角和 Focus 反馈。上层 Module / Page 只负责搜索作用域、提交时机和查询数据。

---

## 2. Anatomy

```text
SearchField
├─ Search Icon
├─ Input
└─ Clear Action (conditional)
```

Reference DOM：

```html
<label data-component-id="search-field" data-state="default">
  <span data-component-part="search-icon" aria-hidden="true"></span>
  <input data-component-part="input" type="search" />
  <button data-component-part="clear" type="button" aria-label="清除搜索"></button>
</label>
```

`Clear Action` 仅在有值且产品允许清除时渲染；不存在时不留占位。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Text | `color.neutral.fg.4` | #282722 |
| Placeholder / muted | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Hover surface | `color.neutral.bg.3` | #F2F2EF |
| Focus border | `color.blue.2` | #0071E3 |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Horizontal padding | `space.3` | 12px |
| Internal gap | `space.1` | 4px |
| Radius | `radius.16` | 16px |

---

## 4. Local Geometry

以下值属于 SearchField Owner：

```text
height = 32px
search icon = 16px
clear action hit box = 24px
border = 1px
```

只保留一个紧凑工作栏形态，不提供 expandable / collapsed / large 等未登记 Variant。

---

## 5. States

```text
default
hover
focus-within
disabled
has-value
```

- Default：白色 Surface + 1px Border；
- Hover：使用 `color.neutral.bg.3 (#F2F2EF)` 作为中性反馈，不改变布局；
- Focus-within：**仅把现有 Border 切换为 `color.blue.2 (#0071E3)`，不增加外层矩形 Focus ring / box-shadow ring；**
- Disabled：保留结构，不允许提交；文字/图标使用弱化中性色，具体透明度不得通过未登记全局 alias 隐式决定；
- Input 本身不绘制第二个 outline；Focus 由 SearchField 外壳的 Border 状态表达。

---

## 6. 交互合同

- 支持受控或非受控 value；
- 输入变化只更新输入值；
- SearchField 不决定“实时搜索还是提交搜索”；
- 页面标准查询默认由所属 Query Module 在 Enter 或明确搜索动作时提交；
- Clear Action 仅负责清空输入并向上层回传清除语义；
- SearchField 不保存业务 Filter 状态。

---

## 7. 使用边界

- 普通文本搜索复用 SearchField，不复制第二套搜索输入外壳；
- 上层 Module 可以控制宽度、flex 和摆放位置，但不得重新设计 SearchField 的 Surface、Border、Radius 或 Focus；
- SearchField 不承载筛选、排序、Page Mode 或 Business View；
- 页面不得使用 `--application-* / --ui-*` 重新覆盖本组件。

---

## 8. 响应式与 A11y

- Compact 下仍保持 32px 高度和 14px Body；
- 宽度由父容器约束，Input 使用 `min-width: 0`；
- 200% zoom 下输入、清除按钮和 Focus Border 可识别；
- 必须有可访问名称，可由可见 Label 或 `aria-label` 提供；
- Search Icon 为装饰时使用 `aria-hidden="true"`；
- 清除按钮必须保持可见焦点反馈，不能因为 SearchField 外壳不使用外层 ring 而移除按钮自身的键盘焦点可见性。

---

## 9. 验收

- [ ] 仅使用 Foundation Token + 本地几何即可还原；
- [ ] 高度 32px、Radius 16px；
- [ ] Body 14/20px；
- [ ] Hover 为中性反馈；
- [ ] Focus-within 只切换 blue.2 Border，不增加外层矩形 Focus ring；
- [ ] Input 不绘制第二个 outline；
- [ ] Clear Action 有独立可访问名称与键盘焦点反馈；
- [ ] 不存在 `--application-* / --ui-*` Normative 依赖；
- [ ] 不需要外部源码才能确定组件。
