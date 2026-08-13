---
component_id: foundation-card
system_layer: foundation
category: data-content-layout
repository_commit: 32c20377d947425c223b1da2c7c9c7efb9f935bc
---

# Card / 卡片

## 1. 组件定位

- **类型**：基础组件（Foundation）
- **仓库登记状态**：已接入
- **目录分类**：数据、内容与布局
- **用途**：可独立阅读、重复出现或需要内容分组时使用的基础内容表面；`apps/web/src/components/ui/card.tsx` 是 Card 基础视觉的唯一 Owner。

## 2. 仓库来源

- 组件目录来源：`apps/web/src/features/ui-component-center/data/foundationComponentCatalog.js`
- 组件源码：`apps/web/src/components/ui/card.tsx`
- 生产主题来源：`apps/web/index.css`
- 同步提交：`32c20377`

> 本地 `foundation-card.css` 是规范 CSS，不复制仓库 Tailwind/shadcn 实现；它只声明本组件允许消费的 Design Token。

## 3. Design Token

当前生产 Catalog 的 Card 合同重点为：

- `--card` / `--card-foreground` — shadcn 兼容语义，最终由 Foundation 主题解析
- `--ds-space-4` — default 密度的 16px 内容与分区节奏
- `--ds-space-3` — sm 密度的 12px 内容与分区节奏
- `--ds-radius-16` — 两档密度统一圆角

本地规范 CSS 使用对应的 `--ds-color-surface / --ds-color-text` 等 Foundation 语义表达主题关系，不复制 shadcn 映射层。

## 4. Props 与状态

- 主导出：`Card`
- 结构导出：`CardHeader / CardTitle / CardDescription / CardAction / CardContent / CardFooter`
- `size: 'default' | 'sm'`
- `className` 只用于补充网格、宽高、内容排列与真实业务状态，不用于重定义 Card 表面、圆角、阴影或内部间距。
- 状态：`default`、`sm`、`with-action`、`with-footer`。

## 5. 稳定视觉合同

- default：使用 16px 间距节奏。
- sm：使用 12px 间距节奏。
- 两档都使用 `--ds-radius-16`。
- Card 默认**不制造装饰性阴影**；信息层级不依赖默认漂浮效果。
- Card 的基础表面、内部 padding 与分区间距由组件自身拥有，业务 CSS 不应重新换皮。

## 6. 使用边界

- Card 用于真实的重复业务内容表面或独立可阅读内容分组。
- 普通记录列表、表格壳、页面 Canvas 和简单布局块不应为了“卡片感”机械包裹 Card；应继续使用各自正确的共享列表/表面或布局结构。
- 业务页面可以控制 Card 的网格位置、跨度、宽高、点击行为与真实状态，但不得重定义其基础颜色、圆角、阴影、边框和内部节奏。
- 基础组件不持有业务权限、路由和数据口径。

## 7. 交互规范

Card 本身不强制业务交互。若 Card 被业务定义为可点击对象，应由调用方补充真实的可访问语义、键盘行为与状态；不要仅通过 hover 装饰暗示不存在的交互。
