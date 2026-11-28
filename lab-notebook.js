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

  const productReadings = [
    ["العينة الابتدائية", "productSample"], ["المحلول المضاف", "productReagent"],
    ["معادلة التفاعل", "productEquation"], ["الكمية المضافة", "reagentAdded"],
    ["كمية الناتج النظرية", "productAmount"], ["الملاحظة الآلية", "productAppearance"]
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
      ["حالة المزيج", "equilibriumState"]
    ],
    kinetics: [
      ["زمن الوعاءين", "kineticsTime"], ["حرارة الوعاء الأول", "kineticsTempA"],
      ["حرارة الوعاء الثاني", "kineticsTempB"], ["المتبقي في الأول", "kineticsRemainingA"],
      ["المتبقي في الثاني", "kineticsRemainingB"], ["ثابت السرعة في الأول", "kineticsRateA"],
      ["ثابت السرعة في الثاني", "kineticsRateB"], ["زمن النصف في الأول", "kineticsHalfLifeA"],
      ["زمن النصف في الثاني", "kineticsHalfLifeB"]
    ],
    galvanic: [
      ["نصف الخلية الأيسر", "cellLeft"], ["نصف الخلية الأيمن", "cellRight"],
      ["الجسر الملحي", "cellBridge"], ["قراءة الفولتميتر", "cellVoltage"],
      ["المصعد", "cellAnode"], ["المهبط", "cellCathode"], ["حالة الخلية", "cellStatus"]
    ],
    spectroscopy: [
      ["الطول الموجي", "spectrumWavelengthValue"], ["تركيز الصبغة", "spectrumConcentrationValue"],
      ["طول المسار", "spectrumLength"], ["الامتصاصية", "spectrumAbsorbance"],
      ["النفاذية", "spectrumTransmittance"]
    ]
  };

  function readField(id) {
    const element = document.getElementById(id);
    if (element instanceof HTMLSelectElement) return element.selectedOptions[0].textContent.trim();
    if (element.type === "checkbox") return element.checked ? "موصول" : "مفصول";
    return element.textContent.trim();
  }

  function captureReadings(mode) {
    const readings = experimentReadings[mode].map(function([label, id, unit]){
      const value = readField(id);
      return {label, value: unit ? value + " " + unit : value};
    });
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

  function renderReadings(record) {
    const readings = document.createElement("dl");
    record.readings.forEach(function(reading){
      const value = element("dd", reading.value);
      value.dir = "auto";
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
      const record = {
        experiment: mode,
        title: experiment.selectedOptions[0].textContent.trim(),
        recordedAt: new Date().toISOString(),
        note: note.value.trim(),
        readings: captureReadings(mode)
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
  loadEntries();
})();
