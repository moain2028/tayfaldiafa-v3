import asyncio
from playwright.async_api import async_playwright
B='http://localhost:4321'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        for path,name in [('/portfolio/','pf'),('/diyafa/','svc'),('/tajhizat/','taj'),('/sharqiya/dammam/','dam')]:
            await pg.goto(B+path, wait_until='networkidle')
            await pg.evaluate("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))")
            await pg.evaluate("window.scrollTo(0, document.querySelector('[data-items], .svc-gal, main section:nth-of-type(2)').getBoundingClientRect().top + scrollY - 120)")
            await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'/tmp/shots/r9/r10-{name}.png')
            broken = await pg.evaluate("[...document.images].filter(i=>i.complete && i.naturalWidth===0 && i.getBoundingClientRect().width>0).length")
            print(path, 'broken imgs', broken)
        print('errors', errs)
asyncio.run(main())
