"""Create the standalone PC reference from five synthetic HTML exports."""
import argparse
import hashlib
import json
from pathlib import Path
import re

DEST = Path(__file__).resolve().parents[1]/'references/visual-assets/standards-showcase/index.html'
SCENES = {
    '台账与呈现': [('list','列表'),('split','分栏'),('card','卡片'),('board','看板'),('calendar','日历'),
               ('split-card','分栏 · 卡片'),('split-board','分栏 · 看板'),('split-calendar','分栏 · 日历')],
    '查询与操作': [('query','条件反馈与下拉'),('simple','无业务视图'),('filter','更多筛选'),('quick','自定义筛选项'),('columns','列设置'),
                 ('selected','勾选与批量操作'),('empty','查询无结果')],
    '表单与详情': [('create','新建表单'),('detail','详情与流程记录'),('review','审批操作')],
    '记录详情': [('record-pane','分栏 · 记录详情'),('record-page','独立详情页')],
    '汇总报表': [('report','销售回款汇总'),('report-detail','报表明细下钻')],
    '系统设置': [('system-settings','系统设置'),('settings-pending','未保存切换保护')],
    '导航与工作台': [('settings','二级导航设置'),('profile','用户资料'),('workbench','工作台'),('pending','二级页与面包屑')]
}
# The frame has a unique origin, no network and no access to browser storage.
BOOT = r"""
const refMemory = new Map();
const demoStore = {
 getItem:k=>refMemory.get(k)??null,
 setItem:(k,v)=>refMemory.set(k,String(v)),
 removeItem:k=>refMemory.delete(k)
};
"""
OPEN = r"""
;(()=>{
 const scene='__SCENE__';
 const click=sel=>{const el=document.querySelector(sel);if(!el)throw Error('场景入口缺失 '+sel);el.click()};
 const choose=(id,v)=>{click('#'+id);click('[data-option="'+v+'"]')};
 document.documentElement.dataset.theme=refTheme;
 if(scene.startsWith('split')){
   choose('page-mode','SPLIT');
   if(scene.includes('-'))choose('right-view',scene.split('-')[1].toUpperCase());
 }else if(['card','board','calendar'].includes(scene))choose('page-mode',scene.toUpperCase());
 else if(scene==='pending')click('#all-pending');
 else if(scene==='detail'||scene==='review'){
   if(scene==='review')choose('role','manager');
   click(scene==='review'?'#view-ledger-CG-1025':'#view-ledger-CG-1023');
 }else if(scene==='create')click('#create');
 else if(scene==='filter')click('#more-filters');
 else if(scene==='quick')click('#quick-settings');
 else if(scene==='columns')click('#column-settings');
 else if(scene==='profile')click('#account-trigger');
 else if(scene==='record-page'){choose('role','reviewer');click('#open-record');}
 else if(scene==='report-detail')click('#drill-0');
 else if(scene==='settings-pending'){
   const input=document.getElementById('cfg-short_name');
   input.value='云川科技集团';input.dispatchEvent(new Event('input',{bubbles:true}));click('#section-notifications');
 }
 else if(scene==='settings')click('#nav-settings');
 else if(scene==='selected'){click('#select-CG-1025');click('#select-CG-1024')}
 else if(scene==='query'){choose('status','review');click('#category')}
 else if(scene==='empty'){
   const field=document.getElementById('request-search');
   field.value='未匹配的申请';field.dispatchEvent(new Event('input',{bubbles:true}));click('#request-search-submit');
 }
 document.documentElement.dataset.scene=scene;
 window.addEventListener('message',e=>{
   if(e.source!==parent||!['dark','light'].includes(e.data))return;
   const mode=document.documentElement.dataset.theme;
   if(mode!==e.data){
     document.documentElement.dataset.theme=e.data;
     const btn=document.getElementById('theme');
     if(btn){btn.innerHTML=ico(e.data==='dark'?'sun':'moon');btn.title=e.data==='dark'?'切换浅色':'切换深色';btn.setAttribute('aria-label',btn.title)}
   }
 });
 new MutationObserver(()=>parent.postMessage(document.documentElement.dataset.theme,'*'))
   .observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
"""
PAGE = r"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; frame-src 'self' about:; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; form-action 'none'; base-uri 'none'">
<title>GAP · PC SaaS 页面参考</title>
<style>
*{box-sizing:border-box}body{margin:0;height:100dvh;display:flex;flex-direction:column;font:14px/20px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;background:#f5f5f3;color:#fcfcff}
header,nav,.tools,.pair{display:flex;align-items:center;gap:8px}header{background:#21232a;padding:10px 16px;flex-wrap:wrap;gap:12px}
strong{font-size:15px;font-weight:600;margin-right:8px}b{font:700 14px/20px Arial;letter-spacing:1px;color:#a8ceff;border-right:1px solid #585b65;padding-right:12px}
select,button,a{font:inherit;border:0;display:inline-flex;align-items:center;justify-content:center;padding:0 12px;min-height:32px;cursor:pointer;border-radius:9px;color:inherit;background:#353841;text-decoration:none;white-space:nowrap}
select{width:184px;color:#161a21;background:#fff;font-weight:500}button:hover,a:hover{background:#4b5160}button:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid #84bfff;outline-offset:2px}
.tools{margin-left:auto}.tools small{color:#c2c5d0;margin-right:6px}.pair{gap:2px}.pair button{font-size:22px;width:32px}
iframe{flex:1;width:100%;border:0;min-height:0}header[hidden]{display:none}
@media(max-width:950px){.tools small{display:none}header{padding:8px;gap:6px}strong{font-size:14px;margin:0}nav,.tools{gap:4px}}
@media(max-width:740px){b,strong{display:none}select{width:152px}}
</style></head>
<body>
<header><b>GAP</b><strong>页面参考</strong>
<nav aria-label="场景"><select id="scenes" aria-label="选择参考场景"></select>
<div class="pair"><button id="prev" aria-label="上一个场景">‹</button><button id="next" aria-label="下一个场景">›</button></div></nav>
<div class="tools"><small>虚构数据 · 重置或切换场景将清空改动</small>
<button id="reset">重置</button><button id="theme">深色</button><a id="bare" target="_blank" rel="noopener">仅看页面 ↗</a></div></header>
<iframe title="PC SaaS 交互示例" sandbox="allow-scripts"></iframe>
<script>
const groups=__GROUPS__;
const sources=__SOURCES__;
const qs=new URLSearchParams(location.search), select=document.querySelector('select'), frame=document.querySelector('iframe');
let tone=qs.get('theme')==='dark'?'dark':'light';
document.querySelector('header').hidden=qs.get('bare')==='1';
for(const [group,items] of Object.entries(groups)){
 const g=document.createElement('optgroup');g.label=group;
 for(const [value,name] of items)g.append(new Option(name,value));select.append(g);
}
function update(){
 document.querySelector('#theme').textContent=tone==='light'?'深色':'浅色';
 document.querySelector('#bare').href='?bare=1&theme='+tone+'#'+select.value;
}
function openScene(){
 select.value=location.hash.slice(1);
 if(select.selectedIndex<0)select.selectedIndex=0;
 const scene=select.value;
 const src=['record-pane','record-page'].includes(scene)?sources.record:['report','report-detail'].includes(scene)?sources.report:['system-settings','settings-pending'].includes(scene)?sources.system:['workbench','pending','simple'].includes(scene)?sources.maintenance:sources.procurement;
 frame.srcdoc=src.replace('__SCENE__',scene).replace('__THEME__',tone);
 document.title=select.selectedOptions[0].text+' · GAP 页面参考';update();
}
function step(n){location.hash=select.options[(select.selectedIndex+n+select.length)%select.length].value}
window.onhashchange=openScene;select.onchange=()=>location.hash=select.value;
document.querySelector('#prev').onclick=()=>step(-1);
document.querySelector('#next').onclick=()=>step(1);
document.querySelector('#reset').onclick=openScene;
document.querySelector('#theme').onclick=()=>{tone=tone==='dark'?'light':'dark';frame.contentWindow.postMessage(tone,'*');update()};
window.addEventListener('message',e=>{if(e.source===frame.contentWindow&&['light','dark'].includes(e.data)){tone=e.data;update()}});
openScene();
</script></body></html>
"""


def attach_panels(text, controls):
    """Use the same UI module as the generator without modifying the synthetic inputs."""
    js=(controls/'panel.js').read_text(encoding='utf8')
    css=(controls/'panel.css').read_text(encoding='utf8')+'\n'+(controls/'pagination.css').read_text(encoding='utf8')
    # The gallery's two legacy inputs keep their fixtures, but share current theme colors.
    shell=(controls/'shell.css').read_text(encoding='utf8')
    tokens=re.findall(r'--primary:#[0-9a-f]{6};--hoverblue:#[0-9a-f]{6};--pressblue:#[0-9a-f]{6};',shell)
    if len(tokens)!=2:
        raise ValueError('核对生成器浅深主色')
    text=re.sub(r'--primary:#[0-9a-f]{6};--hoverblue:#[0-9a-f]{6};--pressblue:#[0-9a-f]{6};',tokens[0],text)
    text=text.replace('color-scheme:dark;', 'color-scheme:dark;'+tokens[1])
    text=re.sub(r'#(?:006fe0|409bfa|1d85ee)', 'var(--primary)',text)
    for alpha in (6,15):
        for rgb in ('0,113,227','29,133,238'):
            replacement='color-mix(in srgb,var(--primary) '+str(alpha)+'%,transparent)'
            text=text.replace(f'rgba({rgb},.{alpha:02d})',replacement)
            text=text.replace('rgb('+rgb.replace(',',' ')+f' / {alpha}%)',replacement)
    css+='''
    :root,[data-theme=dark] {--action-ink:var(--primary);--accenttext:var(--primary)}
    .brand i {background:var(--card)}
    .metric-card.highlight,.metric-card.highlight :is(.metric-label,.metric-meta,.metric-unit,.icon),
    .btn.primary,#query-panel .primary,.date-nums button[aria-pressed=true] {color:var(--card)}
    [data-theme] :is(.metric-card.highlight,.btn.primary,#query-panel .primary) {background:var(--primary);border-color:var(--primary)}
    [data-theme] :is(.btn.primary,#query-panel .primary):hover {background:var(--hoverblue)}
    [data-theme] :is(.btn.primary,#query-panel .primary):active {background:var(--pressblue)}
    '''
    # Legacy contrast overrides compete with current-page typography and ink.
    text,n=re.subn(r'(?m)^(?:  \[data-theme=dark\] )?\.pagination \.page-btn\[aria-current=page\][^{]+\{[^}]*\}\n','',text)
    if n!=2:
        raise ValueError('核对归档样例分页当前页样式')
    text=text.replace(':is(.btn,.dropdown,.page-btn):active:not(',':is(.btn,.dropdown):active:not(')
    if re.search(r'</script|</style|https?://|/Users/|fetch\(|XMLHttpRequest',js+css,re.I):
        raise ValueError('复核交互参考离线模块')
    changes=[
        ("'排序规则'", "'排序'"),
        ("'排序方式','sort'", "'排序','sort'"),
        ('aria-label="${E(label)}：${E(display)}"', '''aria-label="${E(kind==='sort'?label:label+'：'+display)}"'''),
        ('</style>',css+'\n</style>'),
        ('class="pref-row"><label>', 'class="pref-row" draggable="true" data-pref-key="${k}">${prefHandle(k,name)}<label>'),
        ('queryPanel.showModal();','presentQueryPanel();'),
        ('function dismissPanel(){','function dismissPanel(restore=true){releaseQueryPanel();'),
        ("  focusKey(id);\n}\nfunction applyPanel", "  if(restore)focusKey(id);\n}\nfunction applyPanel"),
        ("if(e.key!=='Tab'||menu)return;", "if(isFilterPanel()||e.key!=='Tab'||menu)return;"),
        ("order:[...new Set([...prefs[type],...all])]", "order:prefs[type+'Order']?.slice()||[...new Set([...prefs[type],...all])]"),
        ("prefs[type]=order.filter", "prefs[type+'Order']=order.slice();prefs[type]=order.filter")
    ]
    for old,new in changes:
        if text.count(old)!=1:
            raise ValueError('核对参考页面控件 '+old[:55])
        text=text.replace(old,new)
    return text.replace('</script>',js+'\n</script>')


def prepare(path, sample, controls):
    text=path.read_text(encoding='utf8')
    if text.count('<script>')!=1 or text.count('</script>')!=1 or re.search(
            r'https://|/Users/|fetch\(|XMLHttpRequest|document\.cookie|window\.open\(',text):
        raise ValueError('请先复核离线来源 '+str(path))
    if sample in ('system','report','record'):
        if sample=='record':
            if '"splitContent":"record"' not in text or '"detailView":"page"' not in text or '"page":"采购台账"' not in text:
                raise ValueError('请使用已核对的采购详情虚构样例')
        elif sample=='report':
            if '"template":"report"' not in text or 'id="report-tab"' not in text or '"page":"销售回款汇总表"' not in text:
                raise ValueError('请使用已核对的销售回款虚构样例')
            # The gallery is sandboxed. CSV download belongs to the standalone sample.
            text=text.replace('    a.click();', "    return toast('请在独立报表中导出 CSV');")
        elif '"template":"settings"' not in text or 'id="settings-form"' not in text:
            raise ValueError('请使用已核对的系统设置虚构样例')
        text=text.replace('localStorage','demoStore')
        text=text.replace('<script>',"<script>\nconst refTheme='__THEME__';\n"+BOOT,1)
        text=text.replace('document.documentElement.dataset.theme = spec.theme;', 'document.documentElement.dataset.theme = refTheme;')
        return text.replace('</script>',OPEN+'</script>')
    # Update only the module label in gallery copies. Keep the archived inputs intact.
    text,n=re.subn(r'(\.secondary-nav \.module-slot\s*\{[^}]*?font:)500(?= 14px/20px)',r'\g<1>600',text)
    if n!=1:
        raise ValueError('核对归档样例的模块槽字重')
    # Both archived inputs predate the opt-in policy. Adapt only the gallery copy.
    text, count = re.subn(
        r'      <div class="summary-chip"[^>]*>.*?</div>\s*<i class="divider" aria-hidden="true"></i>\n',
        '', text, flags=re.S)
    if count != 1:
        raise ValueError('核对旧示例查询摘要、分隔线和筛选组')
    text=text.replace('${refreshButton()}', '')
    text=text.replace("params.get('theme')", "refTheme")
    text=text.replace('localStorage','demoStore').replace('history.replaceState','voidFunction')
    text=text.replace('<script>',"<script>'use strict';\nconst refTheme='__THEME__';const voidFunction=()=>{};\n"+BOOT,1)
    if sample=='maintenance':
        # Only embed the fixture fields read by the page, excluding task metadata.
        prefix,body=text.split('const CONTRACT=',1)
        data,n=json.JSONDecoder().raw_decode(body)
        fields={'fixture':['as_of','source_updated_at','status_labels','teams','records'],
                'role':['label','permissions'],'workbench':['metric_ids'],'ledger':['summary_metric_ids']}
        demo={k:{key:data[k][key] for key in keys} for k,keys in fields.items()}
        text=prefix+'const CONTRACT='+json.dumps(demo,ensure_ascii=False)+body[n:]
        text=text.replace("route:location.hash==='#ledger'?", "route:refScene==='simple'?")
        text=text.replace("const voidFunction=", "const refScene='__SCENE__';const voidFunction=")
        end=OPEN.replace("const scene='__SCENE__';","const scene=refScene;")
    else:
        text=text.replace('new Date()', "new Date(2026,11,28,9,0)")
        end=OPEN
    result=attach_panels(text,controls).replace('</script>',end+'</script>')
    if result.count('__SCENE__')!=1 or result.count('__THEME__')!=1:
        raise ValueError('检查场景初始化')
    return result


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('maintenance',type=Path)
    parser.add_argument('procurement',type=Path)
    parser.add_argument('--record',type=Path,required=True)
    parser.add_argument('--report',type=Path,required=True)
    parser.add_argument('--system',type=Path,required=True)
    parser.add_argument('--controls',type=Path,default=DEST.parents[4]/'gongzuoliu/03-skills/generation/pc-saas-generation/assets/ledger')
    args=parser.parse_args()
    controls=vars(args).pop('controls')
    sources={k:prepare(v,k,controls) for k,v in vars(args).items()}
    page=PAGE.replace('__GROUPS__',json.dumps(SCENES,ensure_ascii=False))
    page=page.replace('__SOURCES__',json.dumps(sources,ensure_ascii=False).replace('<','\\u003c'))
    DEST.write_text(page,encoding='utf8')
    for k,v in vars(args).items():
        print(k,hashlib.sha256(v.read_bytes()).hexdigest())
