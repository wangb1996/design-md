---
component_id: application-module-switcher
system_layer: application-module
category: application-secondary-navigation
spec_version: v2.0.0-draft
---

# 应用模块选择器 / ApplicationModuleSwitcher

## 1. 定位

应用二级导航左侧的共享模块选择器。调用方提供模块目录、当前模块与选择回调；Trigger、左侧模块菜单列与键盘交互由组件统一维护。

## 2. Props

- `items: ModuleItem[]`
- `selectedItem: ModuleItem`
- `onSelect(item)`
- `preview?: boolean`

每个 `ModuleItem` 至少登记 `id / label / defaultRoute / tabs`。模块切换项当前标准只显示 Label 与条件 Check，不把应用级模块 Icon 搬入本菜单。不得从页面标题、当前 Tab 或 Figma 示例推断模块目录。

## 3. 标准结构

```text
ApplicationModuleSwitcher
├─ Trigger
│  ├─ Frozen Figma Module Switch SVG / 16px
│  ├─ Current Module Label
│  └─ Chevron Down
└─ Module Menu Region（open；固定 168px 左列）
   └─ Module Item*
      ├─ Module Label
      └─ Selected Check (conditional)
```

有两个及以上 Module 时渲染完整 Trigger 与 Module Menu Region；只有一个 Module 时渲染 `Static Module Anchor`：保留相同 Label、48px 行高和 168px Slot，但不显示 Chevron、不暴露 Button / `aria-expanded` 语义，也不打开空菜单列。

Module Menu Region 是从 Secondary Navigation 下边缘延伸到可用视口底部的非模态左侧菜单列。它覆盖 Content Canvas 左缘而不推动页面内容，不使用 Foundation Popover 的 320px / 20px Radius 合同，也不创建遮罩。定位、Escape、外部点击与焦点恢复仍应复用 Overlay 基础能力，不在业务页面重新实现。

## 4. Foundation Token 映射

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Font | `font.family.default` | PingFang SC / Microsoft YaHei / Arial / sans-serif |
| Module name | `font.size.14 / line.height.20` | 14 / 20px，600 |
| Menu item | `font.size.14 / line.height.20` | 14 / 20px |
| Text | `color.neutral.fg.4` | #1F1E1A |
| Secondary | `color.neutral.fg.3` | #9A9994 |
| Muted | `color.neutral.fg.2` | #696865 |
| Navigation background | `color.neutral.bg.2` | #FAF9F7 |
| Menu surface | `color.neutral.bg.2` | #FAF9F7 |
| Hover / selected surface | `color.neutral.bg.3` | #F5F5F3 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Active / Focus | `color.primary` | #0071E3 |
| Internal gap | `space.2` | 8px |
| Menu padding | `space.1` | 4px |
| Menu row gap | local | 2px |
| Item radius | `radius.12` | 12px |
| Menu edge radius | `radius.0` | 0px |

## 5. Local Geometry

与 Outer Shell 合同一致：

| Property | Standard | Compact |
| --- | ---: | ---: |
| Module Slot / Trigger | 168×48px | 168×48px |
| Chevron | 14px | 14px |
| Menu Region width | 168px | 168px |
| Menu Region top / bottom | Secondary Row bottom / usable viewport bottom | 同左 |
| Menu padding / row gap | 4px / 2px | 同左 |
| Menu item | inner width × 40px | inner width × 40px |
| Item padding / content gap | 8px 12px / 8px | 同左 |
| Selected check | 16px | 16px |

Module Switcher 所在导航槽在基础版、集团版和平台版均固定为 168px，不得因 Compact、模块数量或 Label 长度收缩、移除或重排。Trigger 与 Menu Region 使用同一 168px 左右边界，Menu Region 右侧使用 1px Divider。

Menu Region 默认位于 Trigger 正下方、与 Module Slot 左边缘对齐，宽 168px，高度为从 Secondary Row Bottom 到可用视口底部。其背景为 `#FAF9F7`、Padding 4px、Row Gap 2px、右边界 1px、Radius 0；Module Items 超出可用高度时只由 Menu Region 自身纵向滚动。

Trigger 内容顺序固定为仓库资源 `references/visual-assets/icons/application-module-switch.svg`（16px）→ Label → Chevron；Label 占据剩余宽度并使用 ellipsis，Chevron 不随文字长度漂移。Module Item 高 40px，使用 8px 12px Padding、8px Gap、12px Radius；Selected 使用 Primary Label + 16px Check，Hover 使用低强度 Surface，二者不得混淆，也不显示 Module Icon。

## 6. States / Interaction

```text
trigger: default / hover / open / focus-visible / disabled
item:    default / hover / selected / focus-visible / disabled
menu:    closed / open / scrolling
```

- Hover 使用 `color.neutral.bg.3`，不改变 Trigger / Item 尺寸；
- Open Trigger 使用低强度背景并保持 `aria-expanded=true`；
- Focus-visible 使用 `color.primary` 明确 Focus Cue；
- Disabled 不打开 Menu Region、不触发路由；
- Selected Item 不能再次触发无意义的 Module 切换。

### Module 切换

- 展开/关闭由组件维护；
- 当前模块不重复触发选择；
- 业务路由计算留在调用方；
- 点击模块项后关闭 Menu Region，并把新的 selected item 回传；
- Escape 关闭并返回 Trigger；
- 键盘方向键/Tab 的实际菜单模式必须保持可访问；
- 业务页面不得复制一套模块展开层。

选择新 Module 后必须原子更新 `currentModule`、当前 Module 的 Business Tabs 与 Route：优先恢复该 Module 上次仍可见的 Active Tab；没有可恢复项时进入配置顺序中的第一个可见 Tab。更新成功后关闭旧 Module 的失效 Module Menu / Navigation Settings Panel，菜单列关闭并把焦点返回 Module Trigger；不得短暂显示上一 Module 的 Tabs，也不得选择隐藏 Tab。

每个 Module 的最后 Active Tab 可以按 `current user + application + module` 保存。没有真实偏好存储时仅保持当前会话，不伪造跨会话恢复。

### 应用配置与切换验收

[浅色多模块菜单](../../../references/visual-assets/application-module/application-secondary-navigation/modules-light.png) · [深色多模块菜单](../../../references/visual-assets/application-module/application-secondary-navigation/modules-dark.png)

- 模块目录来自应用配置。配置者可选择每个模块对应的业务页面，调整名称、顺序和默认模块。用稳定标识关联内容，改名或排序后仍定位原模块。名称与标识应可区分。
- 单模块保持静态。左槽名称按 `24:83` 的 `15:360`、`299:2247`、`299:2259` 使用 14/20px、600。静态名称、默认、移入和展开共用该值。即使名称与应用栏重复也保留左槽。多模块时，左侧选择模块，中间只出现该模块的业务页签。右侧导航设置仅管理当前模块内的页签，不在此处修改应用模块目录。
- 首次进入使用配置入口。返回时恢复该模块仍可见的页签和排序。无可恢复页签时按可见顺序回退。切换后同步核对模块名、选中勾、地址、页签及正文。
- 离开有草稿的设置页前沿用未保存保护。继续编辑或校验失败时保留当前模块与草稿。保存成功或确认放弃后才进入目标模块。
- 配图为本地虚构业务示例，模块名称、数量及数据不作为新项目默认值。

## 7. 响应式

- 模块名称过长使用 ellipsis，不隐藏当前模块名称；
- 168px Module Slot 与 Menu Region 保持不变；空间不足由 Business Tabs 区滚动，不挤压模块槽；
- 可用高度不足时 Menu Region 自身纵向滚动；
- 200% zoom 下 Trigger、Menu Region 和当前模块可访问。

## 8. 禁止事项

- 禁止消费 `--application-* / --ui-*`；
- 禁止业务页面重建 Module Picker；
- 禁止依赖外部源码决定尺寸；
- 禁止当前模块点击产生无意义重复路由。
- 禁止把 Module Menu 恢复成 320px Popover 或 20px 圆角浮层；
- 禁止在 Menu Item 中添加业务模块 Icon；Trigger 仅允许仓库内固定的 Figma SVG `application-module-switch.svg`，不得使用旧版 299:1888 或相似 Lucide；
- 禁止单模块时显示无内容 Chevron 或空 Menu Region；
- 禁止切换 Module 后继续显示上一 Module 的 Business Tabs；
- 禁止通过只改 Label、不更新 Route 与 Tabs 的方式伪造 Module 切换。

## 9. 验收

- [ ] 多模块 Trigger = 16px 通用切换 Icon → Label → Chevron，单模块 Static Anchor 保留 16px 模块切换图标与 14/20px、600 的名称，无 Chevron / Empty Menu；
- [ ] Module Menu = 168px / Secondary Bottom → Viewport Bottom / 4px Padding / 2px Row Gap / 1px Right Divider / 0px Radius；
- [ ] Module Item = 40px / 8px 12px Padding / 8px Gap / 12px Radius / conditional 16px Check / no Icon；
- [ ] default / hover / open / focus-visible / disabled / selected 状态可辨识；
- [ ] 切换 Module 同步更新 Module、Business Tabs 与 Route，并恢复有效 Active Tab；
- [ ] Escape / 外部关闭 / 选择后焦点恢复正确；
- [ ] 200% zoom 下 Trigger、Menu Region、滚动和当前模块可访问。

### 9.1 GAP Design Kit Trigger 结构（2026-11-23）

Figma `24:83 / 应用二级模块切换` 组件宽 168px、高 48px；现行 Default/Hover/Open 的 Trigger 均引用 **`367:2189 / icon/模块切换`（16px）** + 当前模块名称 + Chevron。旧 `299:1888` 已被命名为 `icon/模块切换旧`，不允许继续使用。固定资产：`references/visual-assets/icons/application-module-switch.svg`。图标只是模块选择能力，不是当前模块 Logo。展开列表项仍为 Label + conditional Check，禁止机械把 Trigger 的图标复制到所有菜单项。

## 10. 校准来源（不作为运行时依赖）

- Figma `2010:4643`（“模块切换、tab设置”）：168px 模块菜单列、40px Module Item、Label + Selected Check 与菜单状态。
- `references/visual-assets/legacy-showcase/module-switcher-menu.png` 仅存档旧场景，禁止用于当前还原。原图展示Shell 内模块菜单与 Navigation Settings 同时展开的视觉校准。


### 2026-11-24 Module Switch Icon 固定资源门禁

`moduleSwitchIcon = "references/visual-assets/icons/application-module-switch.svg"` 为当前唯一可用来源；它是 Figma `367:2189` 源导出的**固定 16×16 彩色 SVG**，含 `#A79C96` / `#5D4138` 双层方块、白色循环箭头和 Gaussian Blur 细节。必须作为真正静态资源随应用打包，不得引用 Figma 运行时 URL、在线 Lucide 或用旧 `299:1888` “网格线”图标替换。二级导航中各模块共享此通用切换能力图标，不因模块名称改变图形。只有 Menu 的每个选项不显示该图标。

此资源是 `05-图标与视觉资产` 已批准的**唯一 Figma 专用功能 Icon 例外**，其它业务 Tab/操作图标继续按 Lucide。当前资源在 Light/Dark 使用相同导出颜色，若需真正分主题版本，应先获得 Figma 可验证的另一个资产，禁止生成器自行改色。
