import sys
from playwright.sync_api import sync_playwright
FIX = len(sys.argv) > 1 and sys.argv[1] == 'fix'
B = 'http://localhost:8123/'
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 390, 'height': 844})
    if FIX: ctx.add_init_script(path=__import__('os').path.join(__import__('os').path.dirname(__file__),'fixture.js'))
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts.g' not in m.text else None)
    pg.goto(B + '#/drills'); pg.wait_for_timeout(600)
    print('menu tiles:', pg.eval_on_selector_all('a.tile', 'e=>e.map(x=>x.getAttribute("href"))'))
    print('daily tags:', pg.evaluate('[...new Set(Array.from({length:30},()=>App.drillQs.daily().map(q=>q.sub.split(" · ")[0])).flat())]'))
    print('judge:', pg.evaluate('[App.drillTransformJudge("owa ako it kwarta",{to:"Owa ako it kwarta."}), App.drillTransformJudge("sino imaw",{to:"Sin-o imaw?"}), App.drillTransformJudge("mayad ayad",{to:"Mayad-ayad."}), App.drillTransformJudge("indi ako",{to:"Owa ako."})]'))
    # transform choose
    for mode in ['choose', 'type']:
        pg.goto(B + '#/drills/transform' + ('?mode=type' if mode == 'type' else '')); pg.wait_for_timeout(500)
        if not pg.locator('#dgo').count(): print('transform', mode, 'no start:', pg.inner_text('main')[:200]); continue
        print('types:', pg.eval_on_selector_all('#dset option', 'e=>e.map(x=>x.value)'))
        pg.click('#dgo')
        for n in range(10):
            pg.wait_for_timeout(120)
            tid = pg.get_attribute('#dbox [data-tid]', 'data-tid')
            to = pg.evaluate('(id)=>DRILL_TRANSFORM.find(x=>x.id===id).to', tid)
            if mode == 'choose':
                pg.locator("#dbox .opt").filter(has_text=__import__("re").compile("^"+__import__("re").escape(to)+"$")).first.click()
            else:
                pg.fill('#dbox input[data-in]', to.lower().replace('.', '').replace('-', '')); pg.keyboard.press('Enter')
            pg.wait_for_timeout(100); pg.click('#dbox [data-act=next]')
        print('transform', mode, pg.inner_text('#dbox')[:60].replace('\n', ' '))
    pg.goto(B + '#/drills/transform?type=past&mode=type'); pg.wait_for_timeout(400)
    print('query type sel:', pg.eval_on_selector('#dset', 'e=>e.value') if pg.locator('#dset').count() else None, pg.inner_text('#dbox') if False else '')
    # pairs
    pg.goto(B + '#/vocab/pairs?type=col'); pg.wait_for_timeout(400)
    if pg.locator('#vgo').count():
        print('pair opts:', pg.eval_on_selector_all('#vopt option', 'e=>e.map(x=>x.value+":"+x.selected)'))
        pg.click('#vgo'); right = 0
        for n in range(10):
            pg.wait_for_timeout(100)
            if not pg.locator('#vbox .opt').count(): break
            a = pg.inner_text('#vbox .card .tl').strip()
            bb = pg.evaluate('(a)=>WORD_PAIRS.find(x=>x.a===a && x.type==="col").b', a)
            pg.locator('#vbox .opt', has_text=bb).first.click(); pg.click('#vbox [data-act=next]')
        print('pairs', pg.inner_text('#vbox')[:60].replace('\n', ' '))
    else: print('pairs page:', pg.inner_text('main')[:150])
    # context
    pg.goto(B + '#/vocab/context'); pg.wait_for_timeout(400)
    print('ctx pool', pg.evaluate('App.vocabQs.contextPool().length'), pg.evaluate('App.vocabQs.contextPool().slice(0,4).map(x=>x.q+" | "+x.opts.join(","))'))
    if pg.locator('#vgo').count():
        pg.click('#vgo')
        for n in range(10):
            pg.wait_for_timeout(100)
            q = pg.inner_text('#vbox .card .tl').strip()
            w = pg.evaluate('(q)=>App.vocabQs.contextPool().find(x=>x.q===q).word.tl', q)
            pg.locator('#vbox .opt').filter(has_text=w).first.click(); pg.click('#vbox [data-act=next]')
        print('context', pg.inner_text('#vbox')[:60].replace('\n', ' '))
    pg.goto(B + '#/vocab'); pg.wait_for_timeout(300)
    print('vocab tiles:', pg.eval_on_selector_all('a.tile', 'e=>e.map(x=>x.getAttribute("href"))'))
    # gap set
    pg.goto(B + '#/drills/gap-tst'); pg.wait_for_timeout(300); print('gap-tst:', pg.inner_text('h1'))
    # unit
    pg.goto(B + '#/drills/unit'); pg.wait_for_timeout(300)
    units = pg.eval_on_selector_all('a.tile', 'e=>e.map(x=>x.getAttribute("href"))'); print('units:', units)
    pg.goto(B + units[0]); pg.wait_for_timeout(300); pg.click('#dgo')
    for n in range(20):
        pg.wait_for_timeout(80)
        if not pg.locator('#dbox .opt').count(): break
        pg.locator('#dbox .opt').first.click(); pg.click('#dbox [data-act=next]')
    print('unit:', pg.inner_text('#dbox')[:300].replace('\n', ' | '))
    print('scores:', pg.evaluate('App.state.done.drills'), pg.evaluate('App.state.done.vocab'))
    pg.goto(B + '#/drills/handout'); pg.wait_for_timeout(500)
    print('handout has test set:', 'test gap set' in pg.inner_text('main'))
    print('ERRORS', errs)
    b.close()
