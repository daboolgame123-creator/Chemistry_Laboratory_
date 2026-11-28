/* Real Chromium, without network; set PLAYWRIGHT_MODULE and CHROMIUM_EXECUTABLE if needed. */
"use strict";
const assert=require("node:assert/strict");
const {join}=require("node:path"),{readFileSync}=require("node:fs"),{pathToFileURL}=require("node:url");
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright");
const key="chemistry-lab-notebook-v1";
const historical={title:"سجل سابق",experiment:"titration",note:"LEGACY-QA-13",recordedAt:"2026-01-10T10:00:00.000Z",readings:[{label:"درجة الحموضة pH",value:"7.00"}]};
const variants=[[320,780],[360,820],[1280,900]];

(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const [width,height] of variants){
   const page=await browser.newPage({viewport:{width,height},isMobile:width<400,hasTouch:width<400,acceptDownloads:true,reducedMotion:"reduce"});
   const errors=[], external=[];
   page.on("pageerror",e=>errors.push(e.message));
   await page.route(/^https?:/,r=>{external.push(r.request().url());return r.abort();});
   const loc=q=>page.locator(q),act=q=>width<400?loc(q).tap():loc(q).click(),text=q=>loc(q).innerText();
   const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
   const fit=label=>page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth])
     .then(([scroll,client])=>assert.ok(scroll<=client+1,label+" overflow "+scroll+"/"+client));
   async function open(q,mode){
    await act("#openExperimentCatalog");
    await loc("#experimentSearch").fill(q);
    await act('[data-catalog-mode="'+mode+'"]');
    assert.equal(await loc("#labExperiment").inputValue(),mode);
   }
   async function save(note){
    await act(".notebook-link");
    await page.waitForFunction(()=>document.activeElement.id==="notebookTitle");
    await loc("#notebookNote").fill(note);
    await act("#notebookForm button");
    await page.waitForFunction(()=>document.querySelector("#notebookNote").value==="");
   }
   await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
   await page.evaluate(([k,row])=>localStorage.setItem(k,JSON.stringify([row])),[key,historical]);await page.reload();
   await open("حمض","titration");
   await loc("#titrationObserve").check();
   await act("#titrationRecordObservation");
   await act('[data-add-volume="1"]');
   await act("#titrationRecordObservation");
   await fit("titration");
   await save("JOURNEY-TIT");
   await open("فصل","chromatography");
   await act("#chromMeasureHeading");
   await loc("#chromDistance").fill("4");
   await act("#chromFreezeSheet");
   await loc("#chromMeasureCursor").fill("4");
   await act("#chromSetMarker");
   await loc("#chromMeasureCursor").fill("1.1");
   await act("#chromSetMarker");
   await fit("chromatography");
   await save("JOURNEY-CHR");
   await open("مطياف","spectroscopy");
   await act("#opticsBenchHeading");
   await act("#opticsBlankCup");await act("#opticsLid");await act("#opticsSetReference");
   await act("#opticsLid");await act("#opticsSampleCup");await act("#opticsLid");await act("#opticsMeasure");
   await fit("spectroscopy");
   await save("JOURNEY-OPT");
   await open("فولتميتر","galvanic");
   await act("#voltmeterBenchHeading");
   await loc("#meterRedLead").selectOption("right");
   await loc("#meterBlackLead").selectOption("left");
   assert.ok(await loc("#meterTakeReading").isDisabled());
   await loc("#cellBridge").check();
   await act("#meterTakeReading");
   assert.equal(await text("#meterMeasured"),"+1.10 V");
   const roles=[await text("#cellAnode"),await text("#cellCathode")];
   await act("#meterReverseLeads");
   await act("#meterTakeReading");
   assert.equal(await text("#meterMeasured"),"-1.10 V");
   assert.deepEqual([await text("#cellAnode"),await text("#cellCathode")],roles);
   await fit("galvanic");
   await save("JOURNEY-GAL");
   await open("حركية","kinetics");
   await act("#kineticsSamplingHeading");
   await act("#kineticsCapture");
   await act('[data-kinetics-time="5"]');
   await act("#kineticsCapture");
   assert.equal(await text("#kineticsEstimatedA"),"—");
   await act('[data-kinetics-time="15"]');
   await act("#kineticsCapture");
   assert.equal(await text("#kineticsEstimatedA"),"0.04000 s⁻¹");
   assert.ok(Number.parseFloat(await text("#kineticsEstimatedB"))>.04);
   await fit("kinetics");
   await save("JOURNEY-KIN");
   const data=await state();
   assert.deepEqual(data.map(r=>r.note),["JOURNEY-KIN","JOURNEY-GAL","JOURNEY-OPT","JOURNEY-CHR","JOURNEY-TIT","LEGACY-QA-13"]);
   assert.deepEqual(data.at(-1),historical);
   assert.ok(data[0].readings.some(r=>r.value==="0.04000 s⁻¹"));
   assert.ok(data[0].readings.some(r=>r.label==="قياس الحركية 3"&&r.value.startsWith("20 s")));
   for(const value of ["+1.10 V","-1.10 V"])assert.ok(data[1].readings.some(r=>r.value.endsWith(value)));
   assert.ok(data[2].readings.some(r=>r.label==="امتصاصية العيّنة المقاسة"&&r.value==="0.5000"));
   assert.ok(data[3].readings.some(r=>r.value==="1.10 cm · R_F 0.275"));
   assert.ok(data[4].readings.some(r=>r.label==="رصد السحّاحة 2"&&r.value.startsWith("1.000 mL")));
   assert.ok(!data[4].readings.some(r=>/درجة الحموضة|حجم التكافؤ/.test(r.label)));
   await open("معايرة","titration");
   assert.equal(await loc("#titrationEvidenceRows li").count(),2);
   await open("فصل","chromatography");
   assert.equal(await text("#chromMeasuredFront"),"4.00 cm");
   await open("مطياف","spectroscopy");
   assert.equal(await text("#opticsAbsorbance"),"0.5000");
   await open("فولتميتر","galvanic");
   assert.equal(await loc("#meterReadings tr").count(),2);
   await open("حركية","kinetics");
   assert.equal(await loc("#kineticsSamples tr").count(),3);
   await page.reload();
   assert.deepEqual(await state(),data);
   await act(".notebook-link");
   for(const [i,tag] of data.map((r,i)=>[i,r.note])){
    const row="#notebookEntries details:nth-child("+(i+1)+")";
    await act(row+" summary");
    await act(row+" .notebook-report-button");
    assert.match(await text("#notebookReportContent"),new RegExp(tag));
    const isolated=await loc('#notebookReportContent dd bdi[dir="ltr"]').allTextContents();
    if (tag==="JOURNEY-GAL")for(const voltage of ["+1.10 V","-1.10 V"])assert.ok(isolated.includes(voltage));
    if (tag==="JOURNEY-OPT")assert.ok(isolated.includes("525 nm")&&isolated.includes("1 cm"));
    const [download]=await Promise.all([page.waitForEvent("download"),act("#downloadNotebookReport")]);
    const bytes=readFileSync(await download.path());
    assert.deepEqual([...bytes.subarray(0,3)],[239,187,191]);
    assert.match(bytes.toString("utf8"),new RegExp(tag));
    const pdf=await page.pdf({format:"A4"});
    assert.equal(pdf.subarray(0,5).toString(),"%PDF-");
    if(process.env.CHEM_JOURNEY_PDF_DIR){
     require("node:fs").writeFileSync(join(process.env.CHEM_JOURNEY_PDF_DIR,width+"-"+tag+".pdf"),pdf);
    }
    await loc("#notebookReport").press("Escape");
    assert.ok(await loc("#notebookReport").isHidden());
   }
   assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
   console.log(width+"px: catalog → five guided experiments → notebook and 6 TXT/PDF reports, old record intact, no external requests");
   await page.close();
  }
  console.log("Chromium "+browser.version());
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
