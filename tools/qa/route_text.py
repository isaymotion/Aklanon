import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844})
    for r in sys.argv[1:]:
        pg.goto('http://localhost:8123/'+r); pg.wait_for_timeout(700)
        print('=====',r); print(pg.inner_text('main')[:700] if pg.query_selector('main') else pg.inner_text('body')[:700])
    b.close()
