"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const code=require("node:fs").readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8")
 .split("// BEGIN kinetic sampling math\n")[1].split("// END kinetic sampling math")[0];
const fit=new Function(code+"\nreturn estimateFirstOrderRate;")();
test("first-order fit recovers a rate from arbitrary sampled times",()=>{
 const points=[2,5,13,29].map(time=>({time,fraction:.96*Math.exp(-.04*time)}));
 const result=fit(points);
 assert.ok(Math.abs(result.k-.04)<1e-12);
 assert.ok(Math.abs(result.intercept-Math.log(.96))<1e-12);
});
test("fit requires at least three distinct valid readings and decreasing logarithmic slope",()=>{
 const point=(time,fraction)=>({time,fraction});
 for(const p of [[],[point(0,1),point(1,.5)],
  [point(0,1),point(1,.5),point(1,.4)],[point(0,1),point(1,.5),point(2,0)],
  [point(0,1),point(1,1),point(2,1)],[point(0,.1),point(1,.2),point(2,.5)]]){
  assert.equal(fit(p),null);
 }
});
