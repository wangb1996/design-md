---
component_id: contacts-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 通讯录协同工作台 / Contacts Collaboration Workspace

## 1. 定位

由组织树、人员列表、人员详情和会话/日程流转组成的完整通讯录工作区 Module。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Meta | `font.size.12 / line.height.16` | 12 / 16px |
| Surface | `color.neutral.bg.1` | #FFFFFF |
| Subtle / Hover | `color.neutral.bg.3` | #F2F2EF |
| Text | `color.neutral.fg.4` | #282722 |
| Secondary | `color.neutral.fg.3` | #53534E |
| Muted | `color.neutral.fg.2` | #878682 |
| Border / Divider | `color.neutral.bg.5` | #DAD9D3 |
| Active / Focus | `color.blue.2` | #0071E3 |
| Region gap | `space.3` | 12px |
| Item gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Radius | `radius.16` | 16px |

组织树宽度、人员表列宽、详情面板宽度等属于本 Workspace 或内部组件局部几何，不进入 Foundation Token。

## 3. 交互

- 组织树只改变当前人员数据作用域；
- 点击人员行打开详情；
- 会话和日程动作不得冒泡触发行详情；
- 人员选择优先复用 `PeoplePickerDialog`；
- 跨协同能力通过明确 intent / callback 流转；
- 业务数据、权限和组织模型由调用方负责。

## 4. 响应式

区域从多列向少列重排，不缩小 Body 字号；人员表承担必要横向滚动。1024px 与 200% zoom 下组织定位、人员列表和详情操作可访问。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码决定视觉；
- 禁止在工作区重定义 PeoplePicker / Table 等子组件 Token。
