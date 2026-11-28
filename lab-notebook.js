(function(){
  "use strict";

  const storageKey = "chemistry-lab-notebook-v1";
  const dateFormatter = new Intl.DateTimeFormat("ar-IQ", {dateStyle: "medium", timeStyle: "short"});
  const form = document.getElementById("notebookForm");
  const note = document.getElementById("notebookNote");
  const entries = document.getElementById("notebookEntries");
  const status = document.getElementById("notebookStatus");
  const report = document.getElementById("notebookReport");
  const reportContent = document.getElementById("notebookReportContent");
  const reportTitle = "تقرير تجربة محاكاة";
  const reportSource = "المصدر: قراءات من محاكاة مختبر الكيمياء الافتراضي.";
  let reportRecord;
  const experiment = document.getElementById("labExperiment");
  const chartExperiment = document.getElementById("notebookChartExperiment");
  const chartMetric = document.getElementById("notebookChartMetric");
  const chart = document.getElementById("notebookChart");
  const chartStatus = document.getElementById("notebookChartStatus");
  const chartLimit = 12;
  let chartRecords = [];

  const productReadings = [
    ["العينة الابتدائية", "productSample"], ["المحلول المضاف", "productReagent"],
    ["معادلة التفاعل", "productEquation"], ["الكمية المضافة", "reagentAdded"],
    ["كمية الناتج النظرية", "productAmount"], ["المتبقي من مادة الكأس", "productRemaining"],
    ["فائض المحلول المضاف", "productExcess"], ["الملاحظة الآلية", "productAppearance"]
  ];
  const experimentReadings = {
    titration: [
      ["العينة الابتدائية", "labSampleLabel"], ["القاعدة وتركيزها", "labBuretteLabel"],
      ["الدليل", "labIndicator"], ["حجم القاعدة المضاف", "volumeValue", "mL"],
      ["درجة الحموضة pH", "phValue"], ["حجم التكافؤ", "labEquivalence"],
      ["حالة المعايرة", "titrationState"], ["اللون", "labColorValue"]
    ],
    precipitation: productReadings,
    gas: productReadings,
    chromatography: [
      ["عينة الصبغة", "chromSample"], ["الطور المتحرك", "chromSolvent"],
      ["مسافة جبهة الطور", "chromDistanceValue"]
    ],
    equilibrium: [
      ["الزمن المحاكى", "equilibriumTime"], ["مجموع المادتين", "equilibriumTotal"],
      ["كمية A", "equilibriumAmountA"], ["كمية B", "equilibriumAmountB"],
      ["سرعة A → B", "equilibriumForward"], ["سرعة B → A", "equilibriumReverse"],
      ["صافي سرعة تكوّن B", "equilibriumNet"], ["حاصل التفاعل Q", "equilibriumQuotient"],
      ["ثابت الاتزان K", "equilibriumConstant"], ["حالة المزيج", "equilibriumState"]
    ],
    kinetics: [
      ["زمن الوعاءين", "kineticsTime"], ["حرارة الوعاء الأول", "kineticsTempA"],
      ["حرارة الوعاء الثاني", "kineticsTempB"], ["المتبقي في الأول", "kineticsRemainingA"],
      ["المتبقي في الثاني", "kineticsRemainingB"], ["ثابت السرعة في الأول", "kineticsRateA"],
      ["ثابت السرعة في الثاني", "kineticsRateB"], ["زمن النصف في الأول", "kineticsHalfLifeA"],
      ["زمن النصف في الثاني", "kineticsHalfLifeB"],
      ["المستهلك في الأول", "kineticsConsumedA"], ["المستهلك في الثاني", "kineticsConsumedB"],
      ["معدل الاستهلاك اللحظي في الأول", "kineticsInstantaneousA"], ["معدل الاستهلاك اللحظي في الثاني", "kineticsInstantaneousB"]
    ],
    galvanic: [
      ["نصف الخلية الأيسر", "cellLeft"], ["نصف الخلية الأيمن", "cellRight"],
      ["الجسر الملحي", "cellBridge"], ["قراءة الفولتميتر", "cellVoltage"],
      ["المصعد", "cellAnode"], ["المهبط", "cellCathode"], ["حالة الخلية", "cellStatus"],
      ["جهد الاختزال القياسي للأيسر", "cellLeftPotential"], ["جهد الاختزال القياسي للأيمن", "cellRightPotential"],
      ["جهد الخلية القياسي", "cellStandardVoltage"], ["اتجاه الإلكترونات عند توصيل حمل", "cellElectronDirection"],
      ["اتجاه الأيونات عند مرور التيار", "cellIonDirection"], ["نصف تفاعل الأكسدة", "cellAnodeReaction"],
      ["نصف تفاعل الاختزال", "cellCathodeReaction"]
    ],
    qualitative: [["رمز العينة المجهولة", "qualitativeSample"]],
    calorimetry: [
      ["كتلة الماء الساخن", "calHotMass"], ["كتلة الماء البارد", "calColdMass"],
      ["حرارة الماء الساخن أولًا", "calHotTemp"], ["حرارة الماء البارد أولًا", "calColdTemp"],
      ["السعة الحرارية للوعاء", "calVesselCapacity"], ["درجة حرارة الاتزان", "calFinalTemp"],
      ["توقّع حرارة الاتزان", "calRecordedPrediction"], ["المرصود ناقص التوقّع", "calPredictionDelta"],
      ["الحرارة إلى الماء الساخن", "calQHot"], ["الحرارة إلى الماء البارد", "calQCold"],
      ["الحرارة إلى الوعاء", "calQVessel"], ["مجموع الحرارة الصافي", "calQTotal"]
    ],
    gravimetry: [
      ["العيّنة", "gravSample"], ["حالة النقل الافتراضي", "gravTransfer"], ["مرحلة القياس", "gravStage"],
      ["كتلة الوعاء الفارغ", "gravTareMass"], ["الوعاء والراسب الرطب", "gravWetMass"],
      ["الوزن الجاف الأول", "gravDryFirst"], ["الوزن الجاف الثاني", "gravDrySecond"],
      ["كتلة الراسب الجاف", "gravDryNet"], ["كمية الكالسيوم المقدّرة", "gravCalciumAmount"],
      ["كتلة الكالسيوم المقدّرة", "gravCalciumMass"]
    ],
    dilution: [
      ["تركيز المحلول الأصلي", "dilutionStock"], ["الحجم الابتدائي", "dilutionInitialVolume"],
      ["الماء المضاف", "dilutionWater"], ["الحجم الكلي", "dilutionVolume"],
      ["كمية المذاب", "dilutionSolute"], ["التركيز بعد التخفيف", "dilutionConcentration"]
    ],
    coordination: [
      ["صيغة المعقّد", "coordinationFormula"], ["الهندسة", "coordinationGeometry"],
      ["عدد الليغاندات", "coordinationLigandCount"], ["العدد التناسقي", "coordinationNumber"],
      ["وضع الكلوريدين والزاوية", "coordinationArrangement"]
    ],
    spectroscopy: [
      ["الطول الموجي", "spectrumWavelengthValue"], ["تركيز الصبغة", "spectrumConcentrationValue"],
      ["طول المسار", "spectrumLength"], ["الامتصاصية", "spectrumAbsorbance"],
      ["النفاذية", "spectrumTransmittance"], ["نسبة الضوء الممتص", "spectrumAbsorbed"],
      ["معامل الامتصاص المولي", "spectrumCoefficient"]
    ]
  };

  const chartMetrics = {
    titration: [["phValue", ""], ["volumeValue", "mL"], ["حجم النهاية المرصود", "mL"], ["تركيز الحمض المقدّر", "mol/L"],
      ["متوسط التركيز المقدّر", "mol/L"], ["مدى أحجام النهاية", "mL"]],
    precipitation: [["productAmount", "mmol"], ["reagentAdded", "mmol"], ["productRemaining", "mmol"], ["productExcess", "mmol"]],
    gas: [["productAmount", "mmol"], ["reagentAdded", "mmol"], ["productRemaining", "mmol"], ["productExcess", "mmol"]],
    chromatography: [
      ["chromDistanceValue", "cm"],
      ["بقعة ١ أحمر", "cm"], ["بقعة ٢ أزرق", "cm"], ["بقعة ٣ أصفر", "cm"],
      ["عامل الإعاقة R_F · بقعة ١ أحمر", ""], ["عامل الإعاقة R_F · بقعة ٢ أزرق", ""], ["عامل الإعاقة R_F · بقعة ٣ أصفر", ""]
    ],
    equilibrium: [["equilibriumAmountA", "mmol"], ["equilibriumAmountB", "mmol"], ["equilibriumForward", "mmol/s"], ["equilibriumReverse", "mmol/s"], ["equilibriumNet", "mmol/s"], ["equilibriumQuotient", ""]],
    kinetics: [["kineticsRemainingA", "%"], ["kineticsRemainingB", "%"], ["kineticsRateA", "s⁻¹"], ["kineticsRateB", "s⁻¹"],
      ["kineticsConsumedA", "%"], ["kineticsConsumedB", "%"], ["kineticsInstantaneousA", "%/s"], ["kineticsInstantaneousB", "%/s"],
      ["kineticsHalfLifeA", "s"], ["kineticsHalfLifeB", "s"]],
    galvanic: [["cellVoltage", "V"], ["cellStandardVoltage", "V"], ["cellLeftPotential", "V"], ["cellRightPotential", "V"]],
    calorimetry: [["calFinalTemp", "°C"], ["calQHot", "J"], ["calQCold", "J"], ["calQVessel", "J"], ["calPredictionDelta", "°C"]],
    gravimetry: [["gravDryNet", "mg"], ["gravCalciumAmount", "mmol"], ["gravCalciumMass", "mg"]],
    dilution: [["dilutionConcentration", "mol/L"], ["dilutionVolume", "mL"], ["dilutionSolute", "mmol"]],
    coordination: [["coordinationNumber", ""], ["coordinationLigandCount", ""], ["امتصاصية المعقّد", ""], ["تركيز المعقّد ML", "mmol/L"]],
    spectroscopy: [["spectrumAbsorbance", ""], ["spectrumTransmittance", "%"],
      ["spectrumAbsorbed", "%"], ["spectrumCoefficient", "L·mol⁻¹·cm⁻¹"],
      ["تركيز العيّنة المقدّر", "µmol/L"]]
  };

  function readField(id) {
    const element = document.getElementById(id);
    if (element instanceof HTMLSelectElement) return element.selectedOptions[0].textContent.trim();
    if (element.type === "checkbox") return element.checked ? "موصول" : "مفصول";
    return element.textContent.trim();
  }

  function captureReadings(mode) {
    const unknown = mode === "titration" && document.getElementById("labUnknownSample")?.checked;
    const observing = mode === "titration" && document.getElementById("titrationObserve")?.checked;
    const exploratoryFields = ["phValue","labEquivalence","titrationState"];
    const trials = unknown ? document.querySelectorAll("#labTrialRows tr") : [];
    const singleOnlyFields = ["volumeValue", "phValue", "titrationState", "labColorValue"];
    const readings = experimentReadings[mode].filter(([,id]) =>
      (!unknown || id !== "labEquivalence") && (!observing || !exploratoryFields.includes(id)) && (!trials.length || !singleOnlyFields.includes(id))
    ).map(function([label, id, unit]){
      const value = readField(id);
      return {label, value: unit ? value + " " + unit : value};
    });
    if (unknown && !trials.length && readField("labObservedEndpoint") !== "—") {
      readings.push({label: "حجم النهاية المرصود", value: readField("labObservedEndpoint")},
        {label: "تركيز الحمض المقدّر", value: readField("labEstimatedConcentration")});
    }
    if (trials.length) {
      readings.push({label: "المحاولات المحتسبة", value: readField("labTrialCount")});
      trials.forEach(function(row, index){
        const [, volume, estimate, choice] = row.cells;
        readings.push({label: "المحاولة " + (index + 1), value: volume.textContent + " mL · " +
          estimate.textContent + " mol/L · " + (choice.firstElementChild.checked ? "محتسبة" : "مستبعدة")});
      });
      if (readField("labTrialMean") !== "—") {
        readings.push({label: "متوسط التركيز المقدّر", value: readField("labTrialMean")},
          {label: "مدى أحجام النهاية", value: readField("labTrialSpread")});
      }
    }
    if (mode === "qualitative") {
      document.querySelectorAll("#qualitativeExperiment [data-observation-label]").forEach(function(node){
        readings.push({label: node.dataset.observationLabel, value: node.textContent.trim()});
      });
    }
    if (mode === "chromatography") {
      document.querySelectorAll("#chromReadings tr").forEach(function(row){
        const [label, distance, ratio] = Array.from(row.cells, cell => cell.textContent.trim());
        readings.push({label: "بقعة " + label, value: distance + " · R_F " + ratio});
      });
    }
    return readings;
  }

  function readEntries() {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === null) return [];
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || !saved.every(record =>
      record && typeof record.title === "string" && typeof record.note === "string" &&
      typeof record.recordedAt === "string" && Number.isFinite(Date.parse(record.recordedAt)) &&
      Array.isArray(record.readings) && record.readings.every(reading =>
        reading && typeof reading.label === "string" && typeof reading.value === "string")
    )) throw new Error("Invalid notebook data");
    return saved;
  }

  function element(tag, content) {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  }

  function chartPoints(mode, label, unit) {
    const rfPrefix = "عامل الإعاقة R_F · ";
    const isRf = mode === "chromatography" && !unit && label.startsWith(rfPrefix);
    const readingLabel = isRf ? label.slice(rfPrefix.length) : label;
    return chartRecords.filter(record => record.experiment === mode).flatMap(function(record){
      const reading = record.readings.find(item => item.label === readingLabel);
      if (!reading) return [];
      const parts = reading.value.split(" · R_F ");
      if (isRf && parts.length !== 2) return [];
      const display = isRf ? parts[1] : parts[0];
      if (unit && !display.endsWith(unit)) return [];
      const numeric = (unit ? display.slice(0, -unit.length) : display).trim();
      if (!/^[+-]?\d+(?:\.\d+)?$/.test(numeric) || !Number.isFinite(Number(numeric))) return [];
      const value = Number(numeric);
      if (isRf && (value < 0 || value >= 1)) return [];
      return [{value, display, record}];
    }).sort((a, b) => Date.parse(b.record.recordedAt) - Date.parse(a.record.recordedAt));
  }

  function renderChart() {
    const selected = chartMetric.selectedOptions[0];
    const points = chartPoints(chartExperiment.value, selected.value, selected.dataset.unit);
    chart.replaceChildren();
    if (points.length === 0) {
      chartStatus.textContent = "لا توجد قراءات رقمية محفوظة لهذا القياس.";
      return;
    }
    chartStatus.textContent = points.length > chartLimit
      ? "أحدث " + chartLimit + " قراءة محاكية، من الأقدم إلى الأحدث."
      : "قراءات محاكية، من الأقدم إلى الأحدث.";
    const visible = points.slice(0, chartLimit).reverse();
    const values = visible.map(point => point.value);
    const low = Math.min(0, ...values);
    const high = Math.max(0, ...values);
    const span = high - low || 1;
    const zero = -low / span * 100;
    visible.forEach(function(point){
      const row = document.createElement("li");
      const date = element("time", recordDate(point.record));
      date.dateTime = point.record.recordedAt;
      const value = element("bdi", point.display);
      const bar = document.createElement("span");
      bar.className = "notebook-chart-track";
      bar.setAttribute("aria-hidden", "true");
      bar.style.setProperty("--chart-zero", zero + "%");
      bar.style.setProperty("--chart-left", Math.min(zero, (point.value - low) / span * 100) + "%");
      bar.style.setProperty("--chart-width", Math.abs(point.value) / span * 100 + "%");
      bar.classList.toggle("negative", point.value < 0);
      row.append(date, value, bar);
      chart.append(row);
    });
  }

  function selectChartExperiment() {
    const mode = chartExperiment.value;
    chartMetric.replaceChildren(...chartMetrics[mode].map(function([id, unit]){
      const label = experimentReadings[mode].find(field => field[1] === id)?.[0] ?? id;
      const option = new Option(unit ? label + " (" + unit + ")" : label, label);
      option.dataset.unit = unit;
      return option;
    }));
    renderChart();
  }

  chartExperiment.replaceChildren(...Array.from(experiment.options)
    .filter(option => Object.hasOwn(chartMetrics, option.value))
    .map(option => new Option(option.text, option.value)));
  if (Object.hasOwn(chartMetrics, experiment.value)) chartExperiment.value = experiment.value;
  chartExperiment.addEventListener("change", selectChartExperiment);
  chartMetric.addEventListener("change", renderChart);

  function renderReadings(record) {
    const readings = document.createElement("dl");
    record.readings.forEach(function(reading){
      const value = element("dd", "");
      value.dir = "auto";
      // Keep unit and sign beside the number in mixed Arabic reports, without altering saved or exported text.
      const scientific = /[+−-]?\d+(?:\.\d+)? (?:µmol\/L|mmol\/L|mol\/L|nm|cm|mL|°C|s⁻¹|V)(?=$|[\s·,؛)])/gu;
      let start = 0;
      for (const match of reading.value.matchAll(scientific)) {
        value.append(reading.value.slice(start,match.index));
        const isolated = element("bdi",match[0]);
        isolated.dir = "ltr";
        value.append(isolated);
        start = match.index + match[0].length;
      }
      value.append(reading.value.slice(start));
      readings.append(element("dt", reading.label), value);
    });
    return readings;
  }

  function recordDate(record) {
    return dateFormatter.format(new Date(record.recordedAt));
  }

  function openReport(record) {
    reportRecord = record;
    const title = element("h3", record.title);
    const date = element("p", "تاريخ التسجيل: " + recordDate(record));
    const readingsHeading = element("h3", "الإعدادات والقراءات");
    reportContent.replaceChildren(title, date, element("p", reportSource), readingsHeading, renderReadings(record));
    if (record.note) {
      const noteText = element("p", record.note);
      noteText.className = "notebook-entry-note";
      noteText.dir = "auto";
      reportContent.append(element("h3", "ملاحظة الطالب"), noteText);
    }
    report.showModal();
  }

  document.getElementById("downloadNotebookReport").addEventListener("click", function(){
    const record = reportRecord;
    const lines = [
      reportTitle,
      record.title,
      "تاريخ التسجيل: " + recordDate(record),
      reportSource,
      "",
      "الإعدادات والقراءات",
      ...record.readings.map(reading => reading.label + ": " + reading.value)
    ];
    if (record.note) lines.push("", "ملاحظة الطالب", record.note);
    const file = new Blob(["\uFEFF", lines.join("\r\n"), "\r\n"], {type: "text/plain;charset=utf-8"});
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    const date = new Date(record.recordedAt).toISOString().slice(0, 10);
    link.download = "chemistry-lab-report-" + date + ".txt";
    report.append(link);
    link.click();
    link.remove();
    setTimeout(function(){URL.revokeObjectURL(url);}, 1000);
  });

  document.getElementById("printNotebookReport").addEventListener("click", function(){window.print();});
  report.addEventListener("close", function(){reportRecord = undefined;});

  function renderEntries(saved, showNewest = false) {
    chartRecords = saved;
    renderChart();
    if (saved.length === 0) {
      entries.replaceChildren(element("p", "لا توجد قراءات محفوظة بعد."));
      return;
    }
    const fragment = document.createDocumentFragment();
    saved.forEach(function(record, index){
      const entry = document.createElement("details");
      entry.className = "notebook-entry";
      entry.open = showNewest && index === 0;
      const summary = element("summary", record.title + " · ");
      const date = element("time", recordDate(record));
      date.dateTime = record.recordedAt;
      summary.append(date);
      entry.append(summary);
      if (record.note) {
        const noteText = element("p", record.note);
        noteText.className = "notebook-entry-note";
        noteText.dir = "auto";
        entry.append(noteText);
      }
      const reportButton = element("button", "عرض التقرير");
      reportButton.className = "stage-tab notebook-report-button";
      reportButton.type = "button";
      reportButton.addEventListener("click", function(){openReport(record);});
      entry.append(renderReadings(record), reportButton);
      fragment.append(entry);
    });
    entries.replaceChildren(fragment);
  }

  function loadEntries() {
    try {
      renderEntries(readEntries());
    } catch {
      chartRecords = [];
      chart.replaceChildren();
      chartStatus.textContent = "تعذّر عرض المقارنة.";
      entries.replaceChildren();
      status.textContent = "تعذّر فتح السجل المحفوظ في هذا المتصفح.";
    }
  }

  const saveButton = form.querySelector("button");
  form.addEventListener("submit", async function(event){
    event.preventDefault();
    if (saveButton.disabled) return;
    saveButton.disabled = true;
    try {
      const mode = experiment.value;
      const guidedOptics = mode === "spectroscopy" && opticsBench.active();
      const opticsReadings = guidedOptics ? opticsBench.notebookReadings() : null;
      if (guidedOptics && !opticsReadings) {
        status.textContent = "ثبّت مرجعًا مطابقًا وقِس العيّنة قبل الحفظ. بقيت ملاحظتك.";
        return;
      }
      const calibrationReadings = mode === "spectroscopy" && !guidedOptics ? calibration.notebookReadings() : null;
      const formationReadings = mode === "coordination" ? formationActivity.notebookReadings() : null;
      const manualChrom = mode === "chromatography" && chromMeasurement.active();
      const manualReadings = manualChrom ? chromMeasurement.notebookReadings() : null;
      if (manualChrom && !manualReadings) {
        status.textContent = "ثبّت قراءة الجبهة ومركز بقعة على الأقل قبل الحفظ. بقيت ملاحظتك.";
        return;
      }
      const guidedMeter = mode === "galvanic" && voltmeterBench.active();
      const meterReadings = guidedMeter ? voltmeterBench.notebookReadings() : null;
      if(guidedMeter && !meterReadings){
        status.textContent = "أكمل توصيل الطرفين وقِس الجهد قبل الحفظ. بقيت ملاحظتك.";
        return;
      }
      const guidedKinetics = mode === "kinetics" && kineticsSampling.active();
      const kineticsReadings = guidedKinetics ? kineticsSampling.notebookReadings() : null;
      if(guidedKinetics && !kineticsReadings){
        status.textContent = "ثبّت قراءة حركية قبل الحفظ. بقيت ملاحظتك.";
        return;
      }
      const readings = calibrationReadings || formationReadings || manualReadings || opticsReadings || meterReadings || kineticsReadings || captureReadings(mode);
      if (mode === "chromatography" && !manualChrom) readings.push(...chromPolarity.notebookReadings());
      if (mode === "titration") readings.push(...titrationBench.notebookReadings());
      const record = {
        experiment: mode,
        title: calibrationReadings ? "معايرة المطياف وقياس عيّنة مجهولة" :
          formationReadings ? "تكوّن معقّد وإشارته الضوئية" :
          manualReadings ? "قياس يدوي لورقة الفصل اللوني" :
          opticsReadings ? "قياس عيّنة بالمطياف بعد تثبيت المرجع" :
          meterReadings ? "قياس الخلية الجلفانية بتوصيل طرفَي الفولتميتر" :
          kineticsReadings ? "قراءات الحركية وتقدير ثابت السرعة" : experiment.selectedOptions[0].textContent.trim(),
        recordedAt: new Date().toISOString(),
        note: note.value.trim(),
        readings
      };
      const save = function(){
        const saved = readEntries();
        saved.unshift(record);
        window.localStorage.setItem(storageKey, JSON.stringify(saved));
        renderEntries(saved, true);
      };
      if (navigator.locks) await navigator.locks.request(storageKey, save);
      else save();
      if (note.value.trim() === record.note) note.value = "";
      status.textContent = "حُفظت القراءة في دفتر المختبر.";
    } catch {
      status.textContent = "تعذّر حفظ القراءة. بقيت ملاحظتك في الحقل.";
    } finally {
      saveButton.disabled = false;
    }
  });

  window.addEventListener("storage", function(event){
    if (event.key === storageKey || event.key === null) loadEntries();
  });
  selectChartExperiment();
  loadEntries();
})();
