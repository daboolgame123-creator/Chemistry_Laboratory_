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
   for(const [year,course] of [[1,"الرياضيات 1"],[2,"المعادلات التفاضلية"],[3,"الكيمياء الحركية"],[4,"التحليل الآلي 2"]]){
    if(width===360)await act("#menuToggle");
    await act('#sidebar .nav-link[data-view-target="courses"]');
    await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await act('#courseStageSelector [data-year-select="'+year+'"]');
    await page.getByRole("button",{name:new RegExp(course)}).click();
    await act("#courseLessons [data-open-kinetics-sampling]");
    await page.waitForFunction(()=>document.activeElement.id==="kineticsSamplingHeading");
    assert.ok(await loc("#kineticsRateA").isHidden());
   }
   await loc("#notebookNote").fill("ميل من قياسات الحركية");
   await act("#notebookForm button");
   assert.match(await text("#notebookStatus"),/قبل الحفظ/);
   await act("#kineticsCapture");
   assert.ok(await loc("#kineticsCapture").isDisabled());
   assert.deepEqual(await loc("#kineticsSamples tr:first-child td").allTextContents(),["0","100.0000%","100.0000%"]);
   await act('[data-kinetics-time="5"]');
   await act("#kineticsCapture");
   assert.equal(await text("#kineticsEstimatedA"),"—");
   await act('[data-kinetics-time="15"]');
   await act("#kineticsCapture");
   assert.deepEqual(await loc("#kineticsSamples tr td:nth-child(1)").allTextContents(),["0","5","20"]);
   assert.equal(await text("#kineticsEstimatedA"),"0.04000 s⁻¹");
   assert.ok(Number.parseFloat(await text("#kineticsEstimatedB"))>.04);
   assert.equal(await loc("#kineticsFitPlot line").count(),2);
   assert.equal(await loc("#kineticsFitPlot circle").count(),3);
   assert.ok(await loc("#kineticsFitPlot text").evaluateAll(labels=>labels.every(label=>{
     const box=label.getBBox();return box.x>=0&&box.x+box.width<=350&&getComputedStyle(label).direction==="ltr";
   })),"plot labels must remain within its RTL page viewport");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
   await act("#notebookForm button");
   await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   await loc("#kineticsTempB").selectOption("20");
   assert.equal(await loc("#kineticsSamples tr").count(),0);
   assert.equal(await text("#kineticsTime"),"0 s");
   await act("#kineticsCapture");
   for(let i=0;i<2;i++){await act('[data-kinetics-time="5"]');await act("#kineticsCapture");}
   assert.equal(await text("#kineticsEstimatedB"),await text("#kineticsEstimatedA"));
   await act("#resetKinetics");
   assert.equal(await loc("#kineticsSamples tr").count(),0);
   await page.reload();
   await act("#notebookEntries details:first-child summary");
   await act("#notebookEntries details:first-child .notebook-report-button");
   const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
   const report=readFileSync(await download.path(),"utf8");
   assert.match(report,/قياس الحركية 3: 20 s/);
   assert.match(report,/ثابت السرعة المقدّر للأول: 0\.04000 s⁻¹/);
   assert.match(report,/ميل من قياسات الحركية/);
   assert.deepEqual(errors,[]);
   console.log(width+"px: four courses, distinct sampled times, estimated slopes, equal temperatures, reset and TXT report");
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
