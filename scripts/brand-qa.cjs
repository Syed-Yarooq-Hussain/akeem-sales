const {chromium}=require('@playwright/test');const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});try{const context=await browser.newContext();const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const lang of ['en','de','fr','es','it','tr','pl','ro','sq','el','uk','bg']){
 const res=await page.goto(`http://127.0.0.1:3000/${lang}/`,{waitUntil:'networkidle'});assert.equal(res.status(),200);
 assert.equal(await page.locator('.m-service-row').count(),5);assert.equal(await page.locator('a[href*="talent"]').count(),0);assert(!/talent/i.test(await page.locator('main').innerText()));
 for(const width of [1440,390,320]){await page.setViewportSize({width,height:950});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${lang} overflow ${width}`)}
 console.log(lang+': five services, no talent, responsive');
}
for(const route of ['de/','en/','de/services/','de/about/','de/contact/','de/services/business-development-consultancy/']){
 await page.goto(`http://127.0.0.1:3000/${route}`,{waitUntil:'networkidle'});
 for(const width of [1440,390]){await page.setViewportSize({width,height:1000});for(const img of await page.locator('main img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode())}await page.evaluate(()=>scrollTo(0,0));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const images=await page.locator('main img').evaluateAll(es=>es.map(e=>e.getAttribute('src')));assert.equal(new Set(images).size,images.length);
 if(route==='de/'||route==='en/')await page.screenshot({path:`qa/brand-${route.slice(0,2)}-${width}.png`,fullPage:true});
 }
 if(['de/','de/contact/','de/services/business-development-consultancy/'].includes(route)){const axe=(await import('@axe-core/playwright')).default;const results=await new axe({page}).withTags(['wcag2a','wcag2aa']).analyze();fs.writeFileSync('qa/brand-accessibility.json',JSON.stringify(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),null,2));console.log(route+' accessibility violations:',results.violations.length);assert.equal(results.violations.length,0,route+' accessibility')}
}
const retired=await page.goto('http://127.0.0.1:3000/de/services/talent-management-brand-partnerships/');assert.equal(retired.status(),404);assert.deepEqual(errors,[]);console.log('Images, retired route and runtime checks passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
