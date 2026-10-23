---
component_id: application-form-dialog
system_layer: application-module
category: application-content-components
spec_version: v2.0.0-draft
---

# 应用表单弹窗 / ApplicationFormDialog

## 1. 定位

用于新建或编辑记录的共享表单 Dialog。所有新建记录均强制使用居中模态弹窗；支持 small / large 两种业务宽度及 2 / 3 列 Schema 字段布局。

## 2. Props

- `open / onOpenChange`
- `title`
- `size?: 'small' | 'large'`
- `fields?: ApplicationSchemaField[]`
- `values? / onValueChange?`
- `columns?: 2 | 3`
- `onSubmit`
- `children`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta / Help | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle section | `color.neutral.bg.3` | #F5F4F1 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #4D4B45 |
| Muted | `color.neutral.fg.2` | #6E6C64 |
| Border / Divider | `color.neutral.bg.5` | #DDDBD5 |
| Primary / Focus | `color.primary` | #0071E3 |
| Content padding | `space.4` | 16px |
| Field gap | `space.3` | 12px |
| Action gap | `space.2` | 8px |
| Dialog radius | `radius.20` | 20px |
| Field radius baseline | `radius.12` | 12px |

各 Input / Select / Button 的内部 Token 由对应 Foundation / Atomic Owner 持有。

## 4. Local Geometry

```text
small width = 720px
small grid  = 2 columns
large width = 960px
large grid  = 3 columns
create allowed width = 680–1280px
create allowed height = 480px–80vh
create position = centered in viewport
```

720 / 960px 是默认 FormDialog 局部几何，不进入 Foundation Token。其它新建表单可按字段复杂度选择 680–1280px 的宽度；高度不得超过 80vh，通常不低于 480px。

实际宽高必须满足全局 Overlay viewport 约束；小视口或 200% 缩放下允许低于 680×480 设计下限以保证完整可访问，优先减少列数，再限制宽度，不做整窗 scale。新建操作禁止改用右侧 Drawer / 独立页面 / Popover。

## 5. 交互

- Cancel / Close 统一通过 `onOpenChange`；
- Submit 只回传业务事件，不在组件内保存真实业务数据；
- Loading / validation error / permission 由调用方提供事实，本组件负责稳定承载；
- 打开后焦点进入 Dialog，关闭后返回触发元素；
- Escape / Mask Close 是否允许可按业务风险收紧。

## 6. 响应式

- 1024px 或 200% zoom 下 Dialog 宽度不超出有效 viewport；
- 3 列无法满足字段最小可读宽度时降为 2 列或 1 列；
- 居中显示；Header / Footer 不遮挡 Content；
- Content 需要时独立纵向滚动。

## 7. 禁止事项

- 禁止消费旧 `--application-form-dialog-width-*` 或其它 `--application-* / --ui-*`；
- 禁止把 720/960px 写回 Foundation Token；
- 禁止依赖外部 UI 框架默认 Dialog 尺寸；
- 禁止通过整体缩放适配。
