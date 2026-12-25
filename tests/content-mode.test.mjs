import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = name => readFile(new URL('../'+name,import.meta.url),'utf8');
const moduleDoc = name => read('components/03-application-module/application-'+name+'/application-'+name+'.md');
const variants = [['SPLIT',3434],['LIST',3437],['CARD',5118],['BOARD',8349],['CALENDAR',9352]];
test('内容模式五个变体与切换预览对应实际插槽和参考图',async()=>{
 const doc=await moduleDoc('page-layout-container');
 for(const [key,id] of [...variants,['预览',6346]]){
  assert.ok(doc.includes('584:'+id) && doc.includes('584-'+id+'.png'),key);
  const png=await readFile(new URL('../references/visual-assets/application-module/application-page-layout-container/584-'+id+'.png',import.meta.url));
  assert.equal(png.readUInt32BE(16),1024);
  assert.equal(png.readUInt32BE(20),id===6346?576:480);
 }
 for(const s of ['内容区域#584:6','内容区域2#584:9','584:2987','584:9226','584:6349','1920×900','462×182','44px','124px','10px','16px','78px','唯一入口'])assert.ok(doc.includes(s),s);
});
test('生成与验收、台账、五种布局、嵌套组件使用同一内容模式入口',async()=>{
 for(const path of ['GENERATIVE-SPEC.md','06-基础通用规范/04-验收与治理/验收与治理.md','05-页面类型/02-台账/台账.md',...['列表','卡片','分栏','看板','日历'].map((x,i)=>'03-页面布局/0'+(i+1)+'-'+x+'布局/'+x+'布局.md')]){
  const doc=await read(path);
  assert.ok(doc.includes('584:3436') && doc.includes('#内容模式与切换预览'),path);
 }
 for(const name of ['query-toolbar','data-display','metric-strip','record-list','split-list-sidebar']){
  assert.ok((await moduleDoc(name)).includes('#内容模式与切换预览'),name);
 }
});
test('普通页面默认五种，分栏右侧默认四种并禁止递归',async()=>{
 const layout=await moduleDoc('page-layout-container');
 for(const word of ['默认开放全部五种','pageMode = SPLIT','splitState.dataPresentation','禁止再次分栏','LIST / CARD / BOARD / CALENDAR'])assert.ok(layout.includes(word),word);
 for(const file of ['GENERATIVE-SPEC.md','00-应用UI框架总纲.md','03-页面布局/03-分栏布局/分栏布局.md','05-页面类型/02-台账/台账.md','05-页面类型/03-管理页面/管理页面.md','06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md','06-基础通用规范/04-验收与治理/验收与治理.md']){
  const doc=await read(file);
  assert.ok(doc.includes('默认五种页面模式')&&doc.includes('右侧四种呈现'),file);
  assert.doesNotMatch(doc,/Locator Search-Control Row|才额外开放/);
 }
});
test('分栏右侧内容标题与数据更新区分开装配',async()=>{
 const layout=await moduleDoc('page-layout-container');
 for(const token of ['607:12369','584:3213','20px','24px','600','设置页','常规列表','数据更新'])assert.ok(layout.includes(token),token);
 for(const doc of [await moduleDoc('page-header'),await read('GENERATIVE-SPEC.md'),await read('03-页面布局/03-分栏布局/分栏布局.md'),await read('05-页面类型/02-台账/台账.md'),await read('06-基础通用规范/04-验收与治理/验收与治理.md')]){
  assert.ok(doc.includes('#分栏标题与数据更新'));
 }
});
test('GAP 分栏内容区域 584:3213 使用统一的四边内边距',async()=>{
 const layout=await moduleDoc('page-layout-container');
 assert.match(layout,/584:3213[^\n]*四边内边距[^\n]*12px/);
 assert.match(layout,/12、36、114px/);
 assert.doesNotMatch(layout,/顶距 0|纵坐标 0、24、102px/);
});
