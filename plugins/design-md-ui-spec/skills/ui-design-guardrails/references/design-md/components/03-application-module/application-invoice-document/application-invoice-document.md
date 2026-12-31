---
component_id: application-invoice-document
system_layer: application-module
category: finance-document
spec_version: v2.0.0-draft
---

# 电子发票业务视图 / ApplicationInvoiceDocument

> GAP Design Kit `PS4I3rCMCtVQzYouWtQtKP` → `245:125 / 发票`。本 Markdown 为发票查看与编辑呈现的唯一业务组件 Owner。Figma 视觉用于维护校准，不作为生成时外部依赖。

## 1. 作用域与边界

本组件承载单张**电子发票**的结构化预览和受控编辑，复用 Foundation Input / Select / Table / Badge，不创建新的 Page Type、Page Mode、Drawer 或财务记账规则。Figma 只登记 `Default`（查看）与 `编辑` 两个变体；其画板展示“电子发票（增值税专用发票）”和“蓝字发票”的示例，不可推断所有发票种类、红字流程、税务申报、抵扣或会计凭证处理已经实现。

```text
mode = read | edit
invoice: InvoiceViewModel
onChange?(draftInvoice)
onAddItem?()
onRemoveItem?(itemKey)
onSubmit?()      # only when upper business workflow provides submit
validation / permission / loading / error / confirmation = supplied by host
```

业务调用方持有真伪校验、税务规则、业务权限、合规校验和保存结果；本组件只保证视觉、字段呈现、编辑结构、状态反馈与 A11y。

## 2. 数据字段合同

```text
InvoiceViewModel
├─ identity
│  ├─ invoiceTitle / invoiceKind
│  ├─ invoiceNumber
│  ├─ issueDate
│  └─ invoiceTone / status（示例：蓝字发票；由业务提供）
├─ buyer
│  ├─ name
│  ├─ unifiedSocialCreditCodeOrTaxId
│  ├─ bankName? / bankAccount?
│  └─ business-specific fields?（须由业务明确）
├─ seller
│  └─ 与 buyer 同类，但不得复用 buyer 值
├─ lineItems[]（稳定 itemKey）
│  ├─ itemName
│  ├─ specification
│  ├─ unit
│  ├─ quantity
│  ├─ unitPrice
│  ├─ amount
│  ├─ taxRateOrLevyRate
│  └─ taxAmount
├─ totals
│  ├─ totalInChineseUppercase
│  └─ totalNumeric
├─ remarks?
├─ specialIndustryFields?（可选扩展插槽）
└─ personnel
   ├─ payee?
   ├─ issuer?
   └─ reviewer?
```

没有实际业务数据的字段允许留空或用明确占位，不能复制 Figma 示意中的姓名、识别号、发票号、云服务费用或金额。税率、金额、币种、精度与日期格式由业务/财务合同提供；特别不得把示例的乘法、税额及合计作为可用测试账目。

## 3. 结构与两个变体

```text
ApplicationInvoiceDocument
├─ Invoice Header
│  ├─ Invoice Type / Title / Blue-or-Red Status（business-controlled）
│  └─ Invoice Number + Issue Date
├─ Buyer / Seller Information（two logical groups）
├─ Line Item Table
│  ├─ 8 named columns
│  └─ Rows[] / Edit controls when mode=edit
├─ Grand Total / Chinese uppercase + Numeric
├─ Remarks（conditional）
├─ Special Industry Extension（conditional）
└─ Personnel / Payee / Issuer / Reviewer（when available）
```

### 3.1 Read / 查看

- Figma `226:1226` 的整体预览外框约为 **909×542px**，顶部 Header 内容块 68px；
- 购买方与销售方各自占半幅内容区域，不能共用同一份对象数据；
- 项目明细表头 44px，普通示例行 48px；显示列按顺序为“项目名称、规格型号、单位、数量、单价、金额、税率/征收率、税额”；
- 价税合计区双栏，分别展示中文大写与小写数值；随后为备注、特殊行业（按业务存在）和三人签署/经办信息；
- 显示状态使用正式 Badge，不让颜色代替真实发票类型与可访问文字。

### 3.2 Edit / 编辑

- Figma `245:126` 的整体预览约为 **909×824px**，顶部 Header 内容块 108px，仅用于编辑态参考，不固定实际表单高度；
- Invoice Kind、业务扩展类型、发票号码、日期、购买方/销售方字段、行项目、合计、备注、特殊行业字段和经办人可由正式 Input / Select / 日期控件承载；
- 可编辑行项目的 8 个数据列参考使用 32px Input，示例行高 56px，并提供有业务能力时的“删除”动作；
- 只有上层明确提供 `onAddItem` 时呈现“添加项目”；删除仅作用稳定 `itemKey`，必须遵循业务的最小行数与确认要求，不能按数组 index 删除；
- 草稿输入与已保存对象相互隔离；保存失败必须保留草稿、字段错误及焦点，不得伪装提交成功；
- 如果金额合计通过公式派生，应由业务 Owner 声明公式与舍入精度；若是服务端给出，则按受控值回填。中文大写与数字合计必须保持同一真实业务结果。

适用的行操作按[明细行编辑与合计联动](../../../06-基础通用规范/03-系统状态页面/系统状态页面.md#明细行编辑与合计联动)核对焦点、错误与金额更新。发票可用动作、字段和计税口径仍由发票业务提供，不由通用示例推导复制权限。

## 4. 局部几何与颜色

| Element | Figma Reference | Source / Owner |
| --- | --- | --- |
| Invoice visible width | 909px example | Invoice local; width may adapt |
| Read / Edit preview height | 542px / 824px | content-driven, not fixed viewport sizes |
| Invoice Header | 68px read / 108px edit | Invoice local |
| Buyer / Seller | 2 balanced columns | Invoice local / responsive |
| Item Header | 44px | Table anatomy, invoice owns column labels |
| Item Row | 48px read / 56px edit | Invoice local |
| Input / Select | 32px control height / 12px radius | corresponding Foundation Owner |
| Status Badge | 24px regular example | Foundation Badge |
| Border treatment | thin red invoice template dividers in Figma | invoice-specific; never globally override `color.danger` or Table Border |
| Outer radius | 0px in Figma invoice document | independent from 20px content Surface |

Figma 中红色分割线属于**发票文档皮肤**，不是输入错误、校验失败、税务异常的通用状态色。具体发票类型是否使用该皮肤，需要业务登记；其它系统表格仍复用 Table/RecordList 常规边界和状态。业务数据与红字/蓝字业务含义由真实字段决定，不能从线条颜色反推。

## 5. 列布局与适配

- 8 个项目明细列的顺序在设计库中明确，但业务可以按税票种类决定是否适用；不能因为示例存在某列就虚构数据；
- 907px 左右的 Table 是 Figma 参考宽度，不强迫小视口整体缩放；
- 在窄屏或 200% zoom 下，Invoice 文档保持内容语义，表格通过内部水平滚动或明确可访问的分组布局展示，不能被外层 Canvas 截断；
- Buyer / Seller 在可用空间不足时顺次垂直排列，仍有独立可见标签；
- Header、总额、备注、经办人员不得被固定高度和 Sticky 列遮挡；
- 内容超长时由宿主 Drawer/Dialog/Page 提供一个明确的滚动 Owner，不出现多个互相抢滚动的区域。

## 6. 状态、交互与无障碍

`read / edit / loading / validation-error / save-error / disabled-by-permission / empty-field`

- 查看与编辑只改变组件内容，不自动保存或改变账务状态；
- 每个编辑控件有 Label / accessible name；发票金额、单位、日期具备可理解格式；
- 表格列头使用标准 Table Header 语义，屏幕阅读器能够将编辑 Cell 关联相应列；
- 添加/删除须具有键盘操作和可理解反馈；金额发生变化时通过受控更新或明确提交生效；
- Edit 状态退出时，取消草稿/提示未保存内容由业务流程决定；
- No Permission 不渲染被禁止的敏感字段和编辑动作，不以 disabled 视觉代替权限检查；
- Figma 的两个组件变体无原型反应连线；实际保存、添加、删除、错误回滚和流程事件需要真实业务合同，不得从静态画板自行猜测。

## 7. 禁止事项

- 禁止把新建发票默认做成 Drawer：新建业务仍必须按 Foundation Dialog / ApplicationFormDialog 居中弹窗的既有 Shell 合同承载；
- 禁止把 Figma 的样例数值用于生产或真实财务计算；
- 禁止把本组件当成发票验真、税务开具、冲红审批、会计凭证或报税引擎；
- 禁止用固定 909px 宽度在窄屏强制溢出；
- 禁止复制私有 Input / Select / Badge / Table Foundation 样式；
- 禁止对未登记的其它票种或状态补造业务字段/校验规则。

## 8. 验收

- [ ] `read` / `edit` 独立映射实际业务数据；
- [ ] Header / 双方信息 / 8 项项目明细 / 总额 / 备注 / 特殊行业 / 人员按真实存在条件呈现；
- [ ] read 参考 909×542px，edit 参考 909×824px，但内容高度自适应；
- [ ] Edit 复用 32px Foundation Input / Select 和可访问日期字段；
- [ ] 行内添加/删除仅在业务允许时出现并使用稳定 itemKey；
- [ ] 中文大写与数字合计源自同一真实数据，不照抄示例；
- [ ] 200% zoom 下无横向裁切、不可达操作或信息泄漏；
- [ ] 与 FormDialog / DetailDrawer 各自的 Shell/Focus/Scroll Owner 边界清晰。
