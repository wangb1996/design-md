# design-md v2.0 生成执行合同 / GENERATIVE SPEC PACKAGE

需要持续对照输入和结果时，按[配置与预览工作区](03-页面布局/07-复合布局/复合布局.md#配置与预览工作区)组织区域。维护字段与模板按 MANAGEMENT，读取固定口径结果按[报表模板与结果视图](05-页面类型/05-报表页面/报表页面.md#报表模板与结果视图)，比较趋势与定位异常按 ANALYSIS。只装配需求中存在的能力。

先按[分析与报表的选择](05-页面类型/04-分析页面/分析页面.md#分析与报表的选择)判断页面目标。生成 ANALYSIS 时分别列出全局条件、单图控件和明确联动的目标。示例仅说明交互范围，单个业务任务中的字段、流程和权限只适用于该任务。

生成 REPORT 时先确定统计周期、汇总维度、单位、公式、查看和输出权限。参照[汇总报表示例](05-页面类型/05-报表页面/报表页面.md#汇总报表示例)核对筛选合计、明细和导出范围。

按分类维护配置时使用[独立设置页](05-页面类型/03-管理页面/管理页面.md#独立设置页)。右侧使用分组表单，复用设置分栏与可选页头。明确保存范围、未保存离开策略和只读权限。

[查询摘要和独立刷新](components/03-application-module/application-query-toolbar/application-query-toolbar.md#查询摘要和独立刷新)默认隐藏，只有用户明确要求对应项才展示。摘要隐藏时同步移除分隔线。分页总数和勾选后的批量操作不受影响。

> 适用范围为 PC SaaS，含业务应用内的数据看板。独立大屏、移动端、小程序和营销视觉请按[设计规范中心](README.md)选择对应领域。

> 一级页默认隐藏数据更新操作区，二级页有真实上级时使用面包屑。按[页头显隐](components/03-application-module/application-page-header/application-page-header.md#页头显隐)决定是否装配。下文画板和结构示例中的页头仅在启用时占位。可查看的业务记录按[整行打开详情](components/03-application-module/application-record-list/application-record-list.md#整行打开详情)执行。

> 2026-12-25 · [组件库盘点](components/README.md#组件库复核)。左侧筛选组与右侧工具组（搜索、排序、模式、设置）按[查询栏](components/03-application-module/application-query-toolbar/application-query-toolbar.md#搜索框位置)依次排列。详情、新建弹窗、平台导航与分栏复用[拖动组件](components/02-application-atomic/application-split-resize-handle/application-split-resize-handle.md#宿主与边界)。缺省图选择见[空状态](components/01-foundation/foundation-empty/foundation-empty.md#缺省反馈)。

> [分栏标题与数据更新](components/03-application-module/application-page-layout-container/application-page-layout-container.md#分栏标题与数据更新)　常规列表切换分栏保留页头显隐选择，启用时通栏显示，右栏显示定位标题。设置页分栏沿用右栏数据更新结构。

> 普通 PC SaaS 内容页默认五种页面模式，分栏右侧为结果集时默认四种呈现，也可由左侧单条记录驱动右侧详情正文。右侧禁止再次分栏。未指定时直接采用[内容模式与切换预览](components/03-application-module/application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)的默认集合，初始选中项单独确定。

> 版本：v2.0.0-draft  
> 状态：Normative / 生成期最高优先级合同  
> 目标：**任何人或生成器只使用本仓库 Normative Markdown，即可生成结构、视觉、交互、图标资产与响应式行为确定的业务页面。**

---

## 产品原型的设计转换

产品经理提供的 HTML 可以说明当前任务要完成什么。先按[六类页面选择](#六类页面选择)识别每个入口和子场景，再按第 3 节读取适用规范。原型的框架、样式表、内联尺寸及占位图只描述原状，不能据此改写通用设计规则。

### 业务保留与组件替换

| 原型中的内容 | 应保留或查明 | 设计处理 |
| --- | --- | --- |
| 模块、页签、返回和深链接 | 业务名称、入口可见范围、目标对象和返回位置 | 区分同层切换与进入下级。按[页头显隐](components/03-application-module/application-page-header/application-page-header.md#页头显隐)安排面包屑与数据更新，保留有业务含义的时间。 |
| 搜索、筛选、排序与视图 | 字段、默认值、触发时机、组合逻辑、选择范围、清除与应用的区别 | 按[查询工具栏](components/03-application-module/application-query-toolbar/application-query-toolbar.md#搜索框位置)重排。常用条件和更多条件之间移动时保留已生效值及可见反馈。 |
| 列表、分组、选中项 | 主键、行内动作、合计口径、勾选范围、定位与结果关系 | 按[内容模式](components/03-application-module/application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)装配。[整行打开详情](components/03-application-module/application-record-list/application-record-list.md#整行打开详情)时隔离复选框、链接和操作按钮。 |
| 表单、流程、详情 | 类型、单位、精度、必填与联动、可办角色和状态、提交结果、草稿及失败恢复 | 新建按第 9A 节装配。详情按[承载方式与状态](05-页面类型/06-详情页面/详情页面.md#装配与状态核对)选择，业务动作按[操作示例](components/03-application-module/application-detail-drawer/application-detail-drawer.md#业务操作示例)和当前授权安排。 |
| 指标、图表与导出 | 时间口径、维度、计算公式、明细范围、输出字段与授权 | 区分[分析联动](05-页面类型/04-分析页面/分析页面.md#联动示例)和[固定报表](05-页面类型/05-报表页面/报表页面.md#装配与状态核对)。换呈现时保持计算口径，不能由可见列推定导出权限。 |

### 差异判断

- **业务行为**　以当前明确需求、已确认的例外及可复现的原型路径为依据。同名操作若作用对象、授权条件、写入时点或结果不同，分别登记。仅有图标、占位数据或无响应按钮时，注明尚无证据的部分。
- **界面表达**　组件替换、布局重排和响应式收纳按对应规范执行。可以合并重复入口，但要验证原有角色仍能找到等效路径。原型没有展示的通用交互可以按规范补齐，前提是已有业务依据，不额外赋予写入、审批、导出等权限。
- **冲突与缺口**　若重排改变了提交或取消的含义，或模板要求的分组、日期、角色与原型不符，明确记录差异。缺失的业务决定交由产品确认，缺失的设计规则按第 1 节登记。保留不依赖该决定的部分。
- **验收**　用相同角色、条件和对象核对改造前后的结果，再按[交互参考与同主题截图](references/visual-reference-index.md)检查目标页面的几何和视觉状态。业务等价、视觉符合、真实接口接入分别给出结论。

### 原型动作与复测证据

- 从原型和目标分别清点入口，按角色、对象、前置状态和可验证结果配对。以动作编号追踪同一意图，控件改名或移入菜单后仍保留来源。一个入口拆成多个操作时逐项验证，多个入口合并时逐个复现原有条件。新入口要有需求或适用设计依据，移除原有能力另附明确决定和后续路径。
- 用同一对象验证改变的值和应保持的值。整行打开详情后，原有勾选仍只改变选择。退回失败保留原因，重试成功后核对记录状态、计数与来源位置。上述例子只适用于有相应业务的页面。视觉变化按[全局视觉一致性联合验收](06-基础通用规范/04-验收与治理/验收与治理.md#全局视觉一致性联合验收)逐个载体检查。
- 业务等价、视觉符合与接入情况各自保留结论及证据。截图只能说明可见状态，本地演示不能证明服务端授权或真实写入。静态原型未说明的行为保留为待确认。
- 修复后保留原缺陷、原版本和原证据。记录变更位置，以新版本重放失败条件及相邻正常路径，分别取得新证据。原型发生变更时先说明哪些预期已改变，逐项补测受影响分支。受阻、未测或不适用须注明原因，不能沿用旧结论填补。

## 六类页面选择

先用一句话说明用户进入后要完成的主要任务，再选择页面类型。沿下表进入对应的「装配与状态核对」，结合该页的专属问题与验收条款使用。组件尺寸和样式以对应组件规范为准。

| 页面类型 | 主要任务 | 选择依据 |
| --- | --- | --- |
| [工作台 · WORKBENCH](05-页面类型/01-工作台/工作台.md#装配与状态核对) | 掌握当前情况并进入待办 | 总览与全部待办属于同一工作台。综合布局用 COMPOSITE 特殊结构。 |
| [台账 · LEDGER](05-页面类型/02-台账/台账.md#装配与状态核对) | 查找、筛选和核对多条记录 | 一组记录可有多种呈现。存在编辑入口不自动改变页面类型。 |
| [管理 · MANAGEMENT](05-页面类型/03-管理页面/管理页面.md#装配与状态核对) | 维护对象、办理事项或配置规则 | 区分记录维护、按对象办理和分类设置。 |
| [分析 · ANALYSIS](05-页面类型/04-分析页面/分析页面.md#装配与状态核对) | 解释趋势、差异或异常 | 声明全局范围、单图控制以及显式联动。 |
| [报表 · REPORT](05-页面类型/05-报表页面/报表页面.md#装配与状态核对) | 复核或交付固定口径的统计结果 | 说明统计口径、合计范围与输出权限。 |
| [详情 · DETAIL](05-页面类型/06-详情页面/详情页面.md#装配与状态核对) | 围绕单一对象查看或处理 | 正文可以复用。抽屉和内嵌正文不改变来源页的根模式。 |

按[全局视觉一致性联合验收](06-基础通用规范/04-验收与治理/验收与治理.md#全局视觉一致性联合验收)逐入口记录需要保持的对象、视觉状态、允许变化的布局与返回结果。

按[复杂内容与极端场景](06-基础通用规范/01-视口适配/视口适配.md#复杂内容与极端场景)为关键字段标注文案边界、换行或省略方式、完整查看入口与滚动范围。保留数值口径、对象身份和可见权限。

按[表单校验与操作反馈](06-基础通用规范/03-系统状态页面/系统状态页面.md#表单校验与操作反馈)区分校验状态、写入结果及后续读取，明确重复操作保护和批量重试范围。按[长错误提示与表单错误摘要](06-基础通用规范/03-系统状态页面/系统状态页面.md#长错误提示与表单错误摘要)安排字段提示、跨区跳转与固定操作区，说明校验前后的焦点位置。

按[长表单分组与跨步骤校验](06-基础通用规范/03-系统状态页面/系统状态页面.md#长表单分组与跨步骤校验)选择同页分组或分步办理，列出前置条件、回改影响、返回位置和真实写入时点。明细录入按[明细行编辑与合计联动](06-基础通用规范/03-系统状态页面/系统状态页面.md#明细行编辑与合计联动)明确可复制字段、删除方式、行内与跨行校验、合计范围和计算依据。

有单据材料时按[附件操作与权限](06-基础通用规范/03-系统状态页面/系统状态页面.md#附件操作与权限)明确可见内容和操作，区分上传、关联、替换生效与单据保存，核对同名文件和权限变化。

按[危险操作确认与撤销](06-基础通用规范/03-系统状态页面/系统状态页面.md#危险操作确认与撤销)标明实际后果、受影响对象和允许恢复的条件，区分提交前取消、执行中申请取消和成功后撤销。

按[键盘操作与焦点恢复](06-基础通用规范/07-交互表面/交互表面.md#键盘操作与焦点恢复)标注入口、组内方向键、激活条件和退出落点。为错误、收纳、失效与权限变化安排可达的恢复路径。

[双主题表面与状态保持](06-基础通用规范/06-主题适配/主题适配.md#双主题表面与状态保持) · [窄屏重排与缩放恢复](06-基础通用规范/01-视口适配/视口适配.md#窄屏重排与缩放恢复)　分别核对实际承色背景、独立弹层、断点两侧、真实浏览器 200% 缩放与恢复后的可操作状态。

按[全局动效与中断恢复](06-基础通用规范/07-交互表面/交互表面.md#全局动效与中断恢复)区分组件已有时长与候选建议。写明正常、反向、取消和减少动态效果时的结果。

按[滚动与拖动交互](06-基础通用规范/01-视口适配/视口适配.md#滚动与拖动交互)逐轴确认滚动区域，标出吸附基准、固定列、边界交接、拖动取消和保存时点。宽表按[列宽调整与固定列](components/03-application-module/application-record-list/application-record-list.md#列宽调整与固定列)区分容器变化、列宽偏好和实际可滚动范围。

按[弹层定位与关闭](06-基础通用规范/07-交互表面/交互表面.md#弹层定位与关闭)区分带遮罩抽屉、模态弹窗和非模态浮层。抽屉默认点击遮罩关闭。模态弹窗仅允许提交成功、取消或关闭控件退出。

按[页面视觉层级与排版间距](06-基础通用规范/07-交互表面/交互表面.md#页面视觉层级与排版间距)确认各层背景、内外边界、分区间隔和文字图标对齐。先确定宿主，再选组件变体。

先按[组件视觉状态组合](06-基础通用规范/07-交互表面/交互表面.md#组件视觉状态组合)核对具体控件的默认外观、当前值、临时操作、键盘焦点与恢复。对照相同宿主下的浅深主题。

按[异常与空状态选择](06-基础通用规范/03-系统状态页面/系统状态页面.md#异常与空状态选择)逐区写明数据和权限依据，区分业务范围为空、查询无匹配、读取失败与操作失败，说明恢复时保留的条件。按[列表空结果与加载失败](06-基础通用规范/03-系统状态页面/系统状态页面.md#列表空结果与加载失败)确定列表提示、操作范围与恢复位置。已有结果时按[列表刷新与数据时间](06-基础通用规范/03-系统状态页面/系统状态页面.md#列表刷新与数据时间)说明等待状态、时间来源与重复操作。涉及连接中断时按[断网与恢复时的界面反馈](06-基础通用规范/03-系统状态页面/系统状态页面.md#断网与恢复时的界面反馈)选择提示位置，分别记录可见旧数据、可继续编辑的内容和提交结果。

涉及模块切换、离开编辑或返回时，按[跨页面切换与恢复](06-基础通用规范/03-系统状态页面/系统状态页面.md#跨页面切换与恢复)写明来源、保存范围、有效权限、目标和失败后的落点。

**混合场景**　以当前主任务为准。例如，在工作台查看指标、进入台账筛选、再打开某条记录时，分别记录各层的查询、选中项与返回位置。从台账打开抽屉时保留台账上下文，进入独立详情页时改用 DETAIL。工作台的一张趋势图、报表中的明细表和列表的列设置均不单独产生新页面。

**状态与证据**　逐个区域注明加载、成功、空数据、无匹配、无权限、失败与恢复中适用的状态。每个可执行动作写清作用对象、前置权限、联动区域、成功结果和失败后保留的内容。不能从演示里的业务字段或已实现的模板反推通用规则。

## 台账模板的组件组合

先用业务定义选内容，再按下表装配。模板可从同一份字段定义生成多种呈现。项目给出的字段名、权限、状态和顺序优先于参考案例。

| 业务输入 | 装配位置 | 变化时的行为 |
| --- | --- | --- |
| 对象名称、唯一编号、可见字段、业务视图 | [记录列表](components/03-application-module/application-record-list/application-record-list.md)和[查询栏](components/03-application-module/application-query-toolbar/application-query-toolbar.md) | 以当前授权结果更新统计、选择和分页。切换呈现时保留已提交的查询 |
| 左栏定位维度、看板归属、日历日期、卡片摘要 | [布局容器](components/03-application-module/application-page-layout-container/application-page-layout-container.md)和[数据呈现](components/03-application-module/application-data-display/application-data-display.md) | 同一记录在不同呈现中共用业务键。分栏只改变定位范围，右侧禁止再分栏 |
| 普通记录或无可见历史 | [详情正文](components/03-application-module/application-record-detail-body/application-record-detail-body.md)的 single | 使用单列，不留空侧栏。流程读取失败单独处理 |
| 有流程且需对照业务正文的记录 | [流程类左右抽屉](components/03-application-module/application-detail-drawer/application-detail-drawer.md)的 regular + main-aside | 指标通栏，主信息在左，已授权流程在右。紧凑视口按正文、流程的顺序重排。以实际事件连线，不用对象状态补造历史 |
| 可创建字段、必填项、可选值和授权动作 | [表单弹窗](components/03-application-module/application-form-dialog/application-form-dialog.md)与[抽屉头部](components/03-application-module/application-detail-drawer/application-detail-drawer.md#业务操作示例) | 按权限与当前状态提供动作。表单提交失败保留输入，成功后更新关联呈现 |

以上为已有组件的组合索引。具体几何和交互由所链接的组件定义。参考页只用于其对应场景，单列案例不覆盖有流程的左右布局。独立分析、工作台、设置及报表另选对应页面结构。

## 工作台与待办的组件组合

按[工作台](05-页面类型/01-工作台/工作台.md)装配同一个业务入口下的总览和全部待办。总览先展示指标，左列依次放分析和待办，右列放单列快捷操作。一级[页头](components/03-application-module/application-page-header/application-page-header.md)默认隐藏。全部待办用面包屑返回，不增加独立业务页签。

- 总览与全部待办复用同一组可见记录、状态定义和筛选维度。工作台指标默认只读。业务明确允许下钻时，给可点击项明确的入口标识与键盘焦点，进入台账时携带相同条件，台账按自己的列表规则展示。无目标入口时保持只读。
- 进入全部待办时传递当前分类和筛选。将两项筛选放到二级页头，更新时间与刷新共用入口。下方使用同口径指标与全宽待办列表。返回总览恢复来源分类、筛选、滚动与焦点，保留已经办理的业务结果。
- 待办整行和查看入口打开同一条[记录详情](components/03-application-module/application-detail-drawer/application-detail-drawer.md)。操作按当前身份和记录状态提供。写入成功后重新计算指标、图表与待办列表，失败时保留输入。

## 1. 核心原则

`design-md` v2.0 是独立的 Self-contained Generative UI Specification Package。

正式生成时：

- 本仓库 Normative Markdown 是唯一生成事实源；
- 不要求访问外部源码、外部仓库、设计稿、Catalog、Registry 或测试文件；
- 不允许通过 Ant Design / Material / Bootstrap / Tailwind / shadcn 或“常见后台经验”补齐缺口；**图标按第 13 节的 Lucide 默认规则及唯一固定 SVG 例外**使用，不得在生成时改画专用模块切换图标；
- CSS / HTML / React / Vue 是生成输出，不作为本规范包的并行事实源维护；
- 外部项目只允许由规范维护者用于校准设计事实，不能成为页面生成器运行时依赖；
- 规范无法回答生成必需问题时登记 Spec Gap，不猜测。

---

## 2. Normative Owner

| 规范域 | Owner |
| --- | --- |
| 应用架构 / 五层模型 | `00-应用UI框架总纲.md` |
| Foundation Token | `01-设计Token.md` |
| Light / Dark Theme mapping | `06-基础通用规范/06-主题适配/主题适配.md` |
| Shared interaction gradient/highlight | `06-基础通用规范/07-交互表面/交互表面.md` |
| Shell | `02-应用外层框架/` |
| Page Mode / 特殊结构 | `03-页面布局/` |
| Integration | `04-集成模式/` |
| Page Type | `05-页面类型/` |
| Viewport / Intake / State / Governance / Asset | `06-基础通用规范/` |
| Component | `components/` |

同一事实只能有一个 Normative Owner。其它文档只能引用或增加自身作用域的更具体约束。

### Token Owner Boundary

`01-设计Token.md` 的 resolved 值是 Light 默认尺度，Dark 值由 Theme Owner 持有。Figma 应用级语义变量在单一 Mode 内引用多模式基础变量，不意味着生成时锁定 Light。跨组件状态色/高光由 Shared Interaction Surface Owner 持有；Button、SearchField、ApplicationFilterMenu、QueryToolbar 只持有各自使用条件。

Foundation Token 只维护：

```text
Typography
Spacing
Radius
Color Primitive
```

Shell 高度、Drawer/Dialog 几何、Control Size、Card/Table/Metrics、Page Mode Geometry、Responsive Behavior、Chart Palette、Icon Geometry 等由各自 Owner 持有。

---

## 3. 标准读取顺序

```text
GENERATIVE-SPEC.md
        ↓
00-应用UI框架总纲.md
        ↓
01-设计Token.md
        ↓
06-基础通用规范/06-主题适配/主题适配.md（按 Theme 解析）
        ↓
06-基础通用规范/07-交互表面/交互表面.md（共享状态色/高光，按组件使用条件）
        ↓
06-基础通用规范/
        ↓
02-应用外层框架/
        ↓
05-页面类型/<pageType>/
        ↓
03-页面布局/<pageMode 或 special structure>/
        ↓
所需 components/
        ↓
04-集成模式/（仅需要时）
        ↓
生成 + 验收
```

Page Type 先确定任务、允许的 Page Mode 和业务内容；Page Mode 决定 Surface 结构；Component 提供确定性 Anatomy / State / Geometry。

仓库内不维护 CSS Mirror；Token、组件和布局的生成事实必须全部可以从上述 Markdown 读取链确定。

---

## 3A. 生成前视觉参考检查（强制）

创建或改造页面、模块或完整应用时，按[业务页面迭代与验收时机](06-基础通用规范/04-验收与治理/验收与治理.md#业务页面迭代与验收时机)区分首次查阅、连续修改与集中验证。**开始生成代码之前必须先仔细查阅**本仓库 `references/visual-assets/standards-showcase/` 目录。

执行顺序：

1. 先读 `references/visual-reference-index.md`，枚举现行场景与参考图，打开 `references/visual-assets/standards-showcase/index.html` 中对应场景（如 `#list`、`#detail`、`#split-card`），确认适用于目标 Shell、Page Type、Page Mode、组件及交互状态的素材，不允许仅凭文件名假设图片内容。
2. 选择目标主题，用「仅看页面」检查交互与滚动，逐张查看与任务有关的同主题截图；对工作台、台账、列表、卡片、分栏、看板、日历、详情 Drawer、导航、全局面板等，至少查看对应的参考图。生成完整应用时还应查看跨模块共享的 Shell、导航及典型页面图片。
3. 识别并记录导航层级、空间密度、留白、对齐、Surface/表格边距、控件组合、弹层层次、字体视觉节奏等；把相关截图作为**视觉校准样例**，在不违反 Normative Owner 的前提下最大程度还原。
4. 按本规范和具体 Owner 生成。业务迭代默认注明未测试，用户要求验证时以相同视口和状态对照截图验收。出现明显布局/间距/控件形态偏差时，应先修正再交付。
5. 素材缺失、无法打开或与 Normative 冲突时，要明确记录缺口；不能宣称已完成视觉对齐，也不能凭空猜测。**Normative Markdown 优先于截图**；截图不能覆盖正式 Token、Geometry、交互和权限合同。
6. 已明确废弃、被用户标记错误或与最新规范冲突的视觉片段，不可作为应当复刻的依据。

此步骤是**生成前强制门禁及生成后验收项**。同一任务内可复用未变化的参考。连续修改可以集中验收，验收前不得宣称视觉还原通过。

开始生成前必须从应用外层框架 Owner 的三种固定形态中确定且只选择一种：

| 外层形态 | 固定结构 | 侧栏与额外顶部行 |
| --- | --- | --- |
| 基础版业务应用 | 应用一级导航 48px → 应用二级导航 48px → 内容区域 | 不生成 `GlobalSidebar`、集团信息栏或左侧占位 |
| 集团版业务应用 | 集团信息栏 48px → 应用一级导航 48px → 应用二级导航 48px → 内容区域 | 不生成 `GlobalSidebar` 或其它额外行 |
| 平台版 | 左侧 `GlobalSidebar` + 右侧应用一级导航 48px → 应用二级导航 48px → 内容区域 | 视口宽度 （默认）>1180px 时侧栏 260px，<=1180px 时 52px；不生成集团信息栏 |

用户未明确指定外层形态时，默认 `applicationShell = BASIC_BUSINESS_APP`，不再把外层版本作为前置询问项。只有用户明确要求“集团版”或“平台版”时才分别使用 `GROUP_BUSINESS_APP` 或 `PLATFORM_APP`。不得根据页面复杂度、模块数量、业务名称、视觉偏好或响应式状态自动升级外层；不得使用其它外层名称替代上述三种形态，也不得组合出额外外层。`GlobalSidebar` 只属于平台版；集团信息栏只属于集团版。

导航动作按画板固定归属：基础版用户菜单位于应用一级导航末尾；集团版应用切换与用户菜单位于集团信息栏右侧；平台版用户上下文位于 `GlobalSidebar`。三种形态的二级导航均为左侧 168px 模块槽、中间业务 Tab、右侧 32×32px Navigation Settings。Module Switcher 的 Trigger 为 16px 通用切换 Icon + Label + Chevron，打开 168px 左侧菜单列（菜单项仅 Label + conditional Check），不生成 320px Popover 或 Module Icon；Navigation Settings 打开 260px 右侧设置区，显隐与排序即时应用且不生成 Save / Apply Footer。应用动作和业务 Tab 只按目标参考与应用配置生成，不能按通用后台习惯推断、补充、迁移或重排。

默认基础版使用固定装配模板：48px Application Primary Navigation → 48px Application Secondary Navigation → Content Canvas。一级导航的 Identity / Global Actions、二级导航的 Module Slot / Business Tabs / Navigation Settings，以及已启用的数据页面 Context Area 的 Title / Data Update / Page Actions 均按各自 Component Owner 原样装配。生成器只替换 Logo、Title、Module、Tab、真实更新时间、获授权动作与页面业务内容；不得改动行序、行高、槽位、控件几何、状态样式、动作归属或响应式规则。没有能力或权限的动作按 Owner 条件收起，但剩余动作不得重排到其它区域。

页面类型、Page Mode、内部结构变体、默认展示方式和控制区位置必须按各自 Normative Owner 的默认值一次确定。文档中登记多个有效变体，不等于允许生成器自行混搭；缺少选择时使用 Owner 明确登记的默认项，不随机选择。若 Owner 没有默认项且不同选择会改变整体结构，应在生成前合并询问，不要先生成再靠补充组件修正。

WORKBENCH 默认使用 `workbenchScene = overview`，按“可选的 52px Context Area → 6 项 Core Metrics 桌面槽位 → Main Grid”生成。Main Grid 为“左侧主列 + 右侧单列 Quick Actions Rail”；左侧主列先显示单一 Analysis Surface，再显示 Pending Surface，Quick Actions Rail 跨越两个区域的总高。不得生成“Pending / Quick Actions 约 60:40 + 底部 Analysis”，也不得把 Quick Actions 改成默认两列。

“所有待办”切换到 `workbenchScene = all-pending`，渲染“Page Header 筛选 + 同口径 Metrics + 全宽 Pending List Surface”；不以 Dialog / Drawer / Popover 承载，不继续渲染 Quick Actions / Analysis。该 Surface 内只包含工作台 Pending Type Tabs 与 RecordList，不自动生成设计中没有的完整 QueryToolbar、Search、Sort 或 Pagination。不将两个场景误登记为新 Page Type、Business View 或 COMPOSITE Variant。结构校准参考 Figma [`2026:1267 / 工作台结构`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2026-1267&m=dev) 与 [`2038:2548 / 全部待办`](https://www.figma.com/design/M0LYoEPnwKuqzX268RT1Fr/GAP%E5%B9%B3%E5%8F%B0?node-id=2038-2548&m=dev)；正式生成仍以 WORKBENCH Owner 的自包含文字合同为准。

LEDGER 同时开放 LIST 与 SPLIT 时存在强制例外：即使 SPLIT 有默认物理 Variant，也不得默认猜测左侧 Locator 卡片维度。生成前必须询问“切换到分栏后，左侧卡片按什么业务维度展示”，并确认卡片 Title / Count / Meta / Sort 与右侧 Result Scope 映射；当前上下文已有明确答案时才可直接复用。未确认时不得把 SPLIT 加入可用切换项。


### 3A.1 三级视觉参考选择（2026-12-28）

生成和验收均记录所用场景、主题、视口与缺口。排除参考工具栏与虚构业务设定。`legacy-showcase/` 只供追溯。缺少对应场景时按组件合同与可用源图校准，明确记录未验证项。

生成前与生成后均须读取 `references/visual-reference-index.md`，根据实际使用的组件、组合和页面选择对应 PNG。`visual-assets/foundation/`、`application-atomic/`、`application-module/` 是组件/组合参考；`standards-showcase/` 是页面结构参考。最新组件源用于视觉状态校准，当前 HTML 和配套截图用于页面结构及密度校准；Normative Owner 始终优先。原始像素尺寸、源主题、编辑器外框不得直接复制成运行时尺寸或 Stroke。未取得匹配主题、真实宿主背景或状态参考时登记视觉校准 Gap，不声称像素一致。

---

## 4. 五层运行时模型

```text
L1 pageType
L2 pageMode
L3 businessView
L4 dataControl
L5 dataPresentation
```

Page Type：

```text
WORKBENCH / MANAGEMENT / LEDGER / ANALYSIS / REPORT / DETAIL
```

Page Mode：

```text
LIST / CARD / SPLIT / BOARD / CALENDAR
```

禁止：

```text
pageLayout 作为 L2
DETAIL / COMPOSITE 进入 pageMode
contentPresentation 替代 dataPresentation
splitState.pageMode
```

`structureVariant / layoutVariant` 只允许作为 Owner-local 物理结构元数据。

### Context Area / Data Update

启用页面 Context Area 时，Data Update 必须按 `ApplicationPageHeader` Owner 生成，以最新 Figma `24:1521`（六个类型/布局变体）和 `300:2325`（三个 Refresh 状态）为准：桌面高度 **52px**；默认 `contextLayout=inline` 为 Title → **1×12px Divider** → `122×16px` 时间+刷新内容，字体 `12/16px`、图标 `12px`；明确 `contextLayout=stacked` 时改为 **4×36px 蓝色渐变条 + Title/Date 双行**，不再生成中间 Divider。Refresh Default/Hover/Pressed 仅将时间与图标从 `#696865` → `#006CD9` → `#0059B5` 变色，Figma **没有可见 Fill/Stroke/Effect**；透明可访问热区与 Refresh Loading/Error 由业务 Owner 控制。右侧操作通过真实 `页面操作#207:11` SLOT 装配（Gap 4px），无授权动作时连 Slot 一并收起；旧 `1996:148` Hover 灰底/12×12 Divider 不能覆盖本合同。

禁止把 Data Update 移到右侧 Actions、把刷新图标拆成独立按钮、用客户端当前时钟冒充数据更新时间，或因有/无动作改变 Header 高度和 Leading 顺序。

---

## 5. Page Mode Switch

Page Mode Switch 修改：

```text
PageState.pageMode
```

当前标准位置：

```text
LIST / CARD / BOARD / CALENDAR
→ Data Control / Query Toolbar / Right Actions

SPLIT
→ Left Sidebar / Locator 标题行 / Right Side
```

规则：

- 当前 Page Type 开放两个及以上 Page Mode 时才渲染；
- 单一模式不渲染、不留占位；
- 同一页面最多一组；
- Page Header 不承载 Page Mode Switch；
- 普通模式下 Page Mode Switch 与 Query / Presentation Settings 同处 Data Control，但状态彼此独立；
- SPLIT 下 Page Mode Switch 位于左侧 Locator 标题行 右侧；
- Responsive 不得把 Page Mode Switch 搬到错误作用域。
- LIST 与 SPLIT 切换必须按目标 Page Mode Owner 完整替换 Surface；禁止为复用实现而混合 Sidebar、Toolbar 位置、Surface 层级、间距或局部几何。

### SPLIT View Mode

可调宽 SPLIT 须先读取[拖动组件](components/02-application-atomic/application-split-resize-handle/application-split-resize-handle.md)及其主题映射，加载 GAP 584:2767 三态参考，再装配唯一的交互边界。静态分隔线与可调宽组件互斥。

```text
Right View Mode
→ splitState.dataPresentation
→ PageState.pageMode remains SPLIT
```

Right View Mode 保持在右侧 Content Control / QueryToolbar 范围内，只改变右侧内容呈现；它与左侧 Page Mode Switch 不得合并。

---

## 6. Data Control

`ApplicationQueryToolbar` 标准：

```text
Row 1 / Header (conditional)
├─ Business View Tabs
└─ Local Header Actions

Row 2 / Body
├─ Left   [Context Summary → Divider] → 全部已选 Quick Filters（最多 4 个）→ 更多筛选（可选）→ 自定义筛选（可选）
└─ Right  Search → Sort → Page Mode Switch (ordinary modes, optional) → Presentation-specific Settings / Local Display Actions

Row 3 / Feedback (conditional)
├─ Applied Filter Tags × N
└─ 「清空」胶囊（真实已应用过滤条件非空才存在）
```

左组最多 4 个已选 Quick Filter 仍全部直显，Sort 不可隐藏、移动或重排。`84:2803` 的 `39:2626 / 更多`（66×32px）是独立 `435:2401 / 更多筛选` 弹窗入口，**不是**自动展开隐藏 Quick Filters；`39:2414 / 自定义筛选`（36×32px）只负责前四个内联快捷字段配置。弹窗实际尺寸和交互必须读取 `components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md`，不能继续将其描述成“菜单或弹窗无设计”。Figma 尚无 Click→Open 连线，运行时受控实现与 Figma Prototype 是否完成要分别核验。

已校准关键值：

```text
Query pill item gap     = 4px
Conditional row gap     = 8px
Tabs / Query height     = 32px / 32px
Applied Feedback height = 28px
SearchField radius       = 12px
Filter / Select radius   = 12px
Filter trigger height    = 32px
Dropdown chevron         = 16px Lucide chevron-down
```

Search 默认 Enter 或明确 Search 提交。

当前 `84:2803` 的单行条件高度 32/68/72/108px，Root Gap 8px。业务视图用 pill，反馈行高 28px，Tag Gap 4px。Feedback 中每条 `84:2796` Tag 使用 Primary 6% Solid 与 12px 移除 Icon，末尾仅一个 `84:3009`「清空」40×28px 胶囊。Dropdown Overlay 不计入文档流。

**类型区分**：普通 Foundation Select、NativeSelect 与 Page Mode Dropdown 默认使用正式 Lucide `chevron-down`（16×16px，16px 坐标路径 `M4 6L8 10L12 6`）；NativeSelect 保留原生语义但用 `appearance: none` + 惰性 Icon Overlay。**Inline Quick Filter** 必须使用 Figma `39:2328 / 快捷筛选` 的 `ApplicationFilterMenu`：关闭为 `chevron-down`，激活/展开为 `chevron-up`，且按其独立 Trigger State 取背景；禁止将普通 Select 的“展开箭头仍向下”规则套用于快捷筛选。所有控件均禁用浏览器默认箭头、字符、CSS 三角形或自绘近似。Figma Page Mode Dropdown Card = 短文案参考宽 140px / 五项参考高 177px / 4px padding / 2px gap / 16px radius / 0.5px 内描边 / 4px side offset；Item = 32px min-height / 6px 12px padding / 12px radius；当前项用 Check + selected 语义。

---

## 7. Presentation Settings

```text
DataTable      → 列设置
CardList       → 卡片设置
KanbanBoard    → 看板设置
Calendar       → 日历设置
Chart          → 图表设置
Timeline       → 时间轴设置
```

没有真实配置项时不渲染、不占位；每种 Presentation 的设置状态独立保存。

---

## 8. LIST / SPLIT / CARD / BOARD / CALENDAR Contract

GAP Design Kit 584:3436 使用 ApplicationPageLayoutContainer 的[内容模式与切换预览](components/03-application-module/application-page-layout-container/application-page-layout-container.md#内容模式与切换预览)。先按 pageType 与可用模式锁定变体、插槽和对应参考，再读各模式业务及交互要求。此组件的尺寸、记录卡结构与入口位置优先于历史页面和下文通用 Surface 默认值。旧平台画板仅用于显式要求复现旧版的项目。

- LIST 全宽内容区。表格、查询、条件反馈和分页共用一个连续面板。分页遵循[列表面板底部间距](components/03-application-module/application-page-layout-container/application-page-layout-container.md#列表面板底部间距)。
- 列表上方有统计区时按[统计区与列表滚动](components/03-application-module/application-page-layout-container/application-page-layout-container.md#统计区与列表滚动)处理上移、停靠和反向恢复。
- 按[查询与展示偏好联动](components/03-application-module/application-query-toolbar/application-query-toolbar.md#查询与展示偏好联动)检查草稿、条件标签、偏好与分页。支持勾选时按[本页选择与结果变化](components/03-application-module/application-record-list/application-record-list.md#本页选择与结果变化)复核范围、权限与返回状态。按[列表视图切换与返回](components/03-application-module/application-query-toolbar/application-query-toolbar.md#列表视图切换与返回)分别检查生效条件、排序、列偏好与记录定位。明确支持跨页选择时按[跨页勾选与全选匹配结果](components/03-application-module/application-record-list/application-record-list.md#跨页勾选与全选匹配结果)核对本页状态、全量范围、排除项与实际提交对象。
- 详情抽屉遵循[业务操作示例](components/03-application-module/application-detail-drawer/application-detail-drawer.md#业务操作示例)，默认使用 Header Actions。主操作最多一个，关闭固定最右，宽度不足时次要操作收入“更多”。只有 PRD 明确指定底部操作栏时才允许 Footer Actions，禁止自行补充底栏或占位。复用旧代码时组件规范优先于历史案例。
- 详情抽屉按[详情状态与请求隔离](components/03-application-module/application-detail-drawer/application-detail-drawer.md#详情状态与请求隔离)和[流程加载与空历史](components/03-application-module/application-record-detail-body/application-record-detail-body.md#流程加载与空历史)分别处理详情与历史请求，记录来源恢复策略及可见范围。
- SPLIT 先明确定位维度和选中项对右栏结果的影响。左栏标题承载根模式切换，独立目录搜索仅筛定位项。弹性右栏承载当前范围的汇总、业务视图、查询和结果。右栏视图不修改根模式。标题操作按已确认的宿主约定装配一次。
- CARD 保持与 LIST 相同的业务信息与查询范围，使用可重排的记录网格。BOARD 复用记录卡，按已确认的维度分列。
- CALENDAR 明确时间字段、范围和事件映射，日、周、月仅改变时间粒度。
- 模式切换保留兼容查询，按目标模式重新计算结果与汇总。入口随模式移动，旧表示与监听完整卸载。

开放 BOARD 前必须完成 Lane Dimension Gate：明确 `laneDimension.id / label`、Lane Title 来源、顺序、空 Lane 策略与 Record → Lane 映射。未确认时不得从 Status、Filter、Card 字段或 Figma 示例“看板维度”推断。CARD 与 BOARD 切换必须完整替换 Card Grid / Lane Track，不能折中布局。

示例框架的导航、更新时间、操作权限和内容数据按实际业务装配。

---

## 9. Component Calibration Baseline

当前自包含基础组件合同至少包括：

```text
Button default height        = 32px
Button sizes                 = 24 / 28 / 32 / 36px
Button radius                = 12px
Button horizontal padding    = 10px
Button icon-label gap        = 2px
SearchField radius           = 12px
Input / Select / Textarea    = 12px radius
Checkbox                     = 4px radius
Content Background Surface  = 20px radius
CARD/BOARD Record Card       = 12px radius
Dialog / Popover    = 20px radius
Tooltip / Bubble          = 12px radius
Full-height side Drawer      = 0px radius
Filter Trigger               = 32px height / 12px radius / 10px padding / 2px gap / up-down Chevron
Tabs line                    = 0 padding / 16px gap / 2px active indicator (二级导航 24:166 使用 36px 高、8px 间距、3px 底线)
Dropdown Chevron            = ordinary Select down / Quick Filter open up / no native arrow
Dropdown Card               = content-sized width / 4px padding / 16px radius
```

Input / Selection 类控件：

- 标准 Input / Select 的 Focus 使用 1px Primary Border + 2px outside Primary 15% Ring；Textarea 的焦点由自己的 Owner 单独登记，不得按旧输入框状态推断；
- SearchField 的 Default/Hover 使用共享主题状态色与高光；真正 Focus 使用 Default 单色填充（无高光）+ Primary Border + 2px outside Primary 15% Ring；Has Value 不自动等于 Focus。普通 Input / Select 仍使用主题纯色 Surface，禁止误叠加 Search 单色填充；
- 单行下拉菜单按 DropdownMenu 的[单行选项宽度](components/01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md#单行选项宽度)装配，保留勾选位置，先撑宽再避让视口。
- Selected Menu Item 主要使用 Check / selected state 表达，不能只依赖高饱和背景色；
- Icon-only Action 必须有自身可见 focus-visible 反馈。

---

## 9A. 全局新建操作载体 / Create Dialog Contract

- 所有业务“新建 / 新增 / 创建”记录、对象、任务、合同等操作，统一以**视口水平和垂直居中的模态 Dialog**承载，不使用 Drawer、Popover 或独立新建页替代。
- 标准目标宽度为 **680–1280px**，由字段复杂度与组件 Owner 确定具体值；标准目标高度为 **540px–80vh**；Dialog Shell 必须水平、垂直完全居中，不使用固定 Top Offset。
- 为满足 1024×576 和 200% zoom，在可用视口不足时可缩小至安全可用区域，不强制最小宽高导致裁切；禁止整窗 CSS scale / zoom。
- Header、Body、Footer 分区明确，Body 独立滚动，主要操作按钮持续可见；具备关闭、取消、提交、验证错误、加载、焦点陷阱与焦点回归。
- Header 默认只显示 Title 与必要 Close；没有明确业务要求时禁止自动生成 Description、Subtitle、Summary、说明文案或状态辅助信息。
- 必填字段名称后的 Required Indicator 必须使用 `color.danger (#E11919)`，并同时具备 `required / aria-required` 或框架等价语义。
- 输入、选择及其它字段 Control 必须优先复用本仓库对应 Foundation / Atomic 组件规范；不得在新建 Dialog 内自定义第二套样式或交互。没有满足需求的正式组件时登记 Spec Gap。
- 新建前需要先选择创建对象时使用 `SystemCreateButton`：按钮本体高 32px、`radius.12 (12px)`，菜单卡片宽 208px、8px Padding、`radius.16 (16px)`，菜单项高 32px、6px 12px Padding、`radius.12 (12px)`、间距 8px；选择后预填创建类型并打开真实新建 Dialog。禁止把按钮本体误写为 16px 圆角或实现为 split button。
- 本条只约束**新建操作**；详情 Drawer、编辑流程以及非新建确认提示保持各自 Owner 的独立合同。
- 具体实现以 `components/01-foundation/foundation-dialog/foundation-dialog.md` 和 `components/03-application-module/application-form-dialog/application-form-dialog.md` 为准。

---

## 10. Markdown 可生成合同

每个可生成 Component / Shell / Layout / Page Type 文档，在自身作用域内至少回答：

```text
role / responsibility
anatomy / structure
content / data contract
variants
states
interaction
geometry
Foundation Token mapping
icon / asset mapping (when used)
responsive behavior
accessibility
allowed composition
forbidden behavior
acceptance checklist
```

Page Type 还必须具备生成前专属 Questions 或明确 Spec Gap。

基础数值表达：

```text
<Token ID> (<resolved value>)
```

Owner-local Geometry 直接登记最终值，不创建伪全局 Token。

---

## 11. 页面生成前 Intake

读取：

`06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md`

至少解析：

```text
Page Mission
pageType
role / permission
availablePageModes + defaultPageMode
specialStructureAsset (optional)
Business View
Data Control
Data Presentation
Page / Batch / Record Actions
State Matrix
outputFormat
```

页面交付信息至少覆盖：页面任务卡、页面结构图、默认态、状态矩阵、交互说明、字段与文案、验收清单。

---

## 12. Implementation Output Policy

实现代码是生成结果，不是本规范包的事实源。

- 仓库不维护与 Normative Markdown 一一对应的 CSS / HTML / React / Vue Mirror；
- 生成器应直接把 Markdown 中的 Token、Geometry、State 与 Interaction 转译到目标技术栈；
- 目标项目可以建立自己的实现变量、组件代码和样式文件，但不得反向覆盖本规范；
- 如果某个实现事实无法从 Markdown 唯一确定，应回到对应 Owner 补规范，而不是在本仓库增加第二份实现镜像。

---

## 13. Icon / Asset

- **默认功能图标来源：** [Lucide 官方图标目录](https://lucide.dev/icons)，所有普通功能/导航/状态/动作 Icon 必须用官方 SVG 路径。**唯一例外**：Figma 专用 `ApplicationModuleSwitcher.Trigger` 的模块切换 Icon 由本仓库固定 SVG `references/visual-assets/icons/application-module-switch.svg` 提供（来源 `367:2189`）；不允许任何第二个例外或自行手绘近似资源。
- **统一线性 Icon 样式（Lucide）：** `viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、`stroke-width="2"`、round cap/join。**Figma 专用模块切换资源保留原始 `viewBox="0 0 16 16"`、彩色 Fill、滤镜和小号白色 Path**，不能套用 Lucide 线条合同。
- **离线可生成：** 从 Lucide 获取的图标应在生成结果中使用内联 SVG，或由仓库维护经过版本确认的官方 SVG 快照；不得依赖运行时在线 CDN。已缓存且确认为官方版本的 SVG 可离线复用。
- 原 `06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md` 中的手工 SVG Registry 仅作历史语义对照；若几何与 Lucide 官方冲突，以 Lucide 官方几何为准。
- 官方目录没有对应图标时，登记 Spec Gap，不得用 Emoji、字体字符、私造 SVG 或其它库替代；**`application-module-switch.svg` 已作为经过 Figma 源核验且随仓库打包的唯一明确例外，不属于未定义 Spec Gap**。
- Logo、业务照片及插画不是功能 Icon，按其资产 Owner 处理。

---

## 14. Accessibility / Responsive

按[设计还原与证据](06-基础通用规范/04-验收与治理/验收与治理.md#设计还原与证据)逐层比较几何、视觉与交互效果，记录实际覆盖的状态及未测项。视口与缩放按同文第 2 节执行。

参考 1920×1080；最低支持 1024×576；必须验收 200% zoom。

- 键盘顺序跟随任务顺序；
- Icon-only 必须有可访问名称；
- Selected / Error / Permission 不只靠颜色；
- Reduced Motion 不能破坏结果、导航、关闭或焦点恢复；
- 不通过整页 `scale()` / CSS `zoom` 适配；
- Responsive 下 Page Mode Switch 仍必须留在当前模式对应的正确 Data Control / Locator Control 作用域。

---

## 15. Spec Gap

以下属于 Spec Gap：

- 关键尺寸、状态或交互没有 Owner；
- 文档只有概念，没有足以生成的确定值；
- 两个 Normative Owner 对同一事实冲突；
- Icon / Asset 无本地 geometry / fallback；
- 必须依赖外部 UI Framework 默认值才能看起来正确；
- Page Type 缺少完成业务生成所需的字段、权限、动作或状态定义。

Spec Gap 不允许由生成器永久猜测解决。

---

## 16. Isolation Test

v2 发布前，仅提供 design-md Normative Markdown，至少生成并验收：

1. LEDGER / LIST
2. LEDGER / SPLIT
3. LEDGER / CARD
4. LEDGER / BOARD
5. MANAGEMENT / BOARD
6. REPORT / LIST
7. WORKBENCH / COMPOSITE special structure
8. DETAIL Drawer + Independent Detail

通过条件：

- 无外部仓库读取；
- 无外部 UI Framework 默认样式猜测；
- 无仓库内 Derived CSS / framework mirror 依赖；
- Shell / Page Mode / View Mode / Settings 位置确定；
- Component 可仅凭 Markdown 还原；
- Icon / Asset 有 deterministic fallback；
- 1024×576 / 200% zoom 行为可判断；
- 不出现“去源码确认 / 以生产实现为准”；
- 同一事实只有一个 Owner。

---

## 16A. GAP Design Kit 校准覆盖范围（2026-11-23）

本次规范维护对照 Figma `PS4I3rCMCtVQzYouWtQtKP`，已确认并更新 Foundation Token、Button、Badge、Input、Select、Switch、SearchField、Table、Pagination、FilterMenu、PageHeader、RecordList、DetailDrawer、RecordDetailBody、Shell 与 Navigation 的对应 Owner，并新增业务发票视图 Owner。最新 Button 32px：Padding 10px / Gap 2px；Badge Small/Regular/Large：20/24/32px 与 Radius 20px；表头高 44px、表体标准示例 56px、选择列宽 48px；平台侧栏折叠外框 52px；Data Update 局部刷新图标 12px。以上事项以已更新的组件 Owner 为唯一最终尺寸来源，文档中尚未迁移的旧例子与旧绝对数值不得覆盖 Owner。

该校准尚不代表整份设计库全部组件与业务图层已经过设计验收。未核对的组件、额外变体和跨组件视觉影响需要继续按照本规范的 Spec Gap / Isolation Test 处理；不要把新 Figma 的展示尺寸当作业务强制固定宽度。

### 16B. GAP 2026-11-24 主题和高光增量

- `基础token` 已含浅色/深色两个模式；Dark 颜色、应用 Semantic Alias 和 Theme 切换只由 `06-基础通用规范/06-主题适配/主题适配.md` 解释。
- Button 15/15 个共享填充变体各绑定一个 SOLID。默认、移入、按下对应 4%、8%、12%。危险 Hover `89:3071` 与 Pressed `89:3206` 同步采用该规则。 主要按钮独立用主色。共享高光只含两道内阴影，无背景模糊。
- 所有弹窗标题统一使用导航背景，正文和操作区使用内容卡片色。详情抽屉保持卡片色标题和导航色外层。下拉卡片与用户资料卡片共用 0.5px 内描边和单层投影。
- 三类 DetailDrawer 都复用 Figma `348:2217` 的 48px 头部，左侧 Context Label + 可选业务编号，右侧仅呈现真实授权动作和 Close。
- 主题变更不影响 L1–L5、PageMode、业务数据或权限，实际页面需在 Light/Dark 下分别进行 A11y 与视觉回归。

## 17. v2 Ready Gate

- [ ] 自身足以理解和生成；
- [ ] 无外部 repository / commit / Catalog / source path 生成提示；
- [ ] Light Foundation 值来自 `01-设计Token.md`；Dark resolved 值与应用语义别名来自唯一 Theme Owner；共享单色填充/高光只引用交互表面 Owner；
- [ ] Owner-local Geometry 明确；
- [ ] 使用当前五层模型；
- [ ] 未指定外层时默认 `BASIC_BUSINESS_APP`，基础版固定装配只替换已登记内容；
- [ ] Secondary Navigation 的 Module / Tabs / Settings 几何、状态、路由和偏好行为可确定；
- [ ] Page Mode Switch 在普通模式的 Data Control 与 SPLIT 的左侧 Locator Control 中位置正确；
- [ ] Right View Mode / Presentation Settings 作用域正确；
- [ ] State / Responsive / A11y / Acceptance 完整；
- [ ] 不依赖 Derived CSS / HTML / framework mirror；
- [ ] 所有普通功能 Icon 均来自 Lucide 官方目录；唯一 Figma 专用 Module Switcher Icon 必须从 `references/visual-assets/icons/application-module-switch.svg` 离线读取、16×16px 无变形显示；
- [ ] 可通过 Isolation Test。


## GAP Design Kit 财务组件 Owner（2026-11-23）

`components/03-application-module/application-invoice-document/application-invoice-document.md` 持有电子发票 read/edit 视图唯一业务组件合同；`245:125` 的两种 Figma 变体为维护时证据。它不生成新 Page Type、不代替会计或税务流程。非发票内容不使用发票的红色文档表格皮肤，发票数据规则不允许从静态示例推断。


### GAP Design Kit 2026-11-23 完整校准变更

当前生成必须以对应 Owner 最新合同为准：Primary Application Identity 112×32px、Logo 24×24px、[平台侧栏](components/03-application-module/global-sidebar/global-sidebar.md#41-平台侧栏占位)收起外宽 52px（6 + 40 + 6），展开外宽 260px（12 + 236 + 12），拖动热区叠放，右侧只扣一次外宽；Button 默认 Padding 10px / Icon Gap 2px；Input/Select/SearchField Focus 为 1px Primary Border + 2px outside Primary 15% Ring；Switch 40×22px、Thumb 16px；QueryToolbar 32/68/72/108px，Applied Filter Tag 28px；Table Header 44px，普通单行 16/20px、历史业务双行密度由业务合同选择；Pagination Footer 56px；Drawer Aside 360px / Media 240×160px，显式支持 `media-summary + main-aside`；电子发票只读/编辑两种视图由独立 Invoice Owner 约束。静态画板不证明保存、税务校验或真实权限；未登记业务操作仍须按 Spec Gap 处理。


### GAP 2026-11-24 主题复检（历史 120 Variables；现行 124）

- Figma 基础变量现 **61 个**（Light/Dark），应用变量仍 **63 个**（仅 Light Mode + 引用）；新增 `容器色/5`/应用 `线条浅`、`中性色/白50`/应用 `文字白`，正确 Theme 语义由 Theme Owner 持有，`线条浅` 不自动映射到历史 `color.neutral.bg.4`。
- 查询表面使用共享 SOLID 与高光：Search Default/Hover，Filter Trigger Default/Hover/Pressed/SelectedClosed，Query Result Summary 已登记示例；普通 Input/Select 不应用共享单色填充。Filter Open = Primary 6% Solid + 上向 Chevron，Closed 为下向 Chevron。
- Search `hasValue` 与 `focus` 解耦；Figma HasValue 示例带 Focus Ring 并不足以确定失焦态；业务实现不保留假焦点框。
- 按[实际背景与文字抽样](06-基础通用规范/06-主题适配/主题适配.md#实际背景与文字抽样)和[透明度回退与状态复测](06-基础通用规范/07-交互表面/交互表面.md#透明度回退与状态复测)留下浅深主题的同条件记录，区分实测通过、未测和待处理差异。

- Dark 主色按[主色与交互前景](06-基础通用规范/06-主题适配/主题适配.md#主色与交互前景)解析。Danger 和三级文字在部分背景上的对比度可能不足 4.5:1，需经合法 Token 评审/实际视觉测试修复，不编造新的蓝红色值。


### GAP 2026-11-24 可复用弹窗 Footer 补录

Figma `354:2226 / 弹窗操作`（680×56px）是独立可复用组件，`188:685 / 默认`、`188:687 / 提示` 都引用其实例。其结构唯一规范为 `components/01-foundation/foundation-dialog/foundation-dialog.md`：Footer 四周 Padding 12px、右侧动作 Gap 4px、真实 `操作按钮#354:3` Slot、可选真实的左侧 Count/Position Context。不得把“共100条数据，当前第6条”等示例数据或两颗示例按钮强制带入真实业务；Loading/Cancel/Submit/Confirmation 仍由具体业务 Dialog Owner 决定。新建/编辑复用它但继续居中显示并保持 Body 独立滚动。


### GAP 2026-11-24 最终组件校准与单主分支读取规则

- 最新 Figma `PS4I3rCMCtVQzYouWtQtKP`：**11 页 / 47 Component Sets / 314 Component Nodes，基础/应用变量 61+63=124**，效果样式 8；此处覆盖本规范早期的 38/261 盘点记录。只有 `main` 是后续更新的规范来源，所有生成器必须从 `main` HEAD 读取相同 Owner，不得指向未合并的 agent/codex/Beta 历史分支。
- **Button**：Figma `类型10` 为主要按钮的 Hover/Pressed，`类型11` 为二级按钮的 Hover/Pressed；以 Button Owner 的 ID 映射归一，Secondary 只渲染一个可见 SOLID。Figma 示例双下载图标和示意文字不作为默认业务 API。
- **快捷筛选**：Figma `39:2328 / 快捷筛选` 具有专用 32px Trigger 的五态与真实独立菜单组合。QueryToolbar 的 Inline Quick Filter 只选 `ApplicationFilterMenu`，不得把它生成成普通 Foundation Select；`89:3754` 的单/多/级联菜单只有业务显式需要才出现。
- **表格组合**：Figma 新增 `375:2137 / 表格组合`（Default + 多选），其可替换表体 Slot、44px 表头、48px 多选工具条、56px 条件分页由 `ApplicationRecordList` 持有；列表 Canvas 仍保持统一 Surface，不新增第七种 Page Type/Mode。
- Page Type、Page Mode 与组件均保持已登记默认和布局约束。早期允许自由选择视觉方案的设计原则仅在 Owner **已经允许**的多个合法表达之间使用，不允许绕开确定性组件几何/行为。这是从历史 `Jnfuwfdh` 分支吸收的设计选择原则，不恢复旧 `pageLayout` 模型。


### GAP 2026-11-24 Figma 模块切换资产已固定

原 `299:1888` 为旧版 `icon/模块切换旧`；现行 Figma `367:2189` 的导出 SVG 已存入 `references/visual-assets/icons/application-module-switch.svg`，并同步到 Codex 插件离线快照。禁止使用 Lucide `layers`、`repeat` 或原“网格分栏”图标模仿。该资源是 **仅限 ApplicationModuleSwitcher.Trigger** 的窄例外：所有其它业务 Tab、Filter、Search、Refresh、Close 继续使用标准 Lucide。需直接复制原始 SVG 资源而不是生成新 Path，强制离线可用。


### GAP 2026-11-24 数据更新与页面操作 Figma 同步门禁

`数据更新、操作` Figma 页 `33:1059` 仍为 **2 Component Sets / 9 Components**：`24:1521 / 数据更新操作` 为 6 个 Root Variant（3 类 × 2 布局），`300:2325 / 数据更新` 为 3 个 Pointer 状态；尚未登记单独 Loading/Error Figma 变体。旧 `1996` 参考只用于业务流程，不可改写本规范的精确视觉规则：二级页按[二级页面面包屑](components/03-application-module/application-page-header/application-page-header.md#二级页面面包屑)用上级和当前页替换标题。按[数据更新操作标题字阶](components/03-application-module/application-page-header/application-page-header.md#数据更新操作标题字阶)区分上级 400 和当前页 500。首级左右 Title `16/20px` + 1×12 Divider + 12/16 Date；上下 Title `16/20px` + Date + 4×36 渐变条；Title/Date/右侧动作均不复制演示文案。数据更新仅自身文字/Icon 变色、透明视觉背景；有操作实例的 `页面操作#207:11` 是 Figma `SLOT`，使用 Foundation Button 的 10px Padding/2px Gap/最新渐变，高光和隐藏 Stroke 规则。所有入口仍由真实 `updatedAt`、`onRefresh`、`backAction` 与授权 Page Actions 驱动。


### GAP 2026-11-24 事项分级行和批量操作统一生成入口（Normative）

- **当业务明确有事项分级字段时**：使用 `ApplicationRecordList` 的 `matterLevel = default|urgent|medium|general`，Figma `375:2350 / 表体行` 的 4 个真实 Variant，分级的 Light/Dark 色值按 `06-基础通用规范/06-主题适配/主题适配.md` 解析。Row Root 为透明，**每个 Cell/选择列/固定操作列**应继承分级背景变量，而不是父级涂色后被白色 Cell 遮住。未明确等级时为默认内容卡片色，不得自动映射到蓝色“一般”。
- **仅当真实 Selection 非空**：在 `375:2137 / 表格组合` 的表头上方显示 `ListBatchActionBar` 48px Bar（`375:2265`）。Light 白底，Padding 上/右/下/左 = 8/12/8/16px，左侧 16px Checkbox + 12px Gap + 实际 selectedCount，右侧动作组 Gap 4px。Figma 3 个 Secondary 按钮、数字 21 均为样例；只渲染业务授权动作，Button 视觉仍由 Foundation Button Owner 持有，普通灰色 Bar 或独立 16px Radius Card 均是旧样式。
- **加载开关不改变等级**：Figma `加载#375:2` 默认 false，200×72px、x=-200 的 Rectangle Gradients 默认为不可见；没有证据允许常显 Shimmer，也没有 Dark 加载动效样例。不要把 Loading、Hover、Row Selection 或 Danger Badge 颜色误当成事项分级。
- 新增基础背景变量共有四个（危险/黄/蓝/绿），但当前只存在红/黄/蓝三个分级 Row 变体；绿色 Token 不得自动推断新业务等级。未完成的 Figma BatchBar 颜色 Alias 与 Dark 截图仍作为 Source Gap，而不是宣称已完成所有视觉回归。


### GAP 2026-11-24 分页最新 Figma 状态的生成硬约束

- `142:1535 / 分页元素` **20 个正式 Variant**，数字页码为 Default/Hover/Pressed/Selected/Disabled，其他方向只实现组件集内登记的类型和状态。数字页码 Current 唯一来源 `394:2759 / 选中`：**15% Primary Solid + 1px INSIDE Primary Stroke**，`aria-current="page"`；旧 `142:1544 / 点击` 只是 12% 单色填充的暂态 Pressed，**绝不能永久充当 Current**。历史四个方向“选中”节点不在现行组件集，不能当作正式 Variant 使用。
- Default 4%、Hover 8%、Pressed 12% 复用 `07-交互表面` 的状态色；Default/Hover/Disabled 有准确的 `按钮高光`，Pressed/Selected 无高光，**非 Selected 均没有可见 Stroke**。Table Header/Cell 不因为分页按钮复用单色填充而统一改成单色填充。
- `143:1724 / 分页行` 宽度弹性，高 **56px**、四边 Padding 12px、Gap 4px；左侧 Summary 优先 `每页 {pageSize} 条，共 {totalRecords} 条数据`（14/20px），Page Size Trigger 采用 `39:2322` / `39:2328` 的 QuickFilter **外观而非业务筛选语义**，跳页采用 `89:3614` 的 **64×32px** Form Input；选项、跳转和总页数均须真实可计算。
- Figma Table Assembly `375:2137` 内 **Header → Body → Footer 无多余 12px Gap**；无真实分页能力时整段不生成。上一/下一在源组件集没有单独 Disabled 变体，真实边界仍须语义禁用；不得擅自补造 Figma 状态或复制画板“20 条/1094 条”的值。
- 生成 LIST 或 SPLIT 的结果列表时，按是否渲染分页栏应用 ApplicationPageLayoutContainer 的[列表面板底部间距](components/03-application-module/application-page-layout-container/application-page-layout-container.md#列表面板底部间距)。分页组件与面板分别验收。
- 最新 Figma 11 页、47 Component Sets、314 Component Nodes（基础/应用变量 61+63=124）。2026-11-25 历史清单曾记录 `394:2748 / 日期元素` 四态；2026-12-10 已复核为八个正式 Variant，并核对 `484:235 / 选日期` 单日及范围面板。当前以 FoundationCalendar Owner 为准；历史清单数量不作为当前总量断言。


### GAP 2026-11-25 「数据筛选搜索」六个 Figma 属性与真实 SLOT（Normative）

**`84:2803`** 在根层保留 `已筛选标签插槽#84:30`。Tabs 实例 `544:3503` 内的 `Slot#576:5` 接收业务视图。六个 BOOLEAN 分别为 `tab开关#576:6`、`标签开关#247:17`、`更多筛选#248:0`、`自定义筛选#248:1`、`内容模式切换#248:2`、`自定义列表#248:3`。**Figma 中六项 defaultValue=true 只是画板示例，不构成业务权限**：无 Tab 且无授权操作时收起首行、无 appliedFilters 无 Feedback Row、无已授权入口就不显示；不留占位和多余 Root Gap。

完整三行参考 **108px**（32 + 8 + 32 + 8 + 28），按可见行计算。Query 左右各组内部 Gap4、左右大组 Gap12；Applied Tag 高28/Radius8、Gap4，Clear Chip 40×28。Root 1876px、四个样例 Tab、“筛选名称”、排序选项、已选数量与三枚示例快捷字段**不得硬编码**。自定义筛选 36×32；右侧模式/设置分别 66×32、36×32（真实能力下显示）。

**交互与状态**：固定 Sort 不属于可隐藏 Boolean；「更多筛选」不是已经证明的旧 Quick Filter 展开动作。Tag Close 删除单项，独立「清空」只清已应用的筛选条件；同时清空搜索 Keyword 或 Sort 需真实页面合同明确授权。每次更改有效条件需按业务 Query Owner 同步结果集、分页和 Filter Trigger。Figma 此组合无 Prototype Reaction，未提供真实菜单、搜索提交或后端结果证明。视觉 SOLID、SearchField Focus、快捷筛选五态继续读取各自已有唯一 Owner。


### GAP 2026-11-25 `435:2401 / 更多筛选` 生成硬约束（Normative）

当 `84:2803` 的 `更多筛选#248:0` 对应真实获授权筛选能力时，`39:2626 / 更多` 打开**独立 `435:2401` 筛选弹窗**，唯一 Owner 为 `components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md`，与 `39:2414` 自定义内联字段配置入口不同。Figma 新弹窗视觉参考 **400×244px / R20**：Header 48px、Body 140px、Footer 56px；2 列 Grid 每项 183×32px、Gap 10px；全部字段 Trigger 是 `39:2328 / 快捷筛选` Instance，Root 与 Footer 绑定内容卡片色，Header 绑定主题导航 `VariableID:11:131`，直接 Grid 无独立 Fill；主题值（Light `#FAF9F7` / Dark `#2F2D32`）。**Footer `435:2347` 真实复用 `354:2226 / 弹窗操作`**及 `操作按钮#354:3` SLOT，操作顺序为取消（Secondary）、清空（Secondary）、筛选（Primary）。

**运行时交互（2026-12-29）**　查询栏按钮固定显示「排序」，当前选项由悬停提示、读屏描述和菜单勾选反馈。「更多筛选」和「自定义筛选项」在「更多」下方打开，列设置在自己的按钮下方打开。三者均为非模态浮层，无遮罩。自定义筛选项与列表列设置复用 Tab 栏的拖动排序，保存后生效。按[筛选浮层定位](components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md#筛选浮层定位)与[筛选和列设置排序](components/03-application-module/application-query-toolbar/application-query-toolbar.md#筛选和列设置排序)执行。

**数据逻辑**：示例六个「筛选名称」不是业务 Schema 或字段数量限制；Popup 可包含所有获授权字段，而内联快捷区仍最多四个直显。打开时从 `appliedFilters` 初始化 `draftFilters`；取消/关闭丢草稿，「清空」只清草稿且保持弹窗，「筛选」提交成功才应用并联动结果/标签/合法页码；失败保留弹窗和错误。Toolbar 标签「清空」是独立的已应用筛选级操作，不能与弹窗清空互相偷换。Field Menu 单/多选复用 `ApplicationFilterMenu`，不重绘为白底 Form Select。

**Figma Source Gap / 最新结构**：旧 `435:2339 / 内容插槽` 已删除；Root `435:2401` 的直接 `435:2340 / Frame 1` 是 GRID FRAME（横向 FILL、纵向 HUG、12px Padding、10px Gap、无独立 Fill），根组件绑定 `VariableID:11:132`。六字段示例 `12+116+12=140px`，整体 `48+140+56=244px`，旧 4px 冲突已修复。`componentPropertyDefinitions={}`，无内容 SLOT；Popup 仍无入口 Click→Open/Overlay 连线；Root `paddingBottom=56` 不得在 Footer 后重复累加。真实字段数决定 Body 高度，不固定 244px，不裁切、不谎称完整 Modal Prototype。此前盘点基线 **42 Sets / 279 Nodes / 124 Variables**；输入选择页额外五个节点未在本轮完成 Owner 审查。


### GAP 2026-11-25 气泡组件（Foundation Tooltip）

Figma `445:2514 / 气泡` 是 Foundation Tooltip 的正式视觉 Owner（`components/01-foundation/foundation-tooltip/foundation-tooltip.md`）：四个箭头方向 `下/上/左/右`（默认下），Body R12、四边 Padding 10px、14/20px 文字、单行 40px，宽度 HUG；12×12px 三角 Vector 绝对定位，箭头方向与气泡所在 side 相反。Body 与 Arrow 固定复用 12% 单色填充，Body 有共享高光，无背景模糊，Arrow 无独立高光；主文字与单色填充随主题。不得继续生成旧黑底白字 R8 Tooltip 或将气泡套用 Dialog/Popover 的 R20。Tooltip 由真实 Hover/Focus 触发、无必须操作控件；交互型 Popover 保持独立 Owner。

本次按已核对图标页从 2 Sets / 57 Nodes 变为 3 Sets / 61 Nodes 的增量更新盘点至 43 Sets / 283 Nodes，沿用此前变量与效果样式基线，未宣称全库变量、原型或视觉回归重验。


### 2026-12-10 日期选择与筛选字段生成门禁

日期选择须读取 `components/01-foundation/foundation-calendar/foundation-calendar.md`，区分 24px/R8 日期元素、230×290px 单日面板、458×336px 范围面板与业务 CALENDAR Page Mode。日期元素使用共享单色填充及按状态高光，选中实蓝，不复用分页选中样式。更多筛选的 FILL 字段内部 Label + Chevron 必须靠左紧邻，Gap 2px，非右端对齐。范围拉伸、缺失状态和宿主交互按 Owner Gap 管理。

## 2026-12-24 · SaaS 组件路由
查询区有真实多视图时同时读取 Foundation Tabs 的 pill 和 ApplicationQueryToolbar。首行控制开关与内容插槽分层，检查四种组合。二级导航、抽屉和工作台保留本地变体。按[资料权限与焦点](components/03-application-module/application-primary-navigation/application-primary-navigation.md#资料权限与焦点)和[当前页签可见性与返回](components/03-application-module/application-secondary-navigation/application-secondary-navigation.md#当前页签可见性与返回)装配账户与业务导航。流程历史查 ApplicationRecordDetailBody 的起止节点与信息插槽，业务未提供流程时省略。交付前逐项记录适用性与验证证据，静态设计不证明交互已验收。
