---
component_id: files-collaboration-workspace
system_layer: application-module
category: collaboration-workbench
spec_version: v2.0.0-draft
---

# 文件协同工作台 / Files Collaboration Workspace

## 1. 定位

文件中心工作区 Module，组合空间/目录、上传、筛选、回收站、列表/宫格、批量选择、详情与跨协同分享能力。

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
| Compact gap | `space.2` | 8px |
| Surface padding | `space.4` | 16px |
| Item radius | `radius.16` | 16px |

目录宽度、文件卡片最小宽度、表格列宽、详情面板宽度等属于 Workspace 或对应子组件的局部几何，不进入 Foundation Token。

## 3. 交互

- 上传、移入回收站和恢复保持当前目录语义；
- 详情与批量操作只传稳定 `fileId`；
- 文件分享、日程关联通过稳定 ID / intent 交给目标能力；
- Detail / Filter / Selection 状态由文件工作区持有；
- 列表展示复用 RecordList / DataTable；宫格展示复用 Card 能力，不复制第二套基础视觉；
- View 切换只改变文件工作区的 Data Presentation，不改变业务目录作用域。

## 4. 响应式

- Standard Region gap：`space.3 (12px)`；Compact：`space.2 (8px)`；
- 文件表格承担必要横向滚动；
- Card/Grid 从多列向少列重排，不缩小 Body 字号；
- 1024px 与 200% zoom 下目录、上传、筛选、文件操作与详情入口可访问。

## 5. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止依赖外部源码或 Catalog 决定 Token；
- 禁止在工作区重定义 SearchField / Button / RecordList 等子组件视觉；
- 禁止把组件局部宽度提升为 Foundation Token。
