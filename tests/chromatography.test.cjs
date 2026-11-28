// Test the actual chromatography and notebook source with a minimal DOM; no browser needed.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runChromChecks(app,html,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  class Node {
    constructor(){this.children=[];this.handlers={};this.hidden=false;this.disabled=false;this.textContent="";this.value="";this.style={values:{},setProperty(k,v){this.values[k]=v}}}
    addEventListener(name,fn){this.handlers[name]=fn}
    append(...children){this.children.push(...children)}
    replaceChildren(...children){this.children=children.flatMap(x=>x.fragment?x.children:[x])}
    get cells(){return this.children}
  }
  class Select extends Node {
    constructor(values){super();this.values=values;this.value=Object.keys(values)[0]}
    get selectedOptions(){return [{textContent:this.values[this.value]}]}
  }
  const nodes=new Map();
  const $=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
  nodes.set("#chromSample",new Select({duo:"خليط أحمر وأزرق",trio:"خليط أحمر وأزرق وأصفر"}));
  nodes.set("#chromSolvent",new Select({a:"الطور أ",b:"الطور ب"}));
  $("#chromDistance").value="0";$("#chromDistance").max="8";
  const document={createDocumentFragment:()=>Object.assign(new Node(),{fragment:true}),createElement:()=>new Node(),getElementById:id=>$("#"+id),querySelectorAll:()=>$("#chromReadings").children};
  new Function("$","document",cut(app,"const chromSample =","const equilibriumInitialAmount ="))($,document);
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(document,Select);
  const front=$("#chromDistance"), sample=$("#chromSample"), solvent=$("#chromSolvent");
  const labels=["١ أحمر","٢ أزرق","٣ أصفر"], spots=["#chromRed","#chromBlue","#chromYellow"];
  const factors={a:[28,59,81],b:[65,34,83]};
  let cases=0,readingsChecked=0;
  for(const type of ["duo","trio"]){
    sample.value=type;sample.handlers.change();
    for(const phase of ["a","b"]){
      solvent.value=phase;solvent.handlers.change();check(front.value==="0","solvent reset");
      for(let t=0;t<=80;t++){
        front.value=(t/10).toFixed(1);front.handlers.input();
        const started=t>0,count=type==="duo"?2:3,rows=$("#chromReadings").children;
        check(rows.length===count,"sample row count");
        check($("#chromDistanceValue").textContent===(t/10).toFixed(1)+" cm","front distance");
        check($("#chromFront").hidden===!started&&$("#chromMixture").hidden===started,"initial/front visibility");
        check($("#advanceChrom").disabled===(t===80),"end button");
        check(Math.abs(parseFloat($("#chromPaper").style.values["--front-offset"])-(14+t/80*72))<1e-9,"front geometry");
        const captured=book.captureReadings("chromatography");
        book.setRecords([{experiment:"chromatography",recordedAt:"2026-11-28T00:00:00Z",readings:captured}]);
        for(let i=0;i<3;i++){
          const present=i<count;
          check($(spots[i]).hidden===(!present||!started),"spot visibility");
          if(!present){check(!captured.some(x=>x.label==="بقعة "+labels[i]),"absent dye record");continue;}
          const expected=t*factors[phase][i]/1000;
          const row=rows[i].cells;
          check(row[0].textContent===labels[i]&&row[1].textContent===expected.toFixed(3)+" cm","distance precision");
          check(row[2].textContent===(started?(factors[phase][i]/100).toFixed(2):"—"),"Rf definition");
          const spotOffset=parseFloat($(spots[i]).style.values["--spot-offset"]);
          check(Math.abs(spotOffset-(14+expected/8*72))<1e-9,"spot geometry");
          check(spotOffset<=parseFloat($("#chromPaper").style.values["--front-offset"]),"spot cannot outrun front");
          const points=book.chartPoints("chromatography","عامل الإعاقة R_F · بقعة "+labels[i],"");
          check(points.length===(started?1:0),"undefined Rf omitted");
          if(started)check(points[0].value===factors[phase][i]/100,"Rf chart value");
          const distances=book.chartPoints("chromatography","بقعة "+labels[i],"cm");
          check(distances.length===1&&distances[0].value===expected,"distance chart compatibility");
          readingsChecked++;
        }
        cases++;
      }
      $("#advanceChrom").handlers.click();check(Number(front.value)===8,"clamp at end");
      $("#resetChrom").handlers.click();check(front.value==="0","new paper reset");
      $("#advanceChrom").handlers.click();check(Number(front.value)===1,"advance 1 cm");
    }
  }
  sample.value="duo";sample.handlers.change();check(front.value==="0"&&$("#chromYellow").hidden,"sample reset");
  const makeRecord=(value,day,experiment="chromatography")=>({experiment,recordedAt:"2026-11-"+day+"T00:00:00Z",readings:[{label:"بقعة ١ أحمر",value}]});
  book.setRecords([
    makeRecord("0.03 cm · R_F 0.28","20"),makeRecord("0.000 cm · R_F —","21"),
    makeRecord("3.120 cm · R_F 0.65","22"),makeRecord("1.0 cm · R_F 1.00","23"),
    makeRecord("0.0 cm · R_F -0.1","24"),makeRecord("0.1 cm","25"),
    makeRecord("0.1 cm · R_F abc","26"),makeRecord("1.0 cm · R_F 0.5","27","gas")
  ]);
  const old=book.chartPoints("chromatography","عامل الإعاقة R_F · بقعة ١ أحمر","");
  check(old.length===2&&old[0].value===0.65&&old[1].value===0.28,"legacy, sorting and invalid values");
  check(book.chartPoints("chromatography","بقعة ١ أحمر","cm").length===7,"distance record compatibility");
  check(book.chartPoints("chromatography","عامل الإعاقة R_F · بقعة ٣ أصفر","").length===0,"missing dye");
  check(book.chartMetrics.chromatography.filter(x=>x[0].startsWith("عامل الإعاقة R_F · ")&&x[1]==="").length===3,"chart metric options");
  check(html.includes("step=\"0.1\"")&&html.includes("ولا يُحسب قبل تحرّك الجبهة"),"UI limits and definition");
  return {cases,readingsChecked,other:"reset, advance, geometry, end cap, legacy records, undefined and invalid values, mode isolation, chart metrics"};
}

test("chromatography: precise spot travel, R_F and backwards-compatible charts", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  console.log(JSON.stringify(runChromChecks(read("app.js"), read("index.html"), read("lab-notebook.js"))));
});
