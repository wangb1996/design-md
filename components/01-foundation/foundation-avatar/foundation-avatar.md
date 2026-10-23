---
component_id: foundation-avatar
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Avatar / 头像

## 1. 定位

基础人物/主体头像 Primitive，负责图片、fallback 与圆形裁切。人员身份、在线状态、点击动作和业务数据由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Fallback Surface | `color.neutral.bg.3` | #F5F4F1 |
| Fallback Text | `color.neutral.fg.4` | #1F1E1A |
| Border | `color.neutral.bg.5` | #DDDBD5 |
| Font | `font.family.default` | default |
| Fallback weight | `font.weight.medium` | 500 |

## 3. Local Geometry

```text
default size = 32 × 32px
```

圆形通过等宽高 + 50% 裁切形成；Avatar 尺寸属于组件/调用 Owner，不新增角色型 Radius Token。

## 4. Boundary

- Avatar 只负责 Image / Fallback，不持有用户权限、在线状态或 Profile 业务；
- 上层可以明确登记其它尺寸，但不得把 Avatar 专用尺寸放入 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
