import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
const root = fileURLToPath(new URL('../',import.meta.url));
const read = file => readFileSync(join(root,file),'utf8');
const {domains} = JSON.parse(read('domains/index.json'));
const dashboard = domains['data-visualization'];

test('五个领域的规范和工作流逐一对应，未建设领域不提供合同',()=>{
  assert.deepEqual(Object.keys(domains).sort(),['data-visualization','marketing-visual','mini-program','mobile-app','pc-saas']);
  for(const [id,meta] of Object.entries(domains)){
    assert.equal(meta.entry,'domains/'+id+'/README.md');
    assert.equal(meta.workflow,'04-workflows/'+id+'/README.md');
    const page=read(meta.entry);
    assert.ok(page.includes('04-workflows/'+id));
    assert.ok(read('README.md').includes('domains/'+id));
    if(!['pc-saas','data-visualization'].includes(id)){
      assert.equal(meta.status,'reserved');
      assert.equal(meta.contract??meta.sources,undefined);
      assert.match(page,/预留/);
    }
  }
  assert.match(read(domains['pc-saas'].contract),/适用范围为 PC SaaS/);
});

test('大屏确认记录与设计观测保持分离，专项文件和本地链接可读',()=>{
  const dir=dirname(dashboard.entry);
  assert.match(dashboard.evidence_commit,/^[a-f0-9]{40}$/);
  assert.equal(new Set(dashboard.sources).size,6);
  const json=prefix=>JSON.parse(read(join(dir,dashboard.sources.find(n=>n.startsWith(prefix)))));
  const {rules}=json('candidates-');
  assert.equal(new Set(rules.map(r=>r.id)).size,rules.length);
  const approved=rules.filter(r=>r.status==='confirmed');
  assert.equal(approved.length,7);
  for(const r of approved)assert.ok(r.decision?.reference&&r.decision?.quote&&r.scope);
  for(const prefix of ['token-observations-','component-index-']){
    const data=json(prefix);
    assert.ok(data.observations.length&&data.observations.every(x=>x.status==='observed'));
  }
  for(const path of [...Object.values(domains).map(d=>d.entry),...dashboard.sources.map(n=>join(dir,n))]){
    const text=read(path);
    if(!path.endsWith('.md'))continue;
    for(const [,dest] of text.matchAll(/\]\(([^)]+)\)/g)){
      if(dest.startsWith('https://')||dest.startsWith('#'))continue;
      const file=resolve(root,dirname(path),decodeURIComponent(dest.split('#')[0]));
      assert.ok(file.startsWith(root)&&existsSync(file),path+' '+dest);
    }
  }
});
