"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const code=require("node:fs").readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8")
 .split("// BEGIN explicit voltmeter math\n")[1].split("// END explicit voltmeter math")[0];
const read=new Function(code+"\nreturn manualLeadVoltage;")();
test("voltmeter sign follows the leads, not the electrode positions",()=>{
 for(const a of [-.7618,.34,-2.372])for(const b of [-.7618,.34,-2.372]){
  assert.equal(read(a,b,true,"right","left"),b-a);
  assert.equal(read(a,b,true,"left","right"),a-b);
 }
});
test("missing bridge, detached and same-side contacts do not produce a zero reading",()=>{
 assert.equal(read(.34,.34,true,"right","left"),0);
 for(const [bridge,red,black] of [[false,"right","left"],[true,"","left"],[true,"left","left"],[true,"right","missing"]]){
  assert.equal(read(-.7618,.34,bridge,red,black),null);
 }
 assert.equal(read(NaN,.34,true,"right","left"),null);
});
