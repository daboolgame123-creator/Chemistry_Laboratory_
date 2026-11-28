"use strict";
const assert=require("node:assert/strict");
const {join}=require("node:path"),{readFileSync}=require("node:fs"),{pathToFileURL}=require("node:url");
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright");
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const width of [360,1280]){
   const page=await browser.newPage({viewport:{width,height:820},isMobile:width===360,hasTouch:width===360,reducedMotion:"reduce",acceptDownloads:true});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const loc=q=>page.locator(q), act=q=>width===360?loc(q).tap():loc(q).click(), text=q=>loc(q).innerText();
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
   for(const [year,course] of [[1,"الكيمياء التحليلية الحجمية"],[2,"طرق الفصل"],[3,"منهج البحث العلمي"],[4,"التحليل الآلي 1"]]){
    if(width===360)await act("#menuToggle");
    await act('#sidebar .nav-link[data-view-target="courses"]');
    await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await act('#courseStageSelector [data-year-select="'+year+'"]');
    await page.getByRole("button",{name:new RegExp(course)}).click();
    await act("#courseLessons [data-open-optics-bench]");
    await page.waitForFunction(()=>document.activeElement.id==="opticsBenchHeading");
    assert.ok(await loc("#spectrumAbsorbance").isHidden());
   }
   await loc("#notebookNote").fill("قياس بعد ضبط المرجع");
   await act("#notebookForm button");
   assert.match(await text("#notebookStatus"),/قبل الحفظ/);
   assert.equal(await loc("#notebookNote").inputValue(),"قياس بعد ضبط المرجع");
   assert.ok(await loc("#opticsMeasure").isDisabled());
   await act("#opticsSampleCup");
   await act("#opticsLid");
   assert.ok(await loc("#opticsMeasure").isDisabled());
   assert.ok(await loc("#opticsBlankCup").isDisabled());
   const setReference=async()=>{
    await act("#opticsLid");
    await act("#opticsBlankCup");
    assert.ok(await loc("#opticsSetReference").isDisabled());
    await act("#opticsLid");
    await act("#opticsSetReference");
    await act("#opticsLid");
    await act("#opticsSampleCup");
    await act("#opticsLid");
   };
   await setReference();
   await act("#opticsMeasure");
   assert.equal(await text("#opticsAbsorbance"),"0.5000");
   assert.equal(await text("#opticsTransmission"),"31.6228%");
   await loc("#spectrumConcentration").fill("5");
   assert.equal(await text("#opticsAbsorbance"),"—");
   assert.ok(await loc("#opticsMeasure").isEnabled());
   await act("#opticsMeasure");
   assert.equal(await text("#opticsAbsorbance"),"0.2500");
   await loc("#spectrumWavelength").fill("540");
   assert.ok(await loc("#opticsMeasure").isDisabled());
   await loc("#spectrumWavelength").fill("525");
   assert.ok(await loc("#opticsMeasure").isDisabled());
   await setReference();
   await loc("#spectrumLength").selectOption("2");
   assert.equal(await text("#opticsReferenceValue"),"—");
   await setReference();
   await act("#opticsMeasure");
   assert.equal(await text("#opticsAbsorbance"),"0.5000");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
   await act("#notebookForm button");
   await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   await act("#spectrumCalibrationHeading");
   await page.waitForFunction(()=>!document.querySelector("#opticsBench").open);
   assert.ok(await loc("#calibrationMeasureStandard").isDisabled());
   await page.reload();
   await act("#notebookEntries details:first-child summary");
   await act("#notebookEntries details:first-child .notebook-report-button");
   const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
   const report=readFileSync(await download.path(),"utf8");
   assert.match(report,/525 nm · 2 cm/);
   assert.match(report,/امتصاصية العيّنة المقاسة: 0\.5000/);
   assert.match(report,/قياس بعد ضبط المرجع/);
   assert.deepEqual(errors,[]);
   console.log(width+"px: four routes, lid and cup interlocks, matched reference, both invalidation paths, retained note and stored TXT");
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
