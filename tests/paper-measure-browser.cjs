"use strict";
const assert=require("node:assert/strict");
const {join}=require("node:path");
const {readFileSync}=require("node:fs");
const {pathToFileURL}=require("node:url");
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || "playwright");
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const width of [360,1280]){
   const page=await browser.newPage({viewport:{width,height:820},isMobile:width===360,hasTouch:width===360,reducedMotion:"reduce",acceptDownloads:true});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const loc=q=>page.locator(q),act=q=>width===360?loc(q).tap():loc(q).click(),text=q=>loc(q).innerText();
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
   for(const [year,course] of [[1,"الكيمياء اللاعضوية 2"],[2,"طرق الفصل"],[3,"منهج البحث العلمي"],[4,"التحليل الآلي 2"]]){
    if(width===360)await act("#menuToggle");
    await act('#sidebar .nav-link[data-view-target="courses"]');
    await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await act('#courseStageSelector [data-year-select="'+year+'"]');
    await page.getByRole("button",{name:new RegExp(course)}).click();
    await act("#courseLessons [data-open-chrom-measure]");
    await page.waitForFunction(()=>document.activeElement.id==="chromMeasureHeading");
    assert.ok(await loc("#chromReadings").isHidden());
   }
   assert.ok(await loc("#chromFreezeSheet").isDisabled());
   await loc("#notebookNote").fill("مسودة القياس");
   await act("#notebookForm button");
   assert.match(await text("#notebookStatus"),/بقعة على الأقل/);
   assert.equal(await loc("#notebookNote").inputValue(),"مسودة القياس");
   await loc("#chromDistance").fill("4.2");
   await act("#chromFreezeSheet");
   await act("#chromSetMarker");
   assert.match(await text("#chromMeasureStatus"),/فوق الصفر/);
   await loc("#chromMeasureCursor").fill("4.2");
   await act("#chromSetMarker");
   assert.equal(await text("#chromMeasuredFront"),"4.20 cm");
   await loc("#chromMeasureCursor").fill("4.2");
   await act("#chromSetMarker");
   assert.match(await text("#chromMeasureStatus"),/أدنى/);
   const svg=loc("#chromMeasureDrawing");
   await svg.scrollIntoViewIfNeeded();
   const pointer=await svg.evaluate(el=>{
    const p=new DOMPoint(62,261-1.2*30).matrixTransform(el.getScreenCTM());
    return [p.x,p.y];
   });
   if(width===360)await page.touchscreen.tap(...pointer);else await page.mouse.click(...pointer);
   assert.equal(await loc("#chromMeasureCursor").inputValue(),"1.2");
   await act("#chromSetMarker");
   assert.deepEqual(await loc("#chromMeasuredRows tr:first-child td").allTextContents(),["1.20 cm","0.286"]);
   await loc("#chromMeasureTarget").selectOption("1");
   await loc("#chromMeasureCursor").fill("2.45");
   await loc("#chromMeasureCursor").press("ArrowRight");
   assert.equal(await loc("#chromMeasureCursor").inputValue(),"2.5");
   await act("#chromSetMarker");
   assert.deepEqual(await loc("#chromMeasuredRows tr:nth-child(2) td").allTextContents(),["2.50 cm","0.595"]);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
   await loc("#chromSolvent").selectOption("b");
   assert.equal(await text("#chromMeasuredFront"),"4.20 cm");
   await act("#notebookForm button");
   await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   await page.reload();
   await act("#notebookEntries details:first-child summary");
   await act("#notebookEntries details:first-child .notebook-report-button");
   const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
   const report=readFileSync(await download.path(),"utf8");
   assert.match(report,/طور الورقة المثبّتة: الطور أ/);
   assert.match(report,/1\.20 cm · R_F 0\.286/);
   assert.match(report,/2\.50 cm · R_F 0\.595/);
   assert.match(report,/مسودة القياس/);
   assert.deepEqual(errors,[]);
   console.log(width+"px: four entries, pointer and keys, invalid geometry, student ratios, pinned conditions and report");
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
