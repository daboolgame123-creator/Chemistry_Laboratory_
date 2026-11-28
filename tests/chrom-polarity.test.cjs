"use strict";
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const test = require("node:test");
const code = readFileSync(join(__dirname,"../app.js"),"utf8")
  .split("// BEGIN chrom polarity math\n")[1].split("// END chrom polarity math")[0];
const compare = new Function(code+"\nreturn chromPairComparison;")();

test("changing phase may reverse the order despite unchanged absolute spacing",()=>{
  assert.deepEqual(compare([28,59],[65,34],[0,1]),{gapA:31,gapB:31,orderReversed:true,larger:"="});
});
test("which phase gives larger spacing depends on the chosen pair",()=>{
  const a=[28,59,81],b=[65,34,83];
  assert.deepEqual(compare(a,b,[0,2]),{gapA:53,gapB:18,orderReversed:false,larger:"a"});
  assert.deepEqual(compare(a,b,[1,2]),{gapA:22,gapB:49,orderReversed:false,larger:"b"});
  assert.equal(compare([28,28],[65,34],[0,1]).orderReversed,false);
});
test("pairs require complete matched lists and valid factors",()=>{
  assert.equal(compare([28,59],null,[0,1]),null);
  assert.equal(compare([28,59],[65,34,83],[0,1]),null);
  assert.equal(compare([28,59],[65,34],[0,2]),null);
  assert.equal(compare([28,59],[65,34],[1,0]),null);
  assert.equal(compare([28,100],[65,34],[0,1]),null);
  assert.equal(compare([28,NaN],[65,34],[0,1]),null);
});
