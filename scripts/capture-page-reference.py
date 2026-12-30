"""Capture the local reference in Chromium with the gallery UI hidden. Playwright 1.60."""
from pathlib import Path
import argparse
import json
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]/'references/visual-assets/standards-showcase'
# Scene, filename, expected visible state.
SCENES={
 'list': ('ledger-list','#ledger-table'),
 'split': ('ledger-split','#locator'),
 'card': ('ledger-card','.card-grid .device-card'),
 'board': ('ledger-board','.board .lane'),
 'calendar': ('ledger-calendar','.calendar .event'),
 'split-card': ('split-card','.split-right .card-grid'),
 'split-board': ('split-board','.split-right .board'),
 'split-calendar': ('split-calendar','.split-right .calendar'),
 'query': ('query-toolbar-selected-filters-dropdown','#dropdown-menu'),
 'simple': ('query-toolbar-without-tabs','.toolbar-row'),
 'quick': ('query-quick-settings','#query-panel[open] .pref-row'),
 'columns': ('query-column-settings','#query-panel[open] .pref-row'),
 'filter': ('query-toolbar-more-filters','#query-panel[open]'),
 'selected': ('ledger-selected','.selection-bar'),
 'empty': ('ledger-empty','.empty'),
 'create': ('form-create','#editor[open]'),
 'detail': ('ledger-detail-drawer','#detail[open] .process-node'),
 'review': ('approval-actions','#detail[open] .drawer-header #approve'),
 'record-pane': ('record-pane','#workspace[data-split-layout=record] .record-main'),
 'record-page': ('record-page','#canvas[data-page-type=DETAIL] #record-back'),
 'report': ('report','#result-panel tfoot'),
 'report-detail': ('report-detail','#detail[open] .detail-table'),
 'system-settings': ('system-settings','#settings-form'),
 'settings-pending': ('system-settings-pending','#query-panel[open] #stay'),
 'settings': ('secondary-navigation-settings-drawer','#navigation-settings-panel'),
 'profile': ('user-profile','#account-card:not([hidden])'),
 'workbench': ('workbench-default','.workbench-metrics'),
 'pending': ('workbench-pending','.breadcrumb')
}


def capture(src,dest):
    errors=[]
    dest.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        p=b.new_page(offline=True,viewport={'width':1440,'height':900},device_scale_factor=1)
        p.set_default_timeout(4000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
        p.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:','https:')) else None)
        for theme in ('light','dark'):
            target=dest if theme=='light' else dest/'dark'
            target.mkdir(exist_ok=True)
            for key,(filename,sel) in SCENES.items():
                print(theme,key,flush=True)
                p.goto(src.as_uri()+'?bare=1&theme='+theme+'#'+key)
                f=p.frame_locator('iframe')
                f.locator(f'html[data-scene="{key}"][data-theme="{theme}"]').wait_for(state='attached')
                f.locator(sel).first.wait_for()
                assert f.locator('.secondary-nav .module-slot').evaluate('''el=>{
                    const s=getComputedStyle(el.querySelector('span'));
                    return el.offsetWidth===168 && el.offsetHeight===48 &&
                      s.fontSize==='14px' && s.lineHeight==='20px' && s.fontWeight==='600';
                }'''),key
                assert f.locator('.secondary-nav #nav-settings').evaluate('el=>el.offsetWidth===32 && el.offsetHeight===32'),key
                current=f.locator('.pagination .page-btn[aria-current=page]')
                if current.count():
                    ink='rgb(0, 99, 200)' if theme=='light' else 'rgb(84, 171, 255)'
                    assert current.evaluate('''(el, ink)=>{
                        const s=getComputedStyle(el);
                        const ref=document.createElement('div');
                        ref.style.backgroundColor='color-mix(in srgb,'+ink+' 15%,transparent)';
                        document.body.append(ref);
                        const fill=getComputedStyle(ref).backgroundColor;
                        ref.remove();
                        return s.fontWeight==='400' && s.color===ink && s.backgroundColor===fill &&
                          s.boxShadow===ink+' 0px 0px 0px 1px inset';
                    }''',ink),key
                if key in ('detail','review'):
                    assert f.locator('#detail footer, #detail .drawer-footer').count()==0
                    if key=='review':
                        assert f.locator('#detail .drawer-header button:visible').evaluate_all(
                            'nodes=>nodes.map(n=>n.id)')==['approve','return','close-detail']
                assert not f.locator('.toolbar-left .summary-chip,.toolbar-left>.divider,#pending-refresh,#query-refresh').count(),key
                sort=f.locator('#sort')
                if sort.count():
                    assert sort.text_content().strip()=='排序' and sort.get_attribute('aria-label')=='排序',key
                    assert sort.get_attribute('title'),key
                if key in ('filter','quick','columns'):
                    panel=f.locator('#query-panel')
                    anchor=f.locator('#column-settings' if key=='columns' else '#more-filters').bounding_box()
                    box=panel.bounding_box()
                    assert panel.get_attribute('aria-modal')=='false' and not panel.evaluate("n=>n.matches(':modal')")
                    left=anchor['x']+(anchor['width']-box['width'] if key=='columns' else 0)
                    assert abs(box['x']-left)<1 and abs(box['y']-anchor['y']-anchor['height']-4)<1
                if key in ('quick','columns'):
                    assert f.locator('.pref-row .handle[draggable=true]').count() > 1
                if key in ('system-settings','settings-pending'):
                    assert not f.locator('.context,.split-title').count()
                    assert f.locator('#locator').bounding_box()['width']==360
                    assert f.locator('#cfg-thousands').get_attribute('aria-checked')=='true'
                    assert f.locator('#save').is_disabled()==(key=='system-settings')
                if key in ('record-pane','record-page'):
                    assert f.locator('.line-table tbody tr').count()==4
                    main=f.locator('.record-main').bounding_box()
                    aside=f.locator('.process-section').bounding_box()
                    assert aside['width']==360 and abs(main['y']-aside['y'])<1 and abs(main['height']-aside['height'])<1
                    if key=='record-page':
                        assert f.locator('.record-context .detail-actions button:visible').all_text_contents()==['审核通过','退回修改']
                    assert not f.locator('#right-view,#detail[open],#ledger-table').count()
                    assert f.locator('#workspace').count()==(1 if key=='record-pane' else 0)
                if key in ('report','report-detail'):
                    head = f.locator('#result-panel thead')
                    assert head.evaluate('h => [...h.rows].map(r=>r.offsetHeight)') == [44,44]
                    assert head.locator('th[rowspan]').evaluate('c=>c.offsetHeight') == 88
                    assert f.locator('#result-panel tbody tr').count()==10
                    assert f.locator('#result-panel tfoot [data-metric=count]').inner_text()=='48'
                    assert f.locator('#detail[open] tbody tr').count()==(3 if key=='report-detail' else 0)
                if key=='pending':
                    assert f.locator('.context .update').count()==1
                if key=='selected':
                    assert f.locator('#selection-count').inner_text()=='2'
                frame=p.frames[1]
                frame.evaluate("async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}")
                assert frame.evaluate('innerWidth===1440 && innerHeight===900 && document.documentElement.scrollWidth===1440')
                assert not errors,errors
                p.screenshot(path=target/(filename+'.png'),animations='disabled')
                if key=='list':
                    f.locator('.toolbar').screenshot(path=target/'query-toolbar-default.png')
        print(json.dumps(dict(scenes=len(SCENES),chromium=b.version,errors=errors)))
        b.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--html',type=Path,default=ROOT/'index.html')
    parser.add_argument('--out',type=Path,default=ROOT)
    args=parser.parse_args()
    capture(args.html.resolve(),args.out.resolve())
