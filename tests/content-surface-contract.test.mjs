import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readRepoFile = (relativePath) =>
  readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8');

test('LIST 的 QueryToolbar 与 DataTable 保持 12px 间距', async () => {
  const [ledger, pageLayout, recordList] = await Promise.all([
    readRepoFile('05-页面类型/02-台账/台账.md'),
    readRepoFile(
      'components/03-application-module/application-page-layout-container/application-page-layout-container.md',
    ),
    readRepoFile(
      'components/03-application-module/application-record-list/application-record-list.md',
    ),
  ]);

  assert.match(
    ledger,
    /List Toolbar \/ ApplicationQueryToolbar[\s\S]*?12px gap[\s\S]*?DataTable/,
  );
  assert.match(
    pageLayout,
    /Business View \+ Query Toolbar\n\s*├─ 12px gap\n\s*├─ DataTable/,
  );
  assert.match(recordList, /Toolbar-to-Table gap\s*=\s*12px/);
});

test('外层内容背景 Surface 无边框和阴影，边框只属于已登记的内部元素', async () => {
  const [ledger, pageLayout, dataDisplay, recordList, foundationCard] =
    await Promise.all([
      readRepoFile('05-页面类型/02-台账/台账.md'),
      readRepoFile(
        'components/03-application-module/application-page-layout-container/application-page-layout-container.md',
      ),
      readRepoFile(
        'components/03-application-module/application-data-display/application-data-display.md',
      ),
      readRepoFile(
        'components/03-application-module/application-record-list/application-record-list.md',
      ),
      readRepoFile('components/01-foundation/foundation-card/foundation-card.md'),
    ]);

  assert.match(
    ledger,
    /List Surface[^\n]*20px[^\n]*12px[^\n]*border none[^\n]*shadow none/i,
  );
  for (const surface of ['List', 'Card', 'Board']) {
    assert.match(
      pageLayout,
      new RegExp(
        `${surface} Surface[^\\n]*20px[^\\n]*12px[^\\n]*border none[^\\n]*shadow none`,
        'i',
      ),
    );
  }
  assert.match(
    dataDisplay,
    /外层内容背景 Surface[^\n]*Border[^\n]*Shadow/,
  );
  assert.match(
    dataDisplay,
    /Border Token[^\n]*Table Divider[^\n]*Record Card[^\n]*Lane Header/,
  );
  assert.match(
    recordList,
    /List Surface[^\n]*border:\s*none[^\n]*box-shadow:\s*none/i,
  );
  assert.match(
    foundationCard,
    /Content Surface[^\n]*不等于[^\n]*Foundation Card/,
  );
});

test('LIST 和 SPLIT 的分页栏贴合面板底边，保留分页栏自身及无分页时的留白', async () => {
  const [layout, pagination, record, ledger, list, split, generation, review] =
    await Promise.all([
      'components/03-application-module/application-page-layout-container/application-page-layout-container.md',
      'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
      'components/03-application-module/application-record-list/application-record-list.md',
      '05-页面类型/02-台账/台账.md',
      '03-页面布局/01-列表布局/列表布局.md',
      '03-页面布局/03-分栏布局/分栏布局.md',
      'GENERATIVE-SPEC.md',
      '06-基础通用规范/04-验收与治理/验收与治理.md',
    ].map(readRepoFile));
  assert.match(layout, /LIST 与 SPLIT[^\n]*分页栏[^\n]*padding-bottom: 0px/);
  assert.match(layout, /无分页栏[^\n]*默认内边距/);
  assert.match(pagination, /Footer \*\*56px \/ 四边 Padding 12px/);
  assert.match(record, /Toolbar-to-Table gap\s*=\s*12px/);
  for (const doc of [layout, ledger, list, split, record, generation, review]) {
    assert.match(doc, /列表面板底部间距/);
    assert.doesNotMatch(doc, /12px gap\n\s*└─ (?:Result )?Footer/i);
  }
});

test('SPLIT 拖动组件由独立规范定义，装配时不叠加静态分隔线', async () => {
  const id = 'application-split-resize-handle';
  const doc = await readRepoFile(`components/02-application-atomic/${id}/${id}.md`);
  for (const fact of ['584:2767', '584:2766', '584:2768', '584:2775', '12×333px',
    '0.5px', '6×20px', '16px', 'MOUSE_ENTER', 'MOUSE_LEAVE', 'MOUSE_DOWN', 'MOUSE_UP',
    'INSTANT', 'aria-valuenow', 'pointercancel', '主色中性色/禁用']) {
    assert.ok(doc.includes(fact), fact);
  }
  for (const path of [
    '03-页面布局/03-分栏布局/分栏布局.md',
    'components/03-application-module/application-split-list-sidebar/application-split-list-sidebar.md',
    'components/03-application-module/application-page-layout-container/application-page-layout-container.md',
    'GENERATIVE-SPEC.md', '06-基础通用规范/04-验收与治理/验收与治理.md',
  ]) {
    assert.ok((await readRepoFile(path)).includes(id), path);
  }
  const theme = await readRepoFile('06-基础通用规范/06-主题适配/主题适配.md');
  assert.ok(doc.includes('| 默认 584:2766 | 线条深 | 内容卡片 | 线条深 |'));
  assert.match(theme, /默认轨道与把手内描边.*11:134 → 11:94.*#DBD9CE → #423F46/);
  for (const value of ['#54ABFF', '#569FE9', '#648EB9']) assert.ok(theme.includes(value));
});

test('单行下拉菜单按最长选项与选中标记撑宽，只在视口不足时截断', async () => {
  const menu = await readRepoFile('components/01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md');
  assert.match(menu, /最长选项/);
  assert.match(menu, /预留.*勾选/);
  assert.match(menu, /不换行/);
  assert.match(menu, /视口.*省略.*全文/);
  for (const path of [
    'GENERATIVE-SPEC.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md',
    'components/02-application-atomic/application-filter-menu/application-filter-menu.md',
    'components/02-application-atomic/list-table-pagination/list-table-pagination.md',
  ]) {
    const doc = await readRepoFile(path);
    assert.ok(doc.includes('foundation-dropdown-menu.md#单行选项宽度'), path);
    assert.doesNotMatch(doc, /136[–—\s/]+320px|Dropdown Card\s*= 136px current width/);
  }
  assert.doesNotMatch(menu, /136[–—\s/]+320px/);
});

test('有统计区的列表先滚统计，停靠后只滚表体', async () => {
  const owner = 'application-page-layout-container';
  const doc = await readRepoFile(`components/03-application-module/${owner}/${owner}.md`);
  const section = doc.split('### 统计区与列表滚动\n')[1]?.split('\n##')[0] || '';
  for (const fact of ['LIST', 'SPLIT', '数据更新模块实际底边 + 12px', '剩余滚动量',
    '表体回到顶部', '横向滚动', '无统计区', '分页', '重新测量']) {
    assert.ok(section.includes(fact), fact);
  }
  for (const path of [
    'components/03-application-module/application-record-list/application-record-list.md',
    'components/03-application-module/application-metric-strip/application-metric-strip.md',
    '03-页面布局/01-列表布局/列表布局.md', '03-页面布局/03-分栏布局/分栏布局.md',
    '05-页面类型/02-台账/台账.md', 'GENERATIVE-SPEC.md',
    '06-基础通用规范/04-验收与治理/验收与治理.md',
  ]) {
    assert.ok((await readRepoFile(path)).includes(owner + '.md#统计区与列表滚动'), path);
  }
});

test('一级页头按需开启，二级面包屑与列表停靠独立',async()=>{
  const moduleDoc=id=>readRepoFile('components/03-application-module/'+id+'/'+id+'.md');
  const h=await moduleDoc('application-page-header');
  for(const term of ['一级页面默认隐藏','showPageHeader=false','二级页面面包屑','24:1517','281:222','不扣除 52px'])assert.ok(h.includes(term),term);
  assert.doesNotMatch(h,/数据型 Page Type 默认以本组件/);
  assert.match(await moduleDoc('application-page-layout-container'),/应用导航实际底边 \+ 12px.*数据更新模块实际底边 \+ 12px/);
});
test('业务行和显式查看共享详情，行内交互独立',async()=>{
  const r=await readRepoFile('components/03-application-module/application-record-list/application-record-list.md');
  for(const term of ['默认单击整行打开详情','勾选区','选中文字','无权查看','只触发一次','键盘入口','有效勾选'])assert.ok(r.includes(term),term);
});

test('下拉与资料卡片共用半像素内描边和主题投影',async()=>{
 const menu=await readRepoFile('components/01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md');
 const nav=await readRepoFile('components/03-application-module/application-primary-navigation/application-primary-navigation.md');
 assert.match(menu,/89:3754.*256:2170/);
 for(const key of ['0.5px 内描边','11:132','11:134','15:189','模糊半径 12px','4.5px','8.5px','177px'])assert.ok(menu.includes(key),key);
 assert.doesNotMatch(menu,/1px border|1px #DBD9CE|0 4px 6px -1px/);
 assert.match(nav,/#下拉与资料卡片边框.*0.5px.*8.5px/);
});

test('控件采样区分状态，浮层按触发器顺序退出', async () => {
  const theme = await readRepoFile('06-基础通用规范/06-主题适配/主题适配.md');
  const dropdown = await readRepoFile('components/01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md');
  const navigation = await readRepoFile('components/03-application-module/application-secondary-navigation/application-secondary-navigation.md');
  assert.match(theme, /非文字控件与键盘焦点[\s\S]*3:1[\s\S]*禁用控件另验/);
  assert.match(theme, /半选短线[\s\S]*焦点返回/);
  assert.match(dropdown, /Shift\+Tab.*触发器所在位置/);
  assert.match(dropdown, /父弹窗的焦点循环.*Escape/);
  assert.match(navigation, /首项按 Shift\+Tab.*设置按钮.*末项按 Tab/);
});

test('表格几何由 RecordList 持有，页面不重复声明旧尺寸', async () => {
  const base = 'components/03-application-module/';
  const owner = await readRepoFile(base+'application-record-list/application-record-list.md');
  assert.match(owner, /Table Header\s+height\s+= 44px[\s\S]*?14 \/ 20px Medium/);
  assert.match(owner, /Selection Column\s+width = 48px/);
  assert.match(owner, /长字段与固定操作列[\s\S]*首末行[\s\S]*滚动位置/);
  for (const file of [
    base+'application-data-display/application-data-display.md',
    '03-页面布局/03-分栏布局/分栏布局.md',
    '05-页面类型/01-工作台/工作台.md',
    '05-页面类型/02-台账/台账.md',
  ]) {
    const doc = await readRepoFile(file);
    assert.match(doc,/application-record-list\.md#长字段与固定操作列/);
    assert.doesNotMatch(doc,/36px header|Table Header [高为] 36px|Selection 列.{0,5}42px|选择列 42px/);
  }
});

test('新建与编辑复用查询操作区、表单字段、弹窗分区和独立正文滚动', async () => {
  const owner = await readRepoFile(
    'components/03-application-module/application-form-dialog/application-form-dialog.md',
  );
  for (const key of ['首行操作区', '标题使用导航色', '底栏贴合弹窗底边', '正文内滚动',
    '提交失败保留输入', '当前权限与记录状态', '关闭表单应返回原详情']) {
    assert.ok(owner.includes(key), key);
  }
  for (const key of ['application-query-toolbar','foundation-dialog','foundation-field','foundation-textarea']) {
    assert.ok(owner.includes('/'+key+'/'+key+'.md'),key);
  }
});

test('复杂内容区分菜单撑宽、表格省略、数值口径和全文权限',async()=>{
  const viewport = await readRepoFile('06-基础通用规范/01-视口适配/视口适配.md');
  const section = viewport.split('## 复杂内容与极端场景')[1].split('## 10. Overlay')[0];
  for (const fact of ['先按最长项撑宽','不能只靠鼠标移入','不得截断有效数字','稳定对象键',
    '按各自权限保留脱敏','图像失败','固定区和滚动区','真实 200% 缩放']) {
    assert.ok(section.includes(fact),fact);
  }
  const menu = await readRepoFile('components/01-foundation/foundation-dropdown-menu/foundation-dropdown-menu.md');
  assert.ok(menu.includes('文字不换行') && menu.includes('#全文查看与信息边界'));
  for (const file of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md',
    'components/03-application-module/application-record-list/application-record-list.md']) {
    assert.ok((await readRepoFile(file)).includes('视口适配.md#复杂内容与极端场景'),file);
  }
});
