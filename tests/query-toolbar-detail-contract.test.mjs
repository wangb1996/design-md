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

test('详情抽屉摘要和基础信息字段名使用 tertiary，基础信息标签为 14/20px', async () => {
  const owner = await readFile(
    path.join(
      repoRoot,
      'components/03-application-module/application-record-detail-body/application-record-detail-body.md',
    ),
    'utf8',
  );

  assert.match(
    owner,
    /摘要字段名[^\n]*--ds-color-text-tertiary[^\n]*字段值颜色保持不变/,
  );
  assert.match(
    owner,
    /基础信息字段名[^\n]*--ds-color-text-tertiary[^\n]*14\s*\/\s*20px/,
  );
  assert.doesNotMatch(owner, /Field label[^\n]*12\s*\/\s*16px/);
});

test('查询结果摘要不包含金额精度说明文案', async () => {
  const files = await collectMarkdownFiles(repoRoot);
  for (const file of files) {
    const content = await readFile(file, 'utf8');
    assert.doesNotMatch(content, /金额以字符串精度保存/, path.relative(repoRoot, file));
  }
});
