import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mirror = path.join(root,'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md');
const roots = ['00-应用UI框架总纲.md','01-设计Token.md','02-应用外层框架','03-页面布局','04-集成模式','05-页面类型','06-基础通用规范','GENERATIVE-SPEC.md','README.md','components','references'];
const allowed = new Set(['.md','.png','.svg','.webp']);
async function collect(dir, relative='') {
  const rows=[];
  for (const ent of await readdir(dir, { withFileTypes:true })) {
    const rel=path.join(relative,ent.name);
    if (ent.isDirectory()) rows.push(...await collect(path.join(dir,ent.name),rel));
    else if (rel === path.join('references','visual-assets','standards-showcase','index.html') || allowed.has(path.extname(ent.name).toLowerCase())) rows.push(rel);
  }
  return rows;
}
test('published design-md plugin mirrors current root normative Markdown and images byte-for-byte',async()=>{
  const expected=[];
  for(const p of roots){
    const abs=path.join(root,p);
    const entries=await readdir(path.dirname(abs),{withFileTypes:true});
    const isDir=entries.some(x=>x.name===path.basename(p)&&x.isDirectory());
    if(isDir) expected.push(...(await collect(abs,p)));
    else if(allowed.has(path.extname(p).toLowerCase())) expected.push(p);
  }
  const actual=await collect(mirror);
  assert.deepEqual(actual.sort(),expected.sort(),'Run node scripts/sync-design-md-plugin.mjs after changing root specs');
  for(const rel of expected){
    const [src,copy]=await Promise.all([readFile(path.join(root,rel)),readFile(path.join(mirror,rel))]);
    assert.deepEqual(copy,src,'Plugin stale: '+rel);
  }
});
