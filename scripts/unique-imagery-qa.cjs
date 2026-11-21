const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage();
  for(const route of ['en/','en/about/','en/how-we-work/','en/services/']){
   await page.goto('http://127.0.0.1:3000/'+route,{waitUntil:'networkidle'});
   for(const width of [1440,390]){
    await page.setViewportSize({width,height:1000});
    for(const img of await page.locator('main img').all()){
     await img.scrollIntoViewIfNeeded();
     await img.evaluate(e=>e.decode());
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    const images=await page.locator('main img').evaluateAll(els=>els.map(e=>e.getAttribute('src')));
    assert.equal(new Set(images).size,images.length,route+' repeated photograph');
    assert(await page.locator('main img').evaluateAll(els=>els.every(e=>e.complete&&e.naturalWidth>0)),route+' broken image');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+' overflow');
    if(route==='en/')await page.screenshot({path:`qa/unique-imagery-${width}.png`,fullPage:true});
   }
   console.log(route+': unique photos, images loaded, desktop/mobile layout passed');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
