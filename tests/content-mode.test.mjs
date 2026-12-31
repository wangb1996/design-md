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
test('普通页面默认五种，分栏结果集默认四种，单记录支持详情且禁止递归',async()=>{
 const layout=await moduleDoc('page-layout-container');
 for(const word of ['分栏右侧记录详情','不把 DETAIL 加入模式菜单','默认开放全部五种','pageMode = SPLIT','splitState.dataPresentation','禁止再次分栏','LIST / CARD / BOARD / CALENDAR'])assert.ok(layout.includes(word),word);
 for(const file of ['GENERATIVE-SPEC.md','00-应用UI框架总纲.md','03-页面布局/03-分栏布局/分栏布局.md','05-页面类型/02-台账/台账.md','05-页面类型/03-管理页面/管理页面.md','06-基础通用规范/02-页面生成前置询问/页面生成前置询问.md','06-基础通用规范/04-验收与治理/验收与治理.md']){
  const doc=await read(file);
  assert.ok(doc.includes('默认五种页面模式')&&doc.includes('分栏右侧为结果集时默认四种呈现')&&doc.includes('单条记录驱动右侧详情正文'),file);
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

test('查询栏左侧筛选，右侧搜索、排序、模式和设置',async()=>{
 const doc=await moduleDoc('query-toolbar');
 assert.match(doc,/查询摘要和独立刷新按钮默认隐藏.*分别由用户明确要求才展示/);
 assert.match(doc,/连同相邻分隔线.*占位移除/);
 assert.match(doc,/657:12771.*544:3503.*657:13072/);
 assert.match(doc,/39:1907.*39:1944/);
 assert.match(doc,/排序入口固定显示「排序」.*可访问名称同为「排序」/);
 assert.match(doc,/39:2626.*39:2414.*657:12693.*657:12694.*70:2661.*70:2662/);
 assert.doesNotMatch(doc,/39:2323|639:12600|筛选项前|Sort → Quick Filters/);
 for(const name of ['GENERATIVE-SPEC.md','README.md','00-应用UI框架总纲.md','05-页面类型/02-台账/台账.md']){
  const text=await read(name);
  assert.match(text,/\[Context Summary → Divider\] → 全部已选 Quick Filters[\s\S]{0,130}Search → Sort/);
  assert.doesNotMatch(text,/Divider → Sort|筛选项前/);
 }
});
test('二级导航以完整导航中的实例和底线为准',async()=>{
 const doc=await moduleDoc('secondary-navigation');
 for(const token of ['24:166','24:216','19:234','36px','8px','3px','0.5px','单模块保留图标','application-secondary-navigation/source.png'])assert.ok(doc.includes(token),token);
 assert.doesNotMatch(doc,/16px item gap|2px bottom indicator/);
 for(const name of ['query-toolbar','secondary-navigation']){
  const image=await readFile(new URL('../references/visual-assets/application-module/application-'+name+'/source.png',import.meta.url));
  assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],name==='query-toolbar'?[1876,108]:[1920,48]);
 }
});
test('拖动按宿主配置边缘和范围，不改变提示及更多筛选',async()=>{
 const handle=await read('components/02-application-atomic/application-split-resize-handle/application-split-resize-handle.md');
 for(const node of ['631:12577','631:12581','631:12585','631:12589','631:12596'])assert.ok(handle.includes(node));
 assert.match(await moduleDoc('detail-drawer'),/960–1280px 连续调节/);
 assert.match(await read('components/01-foundation/foundation-dialog/foundation-dialog.md'),/680–1280px.*188:687.*435:2401.*不加手柄/);
 const sidebar=await read('components/03-application-module/global-sidebar/global-sidebar.md');
 assert.match(sidebar,/52px、260px 两档/);
 assert.match(sidebar,/24-1070.*52 [|] 40 × 40 [|] 52 × 48 [|] 112 [|] 46 至 58 [|] 52/);
 assert.match(sidebar,/x=6 到 x=46，范围为 40×40px/);
});
test('逐页组件数与清单一致，保留缺省反馈语义',async()=>{
 const index=await read('components/README.md');
 const rows=[...index.split('## 组件库复核')[1].split('**已确认的限制')[0].matchAll(/^\| [^|]+ \| [*]*(\d+) \/ (\d+)/gm)];
 assert.equal(rows.length,11);
 for(const [i,total] of [[1,47],[2,314]])assert.equal(rows.reduce((n,r)=>n+Number(r[i]),0),total);
 const empty=await read('components/01-foundation/foundation-empty/foundation-empty.md');
 assert.match(empty,/01 暂无数据、02 搜索无结果.*10 无访问权限.*12 系统维护/);
});
