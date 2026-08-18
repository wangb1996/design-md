---
component_id: application-secondary-navigation
system_layer: application-module
category: application-secondary-navigation
repository_commit: 4578a991d960f226019c3c7fd08be2b8675b3cfa
---

# 应用二级导航 / TopNavigationSecondaryNav · Module Row

## 1. 组件定位

应用二级导航装配模块切换器、模块右侧业务 Tabs 与当前模块状态，是 Application Shell 的稳定 Module。

标准结构：

```text
Application Secondary Navigation
├─ Module Switcher
└─ Module Tabs
   ├─ Tab Item = Icon + Label
   ├─ Tab Item = Icon + Label
   └─ ...
```

## 2. 项目来源

- Catalog：`apps/web/src/features/ui-component-center/data/productionComponentCatalog.js`
- 源码：`apps/web/src/widgets/navigation/ui/TopNavigationSecondaryNav.jsx`
- 样式：`apps/web/styles/02-navigation.css`
- Owner：`widgets/navigation`

## 3. Tab 导航结构合同

模块右侧的业务 Tab 导航统一使用：

```text
[Icon][Tab Label]
```

约束：

- **每个 Tab 菜单项左侧必须显示 Icon，右侧显示文字 Label；**
- 不允许新增纯文字 Tab；
- Icon 与 Label 共同构成可识别导航项，Icon 不替代文字 Label；
- 同一 Tab 的 Icon 语义必须稳定，不因 Active / Hover 状态切换成另一含义的图标；
- Icon 使用框架已登记的标准图标资产或固定 SVG 几何，不使用 Emoji、系统字体符号或临时第三方图标替代；
- Icon 与 Label 的间距、尺寸、颜色和 Active / Hover / Focus 状态读取二级导航与图标相关 Token / 组件规则，不在业务页面局部硬编码；
- 空间不足时优先保证当前 Tab 的 Icon 与 Label 可识别，不通过隐藏全部 Icon 把导航退化为纯文字 Tabs。

## 4. 交互合同

- Tabs 使用受控切换；
- 当前 Tab 的 Active 状态必须来自真实路由或模块状态；
- 当前模块菜单项不重复导航；
- 模块切换交给 `ApplicationModuleSwitcher`；
- Tab 点击只切换模块内业务导航，不承载页面级 Page Mode、搜索、筛选或对象操作；
- 业务回调不上浮为预览 hash 写入；
- 键盘 Focus 状态必须与 Active / Hover 可区分。

## 5. 边界

二级导航属于 Shell Module；模块内页面模式、查询条件和对象操作不得进入该层。

Icon 要求只适用于**应用二级导航中模块右侧的 Tab 导航**，不自动扩展为全局所有 Tabs 的通用规则。Business View Tabs、状态 Tabs、页面局部 Tabs 继续遵循各自组件合同。
