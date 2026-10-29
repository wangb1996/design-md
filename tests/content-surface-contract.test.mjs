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
