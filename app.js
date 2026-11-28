const elementRows = [
"H|Hydrogen|الهيدروجين","He|Helium|الهيليوم","Li|Lithium|الليثيوم","Be|Beryllium|البيريليوم","B|Boron|البورون","C|Carbon|الكربون","N|Nitrogen|النيتروجين","O|Oxygen|الأكسجين","F|Fluorine|الفلور","Ne|Neon|النيون",
"Na|Sodium|الصوديوم","Mg|Magnesium|المغنيسيوم","Al|Aluminium|الألومنيوم","Si|Silicon|السيليكون","P|Phosphorus|الفوسفور","S|Sulfur|الكبريت","Cl|Chlorine|الكلور","Ar|Argon|الأرجون",
"K|Potassium|البوتاسيوم","Ca|Calcium|الكالسيوم","Sc|Scandium|السكانديوم","Ti|Titanium|التيتانيوم","V|Vanadium|الفاناديوم","Cr|Chromium|الكروم","Mn|Manganese|المنغنيز","Fe|Iron|الحديد","Co|Cobalt|الكوبالت","Ni|Nickel|النيكل","Cu|Copper|النحاس","Zn|Zinc|الزنك","Ga|Gallium|الغاليوم","Ge|Germanium|الجرمانيوم","As|Arsenic|الزرنيخ","Se|Selenium|السيلينيوم","Br|Bromine|البروم","Kr|Krypton|الكريبتون",
"Rb|Rubidium|الروبيديوم","Sr|Strontium|السترونشيوم","Y|Yttrium|الإيتريوم","Zr|Zirconium|الزركونيوم","Nb|Niobium|النيوبيوم","Mo|Molybdenum|الموليبدينوم","Tc|Technetium|التكنيتيوم","Ru|Ruthenium|الروثينيوم","Rh|Rhodium|الروديوم","Pd|Palladium|البلاديوم","Ag|Silver|الفضة","Cd|Cadmium|الكادميوم","In|Indium|الإنديوم","Sn|Tin|القصدير","Sb|Antimony|الأنتيمون","Te|Tellurium|التيلوريوم","I|Iodine|اليود","Xe|Xenon|الزينون",
"Cs|Caesium|السيزيوم","Ba|Barium|الباريوم","La|Lanthanum|اللانثانوم","Ce|Cerium|السيريوم","Pr|Praseodymium|البراسيوديميوم","Nd|Neodymium|النيوديميوم","Pm|Promethium|البروميثيوم","Sm|Samarium|الساماريوم","Eu|Europium|اليوروبيوم","Gd|Gadolinium|الغادولينيوم","Tb|Terbium|التيربيوم","Dy|Dysprosium|الديسبروسيوم","Ho|Holmium|الهولميوم","Er|Erbium|الإربيوم","Tm|Thulium|الثوليوم","Yb|Ytterbium|الإيتربيوم","Lu|Lutetium|اللوتيتيوم",
"Hf|Hafnium|الهافنيوم","Ta|Tantalum|التانتالوم","W|Tungsten|التنغستن","Re|Rhenium|الرينيوم","Os|Osmium|الأوزميوم","Ir|Iridium|الإيريديوم","Pt|Platinum|البلاتين","Au|Gold|الذهب","Hg|Mercury|الزئبق","Tl|Thallium|الثاليوم","Pb|Lead|الرصاص","Bi|Bismuth|البزموت","Po|Polonium|البولونيوم","At|Astatine|الأستاتين","Rn|Radon|الرادون",
"Fr|Francium|الفرانسيوم","Ra|Radium|الراديوم","Ac|Actinium|الأكتينيوم","Th|Thorium|الثوريوم","Pa|Protactinium|البروتاكتينيوم","U|Uranium|اليورانيوم","Np|Neptunium|النبتونيوم","Pu|Plutonium|البلوتونيوم","Am|Americium|الأمريسيوم","Cm|Curium|الكوريوم","Bk|Berkelium|البركيليوم","Cf|Californium|الكاليفورنيوم","Es|Einsteinium|الأينشتاينيوم","Fm|Fermium|الفرميوم","Md|Mendelevium|المندليفيوم","No|Nobelium|النوبليوم","Lr|Lawrencium|اللورنسيوم",
"Rf|Rutherfordium|الرذرفورديوم","Db|Dubnium|الدوبنيوم","Sg|Seaborgium|السيبورغيوم","Bh|Bohrium|البوريوم","Hs|Hassium|الهاسيوم","Mt|Meitnerium|المايتنريوم","Ds|Darmstadtium|الدارمشتاتيوم","Rg|Roentgenium|الرونتغينيوم","Cn|Copernicium|الكوبرنيسيوم","Nh|Nihonium|النيهونيوم","Fl|Flerovium|الفليروفيوم","Mc|Moscovium|الموسكوفيوم","Lv|Livermorium|الليفرموريوم","Ts|Tennessine|التينيسين","Og|Oganesson|الأوغانيسون"
];
const elements = elementRows.map(function(row,index) {
  const parts = row.split("|");
  return { z:index+1, symbol:parts[0], en:parts[1], ar:parts[2] };
});
const categoryNames = {
  alkali:"فلز قلوي", alkaline:"فلز قلوي ترابي", transition:"فلز انتقالي",
  metalloid:"شبه فلز", nonmetal:"لافلز", halogen:"هالوجين",
  noble:"غاز نبيل", lanthanoid:"لانثانيد", actinoid:"أكتينيد", post:"فلز بعد انتقالي"
};
const noble = new Set([2,10,18,36,54,86,118]);
const halogens = new Set([9,17,35,53,85,117]);
const alkali = new Set([3,11,19,37,55,87]);
const alkaline = new Set([4,12,20,38,56,88]);
const metalloids = new Set([5,14,32,33,51,52,84]);
const nonmetals = new Set([1,6,7,8,15,16,34]);
const postMetals = new Set([13,31,49,50,81,82,83,113,114,115,116]);
function category(z) {
  if (noble.has(z)) return "noble";
  if (halogens.has(z)) return "halogen";
  if (alkali.has(z)) return "alkali";
  if (alkaline.has(z)) return "alkaline";
  if (z >= 57 && z <= 71) return "lanthanoid";
  if (z >= 89 && z <= 103) return "actinoid";
  if (metalloids.has(z)) return "metalloid";
  if (nonmetals.has(z)) return "nonmetal";
  if (postMetals.has(z)) return "post";
  if ((z >= 21 && z <= 30) || (z >= 39 && z <= 48) || (z >= 72 && z <= 80) || (z >= 104 && z <= 112)) return "transition";
  return "transition";
}
function position(z) {
  if (z === 1) return {row:1,group:1,period:1};
  if (z === 2) return {row:1,group:18,period:1};
  if (z === 3) return {row:2,group:1,period:2};
  if (z === 4) return {row:2,group:2,period:2};
  if (z >= 5 && z <= 10) return {row:2,group:z+8,period:2};
  if (z === 11) return {row:3,group:1,period:3};
  if (z === 12) return {row:3,group:2,period:3};
  if (z >= 13 && z <= 18) return {row:3,group:z,period:3};
  if (z >= 19 && z <= 36) return {row:4,group:z-18,period:4};
  if (z >= 37 && z <= 54) return {row:5,group:z-36,period:5};
  if (z === 55) return {row:6,group:1,period:6};
  if (z === 56) return {row:6,group:2,period:6};
  if (z >= 57 && z <= 71) return {row:8,group:z-54,period:6};
  if (z >= 72 && z <= 86) return {row:6,group:z-68,period:6};
  if (z === 87) return {row:7,group:1,period:7};
  if (z === 88) return {row:7,group:2,period:7};
  if (z >= 89 && z <= 103) return {row:9,group:z-86,period:7};
  return {row:7,group:z-100,period:7};
}
const navNames = {home:"الرئيسية",courses:"المراحل والمواد",periodic:"الجدول الدوري",lab:"المختبر الافتراضي",about:"عن المنصة"};
let selectedYear = 1;
let toastTimer;
const $ = function(selector,root) { return (root || document).querySelector(selector); };
const $$ = function(selector,root) { return Array.from((root || document).querySelectorAll(selector)); };
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){toast.classList.remove("show");},2600);
}
// Keep the drawer breakpoint in sync with styles.css.
const drawerViewport = window.matchMedia("(max-width: 900px)");
const sidebar = $("#sidebar");
const menuToggle = $("#menuToggle");

function setDrawerOpen(requested) {
  const open = drawerViewport.matches && requested;
  sidebar.classList.toggle("open", open);
  sidebar.inert = drawerViewport.matches && !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "أغلق القائمة" : "افتح القائمة");
}

drawerViewport.addEventListener("change", function(){
  const focusInDrawer = sidebar.contains(document.activeElement);
  setDrawerOpen(false);
  if (drawerViewport.matches && focusInDrawer) menuToggle.focus();
});
menuToggle.addEventListener("click", function(){
  const opening = !sidebar.classList.contains("open");
  setDrawerOpen(opening);
  if (opening && drawerViewport.matches) requestAnimationFrame(() => requestAnimationFrame(function(){
    // Let the browser apply the visibility/inert change before moving focus.
    if (sidebar.classList.contains("open") && !sidebar.contains(document.activeElement)) {
      sidebar.querySelector(".nav-link.active")?.focus({preventScroll:true});
    }
  }));
});
document.addEventListener("keydown", function(event){
  if (event.key !== "Escape" || !sidebar.classList.contains("open")) return;
  event.preventDefault();
  setDrawerOpen(false);
  menuToggle.focus();
});
document.addEventListener("focusin", function(event){
  if (sidebar.classList.contains("open") && event.target !== menuToggle && !sidebar.contains(event.target)) {
    setDrawerOpen(false);
  }
});
setDrawerOpen(false);

function showView(name) {
  const currentView = $(".view.active");
  const moveViewFocus = currentView?.id !== "view-"+name && currentView?.contains(document.activeElement);
  $$(".view").forEach(function(view){view.classList.toggle("active",view.id === "view-"+name);});
  const navSection = name === "course-detail" ? "courses" : name;
  $$(".nav-link[data-view-target]").forEach(function(link){
    const isCurrent = link.dataset.viewTarget === navSection;
    link.classList.toggle("active",isCurrent);
    if (isCurrent) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  const pageTitle = $("#pageTitle");
  pageTitle.textContent = navNames[navSection] || "مساحة الطالب";
  const moveDrawerFocus = drawerViewport.matches && sidebar.contains(document.activeElement);
  setDrawerOpen(false);
  if (moveDrawerFocus || moveViewFocus) pageTitle.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",function(event){
  const target = event.target.closest("[data-view-target]");
  if (target) {
    if (target.tagName === "A") event.preventDefault();
    const view = target.dataset.viewTarget;
    if (view === "courses") renderCourseMap();
    if (target.dataset.labExperiment) selectLabExperiment(target.dataset.labExperiment);
    showView(view);
    if (target.hasAttribute("data-open-titration-observe")) {
      titrationBench.enable();
      requestAnimationFrame(() => {
        const input = $("#titrationObserve");
        input.focus({preventScroll:true});
        input.scrollIntoView({block:"center",behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-formation")) {
      $("#formationActivity").open = true;
      requestAnimationFrame(() => {
        const heading = $("#formationHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start", behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-kinetics-sampling")) {
      $("#kineticsSampling").open = true;
      requestAnimationFrame(() => {
        const heading = $("#kineticsSamplingHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-meter-bench")) {
      $("#voltmeterBench").open = true;
      requestAnimationFrame(() => {
        const heading = $("#voltmeterBenchHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-optics-bench")) {
      $("#opticsBench").open = true;
      requestAnimationFrame(() => {
        const heading = $("#opticsBenchHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-chrom-measure")) {
      $("#chromMeasure").open = true;
      requestAnimationFrame(() => {
        const heading = $("#chromMeasureHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-chrom-polarity")) {
      $("#chromPolarity").open = true;
      requestAnimationFrame(() => {
        const heading = $("#chromPolarityHeading");
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start", behavior:"instant"});
      });
    }
    if (target.hasAttribute("data-open-calibration")) {
      $("#spectrumCalibration").open = true;
      const compare = target.hasAttribute("data-open-sensitivity");
      if (compare) $("#spectrumSensitivity").open = true;
      const heading = $(compare ? "#spectrumSensitivityHeading" : "#spectrumCalibrationHeading");
      requestAnimationFrame(() => {
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"start", behavior:"instant"});
      });
    }
  }
});
$("#themeToggle").addEventListener("click",function(){
  document.body.classList.toggle("warm-mode");
  showToast(document.body.classList.contains("warm-mode") ? "تم تغيير لوحة الألوان" : "عادت لوحة الألوان الأساسية");
});

const curriculumCatalog = window.CHEMISTRY_CURRICULA;
const courseContent = window.CHEMISTRY_COURSE_CONTENT;
let selectedCurriculumId = curriculumCatalog.defaultId;

function activeCurriculum() {
  return curriculumCatalog.profiles.find(function(profile){return profile.id===selectedCurriculumId;}) || curriculumCatalog.profiles[0];
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g,function(character){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character];
  });
}
function arabicDigits(value) {
  return String(value).replace(/[0-9]/g,function(digit){return "٠١٢٣٤٥٦٧٨٩"[Number(digit)];});
}
function renderCurriculumSelector() {
  const selector=$("#curriculumSelect");
  selector.innerHTML=curriculumCatalog.profiles.map(function(profile){
    return '<option value="'+escapeHtml(profile.id)+'">'+escapeHtml(profile.name)+'</option>';
  }).join("");
  selector.value=selectedCurriculumId;
  selector.addEventListener("change",function(){
    selectedCurriculumId=selector.value;
    selectedYear=1;
    renderStageCards();
    renderCourseMap();
    showToast("تم تحميل خطة "+activeCurriculum().institution);
  });
}
function renderStageCards() {
  const stages=activeCurriculum().stages;
  const home=$("#homeStageGrid");
  home.innerHTML=stages.map(function(stage){
    return '<button class="stage-card" data-year-select="'+stage.year+'" style="--stage-color:'+stage.color+';--stage-tint:'+stage.tint+'"><span class="stage-top"><span class="stage-number">0'+stage.year+'</span><span class="stage-shape">'+["◌","⌁","⌬","✧"][stage.year-1]+'</span></span><strong>'+escapeHtml(stage.title)+'</strong><p>'+escapeHtml(stage.desc)+'</p></button>';
  }).join("");
  $$("[data-year-select]",home).forEach(function(button){
    button.addEventListener("click",function(){
      selectedYear=Number(button.dataset.yearSelect);
      renderCourseMap();
      showView("courses");
    });
  });
}
function courseLessonIds(profile, year, course) {
  return courseContent.byYear[year]?.[profile.id]?.[course];
}

function curriculumSourceMarkup(profile) {
  const sourceLink = profile.sourceUrl
    ? ' · <a href="'+escapeHtml(profile.sourceUrl)+'" target="_blank" rel="noopener noreferrer">فتح المصدر الرسمي ↗</a>'
    : "";
  return escapeHtml(profile.sourceLabel)+' · '+escapeHtml(profile.academicYear)+sourceLink+'<br>'+escapeHtml(profile.sourceNote);
}

function renderCourseMap() {
  const profile=activeCurriculum();
  const stages=profile.stages;
  const stage=stages.find(function(item){return item.year===selectedYear;}) || stages[0];
  selectedYear=stage.year;
  const selector=$("#courseStageSelector");
  selector.innerHTML=stages.map(function(item){
    return '<button class="stage-tab'+(item.year===selectedYear?" active":"")+'" data-year-select="'+item.year+'">'+escapeHtml(item.title)+'</button>';
  }).join("");
  $$("[data-year-select]",selector).forEach(function(button){
    button.addEventListener("click",function(){selectedYear=Number(button.dataset.yearSelect);renderCourseMap();});
  });
  const groups=stage.groups.map(function(group,groupIndex){
    return '<article class="course-card"><div class="course-card-head"><h3>'+escapeHtml(group.title)+'</h3><span>'+arabicDigits(group.courses.length)+' مقررات</span></div><div class="course-list">'+group.courses.map(function(course,index){
      const label = '<i aria-hidden="true">'+arabicDigits(index+1)+'</i><span>'+escapeHtml(course)+'</span>';
      if (courseLessonIds(profile, stage.year, course)) {
        return '<button type="button" class="course-item course-link" data-course-group="'+groupIndex+'" data-course-index="'+index+'">'+label+'<span class="course-action">فتح الدروس</span></button>';
      }
      return '<div class="course-item">'+label+'</div>';
    }).join("")+'</div></article>';
  }).join("");
  const source = '<p class="course-source">'+curriculumSourceMarkup(profile)+'</p>';
  $("#courseMap").innerHTML='<div class="course-banner"><div><small>'+escapeHtml(profile.institution)+' · '+escapeHtml(profile.academicYear)+'</small><h2>'+escapeHtml(stage.title)+' — '+escapeHtml(stage.short)+'</h2></div><span class="year-big">0'+stage.year+'</span></div>'+groups+source;
}

function lessonList(items) {
  return items.map(function(item){return '<li>'+escapeHtml(item)+'</li>';}).join("");
}

function lessonMarkup(lesson) {
  const references = lesson.references.map(function(reference){
    return '<li><a href="'+escapeHtml(reference.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(reference.title)+'</a></li>';
  }).join("");
  const formula = lesson.formula
    ? '<p class="lesson-formula" dir="ltr">'+escapeHtml(lesson.formula)+'</p><p>'+escapeHtml(lesson.notation)+'</p>'
    : "";
  const experimentAttribute = lesson.practice?.experiment
    ? ' data-lab-experiment="'+escapeHtml(lesson.practice.experiment)+'"'
    : "";
  const activityAttribute = lesson.practice?.activity === "kinetics-sampling" ? " data-open-kinetics-sampling" :
    lesson.practice?.activity === "meter-bench" ? " data-open-meter-bench" :
    lesson.practice?.activity === "optics-bench" ? " data-open-optics-bench" :
    lesson.practice?.activity === "chrom-measure" ? " data-open-chrom-measure" :
    lesson.practice?.activity === "titration-observe" ? " data-open-titration-observe" :
    lesson.practice?.activity === "formation" ? " data-open-formation" :
    lesson.practice?.activity === "chrom-polarity" ? " data-open-chrom-polarity" :
    lesson.practice?.activity === "spectral-sensitivity" ? " data-open-calibration data-open-sensitivity" :
    lesson.practice?.activity === "spectral-calibration" ? " data-open-calibration" : "";
  const practice = lesson.practice
    ? '<button type="button" class="stage-tab" data-view-target="'+escapeHtml(lesson.practice.view)+'"'+experimentAttribute+activityAttribute+'>'+escapeHtml(lesson.practice.label)+'</button>'
    : "";
  return '<article class="course-card lesson-card">'+
    '<h2>'+escapeHtml(lesson.title)+'</h2>'+
    '<h3>مخرجات التعلم</h3><ul>'+lessonList(lesson.outcomes)+'</ul>'+
    '<h3>شرح المفهوم</h3><p>'+escapeHtml(lesson.explanation)+'</p>'+
    formula+
    '<figure class="lesson-diagram"><figcaption>مخطط الفكرة</figcaption><ol>'+lessonList(lesson.diagram)+'</ol></figure>'+
    practice+'<h3>المراجع العلمية</h3><ul>'+references+'</ul></article>';
}

let lastCourseButton;

$("#courseMap").addEventListener("click", function(event){
  const button = event.target.closest("button[data-course-index]");
  if (!button) return;

  const profile = activeCurriculum();
  const stage = profile.stages.find(function(item){return item.year === selectedYear;});
  const group = stage.groups[Number(button.dataset.courseGroup)];
  const course = group.courses[Number(button.dataset.courseIndex)];
  const lessonIds = courseLessonIds(profile, stage.year, course);

  $("#courseDetailTitle").textContent = course;
  $("#courseDetailContext").textContent = [profile.institution, stage.title, group.title].join(" · ");
  $("#courseDetailSource").innerHTML = curriculumSourceMarkup(profile);
  $("#courseLessons").innerHTML = lessonIds.map(function(id){return lessonMarkup(courseContent.lessons[id]);}).join("");

  lastCourseButton = button;
  showView("course-detail");
  $("#courseDetailTitle").focus({preventScroll:true});
});

$("#courseDetailBack").addEventListener("click", function(){
  showView("courses");
  lastCourseButton?.focus();
});

renderCurriculumSelector();
renderStageCards();
renderCourseMap();

function categoryClass(cat){return "cat-"+cat;}
function renderPeriodic() {
  const grid = $("#periodicGrid");
  const search = ($("#elementSearch").value || "").trim().toLowerCase();
  const filter = $("#elementFilter").value;
  const series = '<span class="series-label" style="grid-column:1 / span 2;grid-row:8">لانثانيدات</span><span class="series-label" style="grid-column:1 / span 2;grid-row:9">أكتينيدات</span>';
  grid.innerHTML = series + elements.map(function(element){
    const pos=position(element.z), cat=category(element.z);
    const matches = !search || element.symbol.toLowerCase().includes(search) || element.en.toLowerCase().includes(search) || element.ar.toLowerCase().includes(search) || String(element.z)===search;
    const matchesFilter = filter==="all" || filter===cat;
    return '<button class="element-cell '+categoryClass(cat)+(matches && matchesFilter?"":" dimmed")+'" data-element="'+element.z+'" style="grid-column:'+pos.group+';grid-row:'+pos.row+'" title="'+element.z+' · '+element.en+' · '+element.ar+'" aria-label="'+element.ar+' ('+element.symbol+'), العدد الذري '+element.z+'"><span class="atomic-number">'+element.z+'</span><strong>'+element.symbol+'</strong><small>'+element.ar+'</small></button>';
  }).join("");
  $$(".element-cell").forEach(function(button){
    button.addEventListener("click",function(){
      const element=elements[Number(button.dataset.element)-1];
      $$(".element-cell").forEach(function(cell){cell.classList.toggle("selected",cell===button);});
      renderElementDetail(element);
    });
  });
}
function renderElementDetail(element) {
  const cat=category(element.z);
  const pos=position(element.z);
  $("#elementDetail").innerHTML = '<div class="detail-top"><div class="detail-symbol '+categoryClass(cat)+'">'+element.symbol+'</div><span class="detail-num">العدد الذري<br><b>'+element.z+'</b></span></div><h3 class="detail-name-en">'+element.en+'</h3><div class="detail-name-ar">'+element.ar+'</div><span class="detail-category '+categoryClass(cat)+'">'+categoryNames[cat]+'</span><div class="detail-facts"><div><span>المجموعة</span><b>'+((pos.row===8||pos.row===9)?"سلسلة داخلية":pos.group)+'</b></div><div><span>الدورة</span><b>'+pos.period+'</b></div><div><span>الرمز</span><b>'+element.symbol+'</b></div></div>';
}
$("#elementSearch").addEventListener("input",renderPeriodic);
$("#elementFilter").addEventListener("change",renderPeriodic);
renderPeriodic();

const labVolume = $("#volumeRange");
const labAcid = $("#labAcid");
const labBase = $("#labBase");
const labConcentration = $("#labConcentration");
const labIndicator = $("#labIndicator");
const labAddButtons = $$("[data-add-volume]");
const acidVolumeMl = 25;
const knownAcidConcentration = 0.10;
const unknownAcidConcentration = 0.0736;
const unknownSample = $("#labUnknownSample");
let observedEndpointMl = null;
const titrationTrials = [];
const titrationTrialLimit = 8;
const titrationSetup = [labAcid, labBase, labConcentration, labIndicator, unknownSample];

function estimateTitrationConcentration(volumeMl) {
  return Number(labConcentration.value) * volumeMl / acidVolumeMl;
}

function summarizeTitrationTrials() {
  const selected = titrationTrials.filter(trial => trial.included);
  const volumes = selected.map(trial => trial.volume);
  return {
    count: selected.length,
    mean: selected.length >= 2 ? selected.reduce((sum, trial) => sum + trial.estimate, 0) / selected.length : null,
    spread: selected.length >= 2 ? Math.max(...volumes) - Math.min(...volumes) : null
  };
}

function renderTitrationTrialSummary() {
  const {count, mean, spread} = summarizeTitrationTrials();
  $("#labTrialCount").textContent = count + " / " + titrationTrials.length;
  $("#labTrialMean").textContent = mean === null ? "—" : mean.toFixed(4) + " mol/L";
  $("#labTrialSpread").textContent = spread === null ? "—" : spread.toFixed(3) + " mL";
}

function renderTitrationTrialRows() {
  const rows = titrationTrials.map(function(trial, index){
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = String(index + 1);
    row.append(label);
    [trial.volume.toFixed(3), trial.estimate.toFixed(4)].forEach(function(value){
      const cell = document.createElement("td");
      cell.dir = "ltr";
      cell.textContent = value;
      row.append(cell);
    });
    const choice = document.createElement("td");
    const include = document.createElement("input");
    include.type = "checkbox";
    include.checked = trial.included;
    include.setAttribute("aria-label", "احتسب المحاولة " + (index + 1));
    include.addEventListener("change", function(){
      trial.included = include.checked;
      renderTitrationTrialSummary();
    });
    choice.append(include);
    row.append(choice);
    return row;
  });
  $("#labTrialRows").replaceChildren(...rows);
  $("#labTrialTable").hidden = rows.length === 0;
  renderTitrationTrialSummary();
}

const labIndicators = {
  blue: {
    note: "أزرق البروموثيمول أصفر قبل مجال انتقاله بين pH 6.0 و7.6، ويصبح أخضر ثم أزرق.",
    bands: [[6, "أصفر", "#eec444"], [7.6, "أخضر", "#49aa70"], [Infinity, "أزرق", "#3984ca"]]
  },
  pink: {
    note: "الفينولفثالين عديم اللون في الوسط الحمضي والمتعادل. يبدأ بالتحوّل إلى الوردي قرب pH 8.3.",
    bands: [[8.3, "عديم اللون", "rgba(235, 246, 246, .55)"], [10, "وردي فاتح", "#f3a4c5"], [Infinity, "وردي", "#e35b9f"]]
  },
  none: {
    note: "من دون دليل لوني يظهر المزيج عديم اللون في هذه التجربة.",
    bands: [[Infinity, "عديم اللون", "rgba(235, 246, 246, .55)"]]
  }
};

function indicatorAppearance(indicator, pH) {
  return indicator.bands.find(function(band){return pH < band[0];});
}

function renderIndicatorComparison(pH) {
  $("#comparisonPH").textContent = pH.toFixed(2);
  Object.entries({blue: "Blue", pink: "Pink"}).forEach(function([key, suffix]){
    const [, name, color] = indicatorAppearance(labIndicators[key], pH);
    $("#comparison" + suffix + "Name").textContent = name;
    $("#comparison" + suffix + "Swatch").style.backgroundColor = color;
  });
}

function updateLab() {
  const addedMl = Number(labVolume.value);
  const baseConcentration = Number(labConcentration.value);
  const unknown = unknownSample.checked;
  const acidConcentration = unknown ? unknownAcidConcentration : knownAcidConcentration;
  const acidMoles = acidConcentration * acidVolumeMl / 1000;
  const baseMoles = baseConcentration * addedMl / 1000;
  const excessMoles = acidMoles - baseMoles;
  const totalLiters = (acidVolumeMl + addedMl) / 1000;
  const atEquivalence = Math.abs(excessMoles) < 1e-12;
  const state = atEquivalence ? "equal" : excessMoles > 0 ? "acid" : "base";
  const readings = {
    acid: ["قبل التكافؤ", "الحمض فائض. مع إضافة القاعدة ينخفض تركيز أيونات الهيدرونيوم."],
    equal: ["نقطة التكافؤ", "تساوت مولات الحمض والقاعدة. المزيج متعادل تقريبًا في هذا النموذج."],
    base: ["بعد التكافؤ", "القاعدة فائضة. يرتفع pH بسبب أيونات الهيدروكسيد المتبقية."]
  };
  const excessConcentration = Math.abs(excessMoles) / totalLiters;
  const pH = atEquivalence ? 7 : state === "acid"
    ? -Math.log10(excessConcentration)
    : 14 + Math.log10(excessConcentration);
  const indicator = labIndicators[labIndicator.value];
  const [, colorName, color] = indicatorAppearance(indicator, pH);
  const acid = labAcid.value;
  const base = labBase.value + "OH";
  const salt = labBase.value + (acid === "HCl" ? "Cl" : "Br");
  const equivalenceMl = acidMoles * 1000 / baseConcentration;

  $("#labEquation").textContent = acid + " + " + base + " → " + salt + " + H₂O";
  $("#labBuretteLabel").textContent = base + " · " + baseConcentration.toFixed(2) + " M";
  $("#labSampleLabel").textContent = acid + " · " + acidVolumeMl + " mL · " +
    (unknown ? "عينة مجهولة التركيز" : acidConcentration.toFixed(2) + " M");
  $("#labEquivalence").hidden = !!unknown;
  $("#labEquivalence").textContent = unknown ? "" : "التكافؤ عند " + equivalenceMl.toFixed(3) + " mL";
  $("#labUnknownPanel").hidden = !unknown;
  $("#labMeasureEndpoint").disabled = !unknown || addedMl <= 0 || labIndicator.value === "none";
  $("#labObservedEndpoint").textContent = observedEndpointMl === null ? "—" : observedEndpointMl.toFixed(3) + " mL";
  $("#labEstimatedConcentration").textContent = observedEndpointMl === null ? "—" :
    estimateTitrationConcentration(observedEndpointMl).toFixed(4) + " mol/L";
  const trialsActive = titrationTrials.length > 0;
  titrationSetup.forEach(control => {control.disabled = trialsActive;});
  $("#labAddTrial").disabled = !unknown || observedEndpointMl === null || titrationTrials.length >= titrationTrialLimit;
  $("#labClearTrials").disabled = !trialsActive;
  $("#labTrialSetupStatus").textContent = titrationTrials.length >= titrationTrialLimit ? "بلغت السلسلة حدّ 8 محاولات." :
    trialsActive ? "الإعدادات ثابتة لهذه السلسلة. احفظها في الدفتر قبل مسحها أو تغيير الإعدادات." : "";
  $("#volumeValue").textContent = addedMl.toFixed(3);
  $("#phValue").textContent = pH.toFixed(2);
  $("#titrationState").textContent = unknown ? "استدلّ من القراءات" : readings[state][0];
  $("#observationText").textContent = unknown
    ? "راقب لون الدليل وقدّر نقطة النهاية. تركيز العينة وحجم التكافؤ النظري مخفيان في هذا الوضع."
    : readings[state][1];
  $("#labIndicatorNote").textContent = indicator.note;
  $("#indicatorText").textContent = colorName;
  $("#labColorValue").textContent = colorName;
  renderIndicatorComparison(pH);
  $("#indicatorDot").style.background = color;
  $("#liquid").style.setProperty("--liquid-color", color);
  $("#liquid").style.height = (acidVolumeMl + addedMl) / (acidVolumeMl + Number(labVolume.max)) * 85 + "%";
  labAddButtons.forEach(function(button){button.disabled = addedMl >= Number(labVolume.max);});
}

function resetLab() {
  observedEndpointMl = null;
  labVolume.value = "0";
  updateLab();
}

labVolume.addEventListener("input", updateLab);
labIndicator.addEventListener("change", function(){
  observedEndpointMl = null;
  updateLab();
});
$("#labMeasureEndpoint").addEventListener("click", function(){
  const volume = Number(labVolume.value);
  if (!unknownSample.checked || volume <= 0 || labIndicator.value === "none") return;
  observedEndpointMl = volume;
  updateLab();
});
$("#labAddTrial").addEventListener("click", function(){
  if (!unknownSample.checked || observedEndpointMl === null || titrationTrials.length >= titrationTrialLimit) return;
  titrationTrials.push({volume: observedEndpointMl, estimate: estimateTitrationConcentration(observedEndpointMl), included: true});
  renderTitrationTrialRows();
  resetLab();
  labVolume.focus();
});
$("#labClearTrials").addEventListener("click", function(){
  titrationTrials.length = 0;
  renderTitrationTrialRows();
  updateLab();
  labVolume.focus();
});
[labAcid, labBase, labConcentration, unknownSample].forEach(function(control){
  control.addEventListener("change", resetLab);
});
$("#resetLab").addEventListener("click", resetLab);
labAddButtons.forEach(function(button){
  button.addEventListener("click", function(){
    const amount = Number(labVolume.value) + Number(button.dataset.addVolume);
    labVolume.value = String(Math.min(amount, Number(labVolume.max)));
    updateLab();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $("#labDrop").animate([{opacity: 1, translate: "0 0"}, {opacity: 0, translate: "0 23px"}], {duration: 420});
    }
  });
});
renderTitrationTrialRows();
updateLab();

const experimentSelector = $("#labExperiment");
$("#labExperimentCount").textContent = arabicDigits(experimentSelector.options.length);
const reagentButtons = $$("[data-add-reagent]");
const initialReactant = 2;
const reagentLimit = 4;
const productBubbles = $("#productBubbles");
const bubbles = $$("span", productBubbles);
const productExperiments = {
  precipitation: {
    added: 0,
    title: "ترسيب كربونات الكالسيوم",
    sample: "كلوريد الكالسيوم (CaCl₂)",
    reagent: "كربونات الصوديوم (Na₂CO₃)",
    equation: "CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq)",
    explanation: "تتحد أيونات الكالسيوم والكربونات لتكوّن كربونات الكالسيوم الصلبة. يبقى الراسب الأبيض في الكأس.",
    appearance: "راسب أبيض",
    reference: "https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s130-chemical-rxns-precipitation-cacl2-na2co3-caco3"
  },
  gas: {
    added: 0,
    title: "تكوّن ثاني أكسيد الكربون",
    sample: "حمض الأسيتيك (CH₃COOH)",
    reagent: "بيكربونات الصوديوم (NaHCO₃)",
    equation: "CH₃COOH(aq) + NaHCO₃(aq) → CH₃COONa(aq) + H₂O(l) + CO₂(g)",
    explanation: "تمثّل الفقاعات تصاعد ثاني أكسيد الكربون. القراءة كمية CO₂ النظرية من حساب المتفاعلات؛ لا تقيس الغاز الذي غادر المحلول فعليًا.",
    appearance: "غاز CO₂ ناتج",
    reference: "https://www.acs.org/middleschoolchemistry/simulations/chapter6/lesson2.html"
  }
};

function stopBubbles() {
  bubbles.forEach(function(bubble){
    bubble.getAnimations().forEach(function(animation){animation.cancel();});
  });
  productBubbles.classList.remove("bubbles-still");
}

function showBubbles() {
  stopBubbles();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    productBubbles.classList.add("bubbles-still");
    return;
  }
  bubbles.forEach(function(bubble, index){
    bubble.animate([
      {opacity: 0, transform: "translateY(0) scale(.6)"},
      {opacity: 1, offset: .3},
      {opacity: 0, transform: "translateY(-82px) scale(1.12)"}
    ], {duration: 1050, delay: index * 110});
  });
}

function updateProductExperiment() {
  const mode = experimentSelector.value;
  const experiment = productExperiments[mode];
  if (!experiment) return;

  const quantity = Math.min(experiment.added, initialReactant);
  $("#productTitle").textContent = experiment.title;
  $("#productSample").textContent = experiment.sample;
  $("#productReagent").textContent = experiment.reagent;
  $("#productEquation").textContent = experiment.equation;
  $("#productExplanation").textContent = experiment.explanation;
  $("#productReference").href = experiment.reference;
  $("#reagentAdded").textContent = experiment.added.toFixed(1) + " mmol";
  $("#productAmount").textContent = quantity.toFixed(1) + " mmol";
  const remaining = initialReactant - quantity;
  const excess = experiment.added - quantity;
  $("#productRemaining").textContent = remaining.toFixed(1) + " mmol";
  $("#productExcess").textContent = excess.toFixed(1) + " mmol";
  $("#productAppearance").textContent = quantity === 0 ? "بلا تغيّر" :
    experiment.appearance + (remaining === 0 ? " · نفدت مادة الكأس" : "") +
    (excess > 0 ? " · فائض من المحلول المضاف" : "");
  const precipitate = $("#precipitateLayer");
  precipitate.style.height = mode === "precipitation" ? quantity / initialReactant * 38 + "%" : "0";
  reagentButtons.forEach(function(button){button.disabled = experiment.added >= reagentLimit;});
}

function selectLabExperiment(name) {
  experimentSelector.value = name;
  const isTitration = name === "titration";
  $("#titrationExperiment").hidden = !isTitration;
  $("#productExperiment").hidden = !productExperiments[name];
  $("#chromatographyExperiment").hidden = name !== "chromatography";
  $("#equilibriumExperiment").hidden = name !== "equilibrium";
  $("#kineticsExperiment").hidden = name !== "kinetics";
  $("#galvanicExperiment").hidden = name !== "galvanic";
  $("#spectroscopyExperiment").hidden = name !== "spectroscopy";
  $("#dilutionExperiment").hidden = name !== "dilution";
  $("#qualitativeExperiment").hidden = name !== "qualitative";
  $("#gravimetryExperiment").hidden = name !== "gravimetry";
  $("#calorimetryExperiment").hidden = name !== "calorimetry";
  $("#coordinationExperiment").hidden = name !== "coordination";
  stopBubbles();
  updateProductExperiment();
}

experimentSelector.addEventListener("change", function(){selectLabExperiment(experimentSelector.value);});

reagentButtons.forEach(function(button){
  button.addEventListener("click", function(){
    const mode = experimentSelector.value;
    const experiment = productExperiments[mode];
    const canProduce = experiment.added < initialReactant;
    experiment.added = Math.min(experiment.added + Number(button.dataset.addReagent), reagentLimit);
    updateProductExperiment();
    if (mode === "gas") {
      if (canProduce) showBubbles();
      else stopBubbles();
    }
  });
});

$("#resetProduct").addEventListener("click", function(){
  productExperiments[experimentSelector.value].added = 0;
  stopBubbles();
  updateProductExperiment();
});

const chromSample = $("#chromSample");
const chromSolvent = $("#chromSolvent");
const chromDistance = $("#chromDistance");
const chromAdvance = $("#advanceChrom");
const chromDyes = [
  {spot: $("#chromRed"), label: "١ أحمر", a: 0.28, b: 0.65},
  {spot: $("#chromBlue"), label: "٢ أزرق", a: 0.59, b: 0.34},
  {spot: $("#chromYellow"), label: "٣ أصفر", a: 0.81, b: 0.83}
];

function renderChromatography() {
  const front = Number(chromDistance.value);
  const maxDistance = Number(chromDistance.max);
  const started = front > 0;
  const dyeCount = chromSample.value === "duo" ? 2 : 3;
  const solvent = chromSolvent.value;

  $("#chromPaper").style.setProperty("--front-offset", (14 + front / maxDistance * 72) + "%");
  $("#chromFront").hidden = !started;
  $("#chromMixture").hidden = started;
  $("#chromDistanceValue").textContent = front.toFixed(1) + " cm";
  chromAdvance.disabled = front >= maxDistance;

  const rows = document.createDocumentFragment();
  chromDyes.forEach(function(dye, index){
    const present = index < dyeCount;
    // Front advances in tenths of a cm; model R_F values are hundredths.
    // Integer scaling retains all three decimal places of the simulated distance.
    const distance = Math.round(front * 10) * Math.round(dye[solvent] * 100) / 1000;
    dye.spot.hidden = !present || !started;
    if (!present) return;

    dye.spot.style.setProperty("--spot-offset", (14 + distance / maxDistance * 72) + "%");
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = dye.label;
    const travel = document.createElement("td");
    travel.dir = "ltr";
    travel.textContent = distance.toFixed(3) + " cm";
    const ratio = document.createElement("td");
    ratio.textContent = started ? (distance / front).toFixed(2) : "—";
    row.append(label, travel, ratio);
    rows.append(row);
  });
  $("#chromReadings").replaceChildren(rows);
  $("#chromObservation").textContent = started
    ? (front >= maxDistance
      ? "بلغت الجبهة نهاية مسار المحاكاة. قد تتراكب البقع المتقاربة؛ قارن المسافات وعوامل الإعاقة."
      : "تتحرك الأصباغ مسافات مختلفة تبعًا لتفاعلها مع الورقة والطور المتحرك. قد تتراكب البقع المتقاربة.")
    : "قبل تحرّك الجبهة تتراكب الأصباغ على خط الانطلاق. عامل الإعاقة غير معرّف عند مسافة جبهة صفرية.";
}

function resetChromatography() {
  chromDistance.value = "0";
  renderChromatography();
}

[chromSample, chromSolvent].forEach(function(control){
  control.addEventListener("change", resetChromatography);
});
chromDistance.addEventListener("input", renderChromatography);
chromAdvance.addEventListener("click", function(){
  chromDistance.value = String(Math.min(Number(chromDistance.value) + 1, Number(chromDistance.max)));
  renderChromatography();
});
$("#resetChrom").addEventListener("click", resetChromatography);
renderChromatography();

// BEGIN chrom polarity math
function chromPairComparison(reference, alternative, pair) {
  const [first, second] = pair;
  if (!Number.isInteger(first) || !Number.isInteger(second) || first >= second || first < 0 ||
      !reference || !alternative || reference.length !== alternative.length || second >= reference.length) return null;
  const difference = values => {
    const [a,b] = [values[first],values[second]];
    if (![a,b].every(v => Number.isInteger(v) && v >= 0 && v < 100)) return NaN;
    return b - a;
  };
  const signedA = difference(reference), signedB = difference(alternative);
  if (!Number.isFinite(signedA) || !Number.isFinite(signedB)) return null;
  const gapA = Math.abs(signedA), gapB = Math.abs(signedB);
  return {gapA,gapB,orderReversed:signedA*signedB<0,larger:gapA===gapB ? "=" : gapA>gapB ? "a" : "b"};
}
// END chrom polarity math

const chromPolarity = (function(){
  const pairPicker = $("#chromComparePair");
  const save = $("#recordChromPhase");
  const clear = $("#clearChromPhases");
  const labels = {a:"الطور أ",b:"الطور ب"};
  let snapshots = {}, matchedFront = null;
  const rf = n => (n/100).toFixed(2);
  const frontLabel = n => (n/10).toFixed(1) + " cm";
  const dyeList = () => chromDyes.slice(0,chromSample.value==="duo" ? 2 : 3);

  function resetPairs() {
    const dyes = dyeList();
    const options = [];
    for (let i=0;i<dyes.length;i++) for (let j=i+1;j<dyes.length;j++) {
      options.push(new Option(dyes[i].label+" / "+dyes[j].label,i+","+j));
    }
    pairPicker.replaceChildren(...options);
  }
  function currentPair() {
    return pairPicker.value.split(",").map(Number);
  }
  function comparison() {
    return chromPairComparison(snapshots.a,snapshots.b,currentPair());
  }
  function outcome(result) {
    if (!result) return "";
    const gap = result.larger==="=" ? "فرق عامل الإعاقة متساوٍ لهذا الزوج." :
      "أكبر فرق بين مركزي البقعتين لهذا الزوج في "+labels[result.larger]+".";
    return gap + (result.orderReversed ? " انعكس ترتيب البقعتين بين الطورين." : "");
  }
  function state() {
    const front = Math.round(Number(chromDistance.value)*10);
    if (!Object.hasOwn(labels,chromSolvent.value) || !Number.isFinite(front)) return "اختر إعدادًا صالحًا للمقارنة.";
    if (snapshots.a && snapshots.b) return "اكتملت المقارنة. غيّر زوج البقع أو امسح المقارنة.";
    if (snapshots[chromSolvent.value]) return "ثُبّت هذا الطور. اختر الطور الآخر من أعلى التجربة.";
    if (front===0) return "حرّك الجبهة أولًا؛ عامل الإعاقة غير معرّف عند الصفر.";
    if (matchedFront!==null && front!==matchedFront) return "اجعل مسافة الجبهة مساوية للمقارنة: "+frontLabel(matchedFront)+".";
    return null;
  }
  function sync() {
    const message = state();
    save.disabled = message!==null;
    clear.disabled = matchedFront===null;
    const status = $("#chromPolarityStatus");
    const text = message || "القراءة جاهزة للتثبيت.";
    if (status.textContent!==text) status.textContent = text;
  }
  function render() {
    sync();
    $("#chromCompareFront").textContent = matchedFront === null ? "—" : frontLabel(matchedFront);
    $("#chromCompareRows").replaceChildren(...dyeList().map((dye,i)=>{
      const row = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = dye.label;
      row.append(label);
      for (const phase of ["a","b"]) {
        const cell = document.createElement("td");
        cell.textContent = snapshots[phase] ? rf(snapshots[phase][i]) : "—";
        cell.dir = "ltr";
        row.append(cell);
      }
      return row;
    }));
    const result = comparison();
    $("#chromGapA").textContent = result ? rf(result.gapA) : "—";
    $("#chromGapB").textContent = result ? rf(result.gapB) : "—";
    $("#chromCompareOutcome").textContent = outcome(result);
  }
  function reset() {
    snapshots = {};
    matchedFront = null;
    render();
  }
  save.addEventListener("click", ()=>{
    if (state()!==null) return;
    matchedFront = Math.round(Number(chromDistance.value)*10);
    const phase = chromSolvent.value;
    snapshots[phase] = dyeList().map(dye=>Math.round(dye[phase]*100));
    render();
  });
  clear.addEventListener("click",reset);
  chromSample.addEventListener("change",()=>{resetPairs();reset();});
  chromSolvent.addEventListener("change",sync);
  chromDistance.addEventListener("input",sync);
  chromAdvance.addEventListener("click",sync);
  $("#resetChrom").addEventListener("click",sync);
  pairPicker.addEventListener("change",render);
  resetPairs();
  render();
  return {
    notebookReadings() {
      const result = comparison();
      if (!result || !$("#chromPolarity").open) return [];
      const reading = (label,value) => ({label,value});
      const dyes = dyeList();
      const [a,b] = currentPair();
      return [
        reading("جبهة مقارنة الفصل",frontLabel(matchedFront)),
        ...dyes.map((dye,i)=>reading("عامل الإعاقة في الطورين · "+dye.label,
          labels.a+" "+rf(snapshots.a[i])+" · "+labels.b+" "+rf(snapshots.b[i]))),
        reading("زوج المقارنة",dyes[a].label+" / "+dyes[b].label),
        reading("فرق عامل الإعاقة في الطور أ",rf(result.gapA)),
        reading("فرق عامل الإعاقة في الطور ب",rf(result.gapB)),
        reading("ملاحظة المقارنة",outcome(result))
      ];
    }
  };
})();


const equilibriumInitialAmount = 6;
const equilibriumLimit = 12;
const forwardConstant = 0.40;
const reverseConstant = 0.20;
const equilibriumConstant = forwardConstant / reverseConstant;
const equilibriumRateTolerance = 0.005;
const equilibriumDose = 2;
const equilibriumAddButtons = $$("[data-equilibrium-add]");
let equilibrium = {a: equilibriumInitialAmount, b: 0, time: 0};
let equilibriumReference = null;
let equilibriumLive = null;

function renderEquilibriumComparison() {
  const reference = equilibriumReference;
  const live = equilibriumLive;
  $("#equilibriumReferenceQ").textContent = reference?.q ?? "—";
  $("#equilibriumReferenceNet").textContent = reference?.net ?? "—";
  $("#equilibriumLiveQ").textContent = live.q;
  $("#equilibriumLiveNet").textContent = live.net;
  $("#equilibriumCompareK").textContent = equilibriumConstant.toFixed(2);
  $("#equilibriumClearReference").disabled = !reference;
}


function renderEquilibrium() {
  const total = equilibrium.a + equilibrium.b;
  const forward = forwardConstant * equilibrium.a;
  const reverse = reverseConstant * equilibrium.b;
  const difference = forward - reverse;
  const quotient = equilibrium.a > 0 ? equilibrium.b / equilibrium.a : Infinity;
  const state = Math.abs(difference) < equilibriumRateTolerance ? "قريب من الاتزان"
    : difference > 0 ? "يتكوّن المزيد من B" : "يتكوّن المزيد من A";

  $("#equilibriumTime").textContent = equilibrium.time + " s";
  $("#equilibriumTotal").textContent = total.toFixed(2) + " mmol";
  $("#equilibriumState").textContent = state;
  $("#equilibriumAmountA").textContent = equilibrium.a.toFixed(2) + " mmol";
  $("#equilibriumAmountB").textContent = equilibrium.b.toFixed(2) + " mmol";
  $("#equilibriumForward").textContent = forward.toFixed(3) + " mmol/s";
  $("#equilibriumReverse").textContent = reverse.toFixed(3) + " mmol/s";
  const displayedQuotient = Number.isFinite(quotient) ? quotient.toFixed(3) : "∞";
  $("#equilibriumQuotient").textContent = displayedQuotient;
  $("#equilibriumConstant").textContent = equilibriumConstant.toFixed(2);
  const net = Number(difference.toFixed(3));
  const displayedNet = (net > 0 ? "+" : "") + net.toFixed(3) + " mmol/s";
  $("#equilibriumNet").textContent = displayedNet;
  equilibriumLive = {q: displayedQuotient, net: displayedNet};
  renderEquilibriumComparison();
  $("#equilibriumBarA").style.width = equilibrium.a / equilibriumLimit * 100 + "%";
  $("#equilibriumBarB").style.width = equilibrium.b / equilibriumLimit * 100 + "%";
  const blueShare = equilibrium.a / total;
  const blue = [68, 126, 191];
  const yellow = [240, 195, 100];
  const rgb = blue.map((channel, i) => Math.round(channel * blueShare + yellow[i] * (1 - blueShare)));
  $("#equilibriumFluid").style.backgroundColor = "rgb(" + rgb.join(", ") + ")";
  equilibriumAddButtons.forEach(function(button){button.disabled = total + equilibriumDose > equilibriumLimit + 1e-9;});
}

function advanceEquilibrium(seconds) {
  const total = equilibrium.a + equilibrium.b;
  const rateSum = forwardConstant + reverseConstant;
  const equilibriumA = total * reverseConstant / rateSum;
  // The deviation from the equilibrium amount decays exponentially.
  equilibrium.a = equilibriumA + (equilibrium.a - equilibriumA) * Math.exp(-rateSum * seconds);
  equilibrium.b = total - equilibrium.a;
  equilibrium.time += seconds;
  renderEquilibrium();
}

$$("[data-equilibrium-time]").forEach(function(button){
  button.addEventListener("click", function(){advanceEquilibrium(Number(button.dataset.equilibriumTime));});
});
equilibriumAddButtons.forEach(function(button){
  button.addEventListener("click", function(){
    const species = button.dataset.equilibriumAdd;
    if ((species !== "a" && species !== "b") ||
        equilibrium.a + equilibrium.b + equilibriumDose > equilibriumLimit + 1e-9) return;
    equilibrium[species] += equilibriumDose;
    renderEquilibrium();
  });
});
$("#equilibriumPinReference").addEventListener("click", function(){
  equilibriumReference = equilibriumLive;
  $("#equilibriumReferenceStatus").textContent = "ثُبّتت القراءة الحالية للمقارنة.";
  renderEquilibriumComparison();
});
$("#equilibriumClearReference").addEventListener("click", function(){
  equilibriumReference = null;
  $("#equilibriumReferenceStatus").textContent = "أُزيلت القراءة المرجعية.";
  renderEquilibriumComparison();
});
$("#resetEquilibrium").addEventListener("click", function(){
  equilibriumReference = null;
  $("#equilibriumReferenceStatus").textContent = "";
  equilibrium = {a: equilibriumInitialAmount, b: 0, time: 0};
  renderEquilibrium();
});
renderEquilibrium();

const kineticsActivationEnergy = 45000;
const gasConstant = 8.314;
const kineticsReferenceKelvin = 293.15;
const kineticsReferenceRate = 0.04;
const kineticsTimeLimit = 60;
const kineticsTimeButtons = $$("[data-kinetics-time]");
const kineticsVessels = ["A", "B"].map(function(id){
  return {
    temperature: $("#kineticsTemp" + id),
    label: $("#kineticsLabel" + id),
    fluid: $("#kineticsFluid" + id),
    remaining: $("#kineticsRemaining" + id),
    consumed: $("#kineticsConsumed" + id),
    instantaneous: $("#kineticsInstantaneous" + id),
    rate: $("#kineticsRate" + id),
    halfLife: $("#kineticsHalfLife" + id),
    milestones: [1, 2].map(n => ({
      time: $("#kineticsMilestone" + id + n),
      status: $("#kineticsMilestoneStatus" + id + n)
    }))
  };
});
let kineticsTime = 0;

function kineticsRateAt(celsius) {
  const kelvin = celsius + 273.15;
  return kineticsReferenceRate * Math.exp(kineticsActivationEnergy / gasConstant *
    (1 / kineticsReferenceKelvin - 1 / kelvin));
}

function renderKinetics() {
  const temperatures = kineticsVessels.map(function(vessel){return Number(vessel.temperature.value);});
  kineticsVessels.forEach(function(vessel, index){
    const temperature = temperatures[index];
    const rate = kineticsRateAt(temperature);
    const remaining = Math.exp(-rate * kineticsTime);
    vessel.label.textContent = temperature + " °C";
    vessel.fluid.style.setProperty("--kinetics-intensity", remaining);
    vessel.remaining.textContent = (remaining * 100).toFixed(4) + "%";
    vessel.consumed.textContent = (-Math.expm1(-rate * kineticsTime) * 100 || 0).toFixed(4) + "%";
    vessel.instantaneous.textContent = (100 * rate * remaining).toFixed(5) + " %/s";
    vessel.rate.textContent = rate.toFixed(5) + " s⁻¹";
    const halfLife = Math.log(2) / rate;
    vessel.halfLife.textContent = halfLife.toFixed(2) + " s";
    vessel.milestones.forEach(function(milestone, index){
      const threshold = (index + 1) * halfLife;
      milestone.time.textContent = threshold.toFixed(2) + " s";
      milestone.status.textContent = kineticsTime >= threshold ? "بلغها" : "لم يبلغها";
    });
  });
  $("#kineticsTime").textContent = kineticsTime + " s";
  let observation = "عند تساوي الحرارة تتطابق قراءات الوعاءين في هذا النموذج.";
  if (temperatures[0] !== temperatures[1]) {
    const warmer = temperatures[0] > temperatures[1] ? "الأول" : "الثاني";
    observation = "ثابت السرعة أكبر في الوعاء " + warmer + " لأن درجة حرارته أعلى.";
    if (kineticsTime > 0) {
      observation += " استُهلكت فيه نسبة أكبر، لكن معدل الاستهلاك اللحظي يعتمد أيضًا على المادة المتبقية.";
    }
  }
  if (kineticsTime >= kineticsTimeLimit) observation += " بلغ الزمن حد المحاكاة.";
  $("#kineticsObservation").textContent = observation;
  kineticsTimeButtons.forEach(function(button){button.disabled = kineticsTime >= kineticsTimeLimit;});
}

function resetKinetics() {
  kineticsTime = 0;
  renderKinetics();
}

kineticsVessels.forEach(function(vessel){vessel.temperature.addEventListener("change", resetKinetics);});
kineticsTimeButtons.forEach(function(button){
  button.addEventListener("click", function(){
    kineticsTime = Math.min(kineticsTime + Number(button.dataset.kineticsTime), kineticsTimeLimit);
    renderKinetics();
  });
});
$("#resetKinetics").addEventListener("click", resetKinetics);
renderKinetics();

const cellLeft = $("#cellLeft");
const cellRight = $("#cellRight");
const cellBridge = $("#cellBridge");
const cellMetals = {
  Zn: {potential: -0.7618, color: "#8da8bb"},
  Cu: {potential: 0.340, color: "#d08655"},
  Mg: {potential: -2.372, color: "#c2c6ce"}
};

function formatCellMeter(voltage) {
  return (voltage > 0 ? "+" : "") + voltage.toFixed(2) + " V";
}

function renderCell() {
  const left = cellLeft.value;
  const right = cellRight.value;
  const connected = cellBridge.checked;
  const leftPotential = cellMetals[left].potential;
  const rightPotential = cellMetals[right].potential;
  const voltage = rightPotential - leftPotential;
  const hasReaction = connected && voltage !== 0;
  const anode = voltage > 0 ? left : right;
  const cathode = voltage > 0 ? right : left;

  $("#cellLeftMetal").textContent = left + (hasReaction ? (voltage > 0 ? " (−)" : " (+)") : "");
  $("#cellRightMetal").textContent = right + (hasReaction ? (voltage > 0 ? " (+)" : " (−)") : "");
  $("#cellLeftIon").textContent = left + "²⁺(aq)";
  $("#cellRightIon").textContent = right + "²⁺(aq)";
  $("#cellLeftRod").style.backgroundColor = cellMetals[left].color;
  $("#cellRightRod").style.backgroundColor = cellMetals[right].color;
  $("#cellBridgeDiagram").classList.toggle("is-connected", connected);
  const meter = connected ? formatCellMeter(voltage) : "—";
  const standard = connected ? Math.abs(voltage).toFixed(4) + " V" : "—";
  $("#cellVoltage").textContent = meter;
  $("#cellCompareCurrent").textContent = meter;
  $("#cellCompareSwapped").textContent = connected ? formatCellMeter(-voltage) : "—";
  $("#cellCompareStandard").textContent = standard;
  $("#cellLeftPotential").textContent = (leftPotential > 0 ? "+" : "") + leftPotential.toFixed(4) + " V";
  $("#cellRightPotential").textContent = (rightPotential > 0 ? "+" : "") + rightPotential.toFixed(4) + " V";
  $("#cellStandardVoltage").textContent = standard;
  $("#cellAnode").textContent = hasReaction ? anode : "—";
  $("#cellCathode").textContent = hasReaction ? cathode : "—";
  $("#cellElectronDirection").textContent = hasReaction ? anode + " → " + cathode : "—";
  $("#cellIonDirection").textContent = hasReaction
    ? "الأنيونات نحو " + anode + "؛ الكاتيونات نحو " + cathode
    : "—";
  $("#cellAnodeReaction").textContent = hasReaction
    ? anode + "(s) → " + anode + "²⁺(aq) + 2e⁻" : "—";
  $("#cellCathodeReaction").textContent = hasReaction
    ? cathode + "²⁺(aq) + 2e⁻ → " + cathode + "(s)" : "—";
  const reaction = $("#cellReaction");
  reaction.hidden = !hasReaction;
  reaction.textContent = hasReaction
    ? anode + "(s) + " + cathode + "²⁺(aq) → " + anode + "²⁺(aq) + " + cathode + "(s)"
    : "";
  let status = "صِل الجسر الملحي لإظهار قراءة الخلية في هذا النموذج.";
  if (connected) {
    status = hasReaction ? "القطب الموجب في جهة " + (voltage > 0 ? "اليمين." : "اليسار.") +
      " تعرض المحاكاة جهد الدائرة المفتوحة، لا تيارًا مستمرًا."
      : "نصفا الخلية متماثلان في الظروف القياسية، لذا فرق الجهد يساوي صفرًا.";
  }
  $("#cellStatus").textContent = status;
}

[cellLeft, cellRight, cellBridge].forEach(function(control){
  control.addEventListener("change", renderCell);
});
$("#swapCell").addEventListener("click", function(){
  const left = cellLeft.value;
  cellLeft.value = cellRight.value;
  cellRight.value = left;
  renderCell();
});
$("#resetCell").addEventListener("click", function(){
  cellLeft.value = "Zn";
  cellRight.value = "Cu";
  cellBridge.checked = false;
  renderCell();
});
renderCell();

const spectrumWavelength = $("#spectrumWavelength");
const spectrumConcentration = $("#spectrumConcentration");
const spectrumLength = $("#spectrumLength");
const spectrumChart = $("#spectrumChart");
const spectrumPeak = 525;
const spectralWidth = 30;
const spectrumPeakCoefficient = 50000;
const wavelengthColors = [[400, 275], [450, 225], [490, 190], [525, 130], [575, 55], [600, 28], [700, 0]];

function spectralCoefficient(wavelength) {
  const offset = (wavelength - spectrumPeak) / spectralWidth;
  return spectrumPeakCoefficient * Math.exp(-0.5 * offset * offset);
}

function spectralAbsorbance(wavelength, concentration, length) {
  return spectralCoefficient(wavelength) * concentration / 1e6 * length;
}

// Retain nonzero readings in the far tails without scientific notation,
// which also keeps the existing notebook's numeric chart parser compatible.
function formatSpectralReading(value, digits, extraDigits, upperBound) {
  const ordinary = value.toFixed(digits);
  if ((value > 0 && Number(ordinary) === 0) ||
      (upperBound !== undefined && value < upperBound && Number(ordinary) === upperBound)) {
    return value.toFixed(extraDigits);
  }
  return ordinary;
}

function drawSpectrum(wavelength, concentration, length) {
  const ctx = spectrumChart.getContext("2d");
  if (!ctx) return;
  const left = 42, right = 501, top = 13, bottom = 192;
  const x = function(nm){return left + (nm - 400) / 300 * (right - left);};
  const y = function(absorbance){return bottom - absorbance / 2 * (bottom - top);};
  ctx.clearRect(0, 0, spectrumChart.width, spectrumChart.height);
  ctx.font = "15px sans-serif";
  ctx.fillStyle = "#385762";
  ctx.strokeStyle = "#dce7e6";
  ctx.lineWidth = 1;
  [0, .5, 1, 1.5, 2].forEach(function(value){
    ctx.beginPath();
    ctx.moveTo(left, y(value));
    ctx.lineTo(right, y(value));
    ctx.stroke();
    ctx.fillText(value.toFixed(1), 3, y(value) + 5);
  });
  [400, 500, 600, 700].forEach(function(value){ctx.fillText(String(value), x(value) - 13, bottom + 19);});
  ctx.fillText("nm", (left + right) / 2 - 10, 227);
  ctx.strokeStyle = "#8b438f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x(400), y(spectralAbsorbance(400, concentration, length)));
  for (let nm = 401; nm <= 700; nm += 1) {
    ctx.lineTo(x(nm), y(spectralAbsorbance(nm, concentration, length)));
  }
  ctx.stroke();
  ctx.fillStyle = "#176a62";
  ctx.beginPath();
  ctx.arc(x(wavelength), y(spectralAbsorbance(wavelength, concentration, length)), 5, 0, 2 * Math.PI);
  ctx.fill();
}

function renderSpectroscopy() {
  const wavelength = Number(spectrumWavelength.value);
  const concentration = Number(spectrumConcentration.value);
  const length = Number(spectrumLength.value);
  const coefficient = spectralCoefficient(wavelength);
  const absorbance = spectralAbsorbance(wavelength, concentration, length);
  const transmittance = Math.pow(10, -absorbance);
  const absorbed = -Math.expm1(-Math.LN10 * absorbance) || 0;
  const nextColor = wavelengthColors.findIndex(function(stop){return wavelength <= stop[0];});
  const [highWavelength, highHue] = wavelengthColors[nextColor];
  const [lowWavelength, lowHue] = wavelengthColors[Math.max(0, nextColor - 1)];
  const fraction = nextColor === 0 ? 0 : (wavelength - lowWavelength) / (highWavelength - lowWavelength);
  const hue = lowHue + (highHue - lowHue) * fraction;

  $("#spectrumWavelengthValue").textContent = wavelength + " nm";
  $("#spectrumConcentrationValue").textContent = concentration + " µmol/L";
  $("#spectrumAbsorbance").textContent = formatSpectralReading(absorbance, 4, 10);
  $("#spectrumTransmittance").textContent = formatSpectralReading(transmittance * 100, 4, 8, 100) + "%";
  $("#spectrumAbsorbed").textContent = formatSpectralReading(absorbed * 100, 4, 8, 100) + "%";
  $("#spectrumCoefficient").textContent = formatSpectralReading(coefficient, 2, 6) + " L·mol⁻¹·cm⁻¹";
  const path = $("#spectrumPath");
  path.style.setProperty("--beam-color", "hsl(" + hue + " 90% 67%)");
  path.style.setProperty("--beam-output", transmittance);
  path.style.setProperty("--sample-tint", concentration / 25);
  path.style.setProperty("--sample-width", (30 + length * 20) + "px");
  $("#spectrumPathLabel").style.setProperty("--sample-width", (30 + length * 20) + "px");
  drawSpectrum(wavelength, concentration, length);
}

[spectrumWavelength, spectrumConcentration].forEach(function(control){
  control.addEventListener("input", renderSpectroscopy);
});
spectrumLength.addEventListener("change", renderSpectroscopy);
$("#spectrumBlank").addEventListener("click", function(){
  spectrumConcentration.value = "0";
  renderSpectroscopy();
});
$("#resetSpectrum").addEventListener("click", function(){
  [spectrumWavelength, spectrumConcentration].forEach(function(control){control.value = control.defaultValue;});
  spectrumLength.value = "1";
  renderSpectroscopy();
});
renderSpectroscopy();

// BEGIN spectral calibration
function fitSpectralCalibration(points) {
  if (points.length < 3 || points.some(({c, a}) =>
    !Number.isFinite(c) || c <= 0 || !Number.isFinite(a) || a < 0
  ) || new Set(points.map(({c}) => c)).size !== points.length) return null;
  const avg = key => points.reduce((sum, point) => sum + point[key], 0) / points.length;
  const xc = avg("c"), ya = avg("a");
  const variance = points.reduce((sum, {c}) => sum + (c - xc) ** 2, 0);
  const slope = points.reduce((sum, {c, a}) => sum + (c - xc) * (a - ya), 0) / variance;
  const intercept = ya - slope * xc;
  if (!Number.isFinite(slope) || slope <= 0 || !Number.isFinite(intercept)) return null;
  return {slope, intercept, min: Math.min(...points.map(({c}) => c)), max: Math.max(...points.map(({c}) => c))};
}

function estimateSpectralConcentration(fit, absorbance) {
  if (!fit || !Number.isFinite(absorbance)) return null;
  const estimate = (absorbance - fit.intercept) / fit.slope;
  // Allow only floating-point round-off at either boundary, not extrapolation.
  const tolerance = 1e-9;
  return Number.isFinite(estimate) && estimate >= fit.min - tolerance && estimate <= fit.max + tolerance
    ? Math.min(fit.max, Math.max(fit.min, estimate)) : null;
}
function compareSpectralSensitivity(reference, alternate) {
  const alternateConcentrations = new Set(alternate.map(({c}) => c));
  if (reference.length !== alternate.length || !reference.every(({c}) => alternateConcentrations.has(c))) return null;
  const original = fitSpectralCalibration(reference);
  const comparison = fitSpectralCalibration(alternate);
  if (!original || !comparison) return null;
  const relative = 100 * (comparison.slope / original.slope);
  return Number.isFinite(relative) && relative > 0 ? {original, comparison, relative} : null;
}
// END spectral calibration math

const calibration = (function(){
  const settings = {wavelength: 525, length: 1};
  const choices = new Set(Array.from($("#calibrationStandard").options, option => Number(option.value)));
  const points = new Map();
  let blank = null, unknown = null, estimate = null, comparison = null;
  const wavelengthPicker = $("#sensitivityWavelength");
  const allowedWavelengths = new Set(Array.from(wavelengthPicker.options, option => Number(option.value)));
  const measure = (concentration, wavelength = settings.wavelength) =>
    Number(spectralAbsorbance(wavelength, concentration, settings.length).toFixed(4));
  const standards = () => Array.from(points, ([c, a]) => ({c, a})).sort((a, b) => a.c - b.c);
  const slopeUnit = "L/µmol";
  function makeRow(values) {
    const row = document.createElement("tr");
    for (const value of values) {
      const cell = document.createElement("td");
      cell.dir = "ltr";
      cell.textContent = value;
      row.append(cell);
    }
    return row;
  }
  const announce = message => { $("#calibrationStatus").textContent = message; };
  const precision = value => value.toFixed(4);
  const formatEquation = ({slope, intercept}) =>
    "A = " + slope.toFixed(5) + "c " + (intercept < -0.000005 ? "− " : "+ ") + Math.abs(intercept).toFixed(5);

  function draw(points, fit) {
    const canvas = $("#calibrationChart");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const left = 49, right = 491, top = 16, bottom = 200;
    const x = value => left + value / 20 * (right - left);
    const y = value => bottom - value * (bottom - top);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "17px sans-serif";
    ctx.fillStyle = "#385762";
    ctx.strokeStyle = "#c1d0d0";
    for (const label of [0, 0.25, 0.5, 0.75, 1]) {
      ctx.beginPath();
      ctx.moveTo(left, y(label));
      ctx.lineTo(right, y(label));
      ctx.stroke();
      ctx.fillText(String(label), 4, y(label) + 5);
    }
    for (const label of [0, 5, 10, 15, 20]) ctx.fillText(String(label), x(label) - 7, 224);
    if (fit) {
      ctx.strokeStyle = "#176a62";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x(fit.min), y(fit.slope * fit.min + fit.intercept));
      ctx.lineTo(x(fit.max), y(fit.slope * fit.max + fit.intercept));
      ctx.stroke();
      ctx.lineWidth = 1;
    }
    ctx.fillStyle = "#245b7c";
    for (const {c, a} of points) {
      ctx.beginPath();
      ctx.arc(x(c), y(a), 5, 0, 2 * Math.PI);
      ctx.fill();
    }
    if (comparison) {
      const {comparison: line, alternate} = comparison;
      ctx.save();
      ctx.setLineDash([8, 5]);
      ctx.strokeStyle = "#98490c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x(line.min), y(line.slope * line.min + line.intercept));
      ctx.lineTo(x(line.max), y(line.slope * line.max + line.intercept));
      ctx.stroke();
      ctx.fillStyle = "#98490c";
      for (const {c, a} of alternate) ctx.fillRect(x(c) - 4, y(a) - 4, 8, 8);
      ctx.restore();
    }
    if (estimate !== null) {
      const px = x(estimate), py = y(unknown);
      ctx.fillStyle = "#923b71";
      ctx.beginPath();
      ctx.moveTo(px, py - 7);
      ctx.lineTo(px + 7, py);
      ctx.lineTo(px, py + 7);
      ctx.lineTo(px - 7, py);
      ctx.fill();
    }
  }

  function render() {
    const readings = standards();
    const fit = fitSpectralCalibration(readings);
    $("#calibrationRows").replaceChildren(...readings.map(({c, a}) => makeRow([c, precision(a)])));
    $("#measureSensitivity").disabled = !fit;
    $("#sensitivityResult").hidden = !comparison;
    const chartKey = $("#sensitivityChartKey");
    chartKey.hidden = !comparison;
    chartKey.textContent = comparison ? "الخط المتصل والدوائر: 525 nm. الخط المتقطع والمربعات: " + comparison.wavelength + " nm." : "";
    if (comparison) {
      const wavelength = comparison.wavelength + " nm";
      $("#sensitivityMeasuredWavelength").textContent = wavelength;
      $("#sensitivityTableWavelength").textContent = wavelength;
      $("#sensitivityReferenceSlope").textContent = comparison.original.slope.toFixed(5) + " " + slopeUnit;
      $("#sensitivityAlternateSlope").textContent = comparison.comparison.slope.toFixed(5) + " " + slopeUnit;
      $("#sensitivityRatio").textContent = comparison.relative.toFixed(1) + "%";
    }
    $("#sensitivityRows").replaceChildren(...(comparison ? comparison.alternate.map(({c, a}) =>
      makeRow([c, precision(points.get(c)), precision(a)])) : []));
    $("#sensitivityStatus").textContent = comparison ? "اكتملت المقارنة على المعايير نفسها." :
      fit ? "اختر طولًا موجيًا ثم أعد قياس مجموعة المعايير." : "أكمل ثلاثة معايير أولًا.";
    $("#calibrationBlank").disabled = blank !== null;
    $("#calibrationMeasureStandard").disabled = blank === null;
    $("#calibrationMeasureUnknown").disabled = !fit;
    $("#calibrationEquation").textContent = fit ? formatEquation(fit) : "—";
    $("#calibrationUnknownA").textContent = unknown === null ? "—" : precision(unknown);
    $("#calibrationEstimate").textContent = estimate === null ? "—" : estimate.toFixed(2) + " µmol/L";
    draw(readings, fit);
    return fit;
  }

  $("#calibrationBlank").addEventListener("click", function(){
    if (blank !== null) return;
    blank = measure(0);
    render();
    announce("صُفّر بالمذيب. اختر معيارًا وقِس امتصاصيته.");
  });
  $("#calibrationMeasureStandard").addEventListener("click", function(){
    const c = Number($("#calibrationStandard").value);
    if (blank === null || !choices.has(c)) return;
    if (points.has(c)) {
      announce("هذا المعيار مسجّل بالفعل؛ اختر تركيزًا مختلفًا.");
      return;
    }
    points.set(c, measure(c) - blank);
    unknown = estimate = comparison = null;
    const fit = render();
    announce(fit ? "الملاءمة جاهزة. قِس العيّنة أو أضف معيارًا آخر." : "سُجّل المعيار. تحتاج إلى ثلاث تراكيز مختلفة على الأقل.");
  });
  $("#calibrationMeasureUnknown").addEventListener("click", function(){
    const fit = fitSpectralCalibration(Array.from(points, ([c, a]) => ({c, a})));
    if (blank === null || !fit) return;
    unknown = measure(11.3) - blank;
    estimate = estimateSpectralConcentration(fit, unknown);
    render();
    announce(estimate === null ? "قراءة العيّنة خارج مجال المعايير. وسّع المجال ثم أعد قياسها." : "اكتمل تقدير التركيز ضمن مجال المعايير.");
  });
  wavelengthPicker.addEventListener("change", function(){
    comparison = null;
    render();
  });
  $("#measureSensitivity").addEventListener("click", function(){
    const reference = standards();
    const wavelength = Number(wavelengthPicker.value);
    if (blank === null || !allowedWavelengths.has(wavelength) || reference.length < 3) return;
    const alternateBlank = measure(0, wavelength);
    const alternate = reference.map(({c}) => ({c, a: measure(c, wavelength) - alternateBlank}));
    const result = compareSpectralSensitivity(reference, alternate);
    comparison = result ? {...result, wavelength, alternate, alternateBlank} : null;
    render();
    if (!result) $("#sensitivityStatus").textContent = "تعذّر بناء خطّي معايرة قابلين للمقارنة.";
  });
  $("#calibrationReset").addEventListener("click", function(){
    points.clear();
    blank = unknown = estimate = comparison = null;
    $("#calibrationStandard").selectedIndex = 0;
    wavelengthPicker.value = "570";
    render();
    announce("بدأت سلسلة جديدة. صفّر بالمذيب أولًا.");
  });
  render();

  return {
    notebookReadings() {
      if (!$("#spectrumCalibration").open || blank === null) return null;
      const reading = (label, value) => ({label, value});
      return [
        reading("الطول الموجي للمعايرة", settings.wavelength + " nm"),
        reading("طول المسار للمعايرة", settings.length + " cm"),
        reading("امتصاصية المذيب", precision(blank)),
        ...Array.from(points).sort(([a], [b]) => a - b).map(([c, a]) =>
          reading("معيار بتركيز " + c + " µmol/L", precision(a))),
        reading("معادلة المعايرة", $("#calibrationEquation").textContent),
        reading("امتصاصية العيّنة U1", $("#calibrationUnknownA").textContent),
        reading("تركيز العيّنة المقدّر", $("#calibrationEstimate").textContent),
        reading("حالة السلسلة", estimate !== null ? "تقدير ضمن مجال المعايير" :
            unknown !== null ? "خارج مجال المعايير؛ لم يُقدَّر التركيز" : "العيّنة لم تُقَس"),
        ...(comparison ? [
          reading("الطول الموجي للمقارنة", comparison.wavelength + " nm"),
          reading("امتصاصية المذيب عند الطول الثاني", precision(comparison.alternateBlank)),
          reading("ميل المعايرة الأصلية", comparison.original.slope.toFixed(5) + " " + slopeUnit),
          reading("ميل المعايرة عند الطول الثاني", comparison.comparison.slope.toFixed(5) + " " + slopeUnit),
          reading("الميل الثاني نسبةً إلى الميل الأصلي", comparison.relative.toFixed(1) + "%"),
          ...comparison.alternate.map(({c, a}) => reading("المعيار عند الطول الثاني · " + c + " µmol/L", precision(a)))
        ] : [])
      ];
    }
  };
})();


const dilutionStock = $("#dilutionStock");
const dilutionButtons = $$("[data-dilution-water]");
const dilutionInitialVolume = 25;
const dilutionCapacity = 100;
let dilutionWater = 0;

function renderDilution() {
  const stock = Number(dilutionStock.value);
  const volume = dilutionInitialVolume + dilutionWater;
  // mol/L × mL gives mmol; mmol / mL gives mol/L.
  const solute = stock * dilutionInitialVolume;
  const concentration = solute / volume;
  $("#dilutionWater").textContent = dilutionWater + " mL";
  $("#dilutionVolume").textContent = volume + " mL";
  $("#dilutionSolute").textContent = solute.toFixed(2) + " mmol";
  $("#dilutionConcentration").textContent = concentration.toFixed(4) + " mol/L";
  $("#dilutionFluid").style.height = (100 * volume / dilutionCapacity) + "%";
  $("#dilutionFluid").style.setProperty("--dilution-tint", 0.15 + 0.75 * concentration / 0.4);
  const free = dilutionCapacity - volume;
  dilutionButtons.forEach(button => {button.disabled = Number(button.dataset.dilutionWater) > free;});
  $("#dilutionStatus").textContent = free === 0 ? "بلغت سعة الوعاء." :
    dilutionWater ? "زاد الحجم وخفّ التركيز، ولم تتغيّر كمية المذاب." : "أضف الماء وقارن القراءات.";
}

function resetDilution() {
  dilutionWater = 0;
  renderDilution();
}

dilutionStock.addEventListener("change", resetDilution);
$("#resetDilution").addEventListener("click", resetDilution);
dilutionButtons.forEach(function(button){
  button.addEventListener("click", function(){
    const dose = Number(button.dataset.dilutionWater);
    if (dilutionInitialVolume + dilutionWater + dose > dilutionCapacity) return;
    dilutionWater += dose;
    renderDilution();
  });
});
renderDilution();

const qualitativeSample = $("#qualitativeSample");
const qualitativeTests = $$("[data-qualitative-well]");
const qualitativePatterns = {
  chloride: {calcium: false, silver: true},
  carbonate: {calcium: true, silver: true},
  nitrate: {calcium: false, silver: false}
};
const qualitativeUnknowns = {a: "carbonate", b: "nitrate", c: "chloride"};
const qualitativeObservations = new Map();

function renderQualitative() {
  qualitativeTests.forEach(function(button){
    const id = button.dataset.qualitativeWell;
    const observation = $("#" + id);
    const measured = qualitativeObservations.has(id);
    const precipitate = qualitativeObservations.get(id) === true;
    observation.textContent = !measured ? "لم يُختبر" : precipitate ? "ظهر راسب" : "لم يظهر راسب";
    observation.classList.toggle("qualitative-tested", measured);
    observation.classList.toggle("qualitative-precipitate", precipitate);
    button.disabled = measured;
  });
}

qualitativeTests.forEach(function(button){
  button.addEventListener("click", function(){
    const {qualitativeWell, sample, reagent} = button.dataset;
    if (qualitativeObservations.has(qualitativeWell)) return;
    const ion = sample === "unknown" ? qualitativeUnknowns[qualitativeSample.value] : sample;
    qualitativeObservations.set(qualitativeWell, qualitativePatterns[ion][reagent]);
    renderQualitative();
  });
});
qualitativeSample.addEventListener("change", function(){
  qualitativeTests.filter(button => button.dataset.sample === "unknown")
    .forEach(button => qualitativeObservations.delete(button.dataset.qualitativeWell));
  renderQualitative();
});
$("#resetQualitative").addEventListener("click", function(){
  qualitativeObservations.clear();
  renderQualitative();
});
renderQualitative();

const gravSample = $("#gravSample");
const gravTransfer = $("#gravTransfer");
const gravActions = $$("[data-grav-step]");
const gravSteps = ["tare", "precipitate", "filter", "dry", "confirm", "calculate"];
const gravStages = [
  "ابدأ بوزن الوعاء الفارغ.",
  "سُجّلت كتلة الوعاء. كوّن راسب كربونات الكالسيوم.",
  "تكوّن الراسب. افصله وانقله إلى وعاء الوزن.",
  "ظهرت كتلة الراسب الرطب مع الوعاء. لا تُستخدم لحساب كمية الكالسيوم.",
  "هذه القراءة الجافة الأولى. أعد الوزن للتحقق من الثبات.",
  "تطابقت القراءتان الجافتان. احسب كمية الكالسيوم من كتلة الراسب وحده.",
  "اكتمل التقدير. احفظ القياس في الدفتر وقارنه بقياس آخر للعينة نفسها."
];
const gravFormulaMass = 100.086; // Ca + C + 3 × O, abridged CIAAW values
const gravCalciumMolarMass = 40.078;
const gravSampleAmounts = {a: 2, b: 3.5, c: 5};
let gravStage = 0;

// Work in hundredths of a milligram on the synthetic balance.
// 1 mmol × g/mol gives mg; use the measured net mass for inference.
function renderGravimetry() {
  const tare = 125000;
  const recovery = gravTransfer.value === "loss" ? 0.90 : 1;
  const recovered = Math.round(gravSampleAmounts[gravSample.value] * gravFormulaMass * recovery * 100);
  const dryGross = tare + recovered;
  const wetGross = dryGross + 2000; // fixed simulated retained moisture, not a measured property
  const measuredNetMg = (dryGross - tare) / 100;
  const amountMmol = measuredNetMg / gravFormulaMass;
  const calciumMg = amountMmol * gravCalciumMolarMass;
  const displayMass = hundredths => (hundredths / 100).toFixed(2) + " mg";
  const readings = {
    gravTareMass: [1, displayMass(tare)],
    gravWetMass: [3, displayMass(wetGross)],
    gravDryFirst: [4, displayMass(dryGross)],
    gravDrySecond: [5, displayMass(dryGross)],
    gravDryNet: [5, displayMass(dryGross - tare)],
    gravCalciumAmount: [6, amountMmol.toFixed(3) + " mmol"],
    gravCalciumMass: [6, calciumMg.toFixed(2) + " mg"]
  };
  for (const [id, [since, value]] of Object.entries(readings)) {
    $("#" + id).textContent = gravStage >= since ? value : "—";
  }
  $("#gravBalance").textContent = gravStage >= 4 ? displayMass(dryGross) :
    gravStage === 3 ? displayMass(wetGross) : gravStage === 1 ? displayMass(tare) : "—";
  const station = $("#gravStation");
  station.dataset.stage = String(gravStage);
  station.style.setProperty("--grav-solid", (gravSampleAmounts[gravSample.value] * 5 * (gravStage >= 3 ? recovery : 1)) + "%");
  $("#gravStage").textContent = gravStages[gravStage];
  gravSample.disabled = gravStage > 0;
  gravTransfer.disabled = gravStage > 0;
  gravActions.forEach(button => {button.disabled = button.dataset.gravStep !== gravSteps[gravStage];});
}

gravActions.forEach(function(button){
  button.addEventListener("click", function(){
    if (button.dataset.gravStep !== gravSteps[gravStage]) return;
    gravStage += 1;
    renderGravimetry();
    (gravActions.find(next => !next.disabled) || $("#resetGravimetry")).focus();
  });
});
[gravSample, gravTransfer].forEach(control => control.addEventListener("change", renderGravimetry));
$("#resetGravimetry").addEventListener("click", function(){
  gravStage = 0;
  renderGravimetry();
  gravSample.focus();
});
renderGravimetry();

const calHotMass = $("#calHotMass");
const calColdMass = $("#calColdMass");
const calHotTemp = $("#calHotTemp");
const calColdTemp = $("#calColdTemp");
const calVesselCapacity = $("#calVesselCapacity");
const calPrediction = $("#calPrediction");
const calControls = [calHotMass, calColdMass, calHotTemp, calColdTemp, calVesselCapacity];
const calWaterSpecificHeat = 4.184;
let calResult = null;

function calorimetryBalance(hotMass, coldMass, hotTemp, coldTemp, vesselCapacity) {
  const hotCapacity = hotMass * calWaterSpecificHeat;
  const coldCapacity = coldMass * calWaterSpecificHeat;
  const t = coldTemp + (hotTemp - coldTemp) * hotCapacity / (hotCapacity + coldCapacity + vesselCapacity);
  return {t, hot: hotCapacity * (t - hotTemp), cold: coldCapacity * (t - coldTemp), vessel: vesselCapacity * (t - coldTemp)};
}

function formatCalorimetry(value, unit, signed = false) {
  const amount = Number(value.toFixed(2));
  return (signed && amount > 0 ? "+" : "") + amount.toFixed(2) + " " + unit;
}

function renderCalorimetry() {
  const mixed = calResult !== null;
  const [hotMass, coldMass, , coldTemp] = calControls.map(control => Number(control.value));
  const station = $("#calStation");
  station.classList.toggle("is-mixed", mixed);
  station.style.setProperty("--cal-mix-color", "hsl(" + (215 - (mixed ? calResult.t : coldTemp) * 2.5) + " 65% 65%)");
  station.querySelector(".cal-fluid-hot").style.setProperty("--cal-fill", hotMass / 3 + "%");
  station.querySelector(".cal-fluid-cold").style.setProperty("--cal-fill", coldMass / 3 + "%");
  station.querySelector(".cal-mix .reactor-fluid").style.setProperty("--cal-fill", (hotMass+coldMass) / 3 + "%");
  for (const control of [...calControls, calPrediction]) control.disabled = mixed;
  $("#calMix").disabled = mixed;
  const predicted = mixed && calResult.prediction !== null;
  const readings = mixed ? {
    calFinalTemp: formatCalorimetry(calResult.t, "°C"),
    calRecordedPrediction: predicted ? formatCalorimetry(calResult.prediction, "°C") : "—",
    calPredictionDelta: predicted ? formatCalorimetry(calResult.t-calResult.prediction, "°C", true) : "—",
    calQHot: formatCalorimetry(calResult.hot, "J", true),
    calQCold: formatCalorimetry(calResult.cold, "J", true),
    calQVessel: formatCalorimetry(calResult.vessel, "J", true),
    calQTotal: formatCalorimetry(calResult.hot + calResult.cold + calResult.vessel, "J", true)
  } : {};
  for (const id of ["calFinalTemp","calRecordedPrediction","calPredictionDelta","calQHot","calQCold","calQVessel","calQTotal"]) {
    $("#" + id).textContent = readings[id] ?? "—";
  }
  $("#calStatus").textContent = mixed
    ? "بلغ المزيج الاتزان الحراري. احفظ القياس في الدفتر قبل بدء قياس آخر."
    : "العيّنتان منفصلتان. اضبط القيم ثم امزجهما.";
}

calControls.forEach(control => control.addEventListener("change", renderCalorimetry));
$("#calMix").addEventListener("click", function(){
  if (calResult || !calPrediction.reportValidity()) return;
  calResult = calorimetryBalance(...calControls.map(control => Number(control.value)));
  calResult.prediction = calPrediction.value === "" ? null : Number(calPrediction.value);
  renderCalorimetry();
  $("#calStatus").focus();
});
$("#resetCalorimetry").addEventListener("click", function(){
  calResult = null;
  calPrediction.value = "";
  renderCalorimetry();
  calHotMass.focus();
});
renderCalorimetry();


// BEGIN coordination model
function coordinationModel(complex, site) {
  if (complex === "platinum" && [1, 2, 3].includes(site)) {
    const trans = site === 2;
    return {
      metal: "Pt", formula: "[Pt(NH₃)₂Cl₂]", geometry: "مربع مستوٍ", angle: trans ? 180 : 90,
      arrangement: trans ? "متقابل (trans)" : "متجاور (cis)",
      ligands: Array.from({length:4}, (_, i) => ({label: i === 0 || i === site ? "Cl" : "NH₃", sites:[i]}))
    };
  }
  if (complex === "cobalt-ammine" || complex === "cobalt-en") {
    const chelated = complex === "cobalt-en";
    return {
      metal: "Co", formula: chelated ? "[Co(en)₃]³⁺" : "[Co(NH₃)₆]³⁺", geometry: "ثماني السطوح",
      angle: null, arrangement: null,
      ligands: chelated
        ? [[0, 2], [1, 4], [3, 5]].map(sites => ({label:"N", sites}))
        : Array.from({length:6}, (_, i) => ({label:"NH₃", sites:[i]}))
    };
  }
  return null;
}
// END coordination model

(function setupCoordination(){
  const complex = $("#coordinationComplex");
  const chloride = $("#coordinationChlorideSite");
  const diagram = $("#coordinationDiagram");
  const center = [170,114];
  const planar = [[278,114],[170,194],[62,114],[170,34]];
  // Opposed octahedral site pairs: 0/1, 2/3, 4/5.
  const octahedral = [[257,78],[83,150],[233,171],[107,57],[170,33],[170,195]];
  function add(tag, values, label) {
    const node = document.createElementNS("http://www.w3.org/2000/svg",tag);
    Object.entries(values).forEach(([name,value]) => node.setAttribute(name,value));
    if (label) node.textContent = label;
    diagram.append(node);
  }
  function atom([x,y], label, kind) {
    add("circle",{cx:x,cy:y,r:22,class:kind});
    add("text",{x,y:y+6,"text-anchor":"middle"},label);
  }
  function render() {
    const model = coordinationModel(complex.value,Number(chloride.value));
    if (!model) return;
    $("#coordinationChlorideControl").hidden = !model.arrangement;
    chloride.disabled = !model.arrangement;
    const donors = model.ligands.reduce((sum,ligand) => sum + ligand.sites.length,0);
    const arrangement = model.arrangement ? model.arrangement + " · " + model.angle + "°" : "غير منطبق";
    $("#coordinationFormula").textContent = model.formula;
    $("#coordinationGeometry").textContent = model.geometry;
    $("#coordinationNumber").textContent = donors;
    $("#coordinationLigandCount").textContent = model.ligands.length;
    $("#coordinationArrangement").textContent = arrangement;
    $("#coordinationObservation").textContent = model.arrangement
      ? "تغيير الموضع يغيّر العلاقة بين الكلوريدين، لا الصيغة ولا عدد الروابط."
      : model.ligands.length + " ليغاندات تشغل " + donors + " مواقع ارتباط حول الكوبالت.";
    diagram.replaceChildren();
    diagram.setAttribute("aria-label",model.geometry + "، العدد التناسقي " + donors + "، " + arrangement);
    const sites = model.arrangement ? planar : octahedral;
    for (const [x,y] of sites) add("line",{x1:center[0],y1:center[1],x2:x,y2:y,class:"coordination-bond"});
    for (const {sites:indices} of model.ligands) {
      if (indices.length !== 2) continue;
      const [[x,y],[u,v]] = indices.map(i => sites[i]);
      const cx = center[0] + ((x+u)/2-center[0])*1.55;
      const cy = center[1] + ((y+v)/2-center[1])*1.55;
      add("path",{d:"M "+x+" "+y+" Q "+cx+" "+cy+" "+u+" "+v,class:"coordination-chelate"});
    }
    atom(center,model.metal,"coordination-metal");
    for (const {label,sites:indices} of model.ligands) {
      for (const i of indices) atom(sites[i],label,label === "Cl" ? "coordination-chloride" : "coordination-donor");
    }
  }
  complex.addEventListener("change",render);
  chloride.addEventListener("change",render);
  render();
})();


// BEGIN complex formation model
function complexFormationModel(ligandTotal) {
  if (!Number.isFinite(ligandTotal) || ligandTotal < 0 || ligandTotal > 2) return null;
  const metalTotal = 1; // mmol/L
  const k = 2; // L/mmol, concentration form
  const epsilon = 1; // L/(mmol·cm), fictional at fixed wavelength
  const path = 1; // cm
  const sum = metalTotal + ligandTotal;
  const root = Math.sqrt((metalTotal - ligandTotal) ** 2 + 2 * sum / k + 1 / k ** 2);
  // Stable form of the smaller quadratic root for x = K(M₀−x)(L₀−x).
  const bound = 2 * metalTotal * ligandTotal / (sum + 1/k + root);
  const absorbance = epsilon * path * bound;
  return {metalTotal,ligandTotal,k,epsilon,path,bound,freeMetal:metalTotal-bound,
    freeLigand:ligandTotal-bound,absorbance,transmitted:100*10**(-absorbance)};
}
// END complex formation model

const formationActivity = (function(){
  const ligand = $("#formationLigand");
  const swatch = $("#formationSwatch");
  const status = $("#formationStatus");
  const readouts = [
    ["#formationBound","تركيز المعقّد ML","bound"," mmol/L"],
    ["#formationFreeMetal","تركيز الفلز الحر","freeMetal"," mmol/L"],
    ["#formationFreeLigand","تركيز الليغاند الحر","freeLigand"," mmol/L"],
    ["#formationAbsorbance","امتصاصية المعقّد","absorbance",""],
    ["#formationTransmittance","الضوء النافذ","transmitted","%"]
  ];
  let measurement = null;
  const current = () => ligand.value === "" ? null : complexFormationModel(Number(ligand.value));
  const format = (reading,key,unit) => reading[key].toFixed(key === "transmitted" ? 2 : 3) + unit;
  function render() {
    const next = current();
    swatch.style.setProperty("--complex-tint",String(next ? (1-next.transmitted/100) : 0));
    for (const [selector,,key,unit] of readouts) {
      $(selector).textContent = measurement ? format(measurement,key,unit) : "—";
    }
    status.textContent = !next ? "اختر تركيزًا صالحًا." :
      !measurement ? "الإعداد جاهز؛ خذ قراءة لتسجيله." :
        measurement.bound === 0 ? "لا يتكوّن معقّد دون ليغاند؛ هذه قراءة مرجعية صفرية للامتصاصية." :
          "سُجّلت قراءة المعقّد عند الاتزان. احفظها من دفتر المختبر.";
    $("#measureFormation").disabled = !next;
  }
  ligand.addEventListener("change",()=>{measurement=null;render();});
  $("#measureFormation").addEventListener("click",()=>{measurement=current();render();});
  $("#resetFormation").addEventListener("click",()=>{ligand.value="0";measurement=null;render();});
  render();
  return {
    notebookReadings() {
      if (!$("#formationActivity").open || !measurement) return null;
      return [
        {label:"تركيز الفلز الكلي",value:measurement.metalTotal.toFixed(2)+" mmol/L"},
        {label:"تركيز الليغاند الكلي",value:measurement.ligandTotal.toFixed(2)+" mmol/L"},
        {label:"ثابت التكوّن في النموذج",value:measurement.k.toFixed(2)+" L/mmol"},
        {label:"طول المسار",value:measurement.path+" cm"},
        {label:"معامل الامتصاص في النموذج",value:measurement.epsilon.toFixed(2)+" L·mmol⁻¹·cm⁻¹"},
        ...readouts.map(([,label,key,unit])=>({label,value:format(measurement,key,unit)}))
      ];
    }
  };
})();


// BEGIN experiment catalog filter
function normalizeExperimentSearch(value) {
  return value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"")
    .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ـ/g,"")
    .replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
function filterExperimentCatalog(entries, query, category) {
  const words = normalizeExperimentSearch(query).split(" ").filter(Boolean);
  return entries.filter(entry => {
    if (category && entry.category !== category) return false;
    const text = normalizeExperimentSearch(entry.title+" "+entry.description+" "+entry.aliases);
    return words.every(word => text.includes(word));
  });
}
// END experiment catalog filter

(function setupExperimentCatalog(){
  const catalog = $("#experimentCatalog");
  const search = $("#experimentSearch");
  const category = $("#experimentCategory");
  const list = $("#experimentCards");
  const status = $("#experimentCatalogStatus");
  const domains = {solutions:"المحاليل والتفاعلات",analysis:"القياس والفصل",physical:"الطاقة والاتزان"};
  const info = {
    titration:["solutions","تابع تغيّر اللون ودرجة الحموضة قرب التكافؤ.","معايرة حمض قاعدة pH"],
    precipitation:["solutions","راقب ظهور الراسب وحدِّد المادة المحدِّدة للتفاعل.","راسب كربونات"],
    gas:["solutions","راقب الفقاعات واحسب كمية الغاز المتوقعة في النموذج.","غاز فقاعات ثاني اكسيد الكربون"],
    chromatography:["analysis","قارن مواضع البقع عند تغيير الطور المتحرك.","كروماتوغرافيا قطبية فصل rf"],
    equilibrium:["physical","غيّر المزيج وقارن اتجاه التفاعل بالاتزان.","اتزان Q K توازن"],
    kinetics:["physical","قارن زمن النصف عند تغيير درجة الحرارة.","حركية سرعة أرهينيوس"],
    galvanic:["physical","بدّل الأقطاب وتابع إشارة الجهد.","خلية فولتميتر مصعد مهبط كهربائية"],
    spectroscopy:["analysis","قس الامتصاص وابنِ خط معايرة لعينة مجهولة.","مطياف بير لامبرت معايرة UV Vis"],
    dilution:["solutions","أضف الماء وراقب تغير التركيز مع ثبات كمية المذاب.","تخفيف محلول تركيز"],
    qualitative:["analysis","قارن استجابة العينة والمراجع في خانات مستقلة.","نوعي ايونات راسب مجهولة"],
    gravimetry:["analysis","قارن تقدير الكالسيوم من كتلة الراسب الجاف.","وزني ميزان كتلة كالسيوم"],
    calorimetry:["physical","قس أثر كتلة الماء وسعة الوعاء في الاتزان الحراري.","مسعر حرارة طاقة"],
    coordination:["solutions","قارن الروابط وقس إشارة امتصاص معقّد افتراضي.","تناسقية معقد ليغاند ارتباط"]
  };
  const entries = Array.from(experimentSelector.options, option => {
    const [category,description,aliases] = info[option.value] || ["","",""];
    return {mode:option.value,title:option.textContent.trim(),category,description,aliases};
  });
  const focus = element => {
    element.focus({preventScroll:true});
    element.scrollIntoView({block:"start",behavior:"instant"});
  };
  function render() {
    const found = filterExperimentCatalog(entries,search.value,category.value);
    const description = found.length
      ? arabicDigits(found.length)+" من "+arabicDigits(entries.length)+" تجربة"
      : "لا توجد تجارب مطابقة. غيّر البحث أو امسح الفلاتر.";
    if(status.textContent!==description) status.textContent=description;
    $("#clearExperimentFilters").disabled = !search.value && !category.value;
    list.replaceChildren(...found.map(entry => {
      const li = document.createElement("li");
      const tag = document.createElement("span");
      tag.className = "experiment-domain";
      tag.textContent = domains[entry.category] || "مختبر";
      const title = document.createElement("h3");
      title.textContent = entry.title;
      const body = document.createElement("p");
      body.textContent = entry.description;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "experiment-open";
      button.dataset.catalogMode = entry.mode;
      button.textContent = "افتح التجربة ←";
      button.setAttribute("aria-label","افتح: "+entry.title);
      li.append(tag,title,body,button);
      return li;
    }));
  }
  $("#openExperimentCatalog").addEventListener("click",()=>{catalog.open=true;focus(search);});
  search.addEventListener("input",render);
  category.addEventListener("change",render);
  $("#clearExperimentFilters").addEventListener("click",()=>{
    search.value=category.value="";
    render();
    focus(search);
  });
  list.addEventListener("click",event=>{
    const button = event.target.closest("[data-catalog-mode]");
    if (!button || !entries.some(x=>x.mode===button.dataset.catalogMode)) return;
    selectLabExperiment(button.dataset.catalogMode);
    catalog.open=false;
    focus($("#labBenchTitle"));
  });
  $(".notebook-link").addEventListener("click",event=>{
    event.preventDefault();
    focus($("#notebookTitle"));
  });
  render();
})();


// BEGIN burette math
function simulatedBuretteReading(added) {
  if (!Number.isFinite(added) || added < 0 || added > 50) return null;
  const reading = Math.round(added*1000) / 1000;
  return {reading, remaining:50-reading, scalePosition:(reading/50)*100};
}
// END burette math

const titrationBench = (function(){
  const toggle = $("#titrationObserve");
  const bench = $("#titrationExperiment");
  const rows = $("#titrationEvidenceRows");
  const capture = $("#titrationRecordObservation");
  const status = $("#titrationEvidenceStatus");
  const volumeValue = $("#volumeValue");
  const observations = [];
  const limit = 12;
  const current = () => simulatedBuretteReading(Number(labVolume.value));
  const format = n => n.toFixed(3) + " mL";
  function syncInstrument() {
    const reading = current();
    $("#titrationDial").textContent = reading ? reading.reading.toFixed(3) : "—";
    const level = reading?.scalePosition ?? 0;
    $("#titrationMeniscus").style.top = level+"%";
    $("#titrationBuretteLiquid").style.height = 100-level+"%";
    capture.disabled = !reading || observations.length>=limit || observations.at(-1)?.reading===reading.reading;
  }
  function renderRows() {
    rows.replaceChildren(...observations.map(({reading,color})=>{
      const item=document.createElement("li");
      const value=document.createElement("bdi");
      value.textContent=format(reading);
      item.append(value, " · "+color);
      return item;
    }));
    syncInstrument();
  }
  function reset() {
    observations.length = 0;
    status.textContent = "ابدأ بتثبيت قراءة البداية، ثم سجّل التغيّرات التي تلاحظها.";
    renderRows();
  }
  function setMode() {
    bench.classList.toggle("titration-observing",toggle.checked);
    $("#titrationEvidence").hidden=!toggle.checked;
  }
  toggle.addEventListener("change",setMode);
  capture.addEventListener("click",()=>{
    const reading=current();
    if(!toggle.checked || !reading || capture.disabled) return;
    observations.push({reading:reading.reading,color:$("#labColorValue").textContent});
    renderRows();
    status.textContent=observations.length>=limit ? "بلغت حدّ 12 قراءة. احفظ السجل قبل بدء محاولة جديدة." :
      "سُجّلت قراءة: "+format(reading.reading)+".";
  });
  labVolume.addEventListener("input",()=>{
    if (observations.at(-1)?.reading > Number(labVolume.value)) reset();
  });
  for(const control of titrationSetup)control.addEventListener("change",reset);
  $("#resetLab").addEventListener("click",reset);
  $("#labAddTrial").addEventListener("click",reset);
  // Observe the existing rendered volume; do not hook into the chemistry model.
  new MutationObserver(syncInstrument).observe(volumeValue,{childList:true,characterData:true,subtree:true});
  reset();
  setMode();
  return {
    enable() {toggle.checked=true;setMode();},
    notebookReadings() {
      return toggle.checked ? observations.map(({reading,color},i)=>({
        label:"رصد السحّاحة "+(i+1),value:format(reading)+" · "+color
      })) : [];
    }
  };
})();


// BEGIN paper measurement math
function paperRf(front, spot) {
  if (!Number.isFinite(front) || !Number.isFinite(spot) || front <= 0 || front > 8 || spot < 0 || spot >= front) return null;
  return spot/front;
}
// END paper measurement math

const chromMeasurement = (function(){
  const section=$("#chromMeasure"),freeze=$("#chromFreezeSheet"),clear=$("#chromClearSheet");
  const svg=$("#chromMeasureDrawing"),cursor=$("#chromMeasureCursor"),target=$("#chromMeasureTarget");
  const status=$("#chromMeasureStatus");
  const colors=["#b33957","#235e98","#f7d365"];
  let sheet=null,marks={front:null,spots:new Map()};
  const cm=n=>n.toFixed(2)+" cm";
  const y=n=>261-n*30;
  const snap=n=>Math.min(8,Math.max(0,Math.round(n*20)/20));
  const reading=()=>Number(cursor.value);
  function say(message){if(status.textContent!==message)status.textContent=message;}
  function add(tag,attributes,label){
    const el=document.createElementNS("http://www.w3.org/2000/svg",tag);
    Object.entries(attributes).forEach(([k,v])=>el.setAttribute(k,v));
    if(label!==undefined)el.textContent=label;
    svg.append(el);
  }
  function line(x1,x2,position,color,dash=""){add("line",{x1,x2,y1:y(position),y2:y(position),stroke:color,"stroke-width":2,"stroke-dasharray":dash});}
  function draw(){
    if(!sheet)return;
    svg.replaceChildren();
    add("rect",{x:13,y:12,width:193,height:255,rx:7,fill:"#fff8ea",stroke:"#ccb99b"});
    for(let i=0;i<=16;i++){
      const n=i/2;
      line(207,i%2?215:220,n,"#6c8083");
      if(i%2===0)add("text",{x:224,y:y(n)+4,fill:"#234854","font-size":11},n);
    }
    line(14,205,0,"#57675d");
    line(14,205,sheet.front,"#226184","8 4");
    sheet.spots.forEach(({position},i)=>{
      add("circle",{cx:62+i*48,cy:y(position),r:9,fill:colors[i]});
      add("text",{x:62+i*48,y:y(position)+4,"text-anchor":"middle","font-size":11,fill:i===2?"#302607":"#fff"},i+1);
    });
    line(14,205,reading(),"#6b32a2","3 3");
    $("#chromMeasureValue").textContent=cm(reading());
  }
  function render(){
    freeze.disabled=Number(chromDistance.value)<=0;
    clear.disabled=!sheet;
    $("#chromMeasuredSheet").hidden=!sheet;
    if(!sheet)return;
    draw();
    $("#chromMeasuredFront").textContent=marks.front===null?"—":cm(marks.front);
    $("#chromMeasuredRows").replaceChildren(...sheet.spots.map(({label},i)=>{
      const spot=marks.spots.get(i);
      const row=document.createElement("tr");
      const heading=document.createElement("th");heading.scope="row";heading.textContent=label;row.append(heading);
      const ratio=paperRf(marks.front,spot);
      for(const value of [spot===undefined?"—":cm(spot),ratio===null?"—":ratio.toFixed(3)]){
        const cell=document.createElement("td");cell.dir="ltr";cell.textContent=value;row.append(cell);
      }
      return row;
    }));
  }
  freeze.addEventListener("click",()=>{
    const front=Number(chromDistance.value),phase=chromSolvent.value;
    if(!(front>0 && front<=8)||!["a","b"].includes(phase))return;
    sheet={front,phase:chromSolvent.selectedOptions[0].textContent,sample:chromSample.selectedOptions[0].textContent,
      spots:chromDyes.slice(0,chromSample.value==="duo"?2:3).map(dye=>({label:dye.label,position:front*dye[phase]}))};
    marks={front:null,spots:new Map()};
    cursor.value="0";
    target.replaceChildren(new Option("جبهة الطور","front"),
      ...sheet.spots.map(({label},i)=>new Option("مركز البقعة "+label,String(i))));
    $("#chromSheetText").textContent="مواضع تقريبية لأقرب تدريجة قياس: الجبهة "+cm(snap(front))+"؛ "+
      sheet.spots.map(({label,position})=>label+": "+cm(snap(position))).join("؛ ")+".";
    render();
    say("ثُبّتت الورقة. حدّد جبهة الطور ثم ثبّت العلامة.");
  });
  clear.addEventListener("click",()=>{sheet=null;marks={front:null,spots:new Map()};render();say("أُزيلت الورقة المثبّتة.");freeze.focus();});
  cursor.addEventListener("input",draw);
  svg.addEventListener("click",event=>{
    if(!sheet)return;
    const transform=svg.getScreenCTM();
    if(!transform)return;
    const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
    if(point.x<13||point.x>248||point.y<12||point.y>270)return;
    cursor.value=String(snap((261-point.y)/30));
    draw();
  });
  $("#chromSetMarker").addEventListener("click",()=>{
    if(!sheet)return;
    const n=reading();
    if(target.value==="front"){
      if(n<=0||[...marks.spots.values()].some(s=>s>=n)){say("يجب أن تكون الجبهة فوق الصفر وفوق جميع مراكز البقع المسجّلة.");return;}
      marks.front=n;
      target.value="0";
    }else{
      const index=Number(target.value);
      if(!sheet.spots[index]||paperRf(marks.front,n)===null){say("ثبّت الجبهة أولًا، ثم اختر مركزًا أدنى من قراءتها.");return;}
      marks.spots.set(index,n);
    }
    render();
    say("ثُبّتت العلامة عند "+cm(n)+".");
  });
  section.addEventListener("toggle",()=>$("#chromatographyExperiment").classList.toggle("chrom-measuring",section.open));
  for(const [el,event] of [[chromDistance,"input"],[chromAdvance,"click"],[chromSample,"change"],[chromSolvent,"change"],[$("#resetChrom"),"click"]]){
    el.addEventListener(event,()=>{freeze.disabled=Number(chromDistance.value)<=0;});
  }
  render();
  return {
    active(){return section.open;},
    notebookReadings(){
      if(!section.open || !sheet || marks.front===null || !marks.spots.size)return null;
      return [
        {label:"خليط الورقة المثبّتة",value:sheet.sample},
        {label:"طور الورقة المثبّتة",value:sheet.phase},
        {label:"مسافة الجبهة بقياس الطالب",value:cm(marks.front)},
        ...[...marks.spots].map(([i,n])=>({label:"قياس مركز البقعة "+sheet.spots[i].label,
          value:cm(n)+" · R_F "+paperRf(marks.front,n).toFixed(3)}))
      ];
    }
  };
})();


// BEGIN optics bench transitions
function opticsConditionsMatch(reference, config) {
  return !!reference && reference.wavelength === config.wavelength && reference.length === config.length;
}
function opticsTransition(state, action, config, absorbanceFor) {
  const ready=opticsConditionsMatch(state.reference,config);
  switch(action) {
    case "lid":
      return {...state,open:!state.open,sample:null};
    case "blank":
    case "sample":
      return state.open ? {...state,cup:action,sample:null} : state;
    case "reference":
      return !state.open&&state.cup==="blank"
        ? {...state,sample:null,reference:{wavelength:config.wavelength,length:config.length}} : state;
    case "measure": {
      if(state.open||state.cup!=="sample"||!ready)return state;
      const a=absorbanceFor(config.wavelength,config.concentration,config.length);
      if(!Number.isFinite(a)||a<0)return state;
      return {...state,sample:{...config,a,percent:100*10**(-a)}};
    }
    case "settings":
      return {...state,reference:ready?state.reference:null,sample:null};
    default:return state;
  }
}
// END optics bench transitions

const opticsBench = (function(){
  const bench=$("#opticsBench"),cal=$("#spectrumCalibration");
  const cupLabels={empty:"فارغة",blank:"كوفيت المرجع",sample:"كوفيت العيّنة"};
  const config=()=>({wavelength:Number(spectrumWavelength.value),length:Number(spectrumLength.value),concentration:Number(spectrumConcentration.value)});
  let state={open:true,cup:"empty",reference:null,sample:null};
  const conditions=reference=>reference.wavelength+" nm · "+reference.length+" cm";
  const measureA=x=>formatSpectralReading(x,4,10);
  const transmission=x=>formatSpectralReading(x,4,8,100)+"%";
  function render(){
    const ready=opticsConditionsMatch(state.reference,config());
    bench.dataset.lid=state.open?"open":"closed";
    bench.dataset.cup=state.cup;
    $("#opticsLidState").textContent=state.open?"مفتوحة":"مغلقة";
    $("#opticsCupState").textContent=cupLabels[state.cup];
    $("#opticsLid").textContent=state.open?"أغلق الحجرة":"افتح الحجرة";
    $("#opticsBlankCup").disabled=!state.open;
    $("#opticsSampleCup").disabled=!state.open;
    $("#opticsSetReference").disabled=state.open||state.cup!=="blank";
    $("#opticsMeasure").disabled=state.open||state.cup!=="sample"||!ready;
    $("#opticsReferenceValue").textContent=ready?conditions(state.reference):"—";
    $("#opticsAbsorbance").textContent=state.sample?measureA(state.sample.a):"—";
    $("#opticsTransmission").textContent=state.sample?transmission(state.sample.percent):"—";
    $("#opticsStatus").textContent=state.sample?"قِيسَت العيّنة تحت إعداد المرجع. احفظ القراءة من الدفتر.":
      state.open ? (ready?"بدّل الكوفيت بالعيّنة وأغلق الحجرة.":"ضع كوفيت المرجع ثم أغلق الحجرة."):
      state.cup==="empty"?"الحجرة فارغة. افتحها لوضع الكوفيت.":
      state.cup==="blank"?(ready?"ثُبّت المرجع. افتح الحجرة وبدّل الكوفيت.":"ثبّت قراءة المرجع أولًا."):
      ready?"الحجرة مغلقة وإعداد المرجع مطابق. يمكنك قياس العيّنة.":"تحتاج مرجعًا عند الطول الموجي وطول المسار الحاليين.";
  }
  function act(action){state=opticsTransition(state,action,config(),spectralAbsorbance);render();}
  const ids={opticsLid:"lid",opticsBlankCup:"blank",opticsSampleCup:"sample",opticsSetReference:"reference",opticsMeasure:"measure"};
  Object.entries(ids).forEach(([id,action])=>$("#"+id).addEventListener("click",()=>act(action)));
  [spectrumWavelength,spectrumConcentration].forEach(input=>input.addEventListener("input",()=>act("settings")));
  spectrumLength.addEventListener("change",()=>act("settings"));
  $("#resetSpectrum").addEventListener("click",()=>{
    state={open:true,cup:"empty",reference:null,sample:null};render();
  });
  $("#spectrumBlank").addEventListener("click",()=>act("settings"));
  bench.addEventListener("toggle",()=>{
    if(bench.open)cal.open=false;
    $("#spectroscopyExperiment").classList.toggle("optics-measuring",bench.open);
  });
  cal.addEventListener("toggle",()=>{if(cal.open)bench.open=false;});
  render();
  return {
    active(){return bench.open;},
    notebookReadings(){
      if(!bench.open||!state.sample)return null;
      const x=state.sample;
      return [{label:"الطول الموجي للقياس",value:x.wavelength+" nm"},
        {label:"طول المسار",value:x.length+" cm"},
        {label:"تركيز العيّنة المحاكى",value:x.concentration+" µmol/L"},
        {label:"المرجع",value:"مذيب افتراضي · "+conditions(state.reference)},
        {label:"امتصاصية العيّنة المقاسة",value:measureA(x.a)},
        {label:"نفاذية العيّنة نسبةً إلى المرجع",value:transmission(x.percent)}];
    }
  };
})();


// BEGIN explicit voltmeter math
function manualLeadVoltage(left, right, bridge, red, black) {
  if(!bridge || !["left","right"].includes(red) || !["left","right"].includes(black) || red===black ||
      !Number.isFinite(left) || !Number.isFinite(right)) return null;
  const potentials={left,right};
  return potentials[red]-potentials[black];
}
// END explicit voltmeter math

const voltmeterBench = (function(){
  const bench=$("#voltmeterBench"),red=$("#meterRedLead"),black=$("#meterBlackLead");
  const status=$("#meterStatus"), take=$("#meterTakeReading");
  let last=null;
  const records=new Map();
  const values=()=>manualLeadVoltage(cellMetals[cellLeft.value]?.potential,cellMetals[cellRight.value]?.potential,cellBridge.checked,red.value,black.value);
  const wire=(from,side)=>{const x=side==="left"?52:side==="right"?248:null;
    return x===null?"":"M "+from+" 51 Q "+from+" 86 "+x+" 109";};
  const endpoint=side=>side==="left"?"الأيسر ("+cellLeft.value+")":"الأيمن ("+cellRight.value+")";
  function render(){
    const voltage=values(), canReverse=!!red.value&&!!black.value&&red.value!==black.value;
    take.disabled=voltage===null;
    $("#meterReverseLeads").disabled=!canReverse;
    $("#meterMeasured").textContent=last===null?"—":formatCellMeter(last);
    $("#meterRedWire").setAttribute("d",wire(129,red.value));
    $("#meterBlackWire").setAttribute("d",wire(171,black.value));
    $("#meterLeftLabel").textContent=cellLeft.value;
    $("#meterRightLabel").textContent=cellRight.value;
    status.textContent=last!==null?"سُجّلت قراءة هذا التوصيل. يمكنك عكس الطرفين ثم القياس مرة أخرى.":
      !cellBridge.checked?"صِل الجسر الملحي قبل القياس.":!red.value||!black.value?"أوصل طرفَي الفولتميتر.":
      red.value===black.value?"اختر قطبين مختلفين لقياس فرق الجهد بين نصفي الخلية.":"التوصيل جاهز للقياس.";
    $("#meterReadings").replaceChildren(...[...records.values()].map(({positive,negative,voltage})=>{
      const row=document.createElement("tr");
      for(const item of [positive,negative,formatCellMeter(voltage)]){
        const cell=document.createElement("td");cell.textContent=item;row.append(cell);
      }
      return row;
    }));
  }
  const invalidate=()=>{last=null;render();};
  const clear=()=>{records.clear();invalidate();};
  [red,black,cellBridge].forEach(control=>control.addEventListener("change",invalidate));
  [cellLeft,cellRight].forEach(control=>control.addEventListener("change",clear));
  $("#swapCell").addEventListener("click",clear);
  $("#resetCell").addEventListener("click",()=>{red.value=black.value="";clear();});
  $("#meterReverseLeads").addEventListener("click",()=>{
    if(!red.value||!black.value||red.value===black.value)return;
    const oldRed=red.value;red.value=black.value;black.value=oldRed;invalidate();
  });
  take.addEventListener("click",()=>{
    const voltage=values();
    if(voltage===null)return;
    last=voltage;records.set(red.value,{positive:endpoint(red.value),negative:endpoint(black.value),voltage});render();
  });
  bench.addEventListener("toggle",()=>$("#galvanicExperiment").classList.toggle("voltmeter-measuring",bench.open));
  render();
  return {
    active(){return bench.open;},
    notebookReadings(){
      if(!bench.open||!records.size)return null;
      return [{label:"نصف الخلية الأيسر",value:cellLeft.value},{label:"نصف الخلية الأيمن",value:cellRight.value},
        {label:"حالة الجسر عند القياس",value:"موصول"},
        ...[...records.values()].map((r,i)=>({label:"توصيل الفولتميتر "+(i+1),
          value:"الأحمر: "+r.positive+" · الأسود: "+r.negative+" · "+formatCellMeter(r.voltage)}))];
    }
  };
})();


// BEGIN kinetic sampling math
function estimateFirstOrderRate(points) {
  if(points.length<3||new Set(points.map(p=>p.time)).size!==points.length||
     points.some(p=>!Number.isFinite(p.time)||p.time<0||!Number.isFinite(p.fraction)||p.fraction<=0||p.fraction>1))return null;
  const xs=points.map(p=>p.time),ys=points.map(p=>Math.log(p.fraction));
  const avg=values=>values.reduce((sum,n)=>sum+n,0)/values.length;
  const tx=avg(xs),fy=avg(ys);
  const variance=xs.reduce((sum,x)=>sum+(x-tx)**2,0);
  const slope=xs.reduce((sum,x,i)=>sum+(x-tx)*(ys[i]-fy),0)/variance;
  const intercept=fy-slope*tx;
  return Number.isFinite(slope)&&slope<0&&Number.isFinite(intercept)?{k:-slope,intercept}:null;
}
// END kinetic sampling math

const kineticsSampling=(function(){
  const section=$("#kineticsSampling"),rows=$("#kineticsSamples"),svg=$("#kineticsFitPlot"),capture=$("#kineticsCapture");
  const samples=[];
  const limit=8;
  const rateFormat=fit=>fit?fit.k.toFixed(5)+" s⁻¹":"—";
  const points=index=>samples.map(row=>({time:row.time,fraction:row.fractions[index]}));
  const fits=()=>[0,1].map(i=>estimateFirstOrderRate(points(i)));
  const roundedFractions=()=>kineticsVessels.map(v=>Number.parseFloat(v.remaining.textContent)/100);
  const pct=f=>(f*100).toFixed(4)+"%";
  function add(tag,attrs,value){
    const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
    Object.entries(attrs).forEach(([key,val])=>node.setAttribute(key,val));
    if(value!==undefined)node.textContent=value;
    svg.append(node);
  }
  function plot(lines){
    svg.replaceChildren();
    const end=Math.max(1,samples.at(-1)?.time||0);
    const floor=Math.min(-.05,...samples.flatMap(s=>s.fractions.map(Math.log)));
    const span=Math.abs(floor)*1.13;
    const x=t=>43+t/end*288;
    const y=value=>15+Math.min(1,Math.max(0,-value/span))*125;
    add("path",{d:"M 43 15 L 43 140 L 331 140",fill:"none",stroke:"#587276"});
    add("text",{x:3,y:19,fill:"#234851","font-size":11},"0");
    add("text",{x:3,y:143,fill:"#234851","font-size":11},(-span).toFixed(2));
    add("text",{x:42,y:158,fill:"#234851","font-size":11},"0");
    add("text",{x:306,y:158,fill:"#234851","font-size":11},end+" s");
    ["#0d756c","#9b4b17"].forEach((color,i)=>{
      const fit=lines[i];
      if(fit){
        const first=samples[0].time;
        add("line",{x1:x(first),x2:x(end),y1:y(fit.intercept-fit.k*first),y2:y(fit.intercept-fit.k*end),
           stroke:color,"stroke-width":2,"stroke-dasharray":i?"5 3":""});
      }
      for(const p of points(i)){
        const px=x(p.time),py=y(Math.log(p.fraction));
        if(i)add("rect",{x:px-3,y:py-3,width:6,height:6,fill:color});
        else add("circle",{cx:px,cy:py,r:3,fill:color});
      }
    });
  }
  function availability(){
    capture.disabled=samples.length>=limit||samples.at(-1)?.time===kineticsTime;
    $("#kineticsClearSamples").disabled=!samples.length;
  }
  function render(){
    availability();
    rows.replaceChildren(...samples.map(({time,fractions})=>{
      const row=document.createElement("tr");
      for(const value of [time,...fractions.map(pct)]){
        const cell=document.createElement("td");cell.dir="ltr";cell.textContent=value;row.append(cell);
      }
      return row;
    }));
    const lines=fits();
    $("#kineticsEstimatedA").textContent=rateFormat(lines[0]);
    $("#kineticsEstimatedB").textContent=rateFormat(lines[1]);
    $("#kineticsSamplingStatus").textContent=samples.length>=limit?"بلغت حدّ 8 قراءات؛ احفظ السجل.":
      samples.length<3?"القياسات الآن: "+samples.length+"؛ يلزم ثلاثة أزمنة مختلفة لحساب الميل.":"سُجّلت القراءات وحُسب الميل من نقاطك.";
    plot(lines);
  }
  function clear(){samples.length=0;render();}
  capture.addEventListener("click",()=>{
    if(capture.disabled)return;
    const fractions=roundedFractions();
    if(fractions.some(x=>!(x>0&&x<=1)))return;
    samples.push({time:kineticsTime,fractions});render();
  });
  $("#kineticsClearSamples").addEventListener("click",clear);
  $("#resetKinetics").addEventListener("click",clear);
  kineticsVessels.forEach(v=>v.temperature.addEventListener("change",clear));
  kineticsTimeButtons.forEach(button=>button.addEventListener("click",availability));
  section.addEventListener("toggle",()=>$("#kineticsExperiment").classList.toggle("kinetics-sampling-active",section.open));
  render();
  return {
    active(){return section.open;},
    notebookReadings(){
      const lines=fits();
      if(!section.open||!samples.length)return null;
      return [
        {label:"حرارة الوعاء الأول",value:kineticsVessels[0].temperature.value+" °C"},
        {label:"حرارة الوعاء الثاني",value:kineticsVessels[1].temperature.value+" °C"},
        ...samples.map(({time,fractions},i)=>({label:"قياس الحركية "+(i+1),value:time+" s · "+fractions.map(pct).join(" / ")})),
        {label:"ثابت السرعة المقدّر للأول",value:rateFormat(lines[0])},
        {label:"ثابت السرعة المقدّر للثاني",value:rateFormat(lines[1])}
      ];
    }
  };
})();
