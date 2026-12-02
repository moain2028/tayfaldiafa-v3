import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:600}});
await p.goto('file:///tmp/pwtest/t.html',{waitUntil:'networkidle'}); await p.screenshot({path:'/tmp/pwtest/t.png'});
const m = await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await m.goto('file:///tmp/pwtest/t.html',{waitUntil:'networkidle'}); await m.screenshot({path:'/tmp/pwtest/m.png'}); await b.close(); console.log('ok');
