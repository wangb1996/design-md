# Embedded 集成模式

> `integrationMode = EMBEDDED`  
> 状态：Normative / v2.0.0-draft  
> Foundation Token：`../../01-设计Token.md`

---

## 1. 定位

Embedded 描述外部系统、微前端或受控子应用的承载方式。

它不属于 Page Type，也不属于 Page Mode。

---

## 2. 集成变体

| integrationVariant | 中文名 | 宿主保留内容 | 适用场景 |
| --- | --- | --- | --- |
| `framed` | 框架内嵌 | Shell + Host Context | 外部内容需保留当前应用上下文 |
| `full-canvas` | 画布全占 | Shell | 被嵌内容需要完整 Content Canvas |
| `bridged` | 桥接内嵌 | Shell + 可选 Host Context | 子应用与宿主交换 route/auth/theme/events |

---

## 3. 结构

### framed

```text
Shell
Content Canvas
├─ Host Context
└─ Embedded Surface
```

### full-canvas

```text
Shell
Content Canvas
└─ Embedded Surface (fills canvas)
```

### bridged

```text
Shell
Content Canvas
├─ Host Context (optional)
└─ Embedded Surface
   ↕
Host Bridge: route / auth / theme / events / error
```

---

## 4. Foundation Token 映射

宿主只负责 Embedded 外部容器视觉。

| 语义 | Foundation Token | Value |
| --- | --- | --- |
| Host / Surface gap | `space.3` | 12px |
| Compact gap | `space.2` | 8px |
| Embedded Surface | `color.neutral.bg.1` | #FFFFFF |
| Canvas / subtle background | `color.neutral.bg.3` | #F5F5F3 |
| Border | `color.neutral.bg.5` | #DBD9CE |
| Primary text | `color.neutral.fg.4` | #1F1E1A |
| Secondary text | `color.neutral.fg.3` | #9A9994 |
| Surface radius | `radius.12` | 12px |
| Body | `font.size.14 / line.height.20` | 14 / 20px |

子应用自己的视觉系统不由宿主强制覆盖；如果要求视觉统一，必须通过明确的 bridge/theme contract 传递基础值或语义映射，而不是依赖外部项目默认 CSS。

---

## 5. 与 Page Type / Page Mode 的关系

- 被承载内容仍保留自己的业务语义；宿主不得因为“嵌入”把 `pageType` 改成 Embedded；
- `full-canvas` 可直接占据 Canvas，不要求再套 LIST/CARD 等原生 Page Mode；
- `framed / bridged` 如果宿主还包含原生页面区域，由宿主自己的 Page Type / Page Mode 或特殊结构资产定义；
- Embedded 只负责嵌入 Surface 与宿主桥接。

---

## 6. 交互与状态

必须明确：

- 主滚动 Owner：宿主或内嵌内容二选一为主；
- Loading / Error / No Permission / Auth Failure 的宿主反馈；
- route 同步边界；
- Back / Refresh / Deep Link 恢复策略；
- bridge 断开后的可恢复行为。

禁止宿主和被嵌页面同时出现两套主导航。

---

## 7. 响应式

读取 `../06-基础通用规范/01-视口适配/视口适配.md`。

- Standard gap：`space.3 (12px)`；
- Compact gap：`space.2 (8px)`；
- 1024×576 下必须保持唯一主纵向 Scroll Owner；
- 不通过 iframe / 内容整体 scale 替代正式适配；
- 浏览器 200% zoom 下宿主操作与错误恢复入口仍可访问。

---

## 8. 禁止事项

- 禁止声明 `pageLayout` 作为新的运行时认知字段；
- 禁止引用 `--application-* / --ui-*` 作为 Normative Token；
- 禁止依赖外部项目路径/源码来决定 Embedded 容器视觉；
- 禁止宿主和子应用无约束双纵向滚动；
- 禁止用整页 scale 适配。
