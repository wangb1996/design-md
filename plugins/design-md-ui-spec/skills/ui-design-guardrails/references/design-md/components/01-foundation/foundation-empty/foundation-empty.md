---
component_id: foundation-empty
system_layer: foundation
category: data-content-layout
spec_version: v2.0.0-draft
---

# Empty / 空状态

## 缺省反馈

[583:2613 缺省反馈](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=583-2613) 的图文组合为 200×228px。图 200×200px，间隔 8px，说明 14/20px 居中。实例替换 `缺省图#583:0`，`显示操作#583:1` 默认关闭。只在真实可恢复且有权限时显示操作。装饰图提供空替代文本，状态由文字说明，窄小区域可缩图。下方标题与描述层级适用于需要额外说明的场景。

[583:2598 图集](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP/GAP-Design-kit?node-id=583-2598) 按真实原因选择。01 暂无数据、02 搜索无结果、03 暂无文件、04 暂无邮件、05 暂无待办、06 通知已关闭、07 暂无图片、08 暂无对话、[09 网络断开](https://www.figma.com/design/PS4I3rCMCtVQzYouWtQtKP?node-id=583-2591)、10 无访问权限、11 页面不存在、12 系统维护。只读场景不添加新建。搜索无结果允许清除查询，未授权不暴露数据。加载中与一般请求失败不能推断为无数据或断网。09 用于已确认断网且无可用内容的区域。仍可查看或编辑时按[断网与恢复时的界面反馈](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#断网与恢复时的界面反馈)保留原布局。


列表按[列表空结果与加载失败](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#列表空结果与加载失败)选择图文与操作。表格、卡片和分栏只在受影响的结果区放置反馈，不遮盖查询栏。

## 1. 定位

基础空状态内容 Primitive，负责 Icon / Title / Description / optional Action 的稳定信息层级。空状态原因、业务文案与恢复动作由上层 Owner 持有。

## 2. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | default |
| Title | `font.size.16 / line.height.24` | 16 / 24px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Title Text | `color.neutral.fg.4` | #1F1E1A |
| Description / icon | `color.neutral.fg.2` | #696865 |
| Section gap | `space.2 / space.3` | 8 / 12px |

## 3. Boundary

- Empty 默认不创建额外 Card Surface、Border 或 Shadow；容器视觉由所在区域 Owner 决定；
- Action 若存在必须使用真实 Button / Link 语义；
- 空状态原因、权限、查询条件和恢复逻辑不由本组件判断；
- 禁止使用已删除的 `--ds-color-surface / text / text-secondary / border` 等旧 alias。
