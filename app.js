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
const navNames = {home:"الرئيسية",courses:"المراحل والمواد",periodic:"الجدول الدوري",lab:"المختبر الافتراضي",quiz:"الاختبارات",about:"عن المنصة"};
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
function showView(name) {
  $$(".view").forEach(function(view){view.classList.toggle("active",view.id === "view-"+name);});
  const navSection = name === "course-detail" ? "courses" : name;
  $$(".nav-link[data-view-target]").forEach(function(link){link.classList.toggle("active",link.dataset.viewTarget === navSection);});
  $("#pageTitle").textContent = navNames[navSection] || "مساحة الطالب";
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",function(event){
  const target = event.target.closest("[data-view-target]");
  if (target) {
    const view = target.dataset.viewTarget;
    if (view === "courses") renderCourseMap();
    showView(view);
  }
});
$("#menuToggle").addEventListener("click",function(){$("#sidebar").classList.toggle("open");});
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
  return year === 1 ? courseContent.firstYear[profile.id]?.[course] : undefined;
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
  const practice = lesson.practice
    ? '<button type="button" class="stage-tab" data-view-target="'+escapeHtml(lesson.practice.view)+'">'+escapeHtml(lesson.practice.label)+'</button>'
    : "";
  return '<article class="course-card lesson-card">'+
    '<h2>'+escapeHtml(lesson.title)+'</h2>'+
    '<h3>مخرجات التعلم</h3><ul>'+lessonList(lesson.outcomes)+'</ul>'+
    '<h3>شرح المفهوم</h3><p>'+escapeHtml(lesson.explanation)+'</p>'+
    formula+
    '<figure class="lesson-diagram"><figcaption>مخطط الفكرة</figcaption><ol>'+lessonList(lesson.diagram)+'</ol></figure>'+
    '<h3>مثال محلول</h3><p>'+escapeHtml(lesson.question)+'</p><ol>'+lessonList(lesson.steps)+'</ol>'+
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

const volume = $("#volumeRange");
function updateLab() {
  const v=Number(volume.value);
  const acidMoles=0.1*0.025;
  const baseMoles=0.1*(v/1000);
  const excess=acidMoles-baseMoles;
  const totalVolume=0.025+(v/1000);
  let ph;
  if(Math.abs(excess)<0.0000005) ph=7;
  else if(excess>0) ph=-Math.log10(excess/totalVolume);
  else ph=14+Math.log10(Math.abs(excess)/totalVolume);
  ph=Math.max(0,Math.min(14,ph));
  const rounded=ph.toFixed(2);
  const atEq=Math.abs(v-25)<0.06;
  const after=v>25.06;
  const indicator=ph>=8.2?"وردي": "عديم اللون";
  const hue=Math.round(205-(ph/14)*180);
  $("#volumeValue").textContent=v.toFixed(1);
  $("#phValue").textContent=rounded;
  $("#titrationState").textContent=atEq?"نقطة التكافؤ":(after?"بعد نقطة التكافؤ":"قبل نقطة التكافؤ");
  $("#excessValue").textContent=atEq?"لا يوجد فائض ملحوظ":(after?"OH⁻ فائض":"H⁺ فائض");
  $("#indicatorText").textContent="الدليل: "+indicator;
  $("#indicatorDot").style.background=ph>=8.2?"#ec76a0":"rgba(91,181,202,.4)";
  $("#liquid").style.setProperty("--liquid-color","hsla("+hue+",62%,68%,.52)");
  $("#liquid").style.height=(43+Math.min(v,50)*0.35)+"%";
  $("#observationText").textContent=atEq?"وصلت إلى نقطة التكافؤ التقريبية: تعادلت كميتا +H و−OH في هذا النموذج.":(after?"تجاوزت نقطة التكافؤ؛ أصبحت القاعدة مضافة بزيادة وارتفع pH.":"الحمض ما يزال فائضًا. اقترب تدريجيًا من حجم التكافؤ المتوقع 25 mL.");
}
volume.addEventListener("input",updateLab);
updateLab();

const questionBank=[
  {q:"ما الجسيم الذي يحدد هوية العنصر الكيميائي؟",options:["عدد البروتونات","عدد النيوترونات","عدد الإلكترونات فقط","عدد مستويات الطاقة"],answer:0,why:"هوية العنصر يحددها العدد الذري، أي عدد البروتونات في النواة."},
  {q:"ما وحدة قياس كمية المادة في النظام الدولي؟",options:["الغرام","المول","اللتر","الكلفن"],answer:1,why:"المول هو وحدة النظام الدولي لكمية المادة."},
  {q:"أي رمز يمثل عنصر الصوديوم؟",options:["S","So","Na","N"],answer:2,why:"رمز الصوديوم هو Na، مشتق من اسمه اللاتيني Natrium."},
  {q:"أي رابطة تنشأ غالبًا من مشاركة أزواج إلكترونية؟",options:["أيونية","تساهمية","فلزية","هيدروجينية فقط"],answer:1,why:"الرابطة التساهمية تنتج من مشاركة ذرتين زوجًا أو أكثر من الإلكترونات."},
  {q:"عند نقطة التكافؤ في معايرة حمض قوي بقاعدة قوية عند 25°م، تكون قيمة pH قريبة من:",options:["1","5","7","13"],answer:2,why:"في نموذج حمض قوي وقاعدة قوية تتساوى مولات الحمض والقاعدة عند التكافؤ ويكون pH قريبًا من 7."},
  {q:"ما عدد الذري للحديد Fe؟",options:["24","26","28","30"],answer:1,why:"العدد الذري للحديد هو 26."},
  {q:"ما اسم الطريقة التي تفصل مكونات الخليط بحسب اختلاف انجذابها لطورين؟",options:["المعايرة","الكروماتوغرافيا","التسامي فقط","التبلور"],answer:1,why:"تعتمد الكروماتوغرافيا على اختلاف توزع مكونات الخليط بين طور متحرك وطور ثابت."},
  {q:"ما الجسيم ذو الشحنة السالبة في الذرة؟",options:["البروتون","النيوترون","الإلكترون","النواة"],answer:2,why:"الإلكترون يحمل شحنة سالبة."},
  {q:"أي صيغة تمثل الماء؟",options:["H₂O","HO₂","H₂O₂","OH"],answer:0,why:"يتكون جزيء الماء من ذرتي هيدروجين وذرة أكسجين."},
  {q:"أي أداة تستخدم عادة لإضافة حجم معلوم بدقة في المعايرة؟",options:["السحاحة","الكأس الزجاجي","الملعقة","أنبوب الاختبار"],answer:0,why:"تسمح السحاحة بإضافة المحلول تدريجيًا وقراءة الحجم المصروف بدقة مناسبة."}
];
let quizQuestions=[];
let questionIndex=0;
let score=0;
function startQuiz() {
  quizQuestions=questionBank.slice().sort(function(){return Math.random()-0.5;}).slice(0,5);
  questionIndex=0; score=0;
  renderQuestion();
}
function renderQuestion() {
  const area=$("#quizArea");
  if(questionIndex>=quizQuestions.length) {
    const percent=Math.round((score/quizQuestions.length)*100);
    area.innerHTML='<div class="result-panel"><div class="result-ring">'+score+'/5</div><span class="section-kicker" style="justify-content:center">اكتمل التدريب</span><h3>'+(percent>=80?"أحسنت، أساسك قوي":"خطوة جيدة نحو فهم أعمق")+'</h3><p>أجبت إجابة صحيحة عن '+score+' من '+quizQuestions.length+' أسئلة. راجع التفسيرات ثم جرّب مرة أخرى.</p><button class="primary-button" id="restartQuiz">إعادة المحاولة <span>↻</span></button></div>';
    $("#quizProgress").textContent="النتيجة "+score+" / 5";
    $("#restartQuiz").addEventListener("click",startQuiz);
    $(".mini-progress i").style.width="100%";
    return;
  }
  const item=quizQuestions[questionIndex];
  $("#quizProgress").textContent="السؤال "+(questionIndex+1)+" من "+quizQuestions.length;
  $(".mini-progress i").style.width=(questionIndex/quizQuestions.length*100)+"%";
  area.innerHTML='<article class="question-card"><div class="question-meta"><span>أساسيات الكيمياء</span><span>'+(questionIndex+1)+' / '+quizQuestions.length+'</span></div><h3>'+item.q+'</h3><div class="answer-list">'+item.options.map(function(option,index){return '<button class="answer-option" data-answer="'+index+'">'+option+'</button>';}).join("")+'</div><div class="answer-feedback" id="answerFeedback" aria-live="polite"></div><div class="question-next"><button id="nextQuestion" hidden>'+(questionIndex===quizQuestions.length-1?"عرض النتيجة":"السؤال التالي")+' ←</button></div></article>';
  $$(".answer-option").forEach(function(button){
    button.addEventListener("click",function(){
      if(button.disabled) return;
      const chosen=Number(button.dataset.answer);
      $$(".answer-option").forEach(function(option){option.disabled=true;});
      const correct=$('.answer-option[data-answer="'+item.answer+'"]');
      correct.classList.add("correct");
      if(chosen===item.answer) {
        score++;
        $("#answerFeedback").textContent="إجابة صحيحة. "+item.why;
      } else {
        button.classList.add("incorrect");
        $("#answerFeedback").textContent="ليست الإجابة الصحيحة. "+item.why;
      }
      $("#nextQuestion").hidden=false;
    });
  });
  $("#nextQuestion").addEventListener("click",function(){questionIndex++;renderQuestion();});
}
$("#startQuiz").addEventListener("click",startQuiz);
