---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas 的 `Context Area` Owner。

## 1. 职责

负责：

- 页面标题 / 当前对象或业务域身份；
- 数据更新时间、刷新与刷新状态；
- 页面级主动作、次动作和 More；
- 必要的路径 / 上级信息。

不负责：

```text
Page Mode Switch
SPLIT View Mode Switch
Presentation-specific Settings
Search / Filters / Sort
Business View Tabs
Batch Actions
Row Actions
```

**Page Mode 是页面级状态，但 Page Mode Switch 的物理位置不由 Header 固定持有。** 其位置由 Page Type + Page Mode 组合规范确定。

---

## 2. 标准结构

```text
Context Area
├─ Left
│  ├─ Brand Accent / Identity (when defined)
│  ├─ Title
│  └─ Data Status + Refresh
└─ Right
   └─ Page Actions
      ├─ Primary Action (optional, 0–1)
      ├─ Secondary Action (optional)
      └─ More (optional)
```

新 v2 页面不得为了模式切换而在 Context Area 再增加第二套 View / Page Mode 控件。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Primary text | `color.neutral.fg.4` | #282722 |
| Secondary text | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Focus | `color.blue.2` | #0071E3 |
| Warning / refresh issue | `color.orange.1` | #FF9E00 |
| Standard group gap | `space.3` | 12px |
| Action gap | `space.2` | 8px |

## 4. Local Geometry

```text
Context Area min-height = 48px
Update icon box          = 32 × 32px
Update icon glyph        = 18px
Refresh hit box          = 20 × 20px
Refresh glyph            = 14px
Bottom divider           = 1px
```

这些值属于 Context Area，不进入 Foundation Token。

---

## 5. Title / Data Status

### Title

- 16 / 24px；
- 单行优先；
- 超长使用 ellipsis，并提供访问完整标题的方法；
- 不拼接 Search / Filter 条件；
- 页面没有独立标题价值时，允许由 Page Type 明确使用对象/栏目身份替代，不生成重复标题。

### Data Status

至少覆盖：

```text
normal
refreshing
failed
```

刷新只更新当前数据，不默认重置 Business View、Search、Filters、Sort、Page Mode 或来源上下文。

---

## 6. Page Actions

- 页面级主动作建议最多 1 个；
- 其它页面动作进入 Secondary Action / More；
- 新建、导出、提交等页面级动作可以位于此处；
- 批量动作只有 Selection 有效时出现，并放在数据工作区附近，不迁入 Header；
- Button 视觉复用对应 Button / SystemButton Owner，Header 不复制 Button 内部 Token。

---

## 7. 与 Page Mode 的边界

Page Mode 状态：

```text
PageState.pageMode
```

但 Page Mode Switch 的物理 Owner 由页面组合决定。例如：

```text
LEDGER / LIST
→ List Header / List Toolbar 右侧

LEDGER / SPLIT
→ Left Sidebar / Navigation Header 右侧

SPLIT Right Content
→ 只放 View Mode / Presentation Settings
```

其它 Page Type / Page Mode 未登记物理位置时属于 Spec Gap，不得自动把 Page Mode Switch 塞回 Header。

任一页面在同一时刻最多出现一组 Page Mode Switch；只开放一种模式时不渲染也不占位。

---

## 8. 响应式

最低支持 1024px，并验收浏览器 200% zoom。

空间不足时优先保留：

```text
Title / Identity
Data Status / Refresh
Primary Action
```

低频页面动作可以进入 More。Header 不通过吸收 Data Control 或模式切换解决空间问题。

---

## 9. Accessibility

- Title 使用正确 heading 层级；
- Refresh 必须有可访问名称与 refreshing / disabled 状态；
- More 菜单支持键盘进入、Escape 关闭和焦点回归；
- 更新时间不能只用图标表达；
- 页面动作的 Disabled 原因在业务需要时可被理解。

---

## 10. 禁止事项

- 禁止 Search / Filter / Sort 进入 Context Area；
- 禁止 SPLIT View Mode 或列设置/卡片设置等 Presentation Settings 进入 Context Area；
- 禁止把 Page Mode Switch 作为 v2 Header 固定插槽；
- 禁止 Header 和数据工作区同时渲染两套模式切换；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖任何外部项目源码才能判断 Header 结构。

---

## 11. 验收

- [ ] Header 只表达页面上下文、数据状态和页面动作；
- [ ] Page Mode / View Mode / Presentation Settings 均未混入 Header；
- [ ] 主动作不超过 1 个；
- [ ] Refresh 不重置页面查询上下文；
- [ ] 1024px 与 200% zoom 可访问；
- [ ] 仅凭本 MD + Foundation Token 可以生成。
