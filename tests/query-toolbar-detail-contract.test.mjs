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
  assert.match(toolbar, /32 \/ 72 \/ 108px/);
  assert.match(input, /2px outside/);
  assert.match(input, /15%/);
  assert.match(sw, /track size\s*=\s*60 × 32px/);
  assert.match(sw, /thumb size\s*=\s*26 × 26px/);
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

test('GAP 2026-11-24 主题、按钮渐变和抽屉 Header 与最新 Owner 一致', async () => {
  const [theme, button, drawer, index, foundation] = await Promise.all([
    '06-基础通用规范/06-主题适配/主题适配.md',
    'components/01-foundation/foundation-button/foundation-button.md',
    'components/03-application-module/application-detail-drawer/application-detail-drawer.md',
    'components/README.md',
    '01-设计Token.md',
  ].map((file) => readFile(path.join(repoRoot, file), 'utf8')));
  assert.match(theme, /theme = light \| dark/);
  assert.match(theme, /#29272D/);
  assert.match(theme, /#D7D5D8/);
  assert.match(theme, /Semantic Alias|应用 Semantic Alias/);
  assert.match(button, /按钮高光/);
  assert.match(button, /4%.*6%/);
  assert.match(button, /8%.*10%/);
  assert.match(button, /12%.*16%/);
  assert.match(button, /#672010/);
  assert.match(button, /Gradient Stop/);
  assert.match(drawer, /348:2217/);
  assert.match(drawer, /Record Identifier/);
  assert.match(drawer, /gap 10px/);
  assert.match(index, /260 个 Component Nodes/);
  assert.match(index, /116 个变量/);
  assert.match(foundation, /Light \/ Dark/);
});
