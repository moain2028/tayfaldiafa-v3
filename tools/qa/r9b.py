import asyncio
from playwright.async_api import async_playwright
B='http://localhost:4321'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844})
        for path in ['/tajhizat/','/mashroobat/','/portfolio/','/munasabat/']:
            await pg.goto(B+path, wait_until='networkidle')
            await pg.evaluate("(() => { const g=document.querySelector('[data-items]'); window.scrollTo(0, g.getBoundingClientRect().top + scrollY + 400) })()")
            await pg.wait_for_timeout(500)
            print(path, 'flt top', await pg.evaluate("Math.round(document.querySelector('.flt-bar').getBoundingClientRect().top)"),
                  'hdr bottom', await pg.evaluate("Math.round(document.querySelector('.bar').getBoundingClientRect().bottom)"))
        await pg.goto(B+'/sharqiya/ahsa/', wait_until='networkidle')
        await pg.screenshot(path='/tmp/shots/r9/m-ahsa2.png')
        await pg.click('[data-menu-open]'); await pg.wait_for_timeout(700)
        print('sheet w', await pg.evaluate("document.querySelector('#site-menu').getBoundingClientRect().width"),
              'overflow', await pg.evaluate("(() => { const d=document.querySelector('#site-menu'); return d.scrollWidth - d.clientWidth })()"))
        await pg.screenshot(path='/tmp/shots/r9/m-sheet2.png')
        for vw in [360, 430]:
            q = await b.new_page(viewport={'width': vw, 'height': 780})
            await q.goto(B+'/', wait_until='networkidle'); await q.click('[data-menu-open]'); await q.wait_for_timeout(700)
            print(vw, 'sheet', await q.evaluate("document.querySelector('#site-menu').getBoundingClientRect().width"))
            await q.screenshot(path=f'/tmp/shots/r9/m-sheet-{vw}.png')
asyncio.run(main())
