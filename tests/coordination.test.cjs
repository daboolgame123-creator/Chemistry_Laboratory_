"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const code = readFileSync(join(__dirname,"../app.js"),"utf8")
  .split("// BEGIN coordination model\n")[1].split("// END coordination model")[0];
const model = new Function(code+"\nreturn coordinationModel;")();

test("platinum preserves formula and site count while changing cis/trans relation", () => {
  for (const site of [1,2,3]) {
    const m = model("platinum",site);
    assert.equal(m.formula,"[Pt(NH₃)₂Cl₂]");
    assert.equal(m.ligands.length,4);
    assert.deepEqual(m.ligands.filter(l=>l.label==="Cl").map(l=>l.sites[0]),[0,site]);
    assert.equal(m.angle,site===2?180:90);
    assert.match(m.arrangement,site===2?/trans/:/cis/);
  }
  for (const invalid of [0,4,NaN,"2",null]) assert.equal(model("platinum",invalid),null);
  assert.equal(model("invalid",1),null);
});

test("chelation changes ligand count, not six octahedral donor sites", () => {
  for (const [name,count,width] of [["cobalt-ammine",6,1],["cobalt-en",3,2]]) {
    const m = model(name,1);
    assert.equal(m.ligands.length,count);
    for (const ligand of m.ligands) {
      assert.equal(ligand.sites.length,width);
      if (width===2) assert.notEqual(ligand.sites[0]>>1,ligand.sites[1]>>1,"chelate endpoints must be adjacent");
    }
    assert.deepEqual(m.ligands.flatMap(l=>l.sites).sort((a,b)=>a-b),[0,1,2,3,4,5]);
    assert.equal(m.angle,null);
  }
});
