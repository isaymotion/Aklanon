from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1280):
        pg=b.new_page(viewport={'width':w,'height':900}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('http://localhost:8123/#/numbers'); pg.wait_for_timeout(600)
        if w==390: pg.screenshot(path='/tmp/numbers-learn.png')
        for tab,modes in (('quiz',['read','reverse','listen']),('clinic',[None])):
            for m in modes:
                pg.goto('http://localhost:8123/#/numbers?tab='+tab); pg.reload(); pg.wait_for_timeout(500)
                if m and pg.locator('[data-mode="%s"]'%m).count(): pg.click('[data-mode="%s"]'%m)
                elif m: print('no mode',m); continue
                if w==390 and m in ('read',None) : pg.screenshot(path='/tmp/numbers-%s.png'%tab)
                for i in range(10):
                    pg.locator('#numq .opt, #numcq .opt').first.click()
                    pg.click('[data-act=next]')
                txt=pg.inner_text('#numbody')
                st=pg.evaluate('JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/magistorya|usap|akl/i.test(k))||"{}")||"{}")')
                print(w,tab,m,'/ 10' in txt or 'Try again' in txt, json.dumps((st.get('done') or {}).get('numbers')))
        print(w,'errs',errs)
    b.close()
