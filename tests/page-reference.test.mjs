import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import test from 'node:test';

const root = new URL('../references/', import.meta.url);
const dir = 'visual-assets/standards-showcase/';
const read = rel => readFileSync(new URL(rel, root));
const html = read(dir+'index.html').toString();
const index = read('visual-reference-index.md').toString();

test('offline gallery isolates all synthetic samples', () => {
  assert.match(html, /<iframe [^>]*sandbox="allow-scripts">/);
  assert.match(html, /default-src 'none'.*connect-src 'none'/);
  assert.doesNotMatch(html, /localStorage|https:\/\/|\/Users\/|fetch\(|XMLHttpRequest/);
  const sources = JSON.parse(html.match(/^const sources=(.*);$/m)[1]);
  assert.deepEqual(Object.keys(sources).sort(), ['maintenance','procurement','record','report','system']);
  for (const src of Object.values(sources)) {
    assert.equal(src.split('__SCENE__').length, 2);
    assert.equal(src.split('__THEME__').length, 2);
    if (src === sources.record) {
      assert.match(src, /data-split-layout="record"/);
      assert.match(src, /function recordBody\(x\)/);
      assert.match(src, /id="record-back"/);
      assert.match(src, /class="line-table"/);
    }
    if (src === sources.report) {
      assert.match(src, /data-page-type="REPORT"/);
      assert.match(src, /请在独立报表中导出 CSV/);
      assert.doesNotMatch(src, /a\.click\(\)/);
      assert.match(src, /id="result-panel"/);
    }
    if (src === sources.system) {
      assert.match(src, /data-split-layout="settings"/);
      assert.match(src, /id="settings-form"/);
      assert.match(src, /save-leave/);
      continue;
    }
    assert.match(src, /queryPanel\.show\(\)/);
    assert.match(src, /function placeFilterPanel\(/);
    assert.match(src, /'column-settings'\]\.includes\(id\)/);
    assert.match(src, /function bindSortRows\(/);
    assert.match(src, /data-pref-key=/);
  }
});

test('current scene links and both PNG sets match the gallery', () => {
  const keys = Object.values(JSON.parse(html.match(/^const groups=(.*);$/m)[1])).flat().map(([key])=>key);
  assert.equal(new Set(keys).size,28);
  for (const key of keys) assert.ok(index.includes(dir+'index.html#'+key+')'),key);
  const list = sub => readdirSync(new URL(dir+sub, root)).filter(n=>n.endsWith('.png')).sort();
  const files = list('');
  assert.equal(files.length,keys.length+1);
  assert.deepEqual(files,list('dark/'));
  for (const file of files) {
    const [light,dark]=['','dark/'].map(sub=>{
      const rel=dir+sub+file;
      assert.ok(index.includes('('+rel+')'), rel);
      const png=read(rel);
      assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
      assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],
        file==='query-toolbar-default.png'?[1392,72]:[1440,900]);
      return png;
    });
    assert.ok(!light.equals(dark),file);
  }
  assert.ok(!files.some(n=>/^(module-switcher|shell-)/.test(n)));
});

test('procurement drawer uses header actions without a footer', () => {
  const {procurement}=JSON.parse(html.match(/^const sources=(.*);$/m)[1]);
  const detail=procurement.slice(procurement.indexOf('function openDetail('),procurement.indexOf('drawer.showModal()'));
  assert.match(detail,/drawer-header.*detail-actions/);
  assert.match(detail,/detail-more/);
  assert.doesNotMatch(detail,/<footer|drawer-footer/);
  assert.ok(index.includes('(../components/03-application-module/application-detail-drawer/application-detail-drawer.md#业务操作示例)'));
});
