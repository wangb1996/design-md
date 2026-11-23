---
component_id: foundation-progress
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Progress / 进度条

## 1. 定位

基础进度指示 Primitive，用于表达已知任务完成比例。它负责 Track、Indicator 与基础可访问进度语义；业务阶段、完成规则和任务状态由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Track | `color.neutral.bg.4` | #EAE9E5 |
| Indicator | `color.primary` | #0071E3 |
| Success reference | `color.success` | #0DBE73 |
| Warning reference | `color.warning` | #FF7B00 |
| Danger reference | `color.danger` | #E11919 |
| Meta text | `color.neutral.fg.2` | #696865 |
| Radius | `radius.16` | 16px |

## 3. Local Geometry / States

```text
track height = 8px
```

状态：`determinate / complete / disabled`。

- 默认 Indicator 使用 blue.2；
- green / orange / red 仅作为基础色值，具体 Success / Warning / Danger 映射必须由 Progress 或业务 Owner 显式声明；
- `aria-valuemin / aria-valuemax / aria-valuenow` 必须与实际进度一致。

## 4. Boundary

- Progress 不持有任务状态机、完成逻辑或业务阶段；
- 不确定时长任务应使用 Spinner 等不定进度反馈，不伪造百分比；
- Track 高度属于组件 Owner，不提升为 Foundation Token；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
