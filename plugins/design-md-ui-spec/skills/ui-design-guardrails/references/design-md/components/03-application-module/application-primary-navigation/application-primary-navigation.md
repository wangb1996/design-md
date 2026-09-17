---
component_id: application-primary-navigation
system_layer: application-module
category: application-primary-navigation
spec_version: v2.0.0-draft
---

# 应用一级导航 / ApplicationPrimaryNavigation

## 1. 定位

应用一级导航负责**应用身份 + 应用级全局动作 + 受控 Application Bar Action Slot**。

它不拥有页面数据状态。Page Mode、Business View、Filters、Sort、Batch 等仍属于页面/数据控制 Owner；如某个页面确有搜索、联系等上下文动作，可以通过受控 `applicationBarActions` Slot 注入，但不得复制应用栏结构或把动作状态转移给导航组件。

---

## 2. 标准结构

```text
Application Primary Navigation
├─ Application Identity
│  ├─ Application Logo
│  └─ Application Title
└─ Application Actions
   ├─ Application Bar Actions (optional, injected)
   ├─ Global Actions
   ├─ Back / Settings (when contract requires)
   └─ Trailing Application Actions (optional)
```

应用身份区域只保留 **Logo + 主标题**，不在标题下生成辅助 Description / Summary。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Logo surface / neutral hover | `color.neutral.bg.3` | #F5F4F1 |
| Divider | `color.neutral.bg.5` | #DDDBD5 |
| Accent / Focus | `color.primary` | #0071E3 |
| Identity gap | `space.2` | 8px |
| Action group gap | `space.2` | 8px |
| Row padding | `space.3` | 12px |
| Logo radius | `radius.12` | 12px |
| Utility radius | `radius.16` | 16px |

---

## 4. Local Geometry

```text
Row height / min-height = 56px
Vertical padding        = 12px
Identity content height = 32px
Application Logo        = 32 × 32px
Application Title line  = 24px
Utility action          = 32px nominal control height
Utility icon            = 16–20px by action owner
```

`32px content + 12px top + 12px bottom = 56px`。

Primary Navigation 的 56px 高度是当前 Shell 固定合同；不得因普通 PC 宽度变化自行缩成 52 / 48px。

---

## 5. Application Identity

- Logo 固定 32×32px；
- Logo 与 Title 使用 `space.2 (8px)`；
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
其它明确登记的应用级 Utility
```

Global Action 内容由对应 Overlay / Action Owner 持有，Primary Navigation 只承载 Trigger 与排布。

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

## 7. Application Bar Action Slot

`applicationBarActions` 是受控插槽，可承载页面/业务明确要求出现在应用栏右侧的上下文动作，例如全局搜索入口或联系动作。

规则：

- Slot 只负责排布，不接管业务状态；
- 注入动作仍由自己的 Component / Page Owner 定义；
- 不得通过 Slot 注入 Page Mode、Column Settings、Batch、Row Action 等数据控制；
- 同一动作如果已经由 Global Actions 提供，不重复注入；
- 页面不得因此复制 Primary Navigation 外壳。

---

## 8. Shell Variant 边界

### Standard / Pro-like Shell

Top User Bar 独立存在，Primary Navigation 负责应用身份、全局动作和受控 Application Bar Action Slot。

### Basic Shell

当 Shell 使用 Basic 变体时，最顶层品牌栏可以不渲染；账号、显示模式等 Shell Utility 可以通过 Secondary Navigation 的 Trailing Utility Slot 承载。

Primary Navigation 本身仍保持 56px、32px Logo + Title，不因为 Basic 变体恢复辅助 Description。

Shell Variant 由 Outer Shell Owner 决定，本组件不自行判断订阅/产品版本。

---

## 9. 响应式

在正式支持的 PC 视口中优先保持 56px 行高与 32px Logo，不通过缩小应用身份换空间。

空间不足时：

- Title ellipsis；
- Global Action Label 收回为紧凑呈现；
- 低频 Global Action 可进入 More；
- Title 不隐藏；
- 不重新出现 Description；
- 200% zoom 下允许动作组重排，但应用身份仍可访问。

---

## 10. Accessibility

- Logo 为纯装饰时 `aria-hidden`；承载品牌信息时提供可访问名称；
- Title 不只依赖 Logo 表达；
- Icon-only / compact Global Action 必须有 accessible name；
- Visible Label 展开/收回不改变语义；
- 所有 Action 有明确 Focus-visible；
- 200% zoom 下 Title 与 Action 可键盘访问。

---

## 11. 禁止事项

- 禁止生成 Title 下辅助描述文案；
- 禁止恢复 48px / 40px Logo 作为当前标准；
- 禁止把 Primary Navigation 普通 PC 高度改成 52 / 48px；
- 禁止业务页面复制 Primary Navigation；
- 禁止把 Page Mode / Column Settings / Batch / Row Action 放入 Application Bar Action Slot；
- 禁止把 1200px Label 展开条件误写为固定 viewport breakpoint；
- 禁止依赖外部源码才能确定几何或色值；
- 禁止依赖历史颜色 Token alias。

---

## 12. 验收

- [ ] Identity 只有 Logo + Title；
- [ ] Row = 56px；
- [ ] Logo = 32×32px；
- [ ] vertical padding = 12px；
- [ ] 无辅助 Description；
- [ ] `applicationBarActions` 只作为受控插槽；
- [ ] Global Action Label 在容器 >=1200px 时允许展开；
- [ ] Compact Action 始终有 accessible name；
- [ ] Page Mode / Batch 等数据控制未进入本层；
- [ ] 200% zoom 下可访问。
