---
component_id: application-page-header
system_layer: application-module
category: application-content-components
spec_id: PAGE.UPDATE_ACTION
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# 数据更新与操作 / ApplicationPageHeader

## 1. 组件定位

`ApplicationPageHeader` 是应用内容区顶部的页面级数据更新时间与操作模块。

项目 Catalog 当前明确登记它负责：

- 数据更新时间；
- 刷新；
- 页面主要动作；
- 更多页面级动作；
- `compact` 缩略呈现。

搜索、筛选与正式列表查询控制不属于本组件，统一由 `ApplicationQueryToolbar` 持有。

## 2. 项目事实源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.jsx`
- 样式：`apps/web/src/shared/ui/application/ApplicationPagePrimitives.module.css`
- 应用 Token：`apps/web/index.css`
- 合同测试：`apps/web/src/shared/ui/application/applicationPagePrimitivesContract.test.mjs`
- Owner：`shared/ui/application`
- 同步提交：`32c20377d947425c223b1da2c7c9c7efb9f935bc`

> 本文件记录用于文档生成与组件重建的稳定合同，不复制生产 CSS Module 类名或 React 实现细节。

## 3. Ownership / 能力边界

正式职责：

```text
ApplicationPageHeader
├─ Update Context
│  ├─ Updated Time
│  ├─ Updated Meta(optional)
│  └─ Refresh(optional)
└─ Page Actions
   ├─ Primary Action(optional)
   └─ More Actions(optional)
```

不属于本组件的正式职责：

```text
Search
Filter
Sort
Query Summary
Advanced Filter
正式列表 View Control
```

上述能力由 `ApplicationQueryToolbar` 等对应组件持有。

### 当前生产兼容能力

当前 `ApplicationPageHeader` JSX 仍保留：

- `headerLead`
- `headerSupplement`
- `viewModes / activeViewMode / onViewModeChange`

并会在 Actions 区渲染 `ApplicationViewModeMenu`。

但项目 Catalog 对本组件的维护边界已经明确：“搜索、筛选与视图切换统一交给 `ApplicationQueryToolbar`”。因此 design-md 将 `View Mode Menu` 登记为 **current-production compatibility slot**，用于准确描述现有实现，不作为新页面的首选装配方式。

## 4. 当前生产输入合同

### 4.1 Catalog 核心 Props

- `updatedAt: string` — 数据更新时间；
- `variant?: 'default' | 'compact'`；
- `updatedAtMeta?: string` — 可选业务日期或时间说明；
- `primaryAction?: string` — 右侧主要业务动作；
- `moreActions?: Action[]` — 更多页面级动作。

### 4.2 当前 JSX 扩展输入

生产实现还接收：

- `headerLead?: ReactNode`
- `onRefresh?: () => void`
- `onPrimaryAction?: () => void`
- `viewModes?: ViewMode[]`
- `activeViewMode?: string`
- `onViewModeChange?: (value) => void`
- `headerSupplement?: ReactNode`
- `onMoreAction?: (action) => void`
- `className?: string`

这些字段用于描述当前真实组件实现；其中 View Mode 相关能力遵循上一节的兼容边界。

## 5. Anatomy / 稳定内部结构

```text
ApplicationPageHeader
├─ Leading
│  ├─ Header Lead(optional)
│  └─ Update Group
│     ├─ Update Icon(default only)
│     └─ Update Copy
│        ├─ Label「数据更新时间」
│        └─ Time Row
│           ├─ Updated Time
│           ├─ Updated Meta(default only, optional)
│           └─ Refresh(optional)
└─ Actions
   ├─ Header Supplement(optional)
   ├─ Primary Action(optional)
   ├─ View Mode Menu(optional, compatibility)
   └─ More Actions(optional)
```

顺序规则：

1. `Leading` 永远在左，`Actions` 永远在右；
2. `Header Lead` 如存在，位于更新时间组之前；
3. `Update Icon` 只在 `default` 出现；
4. 固定文案“数据更新时间”位于时间值上方；
5. Refresh 与更新时间值处于同一 `Time Row`；
6. Actions 的稳定顺序为 Supplement → Primary → Compatibility View Menu → More；
7. 业务页面不得把搜索框或筛选字段塞入 Update Group。

## 6. 文档生成 Reference DOM

以下 `data-component-part` 是 design-md 的确定性生成标记，不要求生产仓库修改 DOM：

```html
<header data-component-id="application-page-header" data-variant="default">
  <div data-component-part="leading">
    <div data-component-part="header-lead"></div>
    <div data-component-part="update-group">
      <span data-component-part="update-icon" aria-hidden="true"></span>
      <span data-component-part="update-copy">
        <small data-component-part="update-label">数据更新时间</small>
        <span data-component-part="time-row">
          <strong data-component-part="updated-time"></strong>
          <small data-component-part="updated-meta"></small>
          <button data-component-part="refresh" type="button" aria-label="刷新数据"></button>
        </span>
      </span>
    </div>
  </div>
  <div data-component-part="actions">
    <div data-component-part="header-supplement"></div>
    <button data-component-part="primary-action" type="button"></button>
    <div data-component-part="view-mode-compat"></div>
    <button data-component-part="more-action" type="button" aria-label="更多操作"></button>
  </div>
</header>
```

Optional Part 没有业务输入时应直接省略，不使用空白占位撑结构。

## 7. Geometry / 确定性几何

当前项目 `main` 稳定几何：

| Part | 合同 |
| --- | --- |
| Header 最小高度 | `--application-content-header-height` = 48px |
| Header 布局 | Flex / center / space-between |
| Header Gap | `--application-space-3` = 12px |
| Header Bottom Padding | `--application-space-2` = 8px |
| Header Divider | `1px solid --application-border` |
| Leading Gap | `--application-space-4` = 16px |
| Update Group Gap | `--application-space-2` = 8px |
| Update Icon | 32 × 32px |
| Update Icon Radius | `--ds-radius-16` |
| Update Icon Glyph | 18 × 18px |
| Update Copy Row Gap | 0 |
| Time Row Gap | `--application-space-2` = 8px |
| Updated Time | Title 字号，700，20px line-height |
| Refresh Button | 20 × 20px |
| Refresh Glyph | 14 × 14px |
| Actions Gap | `--application-space-2` = 8px |

## 8. Visual Contract

### Update Icon

- Background：`--application-warning` 12% 混入透明背景；
- Foreground：`--application-warning`；
- 使用圆形 32px 容器；
- 当前生产 Icon 语义为 Clock。

### Update Copy

- `update-label`：Muted / Meta；
- `updated-time`：Text / Title / 700；
- `updated-meta`：Muted / Meta / nowrap；
- Refresh 为 Icon Button，不显示第二个“刷新”文字标签。

### Actions

- `primary-action` 使用 Application Primary Button；
- `more-action` 使用 Secondary Icon Button + DropdownMenu；
- Header 自身不建立 Card Surface、Radius 或装饰性 Shadow；
- Header 层级由底部分割线而不是卡片化表达。

## 9. Variant

### `default`

```text
Update Icon +
数据更新时间
Updated Time + Updated Meta(optional) + Refresh(optional)
```

- 显示 Update Icon；
- `updatedAtMeta` 有值时可见；
- Update Copy 使用纵向 Grid；
- Actions 按正常右对齐结构渲染。

### `compact`

生产合同：

- 隐藏 Update Icon；
- 不显示 Updated Meta；
- `Update Copy` 改为水平 Flex，`gap = --application-space-2`；
- Header 使用 `margin-inline: calc(--application-space-3 * -1)`；
- 同时补回 `padding-inline: --application-space-3`；
- 目的：在共享窄内容区中让底部分割线拉通到当前导航内容宽度；
- Header 的 Page Type / 业务职责不改变。

## 10. More Actions Overlay

当前生产 `ApplicationPageHeader` 的 More Actions 复用共享 Application DropdownMenu：

- Panel 宽度：220px；
- Radius：`--ds-radius-16`；
- Background：`--application-elevated`；
- Padding：6px；
- Menu Item 最小高度：34px；
- Item Padding：7px 10px；
- Overlay Shadow：生产实现为 12px / 32px 的中性透明阴影；
- Overlay 的具体键盘与选择行为归 DropdownMenu Owner，本组件只提供动作内容与回调。

## 11. State / Interaction

稳定状态：

```text
default
compact
refresh-available
primary-action-available
more-actions-available
```

交互合同：

- Refresh 通过 `onRefresh` 上报；
- Primary Action 通过 `onPrimaryAction` 上报；
- More Action 通过 `onMoreAction(action)` 上报；
- View Mode 兼容插槽通过 `onViewModeChange` 上报；
- 组件不自己加载数据、不修改 URL、不管理查询状态；
- 当 `updatedAt` 缺失时，当前生产 JSX 有 `--:--:--` 显示兜底，但业务生成阶段仍应尽量提供真实更新时间；
- Icon-only Refresh / More 必须保留可访问名称。

## 12. 与 ApplicationQueryToolbar 的边界

推荐新页面：

```text
ApplicationPageHeader
  = 更新时间 + 页面动作

ApplicationQueryToolbar
  = Tabs + 查询摘要 + 排序 + 筛选 + 搜索 + 正式列表视图控制
```

如果为了还原已有生产页面必须消费 Header 的 `viewModes` 兼容能力，可以使用，但不得据此把 View Mode 永久归属重新定义回 PageHeader。

## 13. Controlled Preview

组件中心 Catalog 当前预览 Preset：

- `default`：更新时间、刷新、新建与更多操作；
- `compact`：去除更新时间图标并拉通底部分割线。

“新建”等文字只属于当前组件预览示例，不自动成为所有业务页面的 Primary Action。

## 14. 生成验收

- [ ] 仅凭本 MD + CSS + Token 可以重建 Leading / Update Group / Actions；
- [ ] Header 最小高度为 48px；
- [ ] Update Icon 为 32px，Glyph 为 18px；
- [ ] Refresh 为 20px Icon Button，Glyph 为 14px；
- [ ] 更新时间标签与值的层级正确；
- [ ] `compact` 隐藏 Icon 与 Meta，并拉通 Divider；
- [ ] Header 不被错误卡片化；
- [ ] Search / Filter 不进入本组件；
- [ ] View Mode 被明确识别为当前生产兼容能力，而非新页面首选归属；
- [ ] 所有业务动作仅通过回调上报。
