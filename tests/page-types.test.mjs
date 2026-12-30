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
