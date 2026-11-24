---
component_id: group-context-bar
system_layer: application-module
spec_id: APPLICATION.GROUP_CONTEXT_BAR
category: group-context-bar
spec_version: v2.1.0-draft
generation_policy: normative-document
---

# 集团信息栏 / Group Context Bar

## 1. 定位

仅供 `GROUP_BUSINESS_APP` 集团版应用使用，负责显示集团身份、集团级上下文及固定集团版 Utility：

- 集团标识与集团名称；
- 已配置的试用状态或联系信息；
- 应用切换与用户菜单。

此栏不属于应用一级导航。基础版和平台版不得渲染此栏或预留其高度；不得将其当作通用品牌栏、账号栏或工具栏。

不得承载搜索、页面新增、记录操作、Page Mode、模块选择器或业务 Tabs。消息、待办、总览、风险预警、设置、更新管理等应用级动作由 Application Primary Navigation 承载。

---

## 2. 标准结构

集团信息栏左侧依次显示集团标识、集团名称和已配置的试用/联系信息；右侧依次显示应用切换与用户菜单。

集团名称与标识由当前应用的组织上下文提供。真实集团标识不可用时使用受控文字 Fallback；不能留空，也不能使用 Emoji / 字体字符伪造 Logo。试用或联系信息没有配置时直接省略，不留空位；应用切换和用户菜单不因此移动到其它导航行。

---

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Group name | `font.size.20 / owner-local line-height` | 20 / 30px, Semibold 600 |
| Trial / contact text | owner-local size / `line.height.16` | 11 / 16px, Semibold 600 |
| Navigation background | `color.neutral.bg.2` | #FAF9F7 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Muted | `color.neutral.fg.2` | #696865 |
| Hover | `color.neutral.bg.3` | #F5F5F3 |
| Divider | `color.neutral.bg.5` | #DBD9CE |
| Focus | `color.primary` | #0071E3 |
| Inline padding | `space.3` | 12px |
| Identity item gap | `space.2` | 8px |
| Trial / contact gap | 6px | 6px |
| Action radius | `radius.16` | 16px |
| Mock mark radius | `radius.4` | 4px |

---

## 4. Local Geometry

| Property | Value |
| --- | ---: |
| Bar height | 48px |
| Horizontal padding | 12px |
| Group mark | 36×36px，按原始比例适配 |
| Group identity region | 350px × 32px |
| Application switch | 32×32px |
| User menu | 24×24px |
| Utility gap | 10px |
| Bottom divider | 1px |

集团标识使用原始比例适配高度，不强制裁切成应用 Logo。以上值属于集团信息栏，不进入 Foundation Token。

---

## 5. 集团身份与上下文信息

- 集团标识与集团名称作为一个身份区显示，名称不得被其它应用身份替代；
- 集团名称使用 20/30px Semibold；试用和联系信息使用 11/16px Semibold；
- 真实集团标识按原始比例呈现，不裁切字标；
- 试用状态与联系信息只使用外层配置中的实际内容和名称；
- 集团上下文未配置时不虚构内容，也不生成占位动作；
- 应用切换固定在用户菜单之前，两者不进入应用一级或二级导航；
- 不允许通过外部项目资产路径作为生成依赖。

---

## 6. 交互与 A11y

- 集团身份区提供可访问的集团名称；
- 可交互的联系入口、应用切换和用户菜单需具有可访问名称和键盘焦点状态；
- 本栏固定在应用内容顶部，不参与 Content Canvas 纵向滚动；
- 200% zoom 下集团身份和已配置上下文仍可访问。

---

本栏仅属于集团版，基础版与平台版不渲染且不保留占位。除固定的应用切换和用户菜单外，不得把其它应用动作或显示模式移入本栏。

## 7. 禁止事项

- 禁止使用 `--application-* / --ui-*`；
- 禁止引用外部项目源码/资产路径决定生成结果；
- 禁止在基础版或平台版渲染本栏；
- 禁止新增 Search、页面动作、Page Mode 或模块 Tabs；
- 禁止省略、交换或跨行迁移应用切换与用户菜单；
- 禁止资产缺失时留空品牌区；
- 禁止用 Emoji / 字体字符替代固定 Icon；
- 禁止把未配置的试用或联系信息虚构为 UI。

---

## 8. 验收

- [ ] 仅集团版显示 48px Group Context Bar；
- [ ] 左侧按顺序显示集团标识、名称和已配置上下文；
- [ ] 右侧依次显示 32×32px 应用切换与 24×24px 用户菜单；
- [ ] 基础版和平台版无此栏且无高度占位；
- [ ] 200% zoom 可访问。
