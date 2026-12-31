import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const contract = read('GENERATIVE-SPEC.md');
const routes = [...contract.matchAll(/· ([A-Z]+)\]\((05-页面类型\/[^#]+)#装配与状态核对\)/g)];

test('six page types resolve to their own assembly and state sections', () => {
  assert.deepEqual(routes.map(([,type]) => type).sort(),
    ['ANALYSIS','DETAIL','LEDGER','MANAGEMENT','REPORT','WORKBENCH']);
  for (const [,type,path] of routes) {
    const page = read(path);
    assert.ok(page.includes('pageType = '+type), path);
    assert.equal(page.split('\n## 装配与状态核对\n').length, 2, path);
    assert.match(page, /^## \d+\. 系统状态/m, path);
    assert.match(page, /^## \d+\. 验收/m, path);
  }
});

test('page type index and owners match the plugin documents', () => {
  const mirror = 'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md/';
  for (const path of ['GENERATIVE-SPEC.md', ...routes.map(([, ,path]) => path)]) {
    assert.ok(read(path) === read(mirror+path), path);
  }
});

test('joint review distinguishes equivalent states from permitted changes', () => {
  const owner = '06-基础通用规范/04-验收与治理/验收与治理.md';
  const title = '全局视觉一致性联合验收';
  const body = read(owner).split('## '+title+'\n')[1].split('\n## ')[0];
  for (const phrase of ['#六类页面选择','稳定对象键','哪些要相同','哪些允许变化','#局部证据的适用范围']) {
    assert.ok(body.includes(phrase),phrase);
  }
  for (const file of ['README.md','domains/pc-saas/README.md','GENERATIVE-SPEC.md']) {
    assert.ok(read(file).includes(owner+'#'+title),file);
  }
  assert.equal(read(owner),read('plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md/'+owner));
});

test('prototype actions retain independent evidence and retest history', () => {
  const part = contract.split('### 原型动作与复测证据')[1].split('## 六类页面选择')[0];
  for (const term of ['分别清点入口','明确决定','业务等价','视觉符合','接入情况','相邻正常路径','新证据']) {
    assert.ok(part.includes(term),term);
  }
  assert.ok(read('06-基础通用规范/04-验收与治理/验收与治理.md').includes('GENERATIVE-SPEC.md#原型动作与复测证据'));
});

test('business edits defer testing while maintenance keeps its verification', () => {
  const path = '06-基础通用规范/04-验收与治理/验收与治理.md';
  const title = '业务页面迭代与验收时机';
  assert.ok(contract.includes(path+'#'+title));
  const entry = read('plugins/design-md-ui-spec/skills/ui-design-guardrails/SKILL.md');
  assert.ok(entry.includes(path+'#'+title) && entry.includes('业务修改默认明确反馈「未测试」'));
  assert.ok(!entry.includes('在交付前按 Owner 文档验证'));
  const scope = read(path).split('## '+title+'\n')[1].split('\n## ')[0];
  for (const phrase of ['未测试','累计的待测范围','单独询问测试状态','维护规范与工作流','每轮仍要严格','只读审查']) {
    assert.ok(scope.includes(phrase),phrase);
  }
  assert.ok(contract.includes('用户要求验证时以相同视口和状态对照截图验收'));
});

test('report configuration reuses the existing layout and page contracts', () => {
  const layout = '03-页面布局/07-复合布局/复合布局.md';
  const report = '05-页面类型/05-报表页面/报表页面.md';
  const query = 'components/03-application-module/application-query-toolbar/application-query-toolbar.md';
  const guide = read(layout);
  const output = read(report);
  assert.ok(contract.includes(layout+'#配置与预览工作区'));
  assert.ok(contract.includes(report+'#报表模板与结果视图'));
  for (const key of ['可用宽度','一层业务定位','滚动','恢复','配置与预览工作区']) assert.ok(guide.includes(key),key);
  for (const key of ['模板版本','来源字段','导出列名','工作表','只读','字段来源','查看权']) assert.ok(output.includes(key),key);
  assert.ok(output.includes(query+'#条件组与已保存视图'));
  for (const key of ['组间关系','组内关系','恢复原筛选','另存','覆盖']) assert.ok(read(query).includes(key),key);
  assert.ok(read('05-页面类型/03-管理页面/管理页面.md').includes(layout+'#配置与预览工作区'));
  assert.ok(read('05-页面类型/04-分析页面/分析页面.md').includes(layout+'#配置与预览工作区'));
});

test('ledger recovery separates a successful empty read, no matches and failure', () => {
  const path = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const title = '列表空结果与加载失败';
  const section = read(path).split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(section);
  const rows = section.split('\n').filter(line => line.startsWith('| '));
  for (const [state, marker, action] of [
    ['EMPTY','01 暂无数据','新建'], ['EMPTY','02 搜索无结果','调整'],
    ['ERROR','加载失败','重试'], ['PARTIAL_FAILURE','局部','重试'],
  ]) {
    assert.ok(rows.some(row => row.includes('`'+state+'`') && row.includes(marker) && row.includes(action)), marker);
  }
  for (const file of ['GENERATIVE-SPEC.md','05-页面类型/02-台账/台账.md',
    'components/01-foundation/foundation-empty/foundation-empty.md',
    'components/03-application-module/application-record-list/application-record-list.md',
    'components/03-application-module/application-query-toolbar/application-query-toolbar.md']) {
    assert.ok(read(file).includes(path+'#'+title), file);
  }
});

test('list refresh uses the existing header state and preserves the last successful data time', () => {
  const path = '06-基础通用规范/03-系统状态页面/系统状态页面.md';
  const title = '列表刷新与数据时间';
  const section = read(path).split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(section);
  for (const phrase of ['首次读取','连续触发','上次成功','局部刷新','旧响应','撤权','焦点']) {
    assert.ok(section.includes(phrase), phrase);
  }
  const module = 'components/03-application-module/';
  for (const name of ['application-page-header','application-query-toolbar','application-record-list']) {
    assert.ok(read(module+name+'/'+name+'.md').includes(path+'#'+title), name);
  }
  const header = read(module+'application-page-header/application-page-header.md');
  assert.ok(header.includes('idle → refreshing → success → idle'));
  assert.ok(!header.includes('idle → loading → success'));
  assert.ok(contract.includes(path+'#'+title));
});

test('record table width changes keep column geometry separate from query and split resizing', () => {
  const module = 'components/03-application-module/';
  const path = module+'application-record-list/application-record-list.md';
  const title = '列宽调整与固定列';
  const section = read(path).split('### '+title+'\n')[1]?.split('\n### ')[0];
  assert.ok(section);
  for (const term of ['字段标识','最小宽度','取消','固定列','横向滚动','200%','焦点','分栏']) {
    assert.ok(section.includes(term),term);
  }
  for (const file of ['GENERATIVE-SPEC.md','05-页面类型/02-台账/台账.md',
    '06-基础通用规范/01-视口适配/视口适配.md',
    module+'application-query-toolbar/application-query-toolbar.md']) {
    assert.ok(read(file).includes('application-record-list/application-record-list.md#'+title), file);
  }
});
