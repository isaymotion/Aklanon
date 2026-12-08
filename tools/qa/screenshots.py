import sys
from playwright.sync_api import sync_playwright
ROUTES = [(r, 'shot%d' % i) for i, r in enumerate(sys.argv[1:] or ['#/numbers'])]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844})
    for r,f in ROUTES:
        pg.goto('http://localhost:8123/'+r); pg.wait_for_timeout(1200); pg.screenshot(path='/tmp/'+f+'.png')
    b.close()
