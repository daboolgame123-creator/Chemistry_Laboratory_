// Headless check of the real product experiment and notebook code; no browser or dependencies.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runProductChecks(app,html,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  const nodes=new Map();let animations=0,cancellations=0,reduced=false;
  const makeNode=()=>{const classes=new Set(),handlers={};return {textContent:"",style:{},dataset:{},disabled:false,hidden:false,value:"",handlers,
    addEventListener(name,fn){handlers[name]=fn},classList:{add(x){classes.add(x)},remove(x){classes.delete(x)},contains(x){return classes.has(x)}},
    getAnimations(){return this.active?[{cancel:()=>{this.active=false;cancellations++}}]:[]},
    animate(){animations++;this.active=true}}};
  const $=id=>{if(!nodes.has(id))nodes.set(id,makeNode());return nodes.get(id)};
  const buttons=[0.5,1].map(x=>{const b=makeNode();b.dataset.addReagent=String(x);return b});
  const bubbles=Array.from({length:5},makeNode);
  const $$=(selector)=>selector==="span"?bubbles:buttons;
  const selector=makeNode();selector.value="precipitation";
  const win={matchMedia:()=>({matches:reduced})};
  const runtime=new Function("$","$$","experimentSelector","window",cut(app,"const reagentButtons =","const chromSample =")+"\nreturn {selectLabExperiment,productExperiments};")($,$$,selector,win);
  const {selectLabExperiment,productExperiments}=runtime;
  const read=(id)=>$("#"+id).textContent;
  const assertState=(mode,added)=>{
    const n=added<2?added:2;
    check(read("reagentAdded")===added.toFixed(1)+" mmol","added");
    check(read("productAmount")===n.toFixed(1)+" mmol","product");
    check(read("productRemaining")===(2-n).toFixed(1)+" mmol","remaining");
    check(read("productExcess")===(added-n).toFixed(1)+" mmol","excess");
    check((read("productAppearance").includes("نفدت مادة الكأس"))===(added>=2),"depletion");
    check((read("productAppearance").includes("فائض من المحلول المضاف"))===(added>2),"excess text");
    check((read("productAppearance")==="بلا تغيّر")===(added===0),"initial appearance");
    check(parseFloat($("#precipitateLayer").style.height)===(mode==="precipitation"?n*19:0),"solid height");
    check(buttons.every(b=>b.disabled===(added>=4)),"limit button");
  };
  let stateChecks=0,clickChecks=0;
  for(const mode of ["precipitation","gas"]){
    selectLabExperiment(mode);
    for(let mask=0;mask<256;mask++){
      $("#resetProduct").handlers.click();let added=0;assertState(mode,added);stateChecks++;
      for(let i=0;i<8;i++){
        const button=buttons[(mask>>i)&1];if(button.disabled)break;
        const before=animations,productive=added<2;
        button.handlers.click();added=Math.min(4,added+Number(button.dataset.addReagent));assertState(mode,added);stateChecks++;
        check(animations-before===(mode==="gas"&&productive?5:0),"bubble production");clickChecks++;
      }
      check(added===4,"cap reached");
    }
  }
  selectLabExperiment("precipitation");$("#resetProduct").handlers.click();buttons[0].handlers.click();
  selectLabExperiment("gas");$("#resetProduct").handlers.click();buttons[1].handlers.click();
  selectLabExperiment("precipitation");assertState("precipitation",0.5);
  selectLabExperiment("gas");assertState("gas",1);
  reduced=true;const before=animations;buttons[1].handlers.click();
  check(animations===before&&$("#productBubbles").classList.contains("bubbles-still"),"reduced motion");
  buttons[0].handlers.click();check(!$("#productBubbles").classList.contains("bubbles-still"),"excess stops bubbles");
  $("#resetProduct").handlers.click();assertState("gas",0);
  check(cancellations>0,"cancel animations");
  check(productExperiments.precipitation.equation==="CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq)","precipitation equation");
  check(productExperiments.gas.equation==="CH₃COOH(aq) + NaHCO₃(aq) → CH₃COONa(aq) + H₂O(l) + CO₂(g)","gas equation");
  check(!productExperiments.gas.reference.includes("answers"),"no answer sheet reference");
  check(html.includes("لا يحسب النموذج الذوبانية")&&html.includes("تمثيل نوعي"),"model limits");
  const doc={getElementById:id=>$("#"+id)};
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(doc,class{});
  for(const mode of ["precipitation","gas"]){
    selectLabExperiment(mode);$("#resetProduct").handlers.click();buttons[1].handlers.click();buttons[1].handlers.click();buttons[0].handlers.click();
    for(const id of ["productRemaining","productExcess"])check(html.split('id="'+id+'"').length===2,"unique HTML id");
    const readings=book.captureReadings(mode);
    const row=(label)=>readings.find(x=>x.label===label)?.value;
    check(row("المتبقي من مادة الكأس")==="0.0 mmol"&&row("فائض المحلول المضاف")==="0.5 mmol","notebook capture");
    check(book.chartMetrics[mode].some(x=>x[0]==="productRemaining"&&x[1]==="mmol")&&book.chartMetrics[mode].some(x=>x[0]==="productExcess"&&x[1]==="mmol"),"chart metrics");
    const fresh={experiment:mode,recordedAt:"2026-11-28T00:00:00Z",readings},old={experiment:mode,recordedAt:"2026-11-27T00:00:00Z",readings:[{label:"كمية الناتج النظرية",value:"1.0 mmol"}]};
    book.setRecords([fresh,old]);
    check(book.chartPoints(mode,"فائض المحلول المضاف","mmol").length===1&&book.chartPoints(mode,"فائض المحلول المضاف","mmol")[0].value===0.5,"old records skipped for new reading");
    check(book.chartPoints(mode,"كمية الناتج النظرية","mmol").length===2,"old product data preserved");
  }
  return {stateChecks,clickChecks,otherChecks:"equations, mode isolation, reset, reduced motion, notebook capture and chart compatibility"};
}

test("product reactions, limiting reagent, visual state and notebook compatibility", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  const result = runProductChecks(read("app.js"), read("index.html"), read("lab-notebook.js"));
  console.log(JSON.stringify(result));
});
