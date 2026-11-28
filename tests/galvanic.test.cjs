// Check the actual galvanic cell and notebook code with a minimal DOM.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runCellChecks(app,html,css,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  class Node{constructor(){this.textContent="";this.value="";this.hidden=false;this.checked=false;this.handlers={};this.style={};const set=new Set();this.classList={toggle(k,on){if(on)set.add(k);else set.delete(k)},contains:k=>set.has(k)}}addEventListener(n,fn){this.handlers[n]=fn}}
  class Select extends Node{get selectedOptions(){return [{textContent:this.value}]}}
  const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
  for(const [id,val] of [["cellLeft","Zn"],["cellRight","Cu"]]){const s=new Select();s.value=val;nodes.set("#"+id,s)}
  $("#cellBridge").type="checkbox";
  new Function("$",cut(app,"const cellLeft =","const spectrumWavelength ="))($);
  const left=$("#cellLeft"),right=$("#cellRight"),bridge=$("#cellBridge");
  const read=id=>$("#"+id).textContent;
  const expectedVoltages={Zn:{Zn:0,Cu:1.1018,Mg:-1.6102},Cu:{Zn:-1.1018,Cu:0,Mg:-2.712},Mg:{Zn:1.6102,Cu:2.712,Mg:0}};
  const potentials={Zn:-0.7618,Cu:0.340,Mg:-2.372};
  let cases=0,swaps=0;
  function verify(l,r,connected){
    const v=expectedVoltages[l][r],active=connected&&l!==r,anode=v>0?l:r,cathode=v>0?r:l;
    check(left.value===l&&right.value===r&&bridge.checked===connected,"controls");
    check(read("cellVoltage")===(connected?(v>0?"+":"")+v.toFixed(2)+" V":"—"),"signed voltage");
    check(read("cellStandardVoltage")===(connected?Math.abs(v).toFixed(4)+" V":"—"),"standard potential");
    check(read("cellCompareCurrent")===read("cellVoltage"),"comparison current");
    check(read("cellCompareStandard")===read("cellStandardVoltage"),"comparison standard");
    const swapped=expectedVoltages[r][l];
    check(read("cellCompareSwapped")===(connected?(swapped>0?"+":"")+swapped.toFixed(2)+" V":"—"),"comparison predicts swap");
    for(const [id,m] of [["cellLeftPotential",l],["cellRightPotential",r]])check(read(id)===(potentials[m]>0?"+":"")+potentials[m].toFixed(4)+" V","half potential");
    check(read("cellAnode")===(active?anode:"—")&&read("cellCathode")===(active?cathode:"—"),"electrodes");
    check(read("cellLeftMetal")===l+(active?(v>0?" (−)":" (+)"):"")&&read("cellRightMetal")===r+(active?(v>0?" (+)":" (−)"):""),"polarity");
    check(read("cellLeftIon")===l+"²⁺(aq)"&&read("cellRightIon")===r+"²⁺(aq)","ion labels");
    check(read("cellElectronDirection")===(active?anode+" → "+cathode:"—"),"electron direction");
    check(read("cellIonDirection")===(active?"الأنيونات نحو "+anode+"؛ الكاتيونات نحو "+cathode:"—"),"salt bridge direction");
    check(read("cellAnodeReaction")===(active?anode+"(s) → "+anode+"²⁺(aq) + 2e⁻":"—"),"oxidation balance");
    check(read("cellCathodeReaction")===(active?cathode+"²⁺(aq) + 2e⁻ → "+cathode+"(s)":"—"),"reduction balance");
    check($("#cellReaction").hidden===!active,"overall equation visibility");
    check(read("cellReaction")===(active?anode+"(s) + "+cathode+"²⁺(aq) → "+anode+"²⁺(aq) + "+cathode+"(s)":""),"net equation");
    check($("#cellBridgeDiagram").classList.contains("is-connected")===connected,"bridge visual");
    if(active)check(read("cellStatus").includes("جهد الدائرة المفتوحة"),"no simulated sustained current");
    cases++;
  }
  verify("Zn","Cu",false);
  for(const l of ["Zn","Cu","Mg"])for(const r of ["Zn","Cu","Mg"]){
    left.value=l;left.handlers.change();right.value=r;right.handlers.change();
    for(const connected of [false,true]){
      bridge.checked=connected;bridge.handlers.change();verify(l,r,connected);
      $("#swapCell").handlers.click();verify(r,l,connected);swaps++;
      $("#swapCell").handlers.click();verify(l,r,connected);swaps++;
    }
  }
  $("#resetCell").handlers.click();verify("Zn","Cu",false);
  const document={getElementById:id=>$("#"+id)};
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(document,Select);
  const disconnected=book.captureReadings("galvanic");
  bridge.checked=true;bridge.handlers.change();const positive=book.captureReadings("galvanic");
  $("#swapCell").handlers.click();const negative=book.captureReadings("galvanic");
  const rec=(readings,day)=>({experiment:"galvanic",recordedAt:"2026-11-"+day+"T00:00:00Z",readings});
  book.setRecords([rec(disconnected,"21"),rec(positive,"22"),rec(negative,"23"),rec([{label:"قراءة الفولتميتر",value:"1.10 V"}],"20")]);
  const signed=book.chartPoints("galvanic","قراءة الفولتميتر","V");
  check(signed.length===3&&signed[0].value===-1.1&&signed[1].value===1.1,"signed legacy chart");
  const standard=book.chartPoints("galvanic","جهد الخلية القياسي","V");
  check(standard.length===2&&standard.every(x=>x.value===1.1018),"positive standard chart, missing skipped");
  check(book.chartPoints("galvanic","جهد الاختزال القياسي للأيسر","V").length===3,"half potential chart");
  check(positive.some(r=>r.label==="نصف تفاعل الأكسدة"&&r.value==="Zn(s) → Zn²⁺(aq) + 2e⁻"),"notebook equations");
  for(const id of ["cellLeftPotential","cellRightPotential","cellStandardVoltage","cellElectronDirection","cellIonDirection","cellAnodeReaction","cellCathodeReaction"])check(html.split('id="'+id+'"').length===2,"unique DOM id");
  check(html.includes("ليست تيارًا محاكى")&&html.includes("نشاطًا وحديًا")&&css.includes(".cell-directions"),"model limits and styling");
  return {cases,swaps,other:"all nine pairs, connected and disconnected, polarity, balanced equations, salt bridge, reset, signed and standard charts, legacy records"};
}

test("galvanic cell: signed and standard potentials, half-reactions, directions and notebook", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  console.log(JSON.stringify(runCellChecks(read("app.js"), read("index.html"), read("styles.css"), read("lab-notebook.js"))));
});
