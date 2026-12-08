import sys
from playwright.sync_api import sync_playwright
LID = sys.argv[1] if len(sys.argv) > 1 else 'sounds'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(accept_downloads=True)
    pg.goto('http://localhost:8123/#/lessons/handout?id='+LID); pg.wait_for_timeout(1500)
    btn=pg.locator('text=/Download PDF/i').first
    with pg.expect_download() as d: btn.click()
    d.value.save_as('/tmp/'+LID+'.pdf'); b.close()
