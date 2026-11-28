/* Run: node tests/integration-browser.cjs
 * Requires Playwright externally; no application dependencies are installed.
 * Optional: PLAYWRIGHT_MODULE and CHROMIUM_EXECUTABLE.
 */
"use strict";
const assert = require("node:assert/strict");
const {execFileSync} = require("node:child_process");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const root = join(__dirname, "..");
const origin = "http://chemistry.test";
const baseline = "22564e62f8371838c11d16588dc4375682f74673";
const key = "chemistry-lab-notebook-v1";
const files = {"index.html":"text/html","app.js":"text/javascript","curricula.js":"text/javascript",
  "course-lessons.js":"text/javascript","lab-notebook.js":"text/javascript","styles.css":"text/css"};
const experiments = [
  ["titration", "titration", "[data-add-volume='0.001']", "#volumeValue", "حجم القاعدة المضاف"],
  ["precipitation", "product", "[data-add-reagent='1']", "#productAmount", "المتبقي من مادة الكأس"],
  ["gas", "product", "[data-add-reagent='0.5']", "#productAmount", "فائض المحلول المضاف"],
  ["chromatography", "chromatography", "#advanceChrom", "#chromDistanceValue", "عامل الإعاقة R_F · بقعة ١ أحمر"],
  ["equilibrium", "equilibrium", "[data-equilibrium-add='a']", "#equilibriumTotal", "حاصل التفاعل Q"],
  ["kinetics", "kinetics", "[data-kinetics-time='5']", "#kineticsTime", "المستهلك في الأول"],
  ["galvanic", "galvanic", "#cellBridge", "#cellVoltage", "جهد الخلية القياسي"],
  ["spectroscopy", "spectroscopy", "#spectrumBlank", "#spectrumAbsorbance", "نسبة الضوء الممتص"],
  ["dilution", "dilution", "[data-dilution-water='25']", "#dilutionConcentration", "التركيز بعد التخفيف"],
  ["qualitative", "qualitative", "[data-qualitative-well='qualitative-unknown-calcium']", "#qualitative-unknown-calcium", null],
  ["gravimetry", "gravimetry", "[data-grav-step='tare']", "#gravCalciumMass", "كتلة الكالسيوم المقدّرة"],
  ["calorimetry", "calorimetry", "#calMix", "#calFinalTemp", "درجة حرارة الاتزان"],
  ["coordination", "coordination", "#coordinationComplex", "#coordinationLigandCount", "العدد التناسقي"]
];
const variants = [
  ["desktop", {viewport:{width:1280,height:900}}],
  ["mobile", {viewport:{width:360,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:2}]
];

async function exercise(browser, name, settings) {
  const context = await browser.newContext({...settings, reducedMotion:"reduce", acceptDownloads:true});
  try {
    let legacy = true;
    const errors = [];
    await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      if (url.origin !== origin || !Object.hasOwn(files,file)) return route.abort();
      const body = legacy ? execFileSync("git",["show",baseline+":"+file],{cwd:root}) : readFileSync(join(root,file));
      await route.fulfill({body,contentType:files[file]+"; charset=utf-8"});
    });
    const page = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));
    const act = async selector => name === "mobile" ? page.locator(selector).tap() : page.locator(selector).click();
    const save = async note => {
      await page.locator("#notebookNote").fill(note);
      await act("#notebookForm button");
      await page.waitForFunction(() => document.querySelector("#notebookNote").value === "" &&
        !document.querySelector("#notebookForm button").disabled);
    };
    const stored = async () => page.evaluate(k => JSON.parse(localStorage.getItem(k)),key);
    const select = async mode => page.locator("#labExperiment").selectOption(mode);
    const close = async () => act("#notebookReport form button");
    const fit = async label => {
      const sizes = await page.evaluate(() => [innerWidth,document.documentElement.scrollWidth]);
      assert.ok(sizes[1] <= sizes[0]+1, label+" horizontal overflow: "+sizes);
    };
    await page.goto(origin);
    for (const [mode,,action] of experiments.filter(([mode]) => !["dilution","qualitative","gravimetry","calorimetry","coordination"].includes(mode))) {
      await select(mode);
      await act(mode === "titration" ? "[data-add-volume='1']" : action);
      await save("سجل الإصدار السابق "+mode);
    }
    const old = await stored();
    assert.equal(old.length,8);
    legacy = false;
    await page.reload();
    assert.deepEqual(await stored(),old);
    await act("#notebookEntries details:first-child summary");
    await act("#notebookEntries details:first-child .notebook-report-button");
    assert.match(await page.locator("#notebookReportContent").innerText(), /سجل الإصدار السابق/);
    await close();
    await select("titration");
    await act(".indicator-comparison summary");
    const colors = async () => Promise.all(["#comparisonBlueName","#comparisonPinkName"]
      .map(selector=>page.locator(selector).innerText()));
    assert.deepEqual(await colors(),["أصفر","عديم اللون"]);
    await page.locator("#labIndicator").selectOption("none");
    await page.locator("#volumeRange").fill("25");
    assert.equal(await page.locator("#comparisonPH").innerText(),"7.00");
    assert.deepEqual(await colors(),["أخضر","عديم اللون"]);
    await page.locator("#volumeRange").fill("25.01");
    assert.deepEqual(await colors(),["أزرق","وردي فاتح"]);
    assert.equal(await page.locator("#labColorValue").innerText(),"عديم اللون");
    await fit("open indicator comparison");
    await act("#resetLab");
    assert.deepEqual(await colors(),["أصفر","عديم اللون"]);
    await act(".indicator-comparison summary");
    await page.locator("#labIndicator").selectOption("blue");
    console.log(name+": live comparison, equivalence vs endpoint, indicator independence and reset");
    await select("equilibrium");
    await act(".equilibrium-comparison summary");
    const text = selector => page.locator(selector).innerText();
    const time = "[data-equilibrium-time='5']";
    await act(time); await act(time); await act(time);
    assert.equal(await text("#equilibriumState"),"قريب من الاتزان");
    await act("#equilibriumPinReference");
    const pinnedQ = await text("#equilibriumReferenceQ");
    const pinnedNet = await text("#equilibriumReferenceNet");
    await act("[data-equilibrium-add='b']");
    const highQ = Number(await text("#equilibriumLiveQ"));
    assert.ok(highQ>2 && parseFloat(await text("#equilibriumLiveNet"))<0);
    await act(time);
    assert.ok(Number(await text("#equilibriumLiveQ"))<highQ);
    await act("[data-equilibrium-add='a']");
    assert.ok(Number(await text("#equilibriumLiveQ"))<2 && parseFloat(await text("#equilibriumLiveNet"))>0);
    assert.equal(await text("#equilibriumCompareK"),"2.00");
    assert.equal(await text("#equilibriumReferenceQ"),pinnedQ);
    assert.equal(await text("#equilibriumReferenceNet"),pinnedNet);
    assert.deepEqual(await stored(),old);
    await fit("open equilibrium comparison");
    await act("#equilibriumClearReference");
    assert.equal(await text("#equilibriumReferenceQ"),"—");
    await act("#equilibriumPinReference");
    await act("#resetEquilibrium");
    assert.equal(await text("#equilibriumReferenceQ"),"—");
    assert.equal(await text("#equilibriumLiveQ"),"0.000");
    await act(".equilibrium-comparison summary");
    console.log(name+": equilibrium reference, both directions, fixed K and unchanged notebook");
    await select("kinetics");
    await act(".kinetics-comparison summary");
    const milestone = (vessel,n) => text("#kineticsMilestoneStatus"+vessel+n);
    assert.ok(parseFloat(await text("#kineticsMilestoneB1")) < parseFloat(await text("#kineticsMilestoneA1")));
    assert.equal(await milestone("B",1),"لم يبلغها");
    await act("[data-kinetics-time='5']");
    assert.equal(await milestone("A",1),"لم يبلغها");
    assert.equal(await milestone("B",1),"بلغها");
    assert.equal(await milestone("B",2),"لم يبلغها");
    await act("[data-kinetics-time='5']");
    assert.equal(await milestone("B",2),"بلغها");
    await page.locator("#kineticsTempB").selectOption("20");
    assert.equal(await text("#kineticsTime"),"0 s");
    assert.equal(await text("#kineticsMilestoneA2"),await text("#kineticsMilestoneB2"));
    assert.equal(await milestone("B",2),"لم يبلغها");
    for(let step=0;step<3;step++)await act("[data-kinetics-time='15']");
    for(const vessel of ["A","B"]) for(const n of [1,2]) assert.equal(await milestone(vessel,n),"بلغها");
    await act("#resetKinetics");
    assert.equal(await milestone("A",1),"لم يبلغها");
    await fit("open half-life comparison");
    assert.deepEqual(await stored(),old);
    await page.locator("#kineticsTempB").selectOption("50");
    await act(".kinetics-comparison summary");
    console.log(name+": half-life milestones, different and equal temperatures, reset and unchanged notebook");
    await select("galvanic");
    await act(".cell-comparison summary");
    assert.equal(await text("#cellCompareSwapped"),"—");
    await page.locator("#cellBridge").check();
    const predicted = await text("#cellCompareSwapped");
    const standard = await text("#cellCompareStandard");
    const anode = await text("#cellAnode");
    const cathode = await text("#cellCathode");
    assert.equal(await text("#cellCompareCurrent"),"+1.10 V");
    assert.equal(predicted,"-1.10 V");
    await act("#swapCell");
    assert.equal(await text("#cellVoltage"),predicted);
    assert.equal(await text("#cellCompareCurrent"),predicted);
    assert.equal(await text("#cellCompareSwapped"),"+1.10 V");
    assert.equal(await text("#cellCompareStandard"),standard);
    assert.equal(await text("#cellAnode"),anode);
    assert.equal(await text("#cellCathode"),cathode);
    await page.locator("#cellLeft").selectOption("Zn");
    for(const selector of ["#cellCompareCurrent","#cellCompareSwapped"]) assert.equal(await text(selector),"0.00 V");
    assert.equal(await text("#cellCompareStandard"),"0.0000 V");
    await act("#resetCell");
    for(const selector of ["#cellCompareCurrent","#cellCompareSwapped","#cellCompareStandard"]) assert.equal(await text(selector),"—");
    await fit("open galvanic comparison");
    assert.deepEqual(await stored(),old);
    await act(".cell-comparison summary");
    console.log(name+": signed swap prediction, unchanged standard voltage and electrode roles, zero, disconnected and notebook");
    if (name === "mobile") await act("#menuToggle");
    await act('.nav-link[data-view-target="courses"]');
    await page.locator("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await act("#courseMap .course-link[data-course-group='1'][data-course-index='0']");
    await act('#courseLessons [data-lab-experiment="dilution"]');
    assert.equal(await page.locator("#labExperiment").inputValue(),"dilution");
    assert.equal(await text("#dilutionConcentration"),"0.2000 mol/L");
    await act("[data-dilution-water='25']");
    assert.equal(await text("#dilutionVolume"),"50 mL");
    assert.equal(await text("#dilutionConcentration"),"0.1000 mol/L");
    assert.equal(await text("#dilutionSolute"),"5.00 mmol");
    const fluid = await page.locator("#dilutionFluid").evaluate(n=>[n.style.height,getComputedStyle(n).backgroundColor]);
    assert.equal(fluid[0],"50%");
    await act("[data-dilution-water='25']");
    assert.notEqual(await page.locator("#dilutionFluid").evaluate(n=>getComputedStyle(n).backgroundColor),fluid[1]);
    await act("[data-dilution-water='25']");
    assert.equal(await text("#dilutionVolume"),"100 mL");
    assert.equal(await page.locator("[data-dilution-water='5']").isDisabled(),true);
    await page.locator("#dilutionStock").selectOption("0.4");
    assert.equal(await text("#dilutionVolume"),"25 mL");
    await page.locator("#dilutionStock").selectOption("0.2");
    await act("#resetDilution");
    await fit("dilution");
    assert.deepEqual(await stored(),old);
    if (name === "mobile") await act("#menuToggle");
    await act('.nav-link[data-view-target="courses"]');
    await act("#courseMap .course-link[data-course-group='0'][data-course-index='0']");
    await act('#courseLessons [data-lab-experiment="qualitative"]');
    assert.equal(await page.locator("#labExperiment").inputValue(),"qualitative");
    const well = (sample, reagent) => "qualitative-"+sample+"-"+reagent;
    const assay = (sample, reagent) => act("[data-qualitative-well='"+well(sample,reagent)+"']");
    const result = (sample, reagent) => text("#"+well(sample,reagent));
    assert.equal(await result("unknown","calcium"),"لم يُختبر");
    await assay("unknown","calcium");
    assert.equal(await result("unknown","calcium"),"ظهر راسب");
    await assay("chloride","calcium");
    assert.equal(await result("chloride","calcium"),"لم يظهر راسب");
    await assay("chloride","silver");
    assert.equal(await result("chloride","silver"),"ظهر راسب");
    await page.locator("#qualitativeSample").selectOption("b");
    assert.equal(await result("unknown","calcium"),"لم يُختبر");
    assert.equal(await result("chloride","silver"),"ظهر راسب");
    await assay("unknown","silver");
    assert.equal(await result("unknown","silver"),"لم يظهر راسب");
    await page.locator("#qualitativeSample").selectOption("c");
    await assay("unknown","silver");
    assert.equal(await result("unknown","silver"),"ظهر راسب");
    await page.locator("#qualitativeSample").selectOption("a");
    await act("#resetQualitative");
    assert.equal(await result("chloride","silver"),"لم يُختبر");
    await fit("qualitative matrix");
    assert.deepEqual(await stored(),old);
    if (name === "mobile") await act("#menuToggle");
    await act('.nav-link[data-view-target="courses"]');
    await act("#courseStageSelector [data-year-select='2']");
    await act("[data-course-group='0'][data-course-index='2']");
    await act('#courseLessons [data-lab-experiment="gravimetry"]');
    assert.equal(await page.locator("#labExperiment").inputValue(),"gravimetry");
    const grav = step => "[data-grav-step='"+step+"']";
    const finishGrav = async () => {
      for(const step of ["precipitate","filter","dry","confirm","calculate"]) await act(grav(step));
    };
    assert.equal(await page.locator(grav("calculate")).isDisabled(),true);
    await act(grav("tare"));
    assert.equal(await page.locator("#gravTransfer").isDisabled(),true);
    assert.equal(await text("#gravTareMass"),"1250.00 mg");
    await act(grav("precipitate")); await act(grav("filter"));
    assert.equal(await text("#gravWetMass"),"1470.17 mg");
    assert.equal(await text("#gravDryNet"),"—");
    await act(grav("dry"));
    assert.equal(await page.locator(grav("calculate")).isDisabled(),true);
    await act(grav("confirm"));
    assert.equal(await text("#gravDryFirst"),await text("#gravDrySecond"));
    await act(grav("calculate"));
    assert.equal(await text("#gravDryNet"),"200.17 mg");
    assert.equal(await text("#gravCalciumAmount"),"2.000 mmol");
    assert.equal(await text("#gravCalciumMass"),"80.16 mg");
    await fit("gravimetry at completion");
    await save("قياس العيّنة أ بعد نقل كامل");
    await act("#resetGravimetry");
    assert.equal(await page.locator("#gravTransfer").isEnabled(),true);
    assert.equal(await text("#gravCalciumMass"),"—");
    await page.locator("#gravTransfer").selectOption("loss");
    if (name === "mobile") await act("#menuToggle");
    await act('.nav-link[data-view-target="courses"]');
    await act("#courseStageSelector [data-year-select='2']");
    await act("[data-course-group='0'][data-course-index='3']");
    await act('#courseLessons [data-lab-experiment="calorimetry"]');
    assert.equal(await page.locator("#labExperiment").inputValue(),"calorimetry");
    assert.equal(await text("#calFinalTemp"),"—");
    await page.locator("#calPrediction").fill("101");
    await act("#calMix");
    assert.equal(await text("#calFinalTemp"),"—");
    await page.locator("#calPrediction").fill("38");
    await act("#calMix");
    assert.equal(await text("#calFinalTemp"),"40.00 °C");
    assert.equal(await text("#calRecordedPrediction"),"38.00 °C");
    assert.equal(await text("#calPredictionDelta"),"+2.00 °C");
    assert.equal(await text("#calQHot"),"-8368.00 J");
    assert.equal(await text("#calQCold"),"+8368.00 J");
    assert.equal(await text("#calQVessel"),"0.00 J");
    assert.equal(await text("#calQTotal"),"0.00 J");
    assert.equal(await page.locator("#calPrediction").isDisabled(),true);
    await fit("calorimetry mixed");
    await save("القياس في الوعاء المثالي");
    await act("#resetCalorimetry");
    assert.equal(await text("#calFinalTemp"),"—");
    assert.equal(await page.locator("#calPrediction").inputValue(),"");
    await page.locator("#calVesselCapacity").selectOption("100");
    const changed = new Map();
    for (const [mode,panel,action,readout] of experiments) {
      await select(mode);
      assert.deepEqual(await page.locator("#view-lab > div[id$='Experiment']").evaluateAll(nodes => nodes.filter(n=>!n.hidden).map(n=>n.id)),[panel+"Experiment"],mode);
      const before = await page.locator(readout).textContent();
      if (mode === "coordination") await page.locator(action).selectOption("cobalt-en");
      else await act(action);
      if (mode === "gravimetry") await finishGrav();
      const after = await page.locator(readout).textContent();
      assert.notEqual(after,before,mode+" must change its reading");
      changed.set(mode,after);
      await fit(mode);
      await save("قراءة التكامل "+mode);
    }
    for (const [mode,,,readout] of experiments) {
      await select(mode);
      assert.equal(await page.locator(readout).textContent(),changed.get(mode),mode+" lost its state");
      if (mode === "equilibrium") {
        await act("[data-equilibrium-time='5']");
        const bar = page.locator("#equilibriumBarB");
        const visual = await bar.evaluate(node=>{
          const style = getComputedStyle(node);
          return {color:style.backgroundColor, width:parseFloat(style.width)};
        });
        assert.equal(visual.color,"rgb(240, 195, 100)","computed equilibrium B bar color");
        assert.ok(visual.width>0,"the B bar must have a rendered width");
      }
    }
    await select("titration");
    await page.locator("#labUnknownSample").check();
    assert.equal(await page.locator("#labEquivalence").isHidden(),true);
    assert.equal(await page.locator("#labEquivalence").textContent(),"");
    assert.match(await text("#labSampleLabel"),/مجهولة التركيز/);
    assert.equal(await page.locator("#labMeasureEndpoint").isDisabled(),true);
    await page.locator("#volumeRange").fill("20");
    await page.locator("#labIndicator").selectOption("none");
    assert.equal(await page.locator("#labMeasureEndpoint").isDisabled(),true);
    await page.locator("#labIndicator").selectOption("pink");
    assert.equal(await text("#labColorValue"),"وردي");
    await act("#labMeasureEndpoint");
    assert.equal(await text("#labObservedEndpoint"),"20.000 mL");
    assert.equal(await text("#labEstimatedConcentration"),"0.0800 mol/L");
    await page.locator("#volumeRange").fill("21");
    assert.equal(await text("#labObservedEndpoint"),"20.000 mL");
    await fit("unknown titration");
    await save("قراءة العينة المجهولة");
    const unknown = (await stored())[0];
    assert.equal(unknown.readings.find(r=>r.label==="تركيز الحمض المقدّر").value,"0.0800 mol/L");
    assert.equal(unknown.readings.find(r=>r.label==="حجم النهاية المرصود").value,"20.000 mL");
    assert.equal(unknown.readings.some(r=>r.label==="حجم التكافؤ"),false);
    assert.equal(unknown.readings.some(r=>r.value.includes("0.0736")),false);
    await page.locator("#labConcentration").selectOption("0.20");
    assert.equal(await text("#labObservedEndpoint"),"—");
    await page.locator("#labUnknownSample").uncheck();
    assert.equal(await page.locator("#labUnknownPanel").isHidden(),true);
    assert.match(await text("#labEquivalence"),/12.500 mL/);
    await page.locator("#labConcentration").selectOption("0.10");
    await page.locator("#labUnknownSample").check();
    assert.equal(await page.locator("#labAddTrial").isDisabled(),true);
    const appendTrial = async volume => {
      await page.locator("#volumeRange").fill(volume);
      await act("#labMeasureEndpoint");
      assert.equal(await page.locator("#labAddTrial").isEnabled(),true);
      await act("#labAddTrial");
      assert.equal(await text("#volumeValue"),"0.000");
      assert.equal(await page.locator("#labAddTrial").isDisabled(),true);
    };
    await appendTrial("18.401");
    assert.equal(await text("#labTrialMean"),"—");
    for(const selector of ["#labUnknownSample","#labConcentration","#labAcid","#labBase","#labIndicator"]){
      assert.equal(await page.locator(selector).isDisabled(),true);
    }
    await appendTrial("18.601");
    await appendTrial("20");
    const choices = page.locator("#labTrialRows input");
    await choices.nth(2).uncheck();
    assert.equal(await text("#labTrialCount"),"2 / 3");
    assert.equal(await text("#labTrialMean"),"0.0740 mol/L");
    assert.equal(await text("#labTrialSpread"),"0.200 mL");
    await choices.nth(0).uncheck();
    assert.equal(await text("#labTrialMean"),"—");
    await choices.nth(0).check();
    await select("dilution"); await select("titration");
    assert.equal(await text("#labTrialCount"),"2 / 3");
    await fit("titration series");
    await save("استبعدت المحاولة الثالثة لأن اللون كان أشد");
    const series = (await stored())[0];
    const byLabel = Object.fromEntries(series.readings.map(r=>[r.label,r.value]));
    assert.deepEqual([byLabel["المحاولة 1"],byLabel["المحاولة 2"],byLabel["المحاولة 3"]],
      ["18.401 mL · 0.0736 mol/L · محتسبة","18.601 mL · 0.0744 mol/L · محتسبة","20.000 mL · 0.0800 mol/L · مستبعدة"]);
    assert.equal(byLabel["متوسط التركيز المقدّر"],"0.0740 mol/L");
    assert.equal(byLabel["مدى أحجام النهاية"],"0.200 mL");
    for(const absent of ["حجم التكافؤ","حجم القاعدة المضاف","درجة الحموضة pH","تركيز الحمض المقدّر"]){
      assert.equal(Object.hasOwn(byLabel,absent),false);
    }
    await act("#labClearTrials");
    assert.equal(await page.locator("#labTrialTable").isHidden(),true);
    assert.equal(await page.locator("#labConcentration").isEnabled(),true);
    await page.locator("#labUnknownSample").uncheck();
    const records = await stored();
    assert.equal(records.length,25);
    const thermal = records.filter(r=>r.experiment==="calorimetry");
    assert.equal(thermal.length,2);
    const getReading = (r,label) => r.readings.find(x=>x.label===label).value;
    assert.equal(getReading(thermal[0],"درجة حرارة الاتزان"),"37.87 °C");
    assert.equal(getReading(thermal[0],"السعة الحرارية للوعاء"),"100 J/K");
    assert.equal(getReading(thermal[0],"مجموع الحرارة الصافي"),"0.00 J");
    assert.equal(getReading(thermal[0],"توقّع حرارة الاتزان"),"—");
    assert.equal(getReading(thermal[1],"درجة حرارة الاتزان"),"40.00 °C");
    const gravity = records.filter(r=>r.experiment==="gravimetry");
    assert.equal(gravity.length,2);
    const mass = record => record.readings.find(r=>r.label==="كتلة الكالسيوم المقدّرة").value;
    assert.equal(mass(gravity[0]),"72.14 mg");
    assert.equal(mass(gravity[1]),"80.16 mg");
    const qualitative = records.find(record => record.experiment === "qualitative");
    assert.equal(qualitative.readings.length,9);
    assert.equal(qualitative.readings.find(r=>r.label==="العينة المجهولة مع كاشف الكالسيوم").value,"ظهر راسب");
    assert.equal(qualitative.readings.find(r=>r.label==="العينة المجهولة مع كاشف الفضة").value,"لم يُختبر");
    assert.deepEqual(records.slice(experiments.length+4),old);
    assert.deepEqual(new Set(records.map(r=>r.experiment)),new Set(experiments.map(e=>e[0])));
    await page.reload();
    assert.deepEqual(await stored(),records);
    assert.equal(await page.locator("#notebookEntries details").count(),25);
    assert.equal(await page.locator("#notebookChartExperiment option[value=qualitative]").count(),0);
    for (const [mode,,,,metric] of experiments.filter(x=>x[4])) {
      await page.locator("#notebookChartExperiment").selectOption(mode);
      await page.locator("#notebookChartMetric").selectOption(metric);
      assert.equal(await page.locator("#notebookChart li").count(),mode==="titration" ? 3 : ["chromatography","gravimetry","calorimetry"].includes(mode) ? 2 : 1,mode+" chart");
      assert.ok(await page.locator("#notebookChart li bdi").first().innerText());
    }
    await page.locator("#notebookChartExperiment").selectOption("titration");
    await page.locator("#notebookChartMetric").selectOption("تركيز الحمض المقدّر");
    assert.equal(await page.locator("#notebookChart li").count(),1);
    await page.locator("#notebookChartMetric").selectOption("متوسط التركيز المقدّر");
    assert.equal(await page.locator("#notebookChart li").count(),1);
    await act("#notebookEntries details:first-child summary");
    await act("#notebookEntries details:first-child .notebook-report-button");
    assert.match(await page.locator("#notebookReportContent").innerText(),/استبعدت المحاولة الثالثة/);
    assert.match(await page.locator("#notebookReportContent").innerText(),/0\.0740 mol\/L/);
    await close();
    await act("#notebookEntries details:has-text('قراءة التكامل calorimetry') summary");
    await act("#notebookEntries details:has-text('قراءة التكامل calorimetry') .notebook-report-button");
    assert.match(await page.locator("#notebookReportContent").innerText(), /قراءة التكامل calorimetry/);
    const [download] = await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
    assert.match(download.suggestedFilename(), /^chemistry-lab-report-\d{4}-\d{2}-\d{2}\.txt$/);
    const bytes = readFileSync(await download.path());
    assert.deepEqual([...bytes.subarray(0,3)],[239,187,191]);
    assert.match(bytes.toString("utf8"), /قراءة التكامل calorimetry/);
    await page.emulateMedia({media:"print"});
    assert.equal(await page.locator(".notebook-report-sheet").isVisible(),true);
    assert.equal(await page.locator(".notebook-report-actions").isVisible(),false);
    const pdf = await page.pdf();
    assert.equal(pdf.subarray(0,5).toString(),"%PDF-");
    await page.emulateMedia({media:"screen"});
    await close();
    await fit("notebook");
    if (name === "mobile") await act("#menuToggle");
    await act('.nav-link[data-view-target="courses"]');
    await page.locator("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
    await page.locator('#courseStageSelector [data-year-select="4"]').click();
    await page.getByRole("button", {name:/التحليل الآلي 1/}).click();
    await act("[data-open-calibration]");
    await page.waitForFunction(() => document.activeElement.id === "spectrumCalibrationHeading");
    assert.equal(await page.locator("#labExperiment").inputValue(),"spectroscopy");
    assert.ok(await page.locator("#calibrationMeasureStandard").isDisabled());
    assert.ok(await page.locator("#calibrationMeasureUnknown").isDisabled());
    await act("#calibrationBlank");
    async function measureStandard(c) {
      await page.locator("#calibrationStandard").selectOption(String(c));
      await act("#calibrationMeasureStandard");
    }
    await measureStandard(2); await measureStandard(2); await measureStandard(5);
    assert.equal(await page.locator("#calibrationRows tr").count(),2);
    assert.ok(await page.locator("#calibrationMeasureUnknown").isDisabled());
    await measureStandard(8);
    await act("#calibrationMeasureUnknown");
    assert.equal(await text("#calibrationUnknownA"),"0.5650");
    assert.equal(await text("#calibrationEstimate"),"—");
    assert.match(await text("#calibrationStatus"),/خارج مجال المعايير/);
    await measureStandard(14);
    assert.equal(await text("#calibrationUnknownA"),"—");
    assert.equal(await text("#calibrationEquation"),"A = 0.05000c + 0.00000");
    await page.locator("#spectrumWavelength").fill("580");
    await page.locator("#spectrumLength").selectOption("2");
    await act("#calibrationMeasureUnknown");
    assert.equal(await text("#calibrationEstimate"),"11.30 µmol/L");
    assert.equal(await page.locator("#calibrationChart").evaluate(canvas => canvas
      .getContext("2d").getImageData(290,89,18,16).data.some((v,i,a) =>
        i % 4 === 0 && v === 146 && a[i+1] === 59 && a[i+2] === 113 && a[i+3] === 255)),true);
    await fit("open calibration");
    await select("dilution"); await select("spectroscopy");
    assert.equal(await text("#calibrationEstimate"),"11.30 µmol/L");
    await save("أضفت معيارًا يحيط بقراءة العينة");
    const withCalibration = await stored();
    assert.deepEqual(withCalibration.slice(1),records);
    const measurement = withCalibration[0];
    assert.equal(measurement.experiment,"spectroscopy");
    assert.equal(getReading(measurement,"تركيز العيّنة المقدّر"),"11.30 µmol/L");
    assert.equal(getReading(measurement,"معيار بتركيز 14 µmol/L"),"0.7000");
    assert.equal(getReading(measurement,"الطول الموجي للمعايرة"),"525 nm");
    assert.equal(measurement.readings.some(r=>r.label==="تركيز الصبغة"),false);
    await act("#calibrationReset");
    assert.ok(await page.locator("#calibrationMeasureStandard").isDisabled());
    assert.equal(await page.locator("#calibrationRows tr").count(),0);
    await page.reload();
    assert.deepEqual(await stored(),withCalibration);
    await page.locator("#notebookChartExperiment").selectOption("spectroscopy");
    await page.locator("#notebookChartMetric").selectOption("تركيز العيّنة المقدّر");
    assert.equal(await page.locator("#notebookChart li").count(),1);
    await act("#notebookEntries details:first-child summary");
    await act("#notebookEntries details:first-child .notebook-report-button");
    assert.match(await text("#notebookReportContent"),/11\.30 µmol\/L/);
    const [calibrationDownload] = await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
    assert.match(readFileSync(await calibrationDownload.path(),"utf8"),/11\.30 µmol\/L/);
    await page.emulateMedia({media:"print"});
    assert.equal((await page.pdf()).subarray(0,5).toString(),"%PDF-");
    await page.emulateMedia({media:"screen"});
    await close();
    console.log(name+": Year 4 curriculum, out-of-range and recovery, calibrated result, chart and exports, 26 retained records");
    for (const [course,mode] of [["الكيمياء الحركية","kinetics"],["الكيمياء الكهربائية","galvanic"],["الكيمياء التناسقية 1","coordination"]]) {
      if (name === "mobile") await act("#menuToggle");
      await act('.nav-link[data-view-target="courses"]');
      await page.locator("#curriculumSelect").selectOption("baghdad-csw-2025-2026");
      await act('#courseStageSelector [data-year-select="3"]');
      await page.getByRole("button",{name:new RegExp(course)}).click();
      await act('#courseLessons [data-lab-experiment="'+mode+'"]:not([data-open-formation]):not([data-open-meter-bench]):not([data-open-kinetics-sampling])');
      assert.equal(await page.locator("#labExperiment").inputValue(),mode);
    }
    await page.locator("#coordinationComplex").selectOption("platinum");
    assert.match(await text("#coordinationArrangement"),/cis.*90°/);
    await page.locator("#coordinationChlorideSite").selectOption("2");
    assert.match(await text("#coordinationArrangement"),/trans.*180°/);
    assert.equal(await text("#coordinationNumber"),"4");
    assert.equal(await page.locator(".coordination-bond").count(),4);
    await save("مقارنة موضعي الكلوريد");
    await page.locator("#coordinationComplex").selectOption("cobalt-ammine");
    assert.equal(await text("#coordinationLigandCount"),"6");
    assert.equal(await text("#coordinationNumber"),"6");
    await page.locator("#coordinationComplex").selectOption("cobalt-en");
    assert.equal(await text("#coordinationLigandCount"),"3");
    assert.equal(await text("#coordinationNumber"),"6");
    assert.equal(await page.locator(".coordination-bond").count(),6);
    assert.equal(await page.locator(".coordination-chelate").count(),3);
    assert.ok(await page.locator("#coordinationChlorideSite").isHidden());
    assert.ok(await page.locator("#coordinationChlorideControl").isHidden());
    await fit("coordination");
    await save("ثلاثة ليغاندات وستة مواقع");
    const withCoordination = await stored();
    assert.equal(getReading(withCoordination[0],"عدد الليغاندات"),"3");
    assert.match(getReading(withCoordination[1],"وضع الكلوريدين والزاوية"),/trans.*180°/);
    assert.deepEqual(withCoordination.slice(2),withCalibration);
    await page.reload();
    assert.deepEqual(await stored(),withCoordination);
    console.log(name+": Year 3 Baghdad links, cis/trans, counted donor sites, 28 records retained");
    assert.deepEqual(errors,[]);
    console.log(name+": 13 interactions and retained states, calorimetry energy balance, 8 baseline records, 25 persisted records, charts, TXT/PDF, no overflow or page errors");
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE, headless:true});
  try {
    console.log("Chromium "+browser.version());
    for (const [name,settings] of variants) await exercise(browser,name,settings);
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
