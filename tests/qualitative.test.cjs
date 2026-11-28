"use strict";
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const test = require("node:test");

test("independent virtual wells distinguish untested, clear and precipitate observations", () => {
  const app = readFileSync(join(__dirname, "../app.js"), "utf8");
  const html = readFileSync(join(__dirname, "../index.html"), "utf8");
  const start = app.indexOf("const qualitativeSample =");
  const end = app.indexOf("\nrenderQualitative();", start);
  assert.ok(start >= 0 && end > start);
  const nodes = new Map();
  const $ = key => {
    if (!nodes.has(key)) nodes.set(key, {
      events:{}, classes:new Set(),
      addEventListener(event,fn){this.events[event]=fn;},
      classList:{toggle(name,on){const classes = nodes.get(key).classes; if (on) classes.add(name); else classes.delete(name);}}
    });
    return nodes.get(key);
  };
  const buttons = [...html.matchAll(/data-qualitative-well="([^"]+)" data-sample="([^"]+)" data-reagent="([^"]+)"/g)].map(([,qualitativeWell,sample,reagent])=>{
    const b=$("button:"+qualitativeWell);
    b.dataset={qualitativeWell,sample,reagent};
    return b;
  });
  assert.equal(buttons.length,8);
  assert.equal(new Set(buttons.map(b=>b.dataset.qualitativeWell)).size,8);
  const sample=$("#qualitativeSample");
  sample.value="a";
  new Function("$","$$",app.slice(start,end)+"\nrenderQualitative();")($,()=>buttons);
  const run = (kind,reagent,expected) => {
    const id="qualitative-"+kind+"-"+reagent;
    const button=$("button:"+id), observation=$("#"+id);
    assert.equal(observation.textContent,"لم يُختبر");
    assert.equal(button.disabled,false);
    button.events.click();
    assert.equal(observation.textContent, expected ? "ظهر راسب" : "لم يظهر راسب");
    assert.equal(observation.classes.has("qualitative-precipitate"),expected);
    assert.equal(button.disabled,true);
    button.events.click();
    assert.equal(button.disabled,true);
  };
  const pair = (kind, calcium, silver) => {run(kind,"calcium",calcium);run(kind,"silver",silver);};
  pair("chloride",false,true);
  pair("carbonate",true,true);
  pair("nitrate",false,false);
  pair("unknown",true,true);
  sample.value="b"; sample.events.change(); pair("unknown",false,false);
  sample.value="c"; sample.events.change(); pair("unknown",false,true);
  assert.equal($("#qualitative-carbonate-calcium").textContent,"ظهر راسب");
  $("#resetQualitative").events.click();
  assert.ok(buttons.every(b=>!b.disabled&&$("#"+b.dataset.qualitativeWell).textContent==="لم يُختبر"));
});
