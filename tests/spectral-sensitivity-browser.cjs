/* Run with external Playwright: node tests/spectral-sensitivity-browser.cjs */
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
      page.on("pageerror",error=>errors.push(error.message));
      const loc = selector=>page.locator(selector);
      const act = selector=>width===360 ? loc(selector).tap() : loc(selector).click();
      const text = selector=>loc(selector).innerText();
      const visible = selector=>loc(selector).isVisible();
      await page.route(/^https?:/, route=>route.abort());
      await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
      for (const [year,course,title] of [
        [1,"الكيمياء التحليلية الحجمية","ملاحظة أثر تخفيف الصبغة على امتصاص الضوء"],
        [2,"طرق الفصل","الفرق بين فصل مكوّنات الخليط وقياس إشارة عيّنة"],
        [3,"منهج البحث العلمي","تصميم مقارنة عادلة في المطياف"],
        [4,"التحليل الآلي 2","اختيار الطول الموجي من ميل خط المعايرة"]
      ]) {
        if (width===360) await act("#menuToggle");
        await act('#sidebar .nav-link[data-view-target="courses"]');
        await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
        await act('#courseStageSelector [data-year-select="'+year+'"]');
        await page.getByRole("button",{name:new RegExp(course)}).click();
        assert.equal(await page.getByRole("heading",{name:title,exact:true}).count(),1);
        await act("#courseLessons [data-open-sensitivity]");
        await page.waitForFunction(()=>document.activeElement.id==="spectrumSensitivityHeading");
        assert.ok(await visible("#measureSensitivity"));
      }
      assert.ok(await loc("#measureSensitivity").isDisabled());
      await act("#calibrationBlank");
      async function measure(c){
        await loc("#calibrationStandard").selectOption(String(c));
        await act("#calibrationMeasureStandard");
      }
      await measure(5); await measure(8);
      assert.ok(await loc("#measureSensitivity").isDisabled());
      await measure(14);
      await act("#calibrationMeasureUnknown");
      const original = await text("#calibrationEstimate");
      assert.equal(original,"11.30 µmol/L");
      await act("#measureSensitivity");
      assert.ok(await visible("#sensitivityResult"));
      assert.equal(await text("#sensitivityReferenceSlope"),"0.05000 L/µmol");
      assert.match(await text("#sensitivityAlternateSlope"),/^0\.0162[0-9] L\/µmol$/);
      assert.equal(await text("#sensitivityRatio"),"32.5%");
      assert.match(await text("#sensitivityChartKey"),/570 nm/);
      assert.deepEqual(await loc("#sensitivityRows td").allTextContents(),
        ["5","0.2500","0.0812","8","0.4000","0.1299","14","0.7000","0.2273"]);
      assert.equal(await text("#calibrationEstimate"),original);
      assert.ok(await loc("#calibrationChart").evaluate(c=>c.getContext("2d").getImageData(0,0,c.width,c.height)
        .data.some((r,i,d)=>i%4===0&&r===152&&d[i+1]===73&&d[i+2]===12&&d[i+3]===255)));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await loc("#sensitivityWavelength").selectOption("585");
      assert.ok(await loc("#sensitivityResult").isHidden());
      await act("#measureSensitivity");
      assert.equal(await text("#sensitivityRatio"),"13.5%");
      await measure(17);
      assert.ok(await loc("#sensitivityResult").isHidden());
      assert.equal(await text("#calibrationEstimate"),"—");
      await act("#measureSensitivity");
      assert.equal(await loc("#sensitivityRows tr").count(),4);
      assert.match(await text("#sensitivityRatio"),/^13\.[56]%$/);
      await loc("#notebookNote").fill("اختبار مقارنة الميل");
      await act("#notebookForm button");
      await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
      await act("#calibrationReset");
      assert.ok(await loc("#measureSensitivity").isDisabled());
      assert.ok(await loc("#sensitivityResult").isHidden());
      assert.equal(await loc("#sensitivityRows tr").count(),0);
      await page.reload();
      await act("#notebookEntries details:first-child summary");
      await act("#notebookEntries details:first-child .notebook-report-button");
      assert.match(await text("#notebookReportContent"),/585 nm/);
      assert.match(await text("#notebookReportContent"),/الميل الثاني نسبةً إلى الميل الأصلي/);
      const [download] = await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
      assert.match(readFileSync(await download.path(),"utf8"),/585 nm/);
      assert.deepEqual(errors,[]);
      console.log(width+"px: four year routes, gating, measured rows, sensitivity plot, invalidation, reset, notebook and TXT");
      await page.close();
    }
    console.log("Chromium "+browser.version());
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
