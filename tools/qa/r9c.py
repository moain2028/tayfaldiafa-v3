import asyncio
from playwright.async_api import async_playwright
B='http://localhost:4321'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        await pg.goto(B+'/tajhizat/', wait_until='networkidle')
        await pg.evaluate("document.querySelector('.nav-in').scrollLeft = -400"); await pg.wait_for_timeout(300)
        await pg.locator('.nav').screenshot(path='/tmp/shots/r9/nav-scrolled.png')
        print('nav rim fixed:', await pg.evaluate("(() => { const n=document.querySelector('.nav'); return [n.scrollLeft, document.querySelector('.nav-in').scrollLeft] })()"))
        await pg.goto(B+'/contact/', wait_until='networkidle')
        print('pickers', await pg.evaluate("document.querySelectorAll('.pk-btn').length"))
        await pg.locator('.pk-btn').nth(1).scroll_into_view_if_needed()
        await pg.locator('.pk-btn').nth(1).click(); await pg.wait_for_timeout(400)
        box = await pg.evaluate("(() => { const r=document.querySelector('.pk').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.top)] })()")
        print('city popup w,h,top', box)
        await pg.screenshot(path='/tmp/shots/r9/pk-city.png')
        await pg.locator('.pk-opt', has_text='الخبر').click(); await pg.wait_for_timeout(300)
        print('select value', await pg.evaluate("document.querySelector('select[name=city]').value"), '| btn', await pg.locator('.pk-btn').nth(1).inner_text())
        await pg.locator('.pk-btn').nth(0).click(); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/tmp/shots/r9/pk-occ.png')
        await pg.fill('.pk-q', 'عرس'); await pg.wait_for_timeout(200)
        print('search visible', await pg.evaluate("[...document.querySelectorAll('.pk-list li')].filter(l=>!l.hidden).map(l=>l.textContent)"))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        print('closed', await pg.evaluate("!document.querySelector('.pk').open"))
        await pg.goto(B+'/', wait_until='networkidle')
        await pg.locator('#order .pk-btn').nth(0).scroll_into_view_if_needed()
        await pg.locator('#order .pk-btn').nth(0).click(); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/tmp/shots/r9/pk-home.png')
        print('home popup open', await pg.evaluate("document.querySelector('.pk').open"))
        print('errors', errs)
asyncio.run(main())
async def narrow():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w in [360, 320]:
            pg = await b.new_page(viewport={'width': w, 'height': 740})
            await pg.goto(B+'/tajhizat/', wait_until='networkidle')
            print(w, 'nav overflow px', await pg.evaluate("(() => { const n=document.querySelector('.nav-in'); return n.scrollWidth - n.clientWidth })()"))
            await pg.locator('.nav').screenshot(path=f'/tmp/shots/r9/nav-{w}.png')
asyncio.run(narrow())
