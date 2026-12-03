import asyncio
from playwright.async_api import async_playwright
B='http://localhost:4321'
VIS = "(sel) => [...document.querySelectorAll(sel)].filter(e => !e.hidden && e.offsetParent !== null).length"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        pg.on('console', lambda m: errs.append(m.text[:150]) if m.type == 'error' else None)
        for path, sel in [('/tajhizat/', '.igrid > .it'), ('/mashroobat/', '.mgrid > .fb'), ('/portfolio/', '.gal > .shot2'), ('/munasabat/', '.ocs > .fb')]:
            await pg.goto(B + path, wait_until='networkidle')
            total = await pg.evaluate(f"document.querySelectorAll('{sel}').length")
            first = await pg.evaluate(VIS, sel)
            cols = await pg.evaluate(f"(() => {{ const e=[...document.querySelectorAll('{sel}')].filter(x=>x.offsetParent); return new Set(e.slice(0,4).map(x=>Math.round(x.getBoundingClientRect().left))).size }})()")
            await pg.click('.flt button:nth-child(2)')
            cat = await pg.evaluate(VIS, sel)
            await pg.evaluate("window.scrollTo(0, 1500)"); await pg.wait_for_timeout(400)
            top = await pg.evaluate("Math.round(document.querySelector('.flt-bar').getBoundingClientRect().top)")
            gap = await pg.evaluate("Math.round(document.querySelector('.flt-bar').getBoundingClientRect().top - document.querySelector('.ph').getBoundingClientRect().bottom)")
            print(f"{path}: total={total} first={first} cols={cols} cat2={cat} stickyTop={top}")
        await pg.goto(B + '/diyafa/', wait_until='networkidle')
        print('/diyafa/ spy:', await pg.evaluate("document.querySelectorAll('a.spy').length"), 'azya cards', await pg.evaluate("document.querySelectorAll('#azya .fb').length"))
        # hero fit
        for path in ['/', '/sharqiya/ahsa/', '/diyafa/rukn/', '/tajhizat/', '/contact/', '/links/', '/sharqiya/', '/about/', '/privacy/']:
            r = await pg.goto(B + path, wait_until='networkidle')
            info = await pg.evaluate("""(() => { const c=document.querySelector('.ph-cta, .hero .cta, .two-btn'); const h=document.querySelector('h1');
              return {cta: c? Math.round(c.getBoundingClientRect().bottom):null, h1: h? h.textContent.trim():null, ow: document.documentElement.scrollWidth} })()""")
            print(r.status, path, info)
            name = path.strip('/').replace('/','_') or 'home'
            await pg.screenshot(path=f'/tmp/shots/r9/m-{name}.png')
        await pg.click('[data-menu-open]'); await pg.wait_for_timeout(700)
        print('sheet w', await pg.evaluate("document.querySelector('#site-menu').getBoundingClientRect().width"))
        await pg.screenshot(path='/tmp/shots/r9/m-sheet.png')
        await pg.keyboard.press('Escape')
        await pg.goto(B + '/sharqiya/qatif/', wait_until='networkidle')
        await pg.evaluate("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))")
        await pg.screenshot(path='/tmp/shots/r9/m-qatif-full.png', full_page=True)
        await pg.evaluate("document.querySelector('footer').scrollIntoView()")
        await pg.wait_for_timeout(300)
        fh = await pg.evaluate("document.querySelector('footer').getBoundingClientRect().height")
        await pg.locator('footer').screenshot(path='/tmp/shots/r9/m-footer.png')
        print('footer h', fh)
        for w in [1440, 1024]:
            d = await b.new_page(viewport={'width': w, 'height': 900})
            await d.goto(B + '/sharqiya/ahsa/', wait_until='networkidle')
            await d.screenshot(path=f'/tmp/shots/r9/d{w}-city.png')
            print(w, 'menu-btn visible', await d.evaluate("!!document.querySelector('.menu-btn')?.offsetParent"), 'ow', await d.evaluate("document.documentElement.scrollWidth"))
            await d.locator('footer').screenshot(path=f'/tmp/shots/r9/d{w}-footer.png')
        print('errors:', errs)
asyncio.run(main())
