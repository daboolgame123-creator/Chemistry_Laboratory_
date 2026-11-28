"use strict";
const assert=require("node:assert/strict");
const test=require("node:test");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const code=readFileSync(join(__dirname,"../app.js"),"utf8").split("// BEGIN burette math\n")[1].split("// END burette math")[0];
const reading=new Function(code+"\nreturn simulatedBuretteReading;")();
test("burette scale increases as the available liquid falls",()=>{
 assert.deepEqual(reading(0),{reading:0,remaining:50,scalePosition:0});
 assert.deepEqual(reading(25),{reading:25,remaining:25,scalePosition:50});
 assert.deepEqual(reading(50),{reading:50,remaining:0,scalePosition:100});
 assert.equal(reading(18.401).reading,18.401);
 for(const bad of [-1,51,NaN,Infinity,"1"])assert.equal(reading(bad),null);
});
