---
component_id: people-picker-dialog
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 人员选择弹窗 / PeoplePickerDialog

## 1. 定位

统一人员搜索、单选/多选与确认 Dialog，供消息、日程、文件等协同能力复用。

## 2. Props

- `people: Person[]`
- `selectionMode: 'single' | 'multiple'`
- `initialSelectedIds?: string[]`
- `onConfirm(people)`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Hover / selected subtle | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border | `color.neutral.bg.5` | #DAD9D3 |
| Selected / Focus | `color.blue.2` | #0071E3 |
| Section gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Dialog padding | `space.4` | 16px |
| Dialog radius | `radius.20` | 20px |
| Item radius | `radius.12` | 12px |

SearchField、Checkbox、Button 等子组件继续使用各自 Owner Token。

## 4. 交互

- 搜索只过滤可见列表，不改变输入 `people` 原始顺序；
- 单选/多选语义必须明确；
- Confirm 前至少选择一人；
- Close 只清理组件局部搜索/临时选择状态；
- 部门树、权限与最终业务提交由调用方负责；
- 打开后焦点进入 Dialog，关闭后返回触发元素。

## 5. 响应式

Dialog 实际宽度受 viewport gutter 约束；人员列表可独立纵向滚动。200% zoom 下 Search、选择状态、Confirm/Cancel 仍可访问。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止在本组件复制 SearchField / Checkbox / Button 视觉；
- 禁止依赖外部源码决定 Token；
- 禁止仅用颜色表达已选择状态。
