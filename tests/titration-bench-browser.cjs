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
   const page=await browser.newPage({viewport:{width,height:860},isMobile:width===360,hasTouch:width===360,acceptDownloads:true,reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const loc=q=>page.locator(q),act=q=>width===360?loc(q).tap():loc(q).click(),text=q=>loc(q).innerText();
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
   assert.ok(await loc("#phValue").isVisible());
   for(const [year,course] of [[1,"الكيمياء التحليلية الحجمية"],[2,"التحليل الوزني"],[3,"منهج البحث العلمي"],[4,"التحليل الآلي 1"]]){
    if(width===360)await act("#menuToggle");
    await act('#sidebar .nav-link[data-view-target="courses"]');
    await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await act('#courseStageSelector [data-year-select="'+year+'"]');
    await page.getByRole("button",{name:new RegExp(course)}).click();
    await act("#courseLessons [data-open-titration-observe]");
    await page.waitForFunction(()=>document.activeElement.id==="titrationObserve");
    assert.ok(await loc("#titrationEvidence").isVisible());
   }
   assert.ok(await loc("#phValue").isHidden());
   assert.ok(await loc("#labEquivalence").isHidden());
   assert.ok(await loc("#volumeRange").isHidden());
   await loc("#labUnknownSample").check();
   await loc("#labIndicator").selectOption("pink");
   await act("#titrationRecordObservation");
   assert.ok(await loc("#titrationRecordObservation").isDisabled());
   for(let i=0;i<3;i++)await act('[data-add-volume="5"]');
   for(let i=0;i<3;i++)await act('[data-add-volume="1"]');
   for(let i=0;i<8;i++)await act('[data-add-volume="0.050"]');
   await act('[data-add-volume="0.001"]');
   assert.equal(await text("#titrationDial"),"18.401");
   assert.equal(await text("#labColorValue"),"وردي فاتح");
   const instrumentClear=await loc(".titration-apparatus").evaluate(box=>
     box.querySelector(".burette").getBoundingClientRect().bottom <= box.querySelector(".beaker").getBoundingClientRect().top+1);
   assert.ok(instrumentClear,"vessel must not cover the scale");
   const level=await loc("#titrationMeniscus").evaluate(x=>parseFloat(x.style.top));
   assert.ok(Math.abs(level-36.802)<1e-9);
   await act("#titrationRecordObservation");
   await act("#labMeasureEndpoint");
   assert.equal(await text("#labObservedEndpoint"),"18.401 mL");
   assert.equal(await loc("#titrationEvidenceRows li").count(),2);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
   await loc("#notebookNote").fill("سجل الرصد البصري");
   await act("#notebookForm button");
   await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   if(process.env.BURETTE_SHOTS)await loc(".titration-apparatus").screenshot({path:join(process.env.BURETTE_SHOTS,"burette-"+width+".png")});
   await act("#labAddTrial");
   assert.equal(await text("#titrationDial"),"0.000");
   assert.equal(await loc("#titrationEvidenceRows li").count(),0);
   await loc("#titrationObserve").uncheck();
   assert.ok(await loc("#phValue").isVisible());
   await page.reload();
   await act("#notebookEntries details:first-child summary");
   await act("#notebookEntries details:first-child .notebook-report-button");
   const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
   const report=readFileSync(await download.path(),"utf8");
   assert.match(report,/رصد السحّاحة 1: 0\.000 mL · عديم اللون/);
   assert.match(report,/رصد السحّاحة 2: 18\.401 mL · وردي فاتح/);
   assert.match(report,/حجم النهاية المرصود: 18\.401 mL/);
   assert.doesNotMatch(report,/درجة الحموضة|حجم التكافؤ/);
   assert.deepEqual(errors,[]);
   console.log(width+"px: four year entries, reading vs observed color, moving scale, endpoint, practice reset and stored TXT");
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
