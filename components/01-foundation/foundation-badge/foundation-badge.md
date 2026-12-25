---
component_id: foundation-badge
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Badge / 徽标

## 1. 定位

基础短标签 Primitive，用于状态、类别、计数或属性标记。Badge 负责紧凑排版与基础 tone，真实业务状态语义由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Text | `font.size.12 / line.height.16` | 12 / 16px |
| Weight | `font.weight.medium` | 500 |
| Neutral Surface | Owner-local | #1F1E1A at 6% opacity |
| Neutral Text | Owner-local | #696865 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Info | Owner-local | #0066FF |
| Success | `color.success` | #0DBE73 |
| Warning | `color.warning` | #FF7B00 |
| Danger | `color.danger` | #E11919 |
| Padding | Owner-local by size | small 2px 6px / regular 4px 10px / large 6px 12px |
| Radius | `radius.20` | 20px |

## 3. GAP Design Kit Size / Tone Contract（2026-11-23）

Figma `123:7588 / 标签` 注册三个尺寸与五种视觉色调。高度由尺寸确定而非固定宽度；下列宽度仅是示例文案的实际预览，不是业务固定宽度。

| Size | Height | Font / Line Height | Vertical / Horizontal Padding | Radius |
| --- | ---: | --- | --- | ---: |
| small | 20px | 12 / 16px | 2px / 6px | 20px |
| regular | 24px | 12 / 16px | 4px / 10px | 20px |
| large | 32px | 16 / 20px | 6px / 12px | 20px |

| Tone | Text Color | Surface |
| --- | --- | --- |
| green | `#0DBE73` | same color at 10% opacity |
| orange | `#FF7B00` | same color at 10% opacity |
| gray | `#696865` | `#1F1E1A` at 6% opacity |
| red | `#E11919` | same color at 10% opacity |
| blue | `#0066FF` | same color at 10% opacity |

本文件约束基础 Badge 的视觉枚举，业务状态名和色调映射由上层业务 Owner 显式登记。普通使用场景的状态标签默认复用 regular；Record Card 20px Badge 使用 small；不可将旧版 16px 圆角强加于这三个尺寸。

### 按使用位置验收

卡片和看板内的记录卡按 small 20px 检查。常规列表和流程节点按 regular 24px 检查，明确登记的局部变体按对应组件执行。测量文字、内边距及实际高度，不能从状态名称推断标签尺寸。状态文字与实际底色的对比度按[主题抽样](../../../06-基础通用规范/06-主题适配/主题适配.md#实际背景与文字抽样)另验。颜色标记不能代替可读状态名。

## 4. Boundary

- Tone 的业务含义必须由调用方明确提供，不从颜色反推状态；
- Badge 默认不是按钮；可点击能力需要上层组件明确交互与可访问语义；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
