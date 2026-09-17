---
component_id: foundation-textarea
system_layer: foundation
category: input-selection
spec_version: v2.0.0-draft
---

# Textarea / 多行输入框

## 1. 定位

基础多行文本输入 Primitive，负责多行编辑、placeholder、focus / invalid / disabled 等基础控件状态。字符限制、业务校验、自动保存与提交由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Placeholder / disabled | `color.neutral.fg.2` | #6E6C64 |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Focus | `color.primary` | #0071E3 |
| Invalid | `color.danger` | #D93025 |
| Radius | `radius.12` | 12px |

## 3. States

`default / hover / focus-visible / disabled / invalid`

- Focus-visible 只将现有 Border 切换为 `color.primary (#0071E3)`，不增加常规外层矩形 outline / box-shadow ring；
- Invalid 使用 `color.danger (#D93025)`，并提供文本或可访问错误描述；
- 多行区域允许纵向扩展或局部滚动，最小高度 / 最大高度由调用场景或组件 Owner 明确；
- Resize 能力必须明确允许，不由浏览器默认值决定产品行为。

## 4. Boundary

- Textarea 不持有字符业务规则、保存策略或提交行为；
- 不把页面私有高度升级成 Foundation Token；
- 页面不得覆盖出第二套 Focus 视觉；
- 不依赖 `color.blue.2 / color.red.1` 等历史 Token ID；
- 禁止使用已删除的语义 alias。

## 5. Accessibility / 验收

- [ ] Focus-visible 仅切换 Border；
- [ ] Invalid 不只靠颜色表达；
- [ ] Label / description / error 可关联；
- [ ] 200% zoom 下长文本与错误反馈可访问。
