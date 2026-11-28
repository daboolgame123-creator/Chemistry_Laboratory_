"use strict";
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const test = require("node:test");

test("gravimetry gates inference on stable dry mass and models the direction of transfer loss", () => {
  const js=readFileSync(join(__dirname,"../app.js"),"utf8");
  const html=readFileSync(join(__dirname,"../index.html"),"utf8");
  const start=js.indexOf("const gravSample =");
  const end=js.indexOf("\nrenderGravimetry();",start);
  assert.ok(start>=0&&end>start);
  class Node {
    constructor(){this.dataset={};this.handlers={};this.style={setProperty(){}};}
    addEventListener(type,fn){this.handlers[type]=fn;}
    focus(){}
  }
  const nodes=new Map();
  const $=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id);};
  const buttons=[...html.matchAll(/data-grav-step="([^"]+)"/g)].map(([,step])=>{
    const b=$("button:"+step); b.dataset.gravStep=step;return b;
  });
  assert.equal(buttons.length,6);
  const sample=$("#gravSample"), transfer=$("#gravTransfer");
  sample.value="a"; transfer.value="complete";
  new Function("$","$$",js.slice(start,end)+"\nrenderGravimetry();")($,()=>buttons);
  const text=id=>$("#"+id).textContent;
  const steps=buttons.map(b=>b.dataset.gravStep);
  const press=step=>$("button:"+step).handlers.click();
  const stage=()=>Number($("#gravStation").dataset.stage);
  const enabled=()=>buttons.filter(x=>!x.disabled).map(x=>x.dataset.gravStep);
  const calculate=(mass)=>mass*40.078/(40.078+12.011+3*15.999);
  for(const [code,mmol] of [["a",2],["b",3.5],["c",5]]){
    let complete;
    for(const mode of ["complete","loss"]){
      $("#resetGravimetry").handlers.click();
      sample.value=code; transfer.value=mode; transfer.handlers.change();
      assert.equal(sample.disabled,false);
      for(const [index,step] of steps.entries()){
        assert.deepEqual(enabled(),[step]);
        const wrong=steps.find(x=>x!==step);
        press(wrong);
        assert.equal(stage(),index);
        assert.equal(text("gravCalciumMass"),"—");
        press(step);
        assert.equal(stage(),index+1);
        assert.equal(sample.disabled,true);
        if(index===2) assert.equal(text("gravDryNet"),"—");
        if(index===3) assert.equal(text("gravDrySecond"),"—");
      }
      assert.deepEqual(enabled(),[]);
      const dry=parseFloat(text("gravDryNet")), calcium=parseFloat(text("gravCalciumMass"));
      assert.equal(text("gravDryFirst"),text("gravDrySecond"));
      assert.ok(Math.abs(parseFloat(text("gravWetMass"))-parseFloat(text("gravDrySecond"))-20)<1e-9);
      assert.ok(Math.abs(dry-mmol*100.086*(mode==="loss"?0.9:1))<=0.005000001);
      assert.ok(Math.abs(calcium-calculate(dry))<=0.005000001);
      assert.ok(Math.abs(parseFloat(text("gravCalciumAmount"))-dry/100.086)<=0.000500001);
      if(mode==="complete")complete=calcium;
      else assert.ok(calcium<complete);
    }
  }
});
