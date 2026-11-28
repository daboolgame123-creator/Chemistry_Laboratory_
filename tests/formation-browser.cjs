"use strict";
const assert = require("node:assert/strict");
const {join} = require("node:path");
const {readFileSync} = require("node:fs");
const {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
  try {
    for(const [width,height] of [[1280,900],[360,800]]){
      const page=await browser.newPage({viewport:{width,height},isMobile:width===360,hasTouch:width===360,acceptDownloads:true,reducedMotion:"reduce"});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      const loc=q=>page.locator(q);
      const act=q=>width===360?loc(q).tap():loc(q).click();
      const text=q=>loc(q).innerText();
      const select=value=>loc("#labExperiment").selectOption(value);
      const save=async note=>{
        await loc("#notebookNote").fill(note);
        await act("#notebookForm button");
        await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
      };
      await page.route(/^https?:/,r=>r.abort());
      await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
      await select("spectroscopy");
      await loc("#spectrumWavelength").fill("580");
      const originalSpectrum=await text("#spectrumAbsorbance");
      await select("coordination");
      await loc("#coordinationComplex").selectOption("cobalt-en");
      await save("بنية فقط");
      for(const [year,course,title] of [
        [1,"الكيمياء اللاعضوية 2","ملاحظة الإشارة قبل وجود الليغاند وبعده"],
        [2,"الكيمياء العضوية 1","دور الذرة المانحة في ارتباط الليغاند"],
        [3,"الكيمياء التناسقية 1","اتزان تكوّن معقّد بنسبة واحد إلى واحد"],
        [4,"التحليل الآلي 2","ربط الامتصاصية بتركيز المعقّد لا بتركيز الليغاند الكلي"]
      ]){
        if(width===360) await act("#menuToggle");
        await act('#sidebar .nav-link[data-view-target="courses"]');
        await loc("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
        await act('#courseStageSelector [data-year-select="'+year+'"]');
        await page.getByRole("button",{name:new RegExp(course)}).click();
        assert.equal(await page.getByRole("heading",{name:title,exact:true}).count(),1);
        await act("#courseLessons [data-open-formation]");
        await page.waitForFunction(()=>document.activeElement.id==="formationHeading");
        assert.equal(await loc("#labExperiment").inputValue(),"coordination");
      }
      assert.equal(await text("#formationAbsorbance"),"—");
      await act("#measureFormation");
      assert.equal(await text("#formationAbsorbance"),"0.000");
      assert.equal(await text("#formationTransmittance"),"100.00%");
      await save("مرجع بدون ليغاند");
      await loc("#formationLigand").selectOption("1");
      assert.equal(await text("#formationAbsorbance"),"—");
      const tint=await loc("#formationSwatch").evaluate(node=>Number(node.style.getPropertyValue("--complex-tint")));
      assert.ok(tint>.68&&tint<.69);
      await act("#measureFormation");
      assert.equal(await text("#formationAbsorbance"),"0.500");
      assert.equal(await text("#formationTransmittance"),"31.62%");
      assert.equal(await text("#formationBound"),"0.500 mmol/L");
      assert.equal(await text("#formationFreeLigand"),"0.500 mmol/L");
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await save("قياس المعقّد للتقرير");
      await select("spectroscopy");
      assert.equal(await text("#spectrumAbsorbance"),originalSpectrum);
      await select("coordination");
      assert.equal(await text("#coordinationLigandCount"),"3");
      assert.equal(await text("#formationAbsorbance"),"0.500");
      await loc("#formationLigand").selectOption("2");
      await act("#measureFormation");
      assert.equal(await text("#formationAbsorbance"),"0.719");
      await act("#resetFormation");
      assert.equal(await loc("#formationLigand").inputValue(),"0");
      assert.equal(await text("#formationAbsorbance"),"—");
      await page.reload();
      await loc("#notebookChartExperiment").selectOption("coordination");
      await loc("#notebookChartMetric").selectOption("امتصاصية المعقّد");
      assert.deepEqual(await loc("#notebookChart li bdi").allTextContents(),["0.000","0.500"]);
      await act("#notebookEntries details:first-child summary");
      await act("#notebookEntries details:first-child .notebook-report-button");
      assert.match(await text("#notebookReportContent"),/قياس المعقّد للتقرير/);
      assert.match(await text("#notebookReportContent"),/0\.500 mmol\/L/);
      const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
      assert.match(readFileSync(await download.path(),"utf8"),/امتصاصية المعقّد: 0\.500/);
      await page.emulateMedia({media:"print"});
      assert.equal((await page.pdf()).subarray(0,5).toString(),"%PDF-");
      assert.deepEqual(errors,[]);
      console.log(width+"px: four curriculum routes, blank, signal, stable legacy tools, saved chart, TXT/PDF");
      await page.close();
    }
    console.log("Chromium "+browser.version());
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
