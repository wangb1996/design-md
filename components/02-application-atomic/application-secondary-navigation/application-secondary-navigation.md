---
component_id: application-secondary-navigation
system_layer: application-atomic
ued_id: UED-CMP-NAV-004
spec_id: APPLICATION.SECONDARY_NAV
category: application-secondary-navigation
repository_commit: 86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c
generation_policy: document-only-with-controlled-mock
---

# 应用二级导航 / TopNavigationSecondaryNav / Module Row

## 1. 组件定位

应用二级导航负责当前应用内的 **左侧模块切换 + 右侧平级 Tab 切换**。左侧模块切换是一级重要结构，不得在生成时省略成一个普通小图标。

标准文档预览使用可切换形态，Mock 数据固定为：

- 当前模块：`模块名称`
- 模块菜单：`模块 A / 模块 B / 模块 C`
- Tabs：`Tab 1 / Tab 2`

Mock 数据只补内容，不改变真实生产几何和交互。

## 2. 生成硬约束

只能使用本 MD、同目录 CSS、Design Token 与所列组成组件文档。

- 标准预览必须显示左侧模块切换 Trigger 的 **图标块、模块名称、上下切换 Chevron**。
- 模块切换左侧图标块属于**项目固定视觉合同**：32×32 深色背景、8px 圆角、18px 白色语义 SVG；不得绑定应用 Accent、不得改成淡色 Logo 背景、不得由生成器重新配色。
- 不得把模块切换缩减成孤立的 32px icon-only 按钮。
- 右侧平级导航示例必须使用 `Tab 1 / Tab 2`，不能写成“模块1 / 模块2”。
- Tab Active 只能是文字加粗 + 80×2px 下划线，禁止胶囊/实色背景。

## 3. 仓库来源

- 源码：`apps/web/src/widgets/navigation/ui/TopNavigationSecondaryNav.jsx`
- 生产 CSS：`apps/web/styles/02-navigation.css`
- UED Spec：`APPLICATION.SECONDARY_NAV`
- 同步提交：`86c161d401a14425d3b3cb9e2e8a5e8faad4bd0c`

当前生产 JSX 使用 `SidebarProvider + SidebarMenuButton + DropdownMenu` 组合模块切换；Trigger 内含 SelectedModuleIcon、模块 Label 与 `ChevronsUpDownIcon`。菜单项选中当前模块时阻止重复选择，禁用项也阻止选择。

## 4. 标准结构

```html
<nav data-component-id="application-secondary-navigation" aria-label="应用二级导航">
  <div data-component-part="module-heading">
    <button
      data-component-part="module-switch-trigger"
      aria-label="切换模块"
      aria-expanded="false"
    >
      <span data-component-part="module-switch-icon">
        <!-- 18px 模块 SVG -->
      </span>
      <span data-component-part="module-switch-copy">
        <span data-component-part="module-switch-label">模块名称</span>
      </span>
      <span data-component-part="module-switch-chevron" aria-hidden="true">
        <!-- 14px ChevronsUpDown SVG -->
      </span>
    </button>

    <div data-component-part="module-switch-panel" data-state="closed" hidden>
      <button data-component-part="module-switch-item" aria-current="page">模块 A</button>
      <button data-component-part="module-switch-item">模块 B</button>
      <button data-component-part="module-switch-item">模块 C</button>
    </div>
  </div>

  <div data-component-part="tabs-viewport">
    <div data-component-part="tabs-list">
      <button data-component-part="tab" aria-selected="true">Tab 1</button>
      <button data-component-part="tab" aria-selected="false">Tab 2</button>
    </div>
  </div>
</nav>
```

## 5. 二级导航外框

| 属性 | 规范 | 浅色基准 |
| --- | --- | --- |
| 高度 | `--ui-shell-application-subnav-height` | Standard 48px / Compact 40px |
| 宽度 | 100% | 占满应用壳层 |
| 布局 | flex | 左模块切换 + 右 Tabs |
| Align | center | 垂直居中 |
| 主 gap | `--ui-shell-module-row-gap` | Standard 20px / Compact 12px |
| Padding | Responsive Token | Standard 8 / 12px；Compact 4 / 8px |
| 背景 | `--application-canvas` | #fbfaf8 |
| 底边 | `--ui-shell-divider` | 1px Border |
| 阴影 | none | 不悬浮 |

## 6. 左侧模块切换 Trigger（重要）

### 6.1 外部几何

| 属性 | 规范 |
| --- | --- |
| width | auto |
| min-width | Standard 168px / Compact 148px |
| height / min-height | Standard 40px / Compact 32px |
| display | inline-flex |
| align-items | center |
| justify-content | flex-start |
| gap | 8px |
| padding | 4px 8px 4px 4px |
| border | 0 |
| radius | 12px |
| background | transparent |
| shadow | none |

生产 CSS 对 menu/static 形态显式移除玻璃背景与 hover/open 阴影；因此**不要给模块 Trigger 自行增加悬浮胶囊背景**。

### 6.2 左侧图标块

- 32×32px；flex 0 0 32px；居中网格。
- 圆角 8px。
- 背景为当前生产实现深色 `--ui-shell-module-switch-icon-background`。
- 前景 `--ui-shell-module-switch-icon-foreground`。
- 内部模块 SVG 为 18×18px。
- 图标 glyph 由当前模块的 `SelectedModuleIcon` 语义决定，但**图标样式固定**：18×18px、白色、置于项目固定深色 32×32 图标块中。
- Mock 预览没有业务模块图标时，可使用简单 18px 语义 SVG；只允许替换 glyph，不允许修改图标块背景、前景、尺寸和圆角。
- 标准 Mock 预览的 fallback 模块 glyph 固定为：

```html
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="7" height="7" rx="1.5" />
  <rect x="14" y="3" width="7" height="7" rx="1.5" />
  <rect x="3" y="14" width="7" height="7" rx="1.5" />
  <rect x="14" y="14" width="7" height="7" rx="1.5" />
</svg>
```

- Chevron 固定使用 `ChevronsUpDown` 几何，不得换成单个箭头：

```html
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="m7 9 5-5 5 5" />
  <path d="m7 15 5 5 5-5" />
</svg>
```

### 6.3 模块名称与 Chevron

- 模块文案容器 `min-width:0; display:grid; gap:1px; text-align:left`。
- 模块名称：16/20px、700、`--application-text`、不换行。
- Chevron：14px，置于 Trigger 最右；`margin-left:auto`。

## 7. 模块切换面板（打开状态）

模块切换不是小 Popover。当前桌面实现把 DropdownMenu 内容固定成从应用壳层下方开始的左侧纵向面板：

| 属性 | 规范 |
| --- | --- |
| position | fixed |
| top | `--ui-shell-application-total-height` = Standard 164px / Compact 136px |
| left | no-sidebar 基线为 0 |
| bottom | 0 |
| width | 392px |
| height | `calc(100vh - var(--ui-shell-application-total-height))` |
| max-width | 不超过 `100vw`；Overlay 通用合同进一步保留 viewport gutter |
| display | grid；align-content:start |
| gap | 2px |
| padding | 12px |
| background | `--ui-shell-module-switch-panel-background` = 当前白色 Surface |
| border | 0；仅右侧 1px `--ui-shell-module-switch-panel-border` |
| radius | 0 |
| shadow | none |
| overflow-y | auto |

面板必须覆盖在内容区上方，**不能把二级导航撑高，也不能推动 Canvas 横向位移**。

### 7.1 菜单项

- width 100%；min-height 40px。
- grid：`minmax(0,1fr) auto`；align center；gap 8px。
- padding 8px 12px；radius 12px；border 0。
- 默认：transparent；14px / 22px；400；`--application-text`。
- hover/focus：`--ui-shell-module-switch-item-hover`。
- active：`--ui-shell-module-switch-item-active` + `--ui-shell-module-switch-item-active-text` + 700。
- 当前选中项再次点击不切换；disabled 项不切换。

## 8. 右侧 Tabs

### 8.1 Tabs 容器

- `tabs-viewport`：`min-width:0; flex:1 1 auto; overflow:hidden`。
- `tabs-list`：高 48px；inline-flex；左对齐；gap 8px；padding 0；透明背景；只允许横向滚动。
- 标准 Mock 文案：**Tab 1 / Tab 2**。

### 8.2 单 Tab

| 属性 | 默认 | Hover / Active |
| --- | --- | --- |
| 高度 | 32px | 32px |
| Padding | 6px 12px | 不变 |
| gap | 4px | 不变 |
| 字号 / 行高 | 14 / 20px | 14 / 20px |
| 字重 | 400 | 700 |
| 文字 | `--application-label` | `--application-text` |
| 背景 | transparent | transparent |
| 下划线 | opacity 0 | 80×2px，居中，bottom -8px |

## 9. 组成组件来源

| 能力 | MD | CSS |
| --- | --- | --- |
| Tabs | `../../01-foundation/foundation-tabs/foundation-tabs.md` | `../../01-foundation/foundation-tabs/foundation-tabs.css` |
| DropdownMenu | `../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md` | `../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.css` |
| Sidebar primitives | `../../01-foundation/foundation-sidebar/foundation-sidebar.md` | `../../01-foundation/foundation-sidebar/foundation-sidebar.css` |
| Button | `../../01-foundation/foundation-button/foundation-button.md` | `../../01-foundation/foundation-button/foundation-button.css` |

## 10. 生成应用时的数据替换边界

生成具体业务应用时：

- 可以替换当前模块名称、模块列表、模块对应 SVG glyph、Tab 文案以及对应 route；
- 不得绕过 Trigger 的 Standard 168×40 / Compact 148×32 已登记结构、固定深色图标块、Chevron、configured 392px 展开面板和 Tab 激活规则；
- 不得把模块菜单内容搬进页面 Content，也不得把业务主体内容塞进模块切换面板。

## 11. 交互规范

- 点击模块 Trigger 切换面板 open/closed，并同步 `aria-expanded`。
- 面板打开不改变二级导航 48px 行高。
- 选择非当前、非 disabled 模块后由路由切换，并关闭菜单；当前项与 disabled 项阻止选择。
- Hover 只表达可点击性；Module 与 Tab 的 Active 必须来自路由事实。
- Tabs 点击只切换对应平级业务视图；横向溢出时 Tabs 自己滚动。

## 12. 使用场景建议

标准多模块业务应用必须保留左侧模块切换结构。只有产品明确确认单模块且使用已登记 static variant 时，才允许改为静态锚点；生成器不得自行删掉模块区。

## 13. Responsive 补充

读取 `../../../06-基础通用规范/01-视口适配/视口适配.md`。Compact 中模块切换器按 Token 降到 148×32px；Tabs 仍保持 14px / 32px 单行结构，横向不足时由 `tabs-list` 自身滚动，禁止换成两行撑高二级导航。Active Tab 的运行时实现必须确保可滚入可见区域。
