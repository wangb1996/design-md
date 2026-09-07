---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 页面上下文区 / ApplicationPageHeader

> Canvas 的 `Context Area` Normative Owner。

## 1. 职责

负责：

- 页面标题 / 当前业务域或对象身份；
- 数据更新时间、刷新与刷新状态；
- 页面级主动作、次动作和 More；
- **页面开放多个 Page Mode 时唯一的 Page Mode Switch 物理插槽**；
- 必要的路径 / 上级信息。

不负责：

```text
SPLIT View Mode Switch
Presentation-specific Settings
Search / Filters / Sort
Business View Tabs
Batch Actions
Row Actions
```

Page Mode 是页面根状态，Page Mode Switch 是页面级全局入口。它固定由 Context Area 持有，不随 LIST / CARD / SPLIT / BOARD / CALENDAR 改变物理位置。

---

## 2. 标准结构

```text
Context Area
├─ Left
│  ├─ Brand Accent / Identity (when defined)
│  ├─ Title
│  └─ Data Status + Refresh
└─ Right
   ├─ Page Actions
   │  ├─ Primary Action (optional, 0–1)
   │  ├─ Secondary Action (optional)
   │  └─ More (optional)
   └─ Page Mode Switch (optional, page-global)
```

Page Actions 与 Page Mode Switch 是两个不同作用域的组，使用明确间距或 Divider 分隔。

Page Mode Switch 仅在当前 Page Type 真实开放两个及以上 Page Mode 时渲染；只有一个模式时整个入口不渲染且不留占位。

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

Page Mode Switch 内部 Button / Toggle 几何由其复用的 Component Owner 持有。

---

## 5. Title / Data Status

### Title

- 16 / 24px；
- 单行优先；
- 超长使用 ellipsis，并提供访问完整标题的方法；
- 不拼接 Search / Filter 条件；
- 页面没有独立标题价值时，可由 Page Type 明确使用对象/栏目身份替代。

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

- 页面级主动作最多 1 个 Primary；
- 其它页面动作进入 Secondary / More；
- 新建、导出、提交等页面级动作可按权限出现；
- 批量动作贴近 Selection / Data Display，不迁入 Header；
- Button 视觉复用 Button / SystemButton Owner。

---

## 7. Page Mode Switch 合同

状态：

```text
PageState.pageMode
```

可选值：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

规则：

- 只显示当前 Page Type 实际开放的模式；
- 当前模式有明确 Selected / Current；
- LIST / CARD / SPLIT / BOARD / CALENDAR 下物理位置不变；
- 切换默认保留可兼容的 Business View、Search、Filters、Sort、Permission Scope、来源和滚动状态；
- 任一页面同一时刻最多一组 Page Mode Switch；
- 不在 QueryToolbar、List/Card/Board/Calendar Surface 或 SPLIT Left/Right 再复制。

明确区分：

```text
Page Mode Switch
→ changes PageState.pageMode

SPLIT View Mode Switch
→ changes splitState.dataPresentation

Presentation Settings
→ changes current Presentation display settings
```

---

## 8. 响应式

最低支持 1024px，并验收浏览器 200% zoom。

空间不足时优先保留：

```text
Title / Identity
Data Status / Refresh
Primary Action
Page Mode Switch（当存在多个模式时）
```

低频页面动作可进入 More。Page Mode 不得因为窄屏被移到 Data Control 或 SPLIT Sidebar；必要时允许本组自身紧凑化，但功能和当前状态必须可访问。

---

## 9. Accessibility

- Title 使用正确 heading 层级；
- Refresh 有可访问名称与 refreshing / disabled 状态；
- More 支持键盘进入、Escape 关闭和焦点回归；
- Page Mode Switch 有明确 group label，各项可读出当前状态；
- Page Mode、View Mode、Presentation Settings 的可访问名称必须不同；
- 更新时间不能只靠图标表达。

---

## 10. 禁止事项

- 禁止 Search / Filter / Sort 进入 Context Area；
- 禁止 SPLIT View Mode 或列设置/卡片设置等 Presentation Settings 进入 Context Area；
- 禁止把 Page Mode Switch 移入 QueryToolbar / List Header / Card Toolbar / Board Toolbar / Calendar Toolbar；
- 禁止把 Page Mode Switch 移入 SPLIT Left Sidebar 或 Right Content；
- 禁止重复渲染两组 Page Mode；
- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码才能判断 Header 结构。

---

## 11. 验收

- [ ] Context Area 包含 Page Context + Page Actions；
- [ ] 开放两个及以上 Page Mode 时，唯一 Page Mode Switch 位于 Page Actions 右侧；
- [ ] 只有一个模式时没有按钮、容器或占位；
- [ ] 切换到 SPLIT 后 Page Mode 仍留在相同 Context Area 位置；
- [ ] View Mode / Presentation Settings 未混入 Header；
- [ ] 主动作不超过 1 个；
- [ ] Refresh 不重置页面查询上下文；
- [ ] 1024px 与 200% zoom 可访问；
- [ ] 仅凭本 MD + Foundation Token 可以生成。
