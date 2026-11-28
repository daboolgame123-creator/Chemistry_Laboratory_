// Execute the actual equilibrium simulation and notebook code with a minimal DOM.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runEquilibriumChecks(app,html,css,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  const make=()=>({textContent:"",style:{},dataset:{},disabled:false,handlers:{},addEventListener(name,fn){this.handlers[name]=fn}});
  const nodes=new Map();
  const $=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
  const additions=["a","b"].map(species=>{const b=make();b.dataset.equilibriumAdd=species;return b});
  const times=[1,5].map(seconds=>{const b=make();b.dataset.equilibriumTime=String(seconds);return b});
  const $$=selector=>selector==="[data-equilibrium-add]"?additions:times;
  const runtime=new Function("$","$$",cut(app,"const equilibriumInitialAmount","const kineticsActivationEnergy")+"\nreturn {read:()=>({...equilibrium})};")($,$$);
  const reset=()=>$("#resetEquilibrium").handlers.click();
  const read=id=>$("#"+id).textContent;
  let checks=0,blocked=0,reverseStates=0,nearStates=0;
  // Independent reference: evolve the imbalance B-2A instead of A.
  const expected={total:6,imbalance:-12,time:0};
  const resetExpected=()=>Object.assign(expected,{total:6,imbalance:-12,time:0});
  function assertState(){
    const s=runtime.read(),a=(expected.total-expected.imbalance)/3,b=expected.total-a;
    check(Math.abs(s.a-a)<1e-10&&Math.abs(s.b-b)<1e-10,"closed-form reference");
    check(s.a>=0&&s.b>=0&&Math.abs(s.a+s.b-expected.total)<1e-10,"nonnegative conservation");
    check(s.time===expected.time,"simulated time");
    check(read("equilibriumAmountA")===a.toFixed(2)+" mmol"||Math.abs(Number.parseFloat(read("equilibriumAmountA"))-a)<=0.00500001,"A display");
    check(Math.abs(Number.parseFloat(read("equilibriumAmountB"))-b)<=0.00500001,"B display");
    check(read("equilibriumTotal")===expected.total.toFixed(2)+" mmol","total display");
    check(read("equilibriumTime")===expected.time+" s","time display");
    check(Math.abs(parseFloat(read("equilibriumForward"))-0.4*a)<=0.00050001,"forward");
    check(Math.abs(parseFloat(read("equilibriumReverse"))-0.2*b)<=0.00050001,"reverse");
    const net=-0.2*expected.imbalance;
    check(Math.abs(parseFloat(read("equilibriumNet"))-net)<=0.00050001,"net");
    check(Math.abs(parseFloat(read("equilibriumQuotient"))-b/a)<=0.00050001,"Q");
    check(read("equilibriumConstant")==="2.00","K");
    const state=Math.abs(net)<0.005?"قريب من الاتزان":net>0?"يتكوّن المزيد من B":"يتكوّن المزيد من A";
    check(read("equilibriumState")===state,"direction");
    if(net < -0.005)reverseStates++;
    if(Math.abs(net)<0.005)nearStates++;
    check(Math.abs(parseFloat($("#equilibriumBarA").style.width)-a/12*100)<1e-9,"A bar");
    check(Math.abs(parseFloat($("#equilibriumBarB").style.width)-b/12*100)<1e-9,"B bar");
    const color=[68,126,191].map((n,i)=>Math.round(n*s.a/(s.a+s.b)+[240,195,100][i]*(1-s.a/(s.a+s.b))));
    check($("#equilibriumFluid").style.backgroundColor==="rgb("+color.join(", ")+")","color share");
    check(additions.every(btn=>btn.disabled===(expected.total===12)),"dose disabled");
    checks++;
  }
  function act(action){
    if(action<2){
      additions[action].handlers.click();
      if(expected.total<12){expected.total+=2;expected.imbalance+=action===0?-4:2;}
      else blocked++;
    }else{
      const t=action===2?1:5;times[action-2].handlers.click();expected.imbalance*=Math.exp(-0.6*t);expected.time+=t;
    }
    assertState();
  }
  for(let code=0;code<4096;code++){
    reset();resetExpected();assertState();
    let seq=code;for(let i=0;i<6;i++){act(seq%4);seq=Math.floor(seq/4);}
  }
  reset();resetExpected();for(let i=0;i<5;i++)act(3);
  check(Math.abs(parseFloat(read("equilibriumNet")))<0.001,"near-equilibrium net");
  check(parseFloat(read("equilibriumForward"))>0.79&&parseFloat(read("equilibriumReverse"))>0.79,"nonzero bidirectional rates");
  const close=runtime.read();check(Math.abs(close.a-2)<0.00001&&Math.abs(close.b-4)<0.00001,"6 mmol target");
  act(1);check(read("equilibriumState")==="يتكوّن المزيد من A"&&parseFloat(read("equilibriumNet"))<0,"B perturbation");
  const document={getElementById:id=>$("#"+id)};
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(document,class{});
  const negative=book.captureReadings("equilibrium");
  reset();resetExpected();assertState();const positive=book.captureReadings("equilibrium");
  const makeRecord=(readings,day)=>({experiment:"equilibrium",recordedAt:"2026-11-"+day+"T00:00:00Z",readings});
  const old=makeRecord([{label:"كمية A",value:"2.00 mmol"}],"20");
  book.setRecords([makeRecord(negative,"21"),makeRecord(positive,"22"),old]);
  const netPoints=book.chartPoints("equilibrium","صافي سرعة تكوّن B","mmol/s");
  check(netPoints.length===2&&netPoints[0].value===2.4&&netPoints[1].value<0,"signed chart");
  const qPoints=book.chartPoints("equilibrium","حاصل التفاعل Q","");
  check(qPoints.length===2&&qPoints[0].value===0&&qPoints[1].value>2,"Q chart");
  check(book.chartPoints("equilibrium","كمية A","mmol").length===3,"legacy A");
  check(negative.some(r=>r.label==="ثابت الاتزان K"&&r.value==="2.00"),"notebook constant");
  for(const id of ["equilibriumNet","equilibriumQuotient","equilibriumConstant"])check(html.split('id="'+id+'"').length===2,"unique ID");
  check(css.includes("#equilibriumBarB { background: #f0c364; }"),"B color CSS");
  check(html.includes("0.005 mmol/s")&&html.includes("ليس توقف التفاعل"),"model threshold explanation");
  return {checks,blocked,reverseStates,nearStates,other:"analytic conservation, both directions, nonzero rates near equilibrium, reset, signed charts, legacy compatibility, color mapping"};
}

test("dynamic equilibrium: conservation, perturbations, rates and notebook charts", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  console.log(JSON.stringify(runEquilibriumChecks(read("app.js"), read("index.html"), read("styles.css"), read("lab-notebook.js"))));
});

test("equilibrium snapshot stays fixed while the mixture moves in both directions", () => {
  const assert = require("node:assert/strict");
  const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const nodes = new Map();
  const make = (dataset={}) => ({
    dataset, style:{}, handlers:{},
    addEventListener(event, fn) { this.handlers[event] = fn; },
    click() { this.handlers.click(); }
  });
  const $ = selector => {
    if (!nodes.has(selector)) nodes.set(selector, make());
    return nodes.get(selector);
  };
  const a = make({equilibriumAdd:"a"}), b = make({equilibriumAdd:"b"}), advance = make({equilibriumTime:"5"});
  const $$ = selector => selector === "[data-equilibrium-add]" ? [a,b] : [advance];
  new Function("$","$$",app.slice(app.indexOf("const equilibriumInitialAmount"),app.indexOf("const kineticsActivationEnergy")))($,$$);
  const read = selector => $(selector).textContent;
  const readQ = () => Number(read("#equilibriumLiveQ"));
  const readNet = () => parseFloat(read("#equilibriumLiveNet"));
  assert.equal($("#equilibriumClearReference").disabled,true);
  assert.equal(readQ(),0);
  advance.click(); advance.click(); advance.click();
  assert.equal(read("#equilibriumState"),"قريب من الاتزان");
  $("#equilibriumPinReference").click();
  const reference = [read("#equilibriumReferenceQ"),read("#equilibriumReferenceNet")];
  b.click();
  assert.ok(readQ()>2 && readNet()<0);
  const high = readQ();
  advance.click();
  assert.ok(readQ()<high && readQ()>2);
  a.click();
  assert.ok(readQ()<2 && readNet()>0);
  assert.deepEqual([read("#equilibriumReferenceQ"),read("#equilibriumReferenceNet")],reference);
  assert.equal(read("#equilibriumCompareK"),"2.00");
  $("#equilibriumClearReference").click();
  assert.equal(read("#equilibriumReferenceQ"),"—");
  $("#equilibriumPinReference").click();
  $("#resetEquilibrium").click();
  assert.equal(read("#equilibriumReferenceQ"),"—");
  assert.equal(readQ(),0);
  assert.equal($("#equilibriumClearReference").disabled,true);
});
