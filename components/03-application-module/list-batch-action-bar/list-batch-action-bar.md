---
component_id: list-batch-action-bar
system_layer: application-module
category: application-lists
spec_version: v2.0.0-draft
---

# 批量操作栏 / ListBatchActionBar

## 1. 定位

列表产生 Selection 后出现的统一批量操作模块。`selectedCount = 0` 时不渲染且不留占位。

## 2. Props

- `selectedCount: number`
- `actions: Action[]`
- `onClear?: () => void`

## 3. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Body | `font.size.14 / line.height.20` | 14 / 20px |
| Surface | `color.neutral.bg.1` | Light #FFFFFF / Dark #29272D；Figma 当前 Batch Bar Light 白底未绑定颜色变量 |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Border | none in `375:2265` | 无可见 Stroke，不能添加独立 1px Border |
| Focus / key action | `color.primary` | #0063C8 |
| Root group gap | Owner-local | 10px，左右组 `SPACE_BETWEEN` |
| Horizontal padding | Owner-local | Left **16px** / Right **12px** |
| Block padding | `space.2` | 8px |
| Radius | inherited from List/Table Surface | 48px Bar 本身不生成独立圆角 Card |

Button 内部视觉由 `Foundation Button`（及 SystemButton 应用包装）持有，BatchBar 只负责动作组 Gap、顺序、权限和可见性，不创建自有按钮白底/描边。

## 4. 交互

- `selectedCount = 0` 时隐藏；
- 清空只影响当前列表 Selection；
- Action 顺序、文案、权限由调用方提供；
- 批量动作不改变 Page Mode；
- 执行动作后由列表 Owner 决定保留或清空 Selection。

涉及危险动作时按[危险操作确认与撤销](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#危险操作确认与撤销)核对实际影响对象、排除项和可执行数量。确认后改变勾选不能改变已发起的批次。

## 5. 响应式

空间不足时 Action Group 可换行或把低频动作收纳到 More，但选择摘要和清除能力保持可访问。200% zoom 下不遮挡 DataTable 关键内容。

## 6. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止 Selection 为 0 时保留空操作栏；
- 禁止在本组件重定义 SystemButton 内部 Token；
- 禁止依赖外部源码决定视觉。


## 7. GAP Design Kit 批量操作栏精确结构（2026-11-24 Normative）

Figma `375:2137 / 表格组合` 的多选态 `375:2138` 在表头之前增加 `375:2265 / Frame 6`，参考尺寸 **981×48px**。其父表格依然是一张 List Surface，不新增独立卡片：

```text
ListBatchActionBar, 48px (inside Table)
├─ Selection Group
│  ├─ Checkbox 16×16
│  └─ Count Summary (12px from Checkbox)
│     └─ 已选择 [selectedCount] 条数据
└─ Authorized Action Group (gap 4px)
   └─ Secondary Button[] / height 32px (number and labels from business)
```

| Figma 层 | 实测视觉 | 规范行为 |
| --- | --- | --- |
| Bar Root | 高 48px、Light #FFFFFF、无 Stroke，Padding Top/Bottom 8px、Left 16px、Right 12px，Root Gap 10px / `SPACE_BETWEEN` | 继承完整 Table Surface；Dark 运行时用内容卡片 Token，不把 Figma Light 白底写死 |
| Selection Summary | 16px Checkbox → Gap 12px → 14/20px 文案；内部 Gap 4px | 已选择/条数据 14px Regular 主文字，真实选中数量 14px Semibold Primary `#0063C8` |
| 选择框状态 | Figma 示例为 `Property 1=部分选中` | 只有实际部分选择才 `indeterminate`，全选变 `checked`；选中数 0 时整个 Bar 不渲染 |
| Action Group | 3 个 76×32px Secondary Button，Gap 4px，复用 Foundation Button 的 SOLID + Highlight | 三颗按钮都是**示例**，动作数量/顺序/授权/Loading 由业务传入，组件内不自行创建默认三个次要操作 |

Bar 内的 Figma 文案“已选择 21 条数据”只是样例；必须使用真实 `selectedCount`。没有合法 Action 时只显示真实摘要与可访问的选择/清除能力，不渲染空按钮或假动作。本页表头不隐式选中其他页。明确支持扩大范围时，按[跨页勾选与全选匹配结果](../application-record-list/application-record-list.md#跨页勾选与全选匹配结果)提供独立入口。跨页摘要反映全部已选记录，本页勾选数为零不代表跨页已选数为零。

Figma Bar 的 `#FFFFFF` 目前是直接 Solid Fill，仅查到 Padding 变量绑定，**未核验背景已绑定 Dark Token**。规范运行时 Dark 按 `color.neutral.bg.1` 切换到 `#29272D`；这是 Theme 适配要求，尚未通过该批量条的 Figma Dark 实景截图认证，保留源设计绑定/视觉验收缺口。该情况不影响等级行背景的 3 个双模式 Token 已绑定事实。

小视口及 200% Zoom 可在同一 Table Surface 换行或收纳低频动作，但必须保证选择摘要、清除 Selection 和允许的按钮可访问，不得固定 981px 宽或遮挡表头/分页。具体业务动作执行、成功/失败与后续是否清空选择集由 RecordList Owner 决定。

验收：
- [ ] 仅真实 `selectedCount>0` 出现 Batch Bar；摘要中的数量不是 Figma 示例 `21`；
- [ ] Bar 48px，Padding 8px/12px/8px/16px（上右下左），Selection Gap 12px，摘要内部 Gap 4px，Action Gap 4px；
- [ ] Figma 三个 Secondary Button 不被固定复制，均复用 Foundation Button Token/状态；
- [ ] Light 白底与 Dark 主题映射不混淆；Dark 原生 Figma 样例未验证时不声称已通过视觉回归。
