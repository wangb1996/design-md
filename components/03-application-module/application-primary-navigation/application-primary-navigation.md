---
component_id: application-primary-navigation
system_layer: application-module
category: application-primary-navigation
spec_version: v2.0.0-draft
---

# 应用一级导航 / ApplicationPrimaryNavigation

## 1. 定位

应用一级导航负责**应用身份 + 应用级全局动作**。页面级业务动作、Page Mode、Search、Filters 不进入本层。

---

## 2. 标准结构

```text
Application Primary Navigation
├─ Application Identity
│  ├─ Application Logo
│  └─ Application Title
└─ Application Global Actions
```

应用身份区域只保留 **Logo + 主标题**，不在标题下生成辅助 Description / Summary。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Text | `color.neutral.fg.4` | #282722 |
| Navigation background | `color.neutral.bg.2` | #FAFAF9 |
| Logo surface / hover | `color.neutral.bg.3` | #F2F2EF |
| Divider | `color.neutral.bg.5` | #DAD9D3 |
| Accent / Focus | `color.blue.2` | #0071E3 |
| Identity gap | `space.2` | 8px |
| Actions gap | `space.2` | 8px |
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
Utility action          = 32 × 32px
Utility icon            = 20px
```

`32px content + 12px top + 12px bottom = 56px`。

这些值属于 Application Primary Navigation，不进入 Foundation Token。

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
Global Actions
Settings
Help / Version / Application utilities (when product scope requires)
```

不能包含：

```text
Page Create / Export
Page Mode
Business View
Search / Filters / Sort
Batch / Row Actions
```

全局动作内部视觉由对应 Action Owner 持有。

---

## 7. Shell Variant 边界

### Standard / Pro-like Shell

Top User Bar 独立存在，Primary Navigation 只负责应用身份与应用动作。

### Basic Shell

当 Shell 使用 Basic 变体时，最顶层品牌栏可以不渲染；账号、显示模式等 Shell Utility 可以通过 Secondary Navigation 的 Trailing Utility Slot 承载。

Primary Navigation 本身仍保持 56px、32px Logo + Title，不因为 Basic 变体恢复辅助 Description。

Shell Variant 由 Outer Shell Owner 决定，本组件不自行判断订阅/产品版本。

---

## 8. 响应式

在正式支持的 PC 视口中优先保持 56px 行高与 32px Logo，不通过缩小应用身份换空间。

空间不足时：

- Title ellipsis；
- 低频 Global Action 可进入 More；
- Title 不隐藏；
- 不重新出现 Description；
- 200% zoom 下允许动作组重排，但应用身份仍可访问。

---

## 9. Accessibility

- Logo 为纯装饰时 `aria-hidden`；承载品牌信息时提供可访问名称；
- Title 不只依赖 Logo 表达；
- 所有 Action 有可访问名称；
- Focus-visible 使用明确焦点状态；
- 200% zoom 下 Title 与 Action 可键盘访问。

---

## 10. 禁止事项

- 禁止生成 Title 下辅助描述文案；
- 禁止恢复 48px / 40px Logo 作为当前标准；
- 禁止消费 `--application-* / --ui-*`；
- 禁止业务页面重定义 Primary Navigation；
- 禁止把页面动作、Page Mode 或 Data Control 放入本层；
- 禁止依赖外部源码才能确定几何或色值。

---

## 11. 验收

- [ ] Identity 只有 Logo + Title；
- [ ] Row = 56px；
- [ ] Logo = 32×32px；
- [ ] vertical padding = 12px；
- [ ] 无辅助 Description；
- [ ] 页面级控制未进入本层；
- [ ] 200% zoom 下可访问。
