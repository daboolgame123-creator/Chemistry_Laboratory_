"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const source=readFileSync(join(__dirname,"../app.js"),"utf8").split("// BEGIN paper measurement math\n")[1].split("// END paper measurement math")[0];
const ratio=new Function(source+"\nreturn paperRf;")();
test("paper measurement uses only marked distances and rejects invalid geometry",()=>{
 assert.equal(ratio(4,1),.25);
 assert.equal(ratio(4,0),0);
 assert.equal(ratio(8,7.95),7.95/8);
 for(const args of [[0,0],[2,2],[1,2],[4,-1],[NaN,1],[2,Infinity],[9,2],[null,1],[2,undefined]])assert.equal(ratio(...args),null);
});
