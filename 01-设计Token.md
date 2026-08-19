# 基础设计 Token / FOUNDATION TOKEN CONTRACT

> 版本：v2.0.0-draft  
> 状态：Normative  
> 唯一事实源：**本文件**

---

## 1. 定位

本文件只维护生成页面所需的 **Foundation / Base Token**。

Foundation Token 是可以被 Shell、Component、Page Mode、Page Type 和基础规范共同引用的最小视觉尺度，不描述任何具体页面或组件。

正式生成时：

- Token 值只从本文件读取；
- 不需要读取任何外部 CSS、源码、Registry、Catalog 或测试文件；
- 不使用第三方 UI Framework 默认值补齐缺失 Token；
- 组件和页面只能引用这里登记的基础 Token，或在自己的 Owner 文档中登记局部几何；
- 如果某个跨组件基础值未登记，应视为 Spec Gap，不允许生成器猜测。

---

## 2. Foundation Token 范围

本文件只允许维护：

```text
Foundation Token
├─ Typography
├─ Spacing
├─ Radius
└─ Color Primitive
```

以下内容**不属于基础 Token**，不得写入本文件：

- Shell 高度、导航尺寸、Sidebar 宽度；
- Button / SearchField / Drawer / Dialog / Table / Metrics 等组件几何；
- Page Mode / Layout 尺寸；
- Canvas / Surface / Accent / Status 等语义映射；
- Light / Dark 等主题映射；
- Standard / Condensed / Compact 等响应式行为；
- 组件状态、Hover / Focus / Active 组合规则；
- Chart / Category 专用调色板；
- Legacy / Compatibility alias；
- 文件路径、commit、代码 Owner、实现来源等维护信息。

上述规则应分别由对应 Shell、Component、Layout、Theme 或基础通用规范持有。

---

## 3. Typography

### 3.1 Font Family

| Token | Value |
| --- | --- |
| `font.family.default` | `PingFang SC, PingFang TC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif` |

### 3.2 Font Size

| Token | Value |
| --- | ---: |
| `font.size.12` | `12px` |
| `font.size.14` | `14px` |
| `font.size.16` | `16px` |
| `font.size.20` | `20px` |
| `font.size.24` | `24px` |

### 3.3 Line Height

| Token | Value |
| --- | ---: |
| `line.height.16` | `16px` |
| `line.height.20` | `20px` |
| `line.height.24` | `24px` |
| `line.height.28` | `28px` |
| `line.height.32` | `32px` |

### 3.4 Font Weight

| Token | Value |
| --- | ---: |
| `font.weight.regular` | `400` |
| `font.weight.medium` | `500` |
| `font.weight.semibold` | `600` |
| `font.weight.bold` | `700` |

---

## 4. Spacing

| Token | Value |
| --- | ---: |
| `space.0` | `0px` |
| `space.1` | `4px` |
| `space.2` | `8px` |
| `space.3` | `12px` |
| `space.4` | `16px` |
| `space.5` | `24px` |

规则：

- 组件内部 gap、padding、页面 section gap 等优先引用该尺度；
- 某个局部尺寸如果不能合理映射到该尺度，由对应 Owner 文档直接登记，不向 Foundation 强行追加组件专用 Token；
- 当一个局部值稳定成为跨组件共性后，再评审是否提升为 Foundation Token。

---

## 5. Radius

| Token | Value |
| --- | ---: |
| `radius.0` | `0px` |
| `radius.4` | `4px` |
| `radius.8` | `8px` |
| `radius.12` | `12px` |
| `radius.16` | `16px` |
| `radius.20` | `20px` |

---

## 6. Color Primitive

### 6.1 Neutral Background Scale

| Token | Value |
| --- | --- |
| `color.neutral.bg.1` | `#FFFFFF` |
| `color.neutral.bg.2` | `#FAFAF9` |
| `color.neutral.bg.3` | `#F2F2EF` |
| `color.neutral.bg.4` | `#E7E6E2` |
| `color.neutral.bg.5` | `#DAD9D3` |
| `color.neutral.bg.6` | `#B5A86D` |

### 6.2 Neutral Foreground Scale

| Token | Value |
| --- | --- |
| `color.neutral.fg.1` | `#B2B1AE` |
| `color.neutral.fg.2` | `#878682` |
| `color.neutral.fg.3` | `#53534E` |
| `color.neutral.fg.4` | `#282722` |

### 6.3 Base Chromatic Colors

| Token | Value |
| --- | --- |
| `color.blue.1` | `#0080FF` |
| `color.blue.2` | `#0071E3` |
| `color.green.1` | `#1FC16B` |
| `color.orange.1` | `#FF9E00` |
| `color.red.1` | `#F23030` |

这些颜色只是基础色值，不在本文件定义“Accent / Success / Warning / Danger / Surface”等语义关系。语义由使用它们的正式 Owner 文档定义。

---

## 7. 引用方式

规范正文统一使用：

```text
<Token ID> (<resolved value>)
```

例如：

```text
SearchField horizontal padding = space.3 (12px)
Card radius = radius.12 (12px)
Body text = font.size.14 (14px) / line.height.20 (20px)
```

这样任何人只阅读 Markdown 就能获得最终数值，不需要解析 CSS 变量链。

禁止把以下形式作为 v2.0 的唯一说明：

```text
var(--application-space-3)
var(--ui-shell-xxx)
参考实现中的变量
```

如果为了生成 CSS 需要 custom property，可从本文件派生；派生文件不能反向成为规范事实源。

---

## 8. 完成标准

Foundation Token 必须满足：

- [ ] 只包含 Typography / Spacing / Radius / Color Primitive；
- [ ] 每个 Token 都有直接可读的最终值；
- [ ] 不包含组件、Shell、Layout、响应式或主题专用值；
- [ ] 不包含 Legacy / Compatibility alias；
- [ ] 不包含外部实现路径、commit 或来源说明；
- [ ] 不需要解析 CSS 才能理解；
- [ ] 任何新增基础值都必须先证明具有跨组件稳定复用价值。
