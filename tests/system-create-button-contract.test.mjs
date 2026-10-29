import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readRepoFile = (relativePath) =>
  readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8');

test('SystemCreateButton 登记单按钮创建选择语义与完整受控 API', async () => {
  const owner = await readRepoFile(
    'components/02-application-atomic/system-button-application/system-button-application.md',
  );

  assert.match(owner, /SystemCreateButton/);
  assert.match(owner, /不是 split button/i);
  assert.match(owner, /2077:302[\s\S]*2077:303/);
  for (const prop of [
    'label',
    'items',
    'onSelect',
    'defaultOpen',
    'open',
    'onOpenChange',
    'align',
    'sideOffset',
    'disabled',
  ]) {
    assert.match(owner, new RegExp(`\\b${prop}\\b`));
  }
  assert.match(owner, /选择后关闭菜单[^\n]*回传选项/);
});

test('SystemCreateButton 的按钮、菜单卡片和菜单项圆角及几何不混用', async () => {
  const owner = await readRepoFile(
    'components/02-application-atomic/system-button-application/system-button-application.md',
  );

  assert.match(owner, /按钮本体[^\n]*radius\.12[^\n]*12px[^\n]*32px/);
  assert.match(owner, /菜单卡片[^\n]*radius\.16[^\n]*16px[^\n]*208px[^\n]*8px/);
  assert.match(owner, /菜单项[^\n]*radius\.12[^\n]*12px[^\n]*32px[^\n]*6px 12px/);
  assert.match(owner, /项目间距[^\n]*8px/);
  assert.match(owner, /hover[^\n]*accent[^\n]*背景[^\n]*accent[^\n]*文字/i);
  assert.doesNotMatch(owner, /按钮本体[^\n]*(?:radius\.16|16px 圆角)/i);

  const relatedDocs = await Promise.all([
    readRepoFile('GENERATIVE-SPEC.md'),
    readRepoFile('components/01-foundation/foundation-button/foundation-button.md'),
    readRepoFile(
      'components/03-application-module/application-page-header/application-page-header.md',
    ),
    readRepoFile('06-基础通用规范/04-验收与治理/验收与治理.md'),
  ]);
  for (const document of relatedDocs) {
    assert.doesNotMatch(
      document,
      /按钮本体\s*(?:=|：)[^\n]*(?:radius\.16|16px Radius|16px 圆角)/i,
    );
  }
});

test('组件中心和业务文档登记默认、展开预览及真实创建接入', async () => {
  const [atomicIndex, ledger, management, visualIndex] = await Promise.all([
    readRepoFile('components/02-application-atomic/README.md'),
    readRepoFile('05-页面类型/02-台账/台账.md'),
    readRepoFile('05-页面类型/03-管理页面/管理页面.md'),
    readRepoFile('references/visual-reference-index.md'),
  ]);

  assert.match(atomicIndex, /新建选择 \/ 默认[^\n]*2077:302/);
  assert.match(atomicIndex, /新建选择 \/ 展开[^\n]*2077:303/);
  assert.match(ledger, /规范展示应用资产台账[^\n]*预填[^\n]*创建类型[^\n]*新建表单/);
  assert.match(management, /国资资产记录页[^\n]*人力资源组织管理[^\n]*人员管理/);
  assert.match(management, /预填[^\n]*创建类型[^\n]*新建表单/);
  assert.match(visualIndex, /2077:302[^\n]*新建选择 \/ 默认/);
  assert.match(visualIndex, /2077:303[^\n]*新建选择 \/ 展开/);
});
