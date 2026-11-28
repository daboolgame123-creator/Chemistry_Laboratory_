/* Run with external Playwright: node tests/chrom-polarity-browser.cjs */
"use strict";
const assert = require("node:assert/strict");
const {join} = require("node:path");
const {readFileSync} = require("node:fs");
const {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
  try {
    for (const [width,height] of [[1280,900],[360,800]]) {
      const page = await browser.newPage({viewport:{width,height},isMobile:width===360,hasTouch:width===360,acceptDownloads:true,reducedMotion:"reduce"});
      const errors = [];
      page.on("pageerror",e=>errors.push(e.message));
      const loc = q=>page.locator(q);
      const act = q=>width===360 ? loc(q).tap() : loc(q).click();
      const text = q=>loc(q).innerText();
      await page.route(/^https?:/,r=>r.abort());
      await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
      for (const [year,course,title] of [
        [1,"الكيمياء اللاعضوية 2","من اختلاف الروابط إلى اختلاف حركة البقع"],
        [2,"الكيمياء العضوية 1","المجموعات الوظيفية وتفاعلات الجزيء مع الطورين"],
        [3,"منهج البحث العلمي","ضبط المتغيرات في مقارنة الطورين"],
        [4,"التحليل الآلي 2","مقارنة تباعد البقع من فرق عامل الإعاقة"]
      ]) {
        if(width===360) await act("#menuToggle");
        await act('#sidebar .nav-link[data-view-target="courses"]');
        await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
        await act('#courseStageSelector [data-year-select="'+year+'"]');
        await page.getByRole("button",{name:new RegExp(course)}).click();
        assert.equal(await page.getByRole("heading",{name:title,exact:true}).count(),1);
        await act("#courseLessons [data-open-chrom-polarity]");
        await page.waitForFunction(()=>document.activeElement.id==="chromPolarityHeading");
        assert.equal(await loc("#labExperiment").inputValue(),"chromatography");
      }
      assert.ok(await loc("#recordChromPhase").isDisabled());
      await loc("#chromSample").selectOption("trio");
      await loc("#chromSolvent").selectOption("b");
      await loc("#chromDistance").fill("4.2");
      await act("#recordChromPhase");
      assert.equal(await text("#chromCompareFront"),"4.2 cm");
      assert.ok(await loc("#recordChromPhase").isDisabled());
      await loc("#chromSolvent").selectOption("a");
      assert.equal(await loc("#chromDistance").inputValue(),"0");
      await loc("#chromDistance").fill("4.1");
      assert.ok(await loc("#recordChromPhase").isDisabled());
      assert.match(await text("#chromPolarityStatus"),/4\.2 cm/);
      await loc("#chromDistance").fill("4.2");
      await act("#recordChromPhase");
      assert.deepEqual(await loc("#chromCompareRows td").allTextContents(),["0.28","0.65","0.59","0.34","0.81","0.83"]);
      assert.equal(await text("#chromGapA"),"0.31");
      assert.equal(await text("#chromGapB"),"0.31");
      assert.match(await text("#chromCompareOutcome"),/انعكس ترتيب البقعتين/);
      await loc("#chromComparePair").selectOption("0,2");
      assert.equal(await text("#chromGapA"),"0.53");
      assert.equal(await text("#chromGapB"),"0.18");
      await loc("#chromComparePair").selectOption("1,2");
      assert.equal(await text("#chromGapA"),"0.22");
      assert.equal(await text("#chromGapB"),"0.49");
      assert.match(await text("#chromCompareOutcome"),/الطور ب/);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await loc("#notebookNote").fill("مقارنة البقعتين في الطورين");
      await act("#notebookForm button");
      await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
      await loc("#chromSample").selectOption("duo");
      assert.equal(await loc("#chromComparePair option").count(),1);
      assert.equal(await text("#chromCompareFront"),"—");
      assert.ok(await loc("#recordChromPhase").isDisabled());
      await act("#advanceChrom");
      await act("#recordChromPhase");
      await act("#clearChromPhases");
      assert.equal(await text("#chromCompareFront"),"—");
      await page.reload();
      await act("#notebookEntries details:first-child summary");
      await act("#notebookEntries details:first-child .notebook-report-button");
      assert.match(await text("#notebookReportContent"),/4\.2 cm/);
      assert.match(await text("#notebookReportContent"),/فرق عامل الإعاقة في الطور ب/);
      const [download] = await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
      assert.match(readFileSync(await download.path(),"utf8"),/فرق عامل الإعاقة في الطور ب: 0\.49/);
      assert.deepEqual(errors,[]);
      console.log(width+"px: four routes, B-before-A, matched front, order reversal, pair-specific gaps, reset, notebook and TXT");
      await page.close();
    }
    console.log("Chromium "+browser.version());
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
