// Check the actual spectroscopy simulation and notebook with a minimal DOM and canvas stub.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

function runSpectrumChecks(app,html,css,notebook){
  const check=(condition,message)=>{if(!condition)throw Error(message)};
  const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);check(i>=0&&j>i,"source boundaries");return s.slice(i,j)};
  new Function(app);new Function(notebook);
  class Node{constructor(){this.textContent="";this.value="";this.defaultValue="";this.handlers={};this.style={values:{},setProperty(k,v){this.values[k]=v}}}addEventListener(n,fn){this.handlers[n]=fn}}
  class Select extends Node{get selectedOptions(){return [{textContent:Number(this.value).toFixed(1)+" cm"}]}}
  const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
  const wav=$("#spectrumWavelength"),con=$("#spectrumConcentration"),len=new Select();
  wav.value=wav.defaultValue="525";con.value=con.defaultValue="10";len.value="1";nodes.set("#spectrumLength",len);
  let points=[],marker=[],labels=[];
  const ctx={clearRect(){points=[];marker=[];labels=[]},beginPath(){},moveTo(){},lineTo(x,y){if(this.lineWidth===3)points.push([x,y])},stroke(){},fillText(t){labels.push(t)},arc(...args){marker=args},fill(){}};
  $("#spectrumChart").width=520;$("#spectrumChart").height=230;$("#spectrumChart").getContext=()=>ctx;
  const end="\nrenderSpectroscopy();";
  const source=cut(app,"const spectrumWavelength =",end)+end;
  const runtime=new Function("$",source+"\nreturn {spectralAbsorbance,spectralCoefficient,formatSpectralReading};")($);
  const referenceCoefficient=w=>50000/Math.exp((w-525)**2/1800);
  const referenceA=(w,c,l)=>referenceCoefficient(w)*(c*0.000001)*l;
  const tol=(a,b,e,msg)=>check(Math.abs(a-b)<=e,msg+" "+a+" != "+b);
  let calculations=0,rendered=0;
  for(let w=400;w<=700;w++)for(let c=0;c<=20;c++)for(const l of [0.5,1,2]){
    const a=runtime.spectralAbsorbance(w,c,l),ref=referenceA(w,c,l);
    tol(a,ref,1e-14,"Beer-Lambert reference");
    check(a>=0&&a<=2,"axis bounds");
    const t=10**(-a),absorbed=-Math.expm1(-Math.LN10*a)||0;
    tol(t+absorbed,1,1e-15,"ideal energy fractions");
    const fmt=runtime.formatSpectralReading;
    const ad=Number(fmt(a,4,10)),td=Number(fmt(t*100,4,8,100)),pd=Number(fmt(absorbed*100,4,8,100));
    if(c>0){check(ad>0&&td<100&&pd>0,"nonzero tail readings");}
    else check(ad===0&&td===100&&pd===0,"blank");
    tol(td+pd,100,0.00010001,"display fractions");
    calculations++;
  }
  function render(w,c,l){
    wav.value=String(w);con.value=String(c);len.value=String(l);wav.handlers.input();
    const a=referenceA(w,c,l),t=10**(-a),ab=1-t;
    const read=id=>parseFloat($("#"+id).textContent);
    tol(read("spectrumAbsorbance"),a,0.000050001,"absorbance UI");
    tol(read("spectrumTransmittance"),t*100,0.000050001,"transmittance UI");
    tol(read("spectrumAbsorbed"),ab*100,0.000050001,"absorbed UI");
    tol(read("spectrumCoefficient"),referenceCoefficient(w),0.00500001,"coefficient UI");
    const style=$("#spectrumPath").style.values;
    tol(style["--beam-output"],t,1e-15,"beam output");tol(style["--sample-tint"],c/25,1e-15,"sample tint");
    check(style["--sample-width"]===(30+l*20)+"px"&&$("#spectrumPathLabel").style.values["--sample-width"]===style["--sample-width"],"sample width alignment");
    const expectedX=42+(w-400)/300*459,expectedY=192-a/2*179;
    tol(marker[0],expectedX,1e-10,"marker x");tol(marker[1],expectedY,1e-10,"marker y");
    check(points.length===300,"1 nm curve resolution");
    const peak=points[124];tol(peak[0],42+125/300*459,1e-10,"peak x");tol(peak[1],192-referenceA(525,c,l)/2*179,1e-10,"peak y");
    check(points.every(([x,y])=>x>=42&&x<=501&&y>=13-1e-10&&y<=192+1e-10),"chart bounds");
    check(labels.includes("2.0")&&labels.includes("nm"),"chart axes");
    check(!style["--beam-color"].includes("NaN"),"finite hue");
    rendered++;
  }
  for(let w=400;w<=700;w++)render(w,10,1);
  for(const w of [400,525,700])for(const c of [0,1,20])for(const l of [0.5,1,2])render(w,c,l);
  render(525,20,2);check($("#spectrumAbsorbance").textContent==="2.0000"&&$("#spectrumTransmittance").textContent==="1.0000%","maximum absorption");
  $("#spectrumBlank").handlers.click();check(con.value==="0"&&wav.value==="525"&&len.value==="2","blank preserves optical settings");
  check($("#spectrumAbsorbance").textContent==="0.0000"&&$("#spectrumTransmittance").textContent==="100.0000%","blank readings");
  $("#resetSpectrum").handlers.click();check(wav.value==="525"&&con.value==="10"&&len.value==="1","reset");
  const document={getElementById:id=>$("#"+id)};
  const book=new Function("document","HTMLSelectElement",cut(notebook,"  const productReadings =","  function readEntries()")+"\n"+cut(notebook,"  function chartPoints(","  function renderChart()")+"\nlet chartRecords=[];return {captureReadings,chartMetrics,chartPoints,setRecords:r=>chartRecords=r};")(document,Select);
  const current=book.captureReadings("spectroscopy");
  render(700,1,0.5);const tail=book.captureReadings("spectroscopy");
  const rec=(readings,day)=>({experiment:"spectroscopy",recordedAt:"2026-11-"+day+"T00:00:00Z",readings});
  book.setRecords([rec(current,"21"),rec(tail,"22"),rec([{label:"الامتصاصية",value:"0.500"},{label:"النفاذية",value:"31.6%"}],"20")]);
  check(book.chartPoints("spectroscopy","الامتصاصية","").length===3&&book.chartPoints("spectroscopy","الامتصاصية","")[0].value>0,"legacy and tiny absorbance chart");
  check(book.chartPoints("spectroscopy","النفاذية","%").length===3,"legacy transmittance");
  check(book.chartPoints("spectroscopy","نسبة الضوء الممتص","%").length===2,"new absorption chart skips old");
  check(book.chartPoints("spectroscopy","معامل الامتصاص المولي","L·mol⁻¹·cm⁻¹").length===2,"coefficient chart");
  for(const id of ["spectrumAbsorbed","spectrumCoefficient","spectrumPathLabel"])check(html.split('id="'+id+'"').length===2,"unique DOM id");
  check(css.includes("var(--sample-width, 50px)")&&html.includes("الانعكاس والتشتت"),"visual and model limits");
  return {calculations,rendered,other:"energy fractions, tail readings, 1 nm peak, chart marker bounds, blank/reset, old and new notebook data"};
}

test("spectroscopy: Beer-Lambert, optical fractions, chart and notebook", () => {
  const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
  console.log(JSON.stringify(runSpectrumChecks(read("app.js"), read("index.html"), read("styles.css"), read("lab-notebook.js"))));
});
