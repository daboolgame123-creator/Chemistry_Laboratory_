"use strict";
const assert = require("node:assert/strict");
const {join} = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const width of [320,360,1280]){
   const page=await browser.newPage({viewport:{width,height:900},isMobile:width<400,hasTouch:width<400,reducedMotion:"reduce"});
   const errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   const loc=q=>page.locator(q);
   const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1);
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
   assert.equal(await loc(".lab-studio-steps li").count(),3);
   assert.ok(await fit());
   if(process.env.WORKSPACE_SHOTS)await page.screenshot({path:join(process.env.WORKSPACE_SHOTS,"workspace-"+width+".png")});
   await loc("#openExperimentCatalog").press("Enter");
   await page.waitForFunction(()=>document.activeElement.id==="experimentSearch");
   assert.equal(await loc("#experimentCards li").count(),13);
   assert.ok(await fit());
   if(process.env.WORKSPACE_SHOTS){
    await page.locator("#experimentCatalog").scrollIntoViewIfNeeded();
    await page.screenshot({path:join(process.env.WORKSPACE_SHOTS,"catalog-"+width+".png")});
   }
   await loc("#experimentSearch").fill("مُطْيَاف");
   assert.equal(await loc("#experimentCards li").count(),1);
   await loc("#experimentCategory").selectOption("physical");
   assert.equal(await loc("#experimentCards li").count(),0);
   assert.match(await loc("#experimentCatalogStatus").innerText(),/لا توجد/);
   await loc("#clearExperimentFilters").click();
   assert.equal(await loc("#experimentCards li").count(),13);
   await loc("#experimentSearch").fill("مطياف");
   await loc('[data-catalog-mode="spectroscopy"]').press("Enter");
   assert.equal(await loc("#experimentCatalog").evaluate(x=>x.open),false);
   await page.waitForFunction(()=>document.activeElement.id==="labBenchTitle");
   assert.equal(await loc("#labExperiment").inputValue(),"spectroscopy");
   await loc("#spectrumWavelength").fill("580");
   const before=await loc("#spectrumAbsorbance").innerText();
   await loc("#labExperiment").selectOption("dilution");
   await loc("#openExperimentCatalog").click();
   await loc('[data-catalog-mode="spectroscopy"]').click();
   assert.equal(await loc("#spectrumWavelength").inputValue(),"580");
   assert.equal(await loc("#spectrumAbsorbance").innerText(),before);
   await loc(".notebook-link").press("Enter");
   await page.waitForFunction(()=>document.activeElement.id==="notebookTitle");
   await loc("#notebookNote").fill("حفظ بعد التنقل من الفهرس");
   await loc("#notebookForm button").click();
   await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   await page.reload();
   assert.match(await loc("#notebookEntries details").first().textContent(),/حفظ بعد التنقل من الفهرس/);
   assert.deepEqual(errors,[]);
   console.log(width+" CSS px: catalog, Arabic normalization, filter/clear, keyboard destinations, experiment state and persistent notebook");
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
