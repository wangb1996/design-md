---
component_id: application-primary-navigation
system_layer: application-module
category: application-primary-navigation
spec_version: v2.0.0-draft
---

# 应用一级导航 / ApplicationPrimaryNavigation

## 1. 定位

应用一级导航负责**应用身份 + 画板固定的应用级全局动作**。

它不拥有页面数据状态。Page Mode、Business View、Search、Filters、Sort、Batch、页面联系动作等仍属于页面或数据控制 Owner，不得注入本行、复制应用栏结构或把动作状态转移给导航组件。

---

## 2. 标准结构

```text
Application Primary Navigation
├─ Application Identity
│  ├─ Application Logo
│  └─ Application Title
└─ Application Actions
   └─ Fixed Global Actions (by selected application frame)
```

应用身份区域只保留 **Logo + 主标题**，不在标题下生成辅助 Description / Summary。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Navigation background | `color.neutral.bg.2` | #FAF9F7 |
| Logo surface / neutral hover | `color.neutral.bg.3` | #F5F5F3 |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Accent / Focus | `color.primary` | #0071E3 |
| Identity gap | `space.1` | 4px |
| Action group gap | `space.1` | 4px |
| Row vertical padding | `space.2` | 8px |
| Application Logo radius | Owner-local | 6px |
| Utility radius | `radius.16` | 16px |

---

## 4. Local Geometry

```text
Row height / min-height = 48px
Vertical padding        = 8px
Identity content height = 32px
Application Logo        = 24 × 24px
Application Identity    = 112 × 32px
Application Title line  = 20px
Utility action          = 32px height / 10px inline padding
Utility icon            = 18 × 18px
Icon / label gap        = 4px
Basic account trigger   = 24 × 24px
```

`32px content + 8px top + 8px bottom = 48px`。

本行在基础版、集团版与平台版中都固定为 48px。各形态的外层行数由 `02-应用外层框架/应用外层框架.md` 决定，本组件不得自行添加集团栏、全局侧栏或第二应用栏。

---

## 5. Application Identity

- Logo 固定 24×24px；
- Logo 与 Title 使用 `space.1 (4px)`；
- Title 必须始终可识别；
- 超长 Title 使用 ellipsis，并提供完整名称访问方式；
- 不显示第二行 Description；
- 真实 Logo 不可用时使用本仓库登记的 SVG/Fallback，不引用外部项目资产路径；
- Fallback 不使用 Emoji 或字体字符。

---

## 6. Global Actions

可以包含应用级：

```text
消息 / 待办
总览 / 风险预警
设置
更新管理 / 版本能力
```

Global Action 内容由对应 Overlay / Action Owner 持有，Primary Navigation 只承载 Trigger 与排布。

沿用外层画板的固定顺序与归属：基础版为消息、待办、总览、风险预警、设置、用户菜单；集团版应用栏为消息、待办、总览、风险预警、设置、更新管理，应用切换与用户菜单位于集团信息栏；平台版应用栏同集团版，用户上下文位于 `GlobalSidebar`。不得添加画板之外的账号、搜索、帮助等动作、改变顺序或跨行迁移；业务明确关闭某项能力时才允许省略且不留空位。

基础版用户菜单使用 24×24px Trigger，与前一动作保持 8px 间隔；集团版和平台版不得在本行复制用户菜单。

### 6.1 Label 自适应

全局动作默认允许以 Icon Action 形式紧凑显示，但必须有 accessible name。

当**当前导航容器可用宽度达到 1200px**时，可展开 Global Action 的 Visible Label：

```text
container < 1200px  -> icon / compact action
container >= 1200px -> icon + visible label
```

规则：

- 使用容器宽度，不把 1200px 误写成整个浏览器 viewport 条件；
- 展开 Label 只改变动作呈现，不改变 action id / route / open state；
- 低于 1200px 隐藏 Visible Label 时仍必须保留 Tooltip / aria-label 等可访问名称；
- 不因展开文字挤压或隐藏 Application Title。

---

## 7. 外层形态边界

本组件用于三种已登记外层的应用身份行：基础版业务应用、集团版业务应用和平台版。集团信息栏不属于本组件，平台版 `GlobalSidebar` 也不属于本组件。

应用级动作按目标画板固定显示、排序和归属。组件本身不判断应用版本或生成外层选择，也不自动增添帮助、搜索、显示模式或其它通用动作。

当外层未指定而默认生成 `BASIC_BUSINESS_APP` 时，本组件直接使用基础版固定装配：左侧 112×32px Application Identity，右侧按“消息 → 待办 → 总览 → 风险预警 → 设置 → 用户菜单”排列已启用 Action Slot。生成器只替换 Logo、Title 以及各已启用动作的真实 Label / Icon / Target，不得改变左右归属、槽位顺序、几何和状态样式。业务明确未启用或当前用户无权限的动作整项收起、不留占位；剩余动作保持原相对顺序。

---

## 8. 响应式

在正式支持的 PC 视口中保持 48px 行高与 24px Logo，不通过缩小应用身份换空间。

空间不足时：

- Title ellipsis；
- Global Action Label 收回为紧凑呈现；
- 固定动作顺序不变，不生成 More 容器；
- Title 不隐藏；
- 不重新出现 Description；
- 200% zoom 下动作标签按 1200px 容器规则收起为 Icon Action，动作仍保持单行和固定顺序。

---

## 9. Accessibility

- Logo 为纯装饰时 `aria-hidden`；承载品牌信息时提供可访问名称；
- Title 不只依赖 Logo 表达；
- Icon-only / compact Global Action 必须有 accessible name；
- Visible Label 展开/收回不改变语义；
- 所有 Action 有明确 Focus-visible；
- 200% zoom 下 Title 与 Action 可键盘访问。

---

## 10. 禁止事项

- 禁止生成 Title 下辅助描述文案；
- 禁止恢复 48px / 40px Logo 作为当前标准；
- 禁止把 Primary Navigation 改成其它高度；
- 禁止在应用一级导航自动增加未登记动作或重排动作；
- 禁止业务页面复制 Primary Navigation；
- 禁止通过任何插槽注入 Search、联系动作、Page Mode、Column Settings、Batch 或 Row Action；
- 禁止把 1200px Label 展开条件误写为固定 viewport breakpoint；
- 禁止依赖外部源码才能确定几何或色值；
- 禁止依赖历史颜色 Token alias。

---

### 10.1 GAP Design Kit Primary Navigation（2026-11-23）

Figma `18:125 / 应用一级导航` 行高 48px，`18:43 / 应用一级logo-名称` 身份组合为 112×32px；Logo `18:41` 为 **24×24px**、局部 Radius 6px，Title 14/20px，间距 4px。全局按钮 `18:46` 高 32px、18px Icon、4px Icon/Label Gap、左右 Padding 10px。旧 120×32 Identity 与 32px Logo 已由本校准替换，但真实品牌 Logo 仍必须由业务资产提供，不能复制示例图形。

## 11. 验收

- [ ] Identity 只有 Logo + Title；
- [ ] Row = 48px；
- [ ] Identity = 112×32px，Logo = 24×24px，Title = 14/20px Regular；
- [ ] vertical padding = 8px；
- [ ] 无辅助 Description；
- [ ] Global Action Label 在容器 >=1200px 时允许展开；
- [ ] Compact Action 始终有 accessible name；
- [ ] 基础版 24×24px 用户菜单位于动作组末尾，集团版/平台版本行无重复用户菜单；
- [ ] Page Mode / Batch 等数据控制未进入本层；
- [ ] 200% zoom 下可访问；
- [ ] 未自动增加外框行、侧栏或未登记应用动作。
- [ ] 默认基础版只替换 Identity 与已启用动作内容，未改变固定槽位、顺序和归属。

## 账户入口 · 用户资料卡片（GAP 2026-12-24）
`256:2170` 使用内容卡片主题色、R16、内边距 8px，画板 200×240px 只作参考。顶部身份区 `256:2102` 示例高 44px，36px 头像旁为姓名、角色与可用的辅助信息。按权限脱敏。
右侧 `544:3267` 为独立 45×16px 参考布局，末端对齐 16px 进入图标，优先压缩姓名区并提供完整可访问名称。图标与身份行共享一个资料入口与焦点，不能把 16px 图形当作唯一点击目标。无授权目标时隐藏进入提示，保留允许展示的身份信息。打开后支持键盘、Esc 关闭和焦点归还，组织菜单、切换与退出按已有权限合同执行。触发器仍归当前 Shell，不在集团或平台应用栏重复生成。

### 资料权限与焦点

- 区分外层入口、身份摘要和资料目标的权限。身份信息无权限且无其它获授权动作时，收起入口。只有摘要权限时保留允许展示的信息，身份行不生成伪按钮、焦点或箭头。受限字段不要进入页面、提示或可访问名称。
- 有资料目标时整行提供单一焦点与可访问名称。头像 36px、R12，身份信息与末端图标区之间间隔 4px。姓名优先省略，完整的获授权文本可读。末端区域按剩余空间伸缩，进入图标为 16px。按[下拉与资料卡片边框](../../01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#下拉与资料卡片边框)使用 0.5px 主题内描边和单层投影，身份行距外边缘 8.5px。内容随授权项调整。没有组织、退出等操作时省略对应插槽。
- 进入下一层前记录来源。浮层内返回或按 Esc 逐层还原焦点，最外层关闭后回到触发器。点击外部其它控件时保留该控件的操作与焦点。单纯查看身份不重置业务查询、选择或滚动。
- 256:2170 的示例身份、菜单和子项切换不定义真实资料路径。演示身份与可用动作单独配置，不推断组织、联系方式或登录能力。
