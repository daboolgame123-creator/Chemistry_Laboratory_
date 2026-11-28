// Check the actual kinetics simulation and notebook with a minimal DOM.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runKineticsChecks(app,html,css,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  class Node {constructor(){this.textContent="";this.value="";this.disabled=false;this.handlers={};this.dataset={};this.style={values:{},setProperty(k,v){this.values[k]=v}}}addEventListener(n,fn){this.handlers[n]=fn}}
  class Select extends Node {get selectedOptions(){return [{textContent:this.value+" °C"}]}}
  const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
  for(const id of ["A","B"]){const n=new Select();n.value=id==="A"?"20":"50";nodes.set("#kineticsTemp"+id,n)}
  const buttons=[1,5,15].map(t=>{const b=new Node();b.dataset.kineticsTime=String(t);return b});
  const runtime=new Function("$","$$",cut(app,"const kineticsActivationEnergy","const cellLeft =")+"\nreturn {kineticsRateAt,time:()=>kineticsTime};")($,()=>buttons);
  const read=id=>$("#"+id).textContent;
  const setTemp=(id,t)=>{const n=$("#kineticsTemp"+id);n.value=String(t);n.handlers.change()};
  const reset=()=>$("#resetKinetics").handlers.click();
  const tol=(a,b,e,msg)=>check(Math.abs(a-b)<=e,msg+" "+a+" != "+b);
  // Independent Arrhenius form: derive the pre-exponential factor once.
  const preFactor=0.04*Math.exp(45000/(8.314*293.15));
  const referenceRate=t=>preFactor*Math.exp(-45000/(8.314*(273.15+t)));
  let states=0,vesselReadings=0;
  for(const a of [20,35,50])for(const b of [20,35,50]){
    setTemp("A",a);setTemp("B",b);check(runtime.time()===0,"temperature reset");
    let previous={A:101,B:101};
    for(let t=0;t<=60;t++){
      check(runtime.time()===t&&read("kineticsTime")===t+" s","time");
      check(buttons.every(btn=>btn.disabled===(t===60)),"button limit");
      for(const [id,temp] of [["A",a],["B",b]]){
        const k=referenceRate(temp),r=Math.pow(Math.E,-k*t),half=Math.log(2)/k;
        tol(runtime.kineticsRateAt(temp),k,1e-14,"Arrhenius");
        const remaining=parseFloat(read("kineticsRemaining"+id)),consumed=parseFloat(read("kineticsConsumed"+id));
        tol(remaining,100*r,0.000050001,"remaining");
        tol(consumed,100*(1-r),0.000050001,"consumed");
        tol(remaining+consumed,100,0.0000001,"complementary fractions");
        tol(parseFloat(read("kineticsInstantaneous"+id)),100*k*r,0.000005001,"instantaneous");
        tol(parseFloat(read("kineticsRate"+id)),k,0.000005001,"rate display");
        tol(parseFloat(read("kineticsHalfLife"+id)),half,0.00500001,"half-life");
        tol(Math.exp(-k*half),0.5,1e-14,"half-life property");
        for(const n of [1,2]){
          const threshold=n*half;
          tol(parseFloat(read("kineticsMilestone"+id+n)),threshold,0.00500001,"milestone time");
          check(read("kineticsMilestoneStatus"+id+n)===(t>=threshold?"بلغها":"لم يبلغها"),"milestone state");
          tol(Math.pow(Math.E,-k*threshold),1/(2**n),1e-14,"milestone fraction");
        }
        tol(Number($("#kineticsFluid"+id).style.values["--kinetics-intensity"]),r,1e-13,"color intensity");
        check(remaining>0&&remaining<=100&&remaining<=previous[id],"nonzero decreasing remaining");
        check(read("kineticsLabel"+id)===temp+" °C","vessel label");
        previous[id]=remaining;vesselReadings++;
      }
      if(a===b)check(read("kineticsRemainingA")===read("kineticsRemainingB")&&read("kineticsInstantaneousA")===read("kineticsInstantaneousB"),"equal temperatures");
      else if(t>0)check(a>b?previous.A<previous.B:previous.B<previous.A,"temperature ordering");
      states++;
      if(t<60)buttons[0].handlers.click();
    }
    buttons[2].handlers.click();check(runtime.time()===60,"clamp");
    check(read("kineticsObservation").includes("حد المحاكاة"),"end message");
    reset();check(runtime.time()===0&&read("kineticsRemainingA")==="100.0000%","reset");
  }
  setTemp("A",20);setTemp("B",50);
  for(let i=0;i<4;i++)buttons[2].handlers.click();
  check(parseFloat(read("kineticsInstantaneousB"))<parseFloat(read("kineticsInstantaneousA")),"hotter can have lower instantaneous rate late");
  check(parseFloat(read("kineticsRemainingB"))>0,"small remainder at 60 s");
  const document={getElementById:id=>$("#"+id)};
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(document,Select);
  const late=book.captureReadings("kinetics");
  setTemp("A",35);check(runtime.time()===0&&read("kineticsRemainingB")==="100.0000%","shared reset");
  const early=book.captureReadings("kinetics");
  const rec=(readings,day)=>({experiment:"kinetics",recordedAt:"2026-11-"+day+"T00:00:00Z",readings});
  book.setRecords([rec(late,"21"),rec(early,"22"),rec([{label:"المتبقي في الثاني",value:"7.0%"},{label:"زمن النصف في الثاني",value:"3.1 s"}],"20")]);
  check(book.chartPoints("kinetics","المتبقي في الثاني","%").length===3,"old remaining");
  check(book.chartPoints("kinetics","زمن النصف في الثاني","s").length===3,"old half-life");
  check(book.chartPoints("kinetics","معدل الاستهلاك اللحظي في الثاني","%/s").length===2,"new instantaneous, skip old");
  check(book.chartPoints("kinetics","المستهلك في الثاني","%").length===2,"new consumed, skip old");
  for(const id of ["A","B"])for(const key of ["kineticsConsumed","kineticsInstantaneous"]){check(html.split('id="'+key+id+'"').length===2,"unique DOM ID");check(book.chartMetrics.kinetics.some(x=>x[0]===key+id),"chart metric")}
  check(html.includes('data-kinetics-time="1"')&&html.includes("ليس ثابت السرعة نفسه"),"time step and meaning");
  check(css.includes(".kinetics-fluid { background: #b5dde14f; }")&&css.includes(".kinetics-fluid::before"),"solvent remains visible");
  return {states,vesselReadings,other:"time limits, both resets, equal temperatures, temperature ordering, late instantaneous rate, notebook charts and legacy records"};
}

test("first-order kinetics: Arrhenius, consumption, half-life and notebook", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  console.log(JSON.stringify(runKineticsChecks(read("app.js"), read("index.html"), read("styles.css"), read("lab-notebook.js"))));
});
