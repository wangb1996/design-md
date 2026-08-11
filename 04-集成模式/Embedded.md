# Embedded 集成模式

> `integrationMode = EMBEDDED`  
> 本文件描述外部系统/微前端/受控子应用的承载方式，**不属于 Page Type，也不属于 Page Layout**。

## 1. 集成变体

| integrationVariant | 中文名 | 宿主保留内容 | 适用场景 |
| --- | --- | --- | --- |
| `framed` | 框架内嵌 | Shell + Page Context | 外部页面需保留当前应用上下文 |
| `full-canvas` | 画布全占 | Shell | 被嵌内容需要完整 Content Canvas |
| `bridged` | 桥接内嵌 | Shell + 可选 Page Context | 微前端/受控子应用与宿主交换 route/auth/theme/events |

## 2. 结构

### `framed`

```text
Shell
Content Canvas
├─ Page Context
└─ Embedded Surface
```

### `full-canvas`

```text
Shell
Content Canvas
└─ Embedded Surface (fills canvas)
```

### `bridged`

```text
Shell
Content Canvas
├─ Host Context (optional)
└─ Embedded Surface
   ↕
Host Bridge: route / auth / theme / events / error
```

## 3. 与 Page Type / Page Layout 的关系

- 被承载内容仍有自己的业务语义，宿主不得因为“嵌入”而把 `pageType` 改成 Embedded。
- `full-canvas` 可以直接占据 Canvas，不再套原生 Page Layout。
- `framed / bridged` 如果宿主还有原生页面区域，应由宿主声明对应 `pageLayout`；Embedded 只负责嵌入 Surface。

## 4. 约束

- 不允许同时出现宿主和被嵌页面的两套主导航。
- 必须明确滚动 owner：宿主滚动或内嵌滚动二选一为主。
- 加载失败、无权限、跨域/鉴权失败必须由宿主提供可恢复状态。
- `bridged` 优先同步 Design Token 语义，而不是让子应用硬编码宿主颜色。
- 返回、刷新、深链接必须恢复被嵌应用的稳定 route/state。

## 全局视口适配继承

Embedded 同样继承 `../06-基础通用规范/01-视口适配/视口适配.md`。1024×576 下必须继续明确“宿主滚动”或“内嵌内容滚动”的唯一主责任；不得因为空间不足同时启用父页面和内嵌区域的无约束双纵向滚动，也不得通过 iframe / 内容整体缩放替代正式适配。
