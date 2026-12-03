import asyncio, base64
from playwright.async_api import async_playwright
B='http://localhost:4321'; OUT='/home/user/webapp/docs/client/report/'
SHOTS=[('home','/',None),('portfolio','/portfolio/','[data-items]'),('services','/diyafa/',None),('city','/sharqiya/dammam/',None),('equip','/tajhizat/','[data-items]'),('drinks','/mashroobat/','[data-items]')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 780}, device_scale_factor=2)
        for n,path,sel in SHOTS:
            await pg.goto(B+path, wait_until='networkidle'); await pg.wait_for_timeout(1500)
            if sel:
                await pg.evaluate(f"window.scrollTo(0, document.querySelector('{sel}').getBoundingClientRect().top + scrollY - 170)"); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'/tmp/shots/rep-{n}.jpg', type='jpeg', quality=70)
        await pg.goto(B+'/', wait_until='networkidle'); await pg.wait_for_timeout(1200)
        await pg.click('.pill-btn'); await pg.wait_for_timeout(600)
        await pg.screenshot(path='/tmp/shots/rep-order.jpg', type='jpeg', quality=70)
        img=lambda n: 'data:image/jpeg;base64,'+base64.b64encode(open(f'/tmp/shots/rep-{n}.jpg','rb').read()).decode()
        font=lambda f: 'data:font/woff2;base64,'+base64.b64encode(open(f'/home/user/webapp/site/public/fonts/{f}','rb').read()).decode()
        html=open('/tmp/shots/report.html',encoding='utf8').read()
        for n in ['home','portfolio','services','city','equip','drinks','order']: html=html.replace('{'+n+'}',img(n))
        html=html.replace('{naskh}',font('naskh.woff2')).replace('{amiri}',font('amiri-700.woff2'))
        open(OUT+'tayf-prototype-report.html','w',encoding='utf8').write(html)
        r = await b.new_page()
        await r.set_content(html, wait_until='networkidle'); await r.wait_for_timeout(800)
        await r.pdf(path=OUT+'تقرير-طيف-الضيافة-النموذج-الأولي.pdf', format='A4', print_background=True, margin={'top':'0','bottom':'0','left':'0','right':'0'})
        print('pdf ok')
asyncio.run(main())
