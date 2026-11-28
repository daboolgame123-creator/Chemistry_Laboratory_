"use strict";
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const test = require("node:test");

test("calorimetry conserves energy across all 162 settings and commits only valid optional predictions", () => {
  const js=readFileSync(join(__dirname,"../app.js"),"utf8");
  const start=js.indexOf("const calHotMass =");
  const end=js.indexOf("\nrenderCalorimetry();",start);
  assert.ok(start>=0&&end>start);
  const nodes=new Map();
  const $=id=>{
    if(!nodes.has(id))nodes.set(id,{
      handlers:{}, style:{setProperty(){}}, classList:{toggle(){}}, focus(){},
      addEventListener(event,fn){this.handlers[event]=fn;},
      querySelector(selector){return $(selector);},
      reportValidity(){return this.valid!==false;}
    });
    return nodes.get(id);
  };
  const ids=["calHotMass","calColdMass","calHotTemp","calColdTemp","calVesselCapacity","calPrediction"];
  [100,100,60,20,0,""].forEach((value,i)=>$("#"+ids[i]).value=String(value));
  const {calorimetryBalance}=new Function("$",js.slice(start,end)+"\nrenderCalorimetry();\nreturn {calorimetryBalance};")($);
  let tested=0;
  for(const hot of [50,100,150])for(const cold of [50,100,150])
  for(const th of [50,60,70])for(const tc of [10,20,30]){
    const ideal=(hot*th+cold*tc)/(hot+cold);
    for(const cv of [0,100]){
      const {t,hot:qh,cold:qc,vessel:qv}=calorimetryBalance(hot,cold,th,tc,cv);
      const expected=(4.184*hot*th+(4.184*cold+cv)*tc)/(4.184*(hot+cold)+cv);
      assert.ok(Math.abs(t-expected)<1e-12);
      assert.ok(t>tc&&t<th&&qh<0&&qc>0);
      assert.ok(Math.abs(qh+qc+qv)<1e-9);
      assert.ok(Math.abs(qv-cv*(t-tc))<1e-9);
      if(cv===0)assert.equal(qv,0);
      else assert.ok(qv>0&&t<ideal);
      tested++;
    }
  }
  assert.equal(tested,162);
  const mix=()=>$("#calMix").handlers.click(), reset=()=>$("#resetCalorimetry").handlers.click();
  const prediction=$("#calPrediction");
  prediction.valid=false; prediction.value="101"; mix();
  assert.equal($("#calFinalTemp").textContent,"—");
  prediction.valid=true; prediction.value="40.3"; mix();
  assert.equal($("#calFinalTemp").textContent,"40.00 °C");
  assert.equal($("#calPredictionDelta").textContent,"-0.30 °C");
  assert.equal($("#calQTotal").textContent,"0.00 J");
  assert.equal($("#calHotMass").disabled,true);
  prediction.value="39"; mix();
  assert.equal($("#calRecordedPrediction").textContent,"40.30 °C");
  reset();
  assert.equal(prediction.value,"");
  assert.equal($("#calHotMass").disabled,false);
  mix();
  assert.equal($("#calPredictionDelta").textContent,"—");
});
