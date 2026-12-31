import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function collectMarkdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMarkdownFiles(absolutePath)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(absolutePath);
    }
  }

  return files;
}

test('QueryToolbar 文档只保留最多 4 个全部直显的快捷筛选合同', async () => {
  const files = await collectMarkdownFiles(repoRoot);
  const documents = await Promise.all(
    files.map(async (file) => ({ file, content: await readFile(file, 'utf8') })),
  );
  const forbidden = [
    /2 Inline Quick Filters/,
    /2 个 Inline Quick Filters/,
    /2 个内联 Quick Filter/,
    /2 个 Quick Filter/,
    /内联 2 个 Quick Filter/,
    /显示更多/,
    /第\s*3[–-]4\s*个/,
    /不假定[^\n]*快捷[^\n]*最大数量/,
    /快捷字段上限[^\n]*未[^\n]*(?:登记|证明)/,
    /可见数量、上限[^\n]*没有明确/,
    /不得继续假定[^\n]*最多 4 个/,
  ];

  for (const { file, content } of documents) {
    for (const pattern of forbidden) {
      assert.doesNotMatch(content, pattern, path.relative(repoRoot, file));
    }
  }

  const owner = await readFile(
    path.join(
      repoRoot,
      'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
    ),
    'utf8',
  );
  assert.match(owner, /Inline Quick Filters \(selected, max 4, all visible\)/);
  assert.match(owner, /最多选择 4 个[^\n]*全部直接展示/);
  assert.match(owner, /visibleQuickFilterIds \/ max 4/);
  assert.match(owner, /不持有[^\n]*展开状态/);
});

test('GAP 详情字段、抽屉组合和局部 Tabs 使用最新 Owner 合同', async () => {
  const [body, drawer] = await Promise.all([
    readFile(path.join(repoRoot, 'components/03-application-module/application-record-detail-body/application-record-detail-body.md'), 'utf8'),
    readFile(path.join(repoRoot, 'components/03-application-module/application-detail-drawer/application-detail-drawer.md'), 'utf8'),
  ]);
  assert.match(body, /vertical \/ regular[^\n]*12\/16px Regular/);
  assert.match(body, /vertical \/ statistic[^\n]*32\/32px Semibold/);
  assert.match(body, /Label-to-value gap[^\n]*6px/);
  assert.match(body, /media-summary \+ main-aside/);
  assert.match(body, /360px/);
  assert.match(body, /24px \/ 16px/);
  assert.match(drawer, /GAP .?151:2115/);
  assert.match(drawer, /240×160/);
  assert.doesNotMatch(body, /--ds-color-text-tertiary/);
  assert.doesNotMatch(drawer, /--ds-color-text-tertiary/);
});

test('GAP 查询、基础控件、表格、分页及财务模块尺寸同步', async () => {
  const entries = await Promise.all(
    [
      'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
      'components/01-foundation/foundation-input/foundation-input.md',
      'components/01-foundation/foundation-switch/foundation-switch.md',
      'components/01-foundation/foundation-table/foundation-table.md',
      'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
      'components/03-application-module/application-invoice-document/application-invoice-document.md',
    ].map((file) => readFile(path.join(repoRoot, file), 'utf8')),
  );
  const [toolbar, input, sw, table, pagination, invoice] = entries;
  assert.match(toolbar, /Applied Filter Tag height\s*=\s*28px/);
  assert.match(toolbar, /32\/68\/72\/108px/);
  assert.match(input, /2px outside/);
  assert.match(input, /15%/);
  assert.match(sw, /track size\s*=\s*40 × 22px/);
  assert.match(sw, /thumb size\s*=\s*16 × 16px/);
  assert.match(table, /16 \/ 20px Regular/);
  assert.match(pagination, /Footer[\s\S]*?56px/);
  assert.match(invoice, /mode = read \| edit/);
  assert.match(invoice, /itemName/);
});

test('查询结果摘要不包含金额精度说明文案', async () => {
  const files = await collectMarkdownFiles(repoRoot);
  for (const file of files) {
    const content = await readFile(file, 'utf8');
    assert.doesNotMatch(content, /金额以字符串精度保存/, path.relative(repoRoot, file));
  }
});

test('GAP 2026-11-24 主题、交互表面、搜索筛选与抽屉 Header 规范一致', async () => {
  const [theme, surface, button, search, filter, toolbar, drawer, index, foundation, gen] = await Promise.all([
    '06-基础通用规范/06-主题适配/主题适配.md',
    '06-基础通用规范/07-交互表面/交互表面.md',
    'components/01-foundation/foundation-button/foundation-button.md',
    'components/02-application-atomic/search-field/search-field.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
    'components/03-application-module/application-detail-drawer/application-detail-drawer.md',
    'components/README.md',
    '01-设计Token.md',
    'GENERATIVE-SPEC.md',
  ].map((file) => readFile(path.join(repoRoot, file), 'utf8')));

  assert.match(theme, /theme = light \| dark/);
  assert.match(theme, /61 个变量/);
  assert.match(theme, /63 个变量/);
  assert.match(theme, /#29272D/);
  assert.match(theme, /#D7D5D8/);
  assert.match(theme, /#EBE9E1/);
  assert.match(theme, /#4E4B52/);
  assert.match(theme, /中性色\/白50/);
  assert.match(theme, /主色中性色\/文字白/);
  assert.match(theme, /#54ABFF.*6\.08:1/);
  for (const color of ['#0063C8','#54ABFF','#006CD9','#66B4FF','#0059B5','#3897F5']) assert.ok(theme.includes(color));
  assert.match(button, /容器色\/1.*11:91/);
  assert.match(theme, /4\.01:1/);
  assert.match(surface, /按钮高光/);
  assert.match(surface, /349:2167.*4%/);
  assert.match(surface, /349:2169.*8%/);
  assert.match(surface, /349:2171.*12%/);
  assert.match(surface, /39:2198|39:2199/);
  assert.match(surface, /39:2328/);
  assert.match(surface, /39:2304/);
  assert.match(surface, /15\/15/);
  assert.match(surface, /全部/);
  assert.match(button, /89:3206/);
  assert.match(button, /15\/15/);
  assert.match(button, /89:3071/);
  assert.doesNotMatch(button, /#672010/);
  assert.match(button, /共享/);
  assert.doesNotMatch(button, /\| Light 0% Stop → 100% Stop/);
  assert.match(search, /Has Value/);
  assert.match(search, /2px outside/);
  assert.match(search, /8%/);
  assert.match(filter, /chevron-up/);
  assert.match(filter, /2px/);
  assert.match(filter, /4%/);
  assert.match(toolbar, /39:2304/);
  assert.match(toolbar, /07-交互表面/);
  assert.match(drawer, /348:2217/);
  assert.match(drawer, /Record Identifier/);
  assert.match(index, /314 个组件节点/);
  assert.match(index, /124 个变量/);
  assert.match(foundation, /Light \/ Dark/);
  assert.match(gen, /07-交互表面\/交互表面\.md/);
});


test('GAP Dialog Action Footer 使用可复用 SLOT 并拒绝 Figma 假示例数据', async () => {
  const [foundation, form, index] = await Promise.all([
    'components/01-foundation/foundation-dialog/foundation-dialog.md',
    'components/03-application-module/application-form-dialog/application-form-dialog.md',
    'components/README.md',
  ].map((file) => readFile(path.join(repoRoot, file), 'utf8')));

  assert.match(foundation, /354:2226/);
  assert.match(foundation, /操作按钮#354:3/);
  assert.match(foundation, /680×56px/);
  assert.match(foundation, /Padding \*\*12px\*\*/);
  assert.match(foundation, /间距 \*\*4px\*\*/);
  assert.match(form, /5\.2 底部操作复用/);
  assert.match(form, /示意上下文/);
  assert.match(index, /3 \/ 15/);
  assert.match(index, /314 个组件节点/);
});

test('GAP 最新 Button、快捷筛选和表格组合采用确定性映射，不被通用 Select 覆盖', async () => {
  const files = await Promise.all([
    'components/01-foundation/foundation-button/foundation-button.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
    'components/01-foundation/foundation-select/foundation-select.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    'GENERATIVE-SPEC.md',
    'components/README.md',
  ].map(file => readFile(path.join(repoRoot,file),'utf8')));
  const [button, filter, select, list, spec, index] = files;
  assert.match(button, /类型10/);
  assert.match(button, /类型11/);
  assert.match(button, /visible=false/);
  assert.match(filter, /39:2328 \/ 快捷筛选/);
  assert.match(filter, /89:3754/);
  assert.match(filter, /chevron-up/);
  assert.match(select, /不包括 QueryToolbar/);
  assert.match(list, /375:2137/);
  assert.match(list, /Slot#375:0/);
  assert.match(spec, /Quick Filter.*chevron-up|打开.*chevron-up/);
  assert.match(index, /47 个组件集、314 个组件节点/);
});


test('GAP 模块切换图标固定 Figma 367:2189 的原始离线 SVG（含滤镜）', async () => {
  const asset='references/visual-assets/icons/application-module-switch.svg';
  const [svg,module,icons,gen,mirror] = await Promise.all([
    readFile(path.join(repoRoot,asset),'utf8'),
    readFile(path.join(repoRoot,'components/03-application-module/application-module-switcher/application-module-switcher.md'),'utf8'),
    readFile(path.join(repoRoot,'06-基础通用规范/05-图标与视觉资产/图标与视觉资产.md'),'utf8'),
    readFile(path.join(repoRoot,'GENERATIVE-SPEC.md'),'utf8'),
    readFile(path.join(repoRoot,'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md',asset),'utf8'),
  ]);
  assert.match(svg, /<svg width="16" height="16" viewBox="0 0 16 16"/);
  assert.match(svg, /#A79C96/);
  assert.match(svg, /#5D4138/);
  assert.match(svg, /<feGaussianBlur stdDeviation="2"/);
  assert.match(svg, /clip0_367_2189/);
  assert.match(svg, /stroke="white"/);
  assert.equal(mirror,svg,'发布插件必须包含与 main 相同的 Figma 导出 SVG');
  assert.match(module, /367:2189/);
  assert.match(module, /application-module-switch\.svg/);
  assert.match(icons, /唯一批准/);
  assert.match(gen, /application-module-switch\.svg/);
});


test('GAP Button Search Quick Filter 只绘制 Figma 可见 Stroke，精确复用双内阴影和背景模糊',async()=>{
  const [surface,button,search,filter]=await Promise.all([
    '06-基础通用规范/07-交互表面/交互表面.md',
    'components/01-foundation/foundation-button/foundation-button.md',
    'components/02-application-atomic/search-field/search-field.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
  ].map(file=>readFile(path.join(repoRoot,file),'utf8')));
  assert.doesNotMatch(surface,/linear-gradient|backdrop-filter: blur|349:21(?:68|70|72)/);
  assert.match(surface,/background: rgba.*0?\.04/);
  assert.match(surface,/rgba\(31, 30, 26, \.06\)/);
  assert.match(surface,/backdrop-filter: none/);
  assert.match(surface,/box-shadow:[\s\S]*inset \.5px/);
  assert.match(surface,/39:2304/);
  assert.match(surface,/Quick Filter[\s\S]*五态均/);
  assert.match(button,/24:2109[\s\S]*strokes\[0\]\.visible=false/);
  assert.doesNotMatch(button,/\+ 高光 \+ Neutral Border/);
  assert.match(search,/39:2198[\s\S]*39:2200[\s\S]*Stroke/);
  assert.match(search,/39:2207[\s\S]*39:2218/);
  assert.match(filter,/strokes\[0\]\.visible=false/);
  assert.match(filter,/39:2337/);
  assert.match(filter,/无可见 Border/);
});


test('GAP 2026-11-24 Data Update/Actions 六个 PageHeader 变体与三态颜色完全对齐',async()=>{
  const [header,system,gen,framework,governance,index,surface]=await Promise.all([
    'components/03-application-module/application-page-header/application-page-header.md',
    'components/02-application-atomic/system-button-application/system-button-application.md',
    'GENERATIVE-SPEC.md',
    '00-应用UI框架总纲.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/README.md',
    '06-基础通用规范/07-交互表面/交互表面.md',
  ].map(f=>readFile(path.join(repoRoot,f),'utf8')));
  for(const id of ['24:1517','24:1520','24:1519','281:222','281:233','281:242','300:2324','300:2326','300:2333'])
    assert.ok(header.includes(id),'Missing Figma component variant '+id);
  assert.match(header,/页面操作#207:11/);
  assert.match(header,/4×36px/);
  assert.match(header,/1×12px/);
  assert.match(header,/12\/16px/);
  assert.match(header,/#696865/);
  assert.match(header,/#006CD9/);
  assert.match(header,/#0059B5/);
  assert.match(header,/分割线-下/);
  assert.match(header,/无（透明）/);
  assert.match(header,/10px 横向 Padding \/ 2px 内容 Gap/);
  assert.match(system,/\*\*10px\*\*/);
  assert.match(system,/\*\*2px\*\*/);
  assert.match(gen,/15\/15/);
  assert.match(gen,/页面操作#207:11/);
  assert.match(framework,/contextLayout=stacked/);
  assert.match(governance,/15\/15 个共享填充变体/);
  assert.match(index,/2 Sets \/ 9 Nodes/);
  assert.match(surface,/无背景模糊/);
});


test('Button 15/15 共享变体采用单色填充及双内阴影',async()=>{
  const [surface,button,index]=await Promise.all([
    '06-基础通用规范/07-交互表面/交互表面.md',
    'components/01-foundation/foundation-button/foundation-button.md',
    'components/README.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  assert.match(surface,/15\/15/);
  assert.match(button,/15\/15/);
  assert.match(index,/15\/15 个共享填充变体/);
  assert.match(surface,/89:3071/);
  assert.match(button,/89:3071/);
  assert.match(surface,/VariableID:349:2169/);
  assert.match(surface,/VariableID:349:2171/);
  assert.match(surface,/无背景模糊/);
  assert.doesNotMatch(button,/仍未绑定/);
});

test('GAP 表体行事项分级四态及 Light Dark 基础背景色严格按 Figma Token 映射',async()=>{
  const [theme,record,table,index]=await Promise.all([
    '06-基础通用规范/06-主题适配/主题适配.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    'components/01-foundation/foundation-table/foundation-table.md',
    'components/README.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  for (const hex of ['#FDF1F1','#442F34','#FFF7EF','#42332D','#EFF6FF','#2F384F'])
    assert.ok(theme.includes(hex),'Missing theme color '+hex);
  for (const id of ['375:2350','123:7644','375:2351','375:2393','375:2425','Slot2#375:1','加载#375:2'])
    assert.ok(record.includes(id),'Missing row component '+id);
  for (const id of ['VariableID:375:2391','VariableID:375:2389','VariableID:375:2387'])
    assert.ok(record.includes(id),'Missing priority binding '+id);
  assert.match(theme,/绿色不透明10/);
  assert.match(record,/没有.*分级.*默认|默认.*分级/);
  assert.match(record,/48px Selection Cell/);
  assert.match(record,/每个 Cell/);
  assert.match(record,/Rectangle 3.visible/);
  assert.match(table,/375:2350/);
  assert.match(index,/\| 列表 \| \*\*7 \/ 47\*\* \|/);
});

test('GAP 多选批量操作栏遵循真实选中数量和 Figma 48px 精确几何',async()=>{
  const [bar,record,checkbox,gen,index]=await Promise.all([
    'components/03-application-module/list-batch-action-bar/list-batch-action-bar.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    'components/02-application-atomic/list-selection-checkbox/list-selection-checkbox.md',
    'GENERATIVE-SPEC.md',
    'components/README.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  assert.match(bar,/375:2265/);
  assert.match(bar,/48px/);
  assert.match(bar,/8px\/12px\/8px\/16px/);
  assert.match(bar,/Gap 4px/);
  assert.match(bar,/Gap 12px/);
  assert.match(bar,/selectedCount>0/);
  assert.match(bar,/21 条数据.*样例|21.*示例/);
  assert.match(bar,/Foundation Button/);
  assert.match(record,/selectedCount > 0/);
  assert.match(checkbox,/部分选中/);
  assert.match(gen,/事项分级行和批量操作统一生成入口/);
  assert.match(index,/47 个组件集、314 个组件节点/);
  assert.match(index,/124 个变量/);
});


test('GAP Pagination 最新 20 态区分 Selected 15% 与 Pressed 共享单色填充',async()=>{
  const [pagination,record,surface,theme,index,spec]=await Promise.all([
    'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    '06-基础通用规范/07-交互表面/交互表面.md',
    '06-基础通用规范/06-主题适配/主题适配.md',
    'components/README.md',
    'GENERATIVE-SPEC.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  assert.match(pagination,/20 个正式 Component Variant/);
  for(const nodeId of ['142:1535','142:1534','142:1536','142:1544','394:2759','142:1550','142:1572','142:1552','142:1556','142:1638','142:1623','142:1656','142:1660'])
    assert.ok(pagination.includes(nodeId),'missing Pagination variant '+nodeId);
  assert.match(pagination,/15% Primary Solid|15% Solid/);
  assert.match(pagination,/1px INSIDE Primary Stroke/);
  assert.match(pagination,/VariableID:89:3325/);
  assert.match(pagination,/aria-current="page"/);
  assert.match(pagination,/VariableID:349:2167/);
  assert.match(pagination,/VariableID:349:2169/);
  assert.match(pagination,/VariableID:349:2171/);
  assert.match(pagination,/高光/);
  assert.match(surface,/ListTablePagination\.Item/);
  assert.match(theme,/Pagination Elements/);
  assert.match(record,/394:2759/);
  assert.match(spec,/数字页码 Current 唯一来源/);
  assert.match(index,/47 个组件集、314 个组件节点/);
});

test('GAP Foundation Pagination 20 态与 ListTablePagination 共用同一 Figma Current/Pressed 语义', async () => {
  const [foundation,mirror,atomic] = await Promise.all([
    'components/01-foundation/foundation-pagination/foundation-pagination.md',
    'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md/components/01-foundation/foundation-pagination/foundation-pagination.md',
    'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
  ].map(p => readFile(path.join(repoRoot,p),'utf8')));
  assert.equal(foundation, mirror, 'Foundation Pagination plugin mirror must match canonical spec');
  for(const id of ['142:1535','394:2759','142:1544','VariableID:89:3325','VariableID:11:136'])
    assert.ok(foundation.includes(id), 'missing Figma pagination reference '+id);
  assert.match(foundation,/20\/20/);
  assert.match(foundation,/15% Primary Solid/);
  assert.match(foundation,/1px INSIDE Primary Stroke/);
  assert.match(foundation,/4%/);
  assert.match(foundation,/8%/);
  assert.match(foundation,/12%/);
  assert.match(foundation,/aria-current="page"/);
  assert.match(atomic,/Current\*\* \| \*\*`color.primary` 15% Solid/);
  assert.doesNotMatch(foundation,/current page\\s*->\\s*Primary 6%|Current = 6% Primary/);
});

test('GAP Pagination Footer Summary Page Size Jump 与 Table Assembly 真实装配',async()=>{
  const [pagination,record,gen,gov,index]=await Promise.all([
    'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    'GENERATIVE-SPEC.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/README.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  assert.match(pagination,/143:1724/);
  assert.match(pagination,/862×56px/);
  assert.match(pagination,/四边 Padding/);
  assert.match(pagination,/Gap \*\*4px\*\*/);
  assert.match(pagination,/39:2322/);
  assert.match(pagination,/39:2328/);
  assert.match(pagination,/89:3614/);
  assert.match(pagination,/64×32px/);
  assert.match(pagination,/每页 \{pageSize\} 条，共 \{totalRecords\} 条数据/);
  assert.match(record,/itemSpacing = 0/);
  assert.match(gen,/Header → Body → Footer 无多余 12px Gap/);
  assert.match(gov,/394:2759/);
  assert.match(index,/7 \/ 47/);
  assert.match(index,/12 \/ 61/);
  assert.match(index,/394:2748/);
});

test('GAP 数据筛选搜索 84:2803：真实 Slots、六个 Boolean 与 108px 三行组合',async()=>{
  const [toolbar,gen,readme,index,governance,search,filter]=await Promise.all([
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
    'GENERATIVE-SPEC.md','README.md','components/README.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/02-application-atomic/search-field/search-field.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  for(const id of ['84:2803','544:3503','84:3013','84:2796','84:3009','39:1906','39:2626','39:2414','70:2661','70:2662'])
    assert.ok(toolbar.includes(id),'missing Figma source '+id);
  for(const prop of ['tab开关#576:6','标签开关#247:17','更多筛选#248:0','自定义筛选#248:1','内容模式切换#248:2','自定义列表#248:3','Slot#576:5','已筛选标签插槽#84:30'])
    assert.ok(toolbar.includes(prop),'missing component property '+prop);
  assert.match(toolbar,/32\/68\/72\/108px/);
  assert.match(toolbar,/544:3503[\s\S]*544:3415[\s\S]*544:3352/);
  assert.match(toolbar,/首行关闭时保留独立的已筛选标签行/);
  assert.match(toolbar,/无底部指示线/);
  assert.match(toolbar,/Gap \*\*4px\*\*/);
  assert.match(toolbar,/40×28px/);
  assert.match(toolbar,/Primary 6% Solid/);
  assert.match(toolbar,/「清空」/);
  assert.match(toolbar,/clipsContent=false/);
  assert.match(toolbar,/172px/);
  assert.match(toolbar,/没有 Prototype Reaction/);
  assert.match(toolbar,/最多选择 4 个[^\n]*全部直接展示/);
  assert.match(gen,/32\/68\/72\/108px/);
  assert.match(readme,/完整三行[^\n]*108px/);
  assert.match(index,/搜索筛选 \| \*\*1 \/ 9\*\*/);
  assert.match(governance,/84:3009/);
  assert.match(search,/39:2199/);
  assert.match(filter,/39:2328/);
});

test('GAP More Filters 435:2401 uses Figma 400px dialog anatomy and shared footer, not fake six fields',async()=>{
  const [popup,dialog,filter]=await Promise.all([
    'components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md',
    'components/01-foundation/foundation-dialog/foundation-dialog.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  for(const source of ['435:2401','435:2336','435:2337','435:2338','435:2340','435:2341','435:2346','435:2347','354:2226','操作按钮#354:3'])
    assert.ok(popup.includes(source),'Figma source absent '+source);
  for(const geometry of ['400×244','48px','140px','56px','183×32','10px','Radius 20'])
    assert.ok(popup.includes(geometry),'Figma geometry absent '+geometry);
  assert.match(popup,/双列|2 列/);
  assert.match(popup,/取消/);
  assert.match(popup,/清空/);
  assert.match(popup,/筛选/);
  assert.match(popup,/主色中性色\/导航背景/);
  assert.match(popup,/#FAF9F7/);
  assert.match(popup,/#2F2D32/);
  assert.match(dialog,/435:2401/);
  assert.match(dialog,/操作按钮#354:3/);
  assert.match(filter,/application-more-filters-dialog\.md/);
  assert.match(popup,/不是固定六个字段|不是业务默认字段/);
});

test('GAP More Filters controls Draft/Applied and links query toolbar while recording Figma source gaps and inventory',async()=>{
  const files=[
    'components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md',
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
    'components/03-application-module/README.md',
    'GENERATIVE-SPEC.md','README.md','components/README.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
  ];
  const docs=await Promise.all(files.map(p=>readFile(path.join(repoRoot,p),'utf8')));
  const [popup,toolbar,module,gen,root,index,gov]=docs;
  for(const state of ['draftFilters','appliedFilters','onClearDraft','onApply','onClose'])
    assert.ok(popup.includes(state),'Missing controlled state/action '+state);
  assert.match(popup,/取消.*Draft|取消.*草稿/s);
  assert.match(popup,/清空.*Draft|清空.*草稿/s);
  assert.match(popup,/筛选.*提交|onApply/);
  assert.match(popup,/435:2339.*已删除/);
  assert.match(popup,/435:2340.*直接 GRID FRAME/);
  assert.match(popup,/横向 FILL、纵向 HUG/);
  assert.match(popup,/仅标题.*主色中性色\/导航背景/);
  assert.match(popup,/没有独立 Fill/);
  assert.match(popup,/48 \+ 140 \+ 56 = 244px/);
  assert.match(popup,/4px 高度冲突已修复/);
  assert.match(popup,/paddingBottom=56/);
  assert.match(popup,/componentPropertyDefinitions=\{\}/);
  assert.match(popup,/12\+116\+12=140px/);
  assert.match(popup,/Click.*Open/);
  for(const doc of [toolbar,module,gen,root,gov])assert.match(doc,/435:2401/);
  assert.match(toolbar,/application-more-filters-dialog/);
  assert.match(module,/application-more-filters-dialog/);
  assert.match(gen,/draftFilters/);
  assert.match(index,/47 个组件集、314 个组件节点/);
  assert.match(index,/搜索筛选 \| \*\*1 \/ 9\*\* \|/);
  assert.match(index,/输入选择 \| \*\*12 \/ 61\*\* \|/);
  assert.match(index,/124 个变量/);
});


test('GAP Foundation Tooltip uses 445:2514 four-direction R12 Bubble and shared fixed surface', async () => {
  const base='components/01-foundation/foundation-tooltip/foundation-tooltip.md';
  const [tooltip,mirror,popover,gen,root,index,governance,surface,theme]=await Promise.all([
    base, 'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md/'+base,
    'components/01-foundation/foundation-popover/foundation-popover.md',
    'GENERATIVE-SPEC.md','README.md','components/README.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
    '06-基础通用规范/07-交互表面/交互表面.md',
    '06-基础通用规范/06-主题适配/主题适配.md',
  ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
  assert.equal(tooltip,mirror);
  for(const id of ['445:2514','445:2513','445:2515','445:2518','445:2521','445:2511','445:2517','445:2520','445:2523','VariableID:349:2171','VariableID:15:185'])
    assert.ok(tooltip.includes(id),'missing source '+id);
  for(const value of ['12×12px','14/20px','10px','40px','12%','无背景模糊','aria-describedby','role="tooltip"','clipsContent = false'])
    assert.ok(tooltip.includes(value),'missing contract '+value);
  assert.match(tooltip,/方向是\*\*箭头所在边与指向\*\*/);
  assert.match(tooltip,/不代表气泡处于按钮 Pressed 状态/);
  assert.match(tooltip,/无 Prototype Reaction/);
  for(const doc of [gen,root,governance,surface,theme,index]) assert.match(doc,/445:2514/);
  for(const doc of [gen,root,governance]) assert.doesNotMatch(doc,/Dialog \/ Popover \/ Bubble/);
  assert.match(popover,/20px Radius/);
  assert.match(index,/47 个组件集、314 个组件节点/);
  assert.match(index,/图标 \| 4 \/ 74/);
});

test('查询页签、流程节点、资料入口与插件同步', async () => {
  const mirror = 'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md/';
  const owners = {
    'components/01-foundation/foundation-tabs/foundation-tabs.md': ['544:3296','544:3415','544:3352','Slot#576:5','544:3297','544:3300','544:3303','544:3306','R10','R12','aria-selected','Home/End'],
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md': ['tab开关#576:6','544:3503','Slot#576:5','84:3013','32/68/72/108px'],
    'components/03-application-module/application-record-detail-body/application-record-detail-body.md': ['513:1369','513:1370','信息区域#515:0','Slot#515:1','无下行线'],
    'components/03-application-module/application-primary-navigation/application-primary-navigation.md': ['256:2170','544:3267','45×16px'],
    'GENERATIVE-SPEC.md': ['tab开关#576:6','Slot#576:5','32/68/72/108px'],
    'components/README.md': ['15 / 59','12 / 61','流程 | 0 / 2','47 个组件集、314 个组件节点']
  };
  for (const [file, terms] of Object.entries(owners)) {
    const source = await readFile(path.join(repoRoot,file),'utf8');
    terms.forEach(term => assert.ok(source.includes(term),file+' 缺少 '+term));
    assert.doesNotMatch(source,/39:2134|tab插槽#247:20|tab开关#247:13|32\/68\/80\/116px/);
    assert.equal(await readFile(path.join(repoRoot,mirror,file),'utf8'),source);
  }
  for(const [name,w,h] of [['foundation/pill-tabs',224,32],['foundation/pill-tab-states',364,68],['application-module/application-query-toolbar',1876,108],['application-module/process-start',336,206],['application-module/process-end',336,178]]) {
    const file = 'references/visual-assets/'+name+'/source.png';
    const bytes = await readFile(path.join(repoRoot,file));
    assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[w,h]);
    assert.deepEqual(await readFile(path.join(repoRoot,mirror,file)),bytes);
  }
});

test('二级页的两种数据更新布局均由上级面包屑返回', async () => {
  const load = p => readFile(path.join(repoRoot,p),'utf8');
  const header = await load('components/03-application-module/application-page-header/application-page-header.md');
  for (const fact of ['614:12374','614:12371','上级名称/','16/20px','4px','aria-current','backAction','当前页不可点击']) {
    assert.ok(header.includes(fact),fact);
  }
  for (const file of ['README.md','00-应用UI框架总纲.md','GENERATIVE-SPEC.md',
    'components/README.md','05-页面类型/01-工作台/工作台.md','06-基础通用规范/04-验收与治理/验收与治理.md']) {
    const doc=await load(file);
    assert.ok(doc.includes('application-page-header.md#二级页面面包屑'),file);
    assert.doesNotMatch(doc,/68×32px Ghost 返回|返回目标的 Ghost Back|Back Control → Title = 待办事项/);
  }
  assert.doesNotMatch(header,/Ghost Back|Ghost 返回|返回 Ghost Button/);
});

test('查询条件、展示偏好与本页选择的作用域独立', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const owner = 'application-query-toolbar';
  const record = 'application-record-list';
  const toolbar = await load(`components/03-application-module/${owner}/${owner}.md`);
  const list = await load(`components/03-application-module/${record}/${record}.md`);
  const section = toolbar.split('### 查询与展示偏好联动\n')[1]?.split('\n##')[0] || '';
  for(const item of ['字段名称','已应用条件','最多 4','草稿','排序','页码','列设置','不可用','不提交']) {
    assert.ok(section.includes(item),item);
  }
  for(const item of ['本页选择','稳定记录键','半选','授权','详情返回','列显隐']) {
    assert.ok(list.includes(item),item);
  }
  for(const file of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md']) {
    const doc=await load(file);
    assert.ok(doc.includes(owner+'.md#查询与展示偏好联动'),file);
    assert.ok(doc.includes(record+'.md#本页选择与结果变化'),file);
  }
});

test('详情与流程分别处理异常，关闭后隔离旧请求', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const drawer = 'application-detail-drawer';
  const body = 'application-record-detail-body';
  for (const [owner,section,terms] of [
    [drawer,'详情状态与请求隔离',['加载','重试','无权限','不存在','旧请求','焦点','来源']],
    [body,'流程加载与空历史',['局部重试','保留','空历史','未结束','模拟','末节点']]
  ]) {
    const doc = await load('components/03-application-module/'+owner+'/'+owner+'.md');
    const part = doc.split('### '+section+'\n')[1]?.split('\n##')[0] || '';
    for (const term of terms) assert.ok(part.includes(term),section+' '+term);
    for (const file of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md']) {
      assert.ok((await load(file)).includes(owner+'.md#'+section),file+' '+section);
    }
  }
});

test('账户按权限提供唯一入口，活动页签在窄屏和重排后仍可达',async()=>{
  const load = file=>readFile(path.join(repoRoot,file),'utf8');
  for(const [owner,heading,terms] of [
    ['application-primary-navigation','资料权限与焦点',['身份摘要','无权限','单一焦点','逐层','触发器']],
    ['application-secondary-navigation','当前页签可见性与返回',['容器收窄','初次进入','重排','横向','设置入口','滚动位置']]
  ]){
    const link='components/03-application-module/'+owner+'/'+owner+'.md';
    const section=(await load(link)).split('### '+heading+'\n')[1]?.split('\n##')[0]||'';
    for(const term of terms)assert.ok(section.includes(term),heading+' '+term);
    for(const file of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md']){
      assert.ok((await load(file)).includes(link+'#'+heading),file+' '+heading);
    }
  }
});

test('表单开关的两态尺寸与导航、生成入口一致',async()=>{
  const load=file=>readFile(path.join(repoRoot,file),'utf8');
  const sw=await load('components/01-foundation/foundation-switch/foundation-switch.md');
  for(const term of ['147:595','147:597','off x:3px/y:3px','on x:21px/y:3px','200ms','prefers-reduced-motion'])assert.ok(sw.includes(term),term);
  for(const f of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/03-application-module/application-secondary-navigation/application-secondary-navigation.md']){
    const doc=await load(f);
    assert.match(doc,/40\s*×\s*22px/);
    assert.doesNotMatch(doc,/Switch[^\n；]*60\s*×\s*32px|Thumb 26px/);
  }
});

test('主题实测按真实背景与状态验收，区分标签上下文和透明度回退',async()=>{
  const load=file=>readFile(path.join(repoRoot,file),'utf8');
  for(const [file,title,terms] of [
    ['06-主题适配/主题适配.md','实际背景与文字抽样',['文字填充','未测','4.5:1','3:1','取整','业务状态']],
    ['07-交互表面/交互表面.md','透明度回退与状态复测',['减少透明度','按下','当前页','失焦','键盘焦点']]
  ]){
    const part=(await load('06-基础通用规范/'+file)).split('### '+title+'\n')[1]?.split('\n##')[0]||'';
    for(const term of terms)assert.ok(part.includes(term),title+' '+term);
    for(const doc of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md']){
      assert.ok((await load(doc)).includes(file+'#'+title),doc+' '+title);
    }
  }
  const badge=await load('components/01-foundation/foundation-badge/foundation-badge.md');
  for(const term of ['记录卡','20px','24px','状态文字','对比度'])assert.ok(badge.includes(term),term);
});

test('弹层按区域读取内容卡片与导航背景',async()=>{
 const [dialog,drawer,filters]=await Promise.all([
  'components/01-foundation/foundation-dialog/foundation-dialog.md',
  'components/03-application-module/application-detail-drawer/application-detail-drawer.md',
  'components/03-application-module/application-more-filters-dialog/application-more-filters-dialog.md',
 ].map(p=>readFile(path.join(repoRoot,p),'utf8')));
 assert.match(dialog,/所有弹窗标题.*11:131.*#FAF9F7.*#2F2D32.*354:2226.*11:132.*#FFFFFF.*#29272D/);
 assert.match(dialog,/188:685.*188:687.*151:2541.*188:688.*435:2336/);
 assert.match(drawer,/348:2217.*11:132.*151:2115.*11:131/);
 assert.match(filters,/435:2401.*435:2347.*11:132.*435:2336.*11:131/);
});

test('数据更新操作六变体区分当前页、上级与时间的字阶', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const owner = 'components/03-application-module/application-page-header/application-page-header.md';
  const text = await load(owner);
  const rules = text.split('### 数据更新操作标题字阶')[1].split('### 二级页面面包屑')[0];
  for (const expected of ['614:12376','614:12372','24:1443','24:1492','281:236','281:245',
    '614:12375','281:227','Medium 500，16/20px','Regular 400，16/20px','Regular 400，12/16px']) {
    assert.ok(rules.includes(expected), expected);
  }
  for (const file of [owner,'GENERATIVE-SPEC.md','README.md','06-基础通用规范/04-验收与治理/验收与治理.md']) {
    const doc = await load(file);
    assert.doesNotMatch(doc,/Title.{0,8}16\/32|两段文字均为常规 16\/20/);
    assert.ok(doc.includes('#数据更新操作标题字阶'),file);
  }
});

test('表单区分异步校验、结果未定与保存后读取失败', async () => {
  const doc = await readFile(path.join(repoRoot,'06-基础通用规范/03-系统状态页面/系统状态页面.md'),'utf8');
  const section = doc.split('## 表单校验与操作反馈')[1].split('## 跨页面切换与恢复')[0];
  for (const fact of ['A 改为 B 再改回 A','明确拒绝','结果未知','只重试读取','成功项不重复执行','未定项先核实']) {
    assert.ok(section.includes(fact),fact);
  }
});

test('断网与恢复沿用已登记组件，分别说明读取、草稿与提交结果', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const heading = '断网与恢复时的界面反馈';
  const section = (await load(file)).split('### '+heading)[1]?.split('\n## ')[0];
  assert.ok(section,heading);
  for (const term of ['foundation-alert.md','foundation-empty.md#缺省反馈','09 网络断开',
    '部分内容','尚未发送','提交结果未知','已保存','连接已恢复','键盘焦点']) {
    assert.ok(section.includes(term),term);
  }
  const empty = await load('components/01-foundation/foundation-empty/foundation-empty.md');
  assert.match(empty,/09 网络断开.*node-id=583-2591/);
  for (const path of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md']) {
    assert.ok((await load(path)).includes('系统状态页面.md#'+heading),path);
  }
});

test('长错误与摘要在表单、焦点规则和组件中共用同一入口', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const title = '长错误提示与表单错误摘要';
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const form = (await load(file)).split('## 表单校验与操作反馈\n')[1].split('\n## ')[0];
  const rules = form.split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(rules,title);
  for (const key of ['foundation-field.md','foundation-alert.md','同名字段','正文','底栏','键盘',
    '阅读顺序','展开','仅在显式提交','有效说明','不可编辑','无空格','不自动提交']) {
    assert.ok(rules.includes(key),key);
  }
  for (const doc of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    '06-基础通用规范/07-交互表面/交互表面.md','components/01-foundation/foundation-field/foundation-field.md',
    'components/01-foundation/foundation-alert/foundation-alert.md',
    'components/03-application-module/application-form-dialog/application-form-dialog.md']) {
    assert.ok((await load(doc)).includes('系统状态页面.md#'+title),doc);
  }
});

test('长表单按任务分组，跨步骤回改后仅重验受影响内容', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const heading = '长表单分组与跨步骤校验';
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const section = (await load(file)).split('### '+heading+'\n')[1]?.split('\n### ')[0];
  assert.ok(section,heading);
  for (const key of ['application-form-dialog.md','foundation-field.md','字段数量','组标题','阅读顺序',
    '下一步','上一步','返回修改','待复核','最终提交','隐藏','未保存','#长错误提示与表单错误摘要',
    '#有修改时离开','#权限变化与迟到响应']) assert.ok(section.includes(key),key);
  for (const entry of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
      'components/03-application-module/application-form-dialog/application-form-dialog.md']) {
    assert.ok((await load(entry)).includes('系统状态页面.md#'+heading),entry);
  }
});

test('明细行按稳定标识编辑，合计区分范围、精度与结果来源', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const title = '明细行编辑与合计联动';
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const form = (await load(file)).split('## 表单校验与操作反馈\n')[1].split('\n## ')[0];
  const rules = form.split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(rules,title);
  for (const fact of ['foundation-table.md','foundation-field.md','稳定标识','新增','复制','删除',
    '最少行数','原行','行号','键盘','跨行','迟到','固定列','币种','舍入','未完成','服务端',
    '本页小计','整单合计','#长错误提示与表单错误摘要']) assert.ok(rules.includes(fact),fact);
  for (const doc of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/01-foundation/foundation-table/foundation-table.md',
    'components/03-application-module/application-form-dialog/application-form-dialog.md',
    'components/03-application-module/application-invoice-document/application-invoice-document.md']) {
    assert.ok((await load(doc)).includes('系统状态页面.md#'+title),doc);
  }
});

test('附件按对象、文件版本和操作权限反馈，传输与单据保存分别确认', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const title = '附件操作与权限';
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const form = (await load(file)).split('## 表单校验与操作反馈\n')[1].split('\n## ')[0];
  const rules = form.split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(rules,title);
  for (const fact of ['application-record-detail-body.md','foundation-progress.md','foundation-spinner.md',
    'foundation-empty.md','同名','键盘','扩展名','上传','单据保存','预览','下载','替换','原版本',
    '解除关联','结果未知','撤权','迟到','03 暂无文件','#权限变化与迟到响应']) assert.ok(rules.includes(fact),fact);
  for (const doc of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/03-application-module/application-record-detail-body/application-record-detail-body.md',
    'components/03-application-module/application-form-dialog/application-form-dialog.md']) {
    assert.ok((await load(doc)).includes('系统状态页面.md#'+title),doc);
  }
});

test('危险操作区分确认范围、取消、执行结果及撤销资格', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const file = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const title = '危险操作确认与撤销';
  const section = (await load(file)).split('## 表单校验与操作反馈\n')[1].split('\n## ')[0];
  const rules = section.split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(rules,title);
  for (const fact of ['foundation-alert-dialog.md','foundation-button.md','foundation-sonner.md',
    'list-batch-action-bar.md','安全操作','当前页','全部匹配','重新确认','提交前','申请取消',
    '结果未知','部分成功','撤销失败','已过期','键盘','#弹层定位与关闭','#批量结果']) {
    assert.ok(rules.includes(fact),fact);
  }
  for (const doc of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/01-foundation/foundation-alert-dialog/foundation-alert-dialog.md',
    'components/01-foundation/foundation-sonner/foundation-sonner.md',
    'components/03-application-module/list-batch-action-bar/list-batch-action-bar.md']) {
    assert.ok((await load(doc)).includes('系统状态页面.md#'+title),doc);
  }
});

test('跨页勾选区分本页复选框、全部匹配和批量操作范围', async () => {
  const load = file => readFile(path.join(repoRoot,file),'utf8');
  const record = 'components/03-application-module/application-record-list/application-record-list.md';
  const title = '跨页勾选与全选匹配结果';
  const rules = (await load(record)).split('### '+title+'\n')[1]?.split('\n## ')[0];
  assert.ok(rules,title);
  for (const term of ['本页可选','稳定记录键','半选','没有可选','排除项','重新勾选','已选 98 条',
    '清空全部选择','已应用','筛选草稿','同数','撤权','可执行','重新确认','键盘']) {
    assert.ok(rules.includes(term),term);
  }
  for (const doc of ['README.md','GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    '06-基础通用规范/03-系统状态页面/系统状态页面.md',
    'components/02-application-atomic/list-selection-checkbox/list-selection-checkbox.md',
    'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
    'components/03-application-module/list-batch-action-bar/list-batch-action-bar.md']) {
    assert.ok((await load(doc)).includes('application-record-list.md#'+title),doc);
  }
});

test('列表视图切换与返回区分查询、呈现偏好与来源定位', async () => {
  const module = 'components/03-application-module';
  const owner = 'application-query-toolbar/application-query-toolbar.md';
  const title = '列表视图切换与返回';
  const read = (file) => readFile(path.join(repoRoot, file), 'utf8');
  const spec = await read(module + '/' + owner);
  const section = spec.split('### ' + title + '\n')[1]?.split('\n## ')[0];
  assert.ok(section);
  for (const term of ['业务视图', '已保存视图', 'LIST', 'SPLIT', '定位约束', '列设置', '有效页码', '记录键', '撤权']) {
    assert.ok(section.includes(term), term);
  }
  for (const component of ['application-page-layout-container', 'application-record-list']) {
    assert.ok((await read(module + '/' + component + '/' + component + '.md')).includes('../' + owner + '#' + title));
  }
});
