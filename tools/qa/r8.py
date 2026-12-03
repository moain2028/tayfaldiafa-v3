import asyncio
from playwright.async_api import async_playwright
VIS = "(sel) => [...document.querySelectorAll(sel)].filter(e => !e.hidden && e.offsetParent !== null).length"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        pg.on('console', lambda m: errs.append(m.text[:150]) if m.type == 'error' else None)
        for path, sel in [('/tajhizat/', '.fgrid > .ct'), ('/diyafa/', '.fgrid > .ct'), ('/mashroobat/', '.fgrid > .ct'), ('/portfolio/', '.gal > .g'), ('/munasabat/', '.ocs > .oc')]:
            await pg.goto('http://localhost:4321' + path, wait_until='networkidle')
            total = await pg.evaluate(f"document.querySelectorAll('{sel}').length")
            first = await pg.evaluate(VIS, sel)
            btns = await pg.evaluate("[...document.querySelectorAll('.flt button')].map(b => b.textContent.trim().replace(/\\s+/g,' '))")
            await pg.click('.flt button:nth-child(2)')
            cat = await pg.evaluate(VIS, sel)
            forv = await pg.evaluate("[...document.querySelectorAll('[data-for]')].filter(e => !e.hidden).map(e => e.textContent.trim().slice(0,40))")
            url = pg.url
            await pg.click('.flt button:nth-child(1)')
            morevis = await pg.evaluate("(() => { const m = document.querySelector('[data-more]'); return m ? !m.parentElement.hidden : null })()")
            if morevis: await pg.click('[data-more]')
            allv = await pg.evaluate(VIS, sel)
            print(f"{path}: total={total} firstVisit={first} cat2={cat} afterMore={allv} url={url.split('4321')[1]} for={forv}")
            print('   buttons:', btns)
        await pg.goto('http://localhost:4321/tajhizat/?c=khiyam', wait_until='networkidle')
        print('?c=khiyam visible:', await pg.evaluate(VIS, '.fgrid > .ct'), await pg.evaluate("document.querySelector('.flt [aria-pressed=true]').textContent.trim()"))
        await pg.goto('http://localhost:4321/', wait_until='networkidle')
        print('nav:', await pg.evaluate("[...document.querySelectorAll('.nav .link')].map(a => a.textContent.trim())"))
        await pg.click('[data-menu-open]'); await pg.wait_for_timeout(600)
        print('sheet:', await pg.evaluate("document.querySelector('#site-menu').innerText.replace(/\\s+/g,' ').slice(0,300)"))
        await pg.screenshot(path='/tmp/shots/r8-sheet.png')
        await pg.keyboard.press('Escape')
        await pg.goto('http://localhost:4321/tajhizat/', wait_until='networkidle')
        await pg.evaluate("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))")
        await pg.screenshot(path='/tmp/shots/r8-taj.png', full_page=True)
        await pg.goto('http://localhost:4321/diyafa/', wait_until='networkidle')
        await pg.evaluate("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))")
        await pg.screenshot(path='/tmp/shots/r8-svc.png', full_page=True)
        print('errors:', errs)
        await b.close()
asyncio.run(main())
